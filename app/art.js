/* Cut-paper people, world map, lenses and souvenirs. All original. */
(function () {
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const l = (d, s, w, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const c = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
  const e = (x, y, a, b, f, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
  const INK = '#14202e';

  // back = drawn behind the head, front = over it
  const HAIR = {
    bun: (h) => [c(120, 36, 24, h) + p('M66 116C58 50 182 50 174 116L168 150H72z', h), p('M70 104C74 60 166 60 170 104C146 84 104 78 70 104z', h)],
    afro: (h) => [c(120, 88, 66, h) + c(72, 104, 30, h) + c(168, 104, 30, h), p('M76 92C84 62 156 62 164 92C140 80 100 80 76 92z', h)],
    bob: (h) => [p('M58 170C44 40 196 40 182 170z', h), p('M68 108C70 56 170 56 172 108C150 96 132 72 128 72C116 92 90 100 68 108z', h)],
    long: (h) => [p('M54 240C40 40 200 40 186 240z', h), p('M68 110C70 56 170 56 172 110C160 90 140 78 96 76C84 84 74 94 68 110z', h)],
    short: (h) => [p('M66 112C60 46 180 46 174 112z', h), p('M68 100C70 62 170 58 172 100C156 82 90 78 68 100z', h)],
    curl: (h) => [[72, 96, 168].map((x) => c(x, 84, 24, h)).join('') + c(120, 66, 30, h) + c(146, 70, 26, h), [80, 100, 122, 144, 162].map((x, i) => c(x, 74 + (i % 2) * 5, 15, h)).join('')],
    bald: (h) => ['', p('M62 128q-6 -26 8 -34l4 34z', h) + p('M178 128q6 -26 -8 -34l-4 34z', h)],
    plaits: (h) => [p('M66 116C60 48 180 48 174 116z', h) + [150, 172, 194].map((y) => c(62, y, 13, h) + c(178, y, 13, h)).join(''), p('M68 104C72 60 168 60 172 104C150 82 122 72 120 72C118 72 90 82 68 104z', h)],
    wave: (h) => [p('M56 178C40 40 200 36 186 150C196 190 170 196 168 160H76C74 190 52 196 56 178z', h), p('M68 112C66 54 176 52 172 104C150 100 116 92 104 70C98 92 84 104 68 112z', h)]
  };
  const EXTRA = {
    specs: () => c(97, 116, 19, 'none', `stroke="${INK}" stroke-width="5"`) + c(143, 116, 19, 'none', `stroke="${INK}" stroke-width="5"`) + l('M116 114h8', INK, 5),
    tash: (k) => p('M120 141C108 130 84 136 80 150C98 156 112 152 120 146C128 152 142 156 160 150C156 136 132 130 120 141z', k.hair),
    cap: () => p('M66 92C66 44 174 44 174 92z', '#1b3550') + r(60, 86, 120, 14, '#12243a', 7) + r(108, 60, 24, 16, '#f6b93b', 4),
    beret: () => e(116, 62, 66, 24, '#c0392b') + c(116, 40, 7, '#c0392b'),
    scarf: () => p('M70 196C90 214 150 214 170 196L176 218C150 236 90 236 64 218z', '#f6b93b') + p('M150 220L176 276L142 276L132 226z', '#e0a02a'),
    pearls: () => [84, 97, 111, 129, 143, 156].map((x, i) => c(x, [206, 214, 219, 219, 214, 206][i], 7, '#fff')).join(''),
    monocle: () => c(143, 116, 20, 'rgba(255,255,255,.25)', 'stroke="#d99a1f" stroke-width="5"') + l('M150 136C160 170 156 190 150 214', '#d99a1f', 3),
    flower: () => [0, 72, 144, 216, 288].map((a) => e(172, 62, 8, 14, '#e58fa8', `transform="rotate(${a} 172 74)"`)).join('') + c(172, 74, 7, '#f6b93b'),
    collar: () => p('M120 206L70 178L56 226L104 240z', '#1f7f74') + p('M120 206L170 178L184 226L136 240z', '#1f7f74'),
    stripes: (k) => [222, 244, 266].map((y) => l(`M${60 - (y - 222) / 3} ${y}H${180 + (y - 222) / 3}`, k.trim, 8)).join('')
  };
  const WHO = {
    chief: { skin: '#a8693f', hair: '#e8eaec', style: 'bun', coat: '#27496a', trim: '#f6b93b', x: ['specs'] },
    pip: { skin: '#6b4226', hair: '#241a16', style: 'afro', coat: '#e8794f', trim: '#fff', x: ['scarf'] },
    ondine: { skin: '#e7b48e', hair: '#3a2230', style: 'wave', coat: '#2fa396', trim: '#1f7f74', x: ['collar'] },
    gloria: { skin: '#f0c5a0', hair: '#f4d35e', style: 'bob', coat: '#e35d8f', trim: '#fff', x: ['pearls', 'flower'] },
    hush: { skin: '#e2b48c', hair: '#5b6470', style: 'short', coat: '#5b6470', trim: '#8a94a0', x: ['scarf'], shut: 1 },
    kipper: { skin: '#eab58d', hair: '#c4502a', style: 'curl', coat: '#1f8a8a', trim: '#dce8ec', x: ['stripes'] },
    waffle: { skin: '#f2c6a8', hair: '#dfe4e8', style: 'bald', coat: '#6b3f6f', trim: '#f6b93b', x: ['tash', 'monocle'] },
    polly: { skin: '#c98d5e', hair: '#6a3d8f', style: 'long', coat: '#f1f6f7', trim: '#8f6bbb', x: ['specs'] },
    rhys: { skin: '#8a5a3a', hair: '#20160f', style: 'short', coat: '#2d5f8a', trim: '#f0a35e', x: ['beret'] },
    paige: { skin: '#f0c9a8', hair: '#a8432a', style: 'plaits', coat: '#6a9a3f', trim: '#dbe6ae', x: [] },
    dit: { skin: '#d9a273', hair: '#2a2a33', style: 'bob', coat: '#f6b93b', trim: '#2a2a33', x: ['stripes'] },
    devi: { skin: '#8d5a3a', hair: '#1c1512', style: 'bob', coat: '#7a3b69', trim: '#f0c36a', x: ['specs'] },
    bee: { skin: '#e9c19a', hair: '#c9cdd2', style: 'bun', coat: '#c0563f', trim: '#f6dca0', x: ['flower'] },
    daniel: { skin: '#b87f55', hair: '#2a1d18', style: 'curl', coat: '#2f6f73', trim: '#dce8ec', x: ['tash'] },
    boon: { skin: '#e3b286', hair: '#23242b', style: 'short', coat: '#3f6fa8', trim: '#fff', x: ['stripes'] },
    mei: { skin: '#eec39c', hair: '#2b2026', style: 'plaits', coat: '#b5473c', trim: '#f6dca0', x: [] },
    yusuf: { skin: '#9a6240', hair: '#6d6a68', style: 'short', coat: '#2c6e8f', trim: '#f0a35e', x: ['cap'] },
    ravi: { skin: '#6f452c', hair: '#c4c8cc', style: 'short', coat: '#4f7d46', trim: '#dbe6ae', x: ['specs', 'tash'] },
    ditto: { skin: '#d9a273', hair: '#2a2a33', style: 'bob', coat: '#2a2a33', trim: '#f6b93b', x: ['stripes'] },
    goh: { skin: '#e6bb8f', hair: '#9aa0a6', style: 'bald', coat: '#8a5a2f', trim: '#f0e4c4', x: [] },
    innkeeper: { skin: '#a86f48', hair: '#1f1a1a', style: 'bun', coat: '#5b7f3f', trim: '#f6dca0', x: ['flower'] },
    kwan: { skin: '#ecc095', hair: '#1f1d24', style: 'short', coat: '#d1495b', trim: '#fff', x: ['scarf'] },
    rosni: { skin: '#c08a5e', hair: '#4a4f58', style: 'bob', coat: '#d98a2b', trim: '#fff', x: ['pearls'] },
    clerk5: { skin: '#a5714a', hair: '#1d1a1a', style: 'short', coat: '#3a3f5c', trim: '#f6b93b', x: ['specs'] },
    nurul: { skin: '#b57d52', hair: '#1c1715', style: 'plaits', coat: '#2f8f7a', trim: '#f6dca0', x: [] },
    dube: { skin: '#5f3d28', hair: '#b9bec4', style: 'short', coat: '#d98a2b', trim: '#fff', x: ['cap', 'tash'] },
    levin: { skin: '#efc7a4', hair: '#6b4a34', style: 'curl', coat: '#50688a', trim: '#f0e4c4', x: ['specs', 'pearls'] },
    lerato: { skin: '#74492f', hair: '#1c1512', style: 'afro', coat: '#d1495b', trim: '#f6b93b', x: ['stripes'] },
    thabo: { skin: '#5a3a26', hair: '#1c1512', style: 'short', coat: '#4f7d46', trim: '#dbe6ae', x: ['scarf'] },
    fortuin: { skin: '#b07a50', hair: '#8b939b', style: 'bun', coat: '#6b3f6f', trim: '#f6dca0', x: ['specs', 'pearls'] },
    zanele: { skin: '#6f452c', hair: '#1c1512', style: 'plaits', coat: '#f1f6f7', trim: '#2fa396', x: ['specs'] },
    photog: { skin: '#c98d5e', hair: '#3a2a22', style: 'curl', coat: '#50688a', trim: '#fff', x: ['beret'] },
    porter: { skin: '#8d5a3a', hair: '#c4c8cc', style: 'bald', coat: '#1b3550', trim: '#8a94a0', x: ['tash', 'specs'] },
    igshaan: { skin: '#a8703f', hair: '#3a3a3f', style: 'short', coat: '#2c6e8f', trim: '#f6dca0', x: ['cap', 'stripes'] },
    ranger: { skin: '#8d5a3a', hair: '#241a16', style: 'bun', coat: '#77a648', trim: '#f0e4c4', x: ['cap'] },
    landlady: { skin: '#efc7a4', hair: '#c9cdd2', style: 'curl', coat: '#7d5ba6', trim: '#fff', x: ['specs', 'pearls'] },
    tariq: { skin: '#b57d52', hair: '#1f1a1a', style: 'short', coat: '#d1495b', trim: '#fff', x: [] },
    basson: { skin: '#f0c9a8', hair: '#c9cdd2', style: 'bald', coat: '#50688a', trim: '#dce8ec', x: ['specs', 'tash'] },
    waiter: { skin: '#a5714a', hair: '#1d1a1a', style: 'curl', coat: '#1b3550', trim: '#fff', x: [] },
    thandi: { skin: '#a86f48', hair: '#1c1512', style: 'curl', coat: '#527a35', trim: '#f6dca0', x: ['flower'] },
    wayne: { skin: '#e2b48c', hair: '#8a5a2f', style: 'short', coat: '#77a648', trim: '#f0e4c4', x: ['cap'] },
    cafeowner: { skin: '#c98d5e', hair: '#2b1b14', style: 'bun', coat: '#2f8f7a', trim: '#fff', x: ['pearls'] },
    moira: { skin: '#9a6240', hair: '#8b939b', style: 'bob', coat: '#1f8a8a', trim: '#f6b93b', x: ['stripes'] },
    bettie: { skin: '#e9bd98', hair: '#c4502a', style: 'short', coat: '#c0563f', trim: '#fff', x: ['tash'] },
    lightkeeper: { skin: '#7a4a2c', hair: '#8b939b', style: 'short', coat: '#1b3550', trim: '#f6b93b', x: ['cap'] },
    daniels: { skin: '#a5714a', hair: '#2b2026', style: 'bun', coat: '#4a4585', trim: '#f6dca0', x: ['specs', 'pearls'] },
    pieter: { skin: '#eab58d', hair: '#8a5a2f', style: 'curl', coat: '#d98a2b', trim: '#1f8a8a', x: ['tash'] },
    stallkeeper: { skin: '#b97c4d', hair: '#1d1a1a', style: 'plaits', coat: '#527a35', trim: '#f6dca0', x: ['flower'] },
    lettie: { skin: '#8a5a3a', hair: '#2a1d18', style: 'wave', coat: '#e35d8f', trim: '#fff', x: ['pearls'] },
    mrjacobs: { skin: '#b07a50', hair: '#c4c8cc', style: 'short', coat: '#6b3f6f', trim: '#fff', x: ['specs', 'tash'] },
    ruqaya: { skin: '#a8703f', hair: '#3a3f4c', style: 'wave', coat: '#2f6f73', trim: '#f6dca0', x: ['specs'] },
    farida: { skin: '#b98058', hair: '#f1f3f4', style: 'bun', coat: '#c0563f', trim: '#f6b93b', x: ['pearls'] },
    clerk: { skin: '#c68a5c', hair: '#2b1b14', style: 'bun', coat: '#a8432a', trim: '#f3b98a', x: ['flower'] },
    ruth: { skin: '#7a4a2c', hair: '#8b939b', style: 'afro', coat: '#4a4585', trim: '#8d86c9', x: ['specs'] },
    librarian: { skin: '#e9bd98', hair: '#77808a', style: 'short', coat: '#527a35', trim: '#dbe6ae', x: ['specs'] },
    conductor: { skin: '#d8a27a', hair: '#4a3526', style: 'short', coat: '#1b3550', trim: '#f6b93b', x: ['cap'] },
    gardener: { skin: '#b97c4d', hair: '#1d1a1a', style: 'plaits', coat: '#77a648', trim: '#527a35', x: ['flower'] },
    fortune: { skin: '#f0c5a0', hair: '#4d3568', style: 'long', coat: '#4c4688', trim: '#f6b93b', x: ['pearls'] }
  };
  function face(mood, k) {
    const eye = (x) => mood === 'happy' ? l(`M${x - 10} 118q10 -13 20 0`, INK, 5) : e(x, 116, 6, mood === 'oops' ? 9 : 7, INK) + c(x + 2, 113, 2, '#fff');
    const brow = mood === 'oops' ? l('M86 94q10 -9 22 -3M132 91q12 -6 22 3', INK, 4) : l('M86 97q11 -6 22 -1M132 96q11 -5 22 1', INK, 4);
    const mouth = k.shut ? l('M106 152h28', INK, 5) : mood === 'happy' ? p('M98 144q22 9 44 0q-3 24 -22 24q-19 0 -22 -24z', '#7d2436') + p('M108 160q12 -7 24 0q-5 8 -12 8q-7 0 -12 -8z', '#ef8d8d') : mood === 'oops' ? e(120, 154, 8, 9, '#7d2436') : l('M104 150q16 9 32 0', INK, 5);
    return brow + eye(97) + eye(143) + l('M120 118q-7 14 2 16', 'rgba(20,32,46,.35)', 4) + mouth;
  }
  const kea = (mood) => p('M60 280C40 190 70 110 130 104C190 104 206 190 186 280z', '#5d7f3a') + p('M150 160C206 180 206 240 190 280H146C130 240 130 190 150 160z', '#46632b') + p('M156 214C186 220 192 250 186 280H160C152 256 150 232 156 214z', '#e8794f')
    + c(120, 88, 50, '#6d9345') + p('M82 84C52 78 34 100 42 140C54 128 66 120 88 118z', '#3d4650') + p('M44 122L42 140C50 132 56 128 64 124z', '#242a31')
    + (mood === 'happy' ? l('M100 80q11 -13 22 0', INK, 6) : c(112, 78, 11, '#fff') + c(110, 79, 6, INK)) + [150, 172, 194].map((y) => l(`M88 ${y}q14 12 28 0q14 12 28 0`, '#46632b', 4)).join('');
  window.personSVG = (who, { mood = 'calm', flip } = {}) => {
    const k = WHO[who];
    const body = who === 'kea' ? kea(mood) : (() => {
      const [back, front] = HAIR[k.style](k.hair);
      return back + p('M40 280C40 214 76 196 104 190H136C164 196 200 214 200 280z', k.coat) + r(103, 164, 34, 40, k.skin, 14) + p('M96 192L120 220L144 192L152 200L120 236L88 200z', k.trim)
        + e(68, 122, 9, 13, k.skin) + e(172, 122, 9, 13, k.skin) + p('M68 108C68 62 172 62 172 108C172 160 150 184 120 184S68 160 68 108z', k.skin) + face(mood, k) + front + k.x.map((x) => EXTRA[x](k)).join('');
    })();
    return `<svg class="person" viewBox="0 0 240 280" aria-hidden="true"><g${flip ? ' transform="translate(240 0) scale(-1 1)"' : ''}>${body}</g></svg>`;
  };

  /* ---------- map ---------- */
  window.PLACES = { wellington: ['Wellington', 483, 542], valparaiso: ['Valparaíso', 861, 503], greenwich: ['Greenwich', 1100, 106], port: ['Port Chalmers', 462, 570], sf: ['San Francisco', 692, 170], hobart: ['Hobart', 391, 549], singapore: ['Singapore', 246, 341], paris: ['Paris', 1112, 124], liverpool: ['Liverpool', 1086, 92], dundee: ['Dundee', 1090, 72] };
  // Places on a close-up map: id: [name, map, longitude, latitude]
  for (const [id, [name, map, lon, lat]] of Object.entries({ sg: ['Singapore', 'straits', 103.85, 1.29], melaka: ['Melaka', 'straits', 102.25, 2.19], muar: ['Muar', 'straits', 102.57, 2.04], kuantan: ['Kuantan', 'straits', 103.33, 3.81], penang: ['Penang', 'straits', 100.33, 5.41], langkawi: ['Langkawi', 'straits', 99.8, 6.35], pangkor: ['Pangkor', 'straits', 100.56, 4.22], kl: ['Kuala Lumpur', 'straits', 101.69, 3.14], ipoh: ['Ipoh', 'straits', 101.08, 4.6],
    glasshouse: ['Singapore', 'singapore', 103.82, 1.315], jb: ['Johor Bahru', 'singapore', 103.76, 1.465], sentosa: ['Sentosa', 'singapore', 103.83, 1.25], batam: ['Batam', 'singapore', 104.02, 1.13], bintan: ['Bintan', 'singapore', 104.45, 1.08], karimun: ['Karimun', 'singapore', 103.4, 1.03], changi: ['Changi', 'singapore', 103.99, 1.35], jurong: ['Jurong', 'singapore', 103.7, 1.335], kranji: ['Kranji', 'singapore', 103.75, 1.43],
    kallang: ['Kallang', 'singapore', 103.87, 1.305], kusu: ['Kusu Island', 'singapore', 103.86, 1.223], hantu: ['Pulau Hantu', 'singapore', 103.75, 1.226], kukup: ['Kukup', 'singapore', 103.45, 1.325], desaru: ['Desaru', 'singapore', 104.25, 1.55], kota: ['Kota Tinggi', 'singapore', 103.9, 1.73], panjang: ['Pasir Panjang', 'singapore', 103.78, 1.28], ris: ['Pasir Ris', 'singapore', 103.95, 1.375], pagar: ['Tanjong Pagar', 'singapore', 103.845, 1.273],
    sport: ['Johannesburg', 'gauteng', 28.045, -26.2], pretoria: ['Pretoria', 'gauteng', 28.19, -25.75], magalies: ['Magaliesburg', 'gauteng', 27.55, -26.0], heidelberg: ['Heidelberg', 'gauteng', 28.36, -26.5], cullinan: ['Cullinan', 'gauteng', 28.52, -25.67],
    modder: ['Modderfontein', 'gauteng', 28.17, -26.08], harties: ['Hartbeespoort', 'gauteng', 27.87, -25.72], orlando: ['Orlando, Soweto', 'gauteng', 27.92, -26.25], alex: ['Alexandra', 'gauteng', 28.1, -26.1], vereen: ['Vereeniging', 'gauteng', 27.93, -26.67],
    photos: ['Johannesburg', 'gauteng', 28.045, -26.2], sterk: ['Sterkfontein', 'gauteng', 27.73, -26.02], carleton: ['Carletonville', 'gauteng', 27.4, -26.36], pilanes: ['Pilanesberg', 'gauteng', 27.1, -25.25], benoni: ['Benoni', 'gauteng', 28.32, -26.19],
    springs: ['Springs', 'gauteng', 28.44, -26.25], boksburg: ['Boksburg', 'gauteng', 28.26, -26.21], rusten: ['Rustenburg', 'gauteng', 27.24, -25.67],
    gun: ['Cape Town', 'cape', 18.41, -33.915], simons: ['Simon’s Town', 'cape', 18.43, -34.19], hermanus: ['Hermanus', 'cape', 19.24, -34.42], point: ['Cape Point', 'cape', 18.49, -34.35], obs: ['Observatory', 'cape', 18.477, -33.934], bellville: ['Bellville', 'cape', 18.63, -33.9],
    durbanville: ['Durbanville', 'cape', 18.65, -33.83], kalk: ['Kalk Bay', 'cape', 18.449, -34.128], hout: ['Hout Bay', 'cape', 18.35, -34.045], paarl: ['Paarl', 'cape', 18.97, -33.73],
    aquarium: ['Cape Town', 'cape', 18.42, -33.91], bettys: ['Betty’s Bay', 'cape', 18.89, -34.372], robben: ['Robben Island', 'cape', 18.367, -33.807], dassen: ['Dassen Island', 'cape', 18.088, -33.424], stellies: ['Stellenbosch', 'cape', 18.86, -33.934], fransch: ['Franschhoek', 'cape', 19.12, -33.91],
    kraai: ['Kraaifontein', 'cape', 18.72, -33.85], boulders: ['Boulders Beach', 'cape', 18.452, -34.197], muizen: ['Muizenberg', 'cape', 18.47, -34.105], fishhoek: ['Fish Hoek', 'cape', 18.43, -34.137],
    gallery: ['Cape Town', 'cape', 18.42, -33.92], paarl2: ['Paarl', 'cape', 18.97, -33.73], somerset: ['Somerset West', 'cape', 18.85, -34.08], gordons: ['Gordon’s Bay', 'cape', 18.87, -34.155], fransch2: ['Franschhoek', 'cape', 19.12, -33.91], tulbagh: ['Tulbagh', 'cape', 19.14, -33.285],
    constantia: ['Constantia', 'cape', 18.42, -34.03], kirsten: ['Kirstenbosch', 'cape', 18.432, -33.988], company: ['Company’s Garden', 'cape', 18.417, -33.928], boschen: ['Boschendal', 'cape', 18.975, -33.875],
    speech: ['Cape Town', 'cape', 18.42, -33.92], point2: ['Cape Point', 'cape', 18.49, -34.35], greenpoint: ['Green Point', 'cape', 18.401, -33.901], slangkop: ['Slangkop', 'cape', 18.319, -34.149], kommetjie: ['Kommetjie', 'cape', 18.33, -34.14], llandudno: ['Llandudno', 'cape', 18.343, -34.007],
    noordhoek: ['Noordhoek', 'cape', 18.375, -34.1], houtbay: ['Hout Bay', 'cape', 18.35, -34.045], kalkbay: ['Kalk Bay', 'cape', 18.449, -34.128], gordonsbay: ['Gordon’s Bay', 'cape', 18.87, -34.155],
    stars: ['Observatory', 'cape', 18.477, -33.934], phila: ['Philadelphia', 'cape', 18.58, -33.666], darling: ['Darling', 'cape', 18.38, -33.377], atlantis: ['Atlantis', 'cape', 18.49, -33.567], agulhas: ['Cape Agulhas', 'cape', 20.0, -34.83], point3: ['Cape Point', 'cape', 18.49, -34.35],
    hangklip: ['Cape Hangklip', 'cape', 18.83, -34.385], malmes: ['Malmesbury', 'cape', 18.73, -33.46], worcester: ['Worcester', 'cape', 19.44, -33.645], strand: ['Strand', 'cape', 18.83, -34.115],
    bell: ['Cape Town', 'cape', 18.42, -33.91], blouberg: ['Bloubergstrand', 'cape', 18.46, -33.8], camps: ['Camps Bay', 'cape', 18.378, -33.951], muizen2: ['Muizenberg', 'cape', 18.47, -34.105], melkbos: ['Melkbosstrand', 'cape', 18.44, -33.72], koeberg: ['Koeberg', 'cape', 18.435, -33.676],
    yzer: ['Yzerfontein', 'cape', 18.16, -33.345], pater: ['Paternoster', 'cape', 17.89, -32.81], saldanha: ['Saldanha', 'cape', 17.94, -33.01], langebaan: ['Langebaan', 'cape', 18.03, -33.09],
    street: ['Cape Town', 'cape', 18.415, -33.915], mitchells: ['Mitchells Plain', 'cape', 18.62, -34.05], seapoint: ['Sea Point', 'cape', 18.385, -33.917], newlands: ['Newlands', 'cape', 18.46, -33.98], bonte: ['Bonteheuwel', 'cape', 18.55, -33.95], kuils: ['Kuilsrivier', 'cape', 18.68, -33.93], zeekoe: ['Zeekoevlei', 'cape', 18.51, -34.06],
    six: ['District Six', 'cape', 18.436, -33.935], gppark: ['Green Point Park', 'cape', 18.4, -33.903], rondebosch: ['Rondebosch Common', 'cape', 18.485, -33.955],
    office: ['Cape Town', 'cape', 18.425, -33.915], kalk15: ['Kalk Bay', 'cape', 18.449, -34.128], kalk16: ['Kalk Bay', 'cape', 18.449, -34.128], boulders15: ['Boulders Beach', 'cape', 18.452, -34.197], hout15: ['Hout Bay', 'cape', 18.35, -34.045], fishhoek15: ['Fish Hoek', 'cape', 18.43, -34.137],
    table: ['Table Mountain', 'cape', 18.404, -33.957], lions: ['Lion’s Head', 'cape', 18.389, -33.935], signal: ['Signal Hill', 'cape', 18.4, -33.917],
    maps: ['Singapore', 'singapore', 103.85, 1.295], ubin: ['Pulau Ubin', 'singapore', 103.965, 1.412], coney: ['Coney Island', 'singapore', 103.922, 1.409], stjohn: ['St John’s Island', 'singapore', 103.85, 1.22], pinang: ['Tanjung Pinang', 'singapore', 104.45, 0.93], uban: ['Tanjung Uban', 'singapore', 104.22, 1.07], penyengat: ['Penyengat', 'singapore', 104.41, 0.93], senja: ['Pulau Senja', 'singapore', 103.62, 1.13], kosong: ['Pulau Kosong', 'singapore', 104.2, 1.27], dua: ['Pulau Dua', 'singapore', 103.72, 1.15] })) { const m = MAPS[map]; PLACES[id] = [name, Math.round((lon - m.lon) * m.kx), Math.round((m.lat - lat) * m.ky), map]; }
  const arc = ([x, y], [u, v]) => `M${x} ${y}Q${(x + u) / 2} ${Math.min(y, v) - Math.min(90, 30 + Math.hypot(u - x, v - y) / 5)} ${u} ${v}`;
  const pin = (n, [x, y], { on, left, size }) => `<g class="pin${on ? ' on' : ''}" transform="translate(${x * (1 - size)} ${y * (1 - size)}) scale(${size})">${p(`M${x} ${y}C${x - 16} ${y - 20} ${x - 14} ${y - 40} ${x} ${y - 40}S${x + 16} ${y - 20} ${x} ${y}z`, on ? '#f6b93b' : '#dce8ec')}${c(x, y - 27, 6, INK)}<text x="${x + (left ? -20 : 20)}" y="${y - 18}" text-anchor="${left ? 'end' : 'start'}">${n}</text></g>`;
  /* The map is fitted to its pins, whatever the shape of the screen. `beside` leaves room for the case folders.
     On the world map a route goes the short way round, so a place can be drawn one world to the left or right. */
  window.worldSVG = ({ route = [], pins = [], beside } = {}) => {
    const local = MAPS[PLACES[pins[0].id][3]], tall = matchMedia('(orientation: portrait)').matches, at = {};
    let last = null;
    for (const id of [...route, ...pins.map((x) => x.id)]) { if (at[id]) { last = at[id]; continue; } let [, x, y] = PLACES[id]; if (!local && last) for (const o of [-1200, 1200]) if (Math.abs(x + o - last[0]) + 200 < Math.abs(x - last[0])) { x += o; break; } last = at[id] = [x, y]; }
    const P = pins.map((x) => at[x.id]), span = (i) => Math.max(...P.map((q) => q[i])) - Math.min(...P.map((q) => q[i]));
    const size = Math.max(1, (span(0) + 320) / (tall ? 520 : 1000), (span(1) + 310) / (tall ? 900 : 620)); // pins stay readable on a big map
    const mid = P.reduce((n, q) => n + q[0], 0) / P.length, near = (q) => P.some((z) => z[0] > q[0] && (z[0] - q[0] < 50 * size && Math.abs(z[1] - q[1]) < 60 * size || z[0] - q[0] < 200 * size && Math.abs(z[1] - q[1]) < 35 * size)), left = (q) => P.length > 1 && (near(q) || (q[0] > mid && q[0] - Math.min(...P.map((z) => z[0])) > 300));
    let x = Math.min(...P.map((q) => q[0] - (left(q) ? 260 : 60) * size)), y = Math.min(...P.map((q) => q[1])) - 120 - 80 * size, w = Math.max(...P.map((q) => q[0] + (left(q) ? 60 : 260) * size)) - x, h = Math.max(...P.map((q) => q[1])) + 110 - y;
    const least = tall ? 560 : 760; if (w < least) { x -= (least - w) / 2; w = least; }
    if (beside) { const share = tall ? .3 : .22, more = w / (1 - share) - w; x -= more; w += more; }
    const lines = route.slice(1).map((b, i) => l(arc(at[route[i]], at[b]), '#f6b93b', 4 * size, `stroke-dasharray="${2 * size} ${12 * size}"${i === route.length - 2 ? ' class="fly"' : ''}`)).join('');
    const land = (o) => `<path${o ? ` transform="translate(${o} 0)"` : ''} d="${local ? local.land : LAND}" fill="#5f8f6a" stroke="#4b7756" stroke-width="2" stroke-linejoin="round"/>`;
    const grid = [-440, -300, -160, -20, 120, 260, 400, 540, 680, 820, 960].map((v) => l(`M-1200 ${v}H2400`, '#24506a', 1.5)).join('') + [...Array(18)].map((_, i) => l(`M${i * 200 - 1100} -1200V2400`, '#24506a', 1.5)).join('');
    return `<svg class="map" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect x="-2400" y="-2400" width="6000" height="6000" fill="#1a4259"/>${grid}${local ? land(0) : [-1200, 0, 1200].map(land).join('')}${local?.water ? p(local.river, 'none', 'stroke="#1a4259" stroke-width="5" stroke-linejoin="round"') + p(local.water, '#1a4259', 'stroke="#1a4259" stroke-width="3" stroke-linejoin="round"') : ''}${lines}${pins.map((q) => pin(PLACES[q.id][0], at[q.id], { on: q.on, left: left(at[q.id]), size })).join('')}</svg>`;
  };

  /* ---------- lenses ---------- */
  window.lensSVG = (state) => {
    const g = { unseen: '#34536b', cloudy: '#7f98a5', clear: '#8fd3e8', bright: '#c9f1ff' }[state], rim = state === 'bright' ? '#f6b93b' : state === 'clear' ? '#d99a1f' : '#a9c0cb';
    return `<svg viewBox="0 0 64 64" aria-hidden="true">${l('M42 42L58 58', '#94693c', 9)}${c(27, 27, 21, g)}${state === 'cloudy' ? c(20, 30, 9, '#b9cad2') + c(32, 24, 10, '#b9cad2') + c(30, 34, 8, '#a9bcc6') : ''}${state === 'clear' || state === 'bright' ? l('M15 24a13 13 0 0 1 9 -9', '#fff', 4) : ''}${state === 'bright' ? p('M30 18l3 8l8 3l-8 3l-3 8l-3 -8l-8 -3l8 -3z', '#fff') : ''}${c(27, 27, 21, 'none', `stroke="${rim}" stroke-width="5"`)}</svg>`;
  };
  const T = (b) => `<svg viewBox="0 0 100 100" aria-hidden="true">${b}</svg>`, G = '#f6b93b';
  window.SOUVENIRS = [
    { id: 'pen', name: 'Pen with teeth marks', price: 15, note: 'Returned by Exhibit B, eventually.', svg: T(p('M20 80L28 58L74 12L88 26L42 72z', '#4f8fd0') + p('M20 80L28 58L42 72z', '#e0b577') + l('M60 32l6 6M66 26l6 6', '#1b3550', 4)) },
    { id: 'umbrella', name: 'Abandoned umbrella', price: 30, note: 'Smells faintly of cat.', svg: T(p('M10 52C14 10 86 10 90 52C80 44 70 44 64 52C58 44 42 44 36 52C30 44 20 44 10 52z', '#7d5ba6') + l('M50 50V82q0 10 -11 8', '#c79a63', 6)) },
    { id: 'toast', name: 'Boldly golden toast', price: 45, note: 'It is burnt. Nobody has the heart to say so.', svg: T(p('M18 40C6 16 94 16 82 40V84H18z', '#5a3823') + p('M27 42C18 26 82 26 73 42V76H27z', '#7d5233') + r(40, 46, 20, 16, '#f4d35e', 3)) },
    { id: 'tram', name: 'Wrong-way ticket', price: 60, note: 'San Francisco. Hills: yes. Paradise: no.', svg: T(`<g transform="rotate(-10 50 50)">` + r(10, 30, 80, 42, '#f0e4c4', 5) + r(10, 30, 80, 12, '#d9633b', 5) + l('M20 54h34M20 63h24', '#8a7a5a', 4) + c(76, 58, 7, '#d9633b') + '</g>') },
    { id: 'sock', name: 'The thrown sock', price: 80, note: 'Aimed at Pip, on step ninety-one.', svg: T(p('M38 10H66V52C66 60 86 64 86 78C86 92 60 92 48 84C38 78 38 66 38 56z', '#e8794f') + r(36, 10, 32, 12, '#fff', 3) + l('M38 34H66M38 46H66', '#fff', 5)) },
    { id: 'pudding', name: 'Clock-sized pudding', price: 110, note: 'For scale.', svg: T(e(50, 82, 42, 9, '#dce8ec') + p('M16 78C14 26 86 26 84 78z', '#6b3f2a') + p('M24 48C36 22 64 22 76 48C66 60 60 46 50 58C42 46 34 60 24 48z', '#fff') + c(50, 24, 7, '#c0392b')) },
    { id: 'sextant', name: 'Tin sextant', price: 150, note: 'Not a toy. No doubt about it.', svg: T(p('M50 12L88 80A60 60 0 0 1 12 80z', 'none', `stroke="${G}" stroke-width="7" stroke-linejoin="round"`) + l('M50 12L62 86', '#d99a1f', 6) + c(50, 14, 8, G) + r(18, 38, 26, 10, '#a9c0cb', 4)) },
    { id: 'desk', name: 'The other half of a library card', price: 200, note: '“…dine Farthing, Best Reader.”', svg: T(p('M14 24H72L66 34L74 44L66 54L74 64L68 78H14z', '#f0e4c4') + l('M22 38h32M22 50h28M22 62h34', '#8a7a5a', 4) + p('M14 24H72L69 30H14z', '#2fa396')) }
  ];
})();
