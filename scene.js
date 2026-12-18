(function () {
  var W = 0, H = 0, SP = null, P = [];
  function mk(n) { P = []; for (var i = 0; i < n; i++) P.push({ x: Math.random() * W, y: Math.random() * H, z: .2 + Math.random() * .8, ph: Math.random() * 6.3, p: Math.random() }); }
  function init(S) { W = S.W; H = S.H; SP = AK.glow('rgba(255,214,228,1)', 30); mk(Math.round(360 * Math.min(1.5, (W * H) / 850000))); }
  function resize(w, h) { W = w; H = h; mk(P.length || 300); }
  function frame(c, S) {
    var t = S.t, p = S.p, dt = S.dt / 1000;
    var spring = AK.clamp((p - .55) / .4, 0, 1);
    c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < P.length; i++) {
      var f = P[i], z = f.z;
      var vy = (20 + z * 90) * (1 - spring * .45);
      var vx = Math.sin(t * .6 + f.ph) * (26 + spring * 60) * z;
      f.y += vy * dt; f.x += vx * dt + spring * 30 * dt * (f.p > .5 ? 1 : -1);
      if (f.y > H + 20) { f.y = -20; f.x = Math.random() * W; }
      if (f.x < -20) f.x = W; if (f.x > W + 20) f.x = 0;
      var r = (.6 + z * 2.2);
      if (f.p >= spring * 1.3) {
        c.globalAlpha = .06 + z * .3;
        c.drawImage(SP, f.x - r * 2.6, f.y - r * 2.6, r * 5.2, r * 5.2);
        c.globalAlpha = .5 + z * .4; c.fillStyle = '#f4f8ff';
        c.beginPath(); c.arc(f.x, f.y, r * .4, 0, 6.2832); c.fill();
      } else {
        c.save(); c.translate(f.x, f.y); c.rotate(f.ph + t * .6);
        c.globalAlpha = .75 * Math.max(.25, spring); c.fillStyle = 'rgba(255,196,214,.95)';
        c.beginPath(); c.ellipse(0, 0, r * 1.5, r * .75, 0, 0, 6.2832); c.fill();
        c.restore();
      }
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  AK.start({ init: init, frame: frame, resize: resize });
  AK.sound('assets/amb.mp3');
})();
