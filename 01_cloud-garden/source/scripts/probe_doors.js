(() => {
  const S = window.__app.ctx.scene, T = window.__app.ctx.THREE, out = [], seen = {};
  S.traverse(o => {
    if (!o.name) return;
    const k = o.name.split('/').slice(0, 3).join('/');
    const isDoor = /door|문|entr|gate|exit|stair|elev|glass|curtain|window|opening/i.test(o.name);
    if (!isDoor && seen[k]) return;
    if (!isDoor && !/^(f3|f3t|rf|f4)/.test(o.name)) return;
    seen[k] = 1;
    const b = new T.Box3().setFromObject(o); if (b.isEmpty()) return;
    // only near terrace/rf areas
    if (b.max.y < 9.5 || b.min.y > 20) return;
    if (b.min.x > 60 || b.max.x < -5 || b.min.z > 10 || b.max.z < -45) return;
    const r = v => v.toArray().map(x => +x.toFixed(2));
    out.push(o.name + ' ' + o.type + ' ' + JSON.stringify([r(b.min), r(b.max)]));
  });
  return '\n' + out.slice(0, 400).join('\n');
})()
