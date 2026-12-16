// Mouvement brownien géométrique illustratif, sans données de marché.
(() => {
  const figure = document.querySelector('#simulation');
  const chart = document.querySelector('#chart');
  const status = document.querySelector('#status');
  const steps = 252;
  const volatility = 0.20;
  const drift = 0.04;
  let run = 0;

  // Une première vue reproductible, puis un nouvel échantillon à chaque clic.
  function simulate() {
    let seed = 752 + run * 317;
    function uniform() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return (seed + 0.5) / 4294967296;
    }
    const paths = Array.from({ length: 32 }, () => {
      const prices = [100];
      for (let t = 1; t <= steps; t++) {
        const z = Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform());
        const change = (drift - volatility ** 2 / 2) / steps + volatility * z / Math.sqrt(steps);
        prices.push(prices[t - 1] * Math.exp(change));
      }
      return prices;
    });
    const spread = Math.max(40, ...paths.flat().map(v => Math.abs(v - 100)));
    const tick = 5 * Math.ceil(spread / 10);
    const x = t => 13 + 439 * t / steps;
    const y = v => 145 - (v - 100) * 64 / tick;
    const svg = [];
    for (let i = -2; i <= 2; i++) {
      const n = 100 + i * tick;
      svg.push(`<path class="rule" d="M13 ${y(n)}H452"/><text x="497" y="${y(n) + 4}" text-anchor="end">${n}</text>`);
    }
    for (let i = 0; i <= 4; i++) {
      const pos = x(i * steps / 4);
      const label = i === 0 ? 'J0' : i * 3 + ' mois';
      svg.push(`<path class="rule" d="M${pos} 17V273"/><text x="${pos}" y="302" text-anchor="middle">${label}</text>`);
    }
    paths.forEach((prices, i) => {
      const points = prices.map((price, t) => x(t).toFixed(1) + ',' + y(price).toFixed(1)).join(' ');
      const line = i === paths.length - 1 ? 'highlight' : i % 5 === 0 ? 'dark' : 'light';
      svg.push(`<polyline class="${line}" points="${points}"/>`);
    });
    svg.push(`<circle cx="13" cy="145" r="4" fill="#103f39"/><circle cx="452" cy="${y(paths.at(-1).at(-1))}" r="4.5" fill="#cd4b1f"/>`);
    chart.innerHTML = svg.join('');
    if (run) status.textContent = '32 trajectoires · 1 an · Essai ' + (run + 1);
    run++;
  }
  simulate();
  figure.hidden = false;
  document.querySelector('#replay').addEventListener('click', simulate);
})();
