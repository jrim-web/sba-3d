(() => {
  const S = window.__app.ctx.scene, T = window.__app.ctx.THREE, out = [];
  const RE = /^(f3t\/(furniture|arch-canopy|arch-floor)|rf\/(furniture|arch-canopy|arch-floor|arch-louver)|pz\/(root|tripo|spot-group|backrest|haechi-v3|haechi-v4|stand|subject|spot)$)/;
  S.traverse(o => {
    if (!o.name || !RE.test(o.name) || /people/.test(o.name)) return;
    if (o.parent && o.parent.name && RE.test(o.parent.name) && !/^pz/.test(o.name)) return;   // 맨 위 것만
    const b = new T.Box3().setFromObject(o); if (b.isEmpty()) return;
    const r = v => v.toArray().map(x => +x.toFixed(2));
    out.push(o.name + ' ' + o.type + (o.visible ? '' : '(hid)') + ' kids' + o.children.length + ' ' + JSON.stringify([r(b.min), r(b.max)]));
  });
  return '\n' + out.join('\n');
})()
