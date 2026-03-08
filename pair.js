// pair.js — DexScreener Clone Pair Detail Logic

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmt(n) {
  if (!n) return '$0';
  if (n >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K';
  return '$' + n.toFixed(0);
}

function fmtPrice(p) {
  if (p >= 1000) return '$' + p.toLocaleString('en-US', { maximumFractionDigits: 2 });
  if (p >= 1) return '$' + p.toFixed(4);
  if (p >= 0.0001) return '$' + p.toFixed(6);
  return '$' + p.toExponential(4);
}

function fmtPct(v) {
  const cls = v >= 0 ? 'pct-green' : 'pct-red';
  const sign = v >= 0 ? '+' : '';
  return `<span class="${cls}">${sign}${v.toFixed(2)}%</span>`;
}

function tokenColor(sym) {
  let hash = 0;
  for (let i = 0; i < sym.length; i++) hash = sym.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 70%, 50%)`;
}

function chainColor(chain) {
  const map = { SOL: '#9945FF', ETH: '#627EEA', BSC: '#F3BA2F', BASE: '#0052FF', MATIC: '#8247E5' };
  return map[chain] || '#8892a4';
}

function randBetween(a, b) { return a + Math.random() * (b - a); }

function shortAddr(addr) {
  if (!addr) return '—';
  return addr.length > 12 ? addr.slice(0, 6) + '…' + addr.slice(-4) : addr;
}

function timeAgo(secsAgo) {
  if (secsAgo < 60) return `${secsAgo}s`;
  if (secsAgo < 3600) return `${Math.floor(secsAgo / 60)}m`;
  return `${Math.floor(secsAgo / 3600)}h`;
}

// ── Generate fake OHLC data ───────────────────────────────────────────────────
function generateOHLC(basePrice, count = 80, volatility = 0.03) {
  const data = [];
  let price = basePrice;
  const now = Date.now();
  const interval = 15 * 60 * 1000; // 15 min

  for (let i = count; i >= 0; i--) {
    const open = price;
    const change = (Math.random() - 0.48) * volatility;
    const high = open * (1 + Math.abs(change) + Math.random() * volatility * 0.5);
    const low = open * (1 - Math.abs(change) - Math.random() * volatility * 0.5);
    const close = open * (1 + change);
    price = close;

    data.push({
      x: now - i * interval,
      o: open,
      h: high,
      l: low,
      c: close
    });
  }
  return data;
}

// ── Generate fake trades ──────────────────────────────────────────────────────
function generateTrades(pair, count = 30) {
  const trades = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const isBuy = Math.random() > 0.45;
    const price = pair.price * (1 + (Math.random() - 0.5) * 0.02);
    const amount = randBetween(100, 50000);
    const total = price * amount;
    const secs = Math.floor(i * randBetween(5, 60));
    const addr = Array.from({ length: 6 }, () =>
      Math.floor(Math.random() * 16).toString(16)).join('') +
      '…' +
      Array.from({ length: 4 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

    trades.push({ isBuy, price, amount, total, secs, addr });
  }
  return trades;
}

// ── Render Trades ─────────────────────────────────────────────────────────────
function renderTrades(trades, pair) {
  const list = document.getElementById('tradesList');
  list.innerHTML = trades.map(t => `
    <div class="trade-row ${t.isBuy ? 'trade-buy' : 'trade-sell'}">
      <span class="trade-time">${timeAgo(t.secs)}</span>
      <span class="trade-type ${t.isBuy ? 'buy-label' : 'sell-label'}">${t.isBuy ? 'BUY' : 'SELL'}</span>
      <span>${fmtPrice(t.price)}</span>
      <span>${t.amount >= 1000 ? (t.amount / 1000).toFixed(1) + 'K' : t.amount.toFixed(0)}</span>
      <span>${fmt(t.total)}</span>
      <span class="trade-addr">${t.addr}</span>
    </div>
  `).join('');
}

// ── Render Chart ──────────────────────────────────────────────────────────────
let chartInstance = null;

function renderChart(pair) {
  const ctx = document.getElementById('priceChart').getContext('2d');
  if (chartInstance) chartInstance.destroy();

  const ohlc = generateOHLC(pair.price, 100, 0.04);

  // Build bar chart simulating candlesticks with custom plugin
  // We'll use a line chart + fill to simulate price action since financial plugin may not load
  const labels = ohlc.map(d => new Date(d.x).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  const closes = ohlc.map(d => d.c);
  const highs = ohlc.map(d => d.h);
  const lows = ohlc.map(d => d.l);

  const lastPrice = closes[closes.length - 1];
  const firstPrice = closes[0];
  const isUp = lastPrice >= firstPrice;
  const lineColor = isUp ? '#00d4aa' : '#ef4444';
  const fillColor = isUp ? 'rgba(0,212,170,0.08)' : 'rgba(239,68,68,0.08)';

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Price',
          data: closes,
          borderColor: lineColor,
          backgroundColor: fillColor,
          fill: true,
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2,
        },
        {
          label: 'High',
          data: highs,
          borderColor: 'transparent',
          backgroundColor: 'transparent',
          fill: false,
          pointRadius: 0,
          borderWidth: 0,
        },
        {
          label: 'Low',
          data: lows,
          borderColor: 'transparent',
          backgroundColor: 'transparent',
          fill: false,
          pointRadius: 0,
          borderWidth: 0,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1a1f2e',
          borderColor: '#2a2d3e',
          borderWidth: 1,
          titleColor: '#8892a4',
          bodyColor: '#e2e8f0',
          callbacks: {
            label: ctx => ' $' + ctx.parsed.y.toFixed(8)
          }
        }
      },
      scales: {
        x: {
          grid: { color: '#1a1f2e', drawBorder: false },
          ticks: {
            color: '#8892a4',
            maxTicksLimit: 8,
            maxRotation: 0,
          }
        },
        y: {
          position: 'right',
          grid: { color: '#1a1f2e', drawBorder: false },
          ticks: {
            color: '#8892a4',
            callback: v => fmtPrice(v)
          }
        }
      }
    }
  });
}

// ── Render Info Tabs ──────────────────────────────────────────────────────────
function renderInfoTab(tab, pair) {
  const el = document.getElementById('infoTabContent');

  if (tab === 'overview') {
    el.innerHTML = `
      <div class="info-grid">
        <div class="info-card">
          <div class="info-card-label">Symbol</div>
          <div class="info-card-val">${pair.symbol}</div>
        </div>
        <div class="info-card">
          <div class="info-card-label">Name</div>
          <div class="info-card-val">${pair.name}</div>
        </div>
        <div class="info-card">
          <div class="info-card-label">Chain</div>
          <div class="info-card-val">${pair.chain}</div>
        </div>
        <div class="info-card">
          <div class="info-card-label">Pair Age</div>
          <div class="info-card-val">${pair.age}</div>
        </div>
        <div class="info-card">
          <div class="info-card-label">24H Transactions</div>
          <div class="info-card-val">${pair.txns.toLocaleString()}</div>
        </div>
        <div class="info-card">
          <div class="info-card-label">Makers</div>
          <div class="info-card-val">${pair.makers.toLocaleString()}</div>
        </div>
        <div class="info-card">
          <div class="info-card-label">Liquidity</div>
          <div class="info-card-val">${fmt(pair.liquidity)}</div>
        </div>
        <div class="info-card">
          <div class="info-card-label">Market Cap</div>
          <div class="info-card-val">${fmt(pair.marketCap)}</div>
        </div>
        <div class="info-card">
          <div class="info-card-label">FDV</div>
          <div class="info-card-val">${fmt(pair.fdv)}</div>
        </div>
        <div class="info-card">
          <div class="info-card-label">Boosts</div>
          <div class="info-card-val">⚡ ${pair.boosts || 0}</div>
        </div>
      </div>
    `;
  } else if (tab === 'holders') {
    const holders = Array.from({ length: 10 }, (_, i) => ({
      addr: Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '…',
      pct: (Math.random() * (i === 0 ? 15 : 8) + 0.5).toFixed(2)
    })).sort((a, b) => b.pct - a.pct);

    el.innerHTML = `
      <div class="holders-list">
        ${holders.map((h, i) => `
          <div class="holder-row">
            <span class="holder-rank">#${i + 1}</span>
            <span class="holder-addr">${h.addr}</span>
            <div class="holder-bar-wrap">
              <div class="holder-bar" style="width:${Math.min(h.pct * 5, 100)}%"></div>
            </div>
            <span class="holder-pct">${h.pct}%</span>
          </div>
        `).join('')}
      </div>
    `;
  } else if (tab === 'info') {
    el.innerHTML = `
      <div class="info-grid">
        <div class="info-card full-width">
          <div class="info-card-label">Pair Address</div>
          <div class="info-card-val addr-full">${pair.pairAddress}</div>
        </div>
        <div class="info-card full-width">
          <div class="info-card-label">Quote Currency</div>
          <div class="info-card-val">${pair.quoteCurrency}</div>
        </div>
        <div class="info-card full-width">
          <div class="info-card-label">Network</div>
          <div class="info-card-val">${pair.chain === 'SOL' ? 'Solana' : pair.chain === 'ETH' ? 'Ethereum' : pair.chain === 'BSC' ? 'Binance Smart Chain' : pair.chain === 'BASE' ? 'Base' : pair.chain}</div>
        </div>
      </div>
    `;
  }
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const addr = params.get('pair');

  let pair = MOCK_PAIRS.find(p => p.pairAddress === addr);
  if (!pair) pair = MOCK_PAIRS[0]; // fallback

  // Set title
  document.title = `${pair.symbol}/${pair.quoteCurrency} — TRNCH Screener`;

  // Header
  const logo = document.getElementById('pairLogo');
  logo.textContent = pair.symbol.slice(0, 2).toUpperCase();
  logo.style.background = tokenColor(pair.symbol);

  document.getElementById('pairTitle').textContent = `${pair.symbol} / ${pair.quoteCurrency}`;

  const chainBadge = document.getElementById('pairChain');
  chainBadge.textContent = pair.chain;
  chainBadge.style.background = chainColor(pair.chain) + '22';
  chainBadge.style.color = chainColor(pair.chain);

  document.getElementById('pairAddr').textContent = shortAddr(pair.pairAddress);

  // Copy address
  document.getElementById('copyAddr').addEventListener('click', () => {
    navigator.clipboard.writeText(pair.pairAddress).then(() => {
      const btn = document.getElementById('copyAddr');
      btn.textContent = '✓';
      setTimeout(() => btn.textContent = '⧉', 1200);
    });
  });

  // Stats
  document.getElementById('statPrice').textContent = fmtPrice(pair.price);
  document.getElementById('stat5m').innerHTML = fmtPct(pair.change5m);
  document.getElementById('stat1h').innerHTML = fmtPct(pair.change1h);
  document.getElementById('stat6h').innerHTML = fmtPct(pair.change6h);
  document.getElementById('stat24h').innerHTML = fmtPct(pair.change24h);
  document.getElementById('statLiq').textContent = fmt(pair.liquidity);
  document.getElementById('statMcap').textContent = fmt(pair.marketCap);
  document.getElementById('statFdv').textContent = fmt(pair.fdv);
  document.getElementById('statVol').textContent = fmt(pair.volume);

  // Chart
  renderChart(pair);

  // Chart tabs
  document.querySelectorAll('.chart-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chart-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderChart(pair); // re-generates with same base for simplicity
    });
  });

  // Trades
  const trades = generateTrades(pair);
  renderTrades(trades, pair);

  // Info tabs
  renderInfoTab('overview', pair);
  document.querySelectorAll('.info-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.info-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderInfoTab(btn.dataset.info, pair);
    });
  });

  // Sidebar watchlist toggle
  const watchlistToggle = document.getElementById('watchlistToggle');
  const watchlistContent = document.getElementById('watchlistContent');
  const chevron = document.getElementById('watchlistChevron');
  if (watchlistToggle) {
    watchlistToggle.addEventListener('click', () => {
      const open = watchlistContent.style.display !== 'none';
      watchlistContent.style.display = open ? 'none' : 'block';
      chevron.textContent = open ? '▼' : '▲';
    });
  }

  // Sidebar search → redirect to index
  const searchInput = document.getElementById('sidebarSearch');
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        window.location.href = `index.html?q=${encodeURIComponent(searchInput.value)}`;
      }
    });
  }

  // Simulate live price tick
  setInterval(() => {
    const tick = pair.price * (1 + (Math.random() - 0.5) * 0.001);
    document.getElementById('statPrice').textContent = fmtPrice(tick);
  }, 2000);
});
