"use strict";
// Figure degli oggetti, usate dal gioco e dalla pagina di gestione.
const KINDS = ["Stella", "Gemma", "Moneta", "Fantasma", "Fungo"];
const shape = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); };
const fill = (c, col) => { c.fillStyle = col; c.fill(); };
function eyes(c, y, dx, r) {
  for (const s of [-1, 1]) {
    c.beginPath(); c.ellipse(s * dx, y, r, r * 1.35, 0, 0, 7); fill(c, "#06323b");
    c.beginPath(); c.arc(s * dx - r * .25, y - r * .5, r * .35, 0, 7); fill(c, "#fff");
  }
}
// ogni figura sta in un quadrato largo 1, centrato in 0,0
const SPRITES = [
  c => { // stella
    const p = []; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? .25 : .47; p.push([Math.cos(a) * r, Math.sin(a) * r + .03]); }
    c.lineJoin = "round"; c.lineWidth = .08; shape(c, p); c.strokeStyle = "#ffc21a"; c.stroke(); fill(c, "#ffc21a");
    c.save(); c.clip(); c.beginPath(); c.rect(.06, -.6, .6, 1.2); fill(c, "#f39a12"); c.restore();
    eyes(c, .02, .1, .04); c.beginPath(); c.arc(0, .1, .06, .2, Math.PI - .2); c.lineWidth = .025; c.strokeStyle = "#06323b"; c.stroke();
  },
  c => { // gemma
    shape(c, [[-.46, -.14], [-.25, -.4], [.25, -.4], [.46, -.14], [0, .46]]); fill(c, "#e4325f");
    shape(c, [[-.46, -.14], [-.2, -.14], [0, .46]]); fill(c, "#ff6d8f");
    shape(c, [[.46, -.14], [.2, -.14], [0, .46]]); fill(c, "#ad1a45");
    shape(c, [[-.46, -.14], [-.25, -.4], [-.2, -.14]]); fill(c, "#ffc0cf");
    shape(c, [[-.2, -.14], [0, -.4], [.2, -.14]]); fill(c, "#ff8fab");
    shape(c, [[.46, -.14], [.25, -.4], [.2, -.14]]); fill(c, "#d0264f");
  },
  c => { // moneta
    c.beginPath(); c.arc(.04, 0, .44, 0, 7); fill(c, "#b9700a");
    c.beginPath(); c.arc(-.02, 0, .44, 0, 7); fill(c, "#ffcb2e");
    c.beginPath(); c.arc(-.02, 0, .33, 0, 7); fill(c, "#f0a51a");
    c.beginPath(); c.arc(-.02, .02, .31, 0, 7); fill(c, "#ffd95c");
    c.fillStyle = "#b9700a"; c.fillRect(-.07, -.19, .1, .4);
    c.beginPath(); c.arc(-.02, 0, .39, 3.5, 4.4); c.lineWidth = .035; c.strokeStyle = "#fff4c2"; c.stroke();
  },
  c => { // fantasma
    const body = () => { c.beginPath(); c.moveTo(-.36, .44); c.lineTo(-.36, -.08); c.bezierCurveTo(-.36, -.6, .36, -.6, .36, -.08); c.lineTo(.36, .44); c.quadraticCurveTo(.24, .28, .12, .42); c.quadraticCurveTo(0, .28, -.12, .42); c.quadraticCurveTo(-.24, .28, -.36, .44); };
    body(); fill(c, "#fff"); c.save(); c.clip(); c.beginPath(); c.ellipse(.36, .1, .22, .7, 0, 0, 7); fill(c, "#bfe0ea"); c.restore();
    eyes(c, -.12, .13, .055); c.beginPath(); c.ellipse(0, .06, .05, .07, 0, 0, 7); fill(c, "#d8344a");
  },
  c => { // fungo
    c.beginPath(); c.roundRect ? c.roundRect(-.19, -.05, .38, .5, .14) : c.rect(-.19, -.05, .38, .5); fill(c, "#fff0d2");
    c.save(); c.clip(); c.fillStyle = "#e5c690"; c.fillRect(.07, -.1, .2, .6); c.restore();
    c.beginPath(); c.moveTo(-.48, .06); c.bezierCurveTo(-.46, -.62, .46, -.62, .48, .06); c.quadraticCurveTo(0, .2, -.48, .06); fill(c, "#e23b2e");
    c.save(); c.clip(); c.beginPath(); c.ellipse(.42, -.02, .2, .5, 0, 0, 7); fill(c, "#b4231c");
    for (const [x, y, r] of [[-.05, -.27, .1], [-.32, -.08, .08], [.21, -.1, .085]]) { c.beginPath(); c.arc(x, y, r, 0, 7); fill(c, "#fff"); }
    c.restore(); eyes(c, .23, .075, .03);
  }
];
function sprite(c, k, x, y, size, alpha = 1) { c.save(); c.globalAlpha = alpha; c.translate(x, y); c.scale(size, size); SPRITES[k](c); c.restore(); }
function icon(k) { const c = document.createElement("canvas"); c.width = c.height = 96; sprite(c.getContext("2d"), k, 48, 48, 92); return c; }
