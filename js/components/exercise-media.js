/* Shared exercise illustrations. Where there is no pose image, show a
   front/back region map with the same focus areas listed in text. */
(() => {
  const regions = {
    Shoulders: /shoulder|delt/i,
    Chest: /chest/i,
    Biceps: /biceps|brachialis|^arms$/i,
    Triceps: /triceps|^arms$/i,
    Forearms: /forearm|wrist/i,
    Core: /core|abs|oblique|serratus/i,
    Back: /back|spine|lats|traps|rhomboid/i,
    Hips: /hip/i,
    Glutes: /glute|legs/i,
    Quads: /quad|legs/i,
    Hamstrings: /hamstring|legs/i,
    Calves: /calves|ankle|legs/i,
    Adductors: /inner thigh|adductor/i
  };
  const body = 'M0 22Q7 22 7 29L8 33 24 39Q32 41 33 54L38 80Q44 91 46 107L50 115Q54 128 47 126L40 117 39 109 30 88 23 66 18 85 20 103Q27 121 22 146L20 161Q24 177 17 197L16 211 23 219Q23 223 8 222L6 213 6 199 4 179 5 159 0 126Z';
  const shared = [
    ['Shoulders','M21 39Q33 39 32 57L24 53Z'],
    ['Forearms','M31 83L38 81Q43 91 45 107L40 108Z'],
    ['Hips','M15 98L19 99 23 113 18 116 11 106Z']
  ];
  const front = [
    ['Chest','M1 46Q9 42 21 43L23 56Q18 65 1 61Z'],
    ['Biceps','M24 55L32 59 36 79Q26 79 24 55Z'],
    ['Core','M1 64L12 65 10 94 1 104ZM14 65L21 62 16 96 12 91Z'],
    ['Adductors','M2 115L11 111 7 145 4 132Z'],
    ['Quads','M12 112L22 118Q26 143 18 154L10 151 8 145Z']
  ];
  const back = [
    ['Back','M1 31L22 41 21 63 14 81 16 96 1 93Z'],
    ['Triceps','M24 55L32 59 36 79 29 80Z'],
    ['Glutes','M1 100Q19 94 22 117Q13 125 1 119Z'],
    ['Hamstrings','M3 122Q14 127 22 121L19 153 8 155Z'],
    ['Calves','M7 164L19 163Q24 179 13 197L8 194Z']
  ];

  function diagram(areas) {
    function half(view) {
      const muscles = shared.concat(view).map(([name, d]) => {
        const active = areas.some(area => area === 'Full Body' || regions[name].test(area));
        return `<path d="${d}" class="${active ? 'highlight' : 'region'}"/>`;
      }).join('');
      return `<path d="${body}"/>${muscles}`;
    }
    function figure(view, x) {
      const side = half(view);
      return `<g transform="translate(${x} 0)"><ellipse cx="0" cy="17" rx="13" ry="16"/>
        ${side}<g transform="scale(-1 1)">${side}</g></g>`;
    }
    return `<svg class="focus-figure" viewBox="0 0 220 226" aria-hidden="true">
      ${figure(front,53)}${figure(back,167)}</svg>`;
  }

  function gallery(ex, base) {
    if (ex.images?.length) {
      return '<div class="exercise-detail-gallery">' + ex.images.map((src,i) =>
        `<div class="model-frame has-image"><img src="${base + src}" alt="${ex.name}${ex.images.length > 1 ? ' position ' + (i+1) : ''}"></div>`
      ).join('') + '</div>';
    }
    const areas = ex.muscles;
    return `<figure class="focus-map">${diagram(areas)}
      <figcaption><h4>Training focus</h4>${areas.join(' · ')}</figcaption></figure>`;
  }
  window.igniteMedia = { gallery, diagram };
})();
