(() => {
  const box = document.querySelector('#plan-order .brief-options');
  if (!box) return;
  const field = id => box.querySelector('#ref-' + id);
  function update() {
    const option = field('product').selectedOptions[0];
    const route = field('route').selectedOptions[0];
    const { format, pack, tip } = option.dataset;
    const units = field('units').value.replace(/[^0-9]/g, '').replace(/^0+/, '');
    field('units').value = units;
    field('link').href = '/products/' + option.value;
    field('pack').textContent = pack;
    field('tip').textContent = tip;
    for (const sample of [false, true]) {
      const request = sample ? 'Ingredients and samples' :
        route.value === 'brand' ? 'Private label and carton' : 'Quote breakdown';
      const purchase_brief = [
        sample ? 'Please quote sample availability, fees and freight. Do not ship yet.' :
          'Please quote the minimum order and price breaks, with packaging and freight shown separately.',
        option.text + ' — ' + pack, field('link').href,
        'Route: ' + route.text, units && 'Estimated packs: ' + units,
        {
          'creatine-gummies': 'Please confirm creatine per serving and share the serving information for this pack.',
          'creatine-hydration': 'Please confirm net weight, servings per pouch and creatine per serving.',
          'daily-probiotic': 'Please confirm strains, the date the declared count applies to and storage requirements.',
          'pumpkin-seed-oil-drops': 'Please confirm dropper type, carton dimensions and packed shipping weight.',
          'slippery-elm-powder': 'Please confirm the minimum for the selected pouch and any printing charges.'
        }[option.value], 'Destination country and postal code: '
      ].filter(Boolean).join('\n');
      field(sample ? 'sample' : 'quote').href = '/contact?' + new URLSearchParams({
        product: option.text, category: format, route_id: route.value, units, request, purchase_brief
      }) + '#quote';
    }
  }
  box.addEventListener('input', update);
  box.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
  box.hidden = false;
})();
