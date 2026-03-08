// app.js — DexScreener Clone Main Logic

// ── Helpers ──────────────────────────────────────────────────────────────────
function fmt(n) {
  if (n >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K';
  return '$' + n.toFixed(0);
}

function fmtNum(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return n.toString();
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

function chainColor(chain) {
  const map = {
    SOL: '#9945FF', ETH: '#627EEA', BSC: '#F3BA2F',
    BASE: '#0052FF', MATIC: '#8247E5', ARB: '#28A0F0'
  };
  return map[chain] || '#8892a4';
}

function chainEmoji(chain) {
  const map = {
    SOL: '◎', ETH: 'Ξ', BSC: '⬡', BASE: '🔵', MATIC: '⬟', ARB: '🔷'
  };
  return map[chain] || '●';
}

function tokenInitials(sym) {
  return sym.slice(0, 2).toUpperCase();
}

function tokenColor(sym) {
  let hash = 0;
  for (let i = 0; i < sym.length; i++) hash = sym.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 70%, 50%)`;
}

// ── State ─────────────────────────────────────────────────────────────────────
let currentView = 'top';
let currentTab = 'trending';
let currentChain = 'SOL';
let searchQuery = '';
let sortCol = null;
let sortDir = 1;

// ── Render Table ──────────────────────────────────────────────────────────────
function getFilteredData() {
  let data = [...MOCK_PAIRS];

  // Chain filter
  if (currentChain !== 'all') {
    data = data.filter(p => p.chain === currentChain);
  }

  // Search
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    data = data.filter(p =>
      p.symbol.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q)
    );
  }

  // View filter
  if (currentView === 'gainers') {
    data = data.filter(p => p.change24h > 0).sort((a, b) => b.change24h - a.change24h);
  } else if (currentView === 'new') {
    data = data.sort((a, b) => a.ageHours - b.ageHours);
  }

  // Tab sort
  if (currentTab === '5m') data.sort((a, b) => b.change5m - a.change5m);
  else if (currentTab === '1h') data.sort((a, b) => b.change1h - a.change1h);
  else if (currentTab === '6h') data.sort((a, b) => b.change6h - a.change6h);
  else if (currentTab === '24h') data.sort((a, b) => b.change24h - a.change24h);

  // Manual sort
  if (sortCol) {
    data.sort((a, b) => {
      let av = a[sortCol], bv = b[sortCol];
      if (typeof av === 'string') return av.localeCompare(bv) * sortDir;
      return (av - bv) * sortDir;
    });
  }

  return data;
}

function renderTable() {
  const tbody = document.getElementById('tokenTableBody');
  const data = getFilteredData();

  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="11" style="text-align:center;padding:40px;color:#8892a4">No pairs found</td></tr>`;
    return;
  }

  tbody.innerHTML = data.map((p, i) => {
    const bg = tokenColor(p.symbol);
    const chainCol = chainColor(p.chain);
    const addr = p.pairAddress.length > 8
      ? p.pairAddress.slice(0, 6) + '…' + p.pairAddress.slice(-4)
      : p.pairAddress;

    return `
    <tr class="token-row" onclick="goToPair('${p.pairAddress}')">
      <td class="td-rank">${i + 1}</td>
      <td class="td-token">
        <div class="token-cell">
          <div class="token-logo" style="background:${bg}">
              ${p.imageUrl ? `<img src="${p.imageUrl}" onerror="this.style.display='none'" alt="${p.symbol}" />` : `<img src="https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/${p.pairAddress}/logo.png" onerror="this.style.display='none'" alt="${p.symbol}" />`}
              <span class="token-logo-fallback">${tokenInitials(p.symbol)}</span>
            </div>
          <div class="token-info">
            <div class="token-symbols">
              <span class="token-sym">${p.symbol}</span>
              <span class="token-quote">/${p.quoteCurrency}</span>
              <span class="chain-badge" style="background:${chainCol}22;color:${chainCol}">${p.chain}</span>
              ${p.boosts ? `<span class="boost-badge">⚡${p.boosts}</span>` : ''}
            </div>
            <div class="token-name">${p.name}</div>
          </div>
        </div>
      </td>
      <td class="td-num">${fmtPrice(p.price)}</td>
      <td class="td-num">${p.age}</td>
      <td class="td-num">${fmtNum(p.txns)}</td>
      <td class="td-num">${fmt(p.volume)}</td>
      <td class="td-num">${fmtNum(p.makers)}</td>
      <td class="td-num">${fmtPct(p.change5m)}</td>
      <td class="td-num">${fmtPct(p.change1h)}</td>
      <td class="td-num">${fmtPct(p.change6h)}</td>
      <td class="td-num">${fmtPct(p.change24h)}</td>
    </tr>`;
  }).join('');
}

function goToPair(addr) {
  window.location.href = `pair.html?pair=${addr}`;
}

// ── Event Listeners ────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderTable();

  // Header tabs
  document.querySelectorAll('.header-tab[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.header-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTab = btn.dataset.tab;
      sortCol = null;
      renderTable();
    });
  });

  // View buttons
  document.querySelectorAll('.view-btn[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.dataset.view;
      sortCol = null;
      renderTable();
    });
  });

  // Chain filter
  document.querySelectorAll('.chain-item[data-chain]').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.chain-item').forEach(c => c.classList.remove('active'));
      item.classList.add('active');
      currentChain = item.dataset.chain;
      renderTable();
    });
  });

  // Search
  const searchInput = document.getElementById('sidebarSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderTable();
    });
  }

  // Column sort
  document.querySelectorAll('th[data-sort]').forEach(th => {
    th.style.cursor = 'pointer';
    th.addEventListener('click', () => {
      const col = th.dataset.sort;
      const colMap = {
        rank: 'rank', price: 'price', age: 'ageHours',
        txns: 'txns', volume: 'volume', makers: 'makers',
        change5m: 'change5m', change1h: 'change1h',
        change6h: 'change6h', change24h: 'change24h'
      };
      const key = colMap[col] || col;
      if (sortCol === key) sortDir *= -1;
      else { sortCol = key; sortDir = -1; }
      renderTable();
    });
  });

  // Sidebar toggle (mobile)
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // Watchlist toggle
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

  // Animate stats
  animateValue('totalVol', 0, 16.99, 1200, v => `$${v.toFixed(2)}B`);
  animateValue('totalTxns', 0, 40466900, 1500, v => Math.floor(v).toLocaleString());
});

function animateValue(id, start, end, duration, format) {
  const el = document.getElementById(id);
  if (!el) return;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = format(start + (end - start) * eased);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
