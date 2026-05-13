// Common utilities — petals, cart, translations
(function(){
  // ——— Steam particles (replaces cherry petals — feels more hot-kitchen)
  window.initSteam = (canvas) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = canvas.width = innerWidth;
    let h = canvas.height = innerHeight;
    const puffs = Array.from({length: 14}, () => ({
      x: Math.random()*w,
      y: h + Math.random()*200,
      r: 40 + Math.random()*80,
      vy: 0.3 + Math.random()*0.5,
      vx: (Math.random()-0.5)*0.3,
      a: 0.04 + Math.random()*0.06,
      phase: Math.random()*Math.PI*2
    }));
    addEventListener('resize', () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight; });
    let t = 0;
    function tick() {
      t += 0.01;
      ctx.clearRect(0,0,w,h);
      puffs.forEach(p => {
        p.y -= p.vy;
        p.x += p.vx + Math.sin(t + p.phase)*0.3;
        if (p.y < -p.r) { p.y = h + p.r; p.x = Math.random()*w; }
        const g = ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);
        g.addColorStop(0, `rgba(250,242,222,${p.a})`);
        g.addColorStop(1, 'rgba(250,242,222,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    tick();
  };

  // ——— Cart
  window.cart = {
    get: () => JSON.parse(localStorage.getItem('ikigai-cart') || '[]'),
    set: (v) => { localStorage.setItem('ikigai-cart', JSON.stringify(v)); window.dispatchEvent(new Event('cart-change')); },
    add: (item) => {
      const c = cart.get();
      const found = c.find(x => x.n === item.n);
      if (found) found.qty += 1;
      else c.push({...item, qty: 1});
      cart.set(c);
    },
    remove: (n) => cart.set(cart.get().filter(x => x.n !== n)),
    setQty: (n, q) => {
      const c = cart.get();
      const f = c.find(x => x.n === n);
      if (f) { f.qty = q; if (q <= 0) return cart.remove(n); cart.set(c); }
    },
    count: () => cart.get().reduce((s,i)=>s+i.qty, 0),
    total: () => cart.get().reduce((s,i)=>s + parseFloat(i.price)*i.qty, 0),
    clear: () => cart.set([])
  };
})();
