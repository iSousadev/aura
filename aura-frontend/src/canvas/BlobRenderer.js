const COLORS = ['#e6546b','#da8f72','#ffe792','#c9daa4','#8acbb5'];

export class BlobRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx    = canvas.getContext('2d');
    this.t      = Math.random() * 100;
    this.raf    = null;
    this._draw  = this._draw.bind(this);
    this._draw();
  }

  _r(theta, t) {
    return 170
      + 24 * Math.sin(theta * 2 + t * .28)
      + 15 * Math.sin(theta * 3 + t * .20)
      +  9 * Math.sin(theta * 5 + t * .32)
      +  5 * Math.sin(theta * 7 + t * .12);
  }

  _draw() {
    const { canvas: cv, ctx } = this;
    const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2;
    ctx.clearRect(0, 0, W, H);
    this.t += .006;
    const t = this.t;

    // ambient glow
    const g0 = ctx.createRadialGradient(cx,cy,0,cx,cy,210);
    g0.addColorStop(0,'rgba(138,203,181,.07)');
    g0.addColorStop(.5,'rgba(230,84,107,.04)');
    g0.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle = g0;
    ctx.beginPath(); ctx.arc(cx,cy,210,0,Math.PI*2); ctx.fill();

    // blob path
    const N = 180, pts = [];
    for (let i = 0; i <= N; i++) {
      const a  = (i / N) * Math.PI * 2;
      const ri = this._r(a, t);
      pts.push([cx + ri * Math.cos(a), cy + ri * Math.sin(a)]);
    }

    // rotating gradient
    const ang = t * .10;
    const grd = ctx.createLinearGradient(
      cx + 160 * Math.cos(ang),   cy + 160 * Math.sin(ang),
      cx + 160 * Math.cos(ang+Math.PI), cy + 160 * Math.sin(ang+Math.PI)
    );
    COLORS.forEach((c, i) => grd.addColorStop(i / COLORS.length, c));
    grd.addColorStop(1, COLORS[0]);

    ctx.save();
    this._drawPath(ctx, pts);
    ctx.fillStyle  = grd;
    ctx.globalAlpha = .72;
    ctx.fill();

    // edge fade
    const maxR = this._r(0, t) + 12;
    const fade = ctx.createRadialGradient(cx,cy,maxR*.54,cx,cy,maxR);
    fade.addColorStop(0,'rgba(12,11,14,0)');
    fade.addColorStop(1,'rgba(12,11,14,.93)');
    this._drawPath(ctx, pts);
    ctx.globalAlpha = 1;
    ctx.fillStyle   = fade;
    ctx.fill();
    ctx.restore();

    this.raf = requestAnimationFrame(this._draw);
  }

  _drawPath(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i+1][0]) / 2;
      const my = (pts[i][1] + pts[i+1][1]) / 2;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    ctx.closePath();
  }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
  }
}