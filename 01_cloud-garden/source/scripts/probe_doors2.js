(() => {
  const S = window.__app.ctx.scene, T = window.__app.ctx.THREE, out = [];
  const r = v => v.toArray().map(x => +x.toFixed(2));
  S.traverse(o => {
    if (!o.name || !/^(f3t\/doors|rf\/exterior\/arch-door\/hw-lever-fire-r|f3t\/)/.test(o.name)) return;
    if (o.isInstancedMesh && /hw-pull|lever-fire-r|hinge/.test(o.name)) {
      const m = new T.Matrix4(), p = new T.Vector3();
      for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); p.setFromMatrixPosition(m).applyMatrix4(o.matrixWorld); out.push(o.name + ' #' + i + ' ' + JSON.stringify(r(p))); }
      return;
    }
    if (o.name.split('/').length > 3) return;
    const b = new T.Box3().setFromObject(o); if (b.isEmpty()) return;
    out.push(o.name + ' ' + o.type + (o.visible ? '' : '(hid)') + ' ' + JSON.stringify([r(b.min), r(b.max)]));
  });
  return '\n' + out.join('\n');
})()
