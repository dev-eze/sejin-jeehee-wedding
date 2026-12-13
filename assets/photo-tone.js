(() => {
  // sRGB curves for the eight different lighting conditions. Input steps are 1/8.
  const recipes = {
    2: [0.54,[12,54,89,122,155,187,217,240,252],[15,55,90,125,159,193,222,242,250],[18,56,93,130,166,200,227,243,249]],
    4: [0.65,[8,43,81,122,160,192,217,237,251],[12,44,82,118,152,184,211,234,248],[15,47,83,117,151,182,210,233,247]],
    5: [0.6,[6,36,71,106,141,175,207,233,252],[10,37,68,100,133,168,201,229,249],[13,43,75,104,135,168,199,227,248]],
    6: [0.76,[10,41,81,121,157,190,220,242,253],[13,42,75,110,146,181,212,236,249],[16,46,80,116,152,189,219,240,248]],
    8: [0.78,[8,37,74,111,145,178,210,235,252],[11,38,69,101,134,167,201,229,249],[14,43,74,106,139,174,206,232,248]]
  };
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('aria-hidden','true');
  svg.style.cssText='position:absolute;width:0;height:0;pointer-events:none';
  svg.innerHTML='<defs>'+Object.entries(recipes).map(([id,[s,...tables]])=>
    '<filter id="story-tone-'+id+'" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">'+
    '<feColorMatrix type="saturate" values="'+s+'"/><feComponentTransfer>'+
    tables.map((values,j)=>'<feFunc'+'RGB'[j]+' type="table" tableValues="'+values.map(v=>(v/255).toFixed(5)).join(' ')+'"/>').join('')+
    '</feComponentTransfer></filter>').join('')+'</defs>';
  document.body.appendChild(svg);
  window.applyStoryTone = (img, name) => {
    const story=/^story-0([1-8])\.jpg$/.exec(name);
    if(story && recipes[story[1]]) img.style.filter='url(#story-tone-'+story[1]+')';
  };
})();
