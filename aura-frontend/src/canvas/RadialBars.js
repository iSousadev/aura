const COLORS = ['#e6546b','#da8f72','#ffe792','#c9daa4','#8acbb5'];

function hexToRgb(h) {
  return [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)];
}

const N    = 80;
const RI   = 88;
const BMAX = 86;
const BMIN = 4;

export class RadialBars {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx    = canvas.getContext('2d');
    this.t      = 0;
    this.raf    = null;

    // analyser state
    this.analyser      = null;
    this.freqData      = null;
    this.audioConnected = false;

    // per-bar params
    this.bars = Array.from({ length: N }, () => ({
      ph:  Math.random() * Math.PI * 2,
      fr:  0.35 + Math.random() * 0.65,
      am:  0.5  + Math.random() * 0.5,
      of:  Math.random() * 0.4,
      cur: BMIN,
    }));

    this._draw = this._draw.bind(this);
    this._draw();
  }

  // ── public: connect a MediaStream (LiveKit agent audio track) ──
  connectStream(stream) {
    try {
      const ac  = new (window.AudioContext || window.webkitAudioContext)();
      const src = ac.createMediaStreamSource(stream);
      this.analyser = ac.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.75;
      src.connect(this.analyser);
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);
      this.audioConnected = true;
      console.log('[AURA] Audio stream conectado ao visualizador');
    } catch (e) {
      console.warn('[AURA] Falha ao conectar audio stream:', e);
    }
  }

  _audioHeight(i) {
    if (!this.audioConnected || !this.analyser) return null;
    this.analyser.getByteFrequencyData(this.freqData);
    const binStart = Math.floor((i / N) * (this.freqData.length * 0.7));
    const binEnd   = Math.min(binStart + 3, this.freqData.length - 1);
    let sum = 0;
    for (let b = binStart; b <= binEnd; b++) sum += this.freqData[b];
    const avg = sum / (binEnd - binStart + 1);
    return BMIN + (BMAX - BMIN) * (avg / 255);
  }

  _draw() {
    const { canvas: cv, ctx } = this;
    const W = cv.width, H = cv.height, cx = W/2, cy = H/2;
    ctx.clearRect(0,0,W,H);
    this.t += .011;
    const t = this.t;

    // ambient glow
    const ga = ctx.createRadialGradient(cx,cy,RI,cx,cy,RI+BMAX+50);
    ga.addColorStop(0,'rgba(138,203,181,.09)');
    ga.addColorStop(.5,'rgba(218,143,114,.05)');
    ga.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle = ga;
    ctx.beginPath(); ctx.arc(cx,cy,RI+BMAX+55,0,Math.PI*2); ctx.fill();

    // inner circle
    const gi = ctx.createRadialGradient(cx-20,cy-20,0,cx,cy,RI);
    gi.addColorStop(0,'rgba(255,231,146,.14)');
    gi.addColorStop(.5,'rgba(138,203,181,.07)');
    gi.addColorStop(1,'rgba(138,203,181,.02)');
    ctx.beginPath(); ctx.arc(cx,cy,RI,0,Math.PI*2);
    ctx.fillStyle = gi; ctx.fill();
    ctx.beginPath(); ctx.arc(cx,cy,RI,0,Math.PI*2);
    ctx.strokeStyle = 'rgba(138,203,181,.18)'; ctx.lineWidth = 1.5; ctx.stroke();

    // bars
    for (let i = 0; i < N; i++) {
      const b     = this.bars[i];
      const theta = (i / N) * Math.PI * 2 - Math.PI / 2;

      const audioH = this._audioHeight(i);
      let targetH;
      if (audioH !== null) {
        targetH = audioH;
      } else {
        const raw = b.am * (
          .5 * Math.sin(t * b.fr      + b.ph)
        + .3 * Math.sin(t * b.fr*1.6  + b.ph + 1.1)
        + .2 * Math.sin(t * .18       + b.of  * Math.PI * 2)
        );
        targetH = BMIN + (BMAX - BMIN) * Math.max(0, raw * .5 + .5);
      }

      const lerpSpeed = this.audioConnected ? 0.18 : 0.06;
      b.cur += (targetH - b.cur) * lerpSpeed;
      const h = b.cur;

      const ci  = Math.floor((i / N) * COLORS.length) % COLORS.length;
      const cn  = (ci + 1) % COLORS.length;
      const mix = (i / N) * COLORS.length - Math.floor((i / N) * COLORS.length);
      const r1  = hexToRgb(COLORS[ci]), r2 = hexToRgb(COLORS[cn]);
      const r   = Math.round(r1[0] + (r2[0]-r1[0]) * mix);
      const g   = Math.round(r1[1] + (r2[1]-r1[1]) * mix);
      const bl  = Math.round(r1[2] + (r2[2]-r1[2]) * mix);
      const alpha = .28 + .72 * (h / BMAX);

      ctx.save();
      ctx.translate(cx,cy); ctx.rotate(theta + Math.PI/2); ctx.translate(-cx,-cy);
      const bx = cx - 1.5, by = cy + RI + 3;
      const lg = ctx.createLinearGradient(0,by,0,by+h);
      lg.addColorStop(0,  `rgba(${r},${g},${bl},.05)`);
      lg.addColorStop(1,  `rgba(${r},${g},${bl},${alpha})`);
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.roundRect(bx, by, 3, Math.max(1, h), [1,1,2,2]);
      ctx.fill();
      ctx.restore();
    }

    // mic icon
    ctx.save();
    ctx.globalAlpha  = .45;
    ctx.strokeStyle  = '#8acbb5';
    ctx.lineWidth    = 2;
    ctx.lineCap      = 'round';
    ctx.beginPath(); ctx.roundRect(cx-8, cy-17, 16, 22, 8); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy+5, 13, Math.PI, 0); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy+18); ctx.lineTo(cx, cy+26);
    ctx.moveTo(cx-7, cy+26); ctx.lineTo(cx+7, cy+26);
    ctx.stroke();
    ctx.restore();

    this.raf = requestAnimationFrame(this._draw);
  }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
  }
}