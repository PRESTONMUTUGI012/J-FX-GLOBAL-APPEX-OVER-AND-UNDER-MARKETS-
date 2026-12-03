const DERIV_APP_ID = "34ZfveN7Be9dqW8mOCJAe";
const AFFILIATE_TOKEN = "3A2CFHPG722B";

const DEFAULT_MINUTE_TIMEFRAMES = ['1', '2', '3', '5', '10', '15', '30'];
const DEFAULT_SHIFT_SECONDS = 12;
const MAX_RUNS_CAP = 6;
const DEFAULT_RUNS_TARGET = 3;

const OVER_UNDER_BARRIER_SPECS = [
    { key: 'OVER_2',  contractType: 'DIGITOVER',  botSide: 'OVER',  barrier: 2, defaultFeeder: 2, group: 'high_prob',   baseProb: 0.70, defaultTicks: 1, label: 'OVER 2 (70%)' },
    { key: 'OVER_3',  contractType: 'DIGITOVER',  botSide: 'OVER',  barrier: 3, defaultFeeder: 3, group: 'high_prob',   baseProb: 0.60, defaultTicks: 1, label: 'OVER 3 (60%)' },
    { key: 'UNDER_7', contractType: 'DIGITUNDER', botSide: 'UNDER', barrier: 7, defaultFeeder: 7, group: 'high_prob',   baseProb: 0.70, defaultTicks: 1, label: 'UNDER 7 (70%)' },
    { key: 'UNDER_6', contractType: 'DIGITUNDER', botSide: 'UNDER', barrier: 6, defaultFeeder: 6, group: 'high_prob',   baseProb: 0.60, defaultTicks: 1, label: 'UNDER 6 (60%)' },
    { key: 'OVER_4',  contractType: 'DIGITOVER',  botSide: 'OVER',  barrier: 4, defaultFeeder: 4, group: 'balanced',    baseProb: 0.50, defaultTicks: 2, label: 'OVER 4 (50%)' },
    { key: 'UNDER_5', contractType: 'DIGITUNDER', botSide: 'UNDER', barrier: 5, defaultFeeder: 5, group: 'balanced',    baseProb: 0.50, defaultTicks: 2, label: 'UNDER 5 (50%)' },
    { key: 'OVER_5',  contractType: 'DIGITOVER',  botSide: 'OVER',  barrier: 5, defaultFeeder: 5, group: 'high_payout', baseProb: 0.40, defaultTicks: 3, label: 'OVER 5 (40%)' },
    { key: 'UNDER_4', contractType: 'DIGITUNDER', botSide: 'UNDER', barrier: 4, defaultFeeder: 4, group: 'high_payout', baseProb: 0.40, defaultTicks: 3, label: 'UNDER 4 (40%)' },
    { key: 'OVER_6',  contractType: 'DIGITOVER',  botSide: 'OVER',  barrier: 6, defaultFeeder: 6, group: 'high_payout', baseProb: 0.30, defaultTicks: 4, label: 'OVER 6 (30%)' },
    { key: 'UNDER_3', contractType: 'DIGITUNDER', botSide: 'UNDER', barrier: 3, defaultFeeder: 3, group: 'high_payout', baseProb: 0.30, defaultTicks: 4, label: 'UNDER 3 (30%)' }
];

const exhaustiveAssets = [
    { symbol: 'R_10',     name: 'Volatility 10',      market: 'volatility',    pip: 3, base: 6321.456, tv: 'FX:EURUSD', defaultBarrier: 'OVER_2',  boatId: 1 },
    { symbol: 'R_25',     name: 'Volatility 25',      market: 'volatility',    pip: 3, base: 3120.104, tv: 'FX:GBPUSD', defaultBarrier: 'UNDER_7', boatId: 2 },
    { symbol: 'R_50',     name: 'Volatility 50',      market: 'volatility',    pip: 3, base: 2450.752, tv: 'FX:USDJPY', defaultBarrier: 'OVER_3',  boatId: 3 },
    { symbol: 'R_75',     name: 'Volatility 75',      market: 'volatility',    pip: 3, base: 8940.208, tv: 'FX:AUDUSD', defaultBarrier: 'UNDER_6', boatId: 3 },
    { symbol: 'R_100',    name: 'Volatility 100',     market: 'volatility',    pip: 3, base: 4120.905, tv: 'FX:USDCAD', defaultBarrier: 'OVER_4',  boatId: 4 },
    { symbol: '1HZ10V',   name: 'Volatility 10 (1s)', market: 'volatility_1s', pip: 2, base: 9452.18,  tv: 'FX:EURUSD', defaultBarrier: 'OVER_2',  boatId: 1 },
    { symbol: '1HZ25V',   name: 'Volatility 25 (1s)', market: 'volatility_1s', pip: 2, base: 5320.44,  tv: 'FX:GBPUSD', defaultBarrier: 'UNDER_7', boatId: 2 },
    { symbol: '1HZ50V',   name: 'Volatility 50 (1s)', market: 'volatility_1s', pip: 2, base: 48912.36, tv: 'FX:USDJPY', defaultBarrier: 'UNDER_5', boatId: 5 },
    { symbol: '1HZ75V',   name: 'Volatility 75 (1s)', market: 'volatility_1s', pip: 2, base: 12450.82, tv: 'FX:AUDUSD', defaultBarrier: 'OVER_5',  boatId: 6 },
    { symbol: '1HZ100V',  name: 'Volatility 100 (1s)',market: 'volatility_1s', pip: 2, base: 1428.64,  tv: 'FX:USDCHF', defaultBarrier: 'UNDER_4', boatId: 7 },
    { symbol: 'JD10',     name: 'Jump 10 Index',      market: 'jump',          pip: 2, base: 1240.58,  tv: 'FX:EURGBP', defaultBarrier: 'OVER_2',  boatId: 1 },
    { symbol: 'JD25',     name: 'Jump 25 Index',      market: 'jump',          pip: 2, base: 2150.82,  tv: 'FX:NZDUSD', defaultBarrier: 'UNDER_7', boatId: 2 },
    { symbol: 'JD50',     name: 'Jump 50 Index',      market: 'jump',          pip: 2, base: 3420.16,  tv: 'FX:AUDJPY', defaultBarrier: 'OVER_3',  boatId: 3 },
    { symbol: 'JD75',     name: 'Jump 75 Index',      market: 'jump',          pip: 2, base: 5120.44,  tv: 'FX:GBPJPY', defaultBarrier: 'OVER_6',  boatId: 8 },
    { symbol: 'JD100',    name: 'Jump 100 Index',     market: 'jump',          pip: 2, base: 8940.28,  tv: 'FX:EURUSD', defaultBarrier: 'UNDER_5', boatId: 5 }
];

let currentCategory = 'all';
let currentOuGroup = 'all';
let rotationCursor = 0;
let currentSymbol = exhaustiveAssets[0].symbol;
let activeCandleTf = '5';
let rotationIntervalSec = DEFAULT_SHIFT_SECONDS;
let shiftTimer = null;
let shiftCountdown = DEFAULT_SHIFT_SECONDS;
let cooldownUntil = 0;
let marketDataStore = {};
let activeAccountMode = 'demo';
let simulatedBalance = 1000.00;
let sessionNetPnl = 0;
let sessionWins = 0;
let sessionLosses = 0;
let consecutiveLosses = 0;
let lastExecutionTimestamp = 0;
let pendingContractId = null;
let activeAutomationMode = null;

function extractPipNormalizedDigit(quote, pipSize = 2) {
    const formatted = Number(quote).toFixed(pipSize);
    const ch = formatted.charAt(formatted.length - 1);
    return /\d/.test(ch) ? Number(ch) : 0;
}

function isDigitInTargetZone(d, spec) {
    if (spec.contractType === 'DIGITOVER') return d > spec.barrier;
    return d < spec.barrier;
}

function getSelectedRunsTarget() {
    const val = parseInt(document.getElementById('runs-target-input')?.value, 10);
    if (!isNaN(val) && val >= 1 && val <= MAX_RUNS_CAP) return val;
    return DEFAULT_RUNS_TARGET;
}

function getSelectedTickHold() {
    const val = parseInt(document.getElementById('tick-hold-input')?.value, 10);
    if (!isNaN(val) && val >= 1 && val <= 5) return val;
    return null;
}

function getLockedBarrierSpec() {
    const val = document.getElementById('barrier-override-select')?.value || 'auto';
    if (val === 'auto') return null;
    return OVER_UNDER_BARRIER_SPECS.find(s => s.key === val) || null;
}

function updateTickHoldOverride() {
    const ticks = getSelectedTickHold();
    Object.values(marketDataStore).forEach(st => {
        st.ticks = ticks || st.metrics.spec.defaultTicks;
    });
    updateSignalUI(currentSymbol);
    renderScanner();
}

function updateRunsTargetOverride() {
    const st = marketDataStore[currentSymbol];
    if (st) {
        st.runsTarget = getSelectedRunsTarget();
        st.runsCompleted = 0;
        updateSignalUI(currentSymbol);
    }
}

function updateRotationIntervalFromInput() {
    const val = parseInt(document.getElementById('loss-cooldown-sec')?.value, 10);
    rotationIntervalSec = (!isNaN(val) && val >= 4 && val <= 30) ? val : DEFAULT_SHIFT_SECONDS;
    shiftCountdown = Math.min(shiftCountdown, rotationIntervalSec);
    const pill = document.getElementById('shift-countdown-pill');
    if (pill) pill.innerText = `${shiftCountdown}s`;
}

function selectStableFeederDigit(digits, counts100, spec) {
    const opposingDigits = [];
    for (let d = 0; d < 10; d++) {
        if (!isDigitInTargetZone(d, spec)) opposingDigits.push(d);
    }
    if (opposingDigits.length === 0) return spec.defaultFeeder;

    const recent30 = digits.slice(-30);
    let bestDigit = spec.defaultFeeder;
    let bestScore = -1;
    opposingDigits.forEach(d => {
        const recentHits = recent30.filter(x => x === d).length;
        const boundaryBonus = (d === spec.barrier) ? 1.5 : 0;
        const score = recentHits + boundaryBonus + (counts100[d] * 0.05);
        if (score > bestScore) {
            bestScore = score;
            bestDigit = d;
        }
    });
    return bestDigit;
}

function computeOverUnderMetrics(digitStream, tickTimestamps, spec, lockedFeederDigit = null) {
    const digits = (digitStream && digitStream.length > 0) ? digitStream.slice(-100) : [];
    const n100 = Math.max(1, digits.length);
    const w25 = digits.slice(-25);
    const w50 = digits.slice(-50);
    const w100 = digits.slice(-100);

    const counts100 = Array(10).fill(0);
    w100.forEach(d => counts100[d]++);
    const pcts100 = counts100.map(c => Math.round((c / n100) * 100));

    const winRate = (arr) => {
        if (!arr.length) return Math.round(spec.baseProb * 100);
        const hits = arr.filter(d => isDigitInTargetZone(d, spec)).length;
        return Math.round((hits / arr.length) * 100);
    };
    const freq25 = winRate(w25);
    const freq50 = winRate(w50);
    const freq100 = winRate(w100);

    const p = spec.baseProb;
    const k = w50.filter(d => isDigitInTargetZone(d, spec)).length;
    const n = Math.max(1, w50.length);
    const denom = Math.sqrt(n * p * (1 - p));
    const zScore = denom > 0 ? Number(((k - n * p) / denom).toFixed(2)) : 0;

    let opposingStreak = 0;
    for (let i = digits.length - 1; i >= 0; i--) {
        if (!isDigitInTargetZone(digits[i], spec)) opposingStreak++;
        else break;
    }

    const ts = (tickTimestamps && tickTimestamps.length > 2) ? tickTimestamps.slice(-20) : [];
    let ticksPerSec = 1.2;
    if (ts.length >= 2) {
        const spanSec = Math.max(0.4, (ts[ts.length - 1] - ts[0]) / 1000);
        ticksPerSec = Number(((ts.length - 1) / spanSec).toFixed(1));
    }

    const entryDigit = (lockedFeederDigit !== null && lockedFeederDigit !== undefined)
        ? lockedFeederDigit
        : selectStableFeederDigit(digits, counts100, spec);

    let triggerMet = false;
    if (spec.group === 'high_prob') {
        triggerMet = opposingStreak >= 2 && zScore <= -1.0;
    } else if (spec.group === 'balanced') {
        const oppPct25 = 100 - freq25;
        triggerMet = opposingStreak >= 3 && oppPct25 >= 58;
    } else {
        const w20 = digits.slice(-20);
        const clusterPct20 = w20.length ? Math.round((w20.filter(d => isDigitInTargetZone(d, spec)).length / w20.length) * 100) : 0;
        triggerMet = clusterPct20 >= 35 || opposingStreak >= 4;
    }

    const qualityScore = Math.max(
        35,
        Math.min(
            99,
            Math.round(
                62 +
                (triggerMet ? 18 : 0) +
                Math.min(14, opposingStreak * 3) +
                Math.max(-12, Math.min(14, -zScore * 6)) -
                (ticksPerSec > 4.5 ? 15 : 0)
            )
        )
    );

    return {
        spec,
        freq25,
        freq50,
        freq100,
        zScore,
        opposingStreak,
        ticksPerSec,
        entryDigit,
        triggerMet,
        pcts100,
        qualityScore
    };
}

function selectBestOverUnderSpec(digitStream, tickTimestamps, fallbackKey = 'OVER_2', lockedSpec = null, lockedFeederDigit = null) {
    const manualLocked = getLockedBarrierSpec();
    if (manualLocked) {
        return computeOverUnderMetrics(digitStream, tickTimestamps, manualLocked, lockedFeederDigit);
    }
    if (lockedSpec) {
        return computeOverUnderMetrics(digitStream, tickTimestamps, lockedSpec, lockedFeederDigit);
    }

    let pool = OVER_UNDER_BARRIER_SPECS;
    if (currentOuGroup !== 'all') {
        pool = OVER_UNDER_BARRIER_SPECS.filter(s => s.group === currentOuGroup);
    }

    let best = null;
    pool.forEach(spec => {
        const m = computeOverUnderMetrics(digitStream, tickTimestamps, spec, null);
        const score = m.qualityScore + (m.triggerMet ? 20 : 0);
        if (!best || score > best.totalScore) {
            best = { ...m, totalScore: score };
        }
    });

    if (!best) {
        const fbSpec = OVER_UNDER_BARRIER_SPECS.find(s => s.key === fallbackKey) || OVER_UNDER_BARRIER_SPECS[0];
        best = computeOverUnderMetrics(digitStream, tickTimestamps, fbSpec, null);
    }
    return best;
}

function getMarketTypeLabel(marketKey) {
    if (marketKey === 'volatility_1s') return 'Vol 1s';
    if (marketKey === 'jump') return 'Jump';
    return 'Volatility';
}

exhaustiveAssets.forEach((a, idx) => {
    const tf = DEFAULT_MINUTE_TIMEFRAMES[idx % DEFAULT_MINUTE_TIMEFRAMES.length];
    const spec = OVER_UNDER_BARRIER_SPECS.find(s => s.key === a.defaultBarrier) || OVER_UNDER_BARRIER_SPECS[0];
    const overrideTicks = getSelectedTickHold();
    const ticks = overrideTicks || spec.defaultTicks;
    const initialDigit = extractPipNormalizedDigit(a.base, a.pip);
    const metrics = computeOverUnderMetrics([initialDigit], [Date.now()], spec, spec.defaultFeeder);

    marketDataStore[a.symbol] = {
        name: a.name,
        market: a.market,
        pip: a.pip,
        price: a.base.toFixed(a.pip),
        digitStream: [initialDigit],
        tickTimestamps: [Date.now()],
        timeframe: tf,
        ticks: ticks,
        runsTarget: DEFAULT_RUNS_TARGET,
        runsCompleted: 0,
        metrics: metrics,
        feederDigit: metrics.entryDigit,
        lockedSpec: null,
        lockedFeederDigit: null,
        lockedUntil: 0,
        boatId: a.boatId,
        lastTickDir: 'up'
    };
});

function hasTrueDerivTicksForSymbol(sym) {
    return Boolean(window.derivApiInstance && window.derivApiInstance.hasTrueDerivFeed(sym));
}

function evaluateStrictAPlusSetup(st, sym = currentSymbol) {
    const maxZ = parseFloat(document.getElementById('filter-max-zscore')?.value) || -1.2;
    const maxVel = parseFloat(document.getElementById('filter-max-velocity')?.value) || 4.5;
    const m = st.metrics;
    const trueDeriv = hasTrueDerivTicksForSymbol(sym);
    const hasEnoughTicks = st.digitStream.length >= 12;

    const velocityErratic = m.ticksPerSec > maxVel;
    const momentumLost = !m.triggerMet && m.zScore > maxZ;
    const isSignalValid = trueDeriv && hasEnoughTicks && !velocityErratic && (m.triggerMet || m.zScore <= maxZ);

    const wsErr = window.derivApiInstance && window.derivApiInstance.lastWsError ? ` (${window.derivApiInstance.lastWsError})` : "";

    const gradeLabel = !trueDeriv
        ? 'NO DERIV FEED'
        : isSignalValid
            ? `LOCKED D${m.entryDigit}`
            : (velocityErratic ? 'NOISY VEL' : 'SHIFTING');

    const statusText = !trueDeriv
        ? `WAITING FOR TRUE DERIV TICK STREAM ON ${sym}${wsErr}: No signals dropped without live Deriv tick data`
        : !hasEnoughTicks
            ? `COLLECTING DERIV TICKS (${st.digitStream.length}/12): Measuring rolling digit frequencies & Z-score`
            : isSignalValid
                ? `LOCKED FOR DERIV BOT: Copy setup -> Open ${sym} chart -> Confirm Digit ${m.entryDigit} appears -> Run Bot (${m.spec.label}, ${st.ticks}t, max ${st.runsTarget}/6 runs)`
                : `SIGNAL NOISY OR LOSING MOMENTUM (Z: ${m.zScore}, Streak: ${m.opposingStreak}t, Vel: ${m.ticksPerSec}t/s): Shifting asset & minute TF`;

    return {
        isAPlus: isSignalValid,
        isDistorted: trueDeriv && hasEnoughTicks && (velocityErratic || momentumLost),
        isFading: trueDeriv && hasEnoughTicks && !m.triggerMet && m.zScore > 0.4,
        trueDeriv,
        score: (trueDeriv ? 50 : 0) + m.qualityScore + (m.triggerMet ? 20 : 0),
        gradeLabel,
        statusText
    };
}

function updateBarrierOverride() {
    const overrideTicks = getSelectedTickHold();
    Object.values(marketDataStore).forEach((st, idx) => {
        st.lockedSpec = null;
        st.lockedFeederDigit = null;
        st.lockedUntil = 0;
        const fbKey = exhaustiveAssets[idx]?.defaultBarrier || 'OVER_2';
        st.metrics = selectBestOverUnderSpec(st.digitStream, st.tickTimestamps, fbKey, null, null);
        st.feederDigit = st.metrics.entryDigit;
        st.ticks = overrideTicks || st.metrics.spec.defaultTicks;
    });
    updateSignalUI(currentSymbol);
    renderScanner();
}

function refreshAllFilterStatuses() {
    updateBarrierOverride();
}

function logTransaction(msg, isHighlight = false) {
    const logContainer = document.getElementById('live-transaction-log');
    if (!logContainer) return;
    if (logContainer.querySelector('.italic')) logContainer.innerHTML = '';

    const time = new Date().toLocaleTimeString();
    const row = document.createElement('div');
    row.className = isHighlight
        ? 'p-1.5 rounded bg-emerald-950/80 border border-fxgreen text-fxgreen font-bold'
        : 'p-1 rounded bg-slate-950 border border-slate-800/80 text-slate-300';
    row.innerText = `[${time}] ${msg}`;
    logContainer.prepend(row);
    if (logContainer.children.length > 25) logContainer.lastChild.remove();
}

function dismissSplash() {
    const s = document.getElementById('splash-screen');
    if (s) { s.style.opacity = '0'; setTimeout(() => s.style.display = 'none', 300); }
}

function authDeriv() {
    if (window.derivApiInstance) {
        window.derivApiInstance.startOAuthLogin(AFFILIATE_TOKEN);
    }
}

function openDerivCashier(action) {
    const cashierUrl = action === 'withdraw'
        ? 'https://app.deriv.com/account/cashier/withdrawal'
        : 'https://app.deriv.com/account/cashier/deposit';
    window.open(cashierUrl, '_blank');
}

async function handleAccountSelect(accountId) {
    if (window.derivApiInstance && accountId) {
        const ok = await window.derivApiInstance.connectAuthenticatedWebSocket(accountId);
        if (ok) {
            const acc = window.derivApiInstance.accounts.find(a => a.account === accountId);
            const mode = acc && !acc.isVirtual ? 'real' : 'demo';
            activeAccountMode = mode;
            document.getElementById('btn-demo').className = mode === 'demo' ? "px-3 py-1 rounded-lg font-bold bg-emerald-600 text-white transition" : "px-3 py-1 rounded-lg font-semibold text-slate-400";
            document.getElementById('btn-real').className = mode === 'real' ? "px-3 py-1 rounded-lg font-bold bg-gold text-slate-950 transition" : "px-3 py-1 rounded-lg font-semibold text-slate-400";
            document.getElementById('account-id-label').innerText = mode === 'real' ? 'Real Balance' : 'Demo Balance';
            logTransaction(`Connected OTP WebSocket to ${accountId}`, true);
        }
    }
}

async function setMode(mode) {
    activeAccountMode = mode;
    document.getElementById('btn-demo').className = mode === 'demo' ? "px-3 py-1 rounded-lg font-bold bg-emerald-600 text-white transition" : "px-3 py-1 rounded-lg font-semibold text-slate-400";
    document.getElementById('btn-real').className = mode === 'real' ? "px-3 py-1 rounded-lg font-bold bg-gold text-slate-950 transition" : "px-3 py-1 rounded-lg font-semibold text-slate-400";
    document.getElementById('account-id-label').innerText = mode === 'real' ? 'Real Balance' : 'Demo Balance';

    if (window.derivApiInstance) {
        const switched = await window.derivApiInstance.switchAccountMode(mode);
        if (switched) {
            const sel = document.getElementById('account-selector');
            if (sel) sel.value = switched.account;
            logTransaction(`Switched to ${mode.toUpperCase()} Account (${switched.account})`, true);
        }
    }
}

function switchOuGroupFilter(groupKey) {
    currentOuGroup = groupKey;
    updateBarrierOverride();
}

function switchCategory(cat) {
    currentCategory = cat;
    ['all', 'volatility', 'volatility_1s', 'jump'].forEach(c => {
        const btn = document.getElementById(`cat-${c}`);
        if (btn) {
            btn.className = c === cat
                ? "bg-emerald-600 text-white font-bold py-1.5 px-1 rounded-lg transition"
                : "bg-slate-900 text-slate-300 py-1.5 px-1 rounded-lg transition border border-slate-800";
        }
    });
    renderScanner();
}

function changeChartTimeframe(tf, syncState = true) {
    activeCandleTf = String(tf);
    document.querySelectorAll('.tf-btn').forEach(btn => {
        btn.className = btn.dataset.tf === activeCandleTf
            ? "tf-btn px-2 py-1 rounded bg-emerald-600 text-white font-bold"
            : "tf-btn px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-300";
    });
    if (syncState && marketDataStore[currentSymbol]) {
        marketDataStore[currentSymbol].timeframe = activeCandleTf;
        updateSignalUI(currentSymbol);
    }
    initTradingView(currentSymbol, activeCandleTf);
}

function toggleChartFullscreen() {
    const w = document.getElementById('chart-card-wrapper');
    w.classList.toggle('fixed'); w.classList.toggle('inset-4'); w.classList.toggle('z-50');
}

function initTradingView(sym, tf = '5') {
    const c = document.getElementById('tradingview_advanced_chart');
    if (!c || typeof TradingView === 'undefined') return;
    c.innerHTML = '';
    const assetObj = exhaustiveAssets.find(a => a.symbol === sym);
    const tvSym = (assetObj && assetObj.tv) ? assetObj.tv : "FX:EURUSD";

    new TradingView.widget({
        width: "100%",
        height: "100%",
        symbol: tvSym,
        interval: tf,
        timezone: "Africa/Nairobi",
        theme: "dark",
        style: "1",
        locale: "en",
        toolbar_bg: "#030712",
        container_id: "tradingview_advanced_chart"
    });
}

function renderDigitHistogram(m, spec) {
    const strip = document.getElementById('digit-histogram-strip');
    if (!strip || !m) return;
    strip.innerHTML = '';
    for (let d = 0; d < 10; d++) {
        const pct = m.pcts100[d] || 0;
        const inZone = isDigitInTargetZone(d, spec);
        const isEntry = d === m.entryDigit;
        const colorCls = isEntry
            ? 'border-fxgreen text-fxgreen bg-emerald-950/70 font-black'
            : inZone
                ? 'border-cyan-500/60 text-cyan-300 bg-slate-950'
                : 'border-rose-500/50 text-rose-400 bg-slate-950';
        const cell = document.createElement('div');
        cell.className = `p-1 rounded border ${colorCls}`;
        cell.innerHTML = `<div>D${d}${isEntry ? '*' : ''}</div><div>${pct}%</div>`;
        strip.appendChild(cell);
    }
}

function buildCommandString(sym, st) {
    const m = st.metrics;
    const runsTarget = getSelectedRunsTarget();
    return `DERIV_BOT(Asset=${sym}, Contract=${m.spec.botSide}, Barrier=${m.spec.barrier}, ConfirmChartDigit=${m.entryDigit}, CandleTF=${st.timeframe}m, Ticks=${st.ticks}t, MaxRuns=${runsTarget}/6)`;
}

function updatePnlDisplay() {
    const badge = document.getElementById('pnl-summary-badge');
    const scoreEl = document.getElementById('metric-score');
    const streakEl = document.getElementById('noise-readout');

    if (badge) {
        const sign = sessionNetPnl >= 0 ? '+' : '';
        badge.innerText = `NET P&L: ${sign}$${sessionNetPnl.toFixed(2)}`;
        badge.className = sessionNetPnl >= 0
            ? "text-[10px] font-bold text-slate-950 bg-fxgreen px-2.5 py-1 rounded"
            : "text-[10px] font-bold text-white bg-rose-600 px-2.5 py-1 rounded";
    }
    if (scoreEl) scoreEl.innerText = `${sessionWins}W / ${sessionLosses}L`;
    if (streakEl) streakEl.innerText = `${consecutiveLosses}/2`;
}

function updateSignalUI(sym) {
    const st = marketDataStore[sym];
    if (!st) return;

    const m = st.metrics;
    const runsTarget = getSelectedRunsTarget();
    st.runsTarget = runsTarget;
    const gate = evaluateStrictAPlusSetup(st, sym);
    const cmdStr = buildCommandString(sym, st);

    if (typeof highlightActiveBoat === 'function') {
        highlightActiveBoat(st.boatId);
    }

    const filterBadge = document.getElementById('side-signal-live-badge');
    if (filterBadge) {
        filterBadge.innerText = gate.isAPlus ? `LOCKED • CONFIRM D${m.entryDigit}` : (gate.trueDeriv ? 'SCANNING / SHIFT' : 'NO DERIV FEED');
        filterBadge.className = gate.isAPlus
            ? 'text-[9px] font-black bg-fxgreen text-slate-950 px-2 py-0.5 rounded'
            : 'text-[9px] font-black bg-gold text-slate-950 px-2 py-0.5 rounded';
    }

    const oauthBadge = document.getElementById('oauth-connection-badge');
    if (oauthBadge && (!window.derivApiInstance || !window.derivApiInstance.isAuthorized)) {
        oauthBadge.innerText = gate.trueDeriv ? 'True Deriv Ticks' : 'Awaiting Deriv Ticks';
        oauthBadge.className = gate.trueDeriv
            ? 'text-[10px] font-mono font-bold text-fxgreen bg-emerald-950/70 px-2.5 py-1 rounded border border-fxgreen/40'
            : 'text-[10px] font-mono font-bold text-gold bg-amber-950/70 px-2.5 py-1 rounded border border-gold/40';
    }

    document.getElementById('chart-title-label').innerText = `${st.name} (${sym}) • ${st.timeframe}m • ${m.spec.label} • Confirm Feeder Digit ${m.entryDigit}`;
    document.getElementById('live-tick-symbol-tag').innerText = sym;
    document.getElementById('live-feeder-badge').innerText = m.entryDigit;
    document.getElementById('adaptive-shift-status').innerText = gate.isAPlus
        ? `LOCKED -> Copy to Deriv Bot -> Open ${sym} Chart -> Confirm Digit ${m.entryDigit} -> Run Bot (${runsTarget}/6 Runs)`
        : `Scanning ${st.name} | Auto-Shifts Asset & Minute TF if Noisy or Disturbed`;

    document.getElementById('side-sig-asset').innerText = `${sym} (${getMarketTypeLabel(st.market)})`;
    document.getElementById('side-sig-contract').innerText = m.spec.label;
    document.getElementById('side-sig-feeder').innerText = m.entryDigit;
    document.getElementById('side-sig-candle').innerText = `${st.timeframe}m Candle`;
    document.getElementById('side-sig-ticks').innerText = `${st.ticks} Tick${st.ticks > 1 ? 's' : ''}`;
    document.getElementById('side-sig-runs').innerText = `${st.runsCompleted} / ${runsTarget} Runs (Cap 6)`;
    document.getElementById('side-sig-boat').innerText = aiBoatsDirectory[st.boatId].name;
    document.getElementById('side-sig-command').innerText = cmdStr;

    const expBox = document.getElementById('expectancy-warning-box');
    const expBe = document.getElementById('exp-breakeven-rate');
    const expText = document.getElementById('exp-asymmetry-text');
    const expVerdict = document.getElementById('exp-filter-verdict');

    if (expBe && expText && expVerdict && expBox) {
        expBe.innerText = `Z: ${m.zScore} | Strk: ${m.opposingStreak}t`;
        expText.innerText = gate.statusText;
        expVerdict.innerText = gate.isAPlus
            ? `FEEDER DIGIT ${m.entryDigit} LOCKED • Confirm on Chart & Run Deriv Bot`
            : `STRICT DERIV GATE • Auto-Shifting TF/Asset on Noise or Momentum Loss`;
        expVerdict.className = gate.isAPlus ? 'text-[9px] font-bold text-fxgreen' : 'text-[9px] font-bold text-gold';
        expBox.className = gate.isAPlus
            ? 'bg-emerald-950/50 border border-fxgreen/50 rounded-xl p-2.5 space-y-1 text-[10px]'
            : 'bg-amber-950/40 border border-gold/50 rounded-xl p-2.5 space-y-1 text-[10px]';
    }

    document.getElementById('man-asset').innerText = `${sym} • Feeder Digit ${m.entryDigit}`;
    document.getElementById('man-strat').innerText = m.spec.label;
    document.getElementById('man-trigger').innerText = `${st.timeframe}m • ${st.ticks}t • ${runsTarget}/6 Runs`;

    document.getElementById('stable-entry-digit-display').innerText = m.entryDigit;
    document.getElementById('momentum-readout').innerText = `${st.timeframe}m / ${st.ticks}t`;
    document.getElementById('streak-lock-badge').innerText = `RUNS: ${st.runsCompleted}/${runsTarget}`;

    document.getElementById('metric-freq-windows').innerText = `${m.freq25}/${m.freq50}/${m.freq100}%`;
    document.getElementById('metric-zscore').innerText = `${m.zScore}`;
    document.getElementById('metric-streak').innerText = `${m.opposingStreak}t Opp`;
    document.getElementById('metric-velocity').innerText = `${m.ticksPerSec} t/s`;
    document.getElementById('metric-feed-status').innerText = gate.trueDeriv ? `LIVE (${st.digitStream.length}t)` : 'NO FEED';

    renderDigitHistogram(m, m.spec);
    updatePnlDisplay();
}

function findBestRankedProSetup(candidates) {
    let bestCandidate = null;
    let bestScore = -Infinity;

    candidates.forEach((asset, idx) => {
        const st = marketDataStore[asset.symbol];
        if (!st) return;

        const bestMetrics = selectBestOverUnderSpec(st.digitStream, st.tickTimestamps, asset.defaultBarrier, null, null);
        const gate = evaluateStrictAPlusSetup({ ...st, metrics: bestMetrics }, asset.symbol);

        DEFAULT_MINUTE_TIMEFRAMES.forEach((tf, tIdx) => {
            const tfBonus = (tf === '5' || tf === '3' || tf === '1') ? 2.0 : 0.6;
            const totalScore = gate.score + tfBonus - (tIdx * 0.05) - (idx * 0.02);
            if (totalScore > bestScore) {
                bestScore = totalScore;
                bestCandidate = { asset, timeframe: tf, metrics: bestMetrics };
            }
        });
    });

    return bestCandidate;
}

function selectSymbol(sym, name, rotateStrategy = true) {
    currentSymbol = sym;
    shiftCountdown = rotationIntervalSec;
    const st = marketDataStore[sym];
    if (!st) return;

    st.runsCompleted = 0;
    st.runsTarget = getSelectedRunsTarget();

    if (rotateStrategy) {
        st.lockedSpec = null;
        st.lockedFeederDigit = null;
        st.lockedUntil = 0;
        const fbKey = exhaustiveAssets.find(a => a.symbol === sym)?.defaultBarrier || 'OVER_2';
        st.metrics = selectBestOverUnderSpec(st.digitStream, st.tickTimestamps, fbKey, null, null);
        st.feederDigit = st.metrics.entryDigit;
    }

    const overrideTicks = getSelectedTickHold();
    st.ticks = overrideTicks || st.metrics.spec.defaultTicks;

    activeCandleTf = st.timeframe;
    changeChartTimeframe(activeCandleTf, false);
    updateSignalUI(sym);

    const gate = evaluateStrictAPlusSetup(st, sym);
    logTransaction(
        `${gate.isAPlus ? 'Locked Feeder Digit' : 'Scanner Shifted'} -> ${name} (${sym}) | ${st.metrics.spec.label} | Feeder Digit ${st.metrics.entryDigit} | ${st.timeframe}m • ${st.ticks}t • Max ${st.runsTarget}/6 Runs`,
        true
    );

    if (window.derivApiInstance) {
        window.derivApiInstance.subscribeTicks(sym, handleTick);
    }
    renderScanner();
}

function pickNextRotatedAsset() {
    const pool = currentCategory === 'all'
        ? exhaustiveAssets
        : exhaustiveAssets.filter(a => a.market === currentCategory);
    if (pool.length === 0) return exhaustiveAssets[0];

    const ordered = [];
    for (let i = 1; i <= pool.length; i++) {
        ordered.push(pool[(rotationCursor + i) % pool.length]);
    }

    const ranked = findBestRankedProSetup(ordered);
    if (ranked) {
        rotationCursor = pool.findIndex(a => a.symbol === ranked.asset.symbol);
        const mSt = marketDataStore[ranked.asset.symbol];
        mSt.timeframe = ranked.timeframe;
        mSt.metrics = ranked.metrics;
        mSt.feederDigit = ranked.metrics.entryDigit;
        return ranked.asset;
    }

    rotationCursor = (rotationCursor + 1) % pool.length;
    return pool[rotationCursor];
}

function forceNextMarketShift() {
    const nextAsset = pickNextRotatedAsset();
    if (nextAsset) {
        selectSymbol(nextAsset.symbol, nextAsset.name, true);
    }
}

function startActiveRotationLoop() {
    if (shiftTimer) clearInterval(shiftTimer);
    updateRotationIntervalFromInput();
    shiftCountdown = rotationIntervalSec;

    shiftTimer = setInterval(() => {
        shiftCountdown--;
        const pill = document.getElementById('shift-countdown-pill');
        if (pill) pill.innerText = `${Math.max(1, shiftCountdown)}s`;

        const st = marketDataStore[currentSymbol];
        const currentGate = evaluateStrictAPlusSetup(st, currentSymbol);
        if (shiftCountdown <= 0 && (!currentGate.isAPlus || currentGate.isFading)) {
            shiftCountdown = rotationIntervalSec;
            forceNextMarketShift();
        } else if (shiftCountdown <= 0) {
            shiftCountdown = rotationIntervalSec;
        }
    }, 1000);
}

function renderScanner() {
    const list = document.getElementById('scanner-market-list');
    if (!list) return;
    list.innerHTML = '';

    const trueDerivOnly = document.getElementById('strict-aplus-wait-toggle')?.checked;
    let filtered = currentCategory === 'all'
        ? exhaustiveAssets
        : exhaustiveAssets.filter(a => a.market === currentCategory);

    const sorted = [...filtered].sort((a, b) => {
        const gateA = evaluateStrictAPlusSetup(marketDataStore[a.symbol], a.symbol);
        const gateB = evaluateStrictAPlusSetup(marketDataStore[b.symbol], b.symbol);
        const flagA = (trueDerivOnly && gateA.trueDeriv && gateA.isAPlus) ? 1 : 0;
        const flagB = (trueDerivOnly && gateB.trueDeriv && gateB.isAPlus) ? 1 : 0;
        if (flagB !== flagA) return flagB - flagA;
        return gateB.score - gateA.score;
    });

    sorted.forEach(m => {
        const st = marketDataStore[m.symbol];
        const met = st.metrics;
        const gate = evaluateStrictAPlusSetup(st, m.symbol);
        const isSel = m.symbol === currentSymbol;
        const tickColor = st.lastTickDir === 'up' ? 'tick-up' : 'tick-down';

        const div = document.createElement('div');
        div.onclick = () => selectSymbol(m.symbol, m.name, true);
        div.className = `cursor-pointer p-2 rounded-xl border grid grid-cols-3 items-center text-[11px] transition ${isSel ? 'bg-emerald-950/70 border-fxgreen shadow-[0_0_10px_rgba(0,255,136,0.3)]' : 'bg-slate-900 border-slate-800 hover:border-emerald-500/50 hover:bg-slate-850'}`;
        div.innerHTML = `
            <div><div class="font-bold text-white truncate">${m.name}</div><div class="text-[9px] text-cyan-400">${st.timeframe}m • ${met.ticksPerSec} t/s</div></div>
            <div class="text-right"><div class="font-bold font-mono ${tickColor}" id="price-${m.symbol}">${met.spec.label}</div><div class="text-[9px] text-gold truncate">Feeder D:${met.entryDigit} • Z:${met.zScore}</div></div>
            <div class="text-right font-mono"><div class="text-fxgreen font-bold text-[10px]">Strk:${met.opposingStreak}t • ${met.qualityScore}%</div><div class="text-[9px] text-slate-400">${isSel ? 'ACTIVE' : gate.gradeLabel}</div></div>
        `;
        list.appendChild(div);
    });
}

function haltWithGuardrail(reason) {
    activeAutomationMode = null;
    pendingContractId = null;
    document.getElementById('tx-status-pill').innerText = `Guardrail & Shift: ${reason}`;
    logTransaction(`GUARDRAIL SECURED (${reason}) — Shifting to Next Over/Under Setup — ELHADARTGLOBALFX`, true);
    if (typeof triggerProfitAlert === 'function') {
        triggerProfitAlert(reason, sessionNetPnl);
    }
    forceNextMarketShift();
}

function settleSimulatedOutcome(stake, spec, tickDuration, isSignalValid) {
    const winProb = Math.min(0.78, spec.baseProb + (isSignalValid ? 0.04 : -0.02));
    const isWin = Math.random() < winProb;
    const payoutMult = spec.baseProb >= 0.65 ? 0.40 : (spec.baseProb >= 0.50 ? 0.85 : 1.35);

    if (isWin) {
        const profit = Number((stake * payoutMult).toFixed(2));
        sessionWins++;
        consecutiveLosses = 0;
        sessionNetPnl = Number((sessionNetPnl + profit).toFixed(2));
        simulatedBalance = Number((simulatedBalance + profit).toFixed(2));
        return { isWin: true, delta: profit };
    } else {
        const loss = Number(stake.toFixed(2));
        sessionLosses++;
        consecutiveLosses++;
        sessionNetPnl = Number((sessionNetPnl - loss).toFixed(2));
        simulatedBalance = Number(Math.max(0, simulatedBalance - loss).toFixed(2));
        return { isWin: false, delta: -loss };
    }
}

function recordOutcomeAndCheckGuardrails(sym, st, executorName, stake, tickDuration, runsTarget, isWin, delta) {
    const met = st.metrics;
    const cappedRuns = Math.min(MAX_RUNS_CAP, runsTarget);
    const tag = isWin ? `WIN +$${delta.toFixed(2)}` : `LOSS -$${Math.abs(delta).toFixed(2)}`;
    logTransaction(`Run ${st.runsCompleted}/${cappedRuns} (Max 6) | ${executorName} | ${sym} ${met.spec.label} (Feeder Digit ${met.entryDigit}, ${tickDuration}t) | ${tag}`, !isWin);

    const profitTarget = parseFloat(document.getElementById('session-profit-target')?.value) || 3.00;
    const maxStopLoss = parseFloat(document.getElementById('session-stop-loss')?.value) || 2.00;
    const now = Date.now();

    if (sessionNetPnl >= profitTarget) {
        haltWithGuardrail(`Profit Lock Secured (+$${sessionNetPnl.toFixed(2)})`);
        return;
    }

    if (!isWin) {
        cooldownUntil = now + 2500;
        if (consecutiveLosses >= 2) {
            haltWithGuardrail(`2-Loss Guard (${consecutiveLosses}/2) Hit`);
            return;
        }
        if (sessionNetPnl <= -Math.abs(maxStopLoss)) {
            haltWithGuardrail(`Session Stop-Loss (-$${Math.abs(maxStopLoss).toFixed(2)}) Hit`);
            return;
        }
    }

    updateSignalUI(sym);

    if (activeAutomationMode && st.runsCompleted >= cappedRuns) {
        const prevMode = activeAutomationMode;
        st.runsCompleted = 0;
        if (prevMode === 'BULK') {
            logTransaction(`Max ${cappedRuns}/6 runs completed on ${sym} — Shifting to next Over/Under setup...`, true);
            forceNextMarketShift();
        } else {
            activeAutomationMode = null;
            document.getElementById('tx-status-pill').innerText = `Max ${cappedRuns}/6 Runs Completed • Pro Scanner Ready`;
            logTransaction(`Max ${cappedRuns}/6 runs completed (${executorName}) on ${sym} — Shifting to next Over/Under setup...`, true);
            forceNextMarketShift();
        }
    }
}

function handleTick(tick) {
    const sym = tick.symbol;
    const q = Number(tick.quote);
    if (isNaN(q)) return;

    const st = marketDataStore[sym];
    if (!st) return;

    const prevPrice = parseFloat(st.price);
    const pipSize = tick.pip_size || st.pip || 2;
    st.price = q.toFixed(pipSize);
    st.lastTickDir = q >= prevPrice ? 'up' : 'down';

    const digit = extractPipNormalizedDigit(q, pipSize);
    st.digitStream.push(digit);
    if (st.digitStream.length > 100) st.digitStream.shift();

    st.tickTimestamps.push(Date.now());
    if (st.tickTimestamps.length > 30) st.tickTimestamps.shift();

    const fbKey = exhaustiveAssets.find(a => a.symbol === sym)?.defaultBarrier || 'OVER_2';
    const nextMetrics = selectBestOverUnderSpec(
        st.digitStream,
        st.tickTimestamps,
        fbKey,
        st.lockedSpec,
        st.lockedFeederDigit
    );
    st.metrics = nextMetrics;
    st.feederDigit = nextMetrics.entryDigit;

    const gate = evaluateStrictAPlusSetup(st, sym);
    if (gate.isAPlus && st.lockedFeederDigit === null) {
        st.lockedSpec = nextMetrics.spec;
        st.lockedFeederDigit = nextMetrics.entryDigit;
        st.lockedUntil = Date.now() + 25000;
    } else if ((!gate.isAPlus && gate.isDistorted) || (st.lockedUntil && Date.now() > st.lockedUntil && !gate.isAPlus)) {
        st.lockedSpec = null;
        st.lockedFeederDigit = null;
        st.lockedUntil = 0;
    }

    if (!getSelectedTickHold() && !activeAutomationMode) {
        st.ticks = nextMetrics.spec.defaultTicks;
    }

    if (sym === currentSymbol) {
        const bigQuoteEl = document.getElementById('live-big-quote');
        const feederBadgeEl = document.getElementById('live-feeder-badge');
        if (bigQuoteEl) {
            bigQuoteEl.innerText = st.price;
            bigQuoteEl.className = st.lastTickDir === 'up' ? 'text-fxgreen font-black' : 'text-rose-400 font-black';
        }
        if (feederBadgeEl) feederBadgeEl.innerText = nextMetrics.entryDigit;

        updateSignalUI(sym);

        const now = Date.now();
        const runsTarget = getSelectedRunsTarget();
        st.runsTarget = runsTarget;

        const feederConfirmedOnTick = (digit === nextMetrics.entryDigit);

        if (activeAutomationMode && !pendingContractId && now >= cooldownUntil && (now - lastExecutionTimestamp > 1400)) {
            if (!gate.trueDeriv) return;

            if (st.runsCompleted >= MAX_RUNS_CAP) {
                haltWithGuardrail(`Max ${MAX_RUNS_CAP}-Run Cap Reached`);
                return;
            }

            if (gate.isDistorted || gate.isFading) {
                logTransaction(`Noisy / momentum shift on ${sym} (Z: ${nextMetrics.zScore}, Streak: ${nextMetrics.opposingStreak}t, Vel: ${nextMetrics.ticksPerSec}t/s) — Shifting asset & minute TF...`, true);
                forceNextMarketShift();
                return;
            }

            if (!gate.isAPlus || !feederConfirmedOnTick) {
                return;
            }

            lastExecutionTimestamp = now;
            st.runsCompleted++;

            const stake = activeAutomationMode === 'BULK'
                ? (parseFloat(document.getElementById('bulk-stake').value) || 1.00)
                : (parseFloat(document.getElementById('manual-stake').value) || 1.00);

            const executorName = activeAutomationMode === 'BOAT'
                ? aiBoatsDirectory[currentActiveBoat].name
                : `${activeAutomationMode} O/U`;

            const tickDuration = getSelectedTickHold() || nextMetrics.spec.defaultTicks;
            st.ticks = tickDuration;

            if (!window.derivApiInstance || !window.derivApiInstance.isAuthorized) {
                const outcome = settleSimulatedOutcome(stake, nextMetrics.spec, tickDuration, gate.isAPlus);
                document.getElementById('account-balance').innerText = `$${simulatedBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
                recordOutcomeAndCheckGuardrails(sym, st, executorName, stake, tickDuration, runsTarget, outcome.isWin, outcome.delta);
            } else {
                const sent = window.derivApiInstance.buyOverUnder({
                    symbol: sym,
                    contractType: nextMetrics.spec.contractType,
                    barrier: nextMetrics.spec.barrier,
                    stake: stake,
                    duration: tickDuration
                });
                if (sent) {
                    logTransaction(`Run ${st.runsCompleted}/${runsTarget} (Cap 6) | Feeder Digit ${nextMetrics.entryDigit} Confirmed | ${nextMetrics.spec.label} sent on ${sym} (${tickDuration}t, $${stake.toFixed(2)})`);
                }
            }
        }
    }
}

function executeAutomatedManualTrade() {
    const st = marketDataStore[currentSymbol];
    if (!hasTrueDerivTicksForSymbol(currentSymbol)) {
        logTransaction(`Waiting for true Deriv tick stream on ${currentSymbol} before starting runs...`, true);
        return;
    }
    st.runsCompleted = 0;
    st.runsTarget = getSelectedRunsTarget();
    st.ticks = getSelectedTickHold() || st.metrics.spec.defaultTicks;
    consecutiveLosses = 0;
    cooldownUntil = 0;
    pendingContractId = null;
    activeAutomationMode = 'MANUAL';
    document.getElementById('tx-status-pill').innerText = `Armed: Waiting for Feeder Digit ${st.metrics.entryDigit} on ${currentSymbol} (${st.metrics.spec.label})...`;
    logTransaction(`Armed Max-${st.runsTarget}/6-Run Setup on ${currentSymbol} | Waiting for Feeder Digit ${st.metrics.entryDigit} confirmation | ${st.metrics.spec.label} (${st.ticks}t)`, true);
}

function executeAutomatedBulkTrade() {
    const count = parseInt(document.getElementById('bulk-count').value, 10) || 5;
    const pool = currentCategory === 'all'
        ? exhaustiveAssets
        : exhaustiveAssets.filter(a => a.market === currentCategory);
    const basket = pool.slice(0, count);

    if (basket.length === 0) return;

    selectSymbol(basket[0].symbol, basket[0].name, false);
    marketDataStore[currentSymbol].runsCompleted = 0;
    consecutiveLosses = 0;
    cooldownUntil = 0;
    pendingContractId = null;
    activeAutomationMode = 'BULK';
    document.getElementById('tx-status-pill').innerText = `Bulk Pro Rotating (${basket.map(a => a.symbol).join(', ')}) • Max 6 Runs...`;
    logTransaction(`Armed Bulk Over/Under Basket (${basket.length} assets, max 6 runs each): ${basket.map(a => a.symbol).join(', ')}`, true);
}

function startBoatAutomation(boatId) {
    const st = marketDataStore[currentSymbol];
    const boatCfg = aiBoatsDirectory[boatId];
    const overrideTicks = getSelectedTickHold();

    if (boatCfg && boatCfg.barrierKey && boatCfg.barrierKey !== 'AUTO') {
        const spec = OVER_UNDER_BARRIER_SPECS.find(s => s.key === boatCfg.barrierKey);
        if (spec) {
            st.lockedSpec = spec;
            st.metrics = computeOverUnderMetrics(st.digitStream, st.tickTimestamps, spec, null);
            st.lockedFeederDigit = st.metrics.entryDigit;
            st.feederDigit = st.metrics.entryDigit;
        }
    }

    st.boatId = Number(boatId);
    st.ticks = overrideTicks || (boatCfg?.defaultTicks || st.metrics.spec.defaultTicks);
    const recRuns = Math.min(MAX_RUNS_CAP, boatCfg?.recommendedRuns || getSelectedRunsTarget());
    const runsInput = document.getElementById('runs-target-input');
    if (runsInput) runsInput.value = recRuns;
    st.runsTarget = recRuns;
    st.runsCompleted = 0;
    consecutiveLosses = 0;
    cooldownUntil = 0;
    pendingContractId = null;

    activeAutomationMode = 'BOAT';
    updateSignalUI(currentSymbol);
    document.getElementById('tx-status-pill').innerText = `${aiBoatsDirectory[boatId].name} (Wait Feeder Digit ${st.metrics.entryDigit} • Max ${st.runsTarget}/6 Runs)...`;
    logTransaction(`Running ${aiBoatsDirectory[boatId].name} on ${currentSymbol} | Confirming Feeder Digit ${st.metrics.entryDigit} | ${st.metrics.spec.label} (${st.ticks}t) | Max ${st.runsTarget}/6 Runs`, true);
}

function stopAllAutomation() {
    activeAutomationMode = null;
    pendingContractId = null;
    if (marketDataStore[currentSymbol]) {
        marketDataStore[currentSymbol].runsCompleted = 0;
        updateSignalUI(currentSymbol);
    }
    document.getElementById('tx-status-pill').innerText = "Active Runs Stopped • Over/Under Pro Scanner Running";
    logTransaction("Active trade runs stopped. Over/Under Pro scanner and adaptive asset/timeframe/digit shift remain active.", true);
}

function copySideSignalSettings() {
    const st = marketDataStore[currentSymbol];
    const met = st.metrics;
    const runsTarget = getSelectedRunsTarget();
    const stake = parseFloat(document.getElementById('manual-stake')?.value) || 1.00;
    const profitLock = parseFloat(document.getElementById('session-profit-target')?.value) || 3.00;
    const stopLoss = parseFloat(document.getElementById('session-stop-loss')?.value) || 2.00;

    const summary = [
        `=== DERIV BOT OVER/UNDER PRO SETUP ===`,
        `1. Market / Asset: ${st.name} (${currentSymbol})`,
        `2. Trade Type: Digits -> Over/Under`,
        `3. Contract & Barrier: ${met.spec.botSide} ${met.spec.barrier} (${met.spec.label})`,
        `4. Chart Timeframe: ${st.timeframe}m Candle`,
        `5. Confirm Chart Feeder Digit: ${met.entryDigit} (Watch chart on Deriv; click RUN Bot as soon as last digit prints ${met.entryDigit})`,
        `6. Duration: ${st.ticks} Tick${st.ticks > 1 ? 's' : ''}`,
        `7. Max Runs Cap: ${runsTarget} Runs (Hard Cap: 6)`,
        `8. Stake: $${stake.toFixed(2)} | Take Profit: $${profitLock.toFixed(2)} | Stop Loss: $${stopLoss.toFixed(2)}`,
        `Metrics: Freq25/50/100 ${met.freq25}/${met.freq50}/${met.freq100}% | Z ${met.zScore} | Opp Streak ${met.opposingStreak}t | Vel ${met.ticksPerSec} t/s`
    ].join('\n');

    navigator.clipboard?.writeText(summary);
    alert(`Copied Deriv Bot Setup:\n\n${summary}`);
}

function bootPlatform() {
    let totalSeconds = 90;
    const pBar = document.getElementById('splash-progress-bar');
    const cTxt = document.getElementById('splash-countdown-text');

    const countdownInterval = setInterval(() => {
        totalSeconds--;
        const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
        const secs = String(totalSeconds % 60).padStart(2, '0');
        if (cTxt) cTxt.innerText = `Calibrating Over/Under Pro Matrix: ${mins}:${secs} (Deriv Tick Stream)`;
        if (pBar) pBar.style.width = `${((90 - totalSeconds) / 90) * 100}%`;

        if (totalSeconds <= 0) {
            clearInterval(countdownInterval);
            dismissSplash();
        }
    }, 1000);

    document.getElementById('header-asset-count').innerText = `${exhaustiveAssets.length} Synthetic Indices (Vol • Vol 1s • Jump) • True Deriv Ticks • Max 6 Runs`;
    selectSymbol(exhaustiveAssets[0].symbol, exhaustiveAssets[0].name, false);
    renderScanner();
    startActiveRotationLoop();

    if (typeof DerivAPIConnector !== 'undefined') {
        const api = new DerivAPIConnector(DERIV_APP_ID);
        window.derivApiInstance = api;
        api.onAccountsLoaded = (accounts, selectedId) => {
            const sel = document.getElementById('account-selector');
            if (sel && accounts.length > 0) {
                sel.innerHTML = accounts.map(a => `<option value="${a.account}" ${a.account === selectedId ? 'selected' : ''}>${a.account} (${a.isVirtual ? 'Demo' : 'Real'})</option>`).join('');
                sel.classList.remove('hidden');
            }
        };
        api.onBalanceUpdate = (b) => {
            document.getElementById('account-balance').innerText = `$${Number(b.balance).toLocaleString(undefined, { minimumFractionDigits: 2 })}`;
            const badge = document.getElementById('oauth-connection-badge');
            if (badge && b.loginid) {
                badge.innerText = `Connected (${b.loginid})`;
                badge.className = "text-[10px] font-mono font-bold text-fxgreen bg-emerald-950 px-2.5 py-1 rounded border border-fxgreen/40";
            }
        };
        api.onContractPurchased = (buyData) => {
            pendingContractId = buyData.contract_id || true;
            logTransaction(`Deriv Over/Under #${buyData.contract_id} Opened | Payout: $${buyData.payout}`);
        };
        api.onContractSettled = (poc) => {
            pendingContractId = null;
            const profit = Number(poc.profit || 0);
            const isWin = profit > 0;
            const st = marketDataStore[currentSymbol];
            const runsTarget = getSelectedRunsTarget();
            const stake = parseFloat(document.getElementById('manual-stake')?.value) || 1.00;
            if (isWin) {
                sessionWins++;
                consecutiveLosses = 0;
            } else {
                sessionLosses++;
                consecutiveLosses++;
            }
            sessionNetPnl = Number((sessionNetPnl + profit).toFixed(2));
            if (st) {
                recordOutcomeAndCheckGuardrails(currentSymbol, st, `Deriv #${poc.contract_id}`, stake, st.ticks, runsTarget, isWin, profit);
            }
        };
        api.connect().then(() => {
            api.subscribeTicks(currentSymbol, handleTick);
            api.subscribeMultipleTicks(exhaustiveAssets.map(a => a.symbol), handleTick);
        });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPlatform);
} else {
    bootPlatform();
}
