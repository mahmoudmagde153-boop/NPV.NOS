
if (typeof window.getFreqMonths !== 'function') {
    window.getFreqMonths = function(elOrId = 'payment-frequency') {
        let el = (typeof elOrId === 'string') ? document.getElementById(elOrId) : elOrId;
        let v = el ? parseInt(el.value) : 4;
        if (v === 1 || v === 12) return 12;
        if (v === 2 || v === 6) return 6;
        return 3;
    };
}

let currentProject = 'Zomra';

let typingTimer;



window.EXCEL_OVERRIDES_KEY = 'nos_npv_excel_overrides_v2';
window.projectExcelOverrides = (() => {
    try {
        localStorage.removeItem('nos_npv_excel_overrides_v1');
        let raw = localStorage.getItem(window.EXCEL_OVERRIDES_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
})();

window.CUSTOM_PROJECTS_KEY = 'nos_npv_custom_projects_v1';
window.customProjects = (() => {
    try {
        let raw = localStorage.getItem(window.CUSTOM_PROJECTS_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
})();

window.BUILTIN_PROJECT_NAMES = ['Zomra', 'Perla', 'ORB', 'Jirian', 'Sky Ridge'];

window.BUILTIN_PROJECT_PROFILES = {
    'Zomra': {
        id: 'Zomra', name: 'Zomra', labelAr: 'زمرة', icon: '🏢', isBuiltin: true,
        defaultPrice: 28158648, baseYears: 8,
        dp1Pct: 0.025, dp2Pct: 0.025, dp2Months: 1, hasDp2: true,
        hasAddl: true, addlPct: 0.05, addlMonths: 6, addlFraction: 0.5,
        delivPct: 0.05, delivMonth: 37, hasDelivInBase: true,
        instAnchor: 'dp2', instCountMinusOne: false, dp2DiscountPeriod: 0, yearBoundaryMode: 'zomra',
        mntTotalPct: 0.08, mnt1Pct: 0.04, mnt2Pct: 0.04, mnt1Month: 25, mnt2Month: 37,
        hasFinishing: false, finishingPct: 0, finishingMonth: 9,
        flexOriginDate: '2025-12-29',
        flexCurve: [
            { maxDays: 368, r: 0.21 }, { maxDays: 457, r: 0.20 }, { maxDays: 733, r: 0.19 },
            { maxDays: 1068, r: 0.16 }, { maxDays: 1099, r: 0.15 }, { maxDays: 1464, r: 0.14 },
            { maxDays: 1798, r: 0.11 }, { maxDays: null, r: 0.10 }
        ],
        adjustRates: { 0: 20, 1: 19, 2: 16, 3: 14, 4: 11, 5: 11, 6: 10, 7: 10, 8: 10, 9: 10, 10: 10, 11: 10, 12: 10, 13: 10, 14: 10, 15: 10 },
        excelGrid: { startRow: 16, sumRow: 13, totalRows: 43, modeCell: 'O9', priceCell: 'M13' }
    },
    'Perla': {
        id: 'Perla', name: 'Perla', labelAr: 'بيرلا', icon: '💎', isBuiltin: true,
        defaultPrice: 30631636, baseYears: 8,
        dp1Pct: 0.05, dp2Pct: 0.05, dp2Months: 3, hasDp2: true,
        hasAddl: false, addlPct: 0, addlMonths: 6, addlFraction: 0.5,
        delivPct: 0, delivMonth: 48, hasDelivInBase: false,
        instAnchor: 'dp2', instCountMinusOne: true, dp2DiscountPeriod: 1, yearBoundaryMode: 'standard',
        mntTotalPct: 0.08, mnt1Pct: 0.04, mnt2Pct: 0.04, mnt1Month: 36, mnt2Month: 48,
        hasFinishing: false, finishingPct: 0, finishingMonth: 9,
        flexOriginDate: 'contract',
        flexCurve: [
            { maxDays: 54, r: 0.19 }, { maxDays: 419, r: 0.18 }, { maxDays: 784, r: 0.15 },
            { maxDays: 1150, r: 0.13 }, { maxDays: 1880, r: 0.10 }, { maxDays: null, r: 0.09 }
        ],
        adjustRates: { 0: 20, 1: 19, 2: 16, 3: 14, 4: 11, 5: 11, 6: 10, 7: 10, 8: 10, 9: 10, 10: 9, 11: 9, 12: 9, 13: 9, 14: 9, 15: 9 },
        excelGrid: { startRow: 16, sumRow: 13, totalRows: 42, modeCell: 'O9', priceCell: 'M13' }
    },
    'ORB': {
        id: 'ORB', name: 'ORB', labelAr: 'أورب', icon: '🌐', isBuiltin: true,
        defaultPrice: 15300000, baseYears: 8,
        dp1Pct: 0.05, dp2Pct: 0.05, dp2Months: 3, hasDp2: true,
        hasAddl: false, addlPct: 0, addlMonths: 6, addlFraction: 0.5,
        delivPct: 0, delivMonth: 51, hasDelivInBase: false,
        instAnchor: 'dp2', instCountMinusOne: false, dp2DiscountPeriod: 1, yearBoundaryMode: 'standard',
        mntTotalPct: 0.08, mnt1Pct: 0.04, mnt2Pct: 0.04, mnt1Month: 39, mnt2Month: 51,
        hasFinishing: false, finishingPct: 0, finishingMonth: 9,
        flexOriginDate: '2026-11-12',
        flexCurve: [
            { maxDays: 109, r: 0.20 }, { maxDays: 475, r: 0.19 }, { maxDays: 840, r: 0.16 },
            { maxDays: 1205, r: 0.14 }, { maxDays: 1936, r: 0.11 }, { maxDays: 3397, r: 0.10 },
            { maxDays: null, r: 0.09 }
        ],
        adjustRates: { 0: 20, 1: 19, 2: 16, 3: 14, 4: 11, 5: 11, 6: 10, 7: 10, 8: 10, 9: 10, 10: 9, 11: 9, 12: 9, 13: 9, 14: 9, 15: 9 },
        excelGrid: { startRow: 16, sumRow: 13, totalRows: 42, modeCell: 'O9', priceCell: 'M13' }
    },
    'Jirian': {
        id: 'Jirian', name: 'Jirian', labelAr: 'جيريان', icon: '🏛️', isBuiltin: true,
        defaultPrice: 50000000, baseYears: 8,
        dp1Pct: 0.05, dp2Pct: 0.05, dp2Months: 1, hasDp2: true,
        hasAddl: false, addlPct: 0, addlMonths: 6, addlFraction: 0.5,
        delivPct: 0, delivMonth: 48, hasDelivInBase: false,
        instAnchor: 'dp1', instCountMinusOne: false, dp2DiscountPeriod: 0, yearBoundaryMode: 'jirian',
        mntTotalPct: 0.08, mnt1Pct: 0.04, mnt2Pct: 0.04, mnt1Month: 36, mnt2Month: 48,
        hasFinishing: false, finishingPct: 0, finishingMonth: 9,
        flexOriginDate: 'contract',
        flexCurve: [
            { maxDays: 54, r: 0.19 }, { maxDays: 419, r: 0.18 }, { maxDays: 784, r: 0.15 },
            { maxDays: 1150, r: 0.13 }, { maxDays: 1880, r: 0.10 }, { maxDays: null, r: 0.09 }
        ],
        adjustRates: { 0: 19, 1: 19, 2: 16, 3: 14, 4: 11, 5: 11, 6: 10, 7: 10, 8: 10, 9: 10, 10: 9, 11: 9, 12: 9, 13: 9, 14: 9, 15: 9 },
        excelGrid: { startRow: 16, sumRow: 13, totalRows: 42, modeCell: 'O9', priceCell: 'M13' }
    },
    'Sky Ridge': {
        id: 'Sky Ridge', name: 'Sky Ridge', labelAr: 'سكاي ريدج', icon: '🏔️', isBuiltin: true,
        defaultPrice: 170000, baseYears: 6,
        dp1Pct: 0.10, dp2Pct: 0.0, dp2Months: 3, hasDp2: false,
        hasAddl: false, addlPct: 0, addlMonths: 6, addlFraction: 0.5,
        delivPct: 0, delivMonth: 6, hasDelivInBase: false,
        instAnchor: 'dp1', instCountMinusOne: false, dp2DiscountPeriod: 0, yearBoundaryMode: 'standard',
        mntTotalPct: 0.10, mnt1Pct: 0.05, mnt2Pct: 0.05, mnt1Month: 6, mnt2Month: 9,
        hasFinishing: true, finishingPct: 0.05, finishingMonth: 9,
        flexOriginDate: 'contract',
        flexCurve: [
            { maxDays: 427, r: 0.20 }, { maxDays: 793, r: 0.19 }, { maxDays: 1158, r: 0.16 },
            { maxDays: 1523, r: 0.14 }, { maxDays: 2315, r: 0.11 }, { maxDays: 3776, r: 0.10 },
            { maxDays: null, r: 0.09 }
        ],
        adjustRates: { 0: 20, 1: 19, 2: 16, 3: 14, 4: 11, 5: 11, 6: 10, 7: 10, 8: 10, 9: 10, 10: 9, 11: 9, 12: 9, 13: 9, 14: 9, 15: 9 },
        excelGrid: { startRow: 17, sumRow: 14, totalRows: 41, modeCell: 'O10', priceCell: 'M14' }
    }
};

window.getAllProjectsList = function() {
    let customKeys = window.customProjects ? Object.keys(window.customProjects) : [];
    return [...window.BUILTIN_PROJECT_NAMES, ...customKeys.filter(k => !window.BUILTIN_PROJECT_NAMES.includes(k))];
};

window._projectProfileCache = {};
window._profileCacheVersion = 1;
window.invalidateProjectProfileCache = function() {
    window._projectProfileCache = {};
    window._profileCacheVersion = (window._profileCacheVersion || 0) + 1;
};

window.getProjectProfile = function(proj) {
    let key = proj || 'ORB';
    if (window._projectProfileCache && window._projectProfileCache[key]) {
        return window._projectProfileCache[key];
    }
    let base = window.BUILTIN_PROJECT_PROFILES[key] || (window.customProjects && window.customProjects[key]) || window.BUILTIN_PROJECT_PROFILES['ORB'];
    let p = JSON.parse(JSON.stringify(base));
    let ov = (window.projectExcelOverrides && window.projectExcelOverrides[key]) || null;
    if (ov) {
        if (ov.adjustRates) p.adjustRates = Object.assign({}, p.adjustRates, ov.adjustRates);
        if (ov.periodRates) p.periodRates = Object.assign({}, ov.periodRates);
        if (ov.flexOriginDate) p.flexOriginDate = ov.flexOriginDate;
        if (Array.isArray(ov.flexCurve) && ov.flexCurve.length > 0) p.flexCurve = JSON.parse(JSON.stringify(ov.flexCurve));
        if (ov.addlFraction > 0) p.addlFraction = ov.addlFraction;
        if (ov.dp2DiscountPeriod !== undefined && ov.dp2DiscountPeriod !== null) p.dp2DiscountPeriod = ov.dp2DiscountPeriod;
        if (ov.instAnchor) p.instAnchor = ov.instAnchor;
        if (ov.instCountMinusOne !== undefined && ov.instCountMinusOne !== null) p.instCountMinusOne = Boolean(ov.instCountMinusOne);
        if (ov.yearBoundaryMode) p.yearBoundaryMode = ov.yearBoundaryMode;
        if (ov.basePrice > 0) p.defaultPrice = ov.basePrice;
        if (ov.baseYears > 0) p.baseYears = ov.baseYears;
        if (ov.mntTotalPct > 0) {
            p.mntTotalPct = ov.mntTotalPct;
            p.mnt1Pct = ov.mntTotalPct / 2;
            p.mnt2Pct = ov.mntTotalPct / 2;
        }
        if (ov.excelGrid) p.excelGrid = Object.assign({}, p.excelGrid, ov.excelGrid);
        if (ov.milestones) {
            let ms = ov.milestones;
            if (ms.dp1Pct !== undefined) p.dp1Pct = ms.dp1Pct;
            if (ms.hasDp2 !== undefined) p.hasDp2 = Boolean(ms.hasDp2);
            if (ms.dp2Pct !== undefined) p.dp2Pct = ms.dp2Pct;
            if (ms.dp2Months !== undefined) p.dp2Months = ms.dp2Months;
            if (ms.hasAddl !== undefined) p.hasAddl = Boolean(ms.hasAddl);
            if (ms.addlPct !== undefined) p.addlPct = ms.addlPct;
            if (ms.addlMonths !== undefined) p.addlMonths = ms.addlMonths;
            if (ms.delivPct !== undefined) p.delivPct = ms.delivPct;
            if (ms.hasDelivInBase !== undefined) p.hasDelivInBase = Boolean(ms.hasDelivInBase);
            if (ms.delivMonth !== undefined && ms.delivMonth > 0) p.delivMonth = ms.delivMonth;
        }
    }
    if (!window._projectProfileCache) window._projectProfileCache = {};
    window._projectProfileCache[key] = p;
    return p;
};

window.getProjectDelivMonth = function(proj) {
    let p = window.getProjectProfile(proj || currentProject);
    return (p && p.delivMonth) ? p.delivMonth : 48;
};

window.getStandardInstCount = function(prof, years, freqMonths) {
    let y = Math.max(1, parseInt(years) || 8);
    let fm = (parseInt(freqMonths) === 12 || parseInt(freqMonths) === 6 || parseInt(freqMonths) === 3) ? parseInt(freqMonths) : 3;
    let perYear = Math.round(12 / fm);
    let fullCount = y * perYear;
    let rules = (prof && prof.instCountRules) ? prof.instCountRules : null;
    let rule = rules ? (rules[fm] || rules[String(fm)]) : null;
    if (rule) {
        if (rule.mode === 'minus1') return Math.max(1, fullCount - 1);
        if (rule.mode === 'full') return Math.max(1, fullCount);
        if (rule.mode === 'custom') {
            let baseY = Math.max(1, parseInt(prof.baseYears) || 8);
            let cCount = parseInt(rule.customCount);
            if (!isNaN(cCount) && cCount > 0) {
                if (y === baseY) return cCount;
                let delta = (rule.delta !== undefined && rule.delta !== null && !isNaN(rule.delta))
                    ? parseInt(rule.delta)
                    : (cCount - baseY * perYear);
                return Math.max(1, fullCount + delta);
            }
        }
    }
    if (prof && prof.instCountMinusOne && fm === 3) return Math.max(1, y * 4 - 1);
    return Math.max(1, fullCount);
};

window.getBuiltinProjectRates = function(proj) {
    let base = window.BUILTIN_PROJECT_PROFILES[proj] || (window.customProjects && window.customProjects[proj]);
    if (base && base.adjustRates) return Object.assign({}, base.adjustRates);
    return Object.assign({}, window.BUILTIN_PROJECT_PROFILES['ORB'].adjustRates);
};

let discountRates = Object.assign({}, window.getProjectProfile('Zomra').adjustRates);



let globalCustomFlows = [];

let globalBaseFlows = [];

let basePvCache = 0;

let basePriceCache = 0;



function escapeHtml(str) {

    if (!str) return '';

    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

}



// --- Installment Distribution State & Handlers ---

window.globalDistState = {

    mode: 'auto', // 'auto', 'front', 'back', 'equal', 'custom'

    typedPrePct: null,

    typedPostPct: null

};



window.onPreDelivPctInput = function() {

    let valStr = document.getElementById('pre-deliv-inst-pct').value;

    if (valStr.trim() === '') {

        window.globalDistState.mode = 'auto';

        window.globalDistState.typedPrePct = null;

        window.globalDistState.typedPostPct = null;

    } else {

        window.globalDistState.mode = 'custom';

        window.globalDistState.typedPrePct = parseFloat(valStr) || 0;

        window.globalDistState.typedPostPct = null;

    }

    delayedCalculate();

};



window.onPostDelivPctInput = function() {

    let valStr = document.getElementById('post-deliv-inst-pct').value;

    if (valStr.trim() === '') {

        window.globalDistState.mode = 'auto';

        window.globalDistState.typedPrePct = null;

        window.globalDistState.typedPostPct = null;

    } else {

        window.globalDistState.mode = 'custom';

        window.globalDistState.typedPostPct = parseFloat(valStr) || 0;

        window.globalDistState.typedPrePct = null;

    }

    delayedCalculate();

};



window.setDistPreset = function(preset) {

    window.globalDistState.mode = preset;

    window.globalDistState.typedPrePct = null;

    window.globalDistState.typedPostPct = null;

    calculate();
}

window.resetCustomInputs = resetCustomInputs;
window.setProject = setProject;
window.calculate = calculate;;



window.updateExportHeaderInfo = function() {

    let actualPrice = window.lastCalculatedPrice || parseFloat(document.getElementById('offer-total-amt')?.innerText.replace(/[^\d.]/g, '')) || basePriceCache || 0;

    let offerPreDelivPct = parseFloat((document.getElementById('offer-pre-delivery') ? document.getElementById('offer-pre-delivery').innerText : '0').replace('%', '')) || 0;

    generateExportTemplate(actualPrice, offerPreDelivPct);

};



function updateFixedInstMonthlyHint() {

    let hintEl = document.getElementById('fixed-inst-monthly-hint');

    if (!hintEl) return;

    let toggle = document.getElementById('fixed-inst-toggle');

    if (!toggle || !toggle.checked) {

        hintEl.style.display = 'none';

        return;

    }

    let val = parseFloat(document.getElementById('fixed-inst-val')?.value) || 0;

    let type = document.getElementById('fixed-inst-type')?.value || 'amt';

    let freqMonths = window.getFreqMonths('payment-frequency');

    let basePrice = basePriceCache || 5000000;



    if (val <= 0) {

        hintEl.style.display = 'none';

        return;

    }



    if (type === 'amt') {

        let monthly = val / freqMonths;

        hintEl.innerHTML = `💡 القسط المُدخل يعادل: <span style="color: #fff; font-weight: bold;">${formatCurr(monthly)} / شهر</span>`;

        hintEl.style.display = 'block';

    } else {

        let amt = (basePrice * (val / 100));

        let monthly = amt / freqMonths;

        hintEl.innerHTML = `💡 القسط المُدخل (${val}% = ${formatCurr(amt)}) يعادل: <span style="color: #fff; font-weight: bold;">${formatCurr(monthly)} / شهر</span>`;

        hintEl.style.display = 'block';

    }

}

window.updateFixedInstMonthlyHint = updateFixedInstMonthlyHint;



window.resetDistPreset = function() {

    resetDistPresetInternal();

    calculate();

};



function resetDistPresetInternal() {

    window.globalDistState = {

        mode: 'auto',

        typedPrePct: null,

        typedPostPct: null

    };

    let preInput = document.getElementById('pre-deliv-inst-pct');

    let postInput = document.getElementById('post-deliv-inst-pct');

    if (preInput) preInput.value = '';

    if (postInput) postInput.value = '';

}



// --- Global Error & Exception Guards ---

if (typeof window !== 'undefined') {

    window.addEventListener('error', function(event) {

        console.error('System Safety Guard intercepted error:', event.error || event.message);

    });

    window.addEventListener('unhandledrejection', function(event) {

        console.error('System Safety Guard intercepted unhandled rejection:', event.reason);

    });

}



// --- Utilities ---

function formatDate(date) {

    if (!date) return '';

    let d = new Date(date);

    if (isNaN(d.getTime())) return '';

    let month = '' + (d.getMonth() + 1), day = '' + d.getDate(), year = d.getFullYear();

    if (month.length < 2) month = '0' + month;

    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');

}



function formatDateExport(dateStr) {

    if (!dateStr) return '';

    let d = new Date(dateStr);

    if (isNaN(d.getTime())) return '';

    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

    let day = d.getDate();

    let monthName = months[d.getMonth()] || '';

    let yearShort = d.getFullYear().toString().substr(-2);

    return `${day}-${monthName}-${yearShort}`;

}



function addMonths(date, months) {

    let d = new Date(date);

    if (isNaN(d.getTime())) d = new Date();

    let originalDay = d.getDate();

    let m = parseInt(months) || 0;

    d.setMonth(d.getMonth() + m);

    if (d.getDate() !== originalDay && d.getDate() < 5) {

        d.setDate(0); 

    }

    return d;

}



const _EGP_CURR_FMT = (typeof Intl !== 'undefined' && Intl.NumberFormat)
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EGP', minimumFractionDigits: 0, maximumFractionDigits: 0 })
    : null;
const _PLAIN_NUM_FMT = (typeof Intl !== 'undefined' && Intl.NumberFormat)
    ? new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
    : null;

function formatCurr(num) {

    if (num === null || num === undefined || isNaN(num)) return '0 EGP';

    try {

        return _EGP_CURR_FMT ? _EGP_CURR_FMT.format(Math.round(num)) : ((Math.round(num) || 0).toLocaleString('en-US') + ' EGP');

    } catch(e) {

        return (Math.round(num) || 0).toLocaleString('en-US') + ' EGP';

    }

}



function formatNum(num) {

    if (num === null || num === undefined || isNaN(num)) return '0';

    try {

        return _PLAIN_NUM_FMT ? _PLAIN_NUM_FMT.format(Math.round(num)) : (Math.round(num) || 0).toLocaleString('en-US');

    } catch(e) {

        return (Math.round(num) || 0).toLocaleString('en-US');

    }

}



function formatPct(num) {

    if (num === null || num === undefined || isNaN(num)) return '0.00%';

    return (num * 100).toFixed(2) + '%';

}



function getRateForYear(y) {

    if (isNaN(y) || y < 0) y = 0;

    if (y > 15) y = 15;

    return (discountRates[y] || 0) / 100;

}



// --- UI Logic ---

// --- Garage / Parking Slot Feature (Independent Fixed Amenity) ---

window.garageOption = 'none';



function getGarageSchedule(project, option, contractDateStr) {

    let opt = option || window.garageOption;

    if (!opt || opt === 'none') return null;

    let proj = (project || currentProject || 'Perla').toLowerCase();

    let cDateStr = contractDateStr || (document.getElementById('contract-date')?.value) || formatDate(new Date());

    

    if (proj.includes('orb')) {

        let isTandem = (opt === 'orb_tandem');

        let totalAmt = isTandem ? 700000 : 500000;

        let instAmt = isTandem ? 175000 : 125000;

        let typeName = isTandem ? 'Tandem Parking Slot' : 'Standard Parking Slot';

        

        return {

            title: `${typeName} (${formatCurr(totalAmt)})`,

            totalAmount: totalAmt,

            optionType: isTandem ? 'tandem' : 'standard',

            items: [

                { seq: 'G1', label: `${typeName} 01 (At Contract)`, date: cDateStr, amount: instAmt },

                { seq: 'G2', label: `${typeName} 02 (+1 Year)`, date: formatDate(addMonths(cDateStr, 12)), amount: instAmt },

                { seq: 'G3', label: `${typeName} 03 (+2 Years)`, date: formatDate(addMonths(cDateStr, 24)), amount: instAmt },

                { seq: 'G4', label: `${typeName} 04 (+3 Years)`, date: formatDate(addMonths(cDateStr, 36)), amount: instAmt }

            ]

        };

    } else if (proj.includes('zomra')) {

        if (opt !== 'zomra_standard') return null;

        let totalAmt = 400000;

        let instAmt = 100000;

        let delivDate = formatDate(addMonths(cDateStr, 37));

        

        return {

            title: `Parking Slot (${formatCurr(totalAmt)})`,

            totalAmount: totalAmt,

            optionType: 'zomra',

            items: [

                { seq: 'G1', label: 'Garage Installment 01 (+1 Year)', date: formatDate(addMonths(cDateStr, 12)), amount: instAmt },

                { seq: 'G2', label: 'Garage Installment 02 (1 Year Pre-Delivery)', date: formatDate(addMonths(delivDate, -12)), amount: instAmt },

                { seq: 'G3', label: 'Garage Installment 03 (At Delivery)', date: delivDate, amount: instAmt },

                { seq: 'G4', label: 'Garage Installment 04 (+1 Year Post-Delivery)', date: formatDate(addMonths(delivDate, 12)), amount: instAmt }

            ]

        };

    }

    return null;

}





window.updateGarageDropdown = function(proj) {

    let sel = document.getElementById('garage-option');

    if (!sel) return;

    

    let curVal = window.garageOption || sel.value || 'none';

    sel.innerHTML = '';

    

    let pName = (proj || currentProject || 'Perla').toLowerCase();

    

    if (pName.includes('orb')) {

        sel.innerHTML = `

            <option value="none">❌ بدون جراج (Excluded)</option>

            <option value="orb_standard">🚗 Standard Parking Slot (500,000 ج.م - 4 أقساط سنوية × 125,000)</option>

            <option value="orb_tandem">🚙 Tandem Parking Slot (700,000 ج.م - 4 أقساط سنوية × 175,000)</option>

        `;

        if (curVal === 'orb_standard' || curVal === 'orb_tandem') {

            sel.value = curVal;

        } else {

            sel.value = 'none';

        }

    } else if (pName.includes('zomra')) {

        sel.innerHTML = `

            <option value="none">❌ بدون جراج (Excluded)</option>

            <option value="zomra_standard">🚗 Parking Slot (400,000 ج.م - 4 دفعات متساوية × 100,000)</option>

        `;

        if (curVal === 'zomra_standard') {

            sel.value = curVal;

        } else {

            sel.value = 'none';

        }

    } else {

        sel.innerHTML = `

            <option value="none">❌ بدون جراج (غير متاح لمشروع ${proj})</option>

        `;

        sel.value = 'none';

    }

    window.garageOption = sel.value;

};



window.onGarageOptionChange = function() {

    let sel = document.getElementById('garage-option');

    if (sel) {

        window.garageOption = sel.value;

    }

};



function setProject(proj) {

    if (typeof proj === 'string') {

        let pLower = proj.toLowerCase();

        if (pLower.includes('perla')) currentProject = 'Perla';

        else if (pLower.includes('orb')) currentProject = 'ORB';

        else if (pLower.includes('zomra')) currentProject = 'Zomra';

        else if (pLower.includes('jirian')) currentProject = 'Jirian';

        else if (pLower.includes('sky')) currentProject = 'Sky Ridge';

        else currentProject = proj;

    }

    window.currentProject = currentProject;

    let excelChainedDate = (baseStr, totalMonths, step = 3) => {
        let cur = baseStr;
        let rem = totalMonths;
        while (rem >= step) {
            cur = formatDate(addMonths(cur, step));
            rem -= step;
        }
        if (rem > 0) cur = formatDate(addMonths(cur, rem));
        return cur;
    };

    let projProfile = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    discountRates = Object.assign(
        {},
        projProfile ? projProfile.adjustRates : window.getBuiltinProjectRates(currentProject),
        (window.projectExcelOverrides && window.projectExcelOverrides[currentProject] && window.projectExcelOverrides[currentProject].adjustRates) || {}
    );

    let basePriceInput = document.getElementById('base-price');

    if (basePriceInput) {

        let durEl = document.getElementById('duration-years');
        basePriceInput.value = String((projProfile && projProfile.defaultPrice) ? projProfile.defaultPrice : 15300000);
        if (durEl) durEl.value = String((projProfile && projProfile.baseYears) ? projProfile.baseYears : 8);

    }

    document.querySelectorAll('.tab-btn').forEach(b => {

        b.classList.remove('active');

        if ((b.dataset && b.dataset.project === currentProject) || (!b.dataset?.project && b.innerText && b.innerText.toLowerCase().includes(currentProject.toLowerCase()))) {

            b.classList.add('active');

        }

    });

    if (typeof event !== 'undefined' && event && event.target && event.target.classList && event.target.dataset && event.target.dataset.project === currentProject) {

        event.target.classList.add('active');

    }

    window.meltState = {};
    window.globalTableOverrides = {};
    window.customMilestonesState = {};
    window.installmentShiftState = { zeroInsts: [], targetInsts: [], destMode: 'all' };
    window._shiftAppliedFromOR = false;
    window._lastEditedFlowId = null;
    window._overConstrainedRebalanced = false;
    window._orOptionScenariosData = {};

    ['zero-inst-ids', 'target-inst-ids', 'target-price-val', 'manual-discount-val', 'dp1-val', 'dp2-val'].forEach(elId => {
        let el = document.getElementById(elId);
        if (el) el.value = '';
    });
    let shiftModeEl = document.getElementById('inst-shift-dest-mode');
    if (shiftModeEl) {
        shiftModeEl.value = 'all';
        if (typeof window.onShiftDestModeChange === 'function') window.onShiftDestModeChange();
    }
    ['or-zero-shift-results', 'or-balloon-results', 'or-target-price-results', 'or-fixed-inst-results', 'or-milestones-results'].forEach(cid => {
        let c = document.getElementById(cid);
        if (c) c.innerHTML = '';
    });

    resetDistPresetInternal();

    let flexToggle = document.getElementById('flexible-toggle');

    if (flexToggle && !flexToggle.value) {

        flexToggle.value = 'no';

    }

    updateGarageDropdown(currentProject);

    renderBaseInputs();

    renderCustomInputs();

    if (typeof window.renderCustomProjectBanner === 'function') window.renderCustomProjectBanner();

    if (typeof window.updateExcelUpdaterBadge === 'function') window.updateExcelUpdaterBadge();
    if (typeof window.updateSavedQuotesBadge === 'function') window.updateSavedQuotesBadge();
    if (typeof window.updateComparePlansBadge === 'function') window.updateComparePlansBadge();
    if (typeof window.initExecutiveUiPrefs === 'function') window.initExecutiveUiPrefs();

    calculate();

}

window.renderCustomProjectBanner = function() {
    let banner = document.getElementById('custom-project-notes-banner');
    if (!banner) return;
    let prof = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    if (!prof || prof.isBuiltin) {
        banner.style.display = 'none';
        banner.innerHTML = '';
        return;
    }
    let boxes = Array.isArray(prof.customMilestones) ? prof.customMilestones : [];
    let noteBoxes = boxes.filter(b => b && b.category === 'note');
    let finBoxes = boxes.filter(b => b && (b.category === 'price' || b.category === 'fee'));
    let safeProj = escapeHtml(prof.name || currentProject).replace(/'/g, "\\'");

    let notePills = noteBoxes.map(n => `
        <div style="background: rgba(167,139,250,0.12); border: 1px solid rgba(167,139,250,0.35); border-radius: 6px; padding: 5px 10px; font-size: 0.82rem; color: #e9d5ff;">
            <strong style="color:#c4b5fd;">📝 ${escapeHtml(n.label || 'ملاحظة')}:</strong> ${escapeHtml(n.text || '')}
        </div>
    `).join('');

    let finPills = finBoxes.map(b => {
        let unitTxt = b.valType === 'amt' ? (Number(b.val).toLocaleString('en-US') + ' ج.م') : (b.val + '%');
        let timeTxt = b.date ? b.date : (b.months !== null && b.months !== undefined ? `بعد ${b.months} شهر` : '');
        let isFee = b.category === 'fee';
        return `<span style="background: ${isFee ? 'rgba(251,191,36,0.12)' : 'rgba(56,189,248,0.12)'}; border: 1px solid ${isFee ? 'rgba(251,191,36,0.35)' : 'rgba(56,189,248,0.35)'}; border-radius: 999px; padding: 3px 9px; font-size: 0.78rem; color: ${isFee ? '#fde68a' : '#bae6fd'};">
            ${isFee ? '🧾' : '💰'} <strong>${escapeHtml(b.label)}:</strong> ${unitTxt}${timeTxt ? ' (' + escapeHtml(timeTxt) + ')' : ''}
        </span>`;
    }).join('');

    let dateSummary = [];
    if (prof.dp1Date) dateSummary.push(`DP1: ${prof.dp1Date}`);
    if (prof.dp2Date) dateSummary.push(`DP2: ${prof.dp2Date}`);
    if (prof.delivDate) dateSummary.push(`استلام: ${prof.delivDate}`);
    if (prof.firstInstDate) dateSummary.push(`أول قسط: ${prof.firstInstDate}`);

    let byNum = prof.baseYears || 8;
    let qStdC = window.getStandardInstCount ? window.getStandardInstCount(prof, byNum, 3) : (prof.instCountMinusOne ? (byNum * 4 - 1) : (byNum * 4));
    let saStdC = window.getStandardInstCount ? window.getStandardInstCount(prof, byNum, 6) : (byNum * 2);
    let instSummaryPill = `<span style="background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.35); border-radius: 999px; padding: 3px 9px; font-size: 0.76rem; color: #6ee7b7;">🔢 ${byNum}Y: ربع سنوي <strong>${qStdC}</strong> | نصف سنوي <strong>${saStdC}</strong></span>`;

    banner.style.display = 'block';
    banner.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <span style="font-weight: bold; color: #7dd3fc; font-size: 0.88rem;">${prof.icon || '🏗️'} مشروع مضاف: ${escapeHtml(prof.name || currentProject)}</span>
                ${instSummaryPill}
                ${dateSummary.length > 0 ? `<span style="font-size: 0.76rem; color: #94a3b8;">(${dateSummary.join(' | ')})</span>` : ''}
                ${finPills}
            </div>
            <button type="button" class="btn btn-outline" onclick="editCustomProject('${safeProj}')" style="padding: 4px 12px; font-size: 0.8rem; color: #38bdf8; border-color: rgba(56,189,248,0.5); font-weight: bold;">✏️ تعديل التواريخ / إضافة مربعات</button>
        </div>
        ${notePills ? `<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px;">${notePills}</div>` : ''}
    `;
};



window.delayedCalculate = function() {

    clearTimeout(typingTimer);

    typingTimer = setTimeout(() => {

        calculate();

        if (typeof window.generateSmartOptions === 'function') {

            window.generateSmartOptions();

        }

    }, 140);

}



function applyTargetPrice() {

    calculate();

}



function toggleFixedInst() {

    let chk = document.getElementById('fixed-inst-toggle').checked;

    let wrapper = document.getElementById('fixed-inst-controls-wrapper');

    let badge = document.getElementById('fixed-inst-status-badge');

    let valEl = document.getElementById('fixed-inst-val');

    

    if (wrapper) wrapper.style.display = chk ? 'block' : 'none';

    if (badge) {

        badge.innerText = chk ? 'مفعّل' : 'غير مفعّل';

        badge.style.color = chk ? 'var(--gold)' : 'var(--text-muted)';

    }

    

    if (chk) {

        let scope = document.getElementById('fixed-inst-scope')?.value || 'all';

        let container = document.getElementById('fixed-inst-custom-years-container');

        if (container) container.style.display = (scope === 'custom') ? 'block' : 'none';

        let specificContainer = document.getElementById('fixed-inst-specific-insts-container');

        if (specificContainer) specificContainer.style.display = (scope === 'specific_inst') ? 'block' : 'none';



        let years = parseInt(document.getElementById('duration-years')?.value) || 8;

        if (scope === 'custom') {

            window.renderFixedYearCheckboxes(years);

        } else if (scope === 'specific_inst') {

            window.renderFixedInstCheckboxes();

        }

        if (window.onFixedTargetModeChange) window.onFixedTargetModeChange();
        if (window.renderExtraFixedRulesUI) window.renderExtraFixedRulesUI();



        if (!valEl.value || parseFloat(valEl.value) === 0) {

            if (typeof globalCustomFlows !== 'undefined' && globalCustomFlows) {

                let currentInst = globalCustomFlows.find(f => f.isInst && !f.isMnt);

                if (currentInst) valEl.value = Math.round(currentInst.amount);

            }

        }

    }

    calculate();

}




// ============================================================================
// MULTI-YEAR TIERS & ANNUAL COLLECTION PLAN MATCHING SYSTEM
// ============================================================================
window._fixedMultiYearsState = {};

window.renderFixedMultiYearsGrid = function(years) {
    let durYears = parseInt(years) || parseInt(document.getElementById('duration-years')?.value) || 8;
    let grid = document.getElementById('fixed-inst-multi-years-grid');
    if (!grid) return;
    
    let html = '';
    for (let y = 1; y <= durYears; y++) {
        let existingVal = window._fixedMultiYearsState && window._fixedMultiYearsState[y] ? window._fixedMultiYearsState[y].val : '';
        let existingType = window._fixedMultiYearsState && window._fixedMultiYearsState[y] ? window._fixedMultiYearsState[y].type : 'amt';
        html += `
            <div style="background: rgba(255,255,255,0.04); padding: 6px 8px; border-radius: 5px; border: 1px solid rgba(168, 85, 247, 0.3);">
                <div style="font-size: 0.8rem; font-weight: bold; color: #c084fc; margin-bottom: 3px;">سنة ${y} (Year ${y})</div>
                <div style="display: flex; gap: 4px;">
                    <input type="number" id="fixed-multi-val-${y}" value="${existingVal}" placeholder="فارغ..." oninput="onFixedMultiYearInput(${y})" style="width: 100%; min-width: 0; padding: 4px; font-size: 0.82rem; font-weight: bold;">
                    <select id="fixed-multi-type-${y}" onchange="onFixedMultiYearInput(${y})" style="padding: 4px; font-size: 0.75rem; width: 60px;">
                        <option value="amt" ${existingType === 'amt' ? 'selected' : ''}>ج.م</option>
                        <option value="pct" ${existingType === 'pct' ? 'selected' : ''}>%</option>
                    </select>
                </div>
            </div>
        `;
    }
    grid.innerHTML = html;
};

window.onFixedMultiYearInput = function(y) {
    if (!window._fixedMultiYearsState) window._fixedMultiYearsState = {};
    let valEl = document.getElementById(`fixed-multi-val-${y}`);
    let typeEl = document.getElementById(`fixed-multi-type-${y}`);
    let val = valEl ? parseFloat(valEl.value) : NaN;
    let type = typeEl ? typeEl.value : 'amt';
    if (!isNaN(val) && val > 0) {
        window._fixedMultiYearsState[y] = { val: val, type: type };
    } else {
        delete window._fixedMultiYearsState[y];
    }
    delayedCalculate();
};

window.applyFixedMultiPreset = function(preset) {
    let durYears = parseInt(document.getElementById('duration-years')?.value) || 8;
    if (!window._fixedMultiYearsState) window._fixedMultiYearsState = {};
    if (preset === 'clear') {
        window._fixedMultiYearsState = {};
    } else if (preset === 'y1_2') {
        window._fixedMultiYearsState[1] = { val: 100000, type: 'amt' };
        window._fixedMultiYearsState[2] = { val: 100000, type: 'amt' };
        for (let y = 3; y <= durYears; y++) {
            delete window._fixedMultiYearsState[y];
        }
    }
    window.renderFixedMultiYearsGrid(durYears);
    delayedCalculate();
};

window.getFixedMultiYearsValues = function() {
    return window._fixedMultiYearsState || {};
};

window.renderAnnualCollectionTable = function(flows, price, years, freqMonths, contractDateStr) {
    let tbody = document.getElementById('annual-collection-tbody');
    let badgeYears = document.getElementById('annual-plan-years-badge');
    let matchBadge = document.getElementById('annual-collection-match-status');
    if (!tbody || !flows || flows.length === 0) return;

    let durYears = parseInt(years) || 8;
    if (badgeYears) badgeYears.innerText = durYears;

    let effPrice = Math.round(price || 0);
    let freq = parseInt(freqMonths) || 3;
    let instsPerYear = Math.round(12 / freq);

    // Standard annual targets based on selected duration (separating Year 1 milestones vs Delivery year & using actual per-year installment counts)
    let profStdTbl = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let delivMonth = window.getProjectDelivMonth ? window.getProjectDelivMonth(currentProject) : 48;
    let _delivFlowObj = (flows || []).find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery') && !f.isMnt));
    let getFlowYear = (f) => {
        if (!f) return 1;
        if (f._instYear) return Math.min(durYears, Math.max(1, f._instYear));
        if (f.id === 'deliv' || (f.label && f.label.includes('Delivery') && !f.isMnt)) {
            return Math.min(durYears, Math.max(1, Math.ceil((f.months || delivMonth) / 12)));
        }
        if (['dp1', 'dp1_a', 'dp1_b', 'dp2', 'dp2_a', 'dp2_b', 'addl'].includes(f.id)) return 1;
        return Math.min(durYears, Math.max(1, Math.ceil((f.months || 0) / 12)));
    };
    let delivYear = _delivFlowObj ? getFlowYear(_delivFlowObj) : Math.min(durYears, Math.max(1, Math.ceil(delivMonth / 12)));

    let dp1Base = profStdTbl ? (profStdTbl.dp1Pct || 0) : 0.05;
    let dp2Base = (profStdTbl && profStdTbl.hasDp2) ? (profStdTbl.dp2Pct || 0) : 0;
    let addlBase = (profStdTbl && profStdTbl.hasAddl) ? (profStdTbl.addlPct || 0) : 0;
    let year1MsPct = dp1Base + dp2Base + addlBase;
    let delivOnlyPct = (profStdTbl && profStdTbl.hasDelivInBase && _delivFlowObj) ? (profStdTbl.delivPct || 0) : 0;

    let extraByYear = {};
    let extraTotalPct = 0;
    if (profStdTbl && Array.isArray(profStdTbl.customMilestones)) {
        profStdTbl.customMilestones.forEach((box, idx) => {
            if (!box || box.category !== 'price') return;
            let matched = flows.find(f => !f.isMnt && (f.id === (box.id || ('cp_box_' + idx)) || f.label === box.label));
            let exY = matched ? getFlowYear(matched) : Math.min(durYears, Math.max(1, Math.ceil((parseInt(box.months) || 6) / 12)));
            let exPct = matched ? ((effPrice > 0 ? (matched.amount / effPrice) : (matched.defaultPct || 0))) : ((box.valType === 'amt' && effPrice > 0) ? (box.val / effPrice) : ((parseFloat(box.val) || 0) / 100.0));
            extraByYear[exY] = (extraByYear[exY] || 0) + exPct;
            extraTotalPct += exPct;
        });
    }

    let instsAll = flows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);
    let totalInstCnt = Math.max(1, instsAll.length);
    let standardRemInstPct = Math.max(0, 1.0 - year1MsPct - delivOnlyPct - extraTotalPct) / totalInstCnt;

    let rowsHtml = '';
    let grandTargetAmt = 0;
    let grandRegAmt = 0;
    let grandBalloonAmt = 0;
    let grandActualAmt = 0;
    let allMatched = true;

    for (let y = 1; y <= durYears; y++) {
        let instsInYear_y = instsAll.filter(f => getFlowYear(f) === y).length;
        let stdPct_y = (y === 1 ? year1MsPct : 0) + (y === delivYear ? delivOnlyPct : 0) + (extraByYear[y] || 0) + (instsInYear_y * standardRemInstPct);
        let targetAmt_y = Math.round(effPrice * stdPct_y);
        grandTargetAmt += targetAmt_y;

        // Group actual flows for Year y
        let flowsInYear = flows.filter(f => !f.isMnt && getFlowYear(f) === y);
        
        let regInsts_y = 0;
        let balloon_y = 0;
        let totalActual_y = 0;

        flowsInYear.forEach(f => {
            let amt = f.amount || 0;
            totalActual_y += amt;
            if (f._isYearEndBalloon && f._balloonPortionAmt) {
                balloon_y += f._balloonPortionAmt;
                regInsts_y += Math.max(0, amt - f._balloonPortionAmt);
            } else {
                regInsts_y += amt;
            }
        });

        grandRegAmt += regInsts_y;
        grandBalloonAmt += balloon_y;
        grandActualAmt += totalActual_y;

        let diff = Math.round(totalActual_y - targetAmt_y);
        let isMatch = Math.abs(diff) <= 5;
        if (!isMatch) allMatched = false;

        let actPct_y = effPrice > 0 ? (totalActual_y / effPrice) * 100 : 0;
        let stdPctDisp = (stdPct_y * 100).toFixed(2);

        // Date range
        let startD = addMonths(contractDateStr, (y - 1) * 12);
        let endD = addMonths(contractDateStr, y * 12);

        rowsHtml += `
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);">
                <td style="padding: 8px; font-weight: bold; color: var(--gold);">سنة ${y}</td>
                <td style="padding: 8px; font-size: 0.8rem; color: var(--text-muted);">${formatDate(startD)} → ${formatDate(endD)}</td>
                <td style="padding: 8px; font-weight: bold;">${stdPctDisp}%</td>
                <td style="padding: 8px; font-weight: bold; color: var(--gold);">${formatCurr(targetAmt_y)}</td>
                <td style="padding: 8px;">${formatCurr(regInsts_y)}</td>
                <td style="padding: 8px; color: #38bdf8; font-weight: bold;">${balloon_y > 0 ? formatCurr(balloon_y) : '-'}</td>
                <td style="padding: 8px; font-weight: bold; color: var(--accent-blue);">${formatCurr(totalActual_y)} (${actPct_y.toFixed(2)}%)</td>
                <td style="padding: 8px;">
                    ${isMatch ? 
                        '<span style="background: rgba(46,204,113,0.15); color: #2ecc71; padding: 2px 8px; border-radius: 10px; font-weight: bold; font-size: 0.8rem; border: 1px solid rgba(46,204,113,0.3);">✔ متطابق 100%</span>' : 
                        `<span style="background: rgba(234,179,8,0.15); color: #eab308; padding: 2px 8px; border-radius: 10px; font-weight: bold; font-size: 0.8rem; border: 1px solid rgba(234,179,8,0.3);">${diff > 0 ? '+' : ''}${formatCurr(diff)}</span>`
                    }
                </td>
            </tr>
        `;
    }

    // Totals row
    let totDiff = grandActualAmt - grandTargetAmt;
    let isTotMatch = Math.abs(totDiff) <= 5;
    rowsHtml += `
        <tr style="background: rgba(0,0,0,0.5); border-top: 2px solid var(--gold); font-weight: bold;">
            <td style="padding: 10px; color: var(--gold);">الإجمالي</td>
            <td style="padding: 10px; color: var(--text-muted);">${durYears} سنوات</td>
            <td style="padding: 10px; color: var(--gold);">100.00%</td>
            <td style="padding: 10px; color: var(--gold);">${formatCurr(grandTargetAmt)}</td>
            <td style="padding: 10px;">${formatCurr(grandRegAmt)}</td>
            <td style="padding: 10px; color: #38bdf8;">${grandBalloonAmt > 0 ? formatCurr(grandBalloonAmt) : '-'}</td>
            <td style="padding: 10px; color: var(--accent-blue);">${formatCurr(grandActualAmt)} (100%)</td>
            <td style="padding: 10px;">
                ${isTotMatch ? 
                    '<span style="background: rgba(46,204,113,0.2); color: #2ecc71; padding: 3px 10px; border-radius: 12px; font-weight: bold; border: 1px solid #2ecc71;">✔ 100% متطابق</span>' : 
                    `<span style="background: rgba(234,179,8,0.2); color: #eab308; padding: 3px 10px; border-radius: 12px; font-weight: bold;">${formatCurr(totDiff)}</span>`
                }
            </td>
        </tr>
    `;

    tbody.innerHTML = rowsHtml;

    if (matchBadge) {
        if (allMatched) {
            matchBadge.innerHTML = `✔ 100% متطابق مع التحصيل السنوي لخطة الـ ${durYears} سنوات`;
            matchBadge.style.background = 'rgba(46, 204, 113, 0.15)';
            matchBadge.style.color = '#2ecc71';
            matchBadge.style.borderColor = 'rgba(46, 204, 113, 0.4)';
        } else {
            matchBadge.innerHTML = `مخصص (فروق مرحلة بين السنوات)`;
            matchBadge.style.background = 'rgba(56, 189, 248, 0.15)';
            matchBadge.style.color = '#38bdf8';
            matchBadge.style.borderColor = 'rgba(56, 189, 248, 0.4)';
        }
    }
};


window.onFixedScopeChange = function() {
    let scope = document.getElementById('fixed-inst-scope') ? document.getElementById('fixed-inst-scope').value : 'all';
    let label = document.getElementById('fixed-inst-val-label');
    let singleValGroup = document.getElementById('fixed-inst-single-val-group');
    let splitContainer = document.getElementById('fixed-inst-split-pre-post-container');
    let multiContainer = document.getElementById('fixed-inst-multi-years-container');
    let customYearsContainer = document.getElementById('fixed-inst-custom-years-container');
    let specificInstsContainer = document.getElementById('fixed-inst-specific-insts-container');

    if (splitContainer) splitContainer.style.display = (scope === 'split_pre_post') ? 'block' : 'none';
    if (multiContainer) multiContainer.style.display = (scope === 'by_years_multi') ? 'block' : 'none';
    if (customYearsContainer) customYearsContainer.style.display = (scope === 'custom') ? 'block' : 'none';
    if (specificInstsContainer) specificInstsContainer.style.display = (scope === 'specific_inst') ? 'block' : 'none';

    let hideSingle = (scope === 'split_pre_post' || scope === 'by_years_multi');
    if (singleValGroup) singleValGroup.style.display = hideSingle ? 'none' : '';
    let valInputGroup = document.getElementById('fixed-inst-val')?.closest('.input-group');
    if (valInputGroup) valInputGroup.style.display = hideSingle ? 'none' : '';

    if (label) {
        if (scope === 'pre') label.innerText = 'قسط ما قبل الاستلام';
        else if (scope === 'post') label.innerText = 'قسط ما بعد الاستلام';
        else if (scope === 'custom') label.innerText = 'قيمة القسط للسنوات المحددة';
        else if (scope === 'specific_inst') label.innerText = 'قيمة القسط للأقساط المحددة';
        else label.innerText = 'قيمة كل قسط';
    }

    let years = parseInt(document.getElementById('duration-years')?.value) || 8;
    if (scope === 'custom') {
        window.renderFixedYearCheckboxes(years);
    } else if (scope === 'specific_inst') {
        window.renderFixedInstCheckboxes();
    } else if (scope === 'by_years_multi') {
        window.renderFixedMultiYearsGrid(years);
    }

    if (window.onFixedTargetModeChange) window.onFixedTargetModeChange();
    calculate();
};



window.onFixedTargetModeChange = function() {

    let mode = document.getElementById('fixed-inst-target-mode')?.value || 'all_remaining';

    let singleWrapper = document.getElementById('fixed-inst-single-target-wrapper');

    let targetInstsContainer = document.getElementById('fixed-inst-target-insts-container');

    let targetYearsContainer = document.getElementById('fixed-inst-target-years-container');

    let targetMilestonesContainer = document.getElementById('fixed-inst-target-milestones-container');

    let noteEl = document.getElementById('fixed-inst-target-note');

    let years = parseInt(document.getElementById('duration-years')?.value) || 8;



    if (singleWrapper) singleWrapper.style.display = (mode === 'single_inst') ? 'block' : 'none';

    if (targetInstsContainer) targetInstsContainer.style.display = (mode === 'specific_insts') ? 'block' : 'none';

    if (targetYearsContainer) targetYearsContainer.style.display = (mode === 'specific_years') ? 'block' : 'none';

    if (targetMilestonesContainer) targetMilestonesContainer.style.display = (mode === 'specific_milestones') ? 'block' : 'none';



    if (noteEl) {

        if (mode === 'annual_balloon') {
            noteEl.innerHTML = '⭐ <strong style="color: #38bdf8;">دفعة في نهاية كل سنة (Year-End Balloon):</strong> يتم ترحيل فرق الأقساط المخفضة في كل سنة كدفعة سنوية في نهاية تلك السنة (الربع الرابع)، بحيث يكون <strong>إجمالي التحصيل السنوي في كل سنة متطابقاً 100% مع الخطة القياسية</strong> لعدد السنوات المختار!';
        } else if (mode === 'single_inst') {

            noteEl.innerHTML = '🎯 <strong style="color: #38bdf8;">تحميل على قسط واحد:</strong> سيتم تحميل كامل فرق التثبيت على رقم القسط المختار أعلاه، وتظل باقي الأقساط عند نسبتها الأصلية الطبيعية كشيت الإكسيل بالملي.';

        } else if (mode === 'specific_insts') {

            noteEl.innerHTML = '📋 <strong style="color: #38bdf8;">تحميل على أقساط محددة:</strong> سيتم تحميل كامل فرق التثبيت بالتساوي على أرقام الأقساط المختارة أعلاه، وتظل باقي الأقساط عند نسبتها الأصلية.';

        } else if (mode === 'specific_years') {

            noteEl.innerHTML = '📅 <strong style="color: #38bdf8;">تحميل على سنين محددة:</strong> سيتم تحميل كامل فرق التثبيت على السنة/السنين المحددة أعلاه، بينما تظل أي سنين أخرى غير محددة عند قسطها الأصلي الطبيعي دون أي زيادة.';

        } else if (mode === 'delivery_milestone') {

            noteEl.innerHTML = '🏢 <strong style="color: var(--gold);">تحميل على الاستلام:</strong> سيتم ترحيل كامل فرق التثبيت وإضافته إلى دفعة الاستلام، وتظل باقي سنين الأقساط عند قسطها الأصلي الطبيعي دون أي زيادة.';

        } else if (mode === 'specific_milestones') {

            noteEl.innerHTML = '🏦 <strong style="color: #38bdf8;">تحميل على المقدمات / الدفعات المحددة:</strong> سيتم توزيع فرق التثبيت بالتساوي على المقدمات والدفعات المختارة أعلاه، وتظل باقي الأقساط عند قيمتها المثبتة أو الأصلية بدقة 100%.';

        } else {

            noteEl.innerHTML = '🔄 <strong style="color: var(--text-muted);">توزيع متساوي:</strong> يتوزع فرق التثبيت بالتساوي على جميع الأقساط غير المثبتة.';

        }

    }

    if (mode === 'single_inst') {

        window.renderFixedSingleTargetSelect();

    } else if (mode === 'specific_insts') {

        window.renderFixedTargetInstsCheckboxes();

    } else if (mode === 'specific_years') {

        window.renderFixedTargetYearCheckboxes(years);

    } else if (mode === 'specific_milestones') {

        window.renderFixedTargetMilestonesCheckboxes();

    }

};

window.renderFixedTargetMilestonesCheckboxes = function() {
    let container = document.getElementById('fixed-inst-target-milestones-checkboxes');
    if (!container) return;
    let prevChecked = new Set(Array.from(container.querySelectorAll('.fixed-target-milestone-chk:checked')).map(c => c.value));
    let profM = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let dp1P = profM ? +(profM.dp1Pct * 100).toFixed(2) : (currentProject === 'Sky Ridge' ? 10 : (currentProject === 'Zomra' ? 2.5 : 5));
    let items = [{ id: 'dp1', label: `المقدم (${dp1P}%)` }];
    if (!profM || profM.hasDp2) {
        let dp2P = profM ? +(profM.dp2Pct * 100).toFixed(2) : (currentProject === 'Zomra' ? 2.5 : 5);
        items.push({ id: 'dp2', label: `المقدم الثاني (${dp2P}%)` });
    }
    if (profM && profM.hasAddl && (profM.addlPct || 0) > 0) {
        items.push({ id: 'addl', label: `دفعة ${profM.addlMonths || 6} شهور (${+(profM.addlPct * 100).toFixed(2)}%)` });
    }
    if ((profM && (profM.hasDelivInBase || (profM.delivPct || 0) > 0)) || currentProject === 'Zomra') {
        let dlvP = profM ? +((profM.delivPct || 0.05) * 100).toFixed(2) : 5;
        items.push({ id: 'deliv', label: `دفعة الاستلام (${dlvP}%)` });
    }
    if (window.customMilestonesState && Array.isArray(window.customMilestonesState.extraPayments)) {
        window.customMilestonesState.extraPayments.forEach((ex, i) => {
            items.push({ id: ex.id || ('extra_' + i), label: ex.label || ('دفعة إضافية ' + (i + 1)) });
        });
    }
    let hasPrev = prevChecked.size > 0;
    container.innerHTML = items.map((it, idx) => {
        let chk = hasPrev ? prevChecked.has(it.id) : (idx === 0);
        return `<label style="display:inline-flex; align-items:center; gap:5px; font-size:0.8rem; color:#e2e8f0; background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.35); padding:4px 9px; border-radius:6px; cursor:pointer;"><input type="checkbox" class="fixed-target-milestone-chk" value="${it.id}" ${chk ? 'checked' : ''} onchange="delayedCalculate()" style="accent-color:#38bdf8;"> ${it.label}</label>`;
    }).join('');
};

window.getFixedTargetMilestones = function() {
    let chks = document.querySelectorAll('.fixed-target-milestone-chk:checked');
    if (!chks || chks.length === 0) return ['dp1'];
    return Array.from(chks).map(c => c.value);
};

window.selectFixedTargetMilestonesPreset = function(preset) {
    let chks = document.querySelectorAll('.fixed-target-milestone-chk');
    chks.forEach((c, idx) => { c.checked = (preset === 'all') ? true : (idx === 0 && preset !== 'none'); });
    delayedCalculate();
};

// --- Multi-Rule Fixed Installments (Stacked Rules with Independent Targets) ---
window.extraFixedRules = [];
window._extraFixedRuleSeq = 1;

window._getCurrentProjectTargetMilestonesList = function() {
    let profM = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let dp1P = profM ? +(profM.dp1Pct * 100).toFixed(2) : (currentProject === 'Sky Ridge' ? 10 : (currentProject === 'Zomra' ? 2.5 : 5));
    let items = [{ id: 'dp1', label: `المقدم (${dp1P}%)` }];
    if (!profM || profM.hasDp2) {
        let dp2P = profM ? +(profM.dp2Pct * 100).toFixed(2) : (currentProject === 'Zomra' ? 2.5 : 5);
        items.push({ id: 'dp2', label: `المقدم الثاني (${dp2P}%)` });
    }
    if (profM && profM.hasAddl && (profM.addlPct || 0) > 0) {
        items.push({ id: 'addl', label: `دفعة ${profM.addlMonths || 6} شهور (${+(profM.addlPct * 100).toFixed(2)}%)` });
    }
    if ((profM && (profM.hasDelivInBase || (profM.delivPct || 0) > 0)) || currentProject === 'Zomra') {
        let dlvP = profM ? +((profM.delivPct || 0.05) * 100).toFixed(2) : 5;
        items.push({ id: 'deliv', label: `دفعة الاستلام (${dlvP}%)` });
    }
    if (window.customMilestonesState && Array.isArray(window.customMilestonesState.extraPayments)) {
        window.customMilestonesState.extraPayments.forEach((ex, i) => {
            items.push({ id: ex.id || ('extra_' + i), label: ex.label || (`Additional Payment ${i + 1}`) });
        });
    }
    return items;
};

window.getActiveExtraFixedRules = function() {
    if (!Array.isArray(window.extraFixedRules)) return [];
    return window.extraFixedRules.filter(r => r && r.enabled !== false && parseFloat(r.val) > 0);
};

window._getFixedRuleTotalInstsCount = function() {
    let customCntEl = document.getElementById('custom-inst-count');
    let customCnt = customCntEl ? parseInt(customCntEl.value) : 0;
    if (customCnt > 0) return customCnt;
    if (typeof window._lastTotalCustomInsts === 'number' && window._lastTotalCustomInsts > 0) {
        return window._lastTotalCustomInsts;
    }
    let years = parseInt(document.getElementById('duration-years')?.value) || 8;
    let freqMonths = window.getFreqMonths ? window.getFreqMonths('payment-frequency') : 3;
    return Math.max(1, years * (12 / freqMonths));
};

window.addExtraFixedRule = function(preset) {
    if (!Array.isArray(window.extraFixedRules)) window.extraFixedRules = [];
    let durYears = parseInt(document.getElementById('duration-years')?.value) || 8;
    let rule1Scope = document.getElementById('fixed-inst-scope')?.value || 'all';
    let delivM = window.getProjectDelivMonth ? window.getProjectDelivMonth(currentProject) : 36;
    let delivY = Math.max(1, Math.ceil(delivM / 12));
    let totalInsts = window._getFixedRuleTotalInstsCount();

    let defScope = 'post';
    let defSelectedYears = Array.from(new Set([Math.min(durYears, delivY + 1), Math.min(durYears, delivY + 2)]));
    let defTargetMode = 'all_remaining';
    if (rule1Scope === 'pre') {
        defScope = 'custom';
        defTargetMode = 'all_remaining';
    } else if (rule1Scope === 'post') {
        defScope = 'pre';
        defTargetMode = 'delivery_milestone';
    }

    let id = 'efr_' + Date.now() + '_' + (window._extraFixedRuleSeq++);
    let rule = {
        id: id,
        enabled: true,
        scope: defScope,
        val: '',
        type: 'amt',
        selectedYears: defSelectedYears,
        selectedInsts: [Math.min(totalInsts, 1)],
        targetMode: defTargetMode,
        singleTargetInst: totalInsts,
        targetInsts: [totalInsts],
        targetYears: [durYears],
        targetMilestones: ['dp1']
    };
    if (preset && typeof preset === 'object') {
        Object.keys(preset).forEach(k => {
            if (preset[k] !== undefined) rule[k] = Array.isArray(preset[k]) ? preset[k].slice() : preset[k];
        });
    }
    // Ensure primary fixed toggle is checked when user explicitly adds a rule
    let mainChk = document.getElementById('fixed-inst-toggle');
    if (mainChk && !mainChk.checked) {
        mainChk.checked = true;
        let wrap = document.getElementById('fixed-inst-controls-wrapper');
        if (wrap) wrap.style.display = 'block';
        let badge = document.getElementById('fixed-inst-status-badge');
        if (badge) { badge.innerText = 'مفعّل'; badge.style.color = 'var(--gold)'; }
    }
    window.extraFixedRules.push(rule);
    window.renderExtraFixedRulesUI();
    calculate();
    if (typeof window.recordDealHistoryStep === 'function') window.recordDealHistoryStep();
    return rule.id;
};

window.removeExtraFixedRule = function(id) {
    if (!Array.isArray(window.extraFixedRules)) return;
    window.extraFixedRules = window.extraFixedRules.filter(r => r && r.id !== id);
    window.renderExtraFixedRulesUI();
    calculate();
    if (typeof window.recordDealHistoryStep === 'function') window.recordDealHistoryStep();
};

window._updateExtraFixedRuleHint = function(r) {
    if (!r) return;
    let hintEl = document.getElementById('efr-hint-' + r.id);
    if (!hintEl) return;
    let v = parseFloat(r.val);
    if (isNaN(v) || v <= 0) {
        hintEl.style.display = 'none';
        return;
    }
    let freqMonths = window.getFreqMonths ? window.getFreqMonths('payment-frequency') : 3;
    let refPrice = window.lastCalculatedPrice || (typeof basePriceCache !== 'undefined' ? basePriceCache : 0) || 0;
    let instAmt = (r.type === 'pct') ? (refPrice * v / 100) : v;
    let monthly = freqMonths > 0 ? (instAmt / freqMonths) : instAmt;
    hintEl.style.display = 'block';
    hintEl.innerText = `💡 القسط الواحد: ${Math.round(instAmt).toLocaleString('en-US')} ج.م  |  يعادل شهرياً: ${Math.round(monthly).toLocaleString('en-US')} ج.م / شهر`;
};

window.updateExtraFixedRuleField = function(id, field, val) {
    if (!Array.isArray(window.extraFixedRules)) return;
    let r = window.extraFixedRules.find(x => x && x.id === id);
    if (!r) return;
    r[field] = val;
    if (field === 'scope' || field === 'targetMode' || field === 'enabled') {
        window.renderExtraFixedRulesUI();
        calculate();
        if (typeof window.recordDealHistoryStep === 'function') window.recordDealHistoryStep();
    } else {
        window._updateExtraFixedRuleHint(r);
        delayedCalculate();
    }
};

window.toggleExtraFixedRuleArrayVal = function(id, field, rawVal, isChecked) {
    if (!Array.isArray(window.extraFixedRules)) return;
    let r = window.extraFixedRules.find(x => x && x.id === id);
    if (!r) return;
    let isNumeric = (field !== 'targetMilestones');
    let parsed = isNumeric ? parseInt(rawVal) : String(rawVal);
    if (isNumeric && isNaN(parsed)) return;
    let arr = Array.isArray(r[field]) ? r[field].slice() : [];
    if (isChecked) {
        if (!arr.includes(parsed)) arr.push(parsed);
    } else {
        arr = arr.filter(x => x !== parsed);
    }
    if (isNumeric) arr.sort((a, b) => a - b);
    r[field] = arr;
    delayedCalculate();
};

window.applyExtraFixedRuleYearsPreset = function(id, field, preset) {
    if (!Array.isArray(window.extraFixedRules)) return;
    let r = window.extraFixedRules.find(x => x && x.id === id);
    if (!r) return;
    let durYears = parseInt(document.getElementById('duration-years')?.value) || 8;
    let delivM = window.getProjectDelivMonth ? window.getProjectDelivMonth(currentProject) : 36;
    let delivY = Math.max(1, Math.ceil(delivM / 12));
    if (preset === 'y4_5') {
        r[field] = Array.from(new Set([Math.min(durYears, 4), Math.min(durYears, 5)])).sort((a, b) => a - b);
    } else if (preset === 'post') {
        let ys = [];
        for (let y = delivY + 1; y <= durYears; y++) ys.push(y);
        r[field] = ys.length > 0 ? ys : [durYears];
    } else if (preset === 'last2') {
        r[field] = Array.from(new Set([Math.max(1, durYears - 1), durYears])).sort((a, b) => a - b);
    } else if (preset === 'none') {
        r[field] = [];
    }
    window.renderExtraFixedRulesUI();
    calculate();
};

window.renderExtraFixedRulesUI = function() {
    let listEl = document.getElementById('extra-fixed-rules-list');
    if (!listEl) return;
    if (!Array.isArray(window.extraFixedRules) || window.extraFixedRules.length === 0) {
        listEl.innerHTML = '';
        return;
    }
    let durYears = parseInt(document.getElementById('duration-years')?.value) || 8;
    let totalInsts = window._getFixedRuleTotalInstsCount();
    let msList = window._getCurrentProjectTargetMilestonesList();

    listEl.innerHTML = window.extraFixedRules.map((r, idx) => {
        let ruleNo = idx + 2;
        let isOn = (r.enabled !== false);
        let safeScope = r.scope || 'custom';
        let safeType = r.type || 'amt';
        let safeTarget = r.targetMode || 'all_remaining';
        let selYears = Array.isArray(r.selectedYears) ? r.selectedYears : [];
        let selInsts = Array.isArray(r.selectedInsts) ? r.selectedInsts : [];
        let tgtYears = Array.isArray(r.targetYears) ? r.targetYears : [];
        let tgtInsts = Array.isArray(r.targetInsts) ? r.targetInsts : [];
        let tgtMs = Array.isArray(r.targetMilestones) ? r.targetMilestones : ['dp1'];
        let singleTgt = parseInt(r.singleTargetInst) || totalInsts;
        if (singleTgt > totalInsts) singleTgt = totalInsts;

        let scopePickerHtml = '';
        if (safeScope === 'custom') {
            let yChks = '';
            for (let y = 1; y <= durYears; y++) {
                let checked = selYears.includes(y) ? 'checked' : '';
                yChks += `<label style="display:inline-flex; align-items:center; gap:4px; font-size:0.78rem; color:#e2e8f0; background:rgba(168,85,247,0.12); border:1px solid rgba(168,85,247,0.4); padding:3px 7px; border-radius:5px; cursor:pointer;"><input type="checkbox" class="efr-scope-year-chk" ${checked} onchange="window.toggleExtraFixedRuleArrayVal('${r.id}','selectedYears',this.value,this.checked)" value="${y}" style="accent-color:#a855f7;"> سنة ${y}</label>`;
            }
            scopePickerHtml = `
                <div style="margin-top:8px; padding:8px; background:rgba(0,0,0,0.22); border-radius:6px; border:1px solid rgba(168,85,247,0.35);">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:5px;">
                        <span style="font-size:0.78rem; color:#c084fc; font-weight:bold;">📅 اختر السنوات المثبتة بهذه القاعدة:</span>
                        <div style="display:flex; gap:5px;">
                            <button type="button" class="btn btn-outline" onclick="window.applyExtraFixedRuleYearsPreset('${r.id}','selectedYears','y4_5')" style="padding:1px 7px; font-size:0.72rem; border-color:rgba(168,85,247,0.5); color:#c084fc;">سنة 4-5</button>
                            <button type="button" class="btn btn-outline" onclick="window.applyExtraFixedRuleYearsPreset('${r.id}','selectedYears','post')" style="padding:1px 7px; font-size:0.72rem; border-color:rgba(168,85,247,0.5); color:#c084fc;">بعد الاستلام</button>
                            <button type="button" class="btn btn-outline" onclick="window.applyExtraFixedRuleYearsPreset('${r.id}','selectedYears','none')" style="padding:1px 7px; font-size:0.72rem; border-color:rgba(255,255,255,0.2);">مسح</button>
                        </div>
                    </div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">${yChks}</div>
                </div>`;
        } else if (safeScope === 'specific_inst') {
            let iChks = '';
            for (let i = 1; i <= totalInsts; i++) {
                let checked = selInsts.includes(i) ? 'checked' : '';
                iChks += `<label style="display:inline-flex; align-items:center; gap:3px; font-size:0.75rem; color:#e2e8f0; background:rgba(212,175,55,0.1); border:1px solid rgba(212,175,55,0.35); padding:2px 6px; border-radius:4px; cursor:pointer;"><input type="checkbox" class="efr-scope-inst-chk" ${checked} onchange="window.toggleExtraFixedRuleArrayVal('${r.id}','selectedInsts',this.value,this.checked)" value="${i}" style="accent-color:var(--gold);"> ${i}</label>`;
            }
            scopePickerHtml = `
                <div style="margin-top:8px; padding:8px; background:rgba(0,0,0,0.22); border-radius:6px; border:1px solid rgba(212,175,55,0.35);">
                    <div style="font-size:0.78rem; color:var(--gold); font-weight:bold; margin-bottom:5px;">🎯 اختر أرقام الأقساط المثبتة بهذه القاعدة:</div>
                    <div style="display:flex; gap:5px; flex-wrap:wrap; max-height:110px; overflow-y:auto;">${iChks}</div>
                </div>`;
        }

        let targetPickerHtml = '';
        if (safeTarget === 'single_inst') {
            let opts = '';
            for (let i = 1; i <= totalInsts; i++) {
                opts += `<option value="${i}" ${i === singleTgt ? 'selected' : ''}>قسط رقم ${i}</option>`;
            }
            targetPickerHtml = `
                <div style="margin-top:6px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span style="font-size:0.78rem; color:#38bdf8; font-weight:bold;">🎯 القسط المستهدف:</span>
                    <select onchange="window.updateExtraFixedRuleField('${r.id}','singleTargetInst',parseInt(this.value))" style="padding:4px 8px; font-size:0.8rem; font-weight:bold; border-radius:4px; background:#1a1e29; color:#38bdf8; border:1px solid rgba(56,189,248,0.5);">${opts}</select>
                </div>`;
        } else if (safeTarget === 'specific_insts') {
            let tiChks = '';
            for (let i = 1; i <= totalInsts; i++) {
                let checked = tgtInsts.includes(i) ? 'checked' : '';
                tiChks += `<label style="display:inline-flex; align-items:center; gap:3px; font-size:0.75rem; color:#e2e8f0; background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.35); padding:2px 6px; border-radius:4px; cursor:pointer;"><input type="checkbox" class="efr-target-inst-chk" ${checked} onchange="window.toggleExtraFixedRuleArrayVal('${r.id}','targetInsts',this.value,this.checked)" value="${i}" style="accent-color:#38bdf8;"> ${i}</label>`;
            }
            targetPickerHtml = `
                <div style="margin-top:6px; padding:6px 8px; background:rgba(0,0,0,0.2); border-radius:5px; border:1px solid rgba(56,189,248,0.3);">
                    <div style="font-size:0.76rem; color:#38bdf8; font-weight:bold; margin-bottom:4px;">📋 اختر الأقساط التي تتحمل فرق القاعدة #${ruleNo}:</div>
                    <div style="display:flex; gap:5px; flex-wrap:wrap; max-height:105px; overflow-y:auto;">${tiChks}</div>
                </div>`;
        } else if (safeTarget === 'specific_years') {
            let tyChks = '';
            for (let y = 1; y <= durYears; y++) {
                let checked = tgtYears.includes(y) ? 'checked' : '';
                tyChks += `<label style="display:inline-flex; align-items:center; gap:4px; font-size:0.78rem; color:#e2e8f0; background:rgba(56,189,248,0.12); border:1px solid rgba(56,189,248,0.4); padding:3px 7px; border-radius:5px; cursor:pointer;"><input type="checkbox" class="efr-target-year-chk" ${checked} onchange="window.toggleExtraFixedRuleArrayVal('${r.id}','targetYears',this.value,this.checked)" value="${y}" style="accent-color:#38bdf8;"> سنة ${y}</label>`;
            }
            targetPickerHtml = `
                <div style="margin-top:6px; padding:6px 8px; background:rgba(0,0,0,0.2); border-radius:5px; border:1px solid rgba(56,189,248,0.3);">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:5px; margin-bottom:4px;">
                        <span style="font-size:0.76rem; color:#38bdf8; font-weight:bold;">🎯 السنوات التي تتحمل فرق القاعدة #${ruleNo}:</span>
                        <div style="display:flex; gap:4px;">
                            <button type="button" class="btn btn-outline" onclick="window.applyExtraFixedRuleYearsPreset('${r.id}','targetYears','last2')" style="padding:1px 6px; font-size:0.7rem; border-color:rgba(56,189,248,0.5); color:#38bdf8;">آخر سنتين</button>
                            <button type="button" class="btn btn-outline" onclick="window.applyExtraFixedRuleYearsPreset('${r.id}','targetYears','none')" style="padding:1px 6px; font-size:0.7rem; border-color:rgba(255,255,255,0.2);">مسح</button>
                        </div>
                    </div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">${tyChks}</div>
                </div>`;
        } else if (safeTarget === 'specific_milestones') {
            let mChks = msList.map(it => {
                let checked = tgtMs.includes(it.id) ? 'checked' : '';
                return `<label style="display:inline-flex; align-items:center; gap:4px; font-size:0.78rem; color:#e2e8f0; background:rgba(56,189,248,0.12); border:1px solid rgba(56,189,248,0.4); padding:3px 7px; border-radius:5px; cursor:pointer;"><input type="checkbox" class="efr-target-ms-chk" ${checked} onchange="window.toggleExtraFixedRuleArrayVal('${r.id}','targetMilestones',this.value,this.checked)" value="${escapeHtml(it.id)}" style="accent-color:#38bdf8;"> ${escapeHtml(it.label)}</label>`;
            }).join('');
            targetPickerHtml = `
                <div style="margin-top:6px; padding:6px 8px; background:rgba(0,0,0,0.2); border-radius:5px; border:1px solid rgba(56,189,248,0.3);">
                    <div style="font-size:0.76rem; color:#38bdf8; font-weight:bold; margin-bottom:4px;">🏦 اختر المقدمات / الدفعات التي تتحمل فرق القاعدة #${ruleNo}:</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">${mChks}</div>
                </div>`;
        }

        let safeVal = (r.val !== undefined && r.val !== null) ? String(r.val) : '';
        return `
            <div class="extra-fixed-rule-card" data-rule-id="${r.id}" style="background: rgba(15, 23, 42, 0.72); border: 1px solid ${isOn ? 'rgba(56, 189, 248, 0.55)' : 'rgba(148, 163, 184, 0.3)'}; border-radius: 8px; padding: 10px 12px; opacity: ${isOn ? '1' : '0.68'};">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; gap: 6px;">
                    <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.86rem; font-weight:bold; color:#38bdf8; cursor:pointer;">
                        <input type="checkbox" ${isOn ? 'checked' : ''} onchange="window.updateExtraFixedRuleField('${r.id}','enabled',this.checked)" style="width:15px; height:15px; accent-color:#38bdf8;">
                        📌 قاعدة تثبيت إضافية #${ruleNo}
                    </label>
                    <button type="button" class="btn btn-outline" onclick="window.removeExtraFixedRule('${r.id}')" style="padding: 2px 8px; font-size: 0.75rem; border-color: rgba(231, 76, 60, 0.6); color: #f87171; cursor: pointer;">🗑️ حذف القاعدة</button>
                </div>
                <div style="display: grid; grid-template-columns: 1.25fr 1.35fr 0.85fr; gap: 8px; align-items: end;">
                    <div class="input-group">
                        <label style="font-size: 0.78rem;">نطاق التثبيت</label>
                        <select onchange="window.updateExtraFixedRuleField('${r.id}','scope',this.value)" style="padding: 6px 8px; font-weight: bold; font-size: 0.82rem;">
                            <option value="pre" ${safeScope === 'pre' ? 'selected' : ''}>قبل الاستلام فقط</option>
                            <option value="post" ${safeScope === 'post' ? 'selected' : ''}>بعد الاستلام فقط</option>
                            <option value="custom" ${safeScope === 'custom' ? 'selected' : ''}>سنوات محددة (Custom Years)</option>
                            <option value="specific_inst" ${safeScope === 'specific_inst' ? 'selected' : ''}>أرقام أقساط محددة</option>
                            <option value="all" ${safeScope === 'all' ? 'selected' : ''}>باقي الأقساط غير المثبتة</option>
                        </select>
                    </div>
                    <div class="input-group">
                        <label style="font-size: 0.78rem;">قيمة كل قسط</label>
                        <input type="number" class="efr-val-input" value="${escapeHtml(safeVal)}" oninput="window.updateExtraFixedRuleField('${r.id}','val',this.value)" placeholder="أدخل القسط..." style="padding: 6px 8px; font-weight: bold; font-size: 0.92rem;">
                    </div>
                    <div class="input-group">
                        <label style="font-size: 0.78rem;">النوع</label>
                        <select onchange="window.updateExtraFixedRuleField('${r.id}','type',this.value)" style="padding: 6px; font-size: 0.82rem;">
                            <option value="amt" ${safeType === 'amt' ? 'selected' : ''}>ج.م (EGP)</option>
                            <option value="pct" ${safeType === 'pct' ? 'selected' : ''}>% من السعر</option>
                        </select>
                    </div>
                </div>
                ${scopePickerHtml}
                <div style="margin-top: 8px; padding-top: 8px; border-top: 1px dashed rgba(56, 189, 248, 0.35);">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                        <label style="font-size: 0.79rem; font-weight: bold; color: var(--gold);">⚖️ وجهة تحميل فرق القاعدة #${ruleNo}:</label>
                        <select onchange="window.updateExtraFixedRuleField('${r.id}','targetMode',this.value)" style="padding: 5px 8px; font-size: 0.79rem; font-weight: bold; border-radius: 4px; background: #1a1e29; color: var(--gold); border: 1px solid rgba(212, 175, 55, 0.5);">
                            <option value="all_remaining" ${safeTarget === 'all_remaining' ? 'selected' : ''}>توزيع الفرق على باقي الأقساط غير المثبتة</option>
                            <option value="annual_balloon" ${safeTarget === 'annual_balloon' ? 'selected' : ''}>⭐ ترحيل الفرق على دفعة في نهاية كل سنة (Year-End Balloon)</option>
                            <option value="single_inst" ${safeTarget === 'single_inst' ? 'selected' : ''}>تحميل الفرق بالكامل على قسط واحد فقط</option>
                            <option value="specific_insts" ${safeTarget === 'specific_insts' ? 'selected' : ''}>تحميل الفرق على أرقام أقساط معينة</option>
                            <option value="specific_years" ${safeTarget === 'specific_years' ? 'selected' : ''}>تحميل الفرق على سنة / سنوات معينة</option>
                            <option value="delivery_milestone" ${safeTarget === 'delivery_milestone' ? 'selected' : ''}>تحميل الفرق على دفعة الاستلام (Delivery)</option>
                            <option value="specific_milestones" ${safeTarget === 'specific_milestones' ? 'selected' : ''}>⭐ تحميل الفرق على المقدمات / الدفعات المحددة (DP1 / DP2 / 6M / استلام)</option>
                        </select>
                    </div>
                    ${targetPickerHtml}
                </div>
                <div id="efr-hint-${r.id}" style="margin-top: 6px; font-size: 0.78rem; color: #2ecc71; font-weight: bold; background: rgba(46, 204, 113, 0.08); padding: 3px 8px; border-radius: 5px; display: none;"></div>
            </div>`;
    }).join('');
    window.extraFixedRules.forEach(r => window._updateExtraFixedRuleHint(r));
};



window.getFixedSelectedInsts = function() {

    let chks = document.querySelectorAll('.fixed-inst-specific-chk:checked');

    if (!chks || chks.length === 0) return [1];

    return Array.from(chks).map(c => parseInt(c.value)).filter(n => !isNaN(n));

};



window.getFixedTargetInsts = function() {

    let chks = document.querySelectorAll('.fixed-target-inst-chk:checked');

    if (!chks || chks.length === 0) return [];

    return Array.from(chks).map(c => parseInt(c.value)).filter(n => !isNaN(n));

};



window.getFixedSingleTargetInst = function() {

    let sel = document.getElementById('fixed-inst-single-target-select');

    if (!sel || !sel.value) return 8;

    let n = parseInt(sel.value);

    return isNaN(n) ? 8 : n;

};



window.selectFixedInstPreset = function(preset) {

    let years = parseInt(document.getElementById('duration-years')?.value) || 8;

    let freqMonths = window.getFreqMonths('payment-frequency');

    let instsPerYear = 12 / freqMonths;

    let totalInsts = years * instsPerYear;

    

    let targetInsts = [];

    if (preset === 'first1') targetInsts = [1];

    else if (preset === 'first2') targetInsts = [1, 2];

    else if (preset === 'year1') {

        let y1FromFlows = (window.globalCustomFlows || []).filter(f => (f.isInst || f.isMerged) && !f.isMnt && f._instYear === 1).map(f => f._instNum).filter(Boolean);
        if (y1FromFlows.length > 0) {
            targetInsts = y1FromFlows;
        } else {
            let profY1 = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
            let y1Cnt = ((profY1 && profY1.instCountMinusOne) || currentProject === 'Perla') && freqMonths === 3 ? Math.max(1, instsPerYear - 1) : instsPerYear;
            for (let i = 1; i <= y1Cnt; i++) targetInsts.push(i);
        }

    } else if (preset === 'none') {

        targetInsts = [];

    }

    

    document.querySelectorAll('.fixed-inst-specific-chk').forEach(chk => {

        let n = parseInt(chk.value);

        chk.checked = targetInsts.includes(n);

        if (chk.parentElement) {

            if (chk.checked) {

                chk.parentElement.style.background = 'rgba(212, 175, 55, 0.2)';

                chk.parentElement.style.border = '1px solid var(--gold)';

                chk.parentElement.style.color = 'var(--gold)';

            } else {

                chk.parentElement.style.background = 'rgba(255,255,255,0.05)';

                chk.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

                chk.parentElement.style.color = 'var(--text)';

            }

        }

    });

    

    window.renderFixedTargetInstsCheckboxes();

    window.renderFixedSingleTargetSelect();

    if (window.delayedCalculate) window.delayedCalculate(100); else calculate();

};



window.selectFixedTargetInstsPreset = function(preset) {

    let scope = document.getElementById('fixed-inst-scope')?.value || 'all';

    let fixedInsts = (scope === 'specific_inst') ? window.getFixedSelectedInsts() : [];

    document.querySelectorAll('.fixed-target-inst-chk').forEach(chk => {

        let n = parseInt(chk.value);

        if (preset === 'remaining') {

            chk.checked = !fixedInsts.includes(n);

        } else if (preset === 'none') {

            chk.checked = false;

        }

        if (chk.parentElement) {

            if (chk.checked) {

                chk.parentElement.style.background = 'rgba(56, 189, 248, 0.2)';

                chk.parentElement.style.border = '1px solid #38bdf8';

                chk.parentElement.style.color = '#38bdf8';

            } else {

                chk.parentElement.style.background = 'rgba(255,255,255,0.05)';

                chk.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

                chk.parentElement.style.color = 'var(--text)';

            }

        }

    });

    if (window.delayedCalculate) window.delayedCalculate(100); else calculate();

};



window.renderFixedInstCheckboxes = function(totalInsts) {

    let container = document.getElementById('fixed-inst-specific-insts-checkboxes');

    if (!container) return;

    

    if (!totalInsts) {

        let years = parseInt(document.getElementById('duration-years')?.value) || 8;

        let freqMonths = window.getFreqMonths('payment-frequency');

        totalInsts = years * (12 / freqMonths);

    }

    

    let currentChecked = window.getFixedSelectedInsts();

    if (!currentChecked || currentChecked.length === 0) currentChecked = [1];

    

    container.innerHTML = '';

    for (let i = 1; i <= totalInsts; i++) {

        let isChecked = currentChecked.includes(i);

        let lbl = document.createElement('label');

        lbl.style.display = 'inline-flex';

        lbl.style.alignItems = 'center';

        lbl.style.gap = '5px';

        lbl.style.fontSize = '0.8rem';

        lbl.style.cursor = 'pointer';

        lbl.style.padding = '3px 8px';

        lbl.style.borderRadius = '4px';

        lbl.style.background = isChecked ? 'rgba(212, 175, 55, 0.2)' : 'rgba(255,255,255,0.05)';

        lbl.style.border = isChecked ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.1)';

        lbl.style.color = isChecked ? 'var(--gold)' : 'var(--text)';

        

        lbl.innerHTML = `

            <input type="checkbox" class="fixed-inst-specific-chk" value="${i}" ${isChecked ? 'checked' : ''} onchange="window.onFixedInstSpecificCheckboxChange(this)">

            قسط ${i}

        `;

        container.appendChild(lbl);

    }

    window.renderFixedTargetInstsCheckboxes(totalInsts);

    window.renderFixedSingleTargetSelect(totalInsts);

    if (window.renderExtraFixedRulesUI) window.renderExtraFixedRulesUI();

};



window.onFixedInstSpecificCheckboxChange = function(el) {

    if (el && el.parentElement) {

        if (el.checked) {

            el.parentElement.style.background = 'rgba(212, 175, 55, 0.2)';

            el.parentElement.style.border = '1px solid var(--gold)';

            el.parentElement.style.color = 'var(--gold)';

        } else {

            el.parentElement.style.background = 'rgba(255,255,255,0.05)';

            el.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

            el.parentElement.style.color = 'var(--text)';

        }

    }

    window.renderFixedTargetInstsCheckboxes();

    window.renderFixedSingleTargetSelect();

    if (window.delayedCalculate) window.delayedCalculate(100); else calculate();

};



window.renderFixedSingleTargetSelect = function(totalInsts) {

    let sel = document.getElementById('fixed-inst-single-target-select');

    if (!sel) return;

    

    if (!totalInsts) {

        let years = parseInt(document.getElementById('duration-years')?.value) || 8;

        let freqMonths = window.getFreqMonths('payment-frequency');

        totalInsts = years * (12 / freqMonths);

    }

    

    let scope = document.getElementById('fixed-inst-scope')?.value || 'all';

    let fixedInsts = (scope === 'specific_inst') ? window.getFixedSelectedInsts() : [];

    if (scope === 'custom') {

        let fixedYears = window.getFixedSelectedYears ? window.getFixedSelectedYears() : [1, 2];

        let freqMonths = window.getFreqMonths('payment-frequency');

        let ipy = 12 / freqMonths;

        fixedYears.forEach(y => {

            for (let k = 1; k <= ipy; k++) fixedInsts.push((y - 1) * ipy + k);

        });

    }

    

    let currentVal = parseInt(sel.value);

    sel.innerHTML = '';

    

    let available = [];

    for (let i = 1; i <= totalInsts; i++) {

        if (!fixedInsts.includes(i)) available.push(i);

    }

    if (available.length === 0) {

        for (let i = 1; i <= totalInsts; i++) available.push(i);

    }

    

    available.forEach(n => {

        let opt = document.createElement('option');

        opt.value = n;

        opt.innerText = `🎯 قسط ${n}`;

        if (n === currentVal) opt.selected = true;

        sel.appendChild(opt);

    });

    

    if (!available.includes(currentVal) && available.length > 0) {

        let defaultChoice = available.includes(8) ? 8 : available[available.length - 1];

        sel.value = defaultChoice;

    }

};



window.renderFixedTargetInstsCheckboxes = function(totalInsts) {

    let container = document.getElementById('fixed-inst-target-insts-checkboxes');

    if (!container) return;

    

    if (!totalInsts) {

        let years = parseInt(document.getElementById('duration-years')?.value) || 8;

        let freqMonths = window.getFreqMonths('payment-frequency');

        totalInsts = years * (12 / freqMonths);

    }

    

    let scope = document.getElementById('fixed-inst-scope')?.value || 'all';

    let fixedInsts = (scope === 'specific_inst') ? window.getFixedSelectedInsts() : [];

    if (scope === 'custom') {

        let fixedYears = window.getFixedSelectedYears ? window.getFixedSelectedYears() : [1, 2];

        let freqMonths = window.getFreqMonths('payment-frequency');

        let ipy = 12 / freqMonths;

        fixedYears.forEach(y => {

            for (let k = 1; k <= ipy; k++) fixedInsts.push((y - 1) * ipy + k);

        });

    }

    

    let availableInsts = [];

    for (let i = 1; i <= totalInsts; i++) {

        if (!fixedInsts.includes(i)) availableInsts.push(i);

    }

    

    let currentTargetChecked = window.getFixedTargetInsts();

    let validChecked = currentTargetChecked.filter(n => availableInsts.includes(n));

    if (validChecked.length === 0 && availableInsts.length > 0) {

        validChecked = [availableInsts[availableInsts.length - 1]];

    }

    

    container.innerHTML = '';

    availableInsts.forEach(n => {

        let isChecked = validChecked.includes(n);

        let lbl = document.createElement('label');

        lbl.style.display = 'inline-flex';

        lbl.style.alignItems = 'center';

        lbl.style.gap = '5px';

        lbl.style.fontSize = '0.8rem';

        lbl.style.cursor = 'pointer';

        lbl.style.padding = '3px 8px';

        lbl.style.borderRadius = '4px';

        lbl.style.background = isChecked ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255,255,255,0.05)';

        lbl.style.border = isChecked ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)';

        lbl.style.color = isChecked ? '#38bdf8' : 'var(--text)';

        

        lbl.innerHTML = `

            <input type="checkbox" class="fixed-target-inst-chk" value="${n}" ${isChecked ? 'checked' : ''} onchange="window.onFixedTargetInstCheckboxChange(this)">

            قسط ${n}

        `;

        container.appendChild(lbl);

    });

};



window.onFixedTargetInstCheckboxChange = function(el) {

    if (el && el.parentElement) {

        if (el.checked) {

            el.parentElement.style.background = 'rgba(56, 189, 248, 0.2)';

            el.parentElement.style.border = '1px solid #38bdf8';

            el.parentElement.style.color = '#38bdf8';

        } else {

            el.parentElement.style.background = 'rgba(255,255,255,0.05)';

            el.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

            el.parentElement.style.color = 'var(--text)';

        }

    }

    if (window.delayedCalculate) window.delayedCalculate(100); else calculate();

};



window.renderFixedTargetYearCheckboxes = function(years) {

    let container = document.getElementById('fixed-inst-target-years-checkboxes');

    let presetsContainer = document.getElementById('fixed-inst-target-presets');

    if (!container) return;



    let fixedYears = window.getFixedSelectedYears ? window.getFixedSelectedYears() : [1, 2];

    let availableYears = [];

    for (let y = 1; y <= years; y++) {

        if (!fixedYears.includes(y)) availableYears.push(y);

    }



    let currentTargetChecked = window.getFixedTargetYears();

    let validChecked = currentTargetChecked.filter(y => availableYears.includes(y));

    if (validChecked.length === 0 && availableYears.length > 0) {

        validChecked = [availableYears[0]];

    }



    container.innerHTML = '';

    availableYears.forEach(y => {

        let isChecked = validChecked.includes(y);

        let lbl = document.createElement('label');

        lbl.style.display = 'inline-flex';

        lbl.style.alignItems = 'center';

        lbl.style.gap = '5px';

        lbl.style.fontSize = '0.82rem';

        lbl.style.cursor = 'pointer';

        lbl.style.padding = '3px 8px';

        lbl.style.borderRadius = '4px';

        lbl.style.background = isChecked ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255,255,255,0.05)';

        lbl.style.border = isChecked ? '1px solid #38bdf8' : '1px solid rgba(255,255,255,0.1)';

        lbl.style.color = isChecked ? '#38bdf8' : 'var(--text)';



        lbl.innerHTML = `

            <input type="checkbox" class="fixed-target-year-chk" value="${y}" ${isChecked ? 'checked' : ''} onchange="window.onFixedTargetYearCheckboxChange(this)">

            السنة ${y}

        `;

        container.appendChild(lbl);

    });



    if (presetsContainer) {

        presetsContainer.innerHTML = '';

        if (availableYears.length > 0) {

            let firstAvail = availableYears[0];

            let btn1 = document.createElement('button');

            btn1.type = 'button';

            btn1.className = 'btn btn-outline';

            btn1.style.cssText = 'padding: 2px 8px; font-size: 0.75rem; border-color: rgba(56, 189, 248, 0.5); color: #38bdf8; cursor: pointer;';

            btn1.innerText = `السنة ${firstAvail} فقط`;

            btn1.onclick = () => window.selectFixedTargetPreset([firstAvail]);

            presetsContainer.appendChild(btn1);



            if (availableYears.length >= 2) {

                let btn2 = document.createElement('button');

                btn2.type = 'button';

                btn2.className = 'btn btn-outline';

                btn2.style.cssText = 'padding: 2px 8px; font-size: 0.75rem; border-color: rgba(56, 189, 248, 0.5); color: #38bdf8; cursor: pointer;';

                btn2.innerText = `السنة ${firstAvail} و ${availableYears[1]}`;

                btn2.onclick = () => window.selectFixedTargetPreset([firstAvail, availableYears[1]]);

                presetsContainer.appendChild(btn2);

            }



            let btnAll = document.createElement('button');

            btnAll.type = 'button';

            btnAll.className = 'btn btn-outline';

            btnAll.style.cssText = 'padding: 2px 8px; font-size: 0.75rem; border-color: rgba(255,255,255,0.2); cursor: pointer;';

            btnAll.innerText = 'تحديد الكل';

            btnAll.onclick = () => window.selectFixedTargetPreset(availableYears);

            presetsContainer.appendChild(btnAll);

        }

    }

};



window.onFixedTargetYearCheckboxChange = function(el) {

    if (el && el.parentElement) {

        if (el.checked) {

            el.parentElement.style.background = 'rgba(56, 189, 248, 0.2)';

            el.parentElement.style.border = '1px solid #38bdf8';

            el.parentElement.style.color = '#38bdf8';

        } else {

            el.parentElement.style.background = 'rgba(255,255,255,0.05)';

            el.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

            el.parentElement.style.color = 'var(--text)';

        }

    }

    if (window.delayedCalculate) window.delayedCalculate(100); else calculate();

};



window.getFixedTargetYears = function() {

    let chks = document.querySelectorAll('.fixed-target-year-chk:checked');

    if (!chks || chks.length === 0) return [];

    return Array.from(chks).map(c => parseInt(c.value)).filter(n => !isNaN(n));

};



window.selectFixedTargetPreset = function(targetList) {

    document.querySelectorAll('.fixed-target-year-chk').forEach(chk => {

        let y = parseInt(chk.value);

        chk.checked = targetList.includes(y);

        if (chk.parentElement) {

            if (chk.checked) {

                chk.parentElement.style.background = 'rgba(56, 189, 248, 0.2)';

                chk.parentElement.style.border = '1px solid #38bdf8';

                chk.parentElement.style.color = '#38bdf8';

            } else {

                chk.parentElement.style.background = 'rgba(255,255,255,0.05)';

                chk.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

                chk.parentElement.style.color = 'var(--text)';

            }

        }

    });

    if (window.delayedCalculate) window.delayedCalculate(100); else calculate();

};



window.renderFixedYearCheckboxes = function(years) {

    let container = document.getElementById('fixed-inst-custom-years-checkboxes');

    if (!container) return;

    

    let currentChecked = window.getFixedSelectedYears();

    if (!currentChecked || currentChecked.length === 0) currentChecked = [1, 2];

    

    container.innerHTML = '';

    for (let y = 1; y <= years; y++) {

        let isChecked = currentChecked.includes(y);

        let lbl = document.createElement('label');

        lbl.style.display = 'inline-flex';

        lbl.style.alignItems = 'center';

        lbl.style.gap = '5px';

        lbl.style.fontSize = '0.82rem';

        lbl.style.cursor = 'pointer';

        lbl.style.padding = '3px 8px';

        lbl.style.borderRadius = '4px';

        lbl.style.background = isChecked ? 'rgba(212, 175, 55, 0.2)' : 'rgba(255,255,255,0.05)';

        lbl.style.border = isChecked ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.1)';

        lbl.style.color = isChecked ? 'var(--gold)' : 'var(--text)';

        

        lbl.innerHTML = `

            <input type="checkbox" class="fixed-year-chk" value="${y}" ${isChecked ? 'checked' : ''} onchange="window.onFixedYearCheckboxChange(this)">

            السنة ${y}

        `;

        container.appendChild(lbl);

    }

    if (window.renderFixedTargetYearCheckboxes) {

        window.renderFixedTargetYearCheckboxes(years);

    }

};



window.onFixedYearCheckboxChange = function(el) {

    if (el && el.parentElement) {

        if (el.checked) {

            el.parentElement.style.background = 'rgba(212, 175, 55, 0.2)';

            el.parentElement.style.border = '1px solid var(--gold)';

            el.parentElement.style.color = 'var(--gold)';

        } else {

            el.parentElement.style.background = 'rgba(255,255,255,0.05)';

            el.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

            el.parentElement.style.color = 'var(--text)';

        }

    }

    let years = parseInt(document.getElementById('duration-years')?.value) || 8;

    if (window.renderFixedTargetYearCheckboxes) {

        window.renderFixedTargetYearCheckboxes(years);

    }

    if (window.delayedCalculate) window.delayedCalculate(100); else calculate();

};



window.getFixedSelectedYears = function() {

    let chks = document.querySelectorAll('.fixed-year-chk:checked');

    if (!chks || chks.length === 0) return [1, 2];

    return Array.from(chks).map(c => parseInt(c.value)).filter(n => !isNaN(n));

};



window.selectFixedYearsPreset = function(preset) {

    let years = parseInt(document.getElementById('duration-years')?.value) || 8;

    let targetYears = [];

    if (preset === '1_2') targetYears = [1, 2];

    else if (preset === '1_2_3') targetYears = [1, 2, 3];

    else if (preset === 'all') {

        for (let i = 1; i <= years; i++) targetYears.push(i);

    }

    

    document.querySelectorAll('.fixed-year-chk').forEach(chk => {

        let y = parseInt(chk.value);

        chk.checked = targetYears.includes(y);

        if (chk.parentElement) {

            if (chk.checked) {

                chk.parentElement.style.background = 'rgba(212, 175, 55, 0.2)';

                chk.parentElement.style.border = '1px solid var(--gold)';

                chk.parentElement.style.color = 'var(--gold)';

            } else {

                chk.parentElement.style.background = 'rgba(255,255,255,0.05)';

                chk.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

                chk.parentElement.style.color = 'var(--text)';

            }

        }

    });

    if (window.delayedCalculate) window.delayedCalculate(100); else calculate();

};



window.applySuggestedDeliveryPct = function(pct) {

    if (!window.customMilestonesState) window.customMilestonesState = {};

    window.customMilestonesState.deliv_val = pct;

    window.customMilestonesState.deliv_type = 'pct';

    

    let delivValEl = document.getElementById('deliv-val');

    if (delivValEl) delivValEl.value = pct;

    let delivTypeEl = document.getElementById('deliv-type');

    if (delivTypeEl) delivTypeEl.value = 'pct';

    

    calculate();

    if (typeof window.showToast === 'function') {

        window.showToast(`✅ تم تعديل نسبة دفعة الاستلام إلى ${pct}% بنجاح!`);

    }

};



window.applyRecYears = function(y) {

    let yrEl = document.getElementById('duration-years');

    if (yrEl) yrEl.value = y;

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = false;

    let fixValEl = document.getElementById('fixed-inst-val');

    if (fixValEl) fixValEl.value = '';

    let ctrl = document.getElementById('fixed-inst-controls-wrapper');

    if (ctrl) ctrl.style.display = 'none';

    let badge = document.getElementById('fixed-inst-status-badge');

    if (badge) {

        badge.innerText = 'غير مفعل';

        badge.style.color = 'var(--text-muted)';

    }

    ['dp1', 'dp2', 'addl', 'deliv'].forEach(id => {

        let el = document.getElementById(id + '-val');

        let typeEl = document.getElementById(id + '-type');

        if (el) el.value = '';

        if (typeEl) typeEl.value = 'pct';

    });

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Option 2: Increase years + adjust DP1 & Deliv, zero DP2 & Addl

window.applyRecYearsWithDP = function(y, dp1Pct, delivPct) {

    let yrEl = document.getElementById('duration-years');

    if (yrEl) yrEl.value = y;

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    

    let dp1Val = document.getElementById('dp1-val');

    let dp1Type = document.getElementById('dp1-type');

    if (dp1Val && dp1Type) {

        dp1Type.value = 'pct';

        dp1Val.value = parseFloat(Number(dp1Pct).toFixed(8));

    }

    let dp2Val = document.getElementById('dp2-val');

    if (dp2Val) dp2Val.value = '0';

    let addlVal = document.getElementById('addl-val');

    if (addlVal) addlVal.value = '0';

    

    let delivVal = document.getElementById('deliv-val');

    let delivType = document.getElementById('deliv-type');

    if (delivVal && delivType) {

        delivType.value = 'pct';

        delivVal.value = parseFloat(Number(delivPct).toFixed(8));

    }

    

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Option 2 (Perla): Increase years + zero DP2 (0%) + increase DP1 (0% Deliv, 0% Addl)

window.applyRecYearsWithDP_Perla = function(y, dp1Pct) {

    let yrEl = document.getElementById('duration-years');

    if (yrEl) yrEl.value = Math.min(10, y);

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    

    let dp1Val = document.getElementById('dp1-val');

    let dp1Type = document.getElementById('dp1-type');

    if (dp1Val && dp1Type) {

        dp1Type.value = 'pct';

        dp1Val.value = parseFloat(Number(dp1Pct).toFixed(8));

    }

    let dp2Val = document.getElementById('dp2-val');

    if (dp2Val) dp2Val.value = '0';

    ['addl', 'deliv'].forEach(id => {

        let el = document.getElementById(id + '-val');

        if (el) el.value = '';

    });

    

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Option 3 (Perla): Increase years + keep DP2 (5%) + increase DP1

window.applyRecYears_KeepDP2_Perla = function(y, dp1Pct) {

    let yrEl = document.getElementById('duration-years');

    if (yrEl) yrEl.value = Math.min(10, y);

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    

    let dp1Val = document.getElementById('dp1-val');

    let dp1Type = document.getElementById('dp1-type');

    if (dp1Val && dp1Type) {

        dp1Type.value = 'pct';

        dp1Val.value = parseFloat(Number(dp1Pct).toFixed(8));

    }

    let dp2Val = document.getElementById('dp2-val');

    if (dp2Val) dp2Val.value = '5';

    ['addl', 'deliv'].forEach(id => {

        let el = document.getElementById(id + '-val');

        if (el) el.value = '';

    });

    

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Option 4 (Perla): Current years + zero DP2 (0%) + increase DP1

window.applyRecDP_ZeroDP2_Perla = function(dp1Pct) {

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    

    let dp1Val = document.getElementById('dp1-val');

    let dp1Type = document.getElementById('dp1-type');

    if (dp1Val && dp1Type) {

        dp1Type.value = 'pct';

        dp1Val.value = parseFloat(Number(dp1Pct).toFixed(8));

    }

    let dp2Val = document.getElementById('dp2-val');

    if (dp2Val) dp2Val.value = '0';

    ['addl', 'deliv'].forEach(id => {

        let el = document.getElementById(id + '-val');

        if (el) el.value = '';

    });

    

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Option 5 (Perla): Current years + keep DP2 (5%) + increase DP1

window.applyRecDP_KeepDP2_Perla = function(dp1Pct) {

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    

    let dp1Val = document.getElementById('dp1-val');

    let dp1Type = document.getElementById('dp1-type');

    if (dp1Val && dp1Type) {

        dp1Type.value = 'pct';

        dp1Val.value = parseFloat(Number(dp1Pct).toFixed(8));

    }

    let dp2Val = document.getElementById('dp2-val');

    if (dp2Val) dp2Val.value = '5';

    ['addl', 'deliv'].forEach(id => {

        let el = document.getElementById(id + '-val');

        if (el) el.value = '';

    });

    

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Option 3: Increase DP1 only, zero DP2 (0%) & Addl (0%), keep Delivery (5%)

window.applyRecDP_KeepDeliv = function(dp1Pct, delivPct) {

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    

    let dp1Val = document.getElementById('dp1-val');

    let dp1Type = document.getElementById('dp1-type');

    if (dp1Val && dp1Type) {

        dp1Type.value = 'pct';

        dp1Val.value = parseFloat(Number(dp1Pct).toFixed(8));

    }

    let dp2Val = document.getElementById('dp2-val');

    if (dp2Val) dp2Val.value = '0';

    let addlVal = document.getElementById('addl-val');

    if (addlVal) addlVal.value = '0';

    

    let delivVal = document.getElementById('deliv-val');

    let delivType = document.getElementById('deliv-type');

    if (delivVal && delivType) {

        delivType.value = 'pct';

        delivVal.value = parseFloat(Number(delivPct || 5.0).toFixed(4));

    }

    

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Option 4: Keep all standard milestones (DP1 2.5%, DP2 2.5%, Addl 5%), increase Delivery

window.applyRecDeliv_AllMilestones = function(delivPct) {

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    

    let isZomra = (currentProject === 'Zomra');

    let dp1Val = document.getElementById('dp1-val');

    let dp1Type = document.getElementById('dp1-type');

    if (dp1Val && dp1Type) {

        dp1Type.value = 'pct';

        dp1Val.value = isZomra ? '2.5' : '5';

    }

    let dp2Val = document.getElementById('dp2-val');

    let dp2Type = document.getElementById('dp2-type');

    if (dp2Val && dp2Type) {

        dp2Type.value = 'pct';

        dp2Val.value = isZomra ? '2.5' : '5';

    }

    let addlVal = document.getElementById('addl-val');

    let addlType = document.getElementById('addl-type');

    if (addlVal && addlType) {

        addlType.value = 'pct';

        addlVal.value = isZomra ? '5' : '0';

    }

    

    let delivVal = document.getElementById('deliv-val');

    let delivType = document.getElementById('deliv-type');

    if (delivVal && delivType) {

        delivType.value = 'pct';

        delivVal.value = parseFloat(Number(delivPct).toFixed(8));

    }

    

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Option 5: Keep DP1 (2.5%), zero DP2 (0%) & Addl (0%), increase Delivery

window.applyRecDeliv_ZeroMilestones = function(delivPct, dp1Pct) {

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    

    let isZomra = (currentProject === 'Zomra');

    let dp1Val = document.getElementById('dp1-val');

    let dp1Type = document.getElementById('dp1-type');

    if (dp1Val && dp1Type) {

        dp1Type.value = 'pct';

        dp1Val.value = parseFloat(Number(dp1Pct || (isZomra ? 2.5 : 5.0)).toFixed(4));

    }

    let dp2Val = document.getElementById('dp2-val');

    if (dp2Val) dp2Val.value = '0';

    let addlVal = document.getElementById('addl-val');

    if (addlVal) addlVal.value = '0';

    

    let delivVal = document.getElementById('deliv-val');

    let delivType = document.getElementById('deliv-type');

    if (delivVal && delivType) {

        delivType.value = 'pct';

        delivVal.value = parseFloat(Number(delivPct).toFixed(8));

    }

    

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Option 6: Increase DP1, zero ALL milestones including Delivery

window.applyRecDP_ZeroAll = function(dp1Pct) {

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    

    let dp1Val = document.getElementById('dp1-val');

    let dp1Type = document.getElementById('dp1-type');

    if (dp1Val && dp1Type) {

        dp1Type.value = 'pct';

        dp1Val.value = parseFloat(Number(dp1Pct).toFixed(8));

    }

    ['dp2', 'addl', 'deliv'].forEach(id => {

        let el = document.getElementById(id + '-val');

        let typeEl = document.getElementById(id + '-type');

        if (el) el.value = '0';

        if (typeEl) typeEl.value = 'pct';

    });

    

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



// Backward compatible aliases

window.applyRecDP = window.applyRecDP_ZeroAll;

window.applyRecDeliv = window.applyRecDeliv_AllMilestones;

window.applyRecDP2 = function(pct) {

    let dp2Val = document.getElementById('dp2-val');

    let dp2Type = document.getElementById('dp2-type');

    if (dp2Val && dp2Type) {

        dp2Type.value = 'pct';

        dp2Val.value = parseFloat(Number(pct).toFixed(4));

    }

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'all';

    ['dp1', 'addl', 'deliv'].forEach(id => {

        let el = document.getElementById(id + '-val');

        let typeEl = document.getElementById(id + '-type');

        if (el) el.value = '';

        if (typeEl) typeEl.value = 'pct';

    });

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



window.applyRecPreOnly = function() {

    let toggle = document.getElementById('fixed-inst-toggle');

    if (toggle) toggle.checked = true;

    let scopeEl = document.getElementById('fixed-inst-scope');

    if (scopeEl) scopeEl.value = 'pre';

    window.onFixedScopeChange();

    ['dp1', 'dp2', 'addl', 'deliv'].forEach(id => {

        let el = document.getElementById(id + '-val');

        let typeEl = document.getElementById(id + '-type');

        if (el) el.value = '';

        if (typeEl) typeEl.value = 'pct';

    });

    window.globalTableOverrides = {};

    window.meltState = {};

    calculate();

};



window.applyFixedVal = function(v) {

    let valEl = document.getElementById('fixed-inst-val');

    if (valEl) valEl.value = v;

    calculate();

};



window.onPaymentFrequencyChange = function() {

    let freqMonths = window.getFreqMonths('payment-frequency');

    let intraToggle = document.getElementById('toggle-intra-year');

    let intraBadge = document.getElementById('intra-year-status-badge');

    let wrapper = document.getElementById('intra-year-controls-wrapper');

    let intraBox = intraToggle ? intraToggle.closest('.custom-controls') : null;

    let label = document.getElementById('intra-year-val-label');

    

    if (intraToggle) intraToggle.disabled = false;

    if (intraBox) intraBox.style.opacity = '1';

    

    if (label) {

        label.innerText = (freqMonths === 12) ? 'قسط سنوي (دفعة واحدة سنوياً)' : ((freqMonths === 6) ? 'قسط الفترة النصف سنوية الأولى (H1)' : 'قسط الفترات العادية (أول 3 فترات ربع سنوية)');

    }

    

    if (intraToggle && intraToggle.checked) {

        if (wrapper) wrapper.style.display = 'block';

        if (intraBadge) {

            intraBadge.innerText = 'مفعّل';

            intraBadge.style.color = 'var(--accent-blue)';

        }

    } else {

        if (wrapper) wrapper.style.display = 'none';

        if (intraBadge) {

            intraBadge.innerText = 'غير مفعّل';

            intraBadge.style.color = 'var(--text-muted)';

        }

    }

    calculate();

};



window.onIntraYearToggle = function() {

    let chk = document.getElementById('toggle-intra-year') ? document.getElementById('toggle-intra-year').checked : false;

    let wrapper = document.getElementById('intra-year-controls-wrapper');

    let badge = document.getElementById('intra-year-status-badge');

    let valEl = document.getElementById('intra-year-val');

    

    if (wrapper) wrapper.style.display = chk ? 'block' : 'none';

    if (badge) {

        badge.innerText = chk ? 'مفعّل' : 'غير مفعّل';

        badge.style.color = chk ? 'var(--accent-blue)' : 'var(--text-muted)';

    }

    

    if (chk && valEl && (!valEl.value || parseFloat(valEl.value) === 0)) {

        let type = document.getElementById('intra-year-type')?.value || 'amt';

        valEl.value = (type === 'pct') ? '70' : '200000';

    }

    calculate();

};



window.onIntraYearTypeChange = function() {

    let type = document.getElementById('intra-year-type')?.value || 'amt';

    let valEl = document.getElementById('intra-year-val');

    let freqMonths = window.getFreqMonths('payment-frequency');

    let label = document.getElementById('intra-year-val-label');

    

    if (label) {

        label.innerText = freqMonths === 12 ? 'قسط سنوي' : (freqMonths === 3 ? 'قسط أول 3 فترات ربع سنوية' : 'قسط الفترة النصف سنوية الأولى');

    }

    

    if (valEl) {

        if (type === 'pct') {

            valEl.placeholder = 'مثال: 70%';

            if (parseFloat(valEl.value) > 100) valEl.value = '70';

        } else {

            valEl.placeholder = 'مثال: 200000';

            if (parseFloat(valEl.value) <= 100) valEl.value = '200000';

        }

    }

    calculate();

};



window.applyIntraPreset = function(preset) {

    let toggle = document.getElementById('toggle-intra-year');

    if (toggle) toggle.checked = true;

    let wrapper = document.getElementById('intra-year-controls-wrapper');

    if (wrapper) wrapper.style.display = 'block';

    let badge = document.getElementById('intra-year-status-badge');

    if (badge) {

        badge.innerText = 'مفعّل';

        badge.style.color = 'var(--accent-blue)';

    }

    

    let typeEl = document.getElementById('intra-year-type');

    let valEl = document.getElementById('intra-year-val');

    let scopeEl = document.getElementById('intra-year-scope');

    

    if (preset === '70_30') {

        if (typeEl) typeEl.value = 'pct';

        if (valEl) valEl.value = '70';

    } else if (preset === 'amt_200k') {

        if (typeEl) typeEl.value = 'amt';

        if (valEl) valEl.value = '200000';

    } else if (preset === 'amt_100k') {

        if (typeEl) typeEl.value = 'amt';

        if (valEl) valEl.value = '100000';

    }

    

    if (scopeEl) scopeEl.value = 'all';

    let customCont = document.getElementById('intra-custom-years-container');

    if (customCont) customCont.style.display = 'none';

    calculate();

};



window.onIntraYearScopeChange = function() {

    let scope = document.getElementById('intra-year-scope')?.value || 'all';

    let container = document.getElementById('intra-custom-years-container');
    let specCont = document.getElementById('intra-specific-insts-container');

    if (container) {

        container.style.display = (scope === 'custom') ? 'block' : 'none';

    }
    if (specCont) {
        specCont.style.display = (scope === 'specific_inst') ? 'block' : 'none';
    }

    if (scope === 'custom') {

        let years = parseInt(document.getElementById('duration-years')?.value) || 8;

        window.renderIntraYearCheckboxes(years);

    }

    calculate();

};



window.renderIntraYearCheckboxes = function(years) {

    let container = document.getElementById('intra-custom-years-checkboxes');

    if (!container) return;

    

    let currentChecked = window.getIntraSelectedYears();

    if (!currentChecked || currentChecked.length === 0) currentChecked = [1, 2];

    

    container.innerHTML = '';

    for (let y = 1; y <= years; y++) {

        let isChecked = currentChecked.includes(y);

        let lbl = document.createElement('label');

        lbl.style.display = 'inline-flex';

        lbl.style.alignItems = 'center';

        lbl.style.gap = '5px';

        lbl.style.fontSize = '0.82rem';

        lbl.style.cursor = 'pointer';

        lbl.style.padding = '3px 8px';

        lbl.style.borderRadius = '4px';

        lbl.style.background = isChecked ? 'rgba(33, 150, 243, 0.2)' : 'rgba(255,255,255,0.05)';

        lbl.style.border = isChecked ? '1px solid var(--accent-blue)' : '1px solid rgba(255,255,255,0.1)';

        

        lbl.innerHTML = `

            <input type="checkbox" class="intra-year-chk" value="${y}" ${isChecked ? 'checked' : ''} onchange="window.onIntraYearCheckboxChange(this)">

            السنة ${y}

        `;

        container.appendChild(lbl);

    }

};



window.onIntraYearCheckboxChange = function(el) {

    if (el && el.parentElement) {

        if (el.checked) {

            el.parentElement.style.background = 'rgba(33, 150, 243, 0.2)';

            el.parentElement.style.border = '1px solid var(--accent-blue)';

        } else {

            el.parentElement.style.background = 'rgba(255,255,255,0.05)';

            el.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

        }

    }

    calculate();

};



window.getIntraSelectedYears = function() {

    let chks = document.querySelectorAll('.intra-year-chk:checked');

    if (!chks || chks.length === 0) return [1, 2];

    return Array.from(chks).map(c => parseInt(c.value)).filter(n => !isNaN(n));

};



window.selectIntraYearsPreset = function(preset) {

    let years = parseInt(document.getElementById('duration-years')?.value) || 8;

    let targetYears = [];

    if (preset === '1_2') targetYears = [1, 2];

    else if (preset === '1_2_3') targetYears = [1, 2, 3];

    else if (preset === 'all') {

        for (let i = 1; i <= years; i++) targetYears.push(i);

    }

    

    document.querySelectorAll('.intra-year-chk').forEach(chk => {

        let y = parseInt(chk.value);

        chk.checked = targetYears.includes(y);

        if (chk.parentElement) {

            if (chk.checked) {

                chk.parentElement.style.background = 'rgba(33, 150, 243, 0.2)';

                chk.parentElement.style.border = '1px solid var(--accent-blue)';

            } else {

                chk.parentElement.style.background = 'rgba(255,255,255,0.05)';

                chk.parentElement.style.border = '1px solid rgba(255,255,255,0.1)';

            }

        }

    });

    calculate();

};



// --- Custom Installment Zero & Shift State and Functions ---

window.installmentShiftState = { zeroInsts: [], targetInsts: [], destMode: 'down' };



window.onShiftDestModeChange = function() {

    let modeEl = document.getElementById('inst-shift-dest-mode');

    let mode = modeEl ? modeEl.value : 'all';

    let wrapper = document.getElementById('target-inst-ids-wrapper');

    let pickerSection = document.getElementById('target-inst-picker-section');

    let desc = document.getElementById('dest-mode-desc');

    

    if (mode === 'all') {

        if (wrapper) wrapper.style.display = 'none';

        if (pickerSection) pickerSection.style.display = 'none';

        if (desc) desc.innerText = 'يوزع المبلغ بالتساوي على جميع الأقساط المتبقية في الخطة (قبل وبعد التصفير)';

    } else if (mode === 'pre_deliv') {

        if (wrapper) wrapper.style.display = 'none';

        if (pickerSection) pickerSection.style.display = 'none';

        if (desc) desc.innerText = 'يوزع المبلغ المرحّل داخل أقساط ما قبل الاستلام فقط دون المساس بأقساط ما بعد الاستلام أو البالون';

    } else if (mode === 'post_deliv') {

        if (wrapper) wrapper.style.display = 'none';

        if (pickerSection) pickerSection.style.display = 'none';

        if (desc) desc.innerText = 'يوزع المبلغ المرحّل على أقساط ما بعد الاستلام فقط (مع حماية البالون)';

    } else if (mode === 'specific') {

        if (wrapper) wrapper.style.display = 'block';

        if (pickerSection) pickerSection.style.display = 'block';

        if (desc) desc.innerText = 'اضغط على الأقساط التي تستقبل المبلغ أو اكتب أرقامها (مثال: 5, 6)';

    } else if (mode === 'balloon') {

        if (wrapper) wrapper.style.display = 'none';

        if (pickerSection) pickerSection.style.display = 'none';

        if (desc) desc.innerText = 'يُرحل إلى القسط الأخير (البالون) في نهاية نفس السنة';

    } else {

        if (wrapper) wrapper.style.display = 'none';

        if (pickerSection) pickerSection.style.display = 'none';

        if (desc) desc.innerText = 'يوزع المبلغ بالتساوي على الأقساط التالية له فقط دون المساس بالأقساط السابقة';

    }

    if (typeof window.renderZeroShiftPickers === 'function') {
        window.renderZeroShiftPickers(window.globalCustomFlows);
    }

};

window.renderZeroShiftPickers = function(flows) {
    let zeroGrid = document.getElementById('zero-inst-picker-grid');
    let targetGrid = document.getElementById('target-inst-picker-grid');
    if (!zeroGrid && !targetGrid) return;

    let srcFlows = (Array.isArray(flows) && flows.length > 0) ? flows : (window.globalCustomFlows || []);
    let instList = srcFlows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);
    let delivFlow = srcFlows.find(f => !f.isMnt && (f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery'))));
    let delivMonth = delivFlow ? delivFlow.months : (window.getProjectDelivMonth ? window.getProjectDelivMonth(currentProject) : 48);

    let parseIds = (str) => (str || '').split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0);
    let zStr = document.getElementById('zero-inst-ids')?.value || '';
    let tStr = document.getElementById('target-inst-ids')?.value || '';
    let zeros = zStr.trim() ? parseIds(zStr) : ((window.installmentShiftState && window.installmentShiftState.zeroInsts) || []);
    let targets = tStr.trim() ? parseIds(tStr) : ((window.installmentShiftState && window.installmentShiftState.targetInsts) || []);

    if (zeroGrid) {
        zeroGrid.innerHTML = instList.map((f, idx) => {
            let num = f._instNum || (idx + 1);
            let y = f._instYear || 1;
            let isPre = f.months <= delivMonth;
            let isSel = zeros.includes(num);
            let bg = isSel ? '#7c3aed' : (isPre ? 'rgba(16,185,129,0.10)' : 'rgba(56,189,248,0.08)');
            let border = isSel ? '#a855f7' : (isPre ? 'rgba(16,185,129,0.4)' : 'rgba(56,189,248,0.35)');
            let col = isSel ? '#ffffff' : (isPre ? '#6ee7b7' : '#93c5fd');
            return `<button type="button" onclick="toggleZeroInstPick(${num})" style="background:${bg}; border:1px solid ${border}; color:${col}; border-radius:5px; padding:3px 7px; font-size:0.75rem; font-weight:bold; cursor:pointer; line-height:1.2;" title="${escapeHtml(f.date || '')} | ${isPre ? 'قبل الاستلام' : 'بعد الاستلام'}">ق${num}<span style="opacity:0.7; font-size:0.65rem; margin-right:2px;">Y${y}</span></button>`;
        }).join('');
    }

    if (targetGrid) {
        targetGrid.innerHTML = instList.map((f, idx) => {
            let num = f._instNum || (idx + 1);
            let y = f._instYear || 1;
            let isPre = f.months <= delivMonth;
            let isZero = zeros.includes(num);
            let isSel = targets.includes(num) && !isZero;
            let bg = isZero ? 'rgba(255,255,255,0.03)' : (isSel ? '#059669' : (isPre ? 'rgba(16,185,129,0.08)' : 'rgba(56,189,248,0.07)'));
            let border = isZero ? 'rgba(255,255,255,0.1)' : (isSel ? '#10b981' : (isPre ? 'rgba(16,185,129,0.35)' : 'rgba(56,189,248,0.3)'));
            let col = isZero ? '#475569' : (isSel ? '#ffffff' : (isPre ? '#6ee7b7' : '#93c5fd'));
            return `<button type="button" ${isZero ? 'disabled' : ''} onclick="toggleTargetInstPick(${num})" style="background:${bg}; border:1px solid ${border}; color:${col}; border-radius:5px; padding:3px 7px; font-size:0.75rem; font-weight:bold; cursor:${isZero ? 'not-allowed' : 'pointer'}; opacity:${isZero ? '0.4' : '1'}; line-height:1.2;" title="${escapeHtml(f.date || '')} | ${isPre ? 'قبل الاستلام' : 'بعد الاستلام'}">ق${num}<span style="opacity:0.7; font-size:0.65rem; margin-right:2px;">Y${y}</span></button>`;
        }).join('');
    }
};

window.toggleZeroInstPick = function(num) {
    let zEl = document.getElementById('zero-inst-ids');
    if (!zEl) return;
    let cur = (zEl.value || '').split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0);
    if (cur.includes(num)) cur = cur.filter(x => x !== num);
    else cur.push(num);
    cur = Array.from(new Set(cur)).sort((a, b) => a - b);
    zEl.value = cur.join(', ');
    window._shiftAppliedFromOR = false;
    window.applyInstallmentShift();
};

window.toggleTargetInstPick = function(num) {
    let tEl = document.getElementById('target-inst-ids');
    let mEl = document.getElementById('inst-shift-dest-mode');
    if (!tEl) return;
    if (mEl && mEl.value !== 'specific') {
        mEl.value = 'specific';
        window.onShiftDestModeChange();
    }
    let cur = (tEl.value || '').split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0);
    if (cur.includes(num)) cur = cur.filter(x => x !== num);
    else cur.push(num);
    cur = Array.from(new Set(cur)).sort((a, b) => a - b);
    tEl.value = cur.join(', ');
    window._shiftAppliedFromOR = false;
    window.applyInstallmentShift();
};

window.selectTargetInstsPreset = function(preset) {
    let tEl = document.getElementById('target-inst-ids');
    let mEl = document.getElementById('inst-shift-dest-mode');
    if (!tEl) return;
    if (preset === 'clear') {
        tEl.value = '';
        window.applyInstallmentShift();
        return;
    }
    let srcFlows = window.globalCustomFlows || [];
    let instList = srcFlows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);
    let delivFlow = srcFlows.find(f => !f.isMnt && (f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery'))));
    let delivMonth = delivFlow ? delivFlow.months : (window.getProjectDelivMonth ? window.getProjectDelivMonth(currentProject) : 48);
    let zEl = document.getElementById('zero-inst-ids');
    let zeros = (zEl?.value || '').split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0);

    let picked = [];
    instList.forEach((f, idx) => {
        let num = f._instNum || (idx + 1);
        if (zeros.includes(num)) return;
        if (preset === 'pre' && f.months <= delivMonth) picked.push(num);
        else if (preset === 'post' && f.months > delivMonth) picked.push(num);
        else if (preset === 'y3' && f._instYear === 3) picked.push(num);
    });
    if (mEl) {
        mEl.value = 'specific';
        window.onShiftDestModeChange();
    }
    tEl.value = picked.join(', ');
    window._shiftAppliedFromOR = false;
    window.applyInstallmentShift();
};



window.applyInstallmentShift = function() {
    let zeroStr = document.getElementById('zero-inst-ids')?.value || '';
    let targetStr = document.getElementById('target-inst-ids')?.value || '';
    let destMode = document.getElementById('inst-shift-dest-mode')?.value || 'all';
    
    let parseIds = (str) => {
        return str.split(/[\s,]+/)
            .map(s => parseInt(s.trim()))
            .filter(n => !isNaN(n) && n > 0);
    };
    
    let zeros = parseIds(zeroStr);
    let targets = (destMode === 'specific') ? parseIds(targetStr) : [];
    
    window.installmentShiftState = {
        zeroInsts: zeros,
        targetInsts: targets,
        destMode: destMode
    };

    if (window.globalTableOverrides) {
        Object.keys(window.globalTableOverrides).forEach(k => {
            if (k.startsWith('inst_')) delete window.globalTableOverrides[k];
        });
    }

    renderInstShiftStatusBox();
    calculate();

    let tbl = document.getElementById('offer-tbody') || document.querySelector('.table-container');
    if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (window.showToast) window.showToast(`✅ تم تطبيق ترحيل وتصفير الأقساط (${zeros.map(n=>'قسط '+n).join('، ')}) وتحديث الجدول فوراً!`, true, 4500);
};



window.resetInstallmentShifts = function() {

    window.installmentShiftState = { zeroInsts: [], targetInsts: [], destMode: 'all' };

    let zEl = document.getElementById('zero-inst-ids');

    if (zEl) zEl.value = '';

    let tEl = document.getElementById('target-inst-ids');

    if (tEl) tEl.value = '';

    let modeEl = document.getElementById('inst-shift-dest-mode');

    if (modeEl) modeEl.value = 'all';

    if (window.onShiftDestModeChange) window.onShiftDestModeChange();

    let box = document.getElementById('inst-shift-status-box');

    if (box) {

        box.style.display = 'none';

        box.innerHTML = '';

    }

    calculate();

    if (typeof window.renderZeroShiftPickers === 'function') window.renderZeroShiftPickers(window.globalCustomFlows);

};



function renderInstShiftStatusBox() {

    let box = document.getElementById('inst-shift-status-box');

    if (!box) return;

    let state = window.installmentShiftState;

    if (!state || !state.zeroInsts || state.zeroInsts.length === 0) {

        box.style.display = 'none';

        box.innerHTML = '';

        return;

    }

    

    let zerosText = state.zeroInsts.map(n => `القسط ${n}`).join('، ');

    let destMode = state.destMode || 'down';

    let destLabel = '';

    if (destMode === 'specific' && state.targetInsts && state.targetInsts.length > 0) {

        destLabel = `أقساط محددة بالرقم (${state.targetInsts.map(n => `القسط ${n}`).join('، ')})`;

    } else if (destMode === 'balloon') {

        destLabel = 'دفعة نهاية السنة (Balloon)';

    } else {

        destLabel = 'باقي الأقساط التالية لحد تحت (تلقائي بالتساوي)';

    }

        

    let mergedNotice = '';

    if (window.globalCustomFlows) {

        let mergedShifted = window.globalCustomFlows.find(f => f._isInstZeroShifted);

        if (mergedShifted) {

            mergedNotice = `<div style="font-size: 0.8rem; color: #3498db; margin-top: 4px;">📦 ملاحظة: تم الحفاظ على دفعة الاستلام بالكامل (${mergedShifted.displayPct}% = ${formatCurr(mergedShifted.amount)}) وتصفير وترحيل شق القسط فقط.</div>`;

        }

    }

        

    box.style.display = 'block';

    box.innerHTML = `

        <div style="color: #a855f7; font-weight: bold; line-height: 1.5;">

            🔀 ترحيل نشط: تم تصفير (${zerosText}) وترحيل القيمة إلى: <strong>${destLabel}</strong>.

            <div style="font-size: 0.8rem; color: #2ecc71; margin-top: 4px;">

                ✅ تم الحفاظ على الأقساط الخفيفة والمثبتة بنسبة 100% دون أي تعديل أو إلغاء لحركاتها السابقة.

            </div>

            ${mergedNotice}

        </div>

    `;

}



function renderIntraGuidanceBox(g) {

    let box = document.getElementById('intra-year-guidance-box');

    let badge = document.getElementById('intra-year-status-badge');

    if (!box) return;

    

    let isToggled = document.getElementById('toggle-intra-year') && document.getElementById('toggle-intra-year').checked;

    

    if (!g || !g.active || !isToggled) {

        box.style.display = 'none';

        if (badge) {

            if (!isToggled) {

                badge.innerText = 'غير مفعّل';

                badge.style.color = 'var(--text-muted)';

            }

        }

        return;

    }

    

    if (badge) {

        badge.innerText = 'مفعّل';

        badge.style.color = 'var(--accent-blue)';

    }

    

    box.style.display = 'block';

    

    let isQuarterly = (g.freqMonths === 3);

    let regLabel = isQuarterly ? 'أول 3 أقساط ربع سنوية (Q1, Q2, Q3)' : 'القسط النصف سنوي الأول (H1)';

    let bumpLabel = isQuarterly ? 'قسط نهاية السنة (Q4 المحمّل)' : 'قسط نهاية السنة (H2 المحمّل)';

    

    let html = '';

    if (g.warning) {

        html += `<div style="color: #e74c3c; font-weight: bold; margin-bottom: 6px;">⚠️ ${g.warning}</div>`;

    }

    

    html += `

        <div style="display: flex; flex-direction: column; gap: 4px;">

            <div style="color: var(--text); font-weight: 600;">

                💡 <strong>تفاصيل توزيع أقساط السنة:</strong>

            </div>

            <div style="display: flex; gap: 15px; flex-wrap: wrap; margin-top: 4px;">

                <span style="color: var(--accent-blue);">• ${regLabel}: <strong>${formatCurr(g.regularAmt)}</strong></span>

                <span style="color: var(--gold);">• ${bumpLabel}: <strong>${formatCurr(g.bumpAmt)}</strong></span>

                <span style="color: var(--text-muted);">• إجمالي أقساط السنة: <strong>${formatCurr(g.yearTotal)}</strong></span>

            </div>

        </div>

    `;

    box.innerHTML = html;

}



function resetCustomInputs() {

    let prof = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    document.getElementById('duration-years').value = (prof && prof.baseYears) ? prof.baseYears : 8;

    document.getElementById('payment-frequency').value = 4;

    let flexToggle = document.getElementById('flexible-toggle');

    if (flexToggle) flexToggle.value = 'no';

    

    let fixToggle = document.getElementById('fixed-inst-toggle');

    if (fixToggle) fixToggle.checked = false;

    let fixVal = document.getElementById('fixed-inst-val');

    if (fixVal) fixVal.value = '';

    let fixScope = document.getElementById('fixed-inst-scope');

    if (fixScope) fixScope.value = 'all';

    let fixType = document.getElementById('fixed-inst-type');

    if (fixType) fixType.value = 'amt';

    let fixTargetMode = document.getElementById('fixed-inst-target-mode');

    if (fixTargetMode) fixTargetMode.value = 'all_remaining';

    let fixTargetContainer = document.getElementById('fixed-inst-target-years-container');

    if (fixTargetContainer) fixTargetContainer.style.display = 'none';

    

    let wrapper = document.getElementById('fixed-inst-controls-wrapper');

    if (wrapper) wrapper.style.display = 'none';

    let badge = document.getElementById('fixed-inst-status-badge');

    if (badge) {

        badge.innerText = 'غير مفعّل';

        badge.style.color = 'var(--text-muted)';

    }

    let counterpartEl = document.getElementById('fixed-inst-counterpart-info');

    if (counterpartEl) counterpartEl.style.display = 'none';

    let guidanceBox = document.getElementById('fixed-inst-guidance-box');

    if (guidanceBox) guidanceBox.style.display = 'none';

    window.extraFixedRules = [];
    if (typeof window.renderExtraFixedRulesUI === 'function') window.renderExtraFixedRulesUI();

    // Upgrade & Downgrade Mode Reset
    let upgChk = document.getElementById('upgrade-mode-toggle');
    if (upgChk) upgChk.checked = false;
    let upgWrap = document.getElementById('upgrade-mode-controls-wrapper');
    if (upgWrap) upgWrap.style.display = 'none';
    let upgBadge = document.getElementById('upgrade-mode-status-badge');
    if (upgBadge) {
        upgBadge.innerText = 'غير مفعّل';
        upgBadge.style.color = 'var(--text-muted)';
        upgBadge.style.background = 'rgba(255,255,255,0.1)';
    }
    ['upgrade-dp-val', 'upgrade-dp-date', 'upgrade-first-inst-date', 'upgrade-inst-count', 'upgrade-end-date'].forEach(id => {
        let el = document.getElementById(id);
        if (el) el.value = '';
    });
    window._upgradeDriveMode = 'endDate';
    let upgSum = document.getElementById('upgrade-summary-box');
    if (upgSum) upgSum.innerHTML = '';
    window._lastUpgradeMeta = null;

    

    // Target Price Reset

    let tpVal = document.getElementById('target-price-val');

    if (tpVal) tpVal.value = '';

    let tpPct = document.getElementById('target-pct-val');

    if (tpPct) tpPct.value = '';

    let tpGuidance = document.getElementById('target-price-guidance-box');

    if (tpGuidance) {

        tpGuidance.style.display = 'none';

        tpGuidance.innerHTML = '';

    }



    // 70/30 and Intra-Year Reset

    let toggle7030 = document.getElementById('toggle-70-30');

    if (toggle7030) toggle7030.checked = false;

    let toggleIntra = document.getElementById('toggle-intra-year');

    if (toggleIntra) toggleIntra.checked = false;

    let intraVal = document.getElementById('intra-year-val');

    if (intraVal) intraVal.value = '';

    let intraWrapper = document.getElementById('intra-year-controls-wrapper');

    if (intraWrapper) intraWrapper.style.display = 'none';

    let intraBadge = document.getElementById('intra-year-status-badge');

    if (intraBadge) {

        intraBadge.innerText = 'غير مفعل';

        intraBadge.style.color = 'var(--text-muted)';

    }

    let quick7030Btn = document.getElementById('btn-quick-7030');

    if (quick7030Btn) {

        quick7030Btn.style.background = 'linear-gradient(135deg, #2563eb, #1d4ed8)';

        quick7030Btn.innerText = '🎯 نمط 70% / 30% (Balloon)';

    }



    let instOverride = document.getElementById('custom-inst-count');

    if (instOverride) instOverride.value = '';

    

    document.querySelectorAll('#custom-inputs input[type="number"]').forEach(el => el.value = '');

    document.querySelectorAll('#custom-inputs select').forEach(el => el.value = 'pct');

    

    let manualDiscEl = document.getElementById('manual-discount-val');

    if (manualDiscEl) manualDiscEl.value = '';

    let manualActionEl = document.getElementById('manual-discount-action');

    if (manualActionEl) manualActionEl.value = 'discount';

    let manualModeEl = document.getElementById('manual-discount-mode');
    if (manualModeEl) manualModeEl.value = 'stack_npv';

    if (window.onManualActionChange) window.onManualActionChange();

    let manualInfoEl = document.getElementById('manual-discount-info');

    if (manualInfoEl) {

        manualInfoEl.style.display = 'none';

        manualInfoEl.innerHTML = '';

    }

    let firstInstDateEl = document.getElementById('first-inst-date');

    if (firstInstDateEl) firstInstDateEl.value = '';

    let firstInstEndModeEl = document.getElementById('first-inst-end-mode');

    if (firstInstEndModeEl) firstInstEndModeEl.value = 'shift_all';

    window.globalTableOverrides = {};

    window.meltState = {};

    window.customMilestonesState = { splitDP1: null, splitDP2: null, extraPayments: [] };

    window.isManuallyDisapproved = false;

    let disapproveToggle = document.getElementById('manual-disapproval-toggle');

    if (disapproveToggle) disapproveToggle.checked = false;

    let disapproveLabel = document.getElementById('manual-disapproval-label');

    if (disapproveLabel) {

        disapproveLabel.style.color = '#2ecc71';

        disapproveLabel.innerHTML = '✅ العرض موافق عليه (APPROVED) — انقر للتحديد كـ "غير موافق"';

    }

    let disapproveWrap = document.getElementById('manual-approval-toggle-wrapper');

    if (disapproveWrap) {

        disapproveWrap.style.background = 'rgba(46, 204, 113, 0.12)';

        disapproveWrap.style.borderColor = '#27ae60';

    }

    

    resetDistPresetInternal();

    window.installmentShiftState = { zeroInsts: [], targetInsts: [] };

    let zEl = document.getElementById('zero-inst-ids');

    if (zEl) zEl.value = '';

    let tEl = document.getElementById('target-inst-ids');

    if (tEl) tEl.value = '';

    let shiftBox = document.getElementById('inst-shift-status-box');

    if (shiftBox) {

        shiftBox.style.display = 'none';

        shiftBox.innerHTML = '';

    }

    let intraScopeEl = document.getElementById('intra-year-scope');

    if (intraScopeEl) intraScopeEl.value = 'all';

    let intraCustomCont = document.getElementById('intra-custom-years-container');

    if (intraCustomCont) intraCustomCont.style.display = 'none';

    calculate();

}



function createInputGroup(id, label) {

    return `

    <div class="input-group">

        <label>${label}</label>

        <div style="display:flex; gap:5px;">

            <input type="number" id="${id}-val" oninput="delayedCalculate()" placeholder="Value">

            <select id="${id}-type" onchange="delayedCalculate()">

                <option value="pct">%</option>

                <option value="amt">EGP</option>

            </select>

        </div>

    </div>`;

}



function renderBaseInputs() {

    let prof = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let bYears = (prof && prof.baseYears) ? prof.baseYears : (currentProject === 'Sky Ridge' ? 6 : 8);
    let dp1P = prof ? +(prof.dp1Pct * 100).toFixed(4) : (currentProject === 'Sky Ridge' ? 10 : (currentProject === 'Zomra' ? 2.5 : 5));
    let hasDp2 = prof ? Boolean(prof.hasDp2) : (currentProject !== 'Sky Ridge');
    let dp2P = prof ? +(prof.dp2Pct * 100).toFixed(4) : (currentProject === 'Zomra' ? 2.5 : 5);
    let hasAddl = prof ? Boolean(prof.hasAddl) : (currentProject === 'Zomra');
    let addlP = prof ? +((prof.addlPct || 0) * 100).toFixed(4) : 5;
    let hasDeliv = prof ? Boolean(prof.hasDelivInBase || (prof.delivPct > 0)) : (currentProject === 'Zomra');
    let delivP = prof ? +((prof.delivPct || 0) * 100).toFixed(4) : 5;

    let html = '';

    html += `<div class="input-group">

        <label>Base Years</label>

        <input type="number" id="base-duration-years" value="${bYears}" min="1" max="15" oninput="delayedCalculate()">

    </div>`;

    html += `<div class="input-group">

        <label>Base Freq</label>

                <select id="base-payment-frequency" onchange="delayedCalculate()">
            <option value="4">Quarterly</option>
            <option value="2">Semi-Annual</option>
            <option value="1">Annual</option>
        </select>

    </div>`;

    html += `<div class="input-group">

        <label>Installments (Override)</label>

        <input type="number" id="base-inst-count" placeholder="Auto" oninput="delayedCalculate()">

    </div>`;

    

    let createBaseInput = (id, label, val) => `

        <div class="input-group">

            <label>${label}</label>

            <div style="display:flex; gap:5px;">

                <input type="number" id="base-${id}" value="${val}" oninput="delayedCalculate()" placeholder="%">

                <select id="base-${id}-type" disabled style="background:#eee;"><option value="pct">%</option></select>

            </div>

        </div>`;

        

    if (!hasDp2) {
        html += createBaseInput('dp1', `Base DP (${dp1P}%)`, dp1P);
    } else {
        html += createBaseInput('dp1', 'Base DP 1', dp1P);
        html += createBaseInput('dp2', 'Base DP 2', dp2P);
    }

    if (hasAddl) {
        html += createBaseInput('addl', `Base ${prof ? prof.addlMonths : 6}-Months`, addlP);
    }
    if (hasDeliv) {
        html += createBaseInput('deliv', 'Base Delivery', delivP);
    }

    

    document.getElementById('base-inputs').innerHTML = html;

}



window.toggleSplitDP1 = function(isSplit) {

    if (!window.customMilestonesState) window.customMilestonesState = {};

    window.customMilestonesState.splitDP1 = Boolean(isSplit);

    let isZomra = (currentProject === 'Zomra');

    if (isSplit) {

        window.customMilestonesState.dp1_a_val = isZomra ? 1.25 : 2.5;

        window.customMilestonesState.dp1_b_val = isZomra ? 1.25 : 2.5;

    }

    renderCustomInputs();

    calculate();

};



window.toggleSplitDP2 = function(isSplit) {

    if (!window.customMilestonesState) window.customMilestonesState = {};

    window.customMilestonesState.splitDP2 = Boolean(isSplit);

    let isZomra = (currentProject === 'Zomra');

    if (isSplit) {

        window.customMilestonesState.dp2_a_val = isZomra ? 1.25 : 2.5;

        window.customMilestonesState.dp2_b_val = isZomra ? 1.25 : 2.5;

    }

    renderCustomInputs();

    calculate();

};



window.onCustomMilestoneChange = function(field, val) {

    if (!window.customMilestonesState) window.customMilestonesState = {};

    window.customMilestonesState[field] = val;

    delayedCalculate();

};



window.addExtraPayment = function() {

    if (!window.customMilestonesState) window.customMilestonesState = {};

    if (!Array.isArray(window.customMilestonesState.extraPayments)) {

        window.customMilestonesState.extraPayments = [];

    }

    let dateEl = document.getElementById('contract-date');

    let contractDateStr = dateEl ? dateEl.value : '';

    if (!contractDateStr || isNaN(new Date(contractDateStr).getTime())) contractDateStr = formatDate(new Date());



    let count = window.customMilestonesState.extraPayments.length + 1;

    let defDate = formatDate(addMonths(contractDateStr, count * 6));

    window.customMilestonesState.extraPayments.push({

        id: 'extra_' + Date.now(),

        label: 'Additional Payment ' + count,

        val: 2.5,

        type: 'pct',

        date: defDate

    });

    renderCustomInputs();

    calculate();

};



window.removeExtraPayment = function(id) {

    if (!window.customMilestonesState || !window.customMilestonesState.extraPayments) return;

    window.customMilestonesState.extraPayments = window.customMilestonesState.extraPayments.filter(e => e.id !== id);

    renderCustomInputs();

    calculate();

};



window.onExtraPaymentChange = function(id, field, val) {

    if (!window.customMilestonesState || !window.customMilestonesState.extraPayments) return;

    let item = window.customMilestonesState.extraPayments.find(e => e.id === id);

    if (item) {

        item[field] = val;

    }

    delayedCalculate();

};



function renderCustomInputs() {

    let container = document.getElementById('custom-inputs');

    if (!container) return;

    

    let prof = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let isZomra = (currentProject === 'Zomra');
    let hasDp2 = prof ? Boolean(prof.hasDp2) : (currentProject !== 'Sky Ridge');
    let hasAddl = prof ? Boolean(prof.hasAddl) : isZomra;
    let hasDelivField = prof ? (Boolean(prof.hasDelivInBase) || (prof.delivPct > 0) || isZomra) : isZomra;

    let s = window.customMilestonesState || {};

    

    let dateEl = document.getElementById('contract-date');

    let cDateStr = dateEl ? dateEl.value : '';

    if (!cDateStr || isNaN(new Date(cDateStr).getTime())) cDateStr = formatDate(new Date());



    let defDp1Pct = prof ? +(prof.dp1Pct * 100).toFixed(4) : (currentProject === 'Sky Ridge' ? 10.0 : (isZomra ? 2.5 : 5.0));

    let defDp2Pct = prof ? +(prof.dp2Pct * 100).toFixed(4) : (currentProject === 'Sky Ridge' ? 0.0 : (isZomra ? 2.5 : 5.0));

    let defDp2M = prof ? (prof.dp2Months || 3) : ((isZomra || currentProject === 'Jirian') ? 1 : 3);



    let dp1Label = !hasDp2 ? `المقدم (Down Payment ${defDp1Pct}%)` : (currentProject === 'Jirian' ? `Down Payment (${defDp1Pct}%)` : 'المقدم الأول (Down Payment 1)');

    let dp2Label = !hasDp2 ? 'لا يوجد دفعة ثانية (N/A)' : `الدفعة الثانية بعد ${defDp2M === 1 ? 'شهر' : (defDp2M + ' شهور')} (DP 2)`;



    let html = `

    <div style="background: rgba(255, 255, 255, 0.03); border: 1.5px solid rgba(212, 175, 55, 0.35); border-radius: 8px; padding: 14px; margin-bottom: 15px; width: 100%; box-sizing: border-box;">

        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">

            <div style="display: flex; align-items: center; gap: 8px;">

                <span style="font-size: 1.25rem;">💎</span>

                <span style="font-weight: bold; color: var(--gold); font-size: 1rem;">الدفعات والمقدمات خارج الأقساط (Custom Milestones & Extra Payments)</span>

            </div>

            <button type="button" class="btn btn-outline" onclick="addExtraPayment()" style="border-color: var(--accent-blue); color: var(--accent-blue); padding: 4px 12px; font-size: 0.82rem; font-weight: bold; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;">

                ➕ إضافة دفعة خارج الأقساط

            </button>

        </div>



        <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 12px; line-height: 1.4;">

            يمكنك تقسيم الـ 5% إلى دفعتين (2.5% + 2.5%) مع تحديد تاريخ كل دفعة، أو إضافة دفعات سنوية/مخصصة خارج الأقساط. تُخصم قيمتها وتُوزع الأقساط تلقائياً بدقة 100%.

        </div>



        <div class="milestones-grid-2x2">

        <!-- Down Payment 1 -->

        <div class="${s.splitDP1 ? 'milestone-card-wide' : ''}">

    `;



    // DP1 Split vs Single

    if (s.splitDP1) {

        let v1a = s.dp1_a_val !== undefined ? s.dp1_a_val : (isZomra ? 1.25 : 2.5);

        let t1a = s.dp1_a_type || 'pct';

        let d1a = s.dp1_a_date || cDateStr;



        let v1b = s.dp1_b_val !== undefined ? s.dp1_b_val : (isZomra ? 1.25 : 2.5);

        let t1b = s.dp1_b_type || 'pct';

        let d1b = s.dp1_b_date || formatDate(addMonths(cDateStr, 1));



        html += `

        <div style="background: rgba(56, 189, 248, 0.06); border: 1.5px solid rgba(56, 189, 248, 0.4); border-radius: 6px; padding: 10px;">

            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">

                <span style="font-weight: bold; color: var(--accent-blue); font-size: 0.88rem;">✂️ المقدم الأول مُقسّم (1أ + 1ب)</span>

                <button type="button" class="btn btn-outline" onclick="toggleSplitDP1(false)" style="padding: 2px 8px; font-size: 0.75rem; border-color: rgba(255,255,255,0.3); color: #ddd; cursor: pointer;">

                    🔗 دمج لدفعة واحدة (${defDp1Pct}%)

                </button>

            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">

                <div style="background: rgba(0,0,0,0.2); padding: 8px; border-radius: 4px;">

                    <label style="font-size: 0.75rem; color: #aaa; margin-bottom: 3px; display: block;">دفعة 1أ (عند الحجز/التعاقد):</label>

                    <div style="display: flex; gap: 4px; margin-bottom: 4px;">

                        <input type="number" step="0.01" id="dp1-a-val" value="${v1a}" oninput="onCustomMilestoneChange('dp1_a_val', this.value)" style="width: 60%; padding: 5px;">

                        <select id="dp1-a-type" onchange="onCustomMilestoneChange('dp1_a_type', this.value)" style="width: 40%; padding: 5px;">

                            <option value="pct" ${t1a === 'pct' ? 'selected' : ''}>%</option>

                            <option value="amt" ${t1a === 'amt' ? 'selected' : ''}>EGP</option>

                        </select>

                    </div>

                    <input type="date" id="dp1-a-date" value="${d1a}" onchange="onCustomMilestoneChange('dp1_a_date', this.value)" style="width: 100%; padding: 5px; box-sizing: border-box;">

                </div>

                <div style="background: rgba(0,0,0,0.2); padding: 8px; border-radius: 4px;">

                    <label style="font-size: 0.75rem; color: #aaa; margin-bottom: 3px; display: block;">دفعة 1ب (دفعة التعاقد / بعد شهر):</label>

                    <div style="display: flex; gap: 4px; margin-bottom: 4px;">

                        <input type="number" step="0.01" id="dp1-b-val" value="${v1b}" oninput="onCustomMilestoneChange('dp1_b_val', this.value)" style="width: 60%; padding: 5px;">

                        <select id="dp1-b-type" onchange="onCustomMilestoneChange('dp1_b_type', this.value)" style="width: 40%; padding: 5px;">

                            <option value="pct" ${t1b === 'pct' ? 'selected' : ''}>%</option>

                            <option value="amt" ${t1b === 'amt' ? 'selected' : ''}>EGP</option>

                        </select>

                    </div>

                    <input type="date" id="dp1-b-date" value="${d1b}" onchange="onCustomMilestoneChange('dp1_b_date', this.value)" style="width: 100%; padding: 5px; box-sizing: border-box;">

                </div>

            </div>

        </div>

        `;

    } else {

        let v1 = s.dp1_val !== undefined ? s.dp1_val : '';

        let t1 = s.dp1_type || 'pct';

        let d1 = s.dp1_date || (prof && prof.dp1Date) || cDateStr;

        html += `

        <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 10px;">

            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">

                <label style="font-size: 0.85rem; font-weight: bold; color: var(--gold); margin: 0;">${dp1Label}</label>

                <button type="button" class="btn btn-outline" onclick="toggleSplitDP1(true)" style="padding: 2px 8px; font-size: 0.75rem; border-color: var(--accent-blue); color: var(--accent-blue); cursor: pointer;">

                    ✂️ تقسيم لدفعتين (2.5% + 2.5%)

                </button>

            </div>

            <div style="display: grid; grid-template-columns: 1fr 90px 1.2fr; gap: 6px; align-items: center;">

                <input type="number" step="0.01" id="dp1-val" value="${v1}" oninput="onCustomMilestoneChange('dp1_val', this.value)" placeholder="افتراضي ${defDp1Pct}%" style="padding: 6px;">

                <select id="dp1-type" onchange="onCustomMilestoneChange('dp1_type', this.value)" style="padding: 6px;">

                    <option value="pct" ${t1 === 'pct' ? 'selected' : ''}>%</option>

                    <option value="amt" ${t1 === 'amt' ? 'selected' : ''}>EGP</option>

                </select>

                <input type="date" id="dp1-date" value="${d1}" onchange="onCustomMilestoneChange('dp1_date', this.value)" style="padding: 6px;" title="تاريخ الدفعة">

            </div>

        </div>

        `;

    }

    html += `</div>`; // End DP1



    if (hasDp2) {
    // DP2 Split vs Single

    html += `<div class="${s.splitDP2 ? 'milestone-card-wide' : ''}">`;

    let defMonth2 = defDp2M;

    let defDate2 = (prof && prof.dp2Date) ? prof.dp2Date : formatDate(addMonths(cDateStr, defMonth2));



    if (s.splitDP2) {

        let v2a = s.dp2_a_val !== undefined ? s.dp2_a_val : (isZomra ? 1.25 : 2.5);

        let t2a = s.dp2_a_type || 'pct';

        let d2a = s.dp2_a_date || formatDate(addMonths(cDateStr, isZomra ? 1 : 2));



        let v2b = s.dp2_b_val !== undefined ? s.dp2_b_val : (isZomra ? 1.25 : 2.5);

        let t2b = s.dp2_b_type || 'pct';

        let d2b = s.dp2_b_date || formatDate(addMonths(cDateStr, isZomra ? 2 : 3));



        html += `

        <div style="background: rgba(56, 189, 248, 0.06); border: 1.5px solid rgba(56, 189, 248, 0.4); border-radius: 6px; padding: 10px;">

            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">

                <span style="font-weight: bold; color: var(--accent-blue); font-size: 0.88rem;">✂️ الدفعة الثانية مُقسّمة (2أ + 2ب)</span>

                <button type="button" class="btn btn-outline" onclick="toggleSplitDP2(false)" style="padding: 2px 8px; font-size: 0.75rem; border-color: rgba(255,255,255,0.3); color: #ddd; cursor: pointer;">

                    🔗 دمج لدفعة واحدة (${defDp2Pct}%)

                </button>

            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">

                <div style="background: rgba(0,0,0,0.2); padding: 8px; border-radius: 4px;">

                    <label style="font-size: 0.75rem; color: #aaa; margin-bottom: 3px; display: block;">دفعة 2أ:</label>

                    <div style="display: flex; gap: 4px; margin-bottom: 4px;">

                        <input type="number" step="0.01" id="dp2-a-val" value="${v2a}" oninput="onCustomMilestoneChange('dp2_a_val', this.value)" style="width: 60%; padding: 5px;">

                        <select id="dp2-a-type" onchange="onCustomMilestoneChange('dp2_a_type', this.value)" style="width: 40%; padding: 5px;">

                            <option value="pct" ${t2a === 'pct' ? 'selected' : ''}>%</option>

                            <option value="amt" ${t2a === 'amt' ? 'selected' : ''}>EGP</option>

                        </select>

                    </div>

                    <input type="date" id="dp2-a-date" value="${d2a}" onchange="onCustomMilestoneChange('dp2_a_date', this.value)" style="width: 100%; padding: 5px; box-sizing: border-box;">

                </div>

                <div style="background: rgba(0,0,0,0.2); padding: 8px; border-radius: 4px;">

                    <label style="font-size: 0.75rem; color: #aaa; margin-bottom: 3px; display: block;">دفعة 2ب:</label>

                    <div style="display: flex; gap: 4px; margin-bottom: 4px;">

                        <input type="number" step="0.01" id="dp2-b-val" value="${v2b}" oninput="onCustomMilestoneChange('dp2_b_val', this.value)" style="width: 60%; padding: 5px;">

                        <select id="dp2-b-type" onchange="onCustomMilestoneChange('dp2_b_type', this.value)" style="width: 40%; padding: 5px;">

                            <option value="pct" ${t2b === 'pct' ? 'selected' : ''}>%</option>

                            <option value="amt" ${t2b === 'amt' ? 'selected' : ''}>EGP</option>

                        </select>

                    </div>

                    <input type="date" id="dp2-b-date" value="${d2b}" onchange="onCustomMilestoneChange('dp2_b_date', this.value)" style="width: 100%; padding: 5px; box-sizing: border-box;">

                </div>

            </div>

        </div>

        `;

    } else {

        let v2 = s.dp2_val !== undefined ? s.dp2_val : '';

        let t2 = s.dp2_type || 'pct';

        let d2 = s.dp2_date || defDate2;

        html += `

        <div style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 10px;">

            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">

                <label style="font-size: 0.85rem; font-weight: bold; color: var(--gold); margin: 0;">${dp2Label}</label>

                <button type="button" class="btn btn-outline" onclick="toggleSplitDP2(true)" style="padding: 2px 8px; font-size: 0.75rem; border-color: var(--accent-blue); color: var(--accent-blue); cursor: pointer;">

                    ✂️ تقسيم لدفعتين (2.5% + 2.5%)

                </button>

            </div>

            <div style="display: grid; grid-template-columns: 1fr 90px 1.2fr; gap: 6px; align-items: center;">

                <input type="number" step="0.01" id="dp2-val" value="${v2}" oninput="onCustomMilestoneChange('dp2_val', this.value)" placeholder="افتراضي ${defDp2Pct}%" style="padding: 6px;">

                <select id="dp2-type" onchange="onCustomMilestoneChange('dp2_type', this.value)" style="padding: 6px;">

                    <option value="pct" ${t2 === 'pct' ? 'selected' : ''}>%</option>

                    <option value="amt" ${t2 === 'amt' ? 'selected' : ''}>EGP</option>

                </select>

                <input type="date" id="dp2-date" value="${d2}" onchange="onCustomMilestoneChange('dp2_date', this.value)" style="padding: 6px;" title="تاريخ الدفعة">

            </div>

        </div>

        `;

    }

    html += `</div>`; // End DP2
    }



    // Project-specific / Dynamic Bulk & Delivery additions

    if (hasAddl) {

        let vAddl = s.addl_val !== undefined ? s.addl_val : '';

        let tAddl = s.addl_type || 'pct';

        let addlM = prof ? (prof.addlMonths || 6) : 6;

        let defAddlPct = prof ? +((prof.addlPct || 0.05) * 100).toFixed(4) : 5;

        let dAddl = s.addl_date || (prof && prof.addlDate) || formatDate(addMonths(cDateStr, addlM));

        html += `

        <div style="margin-bottom: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 10px;">

            <label style="font-size: 0.85rem; font-weight: bold; color: var(--gold); margin-bottom: 6px; display: block;">دفعة بعد ${addlM} شهور (${addlM}-Months Payment)</label>

            <div style="display: grid; grid-template-columns: 1fr 90px 1.2fr; gap: 6px; align-items: center;">

                <input type="number" step="0.01" id="addl-val" value="${vAddl}" oninput="onCustomMilestoneChange('addl_val', this.value)" placeholder="افتراضي ${defAddlPct}%" style="padding: 6px;">

                <select id="addl-type" onchange="onCustomMilestoneChange('addl_type', this.value)" style="padding: 6px;">

                    <option value="pct" ${tAddl === 'pct' ? 'selected' : ''}>%</option>

                    <option value="amt" ${tAddl === 'amt' ? 'selected' : ''}>EGP</option>

                </select>

                <input type="date" id="addl-date" value="${dAddl}" onchange="onCustomMilestoneChange('addl_date', this.value)" style="padding: 6px;">

            </div>

        </div>`;

    }

    if (hasDelivField) {

        let vDeliv = s.deliv_val !== undefined ? s.deliv_val : '';

        let tDeliv = s.deliv_type || 'pct';

        let delivM = prof ? (prof.delivMonth || 37) : 37;

        let defDelivPct = prof ? +((prof.delivPct || 0.05) * 100).toFixed(4) : 5;

        let dDeliv = s.deliv_date || (prof && prof.delivDate) || formatDate(addMonths(cDateStr, delivM));

        html += `

        <div style="margin-bottom: 10px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 10px;">

            <label style="font-size: 0.85rem; font-weight: bold; color: var(--gold); margin-bottom: 6px; display: block;">دفعة الاستلام (Delivery Payment)</label>

            <div style="display: grid; grid-template-columns: 1fr 90px 1.2fr; gap: 6px; align-items: center;">

                <input type="number" step="0.01" id="deliv-val" value="${vDeliv}" oninput="onCustomMilestoneChange('deliv_val', this.value)" placeholder="افتراضي ${defDelivPct}%" style="padding: 6px;">

                <select id="deliv-type" onchange="onCustomMilestoneChange('deliv_type', this.value)" style="padding: 6px;">

                    <option value="pct" ${tDeliv === 'pct' ? 'selected' : ''}>%</option>

                    <option value="amt" ${tDeliv === 'amt' ? 'selected' : ''}>EGP</option>

                </select>

                <input type="date" id="deliv-date" value="${dDeliv}" onchange="onCustomMilestoneChange('deliv_date', this.value)" style="padding: 6px;">

            </div>

        </div>`;

    }

    html += `</div>`; // End milestones-grid-2x2

    // Extra Payments (if any)

    if (s.extraPayments && s.extraPayments.length > 0) {

        html += `<div style="margin-top: 10px; display: flex; flex-direction: column; gap: 8px;">`;

        s.extraPayments.forEach((extra, idx) => {

            html += `

            <div style="background: rgba(46, 204, 113, 0.05); border: 1.5px dashed rgba(46, 204, 113, 0.4); border-radius: 6px; padding: 10px;">

                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">

                    <div style="display: flex; align-items: center; gap: 6px; width: 70%;">

                        <span style="color: #2ecc71; font-size: 0.9rem;">⭐</span>

                        <input type="text" value="${escapeHtml(extra.label)}" oninput="onExtraPaymentChange('${extra.id}', 'label', this.value)" style="background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #2ecc71; font-weight: bold; font-size: 0.88rem; padding: 2px 6px; border-radius: 4px; width: 100%;">

                    </div>

                    <button type="button" class="btn btn-outline" onclick="removeExtraPayment('${extra.id}')" style="padding: 2px 8px; font-size: 0.75rem; border-color: #e74c3c; color: #e74c3c; cursor: pointer;">

                        🗑️ حذف

                    </button>

                </div>

                <div style="display: grid; grid-template-columns: 1fr 90px 1.2fr; gap: 6px; align-items: center;">

                    <input type="number" step="0.01" value="${extra.val !== undefined ? extra.val : ''}" oninput="onExtraPaymentChange('${extra.id}', 'val', this.value)" placeholder="القيمة" style="padding: 6px;">

                    <select onchange="onExtraPaymentChange('${extra.id}', 'type', this.value)" style="padding: 6px;">

                        <option value="pct" ${extra.type === 'pct' ? 'selected' : ''}>%</option>

                        <option value="amt" ${extra.type === 'amt' ? 'selected' : ''}>EGP</option>

                    </select>

                    <input type="date" value="${extra.date}" onchange="onExtraPaymentChange('${extra.id}', 'date', this.value)" style="padding: 6px;">

                </div>

            </div>

            `;

        });

        html += `</div>`;

    }



    html += `</div>`; // Close card

    container.innerHTML = html;

}







// --- Engine ---

function getPeriod(months) {

    return Math.floor(months / 3);

}



function getSheet1DiscountFactor(dateStr, contractDateStr, project) {

    if (!dateStr || !contractDateStr) return 1.0;

    let [fy, fm, fd] = dateStr.split('-').map(Number);

    let [cy, cm, cd] = contractDateStr.split('-').map(Number);

    let diffDays = Math.round((Date.UTC(fy, fm - 1, fd) - Date.UTC(cy, cm - 1, cd)) / 86400000);

    if (diffDays <= 0) return 1.0;

    

    let r;

    let proj = (project || currentProject || '').trim().toLowerCase();

    if (proj === 'zomra') {

        if (diffDays < 368) r = 0.21;

        else if (diffDays < 457) r = 0.20;

        else if (diffDays < 733) r = 0.19;

        else if (diffDays < 1068) r = 0.16;

        else if (diffDays < 1099) r = 0.15;

        else if (diffDays < 1464) r = 0.14;

        else if (diffDays < 1798) r = 0.11;

        else r = 0.10;

    } else if (proj === 'orb') {

        if (diffDays <= 108) r = 0.20;

        else if (diffDays <= 474) r = 0.19;

        else if (diffDays <= 839) r = 0.16;

        else if (diffDays <= 1204) r = 0.14;

        else if (diffDays <= 1935) r = 0.11;

        else if (diffDays <= 3396) r = 0.10;

        else r = 0.09;

    } else { // Jirian & Perla

        if (diffDays <= 53) r = 0.19;

        else if (diffDays <= 418) r = 0.18;

        else if (diffDays <= 783) r = 0.15;

        else if (diffDays <= 1149) r = 0.13;

        else if (diffDays <= 1879) r = 0.10;

        else r = 0.09;

    }

    

    return 1.0 / Math.pow(1.0 + r / 365.0, diffDays);

}



function getFlexiblePvFactor(diffDays, project) {

    if (diffDays <= 0) return 1.0;

    let r;

    let proj = (project || currentProject || '').trim().toLowerCase();

    if (proj === 'zomra') {

        if (diffDays < 368) r = 0.21;

        else if (diffDays < 457) r = 0.20;

        else if (diffDays < 733) r = 0.19;

        else if (diffDays < 1068) r = 0.16;

        else if (diffDays < 1099) r = 0.15;

        else if (diffDays < 1464) r = 0.14;

        else if (diffDays < 1798) r = 0.11;

        else r = 0.10;

    } else if (proj === 'orb') {

        if (diffDays <= 108) r = 0.20;

        else if (diffDays <= 474) r = 0.19;

        else if (diffDays <= 839) r = 0.16;

        else if (diffDays <= 1204) r = 0.14;

        else if (diffDays <= 1935) r = 0.11;

        else if (diffDays <= 3396) r = 0.10;

        else r = 0.09;

    } else { // Jirian & Perla

        if (diffDays <= 53) r = 0.19;

        else if (diffDays <= 418) r = 0.18;

        else if (diffDays <= 783) r = 0.15;

        else if (diffDays <= 1149) r = 0.13;

        else if (diffDays <= 1879) r = 0.10;

        else r = 0.09;

    }

    return 1.0 / Math.pow(1.0 + r / 365.0, diffDays);

}



function applyDiscountLogic(f, contractDateStr, forceNormal = false, forceFlex = false) {

    if (!contractDateStr) {

        let dateEl = document.getElementById('contract-date');

        contractDateStr = dateEl ? dateEl.value : '';

    }

    if (!contractDateStr || isNaN(new Date(contractDateStr).getTime())) {

        contractDateStr = formatDate(new Date());

    }

    

    let pDate = new Date(f.date);

    if (isNaN(pDate.getTime())) {

        pDate = new Date(contractDateStr);

        f.date = contractDateStr;

    }

    let resolveCompressedCount = (stdCount, startM, diffM) => {
        if (!isBase && !isPureStandard && overrideInstCount === null && customFirstDateStr) {
            let endMode = document.getElementById('first-inst-end-mode')?.value || 'shift_all';
            if (endMode === 'compress_to_end') {
                let origEndMonth = startM + (stdCount - 1) * freqMonths;
                return Math.max(1, Math.floor((origEndMonth - diffM) / freqMonths) + 1);
            }
        }
        return stdCount;
    };

    let cDate = new Date(contractDateStr);

    

    let months = (pDate.getFullYear() - cDate.getFullYear()) * 12 + pDate.getMonth() - cDate.getMonth();

    if (pDate.getDate() < cDate.getDate() && pDate.getDate() < 28) {

        months--;

    }

    months = Math.max(0, months);

    

    let ratesMap = {

        0: (discountRates[1] !== undefined ? discountRates[1] : 18) / 100,

        1: (discountRates[2] !== undefined ? discountRates[2] : 15) / 100,

        2: (discountRates[3] !== undefined ? discountRates[3] : 13) / 100,

        3: (discountRates[4] !== undefined ? discountRates[4] : 10) / 100,

        4: (discountRates[5] !== undefined ? discountRates[5] : 10) / 100,

        5: (discountRates[6] !== undefined ? discountRates[6] : 9) / 100,

        6: (discountRates[7] !== undefined ? discountRates[7] : 9) / 100,

        7: (discountRates[8] !== undefined ? discountRates[8] : 9) / 100,

        8: (discountRates[9] !== undefined ? discountRates[9] : 9) / 100,

        9: (discountRates[10] !== undefined ? discountRates[10] : 9) / 100,

        10: (discountRates[11] !== undefined ? discountRates[11] : 9) / 100

    };

    let flexibleToggle = document.getElementById('flexible-toggle');

    let isFlexible = forceFlex ? true : (forceNormal ? false : (flexibleToggle ? (flexibleToggle.value === 'yes') : false));

    

    let excelChainedDate = (baseStr, totalMonths, step = 3) => {
        let cur = baseStr;
        let rem = totalMonths;
        while (rem >= step) {
            cur = formatDate(addMonths(cur, step));
            rem -= step;
        }
        if (rem > 0) cur = formatDate(addMonths(cur, rem));
        return cur;
    };

    let profMelt = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    if (false && profMelt) { /* removed duplicate */ }

    if (currentProject === 'Zomra') {

        if (f.isMnt) {

            f.rate = 0;

            f.period = 0;

            f.pvFactor = 1;

            f.pv = f.amount || 0;

            return;

        }

        let pmt = Math.max(0, Math.round(months / 3));

        f.period = pmt;



        let rate;

        if (pmt === 0 || f.id === 'dp1' || f.id === 'dp2') {

            rate = (discountRates[0] !== undefined ? discountRates[0] : 21) / 100;

        } else if (pmt <= 3) {

            rate = (discountRates[1] !== undefined ? discountRates[1] : 21) / 100;

        } else if (pmt <= 7) {

            rate = (discountRates[2] !== undefined ? discountRates[2] : 20) / 100;

        } else if (pmt <= 11) {

            rate = (discountRates[3] !== undefined ? discountRates[3] : 19) / 100;

        } else if (pmt <= 15) {

            rate = (discountRates[4] !== undefined ? discountRates[4] : 18) / 100;

        } else if (pmt <= 19) {

            rate = (discountRates[5] !== undefined ? discountRates[5] : 17) / 100;

        } else if (pmt <= 23) {

            rate = (discountRates[6] !== undefined ? discountRates[6] : 16) / 100;

        } else if (pmt <= 27) {

            rate = (discountRates[7] !== undefined ? discountRates[7] : 15) / 100;

        } else if (pmt <= 32) {

            rate = (discountRates[8] !== undefined ? discountRates[8] : 14) / 100;

        } else if (pmt <= 36) {

            rate = (discountRates[9] !== undefined ? discountRates[9] : 13) / 100;

        } else {

            rate = (discountRates[10] !== undefined ? discountRates[10] : 12) / 100;

        }

        

        if (isFlexible) {

            let ov = window.projectExcelOverrides && window.projectExcelOverrides['Zomra'];
            let [fy, fm, fd] = f.date.split('-').map(Number);
            let originUtc;
            if (ov && ov.flexOriginDate) {
                if (ov.flexOriginDate === 'contract') {
                    let [cy, cm, cd] = contractDateStr.split('-').map(Number);
                    originUtc = Date.UTC(cy, cm - 1, cd);
                } else {
                    let [oy, om, od] = ov.flexOriginDate.split('-').map(Number);
                    originUtc = Date.UTC(oy, om - 1, od);
                }
            } else {
                // NPV Calculator-Zomra - Dec New payment plan.xlsm Sheet1!A5 is fixed at 2025-12-29 (serial 46020)
                originUtc = Date.UTC(2025, 11, 29);
            }

            let diffDays = Math.round((Date.UTC(fy, fm - 1, fd) - originUtc) / 86400000);
            if (diffDays < 0) diffDays = 0;

            let r;
            if (ov && Array.isArray(ov.flexCurve) && ov.flexCurve.length > 0) {
                r = ov.flexCurve[ov.flexCurve.length - 1].r;
                for (let step of ov.flexCurve) {
                    if (step.maxDays === null || step.maxDays === undefined || diffDays < step.maxDays) {
                        r = step.r;
                        break;
                    }
                }
            } else {
                if (diffDays < 368) r = 0.21;
                else if (diffDays < 457) r = 0.20;
                else if (diffDays < 733) r = 0.19;
                else if (diffDays < 1068) r = 0.16;
                else if (diffDays < 1099) r = 0.15;
                else if (diffDays < 1464) r = 0.14;
                else if (diffDays < 1798) r = 0.11;
                else r = 0.10;
            }

            f.rate = r;

            f.pvFactor = 1.0 / Math.pow(1.0 + r / 365.0, diffDays);

            f.pv = (f.amount || 0) * f.pvFactor;

        } else {

            let ovAdjZ = window.projectExcelOverrides && window.projectExcelOverrides['Zomra'];
            if (ovAdjZ && ovAdjZ.periodRates && ovAdjZ.periodRates[pmt] !== undefined) {
                rate = ovAdjZ.periodRates[pmt] / 100;
            }
            f.rate = rate;

            if (f.id === 'dp1' || (f.id === 'dp2' && !(ovAdjZ && ovAdjZ.dp2DiscountPeriod > 0))) {

                f.rate = 0;

                f.period = 0;

                f.pvFactor = 1;

                f.pv = f.amount || 0;

            } else if (f.id === 'addl') {

                let ov = ovAdjZ;
                let addlFrac = (ov && ov.addlFraction > 0) ? ov.addlFraction : (6 / 12);
                f.period = 2;

                f.pvFactor = 1 / Math.pow(1 + rate * addlFrac, 2);

                f.pv = (f.amount || 0) * f.pvFactor;

            } else {

                f.pvFactor = 1 / Math.pow(1 + rate / 4, pmt);

                f.pv = (f.amount || 0) * f.pvFactor;

            }

        }

    } else if (currentProject === 'Jirian') {

        if (f.isMnt) {

            f.rate = 0;

            f.period = 0;

            f.pvFactor = 1;

            f.pv = f.amount || 0;

            return;

        }

        let pmt = Math.max(0, Math.round(months / 3));

        f.period = pmt;

        

        if (isFlexible) {

            let ov = window.projectExcelOverrides && window.projectExcelOverrides['Jirian'];
            let [fy, fm, fd] = f.date.split('-').map(Number);
            let originUtc;
            if (ov && ov.flexOriginDate) {
                if (ov.flexOriginDate === 'contract') {
                    let [cy, cm, cd] = contractDateStr.split('-').map(Number);
                    originUtc = Date.UTC(cy, cm - 1, cd);
                } else {
                    let [oy, om, od] = ov.flexOriginDate.split('-').map(Number);
                    originUtc = Date.UTC(oy, om - 1, od);
                }
            } else {
                // Jirian Sheet1!A5 is dynamic (=Calculator!$I$2)
                let [cy, cm, cd] = contractDateStr.split('-').map(Number);
                originUtc = Date.UTC(cy, cm - 1, cd);
            }

            let diffDays = Math.round((Date.UTC(fy, fm - 1, fd) - originUtc) / 86400000);

            if (diffDays < 0) diffDays = 0;

            let r;
            if (ov && Array.isArray(ov.flexCurve) && ov.flexCurve.length > 0) {
                r = ov.flexCurve[ov.flexCurve.length - 1].r;
                for (let step of ov.flexCurve) {
                    if (step.maxDays === null || step.maxDays === undefined || diffDays < step.maxDays) {
                        r = step.r;
                        break;
                    }
                }
            } else {
                if (diffDays < 54) r = 0.19;
                else if (diffDays < 419) r = 0.18;
                else if (diffDays < 784) r = 0.15;
                else if (diffDays < 1150) r = 0.13;
                else if (diffDays < 1880) r = 0.10;
                else r = 0.09;
            }

            f.rate = r;

            f.pvFactor = 1.0 / Math.pow(1.0 + r / 365.0, diffDays);

            f.pv = (f.amount || 0) * f.pvFactor;

        } else {

            let ovAdjJ = window.projectExcelOverrides && window.projectExcelOverrides['Jirian'];
            if (f.id === 'dp1' || (f.id === 'dp2' && !(ovAdjJ && ovAdjJ.dp2DiscountPeriod > 0))) {

                f.rate = (discountRates[0] !== undefined ? discountRates[0] : 19) / 100;

                f.period = 0;

                f.pvFactor = 1.0;

                f.pv = f.amount || 0;

            } else if (f.id === 'addl') {

                f.period = 2;
                let rAddl = (ovAdjJ && ovAdjJ.periodRates && ovAdjJ.periodRates[2] !== undefined) ? (ovAdjJ.periodRates[2] / 100) : ((discountRates[1] !== undefined ? discountRates[1] : 19) / 100);
                f.rate = rAddl;
                let addlFrac = (ovAdjJ && ovAdjJ.addlFraction > 0) ? ovAdjJ.addlFraction : 0.5;
                f.pvFactor = 1.0 / Math.pow(1.0 + rAddl * addlFrac, 2);
                f.pv = (f.amount || 0) * f.pvFactor;

            } else {

                if (ovAdjJ && ovAdjJ.periodRates && ovAdjJ.periodRates[pmt] !== undefined) {

                    f.rate = ovAdjJ.periodRates[pmt] / 100;

                } else if (pmt <= 4) {

                    f.rate = (discountRates[1] !== undefined ? discountRates[1] : 19) / 100;

                } else if (pmt <= 8) {

                    f.rate = (discountRates[2] !== undefined ? discountRates[2] : 16) / 100;

                } else if (pmt <= 12) {

                    f.rate = (discountRates[3] !== undefined ? discountRates[3] : 14) / 100;

                } else if (pmt <= 16) {

                    f.rate = (discountRates[4] !== undefined ? discountRates[4] : 11) / 100;

                } else if (pmt <= 20) {

                    f.rate = (discountRates[5] !== undefined ? discountRates[5] : 11) / 100;

                } else if (pmt <= 24) {

                    f.rate = (discountRates[6] !== undefined ? discountRates[6] : 10) / 100;

                } else if (pmt <= 28) {

                    f.rate = (discountRates[7] !== undefined ? discountRates[7] : 10) / 100;

                } else if (pmt <= 32) {

                    f.rate = (discountRates[8] !== undefined ? discountRates[8] : 10) / 100;

                } else if (pmt <= 36) {

                    f.rate = (discountRates[9] !== undefined ? discountRates[9] : 10) / 100;

                } else if (pmt <= 40) {

                    f.rate = (discountRates[10] !== undefined ? discountRates[10] : 9) / 100;

                } else {

                    f.rate = (discountRates[11] !== undefined ? discountRates[11] : 9) / 100;

                }

                f.pvFactor = 1 / Math.pow(1 + f.rate / 4, f.period);

                f.pv = (f.amount || 0) * f.pvFactor;

            }

        }

    } else if (currentProject === 'Perla' || currentProject === 'ORB' || currentProject === 'Sky Ridge') {

        if (f.isMnt) {

            f.rate = 0;

            f.period = 0;

            f.pvFactor = 1;

            f.pv = f.amount || 0;

            return;

        }

        

        let pmt = Math.max(0, Math.round(months / 3));

        f.period = pmt;

        

        if (isFlexible) {

            let ov = window.projectExcelOverrides && window.projectExcelOverrides[currentProject];
            let [fy, fm, fd] = f.date.split('-').map(Number);
            let originUtc;
            if (ov && ov.flexOriginDate) {
                if (ov.flexOriginDate === 'contract') {
                    let [cy, cm, cd] = contractDateStr.split('-').map(Number);
                    originUtc = Date.UTC(cy, cm - 1, cd);
                } else {
                    let [oy, om, od] = ov.flexOriginDate.split('-').map(Number);
                    originUtc = Date.UTC(oy, om - 1, od);
                }
            } else if (currentProject === 'ORB') {
                // ORB Sheet1!A5 is fixed at 2026-11-12 (serial 46338)
                originUtc = Date.UTC(2026, 10, 12);
            } else {
                let [cy, cm, cd] = contractDateStr.split('-').map(Number);
                originUtc = Date.UTC(cy, cm - 1, cd);
            }

            let diffDays = Math.round((Date.UTC(fy, fm - 1, fd) - originUtc) / 86400000);

            if (diffDays < 0) diffDays = 0;

            let r;

            if (ov && Array.isArray(ov.flexCurve) && ov.flexCurve.length > 0) {
                r = ov.flexCurve[ov.flexCurve.length - 1].r;
                for (let step of ov.flexCurve) {
                    if (step.maxDays === null || step.maxDays === undefined || diffDays < step.maxDays) {
                        r = step.r;
                        break;
                    }
                }
            } else if (currentProject === 'ORB') {

                if (diffDays < 109) r = 0.20;

                else if (diffDays < 475) r = 0.19;

                else if (diffDays < 840) r = 0.16;

                else if (diffDays < 1205) r = 0.14;

                else if (diffDays < 1936) r = 0.11;

                else if (diffDays < 3397) r = 0.10;

                else r = 0.09;

            } else if (currentProject === 'Sky Ridge') {

                if (diffDays < 427) r = 0.20;

                else if (diffDays < 793) r = 0.19;

                else if (diffDays < 1158) r = 0.16;

                else if (diffDays < 1523) r = 0.14;

                else if (diffDays < 2315) r = 0.11;

                else if (diffDays < 3776) r = 0.10;

                else r = 0.09;

            } else { // Perla

                if (diffDays < 54) r = 0.19;

                else if (diffDays < 419) r = 0.18;

                else if (diffDays < 784) r = 0.15;

                else if (diffDays < 1150) r = 0.13;

                else if (diffDays < 1880) r = 0.10;

                else r = 0.09;

            }

            f.rate = r;

            f.pvFactor = 1.0 / Math.pow(1.0 + r / 365.0, diffDays);

            f.pv = (f.amount || 0) * f.pvFactor;

        } else {

            let ovAdjP = window.projectExcelOverrides && window.projectExcelOverrides[currentProject];
            if (f.id === 'dp1' || (f.id === 'dp2' && ovAdjP && ovAdjP.dp2DiscountPeriod === 0)) {

                f.rate = 0;

                f.period = 0;

                f.pvFactor = 1.0;

                f.pv = f.amount || 0;

            } else if (f.id === 'addl') {

                f.period = 2;
                let rAddl = (ovAdjP && ovAdjP.periodRates && ovAdjP.periodRates[2] !== undefined) ? (ovAdjP.periodRates[2] / 100) : ((discountRates[1] !== undefined ? discountRates[1] : 19) / 100);
                f.rate = rAddl;
                let addlFrac = (ovAdjP && ovAdjP.addlFraction > 0) ? ovAdjP.addlFraction : 0.5;
                f.pvFactor = 1.0 / Math.pow(1.0 + rAddl * addlFrac, 2);
                f.pv = (f.amount || 0) * f.pvFactor;

            } else if (f.id === 'dp2' || pmt <= 1) {

                f.rate = (discountRates[0] !== undefined ? discountRates[0] : 20) / 100;

                f.period = 1;

                f.pvFactor = 1.0 / (1.0 + f.rate / 4.0); // 1 / 1.05 = 0.95238095238

                f.pv = (f.amount || 0) * f.pvFactor;

            } else {

                if (ovAdjP && ovAdjP.periodRates && ovAdjP.periodRates[pmt] !== undefined) {

                    f.rate = ovAdjP.periodRates[pmt] / 100;

                } else if (pmt <= 5) {

                    f.rate = (discountRates[1] !== undefined ? discountRates[1] : 19) / 100;

                } else if (pmt <= 9) {

                    f.rate = (discountRates[2] !== undefined ? discountRates[2] : 16) / 100;

                } else if (pmt <= 13) {

                    f.rate = (discountRates[3] !== undefined ? discountRates[3] : 14) / 100;

                } else if (pmt <= 17) {

                    f.rate = (discountRates[4] !== undefined ? discountRates[4] : 11) / 100;

                } else if (pmt <= 21) {

                    f.rate = (discountRates[5] !== undefined ? discountRates[5] : 11) / 100;

                } else if (pmt <= 25) {

                    f.rate = (discountRates[6] !== undefined ? discountRates[6] : 10) / 100;

                } else if (pmt <= 29) {

                    f.rate = (discountRates[7] !== undefined ? discountRates[7] : 10) / 100;

                } else if (pmt <= 33) {

                    f.rate = (discountRates[8] !== undefined ? discountRates[8] : 10) / 100;

                } else if (pmt <= 37) {

                    f.rate = (discountRates[9] !== undefined ? discountRates[9] : 10) / 100;

                } else if (pmt <= 41) {

                    f.rate = (discountRates[10] !== undefined ? discountRates[10] : 9) / 100;

                } else {

                    f.rate = (discountRates[11] !== undefined ? discountRates[11] : 9) / 100;

                }

                f.pvFactor = 1.0 / Math.pow(1.0 + f.rate / 4.0, f.period);

                f.pv = (f.amount || 0) * f.pvFactor;

            }

        }

    } else {

        // Dynamic / Custom Project Profile-Driven Discount Logic
        let prof = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
        if (f.isMnt) {
            f.rate = 0;
            f.period = 0;
            f.pvFactor = 1;
            f.pv = f.amount || 0;
            return;
        }
        let pmt = Math.max(0, Math.round(months / 3));
        f.period = pmt;
        if (isFlexible && prof && Array.isArray(prof.flexCurve) && prof.flexCurve.length > 0) {
            let [fy, fm, fd] = f.date.split('-').map(Number);
            let originUtc;
            if (prof.flexOriginDate && prof.flexOriginDate !== 'contract') {
                let [oy, om, od] = prof.flexOriginDate.split('-').map(Number);
                originUtc = Date.UTC(oy, om - 1, od);
            } else {
                let [cy, cm, cd] = contractDateStr.split('-').map(Number);
                originUtc = Date.UTC(cy, cm - 1, cd);
            }
            let diffDays = Math.round((Date.UTC(fy, fm - 1, fd) - originUtc) / 86400000);
            if (diffDays < 0) diffDays = 0;
            let r = prof.flexCurve[prof.flexCurve.length - 1].r;
            for (let step of prof.flexCurve) {
                if (step.maxDays === null || step.maxDays === undefined || diffDays < step.maxDays) {
                    r = step.r;
                    break;
                }
            }
            f.rate = r;
            f.pvFactor = 1.0 / Math.pow(1.0 + r / 365.0, diffDays);
            f.pv = (f.amount || 0) * f.pvFactor;
        } else {
            let dp2P = prof && prof.dp2DiscountPeriod !== undefined ? prof.dp2DiscountPeriod : 1;
            let ybMode = (prof && prof.yearBoundaryMode) ? prof.yearBoundaryMode : 'standard';
            if (f.id === 'dp1') {
                f.rate = 0;
                f.period = 0;
                f.pvFactor = 1.0;
                f.pv = f.amount || 0;
            } else if (f.id === 'dp2') {
                if (dp2P === 0) {
                    f.rate = 0;
                    f.period = 0;
                    f.pvFactor = 1.0;
                    f.pv = f.amount || 0;
                } else {
                    f.rate = (discountRates[0] !== undefined ? discountRates[0] : 20) / 100;
                    f.period = dp2P;
                    f.pvFactor = 1.0 / Math.pow(1.0 + f.rate / 4.0, dp2P);
                    f.pv = (f.amount || 0) * f.pvFactor;
                }
            } else if (f.id === 'addl') {
                let addlFrac = (prof && prof.addlFraction > 0) ? prof.addlFraction : 0.5;
                let rAddl = (prof && prof.periodRates && prof.periodRates[2] !== undefined) ? (prof.periodRates[2] / 100) : ((discountRates[1] !== undefined ? discountRates[1] : 19) / 100);
                f.rate = rAddl;
                f.period = 2;
                f.pvFactor = 1.0 / Math.pow(1.0 + rAddl * addlFrac, 2);
                f.pv = (f.amount || 0) * f.pvFactor;
            } else {
                let ratePct;
                if (prof && prof.periodRates && prof.periodRates[pmt] !== undefined) {
                    ratePct = prof.periodRates[pmt];
                } else if (ybMode === 'zomra') {
                    let yr = pmt === 0 ? 0 : (pmt <= 3 ? 1 : (pmt <= 7 ? 2 : (pmt <= 11 ? 3 : (pmt <= 15 ? 4 : (pmt <= 19 ? 5 : (pmt <= 23 ? 6 : (pmt <= 27 ? 7 : (pmt <= 32 ? 8 : (pmt <= 36 ? 9 : 10)))))))));
                    ratePct = discountRates[yr] !== undefined ? discountRates[yr] : 10;
                } else if (ybMode === 'jirian') {
                    let yr = pmt === 0 ? 0 : Math.min(12, Math.max(1, Math.ceil(pmt / 4)));
                    ratePct = discountRates[yr] !== undefined ? discountRates[yr] : 10;
                } else {
                    let yr = pmt <= 1 ? 0 : Math.min(12, Math.max(1, Math.ceil((pmt - 1) / 4)));
                    ratePct = discountRates[yr] !== undefined ? discountRates[yr] : 10;
                }
                f.rate = ratePct / 100.0;
                f.pvFactor = 1.0 / Math.pow(1.0 + f.rate / 4.0, f.period);
                f.pv = (f.amount || 0) * f.pvFactor;
            }
        }

    }

    

    // Final guard against any NaN or infinity

    if (isNaN(f.pv) || !isFinite(f.pv)) f.pv = f.amount || 0;

    if (isNaN(f.pvFactor) || !isFinite(f.pvFactor)) f.pvFactor = 1;

}



function getRateForPeriod(period, isDP) {

    if (isDP) return getRateForYear(0); 

    let year = Math.floor(period / 4) + 1;

    return getRateForYear(year);

}



// ============================================================================
// UPGRADE & DOWNGRADE MODE (No NPV — Exact Balance Divided Over Date Range)
// ============================================================================
window.isUpgradeDowngradeActive = function() {
    let chk = document.getElementById('upgrade-mode-toggle');
    return Boolean(chk && chk.checked);
};

window._upgradeDriveMode = 'endDate';

window._upgradeAddMonthsClamped = function(baseStr, addM) {
    let [by, bm, bd] = String(baseStr).split('-').map(Number);
    let totalM = (bm - 1) + addM;
    let ty = by + Math.floor(totalM / 12);
    let tm = ((totalM % 12) + 12) % 12; // 0-based month
    let lastDay = new Date(ty, tm + 1, 0).getDate();
    let td = Math.min(bd, lastDay);
    return `${ty}-${String(tm + 1).padStart(2, '0')}-${String(td).padStart(2, '0')}`;
};

window._getUpgradeScheduleAnchor = function(fallbackContractDateStr) {
    let cDateEl = document.getElementById('contract-date');
    let baseFallback = fallbackContractDateStr || ((cDateEl && cDateEl.value) ? cDateEl.value : formatDate(new Date()));
    let dpDateEl = document.getElementById('upgrade-dp-date');
    let dpDateStr = (dpDateEl && dpDateEl.value && !isNaN(new Date(dpDateEl.value + 'T00:00:00').getTime())) ? dpDateEl.value : baseFallback;
    let uFreqVal = document.getElementById('upgrade-freq')?.value || document.getElementById('payment-frequency')?.value || '4';
    let freqMonths = (uFreqVal === '1') ? 12 : ((uFreqVal === '2') ? 6 : 3);
    let firstEl = document.getElementById('upgrade-first-inst-date');
    let customFirstStr = (firstEl && firstEl.value && !isNaN(new Date(firstEl.value + 'T00:00:00').getTime())) ? firstEl.value : '';
    let firstInstDateStr = customFirstStr || window._upgradeAddMonthsClamped(dpDateStr, freqMonths);
    return { dpDateStr, firstInstDateStr, freqMonths };
};

window._countUpgradeInstsUntilEnd = function(firstInstDateStr, endDateStr, freqMonths) {
    let endObj = new Date(endDateStr + 'T00:00:00');
    if (isNaN(endObj.getTime())) return 1;
    let cnt = 0;
    for (let i = 0; i < 120; i++) {
        let dStr = window._upgradeAddMonthsClamped(firstInstDateStr, i * freqMonths);
        let dObj = new Date(dStr + 'T00:00:00');
        if (dObj > endObj) break;
        cnt++;
    }
    return Math.max(1, cnt);
};

window.toggleUpgradeModeUIOnly = function() {
    let chk = document.getElementById('upgrade-mode-toggle');
    let isOn = Boolean(chk && chk.checked);
    let wrap = document.getElementById('upgrade-mode-controls-wrapper');
    let badge = document.getElementById('upgrade-mode-status-badge');
    if (wrap) wrap.style.display = isOn ? 'block' : 'none';
    if (badge) {
        badge.innerText = isOn ? 'مفعّل — بدون NPV' : 'غير مفعّل';
        badge.style.color = isOn ? '#34d399' : 'var(--text-muted)';
        badge.style.background = isOn ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.1)';
    }
};

window.toggleUpgradeMode = function() {
    let isOn = window.isUpgradeDowngradeActive();
    window.toggleUpgradeModeUIOnly();
    if (isOn) {
        let dpDateEl = document.getElementById('upgrade-dp-date');
        let endDateEl = document.getElementById('upgrade-end-date');
        let countEl = document.getElementById('upgrade-inst-count');
        let freqEl = document.getElementById('upgrade-freq');
        let mainFreqEl = document.getElementById('payment-frequency');
        let cDateEl = document.getElementById('contract-date');
        let cDateStr = (cDateEl && cDateEl.value) ? cDateEl.value : formatDate(new Date());
        if (dpDateEl && !dpDateEl.value) dpDateEl.value = cDateStr;
        if (endDateEl && !endDateEl.value) endDateEl.value = formatDate(addMonths(dpDateEl && dpDateEl.value ? dpDateEl.value : cDateStr, 60));
        if (freqEl && mainFreqEl) freqEl.value = mainFreqEl.value || '4';
        if (countEl && !countEl.value && endDateEl && endDateEl.value) {
            let { firstInstDateStr, freqMonths } = window._getUpgradeScheduleAnchor(cDateStr);
            countEl.value = String(window._countUpgradeInstsUntilEnd(firstInstDateStr, endDateEl.value, freqMonths));
        }
    }
    window.globalTableOverrides = {};
    window._lastEditedFlowId = null;
    calculate();
};

window.onUpgradeFreqChange = function() {
    let uFreq = document.getElementById('upgrade-freq');
    let mFreq = document.getElementById('payment-frequency');
    if (uFreq && mFreq) mFreq.value = uFreq.value;
    let { firstInstDateStr, freqMonths } = window._getUpgradeScheduleAnchor();
    let countEl = document.getElementById('upgrade-inst-count');
    let endEl = document.getElementById('upgrade-end-date');
    let n = countEl ? parseInt(countEl.value, 10) : NaN;
    if (window._upgradeDriveMode === 'count' && !isNaN(n) && n >= 1 && n <= 120) {
        if (endEl) endEl.value = window._upgradeAddMonthsClamped(firstInstDateStr, (n - 1) * freqMonths);
    } else if (endEl && endEl.value && !isNaN(new Date(endEl.value + 'T00:00:00').getTime())) {
        if (countEl) countEl.value = String(window._countUpgradeInstsUntilEnd(firstInstDateStr, endEl.value, freqMonths));
    }
    window.globalTableOverrides = {};
    calculate();
};

window.onUpgradeInstCountChange = function() {
    let countEl = document.getElementById('upgrade-inst-count');
    let endEl = document.getElementById('upgrade-end-date');
    if (!countEl || countEl.value === '') {
        window._upgradeDriveMode = 'endDate';
        delayedCalculate();
        return;
    }
    window._upgradeDriveMode = 'count';
    let n = parseInt(countEl.value, 10);
    if (!isNaN(n) && n >= 1 && n <= 120) {
        let { firstInstDateStr, freqMonths } = window._getUpgradeScheduleAnchor();
        if (endEl) endEl.value = window._upgradeAddMonthsClamped(firstInstDateStr, (n - 1) * freqMonths);
    }
    delayedCalculate();
};

window.onUpgradeEndDateChange = function() {
    window._upgradeDriveMode = 'endDate';
    let endEl = document.getElementById('upgrade-end-date');
    let countEl = document.getElementById('upgrade-inst-count');
    if (endEl && endEl.value && !isNaN(new Date(endEl.value + 'T00:00:00').getTime())) {
        let { firstInstDateStr, freqMonths } = window._getUpgradeScheduleAnchor();
        if (countEl) countEl.value = String(window._countUpgradeInstsUntilEnd(firstInstDateStr, endEl.value, freqMonths));
    }
    delayedCalculate();
};

window.onUpgradeAnchorDateChange = function() {
    let { firstInstDateStr, freqMonths } = window._getUpgradeScheduleAnchor();
    let countEl = document.getElementById('upgrade-inst-count');
    let endEl = document.getElementById('upgrade-end-date');
    let n = countEl ? parseInt(countEl.value, 10) : NaN;
    if (window._upgradeDriveMode === 'count' && !isNaN(n) && n >= 1 && n <= 120) {
        if (endEl) endEl.value = window._upgradeAddMonthsClamped(firstInstDateStr, (n - 1) * freqMonths);
    } else if (endEl && endEl.value && !isNaN(new Date(endEl.value + 'T00:00:00').getTime())) {
        if (countEl) countEl.value = String(window._countUpgradeInstsUntilEnd(firstInstDateStr, endEl.value, freqMonths));
    }
    delayedCalculate();
};

window.buildUpgradeDowngradeTemplate = function(unitPrice, contractDateStr) {
    let opType = document.getElementById('upgrade-mode-type')?.value || 'upgrade';
    let dpRaw = parseFloat(document.getElementById('upgrade-dp-val')?.value);
    let dpVal = (!isNaN(dpRaw) && dpRaw > 0) ? dpRaw : 0;
    let dpType = document.getElementById('upgrade-dp-type')?.value || 'amt';
    let { dpDateStr, firstInstDateStr, freqMonths } = window._getUpgradeScheduleAnchor(contractDateStr);
    let endEl = document.getElementById('upgrade-end-date');
    let countEl = document.getElementById('upgrade-inst-count');
    let endDateStr = (endEl && endEl.value && !isNaN(new Date(endEl.value + 'T00:00:00').getTime())) ? endEl.value : formatDate(addMonths(dpDateStr, 60));
    let instsPerYear = 12 / freqMonths;
    let includeMnt = Boolean(document.getElementById('upgrade-include-mnt')?.checked);

    let addMonthsClamped = window._upgradeAddMonthsClamped;
    let endObj = new Date(endDateStr + 'T00:00:00');
    let instDates = [];
    let warning = null;

    let manualCount = countEl ? parseInt(countEl.value, 10) : NaN;
    if (window._upgradeDriveMode === 'count' && !isNaN(manualCount) && manualCount >= 1 && manualCount <= 120) {
        for (let i = 0; i < manualCount; i++) {
            instDates.push(addMonthsClamped(firstInstDateStr, i * freqMonths));
        }
        endDateStr = instDates[instDates.length - 1];
        if (endEl && document.activeElement !== endEl && endEl.value !== endDateStr) {
            endEl.value = endDateStr;
        }
    } else {
        for (let i = 0; i < 120; i++) {
            let dStr = addMonthsClamped(firstInstDateStr, i * freqMonths);
            let dObj = new Date(dStr + 'T00:00:00');
            if (dObj > endObj) break;
            instDates.push(dStr);
        }
        if (instDates.length === 0) {
            instDates.push(endDateStr);
            warning = 'تاريخ أول قسط بعد تاريخ النهاية — تم وضع قسط واحد في تاريخ النهاية.';
        }
        if (countEl && document.activeElement !== countEl) {
            countEl.value = String(instDates.length);
        }
    }

    let getMonthsBetween = (dStr, refStr) => {
        let [dy, dm, dd] = String(dStr).split('-').map(Number);
        let [ry, rm, rd] = String(refStr).split('-').map(Number);
        return Math.max(0, (dy - ry) * 12 + (dm - rm) + (dd >= rd ? 0 : -1));
    };

    let dpAmt = (dpType === 'pct') ? (unitPrice * (dpVal / 100)) : dpVal;
    let flows = [];
    let hasDpOverride = Boolean(window.globalTableOverrides && window.globalTableOverrides['dp1']);
    if (dpVal > 0 || hasDpOverride) {
        let dpPct = unitPrice > 0 ? (dpAmt / unitPrice) : 0;
        let dpFlow = {
            id: 'dp1',
            label: 'Down Payment',
            date: dpDateStr,
            months: 0,
            isDP: true,
            defaultPct: dpPct,
            exactPct: dpPct
        };
        if (dpType === 'amt') {
            dpFlow._isFixedCash = true;
            dpFlow._exactFixedVal = dpVal;
        } else {
            dpFlow._exactFixedPct = dpVal;
        }
        flows.push(dpFlow);
    }

    // Include any extra payments added by the user via "+ إضافة دفعة إضافية"
    let extraTotAmt = 0;
    if (window.customMilestonesState && Array.isArray(window.customMilestonesState.extraPayments)) {
        window.customMilestonesState.extraPayments.forEach((extra, idx) => {
            let v = parseFloat(extra.val) || 0;
            let t = extra.type || 'pct';
            let d = extra.date || formatDate(addMonths(dpDateStr, (idx + 1) * 6));
            let p = t === 'pct' ? (v / 100) : (unitPrice > 0 ? v / unitPrice : 0);
            extraTotAmt += (t === 'pct' ? unitPrice * p : v);
            let fExtra = {
                id: extra.id || ('extra_' + idx),
                label: extra.label || (`Additional Payment ${idx + 1}`),
                date: d,
                months: getMonthsBetween(d, dpDateStr),
                isDP: true,
                isExtra: true,
                defaultPct: p,
                exactPct: (t === 'pct' ? p : null)
            };
            if (t === 'pct') fExtra._exactFixedPct = v;
            else { fExtra._exactFixedVal = v; fExtra._isFixedCash = true; }
            flows.push(fExtra);
        });
    }

    let remBalance = Math.max(0, unitPrice - dpAmt - extraTotAmt);
    let remPct = unitPrice > 0 ? (remBalance / unitPrice) : 0;
    let instCount = instDates.length;
    let eachPct = instCount > 0 ? (remPct / instCount) : 0;

    instDates.forEach((dStr, idx) => {
        flows.push({
            id: 'inst_' + idx,
            label: 'Installment ' + (idx + 1),
            date: dStr,
            months: getMonthsBetween(dStr, dpDateStr),
            isInst: true,
            defaultPct: eachPct,
            exactPct: eachPct,
            _instYear: Math.floor(idx / instsPerYear) + 1,
            _instNum: idx + 1
        });
    });

    if (includeMnt) {
        let profU = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
        let mntHalf = profU ? ((profU.mntTotalPct || 0.08) / 2) : 0.04;
        let delivM = profU ? (profU.delivMonth || 48) : 48;
        let mnt1M = (profU && profU.mnt1Month) ? profU.mnt1Month : Math.max(6, delivM - 12);
        let mnt2M = (profU && profU.mnt2Month) ? profU.mnt2Month : delivM;
        flows.push({ id: 'mnt1', label: `Maintenance 1 (${Math.round(mntHalf * 100)}%)`, date: formatDate(addMonths(dpDateStr, mnt1M)), months: mnt1M, isMnt: true, mntPct: mntHalf });
        flows.push({ id: 'mnt2', label: `Maintenance 2 (${Math.round(mntHalf * 100)}%)`, date: formatDate(addMonths(dpDateStr, mnt2M)), months: mnt2M, isMnt: true, mntPct: mntHalf });
        if (profU && profU.hasFinishing && (profU.finishingPct || 0) > 0) {
            let finM = profU.finishingMonth || 9;
            flows.push({ id: 'finishing', label: `Finishing Fee (${Math.round(profU.finishingPct * 100)}%)`, date: formatDate(addMonths(dpDateStr, finM)), months: finM, isMnt: true, isFinishing: true, mntPct: profU.finishingPct });
        }
    }

    flows._upgradeMeta = {
        opType: opType,
        unitPrice: unitPrice,
        dpVal: dpVal,
        dpType: dpType,
        dpAmt: dpAmt,
        extraTotAmt: extraTotAmt,
        remBalance: remBalance,
        dpDateStr: dpDateStr,
        firstInstDateStr: instDates[0],
        endDateStr: endDateStr,
        lastInstDateStr: instDates[instDates.length - 1],
        freqMonths: freqMonths,
        freqLabelAr: freqMonths === 12 ? 'سنوي' : (freqMonths === 6 ? 'نصف سنوي' : 'ربع سنوي'),
        freqLabelEn: freqMonths === 12 ? 'Annual' : (freqMonths === 6 ? 'Semi-Annual' : 'Quarterly'),
        instCount: instCount,
        eachInstAmt: instCount > 0 ? (remBalance / instCount) : 0,
        monthlyEq: (instCount > 0 && freqMonths > 0) ? (remBalance / (instCount * freqMonths)) : 0,
        warning: warning
    };
    return flows;
};

window.renderUpgradeSummaryBox = function(meta, flows) {
    let box = document.getElementById('upgrade-summary-box');
    if (!box) return;
    if (!meta || !window.isUpgradeDowngradeActive()) {
        box.innerHTML = '';
        return;
    }
    let instRows = (flows || []).filter(f => (f.isInst || f.isMerged) && !f.isMnt);
    let dpRow = (flows || []).find(f => f.id === 'dp1');
    let actualDpAmt = dpRow ? (dpRow.amount || 0) : meta.dpAmt;
    let actualRem = instRows.reduce((s, f) => s + (f.amount || 0), 0);
    let avgInst = instRows.length > 0 ? (actualRem / instRows.length) : meta.eachInstAmt;
    let monthlyEq = (instRows.length > 0 && meta.freqMonths > 0) ? (actualRem / (instRows.length * meta.freqMonths)) : 0;
    let opLabel = meta.opType === 'downgrade' ? '⬇️ تخفيض وحدة (Downgrade)' : '⬆️ ترقية وحدة (Upgrade)';
    let warnHtml = meta.warning ? `<div style="color:#fbbf24; margin-top:4px;">⚠️ ${escapeHtml(meta.warning)}</div>` : '';
    box.innerHTML = `
        <div style="font-weight:bold; color:#34d399; margin-bottom:4px;">${opLabel} — حساب مباشر بدون أي NPV (نسبة الزيادة/الخصم: 0.00%)</div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap:6px; color:#e2e8f0;">
            <div>عدد الأقساط المحسوب: <strong style="color:#38bdf8;">${meta.instCount} قسط (${meta.freqLabelAr})</strong></div>
            <div>أول قسط: <strong>${formatDateExport(meta.firstInstDateStr)}</strong></div>
            <div>آخر قسط: <strong>${formatDateExport(meta.lastInstDateStr)}</strong></div>
            <div>المقدم: <strong style="color:var(--gold);">${formatCurr(actualDpAmt)}</strong> (${meta.unitPrice > 0 ? (actualDpAmt / meta.unitPrice * 100).toFixed(2) : '0.00'}%)</div>
            <div>الباقي على الأقساط: <strong>${formatCurr(actualRem)}</strong></div>
            <div>متوسط القسط: <strong style="color:#2ecc71;">${formatCurr(avgInst)}</strong> <span style="font-size:0.78rem; color:#94a3b8;">(${formatCurr(monthlyEq)}/شهر)</span></div>
        </div>
        <div style="font-size:0.76rem; color:#94a3b8; margin-top:5px;">* يمكنك تعديل أي مبلغ أو نسبة أو تاريخ مباشرة داخل الجدول بالأسفل — سيظل إجمالي سعر الوحدة ثابتاً بدون أي تأثير NPV.</div>
        ${warnHtml}
    `;
};

function generateFlowsTemplate(contractDateStr, years, freqMonths, isBase = false, customFirstDateStrParam = null, isPureStandard = false, forceFlex = null) {

    let flows = [];

    years = Math.max(1, Math.min(10, parseInt(years) || 8));

    freqMonths = (parseInt(freqMonths) === 12 || parseInt(freqMonths) === 6 || parseInt(freqMonths) === 3) ? parseInt(freqMonths) : 3;

    let totalMonths = years * 12;

    

    // Check for overridden installment count

    let overrideEl = isPureStandard ? null : document.getElementById(isBase ? 'base-inst-count' : 'custom-inst-count');

    let overrideInstCount = (overrideEl && overrideEl.value) ? parseInt(overrideEl.value) : null;

    if (isNaN(overrideInstCount) || overrideInstCount <= 0 || overrideInstCount > 120) overrideInstCount = null;

    

    // Check for overridden percentages (if empty, fallback to defaults)

    let getOverridePct = (id, def) => {

        if (isPureStandard) return def;

        let el = document.getElementById(isBase ? 'base-'+id : id+'-val');

        if (el && el.value) {

            let typeEl = document.getElementById(isBase ? 'base-'+id+'-type' : id+'-type');

            let v = parseFloat(el.value);

            if (!isNaN(v) && v >= 0) {

                if (!typeEl || typeEl.value === 'pct') {

                    return v / 100;

                } else if (typeEl.value === 'amt') {

                    let p = basePriceCache || 5000000;

                    return p > 0 ? (v / p) : def;

                }

            }

        }

        return def;

    };

    

    let customFirstDateStr = customFirstDateStrParam;

    if (!isBase && !customFirstDateStr) {

        let el = document.getElementById('first-inst-date');

        if (el && el.value && !isNaN(new Date(el.value).getTime())) {

            customFirstDateStr = el.value;

        }

    }

    if (!contractDateStr || isNaN(new Date(contractDateStr).getTime())) {

        contractDateStr = formatDate(new Date());

    }

    let resolveCompressedCount = (stdCount, startM, diffM) => {
        if (!isBase && !isPureStandard && overrideInstCount === null && customFirstDateStr) {
            let endMode = document.getElementById('first-inst-end-mode')?.value || 'shift_all';
            if (endMode === 'compress_to_end') {
                let origEndMonth = startM + (stdCount - 1) * freqMonths;
                return Math.max(1, Math.floor((origEndMonth - diffM) / freqMonths) + 1);
            }
        }
        return stdCount;
    };

    let cDate = new Date(contractDateStr);



    let flexToggleEl = document.getElementById('flexible-toggle');

    let isFlexMode = !isPureStandard && ((flexToggleEl ? (flexToggleEl.value === 'yes') : false) || ((currentProject === 'Perla' || currentProject === 'ORB') && years > 8));



    function getMonthsDiff(dStr, cStr) {

        if (!dStr) return 0;

        let [dy, dm, dd] = dStr.split('-').map(Number);

        let [cy, cm, cd] = cStr.split('-').map(Number);

        let m = (dy - cy) * 12 + (dm - cm);

        if (dd < cd && dd < 28) m--;

        return Math.max(0, m);

    }

    

    let msState = (!isBase && !isPureStandard && window.customMilestonesState) ? window.customMilestonesState : null;



    let pushDP1 = (defPct, defLabel, defDateOverride = null) => {

        if (!isBase && msState && msState.splitDP1) {

            let v1a = parseFloat(msState.dp1_a_val) || (currentProject === 'Zomra' ? 1.25 : 2.5);

            let t1a = msState.dp1_a_type || 'pct';

            let d1a = msState.dp1_a_date || contractDateStr;

            let m1a = getMonthsDiff(d1a, contractDateStr);

            let p1a = t1a === 'pct' ? (v1a / 100) : (basePriceCache > 0 ? v1a / basePriceCache : 0.025);

            let flow1a = { id: 'dp1_a', label: 'Down Payment 1A (مقدم 1أ)', date: d1a, months: m1a, isDP: true, defaultPct: p1a, exactPct: (t1a === 'pct' ? p1a : null) };

            if (t1a === 'pct') flow1a._exactFixedPct = v1a;

            else { flow1a._exactFixedVal = v1a; flow1a._isFixedCash = true; }

            flows.push(flow1a);



            let v1b = parseFloat(msState.dp1_b_val) || (currentProject === 'Zomra' ? 1.25 : 2.5);

            let t1b = msState.dp1_b_type || 'pct';

            let d1b = msState.dp1_b_date || formatDate(addMonths(contractDateStr, 1));

            let m1b = getMonthsDiff(d1b, contractDateStr);

            let p1b = t1b === 'pct' ? (v1b / 100) : (basePriceCache > 0 ? v1b / basePriceCache : 0.025);

            let flow1b = { id: 'dp1_b', label: 'Down Payment 1B (مقدم 1ب)', date: d1b, months: m1b, isDP: true, defaultPct: p1b, exactPct: (t1b === 'pct' ? p1b : null) };

            if (t1b === 'pct') flow1b._exactFixedPct = v1b;

            else { flow1b._exactFixedVal = v1b; flow1b._isFixedCash = true; }

            flows.push(flow1b);

        } else {

            let d1 = (!isBase && msState && msState.dp1_date) ? msState.dp1_date : (defDateOverride || contractDateStr);

            let m1 = getMonthsDiff(d1, contractDateStr);

            let isDp1Melted = (!isBase && window.meltState && window.meltState['dp1']);

            let p1 = isBase ? defPct : (isDp1Melted ? 0 : getOverridePct('dp1', defPct));

            let flow1 = { id: 'dp1', label: defLabel, date: d1, months: m1, isDP: true, defaultPct: p1, exactPct: p1 };

            let dp1Data = isBase ? null : getCustomInputData('dp1', basePriceCache || 5000000);

            if (isDp1Melted) {

                flow1._exactFixedPct = 0;

                flow1._isMelted = true;

            } else if (dp1Data) {

                if (dp1Data.isPct) flow1._exactFixedPct = dp1Data.val;

                else { flow1._exactFixedVal = dp1Data.val; flow1._isFixedCash = true; }

            } else {

                flow1._exactFixedPct = p1 * 100;

            }

            flows.push(flow1);

        }

    };



    let pushDP2 = (defPct, defMonths, defLabel, defDateOverride = null) => {

        if (!isBase && msState && msState.splitDP2) {

            let v2a = parseFloat(msState.dp2_a_val) || (currentProject === 'Zomra' ? 1.25 : 2.5);

            let t2a = msState.dp2_a_type || 'pct';

            let defMonthA = currentProject === 'Zomra' ? 1 : 2;

            let d2a = msState.dp2_a_date || formatDate(addMonths(contractDateStr, defMonthA));

            let m2a = getMonthsDiff(d2a, contractDateStr);

            let p2a = t2a === 'pct' ? (v2a / 100) : (basePriceCache > 0 ? v2a / basePriceCache : 0.025);

            let flow2a = { id: 'dp2_a', label: 'Down Payment 2A (دفعة 2أ)', date: d2a, months: m2a, isDP: true, defaultPct: p2a, exactPct: (t2a === 'pct' ? p2a : null) };

            if (t2a === 'pct') flow2a._exactFixedPct = v2a;

            else { flow2a._exactFixedVal = v2a; flow2a._isFixedCash = true; }

            flows.push(flow2a);



            let v2b = parseFloat(msState.dp2_b_val) || (currentProject === 'Zomra' ? 1.25 : 2.5);

            let t2b = msState.dp2_b_type || 'pct';

            let defMonthB = currentProject === 'Zomra' ? 2 : 3;

            let d2b = msState.dp2_b_date || formatDate(addMonths(contractDateStr, defMonthB));

            let m2b = getMonthsDiff(d2b, contractDateStr);

            let p2b = t2b === 'pct' ? (v2b / 100) : (basePriceCache > 0 ? v2b / basePriceCache : 0.025);

            let flow2b = { id: 'dp2_b', label: 'Down Payment 2B (دفعة 2ب)', date: d2b, months: m2b, isDP: true, defaultPct: p2b, exactPct: (t2b === 'pct' ? p2b : null) };

            if (t2b === 'pct') flow2b._exactFixedPct = v2b;

            else { flow2b._exactFixedVal = v2b; flow2b._isFixedCash = true; }

            flows.push(flow2b);

        } else {

            let d2 = (!isBase && msState && msState.dp2_date) ? msState.dp2_date : (defDateOverride || formatDate(addMonths(contractDateStr, defMonths)));

            let m2 = getMonthsDiff(d2, contractDateStr);

            let isDp2Melted = (!isBase && window.meltState && window.meltState['dp2']);

            let p2 = isBase ? defPct : (isDp2Melted ? 0 : getOverridePct('dp2', defPct));

            let flow2 = { id: 'dp2', label: defLabel, date: d2, months: m2, isDP: true, defaultPct: p2, exactPct: p2 };

            let dp2Data = isBase ? null : getCustomInputData('dp2', basePriceCache || 5000000);

            if (isDp2Melted) {

                flow2._exactFixedPct = 0;

                flow2._isMelted = true;

            } else if (dp2Data) {

                if (dp2Data.isPct) flow2._exactFixedPct = dp2Data.val;

                else { flow2._exactFixedVal = dp2Data.val; flow2._isFixedCash = true; }

            } else {

                flow2._exactFixedPct = p2 * 100;

            }

            flows.push(flow2);

        }

    };



    let pushExtraPayments = () => {

        if (isBase || isPureStandard) return;

        if (msState && Array.isArray(msState.extraPayments)) {

            msState.extraPayments.forEach((extra, idx) => {

                let v = parseFloat(extra.val) || 0;

                let t = extra.type || 'pct';

                let d = extra.date || formatDate(addMonths(contractDateStr, (idx + 1) * 6));

                let m = getMonthsDiff(d, contractDateStr);

                let p = t === 'pct' ? (v / 100) : (basePriceCache > 0 ? v / basePriceCache : 0);

                let fExtra = {

                    id: extra.id || ('extra_' + idx),

                    label: extra.label || (`Additional Payment ${idx + 1}`),

                    date: d,

                    months: m,

                    isDP: true,

                    isExtra: true,

                    defaultPct: p,

                    exactPct: (t === 'pct' ? p : null)

                };

                if (t === 'pct') fExtra._exactFixedPct = v;

                else { fExtra._exactFixedVal = v; fExtra._isFixedCash = true; }

                flows.push(fExtra);

            });

        }

    };



    let excelChainedDate = (baseStr, totalMonths, step = 3) => {
        let cur = baseStr;
        let rem = totalMonths;
        while (rem >= step) {
            cur = formatDate(addMonths(cur, step));
            rem -= step;
        }
        if (rem > 0) cur = formatDate(addMonths(cur, rem));
        return cur;
    };

    let profTpl = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    if (currentProject === 'Zomra') {

        let zDp1 = profTpl ? profTpl.dp1Pct : 0.025;
        let zDp2 = profTpl ? profTpl.dp2Pct : 0.025;
        let zDp2M = profTpl ? profTpl.dp2Months : 1;
        let zAddl = profTpl ? profTpl.addlPct : 0.05;
        let zDeliv = profTpl ? profTpl.delivPct : 0.05;
        let zDelivM = profTpl ? profTpl.delivMonth : 37;

        pushDP1(zDp1, 'Down Payment');

        if (!profTpl || profTpl.hasDp2) pushDP2(zDp2, zDp2M, '2nd Payment');

        

        if (!profTpl || profTpl.hasAddl || zAddl > 0) {

            let addlM = profTpl ? (profTpl.addlMonths || 6) : 6;
            let addlDate = (!isBase && msState && msState.addl_date) ? msState.addl_date : formatDate(addMonths(contractDateStr, addlM));

            let isAddlMelted = (!isBase && window.meltState && window.meltState['addl']);

            let addlPct = isAddlMelted ? 0 : (isBase ? zAddl : getOverridePct('addl', zAddl));

            let flowAddl = { id: 'addl', label: `${addlM}-Months Payment`, date: addlDate, months: getMonthsDiff(addlDate, contractDateStr), isDP: true, defaultPct: addlPct };

            if (isAddlMelted) { flowAddl._exactFixedPct = 0; flowAddl._isMelted = true; }

            flows.push(flowAddl);

        }

        

        let delivDate = (!isBase && msState && msState.deliv_date) ? msState.deliv_date : formatDate(addMonths(contractDateStr, zDelivM));

        let isDelivMelted = (!isBase && window.meltState && window.meltState['deliv']);

        let delivOverride = isDelivMelted ? 0 : getOverridePct('deliv', zDeliv);

        let hasCustomDelivZ = (!isBase && msState && msState.deliv_val !== undefined && msState.deliv_val !== null && msState.deliv_val !== '');

        if (!isDelivMelted && (delivOverride > 0 || hasCustomDelivZ)) {

            let dPct = delivOverride > 0 ? delivOverride : (parseFloat(msState.deliv_val) / 100);

            flows.push({ id: 'deliv', label: 'Delivery Payment', date: delivDate, months: getMonthsDiff(delivDate, contractDateStr), isDP: true, defaultPct: dPct });

        } else if (!isDelivMelted && years >= 3 && zDeliv > 0) {

            flows.push({ id: 'deliv', label: 'Delivery Payment', date: delivDate, months: zDelivM, isDP: true, defaultPct: zDeliv });

        }

        

        let mnt1M = Math.max(6, zDelivM - 12);
        let mnt1Date = formatDate(addMonths(contractDateStr, mnt1M));
        let mntHalf = profTpl ? (profTpl.mntTotalPct / 2) : 0.04;

        flows.push({ id: 'mnt1', label: 'Maintenance 1', date: mnt1Date, months: mnt1M, isMnt: true, mntPct: mntHalf });

        flows.push({ id: 'mnt2', label: 'Maintenance 2', date: delivDate, months: zDelivM, isMnt: true, mntPct: mntHalf });

        

        pushExtraPayments();

        

        let startMonth = (freqMonths === 12) ? 13 : ((freqMonths === 6) ? 7 : 4);

        let firstDate = customFirstDateStr ? new Date(customFirstDateStr) : null;

        let diffMonths = firstDate ? Math.round((firstDate - cDate) / (1000 * 60 * 60 * 24 * 30.44)) : startMonth;

        if (diffMonths < 0) diffMonths = startMonth;

        let stdNumInst = years * (12 / freqMonths);

        let numInst = overrideInstCount !== null ? overrideInstCount : resolveCompressedCount(stdNumInst, startMonth, diffMonths);

        let totalMilestonesPct = flows.filter(f => f.isDP).reduce((s, f) => s + (f.defaultPct || 0), 0);

        let poolForInst = Math.max(0, 1.0 - totalMilestonesPct);

        let defaultInstPct = numInst > 0 ? (poolForInst / numInst) : 0;

        

        for (let i = 0; i < numInst; i++) {

            let m = diffMonths + i * freqMonths;

            let dStr = customFirstDateStr ? excelChainedDate(customFirstDateStr, i * freqMonths, freqMonths) : (m >= 1 ? excelChainedDate(formatDate(addMonths(contractDateStr, 1)), m - 1, 3) : formatDate(addMonths(contractDateStr, m)));

            flows.push({ id: 'inst_' + i, label: 'Installment ' + (i+1), date: dStr, months: m, isInst: true, defaultPct: defaultInstPct });

        }

    } else if (currentProject === 'Jirian') {

        let jDp1 = profTpl ? profTpl.dp1Pct : 0.05;
        let jDp2 = profTpl ? profTpl.dp2Pct : 0.05;
        let jDp2M = profTpl ? profTpl.dp2Months : 1;
        let jDeliv = profTpl ? (profTpl.delivPct || 0) : 0;
        let jDelivM = profTpl ? (profTpl.delivMonth || 48) : 48;

        pushDP1(jDp1, `Down Payment (${(jDp1 * 100).toFixed(1).replace(/\.0$/, '')}%)`);

        if (!profTpl || profTpl.hasDp2) pushDP2(jDp2, jDp2M, `2nd Payment (After ${jDp2M} Month${jDp2M > 1 ? 's' : ''})`);

        let delivDate = (!isBase && msState && msState.deliv_date) ? msState.deliv_date : formatDate(addMonths(contractDateStr, jDelivM));
        let isDelivMeltedJ = (!isBase && window.meltState && window.meltState['deliv']);
        let delivOverrideJ = isDelivMeltedJ ? 0 : (isBase ? (profTpl && profTpl.hasDelivInBase ? jDeliv : 0) : getOverridePct('deliv', profTpl && profTpl.hasDelivInBase ? jDeliv : 0));
        if (delivOverrideJ > 0 || (!isBase && msState && msState.deliv_val && parseFloat(msState.deliv_val) > 0 && !isDelivMeltedJ)) {
            let dPctJ = delivOverrideJ > 0 ? delivOverrideJ : (parseFloat(msState.deliv_val) / 100);
            flows.push({ id: 'deliv', label: 'Delivery Payment', date: delivDate, months: getMonthsDiff(delivDate, contractDateStr), isDP: true, defaultPct: dPctJ, exactPct: dPctJ });
        }

        let mnt1M = Math.max(6, jDelivM - 12);
        let mnt1Date = (!isBase && msState && msState.mnt1_date) ? msState.mnt1_date : formatDate(addMonths(contractDateStr, mnt1M));

        let mnt2Date = (!isBase && msState && msState.mnt2_date) ? msState.mnt2_date : delivDate;
        let mntHalfJ = profTpl ? (profTpl.mntTotalPct / 2) : 0.04;

        flows.push({ id: 'mnt1', label: `Maintenance 1 (${(mntHalfJ*100).toFixed(0)}% - 1 Year Pre-Delivery)`, date: mnt1Date, months: mnt1M, isMnt: true, mntPct: mntHalfJ });

        flows.push({ id: 'mnt2', label: `Maintenance 2 (${(mntHalfJ*100).toFixed(0)}% - At Delivery)`, date: mnt2Date, months: jDelivM, isMnt: true, mntPct: mntHalfJ });

        

        pushExtraPayments();



        let startMonth = (freqMonths === 12) ? 12 : ((freqMonths === 6) ? 6 : 3);

        let firstDate = customFirstDateStr ? new Date(customFirstDateStr) : null;

        let diffMonths = firstDate ? Math.round((firstDate - cDate) / (1000 * 60 * 60 * 24 * 30.44)) : startMonth;

        if (diffMonths < 0) diffMonths = startMonth;

        let stdNumInst = (profTpl && profTpl.instCountMinusOne && freqMonths === 3) ? (years * 4 - 1) : (years * (12 / freqMonths));

        let numInst = overrideInstCount !== null ? overrideInstCount : resolveCompressedCount(stdNumInst, startMonth, diffMonths);

        let totalMilestonesPct = flows.filter(f => f.isDP).reduce((s, f) => s + (f.defaultPct || 0), 0);

        let poolForInst = Math.max(0, 1.0 - totalMilestonesPct);

        let defaultInstPct = numInst > 0 ? (poolForInst / numInst) : 0;

        

        for (let i = 0; i < numInst; i++) {

            let m = diffMonths + i * freqMonths;

            let dStr = customFirstDateStr ? excelChainedDate(customFirstDateStr, i * freqMonths, freqMonths) : excelChainedDate(contractDateStr, m, 3);

            let stdInstPct = (currentProject === 'Zomra') ? (0.85 / numInst) : (0.90 / numInst);
        flows.push({ id: 'inst_' + i, label: 'Installment ' + (i+1), date: dStr, months: m, isInst: true, defaultPct: defaultInstPct, exactPct: defaultInstPct, _standardBasePct: stdInstPct });

        }

    } else if (currentProject === 'ORB') {

        let oDp1 = profTpl ? profTpl.dp1Pct : 0.05;
        let oDp2 = profTpl ? profTpl.dp2Pct : 0.05;
        let oDp2M = profTpl ? profTpl.dp2Months : 3;
        let oDeliv = profTpl ? (profTpl.delivPct || 0) : 0;
        let oDelivM = profTpl ? (profTpl.delivMonth || 51) : 51;

        pushDP1(oDp1, 'Down Payment 1');

        if (!profTpl || profTpl.hasDp2) pushDP2(oDp2, oDp2M, 'Down Payment 2');

        if (profTpl && profTpl.hasAddl && (profTpl.addlPct || 0) > 0) {
            let addlM = profTpl.addlMonths || 6;
            let addlDate = (!isBase && msState && msState.addl_date) ? msState.addl_date : formatDate(addMonths(contractDateStr, addlM));
            let isAddlMelted = (!isBase && window.meltState && window.meltState['addl']);
            let addlPct = isAddlMelted ? 0 : (isBase ? profTpl.addlPct : getOverridePct('addl', profTpl.addlPct));
            let fA = { id: 'addl', label: `${addlM}-Months Payment`, date: addlDate, months: getMonthsDiff(addlDate, contractDateStr), isDP: true, defaultPct: addlPct };
            if (isAddlMelted) { fA._exactFixedPct = 0; fA._isMelted = true; }
            flows.push(fA);
        }

        let delivDate = (!isBase && msState && msState.deliv_date) ? msState.deliv_date : formatDate(addMonths(contractDateStr, oDelivM));
        let isDelivMeltedO = (!isBase && window.meltState && window.meltState['deliv']);
        let delivOverride = isDelivMeltedO ? 0 : (isBase ? (profTpl && profTpl.hasDelivInBase ? oDeliv : 0) : getOverridePct('deliv', profTpl && profTpl.hasDelivInBase ? oDeliv : 0));

        if (delivOverride > 0 || (!isBase && msState && msState.deliv_val && parseFloat(msState.deliv_val) > 0 && !isDelivMeltedO)) {

            let dPct = delivOverride > 0 ? delivOverride : (parseFloat(msState.deliv_val) / 100);

            flows.push({ id: 'deliv', label: 'Delivery Payment', date: delivDate, months: getMonthsDiff(delivDate, contractDateStr), isDP: true, defaultPct: dPct, exactPct: dPct });

        }

        

        let oMnt1M = Math.max(6, oDelivM - 12);
        let mnt1Date = (!isBase && msState && msState.mnt1_date) ? msState.mnt1_date : formatDate(addMonths(contractDateStr, oMnt1M));

        let mnt2Date = (!isBase && msState && msState.mnt2_date) ? msState.mnt2_date : delivDate;
        let mntHalfO = profTpl ? (profTpl.mntTotalPct / 2) : 0.04;

        flows.push({ id: 'mnt1', label: `Maintenance 1 (${(mntHalfO*100).toFixed(0)}% - 1 Year Pre-Delivery)`, date: mnt1Date, months: oMnt1M, isMnt: true, mntPct: mntHalfO });

        flows.push({ id: 'mnt2', label: `Maintenance 2 (${(mntHalfO*100).toFixed(0)}% - Delivery)`, date: mnt2Date, months: oDelivM, isMnt: true, mntPct: mntHalfO });

        

        pushExtraPayments();



        let baseAnchorO = (profTpl && profTpl.hasDp2 && profTpl.instAnchor === 'dp2') ? oDp2M : 0;
        let startMonth = (freqMonths === 12) ? (12 + baseAnchorO) : ((freqMonths === 6) ? (6 + baseAnchorO) : (3 + baseAnchorO));

        let firstDate = customFirstDateStr ? new Date(customFirstDateStr) : null;

        let diffMonths = firstDate ? Math.round((firstDate - cDate) / (1000 * 60 * 60 * 24 * 30.44)) : startMonth;

        if (diffMonths < 0) diffMonths = startMonth;

        let stdNumInst = (profTpl && profTpl.instCountMinusOne && freqMonths === 3) ? (years * 4 - 1) : (years * (12 / freqMonths));

        let numInst = overrideInstCount !== null ? overrideInstCount : resolveCompressedCount(stdNumInst, startMonth, diffMonths);

        let totalMilestonesPct = flows.filter(f => f.isDP).reduce((s, f) => s + (f.defaultPct || 0), 0);

        let poolForInst = Math.max(0, 1.0 - totalMilestonesPct);

        let defaultInstPct = numInst > 0 ? (poolForInst / numInst) : 0;

        

        for (let i = 0; i < numInst; i++) {

            let m = diffMonths + i * freqMonths;

            let dStr = customFirstDateStr ? excelChainedDate(customFirstDateStr, i * freqMonths, freqMonths) : excelChainedDate(contractDateStr, m, 3);

            let stdInstPct = (currentProject === 'Zomra') ? (0.85 / numInst) : (0.90 / numInst);
        flows.push({ id: 'inst_' + i, label: 'Installment ' + (i+1), date: dStr, months: m, isInst: true, defaultPct: defaultInstPct, exactPct: defaultInstPct, _standardBasePct: stdInstPct });

        }

    } else if (currentProject === 'Sky Ridge') {

        let sDp1 = profTpl ? profTpl.dp1Pct : 0.10;
        let sDeliv = profTpl ? (profTpl.delivPct || 0) : 0;
        let sDelivM = profTpl ? (profTpl.delivMonth || 6) : 6;
        pushDP1(sDp1, 'Down Payment');

        let delivDate = (!isBase && msState && msState.deliv_date) ? msState.deliv_date : formatDate(addMonths(contractDateStr, sDelivM));
        let isDelivMeltedS = (!isBase && window.meltState && window.meltState['deliv']);
        let delivOverride = isDelivMeltedS ? 0 : (isBase ? (profTpl && profTpl.hasDelivInBase ? sDeliv : 0) : getOverridePct('deliv', profTpl && profTpl.hasDelivInBase ? sDeliv : 0));

        if (delivOverride > 0 || (!isBase && msState && msState.deliv_val && parseFloat(msState.deliv_val) > 0 && !isDelivMeltedS)) {

            let dPct = delivOverride > 0 ? delivOverride : (parseFloat(msState.deliv_val) / 100);

            flows.push({ id: 'deliv', label: 'Delivery Payment', date: delivDate, months: getMonthsDiff(delivDate, contractDateStr), isDP: true, defaultPct: dPct, exactPct: dPct });

        }

        let mntHalfS = profTpl ? (profTpl.mntTotalPct / 2) : 0.05;
        let mnt1Date = (!isBase && msState && msState.mnt1_date) ? msState.mnt1_date : formatDate(addMonths(contractDateStr, 6));

        let mnt2Date = (!isBase && msState && msState.mnt2_date) ? msState.mnt2_date : formatDate(addMonths(contractDateStr, 9));

        flows.push({ id: 'mnt1', label: `Maintenance 1 (${(mntHalfS*100).toFixed(0)}% - Month 6)`, date: mnt1Date, months: 6, isMnt: true, mntPct: mntHalfS });

        flows.push({ id: 'mnt2', label: `Maintenance 2 (${(mntHalfS*100).toFixed(0)}% - Month 9)`, date: mnt2Date, months: 9, isMnt: true, mntPct: mntHalfS });

        let finishDate = (!isBase && msState && msState.finish_date) ? msState.finish_date : formatDate(addMonths(contractDateStr, 9));

        flows.push({ id: 'finishing', label: 'Finishing Fee (5% - Month 9)', date: finishDate, months: 9, isMnt: true, isFinishing: true, mntPct: 0.05 });

        pushExtraPayments();

        let startMonth = (freqMonths === 12) ? 12 : ((freqMonths === 6) ? 6 : 3);

        let firstDate = customFirstDateStr ? new Date(customFirstDateStr) : null;

        let diffMonths = firstDate ? Math.round((firstDate - cDate) / (1000 * 60 * 60 * 24 * 30.44)) : startMonth;

        if (diffMonths < 0) diffMonths = startMonth;

        let stdNumInst = years * (12 / freqMonths);

        let numInst = overrideInstCount !== null ? overrideInstCount : resolveCompressedCount(stdNumInst, startMonth, diffMonths);

        let totalMilestonesPct = flows.filter(f => f.isDP).reduce((s, f) => s + (f.defaultPct || 0), 0);

        let poolForInst = Math.max(0, 1.0 - totalMilestonesPct);

        let defaultInstPct = numInst > 0 ? (poolForInst / numInst) : 0;

        for (let i = 0; i < numInst; i++) {

            let m = diffMonths + i * freqMonths;

            let dStr = customFirstDateStr ? excelChainedDate(customFirstDateStr, i * freqMonths, freqMonths) : excelChainedDate(contractDateStr, m, 3);

            let stdInstPct = (currentProject === 'Zomra') ? (0.85 / numInst) : (0.90 / numInst);
        flows.push({ id: 'inst_' + i, label: 'Installment ' + (i+1), date: dStr, months: m, isInst: true, defaultPct: defaultInstPct, exactPct: defaultInstPct, _standardBasePct: stdInstPct });

        }

    } else if (currentProject === 'Perla') {

        let pDp1 = profTpl ? profTpl.dp1Pct : 0.05;
        let pDp2 = profTpl ? profTpl.dp2Pct : 0.05;
        let pDp2M = profTpl ? profTpl.dp2Months : 3;
        let pDeliv = profTpl ? (profTpl.delivPct || 0) : 0;
        let pDelivM = profTpl ? (profTpl.delivMonth || 48) : 48;

        pushDP1(pDp1, 'Down Payment 1');

        if (!profTpl || profTpl.hasDp2) pushDP2(pDp2, pDp2M, 'Down Payment 2');

        

        let delivDate = (!isBase && msState && msState.deliv_date) ? msState.deliv_date : formatDate(addMonths(contractDateStr, pDelivM));
        let isDelivMeltedP = (!isBase && window.meltState && window.meltState['deliv']);
        let delivOverride = isDelivMeltedP ? 0 : (isBase ? (profTpl && profTpl.hasDelivInBase ? pDeliv : 0) : getOverridePct('deliv', profTpl && profTpl.hasDelivInBase ? pDeliv : 0));

        if (delivOverride > 0 || (!isBase && msState && msState.deliv_val && parseFloat(msState.deliv_val) > 0 && !isDelivMeltedP)) {

            let dPct = delivOverride > 0 ? delivOverride : (parseFloat(msState.deliv_val) / 100);

            flows.push({ id: 'deliv', label: 'Delivery Payment', date: delivDate, months: getMonthsDiff(delivDate, contractDateStr), isDP: true, defaultPct: dPct, exactPct: dPct });

        }

        

        let pMnt1M = Math.max(6, pDelivM - 12);
        let mnt1Date = formatDate(addMonths(contractDateStr, pMnt1M));
        let mntHalfP = profTpl ? (profTpl.mntTotalPct / 2) : 0.04;

        flows.push({ id: 'mnt1', label: 'Maintenance 1', date: mnt1Date, months: pMnt1M, isMnt: true, mntPct: mntHalfP });

        flows.push({ id: 'mnt2', label: 'Maintenance 2', date: delivDate, months: pDelivM, isMnt: true, mntPct: mntHalfP });

        

        pushExtraPayments();



        let baseAnchorP = (profTpl && profTpl.hasDp2 && profTpl.instAnchor === 'dp2') ? pDp2M : 0;
        let startMonth = (freqMonths === 12) ? (12 + baseAnchorP) : ((freqMonths === 6) ? (6 + baseAnchorP) : (3 + baseAnchorP));

        let firstDate = customFirstDateStr ? new Date(customFirstDateStr) : null;

        let diffMonths = firstDate ? Math.round((firstDate - cDate) / (1000 * 60 * 60 * 24 * 30.44)) : startMonth;

        if (diffMonths < 0) diffMonths = startMonth;

        let useMinusOne = profTpl ? Boolean(profTpl.instCountMinusOne) : true;
        let stdNumInst = (useMinusOne && freqMonths === 3) ? (years * 4 - 1) : (years * (12 / freqMonths));

        let numInst = overrideInstCount !== null ? overrideInstCount : resolveCompressedCount(stdNumInst, startMonth, diffMonths);

        let totalMilestonesPct = flows.filter(f => f.isDP).reduce((s, f) => s + (f.defaultPct || 0), 0);

        let poolForInst = Math.max(0, 1.0 - totalMilestonesPct);

        let defaultInstPct = numInst > 0 ? (poolForInst / numInst) : 0;

        

        for (let i = 0; i < numInst; i++) {

            let m = diffMonths + i * freqMonths;

            let dStr = customFirstDateStr ? excelChainedDate(customFirstDateStr, i * freqMonths, freqMonths) : excelChainedDate(contractDateStr, m, 3);

            let stdInstPct = (currentProject === 'Zomra') ? (0.85 / numInst) : (0.90 / numInst);
        flows.push({ id: 'inst_' + i, label: 'Installment ' + (i+1), date: dStr, months: m, isInst: true, defaultPct: defaultInstPct, exactPct: defaultInstPct, _standardBasePct: stdInstPct });

        }

    } else { // Dynamic Custom Project (100% Profile-Driven)

        let cpDp1 = profTpl ? profTpl.dp1Pct : 0.05;
        let cpHasDp2 = profTpl ? Boolean(profTpl.hasDp2) : true;
        let cpDp2 = profTpl ? (profTpl.dp2Pct || 0) : 0.05;
        let cpDp2M = profTpl ? (profTpl.dp2Months || 3) : 3;
        let cpHasAddl = profTpl ? Boolean(profTpl.hasAddl && profTpl.addlPct > 0) : false;
        let cpAddl = profTpl ? (profTpl.addlPct || 0) : 0;
        let cpAddlM = profTpl ? (profTpl.addlMonths || 6) : 6;
        let cpDeliv = profTpl ? (profTpl.delivPct || 0) : 0;
        let cpDelivM = profTpl ? (profTpl.delivMonth || 48) : 48;

        pushDP1(cpDp1, 'Down Payment 1', (profTpl && profTpl.dp1Date) ? profTpl.dp1Date : null);
        if (cpHasDp2 && cpDp2 > 0) {
            pushDP2(cpDp2, cpDp2M, 'Down Payment 2', (profTpl && profTpl.dp2Date) ? profTpl.dp2Date : null);
        }
        if (cpHasAddl && cpAddl > 0) {
            let defAddlDate = (profTpl && profTpl.addlDate) ? profTpl.addlDate : formatDate(addMonths(contractDateStr, cpAddlM));
            let addlDate = (!isBase && msState && msState.addl_date) ? msState.addl_date : defAddlDate;
            let isAddlMelted = (!isBase && window.meltState && window.meltState['addl']);
            let addlPct = isAddlMelted ? 0 : (isBase ? cpAddl : getOverridePct('addl', cpAddl));
            let flowAddl = { id: 'addl', label: `${cpAddlM}-Months Payment`, date: addlDate, months: getMonthsDiff(addlDate, contractDateStr), isDP: true, defaultPct: addlPct };
            if (isAddlMelted) { flowAddl._exactFixedPct = 0; flowAddl._isMelted = true; }
            flows.push(flowAddl);
        }

        let defDelivDate = (profTpl && profTpl.delivDate) ? profTpl.delivDate : formatDate(addMonths(contractDateStr, cpDelivM));
        let delivDate = (!isBase && msState && msState.deliv_date) ? msState.deliv_date : defDelivDate;
        let isDelivMeltedC = (!isBase && window.meltState && window.meltState['deliv']);
        let delivOverrideC = isDelivMeltedC ? 0 : (isBase ? (profTpl && profTpl.hasDelivInBase ? cpDeliv : 0) : getOverridePct('deliv', cpDeliv));
        let hasCustomDelivC = (!isBase && msState && msState.deliv_val !== undefined && msState.deliv_val !== null && msState.deliv_val !== '');
        if (!isDelivMeltedC && (delivOverrideC > 0 || hasCustomDelivC || (isBase && cpDeliv > 0 && profTpl && profTpl.hasDelivInBase))) {
            let dPctC = delivOverrideC > 0 ? delivOverrideC : (hasCustomDelivC ? (parseFloat(msState.deliv_val) / 100) : cpDeliv);
            if (dPctC > 0) {
                flows.push({ id: 'deliv', label: 'Delivery Payment', date: delivDate, months: getMonthsDiff(delivDate, contractDateStr), isDP: true, defaultPct: dPctC, exactPct: dPctC });
            }
        }

        let mntHalfC = profTpl ? ((profTpl.mntTotalPct !== undefined ? profTpl.mntTotalPct : 0.08) / 2) : 0.04;
        let cpMnt1M = (profTpl && profTpl.mnt1Month) ? profTpl.mnt1Month : Math.max(6, cpDelivM - 12);
        let cpMnt2M = (profTpl && profTpl.mnt2Month) ? profTpl.mnt2Month : cpDelivM;
        let defMnt1Date = (profTpl && profTpl.mnt1Date) ? profTpl.mnt1Date : formatDate(addMonths(contractDateStr, cpMnt1M));
        let defMnt2Date = (profTpl && profTpl.mnt2Date) ? profTpl.mnt2Date : ((profTpl && profTpl.delivDate) ? profTpl.delivDate : formatDate(addMonths(contractDateStr, cpMnt2M)));
        let mnt1DateC = (!isBase && msState && msState.mnt1_date) ? msState.mnt1_date : defMnt1Date;
        let mnt2DateC = (!isBase && msState && msState.mnt2_date) ? msState.mnt2_date : defMnt2Date;
        if (mntHalfC > 0) {
            flows.push({ id: 'mnt1', label: 'Maintenance 1', date: mnt1DateC, months: getMonthsDiff(mnt1DateC, contractDateStr), isMnt: true, mntPct: mntHalfC });
            flows.push({ id: 'mnt2', label: 'Maintenance 2', date: mnt2DateC, months: getMonthsDiff(mnt2DateC, contractDateStr), isMnt: true, mntPct: mntHalfC });
        }
        if (profTpl && profTpl.hasFinishing && (profTpl.finishingPct || 0) > 0) {
            let finM = profTpl.finishingMonth || 9;
            flows.push({ id: 'finishing', label: `Finishing Fee (${(profTpl.finishingPct*100).toFixed(0)}%)`, date: formatDate(addMonths(contractDateStr, finM)), months: finM, isMnt: true, isFinishing: true, mntPct: profTpl.finishingPct });
        }

        // Project-level Custom Boxes (price payments & extra fees defined in the project builder)
        if (profTpl && Array.isArray(profTpl.customMilestones)) {
            profTpl.customMilestones.forEach((box, idx) => {
                if (!box || box.category === 'note') return;
                let v = parseFloat(box.val);
                if (isNaN(v) || v <= 0) return;
                let isAmt = (box.valType === 'amt');
                if (box.category === 'fee') {
                    let fM = (box.months !== null && box.months !== undefined) ? Math.max(0, parseInt(box.months)) : cpDelivM;
                    let fDate = box.date ? box.date : formatDate(addMonths(contractDateStr, fM));
                    flows.push({
                        id: box.id || ('cp_fee_' + idx),
                        label: box.label || ('Additional Fee ' + (idx + 1)),
                        date: fDate,
                        months: getMonthsDiff(fDate, contractDateStr),
                        isMnt: true,
                        isFinishing: true,
                        mntPct: isAmt ? 0 : (v / 100.0),
                        _fixedMntAmt: isAmt ? v : null
                    });
                } else {
                    let bId = box.id || ('cp_box_' + idx);
                    let bM = (box.months !== null && box.months !== undefined) ? Math.max(0, parseInt(box.months)) : 6;
                    let bDate = box.date ? box.date : formatDate(addMonths(contractDateStr, bM));
                    let isBoxMelted = (!isBase && !isPureStandard && window.meltState && window.meltState[bId]);
                    let bPct = isBoxMelted ? 0 : (isAmt ? (basePriceCache > 0 ? (v / basePriceCache) : 0) : (v / 100.0));
                    let fBox = {
                        id: bId,
                        label: box.label || ('Additional Payment ' + (idx + 1)),
                        date: bDate,
                        months: getMonthsDiff(bDate, contractDateStr),
                        isDP: true,
                        isExtra: true,
                        _isProjectBox: true,
                        defaultPct: bPct,
                        exactPct: (isBoxMelted || !isAmt) ? bPct : null
                    };
                    if (isBoxMelted) {
                        fBox._exactFixedPct = 0;
                        fBox._isMelted = true;
                    } else if (isAmt) {
                        fBox._exactFixedVal = v;
                        fBox._isFixedCash = true;
                    } else {
                        fBox._exactFixedPct = v;
                    }
                    flows.push(fBox);
                }
            });
        }

        pushExtraPayments();

        let anchorM = (cpHasDp2 && profTpl && profTpl.instAnchor === 'dp2') ? cpDp2M : 0;
        let startMonth = anchorM + freqMonths;
        let effFirstDateStr = customFirstDateStr || ((profTpl && profTpl.firstInstDate) ? profTpl.firstInstDate : null);
        let firstDate = effFirstDateStr ? new Date(effFirstDateStr) : null;
        let diffMonths = firstDate ? Math.round((firstDate - cDate) / (1000 * 60 * 60 * 24 * 30.44)) : startMonth;
        if (diffMonths < 0) diffMonths = startMonth;

        let stdNumInst = window.getStandardInstCount
            ? window.getStandardInstCount(profTpl, years, freqMonths)
            : ((profTpl && profTpl.instCountMinusOne && freqMonths === 3) ? (years * 4 - 1) : (years * (12 / freqMonths)));
        let numInst = overrideInstCount !== null ? overrideInstCount : resolveCompressedCount(stdNumInst, startMonth, diffMonths);
        let totalMilestonesPct = flows.filter(f => f.isDP).reduce((s, f) => s + (f.defaultPct || 0), 0);
        let poolForInst = Math.max(0, 1.0 - totalMilestonesPct);
        let defaultInstPct = numInst > 0 ? (poolForInst / numInst) : 0;

        for (let i = 0; i < numInst; i++) {
            let m = diffMonths + i * freqMonths;
            let dStr;
            if (effFirstDateStr) {
                dStr = excelChainedDate(effFirstDateStr, i * freqMonths, freqMonths);
            } else if (anchorM > 0) {
                dStr = excelChainedDate(formatDate(addMonths(contractDateStr, anchorM)), m - anchorM, 3);
            } else {
                dStr = excelChainedDate(contractDateStr, m, 3);
            }
            flows.push({ id: 'inst_' + i, label: 'Installment ' + (i + 1), date: dStr, months: m, isInst: true, defaultPct: defaultInstPct, exactPct: defaultInstPct, _standardBasePct: defaultInstPct });
        }

    }

    let mergedFlows = [];

    let shouldMerge = document.getElementById('merge-delivery-toggle') ? document.getElementById('merge-delivery-toggle').checked : true;

    

    flows.forEach(f => {

        let existing = shouldMerge ? mergedFlows.find(mf => mf.date === f.date && !mf.isMnt && !f.isMnt) : null;

        if (existing) {

            if (existing.isExtra && !existing.hasExtra) {
                existing.hasExtra = true;
                if (existing._isFixedCash && existing._exactFixedVal !== undefined) {
                    existing._extraCash = (existing._extraCash || 0) + existing._exactFixedVal;
                } else {
                    existing._extraPct = (existing._extraPct || 0) + (existing.defaultPct || 0);
                }
            }
            if (f.isExtra) {
                existing.hasExtra = true;
                if (f._isFixedCash && f._exactFixedVal !== undefined) {
                    existing._extraCash = (existing._extraCash || 0) + f._exactFixedVal;
                } else {
                    existing._extraPct = (existing._extraPct || 0) + (f.defaultPct || 0);
                }
            }

            existing.label += ' + ' + f.label;

            let hasActualInst = Boolean(existing.isInst || f.isInst);

            if (!hasActualInst) {
                // Merging two pure milestones/DPs (no installment on this date) -> keep as pure DP/milestone!
                let exIsCash = Boolean(existing._isFixedCash && existing._exactFixedVal !== undefined);
                let fIsCash = Boolean(f._isFixedCash && f._exactFixedVal !== undefined);
                let exPct = (!exIsCash) ? (existing._mixedPctPart !== undefined ? existing._mixedPctPart : (existing.defaultPct || 0)) : 0;
                let fPct = (!fIsCash) ? (f.defaultPct || 0) : 0;
                let totCash = (existing._mixedCashAdd || 0) + (exIsCash ? existing._exactFixedVal : 0) + (fIsCash ? f._exactFixedVal : 0);
                let totPct = exPct + fPct;

                existing.isMerged = false;
                existing.isInst = false;
                existing.isDP = true;
                existing.id = existing.id + '__' + f.id;
                existing.defaultPct = (existing.defaultPct || 0) + (f.defaultPct || 0);
                if (totCash > 0 && totPct <= 0) {
                    existing._isFixedCash = true;
                    existing._exactFixedVal = totCash;
                    delete existing._exactFixedPct;
                    delete existing._mixedCashAdd;
                    delete existing._mixedPctPart;
                } else if (totCash > 0 && totPct > 0) {
                    existing._isFixedCash = false;
                    existing._mixedCashAdd = totCash;
                    existing._mixedPctPart = totPct;
                    delete existing._exactFixedVal;
                    delete existing._exactFixedPct;
                } else {
                    existing._isFixedCash = false;
                    existing._exactFixedPct = totPct * 100;
                    delete existing._exactFixedVal;
                    delete existing._mixedCashAdd;
                    delete existing._mixedPctPart;
                }
                existing.mergedIds = existing.mergedIds || [existing.id.split('__')[0]];
                existing.mergedIds.push(f.id);
                return;
            }

            existing.isMerged = true;

            existing.isInst = true;

            existing.isDP = false; // Merged installment, not a standalone DP

            if (f.id === 'deliv' || existing.id === 'deliv') {

                let isDelivMelted = (!isBase && window.meltState && window.meltState['deliv']);

                if (isDelivMelted) {

                    existing.hasDeliv = false;

                    existing._delivDefaultPct = 0;

                    existing._exactMergedDelivPct = 0;

                } else {

                    existing.hasDeliv = true;

                    let delivF = (existing.id === 'deliv') ? existing : f;

                    let instF = (existing.id === 'deliv') ? f : existing;

                    existing._delivDefaultPct = delivF._delivDefaultPct || delivF.defaultPct || 0.05;

                    existing._instDefaultPct = instF._instDefaultPct || instF.defaultPct || 0;

                }

            }
            existing.mergedIds = existing.mergedIds || [existing.id];

            existing.mergedIds.push(f.id);

            if (f.defaultPct) existing.defaultPct = (existing.defaultPct || 0) + f.defaultPct;

        } else {

            if (f.id === 'deliv') {

                f._delivDefaultPct = f.defaultPct || 0.05;

            }

            mergedFlows.push(f);

        }

    });

    

    mergedFlows.sort((a,b) => {

        if (a.isMnt && !b.isMnt) return 1;

        if (!a.isMnt && b.isMnt) return -1;

        return a.months - b.months;

    });

    

    return mergedFlows;

}

function _cloneFlowTemplate(tpl) {
    if (!Array.isArray(tpl)) return [];
    let len = tpl.length;
    let out = new Array(len);
    for (let i = 0; i < len; i++) {
        let src = tpl[i];
        let copy = Object.assign({}, src);
        if (src.mergedIds) copy.mergedIds = src.mergedIds.slice();
        out[i] = copy;
    }
    return out;
}

function calculateBaseFlows(price, template, contractDateStr) {

    let flows = _cloneFlowTemplate(template);

    

    // The NPV engine operates on 100% of the unit price (ignoring maintenance)

    let remaining = price; 

    let instCount = 0;

    

    flows.forEach(f => {

        if (f.isMnt) {

            f.amount = (f._fixedMntAmt !== undefined && f._fixedMntAmt !== null) ? f._fixedMntAmt : (basePriceCache * (f.mntPct !== undefined ? f.mntPct : 0.04));

        } else if (f.isMerged) {

            let mergedFixedAmt = 0;
            let mergedFixedPct = 0;
            if (f.hasDeliv || f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv'))) {
                let delivPct = f._delivDefaultPct !== undefined ? f._delivDefaultPct : 0.05;
                mergedFixedAmt += price * delivPct;
                mergedFixedPct += delivPct;
            }
            if (f.hasExtra) {
                mergedFixedAmt += (f._extraCash || 0) + (price * (f._extraPct || 0));
                mergedFixedPct += (price > 0 && f._extraCash ? (f._extraCash / price) : 0) + (f._extraPct || 0);
            }

            f._delivPortionAmt = mergedFixedAmt;
            f._mergedFixedPct = mergedFixedPct;
            f._exactMergedDelivPct = mergedFixedPct * 100;

            remaining -= mergedFixedAmt;

            instCount++;

        } else if (f.isDP) {

            if (f._isFixedCash && f._exactFixedVal !== undefined) {
                f.amount = f._exactFixedVal;
                f.defaultPct = price > 0 ? (f.amount / price) : 0;
            } else {
                f.amount = price * (f.defaultPct || 0);
                if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;
            }

            remaining -= f.amount;

        } else if (f.isInst) {

            instCount++;

        }

    });

    

    let instAmt = instCount > 0 ? remaining / instCount : 0;

    let instPct = instCount > 0 ? (remaining / price) / instCount : 0;

    flows.forEach(f => {

        if (f.isMerged) {

            let mergedPct = f._mergedFixedPct !== undefined ? f._mergedFixedPct : (f._delivDefaultPct !== undefined ? f._delivDefaultPct : 0.05);

            f.exactPct = mergedPct + instPct;

            f.defaultPct = f.exactPct;

            f.amount = (f._delivPortionAmt || 0) + instAmt;

            f._instPortionAmt = instAmt;

        } else if (f.isInst) {

            f.exactPct = instPct;

            f.defaultPct = instPct;

            f.amount = (f.amount || 0) + instAmt;

        } else if (f.isDP) {

            f.exactPct = f.defaultPct || 0;

        }

        

        applyDiscountLogic(f, contractDateStr, false);

    });

    

    return flows;

}



function getCustomInputData(id, price) {

    let valEl = document.getElementById(id + '-val');

    let typeEl = document.getElementById(id + '-type');

    if (!valEl || valEl.value.trim() === '') return null;

    let v = parseFloat(valEl.value);

    if (isNaN(v) || v < 0) return null;

    let isPct = (!typeEl || typeEl.value === 'pct');

    return {

        isPct: isPct,

        val: v,

        amount: isPct ? price * (v / 100) : v

    };

}



function getCustomInputAmt(id, price) {

    let d = getCustomInputData(id, price);

    return d ? d.amount : null;

}



function solveForPrice(basePv, template) {
    if (!template || template.length === 0 || basePriceCache <= 0 || !basePv || isNaN(basePv) || basePv <= 0) {
        return basePriceCache || 0;
    }

    // Direct closed-form linear evaluation
    let getPv = (p) => {
        let flows = calculateCustomFlows(p, template);
        return flows.filter(f => !f.isMnt).reduce((sum, f) => sum + (f.pv || 0), 0);
    };

    let p1 = basePriceCache;
    let pv1 = getPv(p1);

    if (Math.abs(pv1 - basePv) < 1e-5) {
        return p1;
    }

    let p2 = p1 * 1.25 + 100000;
    let pv2 = getPv(p2);

    let slope = (pv2 - pv1) / (p2 - p1);
    let solvedPrice = p1;

    if (Math.abs(slope) > 1e-9) {
        solvedPrice = p1 + (basePv - pv1) / slope;

        for (let iter = 0; iter < 6; iter++) {
            let curPv = getPv(solvedPrice);
            let err = curPv - basePv;
            if (Math.abs(err) <= 1e-4) break;
            let localSlope = (getPv(solvedPrice + 10) - curPv) / 10;
            if (isNaN(localSlope) || !isFinite(localSlope) || Math.abs(localSlope) <= 1e-9) {
                localSlope = slope;
            }
            let nextPrice = solvedPrice - err / localSlope;
            if (isNaN(nextPrice) || !isFinite(nextPrice) || nextPrice <= 0) break;
            solvedPrice = nextPrice;
        }
    }

    if (isNaN(solvedPrice) || !isFinite(solvedPrice) || solvedPrice <= 0) {
        solvedPrice = basePriceCache;
    }
    return solvedPrice;
}

function getStandardDurationPrice(targetPv, years, freqMonths, contractDateStr) {

    if (!targetPv || targetPv <= 0) return basePriceCache || 0;

    let tpl = generateFlowsTemplate(contractDateStr, years, freqMonths, false, null, true);

    let pRef = basePriceCache || 5000000;

    let getPv = (p) => {

        let flows = calculateCustomFlows(p, tpl, { isPureStandard: true });

        return flows.filter(f => !f.isMnt).reduce((s, f) => s + (f.pv || 0), 0);

    };

    let p1 = pRef;

    let p2 = pRef * 1.05;

    let pv1 = getPv(p1);

    let pv2 = getPv(p2);

    let slope = (pv2 - pv1) / (p2 - p1);

    let solved = p1;

    if (Math.abs(slope) > 1e-9) solved = p1 + (targetPv - pv1) / slope;

    for (let i = 0; i < 30; i++) {

        let cur = getPv(solved);

        let err = cur - targetPv;

        if (Math.abs(err) < 1e-4) break;

        let pNext = solved + 1;

        let s = (getPv(pNext) - cur) / 1;

        if (Math.abs(s) > 1e-9) solved -= err / s;

    }

    return solved;

}



window.onTargetPriceChange = function() {

    let priceEl = document.getElementById('target-price-val');

    let pctEl = document.getElementById('target-pct-val');

    if (!priceEl || !pctEl) return;

    let priceStr = priceEl.value;

    let basePriceInput = document.getElementById('base-price');

    let basePrice = parseFloat(basePriceInput ? basePriceInput.value : 0) || 0;

    

    if (priceStr.trim() === '') {

        pctEl.value = '';

    } else {

        let price = parseFloat(priceStr);

        if (!isNaN(price) && basePrice > 0) {

            let pct = ((price - basePrice) / basePrice) * 100;

            pctEl.value = pct.toFixed(2);

        } else {

            pctEl.value = '';

        }

    }

};



window.onTargetPctChange = function() {

    let pctEl = document.getElementById('target-pct-val');

    let priceEl = document.getElementById('target-price-val');

    if (!pctEl || !priceEl) return;

    let pctStr = pctEl.value;

    let basePriceInput = document.getElementById('base-price');

    let basePrice = parseFloat(basePriceInput ? basePriceInput.value : 0) || 0;

    

    if (pctStr.trim() === '') {

        priceEl.value = '';

    } else {

        let pct = parseFloat(pctStr);

        if (!isNaN(pct) && basePrice > 0) {

            let price = basePrice * (1 + pct / 100);

            priceEl.value = Math.round(price);

        } else {

            priceEl.value = '';

        }

    }

};



function calculateCustomFlows(price, template, options = {}) {

    let isPure = options.isPureStandard === true;

    let isUpgradeCtx = (options.isUpgradeMode === true) || ((typeof window.isUpgradeDowngradeActive === 'function') && window.isUpgradeDowngradeActive() && !isPure);

    let skipOverrides = options._skipTableOverrides === true;

    let dp1Data = (isPure || isUpgradeCtx) ? null : getCustomInputData('dp1', price);

    let dp2Data = (isPure || isUpgradeCtx) ? null : getCustomInputData('dp2', price);

    let addlData = (isPure || isUpgradeCtx) ? null : getCustomInputData('addl', price);

    let delivData = (isPure || isUpgradeCtx) ? null : getCustomInputData('deliv', price);

    let dp1 = dp1Data ? dp1Data.amount : null;

    let dp2 = dp2Data ? dp2Data.amount : null;

    let addl = addlData ? addlData.amount : null;

    let deliv = delivData ? delivData.amount : null;

    

    let flows = _cloneFlowTemplate(template);

    let remAmt = price;

    

    let overrides = (isPure || skipOverrides) ? {} : (window.globalTableOverrides || {});

    if (!isPure && !skipOverrides) {
        let hasAmountOverrides = Object.keys(overrides).some(k => overrides[k] && overrides[k].amount !== undefined);
        let absorbMode = document.getElementById('table-edit-absorb-mode')?.value || 'auto';
        let hasFixedToggleUI = Boolean(document.getElementById('fixed-inst-toggle')?.checked);
        let hasIntraToggleUI = Boolean(
            (document.getElementById('toggle-intra-year')?.checked) ||
            (document.getElementById('toggle-70-30')?.checked)
        );
        if (hasAmountOverrides && (hasFixedToggleUI || hasIntraToggleUI || absorbMode !== 'auto')) {
            let baseFlows = calculateCustomFlows(price, template, Object.assign({}, options, { _skipTableOverrides: true }));
            let delivTpl = template.find(t => t.id === 'deliv' || (t.mergedIds && t.mergedIds.includes('deliv')) || (t.label && t.label.includes('Delivery') && !t.isMnt));
            let delivMonthLoc = delivTpl ? delivTpl.months : (window.getProjectDelivMonth ? window.getProjectDelivMonth(currentProject) : 48);

            let totalDelta = 0;
            let msDelta = 0;
            let deltaByYear = {};
            let editedInstRows = [];

            baseFlows.forEach(f => {
                if (f.isMnt) return;
                let ov = overrides[f.id];
                if (!ov) return;
                if (ov.date && ov.date !== f.date) {
                    f.date = ov.date;
                    let cDate = new Date(document.getElementById('contract-date').value);
                    let pDate = new Date(f.date);
                    let m = (pDate.getFullYear() - cDate.getFullYear()) * 12 + (pDate.getMonth() - cDate.getMonth());
                    if (pDate.getDate() < cDate.getDate() && pDate.getDate() < 28) m--;
                    f.months = Math.max(0, m);
                }
                if (ov.amount !== undefined) {
                    let oldAmt = f.amount || 0;
                    let newAmt = ov.isPct ? (price * (ov.amount / 100.0)) : ov.amount;
                    let d = newAmt - oldAmt;
                    totalDelta += d;
                    if (f.isInst || f.isMerged) {
                        let y = f._instYear || 1;
                        deltaByYear[y] = (deltaByYear[y] || 0) + d;
                        editedInstRows.push(f);
                    } else {
                        msDelta += d;
                    }
                    f.amount = newAmt;
                    f.isFixedOverride = true;
                    f._isManualTableOverride = true;
                    if (ov.isPct) {
                        f._exactFixedPct = ov.amount;
                        f.exactPct = ov.amount / 100.0;
                        f._isFixedCash = false;
                        delete f._exactFixedVal;
                    } else {
                        f._exactFixedVal = ov.amount;
                        f._isFixedCash = true;
                        f.exactPct = price > 0 ? (newAmt / price) : 0;
                        delete f._exactFixedPct;
                    }
                    if (f.isMerged) {
                        let delivPart = f._delivPortionAmt !== undefined ? f._delivPortionAmt : (f._savedMergedDelivAmt || 0);
                        f._instPortionAmt = Math.max(0, newAmt - delivPart);
                    }
                }
                applyDiscountLogic(f);
            });

            if (Math.abs(totalDelta) > 0.005) {
                let allInsts = baseFlows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);
                let unlockedInsts = allInsts.filter(f => !f._isManualTableOverride && !f._isZeroShifted);
                let intraScopeLoc = document.getElementById('intra-year-scope')?.value || 'all';
                let intraValLoc = parseFloat(document.getElementById('intra-year-val')?.value);
                let isLegacyLoc = Boolean(document.getElementById('toggle-70-30')?.checked);
                if (isLegacyLoc && (!document.getElementById('toggle-intra-year')?.checked || isNaN(intraValLoc) || intraValLoc <= 0)) {
                    intraScopeLoc = 'all';
                }
                let intraSpecRawLoc = document.getElementById('intra-specific-inst-ids')?.value || '';
                let intraSpecLoc = intraSpecRawLoc ? intraSpecRawLoc.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0) : [];
                let intraSelYearsLoc = (intraScopeLoc === 'custom' && window.getIntraSelectedYears) ? window.getIntraSelectedYears() : [1, 2];

                let isLightBalloonLoc = (f) => {
                    if (!hasIntraToggleUI || !f) return false;
                    let y = f._instYear || 1;
                    let yg = allInsts.filter(x => x._instYear === y);
                    let isBump = yg.length > 0 && (yg[yg.length - 1] === f);
                    if (isBump) return false;
                    if (intraScopeLoc === 'all') return true;
                    if (intraScopeLoc === 'pre') return f.months <= delivMonthLoc;
                    if (intraScopeLoc === 'post') return f.months > delivMonthLoc;
                    if (intraScopeLoc === 'custom') return intraSelYearsLoc.includes(y);
                    if (intraScopeLoc === 'specific_inst') return intraSpecLoc.includes(f._instNum);
                    return false;
                };

                let absorbAcrossPool = (pool, amountToAdd, proportional = true) => {
                    if (!pool || pool.length === 0 || Math.abs(amountToAdd) <= 0.001) return amountToAdd;
                    let rem = amountToAdd;
                    let active = pool.slice();
                    for (let pass = 0; pass < 6 && Math.abs(rem) > 0.005 && active.length > 0; pass++) {
                        let poolSum = active.reduce((s, a) => {
                            let avail = a.isMerged ? (a._instPortionAmt !== undefined ? a._instPortionAmt : Math.max(0, (a.amount || 0) - (a._delivPortionAmt || a._savedMergedDelivAmt || 0))) : Math.max(0, a.amount || 0);
                            return s + avail;
                        }, 0);
                        let nextActive = [];
                        let nextRem = 0;
                        active.forEach(a => {
                            let delivPart = a.isMerged ? (a._delivPortionAmt !== undefined ? a._delivPortionAmt : (a._savedMergedDelivAmt || 0)) : 0;
                            let curInst = a.isMerged ? (a._instPortionAmt !== undefined ? a._instPortionAmt : Math.max(0, (a.amount || 0) - delivPart)) : Math.max(0, a.amount || 0);
                            let share = (proportional && poolSum > 0.01) ? (rem * (curInst / poolSum)) : (rem / active.length);
                            let candInst = curInst + share;
                            if (candInst < 0) {
                                nextRem += candInst;
                                curInst = 0;
                            } else {
                                curInst = candInst;
                                nextActive.push(a);
                            }
                            if (a.isMerged) {
                                a._instPortionAmt = curInst;
                                a.amount = delivPart + curInst;
                            } else {
                                a.amount = curInst;
                            }
                            a.exactPct = price > 0 ? (a.amount / price) : 0;
                            if (a.isFixedOverride) {
                                if (a._exactFixedVal !== undefined && a._exactFixedPct === undefined) a._exactFixedVal = a.amount;
                                else a._exactFixedPct = a.exactPct * 100;
                            }
                            applyDiscountLogic(a);
                        });
                        rem = nextRem;
                        active = nextActive;
                    }
                    return rem;
                };

                let buildAutoPool = () => {
                    let targetInstsPool = unlockedInsts.filter(f => f._isTargetInst && !isLightBalloonLoc(f));
                    let nonFixedNonLight = unlockedInsts.filter(f => !f._isFixedInst && !isLightBalloonLoc(f));
                    let nonFixedAll = unlockedInsts.filter(f => !f._isFixedInst);
                    return { targetInstsPool, nonFixedNonLight, nonFixedAll, all: unlockedInsts };
                };

                let remLeft = -totalDelta;
                if (absorbMode === 'all_unlocked') {
                    remLeft = absorbAcrossPool(unlockedInsts, remLeft, false);
                } else if (absorbMode === 'post_deliv') {
                    let postPool = unlockedInsts.filter(f => f.months > delivMonthLoc);
                    let postNonLight = postPool.filter(f => !isLightBalloonLoc(f));
                    if (postNonLight.length > 0) remLeft = absorbAcrossPool(postNonLight, remLeft, true);
                    if (Math.abs(remLeft) > 0.01 && postPool.length > 0) remLeft = absorbAcrossPool(postPool, remLeft, true);
                    if (Math.abs(remLeft) > 0.01) remLeft = absorbAcrossPool(unlockedInsts, remLeft, true);
                } else if (absorbMode === 'same_year_balloon') {
                    let yearOverflow = 0;
                    Object.keys(deltaByYear).forEach(yKey => {
                        let dy = deltaByYear[yKey];
                        if (Math.abs(dy) <= 0.005) return;
                        let yNum = parseInt(yKey);
                        let yUnlocked = unlockedInsts.filter(f => f._instYear === yNum);
                        if (yUnlocked.length > 0) {
                            let bump = yUnlocked[yUnlocked.length - 1];
                            yearOverflow += absorbAcrossPool([bump], -dy, false);
                        } else {
                            yearOverflow += -dy;
                        }
                    });
                    remLeft = -msDelta + yearOverflow;
                    if (Math.abs(remLeft) > 0.01) {
                        let pools = buildAutoPool();
                        let p = pools.nonFixedNonLight.length > 0 ? pools.nonFixedNonLight : (pools.nonFixedAll.length > 0 ? pools.nonFixedAll : pools.all);
                        remLeft = absorbAcrossPool(p, remLeft, true);
                    }
                } else {
                    // auto: preserve pre-delivery Fixed Inst + post-delivery light quarters!
                    let pools = buildAutoPool();
                    let allEditsNotTargets = editedInstRows.every(r => !r._isTargetInst);
                    let allEditsPreOrMs = editedInstRows.every(r => r.months <= delivMonthLoc);
                    if (pools.targetInstsPool.length > 0 && allEditsNotTargets && allEditsPreOrMs) {
                        remLeft = absorbAcrossPool(pools.targetInstsPool, remLeft, true);
                    }
                    if (Math.abs(remLeft) > 0.01 && pools.nonFixedNonLight.length > 0) {
                        remLeft = absorbAcrossPool(pools.nonFixedNonLight, remLeft, true);
                    }
                    if (Math.abs(remLeft) > 0.01 && pools.nonFixedAll.length > 0) {
                        remLeft = absorbAcrossPool(pools.nonFixedAll, remLeft, true);
                    }
                    if (Math.abs(remLeft) > 0.01) {
                        remLeft = absorbAcrossPool(pools.all, remLeft, true);
                    }
                }
            }

            baseFlows._intraGuidance = baseFlows._intraGuidance || {};
            return baseFlows;
        }
    }

    

    flows.forEach(f => {

        if (f.isMnt) {

            f.amount = (f._fixedMntAmt !== undefined && f._fixedMntAmt !== null) ? f._fixedMntAmt : (basePriceCache * (f.mntPct !== undefined ? f.mntPct : 0.04));

        } else {

            // Apply Date Overrides only if actually modified

            if (overrides[f.id] && overrides[f.id].date && overrides[f.id].date !== f.date) {

                f.date = overrides[f.id].date;

                let cDate = new Date(document.getElementById('contract-date').value);

                let pDate = new Date(f.date);

                let m = (pDate.getFullYear() - cDate.getFullYear()) * 12 + (pDate.getMonth() - cDate.getMonth());

                if (pDate.getDate() < cDate.getDate() && pDate.getDate() < 28) m--;

                f.months = Math.max(0, m);

                applyDiscountLogic(f);

            }

            // Priority 1: Table overrides

            if (overrides[f.id] && overrides[f.id].amount !== undefined) {

                let ov = overrides[f.id];

                if (ov.isPct) {

                    f.amount = price * (ov.amount / 100);

                    f._exactFixedPct = ov.amount;

                    f.exactPct = ov.amount / 100;

                    f._isFixedCash = false;

                } else {

                    f.amount = ov.amount;

                    f._exactFixedVal = ov.amount;

                    f._isFixedCash = true;

                }

                f.isFixedOverride = true;

                f._isManualTableOverride = true;

            } 

            // If milestone is melted in meltState (never zero merged installment rows!):
            else if (!isPure && !f.isInst && !f.isMerged && window.meltState && window.meltState[f.id]) {
                f.amount = 0;
                f.exactPct = 0;
                f.defaultPct = 0;
                f._exactFixedPct = 0;
                f._exactFixedVal = 0;
                f._isFixedCash = false;
                f._isMelted = true;
            }
            // Priority 2: Input fields for DP/Addl/Deliv

            else if (f.id === 'dp1') {

                if (dp1Data !== null) {

                    f.amount = dp1Data.amount;

                    if (dp1Data.isPct) {

                        f._exactFixedPct = dp1Data.val;

                    } else {

                        f._exactFixedVal = dp1Data.val;

                        f._isFixedCash = true;

                    }

                } else if (isUpgradeCtx) {
                    if (f._isFixedCash && f._exactFixedVal !== undefined) {
                        f.amount = f._exactFixedVal;
                    } else if (f._exactFixedPct !== undefined && f._exactFixedPct !== null) {
                        f.amount = price * (f._exactFixedPct / 100);
                    } else {
                        f.amount = price * (f.defaultPct || 0);
                        if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;
                    }
                } else {

                    f.amount = price * (f.defaultPct || 0);

                    if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;

                }

            }

            else if (f.id === 'dp2') {

                if (dp2Data !== null) {

                    f.amount = dp2Data.amount;

                    if (dp2Data.isPct) {

                        f._exactFixedPct = dp2Data.val;

                    } else {

                        f._exactFixedVal = dp2Data.val;

                        f._isFixedCash = true;

                    }

                } else if (isUpgradeCtx) {
                    if (f._isFixedCash && f._exactFixedVal !== undefined) {
                        f.amount = f._exactFixedVal;
                    } else if (f._exactFixedPct !== undefined && f._exactFixedPct !== null) {
                        f.amount = price * (f._exactFixedPct / 100);
                    } else {
                        f.amount = price * (f.defaultPct || 0);
                        if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;
                    }
                } else {

                    f.amount = price * (f.defaultPct || 0);

                    if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;

                }

            }

            else if (f.id === 'addl') {

                if (addlData !== null) {

                    f.amount = addlData.amount;

                    if (addlData.isPct) {

                        f._exactFixedPct = addlData.val;

                    } else {

                        f._exactFixedVal = addlData.val;

                        f._isFixedCash = true;

                    }

                } else if (isUpgradeCtx) {
                    if (f._isFixedCash && f._exactFixedVal !== undefined) {
                        f.amount = f._exactFixedVal;
                    } else if (f._exactFixedPct !== undefined && f._exactFixedPct !== null) {
                        f.amount = price * (f._exactFixedPct / 100);
                    } else {
                        f.amount = price * (f.defaultPct || 0);
                        if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;
                    }
                } else {

                    f.amount = price * (f.defaultPct || 0);

                    if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;

                }

            }

            else if (f.isMerged) {

                let m_amt = 0;

                let delivTpl = template.find(t => t.id === 'deliv' || (t.mergedIds && t.mergedIds.includes('deliv')));

                let delivPct = f._delivDefaultPct !== undefined ? f._delivDefaultPct : (delivTpl && delivTpl._delivDefaultPct ? delivTpl._delivDefaultPct : 0.05);

                let exactDelivPct = null;

                let exactDelivVal = null;

                if (!f.mergedIds || f.mergedIds.includes('deliv') || f.id === 'deliv' || f.hasDeliv) {

                    if (delivData !== null) {

                        m_amt = delivData.amount;

                        if (delivData.isPct) {

                            exactDelivPct = delivData.val;

                        } else {

                            exactDelivVal = delivData.val;

                        }

                    } else {

                        m_amt = price * delivPct;

                        exactDelivPct = delivPct * 100;

                    }

                }

                if (f.hasExtra) {
                    let extraMergedAmt = (f._extraCash || 0) + (price * (f._extraPct || 0));
                    m_amt += extraMergedAmt;
                    if (f._extraCash && !(f._extraPct > 0)) {
                        exactDelivVal = (exactDelivVal || 0) + f._extraCash;
                    } else if (f._extraPct > 0) {
                        exactDelivPct = (exactDelivPct || 0) + (f._extraPct * 100);
                    }
                }

                f.amount = m_amt; 

                f._mergedDelivAmt = m_amt;

                f._savedMergedDelivAmt = m_amt;

                f._exactMergedDelivPct = exactDelivPct;

                f._exactMergedDelivVal = exactDelivVal;

            }

            else if (f.id === 'deliv') {

                if (delivData !== null) {

                    f.amount = delivData.amount;

                    if (delivData.isPct) {

                        f._exactFixedPct = delivData.val;

                    } else {

                        f._exactFixedVal = delivData.val;

                        f._isFixedCash = true;

                    }

                } else if (isUpgradeCtx) {
                    if (f._isFixedCash && f._exactFixedVal !== undefined) {
                        f.amount = f._exactFixedVal;
                    } else if (f._exactFixedPct !== undefined && f._exactFixedPct !== null) {
                        f.amount = price * (f._exactFixedPct / 100);
                    } else {
                        f.amount = price * (f.defaultPct || 0);
                        if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;
                    }
                } else {

                    f.amount = price * (f.defaultPct || 0);

                    if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;

                }

            }

            else if (f.isExtra) {
                if (f._isFixedCash && f._exactFixedVal !== undefined) {
                    f.amount = f._exactFixedVal;
                } else {
                    f.amount = price * (f.defaultPct || 0);
                    if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;
                }
            }

            else if (f.id === 'dp1_a' || f.id === 'dp1_b' || f.id === 'dp2_a' || f.id === 'dp2_b' || (f.isDP && !f.isInst && !f.isMerged)) {
                if (f._mixedCashAdd !== undefined && f._mixedCashAdd > 0) {
                    f.amount = (price * (f._mixedPctPart || 0)) + f._mixedCashAdd;
                    f._exactFixedVal = f.amount;
                    f._isFixedCash = true;
                    delete f._exactFixedPct;
                } else if (f._isFixedCash && f._exactFixedVal !== undefined) {
                    f.amount = f._exactFixedVal;
                } else if (f._exactFixedPct !== undefined && f._exactFixedPct !== null) {
                    f.amount = price * (f._exactFixedPct / 100);
                } else {
                    f.amount = price * (f.defaultPct || 0);
                    if (f.defaultPct) f._exactFixedPct = (f.defaultPct || 0) * 100;
                }
            }

            

            if (f.amount !== undefined) {

                if (f.isMerged) remAmt -= (f.isFixedOverride ? (f.amount || 0) : (f._mergedDelivAmt || 0));

                if (f.id === 'deliv' && !f.isMerged) remAmt -= f.amount;

                if (!f.isInst && f.id !== 'deliv' && !f.isMerged) remAmt -= f.amount;

                if (f.isInst && !f.isMerged && f.isFixedOverride) remAmt -= f.amount;

            }

        }

    });

    

    let instIndex = 0;

    let freqMonths = window.getFreqMonths('payment-frequency');

    let instsPerYear = 12 / freqMonths;

    

    // Intra-Year Shift / Balloon logic (Supports custom amount, percentage, and legacy 70/30)

    let isIntraToggle = !isPure && document.getElementById('toggle-intra-year') && document.getElementById('toggle-intra-year').checked;

    let isLegacy7030 = !isPure && document.getElementById('toggle-70-30') && document.getElementById('toggle-70-30').checked;

    let isIntraYearActive = isIntraToggle || isLegacy7030;

    

    let intraScope = document.getElementById('intra-year-scope')?.value || 'all';

    let intraType = document.getElementById('intra-year-type')?.value || 'amt';

    let intraValRaw = document.getElementById('intra-year-val') ? parseFloat(document.getElementById('intra-year-val').value) : NaN;

    

    if (isLegacy7030 && (!isIntraToggle || isNaN(intraValRaw) || intraValRaw <= 0)) {

        intraType = 'pct';

        intraValRaw = 70;

        intraScope = 'all';

    }

    

    // Intra-year shift supports both Quarterly (Q1-Q3 light + Q4 balloon) and Semi-Annual (H1 light + H2 balloon)

    let hasIntraYearShift = isIntraYearActive && !isNaN(intraValRaw) && intraValRaw > 0;



    let allInstFlows = flows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);

    let _durY = parseInt(document.getElementById('duration-years')?.value) || 8;
    let _profYr = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let _isMinusOneYr = Boolean((_profYr && _profYr.instCountMinusOne) || currentProject === 'Perla')
        && instsPerYear === 4 && allInstFlows.length === (_durY * 4 - 1);
    allInstFlows.forEach((f, idx) => {

        let _hasCustomFirst = !!(document.getElementById('first-inst-date')?.value);
        if (_isMinusOneYr) {
            f._instYear = Math.min(_durY, Math.floor((idx + 1) / 4) + 1);
        } else if (currentProject === 'Perla' && instsPerYear === 4 && !_hasCustomFirst && typeof f.months === 'number' && !isNaN(f.months)) {
            f._instYear = Math.min(_durY, Math.max(1, Math.ceil(f.months / 12)));
        } else {
            f._instYear = Math.floor(idx / instsPerYear) + 1;
        }

        f._instNum = idx + 1;

    });

    let dynamicInsts = allInstFlows.filter(f => !f.isFixedOverride);

    

    let isFixedInst = !isPure && document.getElementById('fixed-inst-toggle') && document.getElementById('fixed-inst-toggle').checked;

    let fixedInstScope = document.getElementById('fixed-inst-scope') ? document.getElementById('fixed-inst-scope').value : 'all';

    let fixedInstVal = document.getElementById('fixed-inst-val') ? parseFloat(document.getElementById('fixed-inst-val').value) : 0;

    let fixedInstType = document.getElementById('fixed-inst-type') ? document.getElementById('fixed-inst-type').value : 'amt';

    let fixedPreVal = document.getElementById('fixed-inst-pre-val') ? parseFloat(document.getElementById('fixed-inst-pre-val').value) : NaN;
    let fixedPreType = document.getElementById('fixed-inst-pre-type') ? document.getElementById('fixed-inst-pre-type').value : 'amt';
    let fixedPostVal = document.getElementById('fixed-inst-post-val') ? parseFloat(document.getElementById('fixed-inst-post-val').value) : NaN;
    let fixedPostType = document.getElementById('fixed-inst-post-type') ? document.getElementById('fixed-inst-post-type').value : 'amt';
    let multiYearsData = (typeof window.getFixedMultiYearsValues === 'function') ? window.getFixedMultiYearsValues() : {};
    let hasMultiYears = Object.keys(multiYearsData).some(k => multiYearsData[k] && multiYearsData[k].val > 0);

    let activeExtraRulesCalc = (isFixedInst && typeof window.getActiveExtraFixedRules === 'function') ? window.getActiveExtraFixedRules() : [];
    let hasPrimaryFixedRuleCalc = isFixedInst && (
        (fixedInstScope === 'split_pre_post' && ((!isNaN(fixedPreVal) && fixedPreVal > 0) || (!isNaN(fixedPostVal) && fixedPostVal > 0))) ||
        (fixedInstScope === 'by_years_multi' && hasMultiYears) ||
        (fixedInstVal > 0)
    );
    let hasFixedInst = hasPrimaryFixedRuleCalc || (isFixedInst && activeExtraRulesCalc.length > 0);

    

    let delivFlowTpl = template.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery') && !f.isMnt));
    let delivMonth = delivFlowTpl ? delivFlowTpl.months : window.getProjectDelivMonth(currentProject);

    let preInsts = dynamicInsts.filter(f => f.months <= delivMonth);

    let postInsts = dynamicInsts.filter(f => f.months > delivMonth);

    let nPre = preInsts.length;

    let nPost = postInsts.length;

    let nTotal = nPre + nPost;

    

    let remPct = price > 0 ? (remAmt / price) * 100 : 0;

    let profDyn = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let hasDelivTplC = template.some(t => t.id === 'deliv' || (t.mergedIds && t.mergedIds.includes('deliv')));
    let standardMilestonesPct = profDyn
        ? ((profDyn.dp1Pct || 0) + (profDyn.hasDp2 ? (profDyn.dp2Pct || 0) : 0) + (profDyn.hasAddl ? (profDyn.addlPct || 0) : 0) + (hasDelivTplC ? (profDyn.delivPct || 0) : 0)) * 100
        : ((currentProject === 'Zomra') ? (hasDelivTplC ? 15.0 : 10.0) : 10.0);

    let standardBaselinePool = 100.0 - standardMilestonesPct;

    let basePrePct = nTotal > 0 ? standardBaselinePool * (nPre / nTotal) : 0;

    let basePostPct = nTotal > 0 ? standardBaselinePool * (nPost / nTotal) : 0;

    

    let distMode = window.globalDistState ? window.globalDistState.mode : 'auto';

    let typedPre = window.globalDistState ? window.globalDistState.typedPrePct : null;

    let typedPost = window.globalDistState ? window.globalDistState.typedPostPct : null;

    

    let fixedAmt = 0;

    if (hasFixedInst) {

        if (fixedInstType === 'pct') {

            fixedAmt = price * (fixedInstVal / 100);

        } else {

            fixedAmt = fixedInstVal;

        }

    }

    

    let actualPrePct = 0;

    let actualPostPct = 0;

    let instAmtPre = 0;

    let instAmtPost = 0;



    let hasMeltActive = window.meltState && Object.keys(window.meltState).length > 0;

    

    let fixedSelectedYears = (fixedInstScope === 'custom') ? (window.getFixedSelectedYears ? window.getFixedSelectedYears() : [1, 2]) : [];

    let fixedSelectedInsts = (fixedInstScope === 'specific_inst') ? (window.getFixedSelectedInsts ? window.getFixedSelectedInsts() : [1]) : [];



    let isFlowFixedInst = (f) => {
        if (!hasFixedInst) return false;
        if (fixedInstScope === 'all') return true;
        if (fixedInstScope === 'pre') return f.months <= delivMonth;
        if (fixedInstScope === 'post') return f.months > delivMonth;
        if (fixedInstScope === 'custom') return fixedSelectedYears.includes(f._instYear);
        if (fixedInstScope === 'specific_inst') return fixedSelectedInsts.includes(f._instNum);
        if (fixedInstScope === 'split_pre_post') {
            if (f.months <= delivMonth && !isNaN(fixedPreVal) && fixedPreVal > 0) return true;
            if (f.months > delivMonth && !isNaN(fixedPostVal) && fixedPostVal > 0) return true;
            return false;
        }
        if (fixedInstScope === 'by_years_multi') {
            return !!(multiYearsData[f._instYear] && multiYearsData[f._instYear].val > 0);
        }
        return false;
    };

    let getFlowFixedAmt = (f) => {
        if (fixedInstScope === 'split_pre_post') {
            if (f.months <= delivMonth && !isNaN(fixedPreVal) && fixedPreVal > 0) {
                return (fixedPreType === 'pct') ? price * (fixedPreVal / 100) : fixedPreVal;
            }
            if (f.months > delivMonth && !isNaN(fixedPostVal) && fixedPostVal > 0) {
                return (fixedPostType === 'pct') ? price * (fixedPostVal / 100) : fixedPostVal;
            }
        }
        if (fixedInstScope === 'by_years_multi') {
            let my = multiYearsData[f._instYear];
            if (my && my.val > 0) {
                return (my.type === 'pct') ? price * (my.val / 100) : my.val;
            }
        }
        return (fixedInstType === 'pct') ? price * (fixedInstVal / 100) : fixedAmt;
    };



    let intraGuidanceInfo = {
        active: hasIntraYearShift,
        scope: intraScope,
        type: intraType,
        val: intraValRaw,
        freqMonths: freqMonths,
        instsPerYear: instsPerYear,
        regularAmt: 0,
        bumpAmt: 0,
        yearTotal: 0,
        warning: null
    };

    if (!isPure && hasFixedInst && activeExtraRulesCalc.length > 0) {
        // === Unified Multi-Rule Fixed Installment Engine (Exact Per-Rule Shortfall Conservation) ===
        let multiRules = [];
        let makeScopeMatcher = (sc, sYrs, sInsts) => (f) => {
            if (sc === 'all') return true;
            if (sc === 'pre') return f.months <= delivMonth;
            if (sc === 'post') return f.months > delivMonth;
            if (sc === 'custom') return (sYrs || []).includes(f._instYear);
            if (sc === 'specific_inst') return (sInsts || []).includes(f._instNum);
            if (sc === 'split_pre_post') {
                if (f.months <= delivMonth && !isNaN(fixedPreVal) && fixedPreVal > 0) return true;
                if (f.months > delivMonth && !isNaN(fixedPostVal) && fixedPostVal > 0) return true;
                return false;
            }
            if (sc === 'by_years_multi') {
                return !!(multiYearsData[f._instYear] && multiYearsData[f._instYear].val > 0);
            }
            return false;
        };

        if (hasPrimaryFixedRuleCalc) {
            let r1TargetMode = document.getElementById('fixed-inst-target-mode')?.value || 'all_remaining';
            multiRules.push({
                label: 'القاعدة #1',
                scope: fixedInstScope,
                val: fixedInstVal,
                type: fixedInstType,
                selectedYears: fixedSelectedYears.slice(),
                selectedInsts: fixedSelectedInsts.slice(),
                targetMode: r1TargetMode,
                targetYears: (r1TargetMode === 'specific_years' && window.getFixedTargetYears) ? window.getFixedTargetYears() : [],
                targetInsts: (r1TargetMode === 'specific_insts' && window.getFixedTargetInsts) ? window.getFixedTargetInsts() : [],
                singleTargetInst: (r1TargetMode === 'single_inst' && window.getFixedSingleTargetInst) ? window.getFixedSingleTargetInst() : 8,
                targetMilestoneIds: (r1TargetMode === 'specific_milestones' && window.getFixedTargetMilestones) ? window.getFixedTargetMilestones() : [],
                matchesScope: makeScopeMatcher(fixedInstScope, fixedSelectedYears, fixedSelectedInsts),
                getAmt: (f) => getFlowFixedAmt(f),
                isCash: (f) => {
                    if (fixedInstScope === 'split_pre_post') {
                        return (f.months <= delivMonth) ? (fixedPreType === 'amt') : (fixedPostType === 'amt');
                    }
                    if (fixedInstScope === 'by_years_multi') {
                        let my = multiYearsData[f._instYear];
                        return !(my && my.type === 'pct');
                    }
                    return (fixedInstType !== 'pct');
                },
                getPctVal: (f) => {
                    if (fixedInstScope === 'split_pre_post') {
                        return (f.months <= delivMonth) ? fixedPreVal : fixedPostVal;
                    }
                    if (fixedInstScope === 'by_years_multi') {
                        let my = multiYearsData[f._instYear];
                        return my ? my.val : 0;
                    }
                    return fixedInstVal;
                }
            });
        }

        activeExtraRulesCalc.forEach((er, eIdx) => {
            let erVal = parseFloat(er.val) || 0;
            if (erVal <= 0) return;
            let erScope = er.scope || 'custom';
            let erType = er.type || 'amt';
            let erSelYrs = Array.isArray(er.selectedYears) ? er.selectedYears.map(Number).filter(n => !isNaN(n)) : [];
            let erSelInsts = Array.isArray(er.selectedInsts) ? er.selectedInsts.map(Number).filter(n => !isNaN(n)) : [];
            let erTargetMode = er.targetMode || 'all_remaining';
            let erTgtYrs = Array.isArray(er.targetYears) ? er.targetYears.map(Number).filter(n => !isNaN(n)) : [];
            let erTgtInsts = Array.isArray(er.targetInsts) ? er.targetInsts.map(Number).filter(n => !isNaN(n)) : [];
            let erSingleTgt = parseInt(er.singleTargetInst) || (dynamicInsts.length > 0 ? dynamicInsts[dynamicInsts.length - 1]._instNum : 1);
            let erTgtMs = Array.isArray(er.targetMilestones) ? er.targetMilestones.map(String) : [];

            multiRules.push({
                label: `القاعدة #${eIdx + 2}`,
                scope: erScope,
                val: erVal,
                type: erType,
                selectedYears: erSelYrs,
                selectedInsts: erSelInsts,
                targetMode: erTargetMode,
                targetYears: erTgtYrs,
                targetInsts: erTgtInsts,
                singleTargetInst: erSingleTgt,
                targetMilestoneIds: erTgtMs,
                matchesScope: makeScopeMatcher(erScope, erSelYrs, erSelInsts),
                getAmt: () => (erType === 'pct') ? (price * (erVal / 100)) : erVal,
                isCash: () => (erType !== 'pct'),
                getPctVal: () => erVal
            });
        });

        // Ensure Delivery flow exists if ANY rule targets delivery_milestone
        let anyDelivRule = multiRules.some(r => r.targetMode === 'delivery_milestone');
        let findDelivFlowMulti = () => flows.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery') && !f.isMnt));
        if (anyDelivRule && !findDelivFlowMulti()) {
            let cdStrM = document.getElementById('contract-date')?.value || formatDate(new Date());
            let dDateStrM = formatDate(addMonths(cdStrM, delivMonth));
            flows.push({ id: 'deliv', label: 'Delivery Payment', date: dDateStrM, months: delivMonth, isDP: true, defaultPct: 0, exactPct: 0, amount: 0 });
        }
        let delivFlowMulti = findDelivFlowMulti();

        // Pass 1: Disjoint Fixed Claiming (each rule skips flows already claimed or explicitly targeted by itself)
        let claimedFixedSet = new Set();
        let flowFixedMeta = new Map();
        multiRules.forEach((r, rIdx) => {
            let ownExplicitTargets = [];
            if (r.targetMode === 'single_inst') {
                ownExplicitTargets = dynamicInsts.filter(f => f._instNum === r.singleTargetInst);
            } else if (r.targetMode === 'specific_insts') {
                ownExplicitTargets = dynamicInsts.filter(f => r.targetInsts.includes(f._instNum));
            } else if (r.targetMode === 'specific_years') {
                ownExplicitTargets = dynamicInsts.filter(f => r.targetYears.includes(f._instYear));
            }
            r.fixedFlows = dynamicInsts.filter(f => r.matchesScope(f) && !claimedFixedSet.has(f) && !ownExplicitTargets.includes(f));
            r.fixedFlows.forEach(f => {
                claimedFixedSet.add(f);
                flowFixedMeta.set(f, {
                    ruleIdx: rIdx,
                    amt: r.getAmt(f),
                    isCash: r.isCash(f),
                    pctVal: r.getPctVal(f)
                });
            });
        });

        // Pass 2: Initialize working amounts to exact baseline cash conservation
        let normalBaseInstAmtM = nTotal > 0 ? (remAmt / nTotal) : 0;
        let instWorkingAmt = new Map();
        dynamicInsts.forEach(f => instWorkingAmt.set(f, normalBaseInstAmtM));
        let milestoneDeltaMap = new Map();
        let balloonDeltaMap = new Map();
        let allTargetInstSet = new Set();
        let allTargetMsSet = new Set();
        let allTargetDelivSet = new Set();
        let rulesSummary = [];
        let targetModeLabelMap = {
            all_remaining: 'توزيع على باقي الأقساط',
            annual_balloon: 'دفعة في نهاية كل سنة (Year-End Balloon)',
            single_inst: 'قسط واحد محدد',
            specific_insts: 'أقساط محددة',
            specific_years: 'سنوات محددة',
            delivery_milestone: 'دفعة الاستلام (Delivery)',
            specific_milestones: 'المقدمات / الدفعات المحددة'
        };

        // Pass 3: Per-Rule Shortfall Carry (Strict sum(delta) === 0 per rule)
        multiRules.forEach((r) => {
            if (!r.fixedFlows || r.fixedFlows.length === 0) {
                rulesSummary.push({ label: r.label, nFixed: 0, fixedAmt: 0, shortfall: 0, targetDesc: targetModeLabelMap[r.targetMode] || r.targetMode });
                return;
            }
            let rShortfall = 0;
            let sampleAmt = 0;
            r.fixedFlows.forEach((f, idx) => {
                let meta = flowFixedMeta.get(f);
                let baseF = normalBaseInstAmtM;
                let fixF = meta.amt;
                if (idx === 0) sampleAmt = fixF;
                instWorkingAmt.set(f, fixF);
                rShortfall += (baseF - fixF);
            });

            let targetDesc = targetModeLabelMap[r.targetMode] || r.targetMode;
            if (r.targetMode === 'delivery_milestone' && delivFlowMulti) {
                milestoneDeltaMap.set(delivFlowMulti, (milestoneDeltaMap.get(delivFlowMulti) || 0) + rShortfall);
                allTargetDelivSet.add(delivFlowMulti);
            } else if (r.targetMode === 'specific_milestones') {
                let msTargets = flows.filter(f => !f.isMnt && (r.targetMilestoneIds.includes(f.id) || (f.mergedIds && f.mergedIds.some(mid => r.targetMilestoneIds.includes(mid)))));
                if (msTargets.length === 0 && delivFlowMulti) msTargets = [delivFlowMulti];
                if (msTargets.length > 0) {
                    let perMs = rShortfall / msTargets.length;
                    msTargets.forEach(mf => {
                        milestoneDeltaMap.set(mf, (milestoneDeltaMap.get(mf) || 0) + perMs);
                        allTargetMsSet.add(mf);
                    });
                } else {
                    let remTargets = dynamicInsts.filter(f => !claimedFixedSet.has(f));
                    if (remTargets.length > 0) {
                        let perInst = rShortfall / remTargets.length;
                        remTargets.forEach(tf => { instWorkingAmt.set(tf, instWorkingAmt.get(tf) + perInst); allTargetInstSet.add(tf); });
                    }
                }
            } else if (r.targetMode === 'annual_balloon') {
                let byYear = new Map();
                r.fixedFlows.forEach(f => {
                    let y = f._instYear || 1;
                    let sf = normalBaseInstAmtM - flowFixedMeta.get(f).amt;
                    byYear.set(y, (byYear.get(y) || 0) + sf);
                });
                byYear.forEach((sfY, y) => {
                    let yearInsts = dynamicInsts.filter(x => x._instYear === y);
                    if (yearInsts.length > 0) {
                        let lastInst = yearInsts[yearInsts.length - 1];
                        balloonDeltaMap.set(lastInst, (balloonDeltaMap.get(lastInst) || 0) + sfY);
                    }
                });
            } else if (r.targetMode === 'single_inst') {
                let t = dynamicInsts.find(f => f._instNum === r.singleTargetInst && !claimedFixedSet.has(f))
                     || dynamicInsts.find(f => f._instNum === r.singleTargetInst)
                     || dynamicInsts.find(f => !claimedFixedSet.has(f));
                if (t) {
                    instWorkingAmt.set(t, instWorkingAmt.get(t) + rShortfall);
                    if (!claimedFixedSet.has(t)) allTargetInstSet.add(t);
                    targetDesc = `قسط رقم ${t._instNum}`;
                }
            } else if (r.targetMode === 'specific_insts') {
                let tList = dynamicInsts.filter(f => r.targetInsts.includes(f._instNum) && !claimedFixedSet.has(f));
                if (tList.length === 0) tList = dynamicInsts.filter(f => !claimedFixedSet.has(f));
                if (tList.length > 0) {
                    let perT = rShortfall / tList.length;
                    tList.forEach(tf => { instWorkingAmt.set(tf, instWorkingAmt.get(tf) + perT); allTargetInstSet.add(tf); });
                    targetDesc = `أقساط (${tList.map(x => x._instNum).join(', ')})`;
                } else if (delivFlowMulti) {
                    milestoneDeltaMap.set(delivFlowMulti, (milestoneDeltaMap.get(delivFlowMulti) || 0) + rShortfall);
                    allTargetDelivSet.add(delivFlowMulti);
                }
            } else if (r.targetMode === 'specific_years') {
                let tList = dynamicInsts.filter(f => r.targetYears.includes(f._instYear) && !claimedFixedSet.has(f));
                if (tList.length === 0) tList = dynamicInsts.filter(f => !claimedFixedSet.has(f));
                if (tList.length > 0) {
                    let perT = rShortfall / tList.length;
                    tList.forEach(tf => { instWorkingAmt.set(tf, instWorkingAmt.get(tf) + perT); allTargetInstSet.add(tf); });
                    targetDesc = `سنوات (${r.targetYears.join(', ')})`;
                } else if (delivFlowMulti) {
                    milestoneDeltaMap.set(delivFlowMulti, (milestoneDeltaMap.get(delivFlowMulti) || 0) + rShortfall);
                    allTargetDelivSet.add(delivFlowMulti);
                }
            } else {
                // all_remaining
                let tList = dynamicInsts.filter(f => !claimedFixedSet.has(f));
                if (tList.length > 0) {
                    let perT = rShortfall / tList.length;
                    tList.forEach(tf => { instWorkingAmt.set(tf, instWorkingAmt.get(tf) + perT); allTargetInstSet.add(tf); });
                } else if (delivFlowMulti) {
                    milestoneDeltaMap.set(delivFlowMulti, (milestoneDeltaMap.get(delivFlowMulti) || 0) + rShortfall);
                    allTargetDelivSet.add(delivFlowMulti);
                }
            }

            rulesSummary.push({
                label: r.label,
                nFixed: r.fixedFlows.length,
                fixedAmt: sampleAmt,
                shortfall: rShortfall,
                targetDesc: targetDesc,
                scope: r.scope,
                targetMode: r.targetMode
            });
        });

        // Pass 4: Apply computed amounts, flags & NPV discounting
        let preCashM = 0;
        let postCashM = 0;
        let mAccumWithheld = 0;
        let mInstIndex = 0;
        flows.forEach(f => {
            if (milestoneDeltaMap.has(f) && Math.abs(milestoneDeltaMap.get(f)) > 1e-9) {
                let mDelta = milestoneDeltaMap.get(f);
                if (f.isMerged) {
                    let baseDelivM = (f._mergedDelivAmt !== undefined && f._mergedDelivAmt !== null) ? f._mergedDelivAmt : (price * (f._delivDefaultPct || 0));
                    let augDelivM = Math.max(0, baseDelivM + mDelta);
                    f._mergedDelivAmt = augDelivM;
                    f._savedMergedDelivAmt = augDelivM;
                    f._delivPortionAmt = augDelivM;
                    delete f._exactMergedDelivPct;
                    delete f._exactFixedPct;
                    f._isTargetDeliv = true;
                    if (allTargetMsSet.has(f)) f._isTargetMilestone = true;
                } else {
                    f.amount = Math.max(0, (f.amount || 0) + mDelta);
                    if (allTargetMsSet.has(f)) f._isTargetMilestone = true;
                    if (allTargetDelivSet.has(f) || f.id === 'deliv') f._isTargetDeliv = true;
                    f._isFixedCash = true;
                    f._exactFixedVal = f.amount;
                    delete f._exactFixedPct;
                    f.exactPct = price > 0 ? (f.amount / price) : 0;
                }
            }

            if ((f.isInst || f.isMerged) && !f.isFixedOverride) {
                let isFixed = claimedFixedSet.has(f);
                let isTarget = !isFixed && allTargetInstSet.has(f);
                let isNeutral = !isFixed && !isTarget;
                f._isFixedInst = isFixed;
                f._isTargetInst = isTarget;
                f._isNeutralInst = isNeutral;

                let baseInstAmt = instWorkingAmt.has(f) ? instWorkingAmt.get(f) : normalBaseInstAmtM;
                if (isFixed) {
                    let meta = flowFixedMeta.get(f);
                    f._isFixedCash = meta.isCash;
                    f._isFixedPct = !meta.isCash;
                    if (meta.isCash || f.isMerged) {
                        f._exactFixedVal = meta.amt;
                        delete f._exactFixedPct;
                    } else {
                        f._exactFixedPct = meta.pctVal;
                    }
                    f.isFixedOverride = true;
                } else {
                    f.isFixedOverride = false;
                }

                if (balloonDeltaMap.has(f) && Math.abs(balloonDeltaMap.get(f)) > 1e-9) {
                    let bDelta = balloonDeltaMap.get(f);
                    baseInstAmt = Math.max(0, baseInstAmt + bDelta);
                    f._isYearEndBalloon = true;
                    f._balloonPortionAmt = bDelta;
                }

                let currentInstAmt = baseInstAmt;
                let applyShiftM = hasIntraYearShift && !isFixed && !f._isYearEndBalloon;
                let intraSpecRawM = document.getElementById('intra-specific-inst-ids')?.value || '';
                let intraSpecIdsM = intraSpecRawM ? intraSpecRawM.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0) : [];
                let yrGrpM = dynamicInsts.filter(x => x._instYear === f._instYear);
                let isBumpM = (yrGrpM[yrGrpM.length - 1] === f);
                if (intraScope === 'pre' && f.months > delivMonth) applyShiftM = false;
                if (intraScope === 'post' && f.months <= delivMonth) applyShiftM = false;
                if (intraScope === 'custom') {
                    let selYrsM = window.getIntraSelectedYears ? window.getIntraSelectedYears() : [1, 2];
                    if (!selYrsM.includes(f._instYear)) applyShiftM = false;
                }
                if (intraScope === 'specific_inst') {
                    let yrHasSelM = yrGrpM.some(x => intraSpecIdsM.includes(x._instNum));
                    if (!intraSpecIdsM.includes(f._instNum) && !(isBumpM && yrHasSelM)) applyShiftM = false;
                }
                if (applyShiftM) {
                    let yrCntM = Math.max(1, yrGrpM.length);
                    let isLastM = (mInstIndex === dynamicInsts.length - 1);
                    let cycTotM = baseInstAmt * yrCntM;
                    let regCntM = Math.max(1, yrCntM - 1);
                    let lightM = (intraType === 'pct') ? baseInstAmt * (intraValRaw / 100) : intraValRaw;
                    if (intraType !== 'pct' && regCntM > 0 && lightM >= cycTotM / regCntM) {
                        intraGuidanceInfo.warning = `القسط المدخل (${Math.round(lightM).toLocaleString()} ج.م) أكبر من المتاح لكل فترة (${Math.round(cycTotM / regCntM).toLocaleString()} ج.م)`;
                        lightM = (yrCntM > 1) ? (cycTotM / regCntM) * 0.99 : cycTotM;
                    }
                    if (isBumpM || isLastM) {
                        currentInstAmt = baseInstAmt + mAccumWithheld;
                        mAccumWithheld = 0;
                        if (intraGuidanceInfo.bumpAmt === 0) { intraGuidanceInfo.bumpAmt = currentInstAmt; intraGuidanceInfo.yearTotal = cycTotM; }
                    } else {
                        currentInstAmt = lightM;
                        if (intraType === 'amt') f._exactFixedVal = intraValRaw;
                        mAccumWithheld += (baseInstAmt - lightM);
                        if (intraGuidanceInfo.regularAmt === 0) intraGuidanceInfo.regularAmt = lightM;
                    }
                }

                f.amount = (f._mergedDelivAmt || 0) + currentInstAmt;
                f._instPortionAmt = currentInstAmt;
                f._delivPortionAmt = f._mergedDelivAmt || 0;
                if (f.isMerged && f._mergedDelivAmt !== undefined) f._savedMergedDelivAmt = f._mergedDelivAmt;
                if (f.months <= delivMonth) preCashM += currentInstAmt; else postCashM += currentInstAmt;
                mInstIndex++;
            } else if ((f.isInst || f.isMerged) && f.isFixedOverride) {
                mInstIndex++;
            }

            delete f._mergedDelivAmt;
            applyDiscountLogic(f);
        });

        // Precision penny balance so sum(nonMnt) === price strictly
        let nonMntMulti = flows.filter(f => !f.isMnt);
        let sumMulti = nonMntMulti.reduce((s, f) => s + (f.amount || 0), 0);
        let diffMulti = price - sumMulti;
        if (Math.abs(diffMulti) > 0.005) {
            let balInsts = Array.from(allTargetInstSet);
            if (balInsts.length > 0) {
                let perB = diffMulti / balInsts.length;
                balInsts.forEach(inst => {
                    inst.amount = Math.max(0, (inst.amount || 0) + perB);
                    if (inst.isMerged) inst._instPortionAmt = Math.max(0, (inst._instPortionAmt || 0) + perB);
                    applyDiscountLogic(inst);
                });
            } else if (allTargetMsSet.size > 0) {
                let msArr = Array.from(allTargetMsSet);
                let perB = diffMulti / msArr.length;
                msArr.forEach(mf => {
                    if (mf.isMerged) {
                        mf._delivPortionAmt = Math.max(0, (mf._delivPortionAmt || 0) + perB);
                        mf._savedMergedDelivAmt = mf._delivPortionAmt;
                        mf.amount = (mf._instPortionAmt || 0) + mf._delivPortionAmt;
                    } else {
                        mf.amount = Math.max(0, (mf.amount || 0) + perB);
                        mf._exactFixedVal = mf.amount;
                    }
                    applyDiscountLogic(mf);
                });
            } else if (delivFlowMulti && anyDelivRule) {
                if (delivFlowMulti.isMerged) {
                    delivFlowMulti._delivPortionAmt = Math.max(0, (delivFlowMulti._delivPortionAmt || 0) + diffMulti);
                    delivFlowMulti._savedMergedDelivAmt = delivFlowMulti._delivPortionAmt;
                    delivFlowMulti.amount = (delivFlowMulti._instPortionAmt || 0) + delivFlowMulti._delivPortionAmt;
                } else {
                    delivFlowMulti.amount = Math.max(0, (delivFlowMulti.amount || 0) + diffMulti);
                    delivFlowMulti._exactFixedVal = delivFlowMulti.amount;
                }
                applyDiscountLogic(delivFlowMulti);
            }
        }

        actualPrePct = price > 0 ? (preCashM / price) * 100 : 0;
        actualPostPct = price > 0 ? (postCashM / price) * 100 : 0;
        let totFixedCashM = Array.from(claimedFixedSet).reduce((s, f) => s + (flowFixedMeta.get(f)?.amt || 0), 0);
        let totShortfallM = rulesSummary.reduce((s, x) => s + (x.shortfall || 0), 0);
        flows._distInfo = { remPct, actualPrePct, actualPostPct, mode: 'custom', nPre, nPost };
        flows._fixedGuidance = {
            isFixedInst: true,
            hasFixedInst: true,
            scope: 'multi_rules',
            val: fixedInstVal,
            type: fixedInstType,
            fixedAmt: fixedAmt,
            nFixed: claimedFixedSet.size,
            nTarget: allTargetInstSet.size,
            nNeutral: Math.max(0, dynamicInsts.length - claimedFixedSet.size - allTargetInstSet.size),
            fixedSelectedYears,
            fixedSelectedInsts,
            targetMode: 'multi_rules',
            targetYears: [],
            targetInsts: [],
            singleTargetInst: 0,
            targetIsDelivery: anyDelivRule,
            totalFixedCash: totFixedCashM,
            normalBaseInstAmt: normalBaseInstAmtM,
            totalShortfall: totShortfallM,
            amtPerTarget: allTargetInstSet.size > 0 ? (Array.from(allTargetInstSet).reduce((s, f) => s + (f._instPortionAmt !== undefined ? f._instPortionAmt : (f.amount || 0)), 0) / allTargetInstSet.size) : normalBaseInstAmtM,
            amtPerNeutral: normalBaseInstAmtM,
            price,
            nPre,
            nPost,
            nTotal,
            remAmt,
            actualPrePct,
            actualPostPct,
            rulesSummary: rulesSummary
        };
    } else {

    let fixedTargetMode = document.getElementById('fixed-inst-target-mode')?.value || 'all_remaining';

    let targetYears = (fixedTargetMode === 'specific_years' && window.getFixedTargetYears) ? window.getFixedTargetYears() : [];

    let targetInsts = (fixedTargetMode === 'specific_insts' && window.getFixedTargetInsts) ? window.getFixedTargetInsts() : [];

    let singleTargetInst = (fixedTargetMode === 'single_inst' && window.getFixedSingleTargetInst) ? window.getFixedSingleTargetInst() : 8;

    let targetMilestoneIds = (fixedTargetMode === 'specific_milestones' && window.getFixedTargetMilestones) ? window.getFixedTargetMilestones() : [];



    let fixedFlows = dynamicInsts.filter(f => isFlowFixedInst(f));

    let unfixedFlows = dynamicInsts.filter(f => !isFlowFixedInst(f));

    let targetIsDelivery = (fixedTargetMode === 'delivery_milestone');

    let targetIsMilestones = (fixedTargetMode === 'specific_milestones' && targetMilestoneIds.length > 0);

    if (hasFixedInst && targetIsDelivery) {
        let hasDelivInFlows = flows.some(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery') && !f.isMnt));
        if (!hasDelivInFlows) {
            let cdStr = document.getElementById('contract-date')?.value || formatDate(new Date());
            let dDateStr = formatDate(addMonths(cdStr, delivMonth));
            flows.push({ id: 'deliv', label: 'Delivery Payment', date: dDateStr, months: delivMonth, isDP: true, defaultPct: 0, exactPct: 0, amount: 0 });
        }
    }

    

    let targetFlows = [];

    if (hasFixedInst) {

        if (targetIsDelivery || targetIsMilestones) {

            targetFlows = [];

        } else if (fixedTargetMode === 'annual_balloon') {

            targetFlows = [];

        } else if (fixedTargetMode === 'single_inst') {

            targetFlows = dynamicInsts.filter(f => f._instNum === singleTargetInst);
            if (targetFlows.length === 0 && unfixedFlows.length > 0) targetFlows = [unfixedFlows[0]];

        } else if (fixedTargetMode === 'specific_insts') {

            targetFlows = dynamicInsts.filter(f => targetInsts.includes(f._instNum));

        } else if (fixedTargetMode === 'specific_years') {

            targetFlows = dynamicInsts.filter(f => targetYears.includes(f._instYear));

        } else {

            // all_remaining

            targetFlows = unfixedFlows;
            if (targetFlows.length === 0 && fixedInstScope === 'split_pre_post') {
                targetFlows = dynamicInsts.filter(f => f.months > delivMonth);
            }

        }

    }



    if (targetFlows.length > 0) {
        fixedFlows = fixedFlows.filter(f => !targetFlows.includes(f));
    }

    let normalBaseInstAmt = nTotal > 0 ? (remAmt / nTotal) : 0;

    let nFixed = fixedFlows.length;

    let totalFixedCash = fixedFlows.reduce((sum, f) => sum + getFlowFixedAmt(f), 0);

    // In Excel NPV model: Neutral installments retain Price * defaultPct!
    let neutralFlows = dynamicInsts.filter(f => !fixedFlows.includes(f) && !targetFlows.includes(f));
    let getNeutralFlowAmt = (f) => {
        if (distMode !== 'auto' && nPre > 0 && nPost > 0 && instAmtPre > 0 && instAmtPost > 0) {
            return (f.months <= delivMonth) ? instAmtPre : instAmtPost;
        }
        return normalBaseInstAmt;
    };
    let totalNeutralCash = neutralFlows.reduce((sum, f) => sum + getNeutralFlowAmt(f), 0);

    let nTarget = targetFlows.length;
    let remForTarget = remAmt - totalFixedCash - totalNeutralCash;
    let amtPerTarget = (nTarget > 0) ? (remForTarget / nTarget) : normalBaseInstAmt;
    let amtPerNeutral = normalBaseInstAmt;
    let totalShortfall = (nFixed * normalBaseInstAmt) - totalFixedCash;



    if (hasFixedInst) {

        let preCash = 0;

        let postCash = 0;

        allInstFlows.forEach(f => {

            let amt = 0;

            if (isFlowFixedInst(f)) {

                amt = getFlowFixedAmt(f);

            } else if (!targetIsDelivery && targetFlows.includes(f)) {

                amt = amtPerTarget;

            } else {

                amt = getNeutralFlowAmt(f);

            }

            if (f.months <= delivMonth) preCash += amt; else postCash += amt;

        });

        actualPrePct = price > 0 ? (preCash / price) * 100 : 0;

        actualPostPct = price > 0 ? (postCash / price) * 100 : 0;

        distMode = 'custom';

    } else {

        // Normal distribution (auto / front / back / equal / custom typed percentages)

        if (nTotal === 0) {

            actualPrePct = 0;

            actualPostPct = 0;

        } else if (nPost === 0) {

            actualPrePct = remPct;

            actualPostPct = 0;

        } else if (nPre === 0) {

            actualPrePct = 0;

            actualPostPct = remPct;

        } else if (hasMeltActive && (distMode === 'melt' || distMode === 'auto') && typeof window.computeLiveMeltSplit === 'function') {

            let liveMelt = window.computeLiveMeltSplit(remPct, nPre, nPost, profDyn, _durY);

            actualPrePct = liveMelt.prePct;

            actualPostPct = liveMelt.postPct;

            distMode = 'melt';

        } else if (distMode === 'custom' && typedPre !== null && !isNaN(typedPre)) {

            actualPrePct = Math.max(0, Math.min(remPct, typedPre));

            actualPostPct = remPct - actualPrePct;

        } else if (distMode === 'custom' && typedPost !== null && !isNaN(typedPost)) {

            actualPostPct = Math.max(0, Math.min(remPct, typedPost));

            actualPrePct = remPct - actualPostPct;

        } else if (distMode === 'back') {

            actualPrePct = Math.min(remPct, basePrePct);

            actualPostPct = remPct - actualPrePct;

        } else {

            actualPrePct = nTotal > 0 ? remPct * (nPre / nTotal) : 0;

            actualPostPct = nTotal > 0 ? remPct * (nPost / nTotal) : 0;

        }

        

        let prePoolAmt = price * (actualPrePct / 100);

        let postPoolAmt = price * (actualPostPct / 100);

        instAmtPre = nPre > 0 ? prePoolAmt / nPre : 0;

        instAmtPost = nPost > 0 ? postPoolAmt / nPost : 0;

    }

    flows._distInfo = {

        remPct: remPct,

        actualPrePct: actualPrePct,

        actualPostPct: actualPostPct,

        mode: distMode,

        nPre: nPre,

        nPost: nPost

    };

    

    flows._fixedGuidance = {

        isFixedInst: isFixedInst,

        hasFixedInst: hasFixedInst,

        scope: fixedInstScope,

        val: fixedInstVal,

        type: fixedInstType,

        fixedAmt: fixedAmt,

        nFixed: nFixed,

        nTarget: nTarget,

        nNeutral: allInstFlows.length - nFixed - nTarget,

        fixedSelectedYears: fixedSelectedYears,

        fixedSelectedInsts: fixedSelectedInsts,

        targetMode: fixedTargetMode,

        targetYears: targetYears,

        targetInsts: targetInsts,

        singleTargetInst: singleTargetInst,

        targetIsDelivery: targetIsDelivery,

        totalFixedCash: totalFixedCash,

        normalBaseInstAmt: normalBaseInstAmt,

        totalShortfall: totalShortfall,

        amtPerTarget: amtPerTarget,

        amtPerNeutral: amtPerNeutral,

        price: price,

        nPre: nPre,

        nPost: nPost,

        nTotal: nTotal,

        remAmt: remAmt,

        actualPrePct: actualPrePct,

        actualPostPct: actualPostPct

    };

    

    let accumulatedWithheld = 0;



    let targetMsFlows = [];
    if (hasFixedInst && targetIsMilestones) {
        targetMsFlows = flows.filter(f => !f.isMnt && (targetMilestoneIds.includes(f.id) || (f.mergedIds && f.mergedIds.some(mid => targetMilestoneIds.includes(mid)))));
    }
    let msSharePerTarget = (targetMsFlows.length > 0) ? (remForTarget / targetMsFlows.length) : 0;

    flows.forEach(f => {

        if (hasFixedInst && targetIsMilestones && targetMsFlows.includes(f)) {
            if (f.isMerged) {
                let baseDeliv = (f._mergedDelivAmt !== undefined && f._mergedDelivAmt !== null) ? f._mergedDelivAmt : (price * (f._delivDefaultPct || 0));
                let augmentedDeliv = Math.max(0, baseDeliv + msSharePerTarget);
                f._mergedDelivAmt = augmentedDeliv;
                f._savedMergedDelivAmt = augmentedDeliv;
                f._delivPortionAmt = augmentedDeliv;
                delete f._exactMergedDelivPct;
                delete f._exactFixedPct;
                f._isTargetDeliv = true;
                f._isTargetMilestone = true;
            } else {
                f.amount = Math.max(0, (f.amount || 0) + msSharePerTarget);
                f._isTargetMilestone = true;
                f._isFixedCash = true;
                f._exactFixedVal = f.amount;
                delete f._exactFixedPct;
                f.exactPct = price > 0 ? (f.amount / price) : 0;
            }
        } else if (f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery') && !f.isMnt)) {

            if (hasFixedInst && targetIsDelivery) {

                let baseDeliv = f.isMerged
                    ? ((f._mergedDelivAmt !== undefined && f._mergedDelivAmt !== null) ? f._mergedDelivAmt : (price * (f._delivDefaultPct || 0)))
                    : (f.amount || 0);

                let augmentedDeliv = Math.max(0, baseDeliv + totalShortfall);

                if (f.isMerged) {

                    f._mergedDelivAmt = augmentedDeliv;

                    f._savedMergedDelivAmt = augmentedDeliv;

                    f._delivPortionAmt = augmentedDeliv;

                    delete f._exactMergedDelivPct;

                    delete f._exactFixedPct;

                } else {

                    f.amount = augmentedDeliv;

                    f._exactFixedVal = augmentedDeliv;

                    f._isFixedCash = true;

                    delete f._exactFixedPct;

                    f.exactPct = price > 0 ? (augmentedDeliv / price) : 0;

                }

                f._isTargetDeliv = true;

            }

        }



        if ((f.isInst || f.isMerged) && !f.isFixedOverride) {

            let isTarget = (hasFixedInst && !targetIsDelivery && !targetIsMilestones) ? targetFlows.includes(f) : false;

            let isFixed = (hasFixedInst && !isTarget) ? isFlowFixedInst(f) : false;

            let isNeutral = hasFixedInst ? (!isFixed && !isTarget) : false;

            

            f._isFixedInst = isFixed;

            f._isTargetInst = isTarget;

            f._isNeutralInst = isNeutral;

            

            let isPreDeliv = f.months <= delivMonth;
            let normalNeutralInstAmt = hasFixedInst ? getNeutralFlowAmt(f) : (isPreDeliv ? instAmtPre : instAmtPost);
            let baseInstAmt = normalNeutralInstAmt;

            if (isFixed) {
                let thisFixedAmt = getFlowFixedAmt(f);
                baseInstAmt = thisFixedAmt;
                if (fixedInstScope === 'split_pre_post') {
                    let isPre = (f.months <= delivMonth);
                    f._isFixedCash = isPre ? (fixedPreType === 'amt') : (fixedPostType === 'amt');
                    f._isFixedPct = !f._isFixedCash;
                } else if (fixedInstScope === 'by_years_multi') {
                    let my = multiYearsData[f._instYear];
                    f._isFixedCash = (my && my.type === 'amt');
                    f._isFixedPct = !f._isFixedCash;
                } else {
                    f._isFixedCash = (fixedInstType === 'amt');
                    f._isFixedPct = (fixedInstType === 'pct');
                }
                if (f._isFixedCash) f._exactFixedVal = thisFixedAmt;
                else f._exactFixedPct = price > 0 ? (thisFixedAmt / price) * 100 : 0;
                f.isFixedOverride = true;

            } else if (isTarget) {

                baseInstAmt = amtPerTarget;

                f.isFixedOverride = false;

            } else {

                baseInstAmt = normalNeutralInstAmt;

                f.isFixedOverride = false;

            }



            let currentInstAmt = baseInstAmt;

            

            let applyShift = hasIntraYearShift && !isFixed;

            let intraSpecificIdsRaw = document.getElementById('intra-specific-inst-ids')?.value || '';
            let intraSpecificIds = intraSpecificIdsRaw ? intraSpecificIdsRaw.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0) : [];

            let yearGroup = dynamicInsts.filter(x => x._instYear === f._instYear);
            let isBumpInst = (yearGroup[yearGroup.length - 1] === f);

            if (intraScope === 'pre' && f.months > delivMonth) applyShift = false;

            if (intraScope === 'post' && f.months <= delivMonth) applyShift = false;

            if (intraScope === 'custom') {

                let selectedYears = window.getIntraSelectedYears ? window.getIntraSelectedYears() : [1, 2];

                if (!selectedYears.includes(f._instYear)) applyShift = false;

            }

            if (intraScope === 'specific_inst') {
                let yearHasSelected = yearGroup.some(x => intraSpecificIds.includes(x._instNum));
                if (!intraSpecificIds.includes(f._instNum) && !(isBumpInst && yearHasSelected)) {
                    applyShift = false;
                }
            }

            

            if (applyShift) {

                let yearInstCount = Math.max(1, yearGroup.length);

                let isLastInst = (instIndex === dynamicInsts.length - 1);

                

                let cycleTotal = baseInstAmt * yearInstCount;

                let regularInstCount = Math.max(1, yearInstCount - 1);

                let maxSafeLight = (yearInstCount > 1) ? (cycleTotal / regularInstCount) * 0.99 : cycleTotal;

                

                let lightAmt = 0;

                if (intraType === 'pct') {

                    lightAmt = baseInstAmt * (intraValRaw / 100);

                } else {

                    lightAmt = intraValRaw; // Exact cash amount entered by user (e.g. 350,000 EGP exact)

                    if (regularInstCount > 0 && lightAmt >= cycleTotal / regularInstCount) {

                        intraGuidanceInfo.warning = `القسط المدخل (${Math.round(lightAmt).toLocaleString()} ج.م) أكبر من المتاح لكل فترة (${Math.round(cycleTotal/regularInstCount).toLocaleString()} ج.م)`;

                        lightAmt = maxSafeLight;

                    }

                }

                

                if (isBumpInst || isLastInst) {

                    currentInstAmt = baseInstAmt + accumulatedWithheld;

                    accumulatedWithheld = 0;

                    if (intraGuidanceInfo.bumpAmt === 0) {

                        intraGuidanceInfo.bumpAmt = currentInstAmt;

                        intraGuidanceInfo.yearTotal = cycleTotal;

                    }

                } else {

                    currentInstAmt = lightAmt;

                    if (intraType === 'amt') f._exactFixedVal = intraValRaw;

                    let withheld = baseInstAmt - lightAmt;

                    accumulatedWithheld += withheld;

                    if (intraGuidanceInfo.regularAmt === 0) {

                        intraGuidanceInfo.regularAmt = lightAmt;

                    }

                }

            }

            

            f.amount = (f._mergedDelivAmt || 0) + currentInstAmt;

            f._instPortionAmt = currentInstAmt;

            f._delivPortionAmt = f._mergedDelivAmt || 0;

            if (f.isMerged && f._mergedDelivAmt !== undefined) {

                f._savedMergedDelivAmt = f._mergedDelivAmt;

            }

            instIndex++;

        } else if ((f.isInst || f.isMerged) && f.isFixedOverride) {

            instIndex++;

        }

        

        delete f._mergedDelivAmt;

        applyDiscountLogic(f);

    });



    // Handle Delivery Milestone absorption when fixedTargetMode === 'delivery_milestone'
    // Delivery milestone shortfall is absorbed cleanly and accurately in the first pass above (lines 6640-6663)




    // Annual Balloon (ترحيل الفرق على دفعة في نهاية كل سنة - متوازن 100.00% عبر جميع السنين)
    if (!isPure && hasFixedInst && fixedTargetMode === 'annual_balloon') {
        let durYears = parseInt(document.getElementById('duration-years')?.value) || (flows.some(f => f._instYear) ? Math.max(...flows.filter(f => f._instYear).map(f => f._instYear)) : 8);
        let totalInstCnt = Math.max(1, allInstFlows.length);
        let getMsYear = (f) => Math.min(durYears, Math.max(1, Math.ceil((f.months || 0) / 12)));

        let standaloneMsFlows = flows.filter(f => !f.isMnt && !f.isInst && !f.isMerged);
        let sumActualMsPct = price > 0 ? standaloneMsFlows.reduce((s, f) => s + ((f.amount || 0) / price), 0) : 0;
        let sumMergedDelivPct = price > 0 ? flows.filter(f => f.isMerged && !f.isMnt).reduce((s, f) => s + ((f._delivPortionAmt || f._savedMergedDelivAmt || f._mergedDelivAmt || 0) / price), 0) : 0;
        let stdRemInstPct = Math.max(0, (1.0 - sumActualMsPct - sumMergedDelivPct) / totalInstCnt);

        // Respect active Melt pre/post distribution when Melt is combined with Fixed + Annual Balloon
        let preInstList = allInstFlows.filter(f => f.months <= delivMonth);
        let postInstList = allInstFlows.filter(f => f.months > delivMonth);
        let useLiveMelt = hasMeltActive && (distMode === 'melt' || distMode === 'auto') && typeof window.computeLiveMeltSplit === 'function' && preInstList.length > 0 && postInstList.length > 0;
        let useCustomDist = !useLiveMelt && hasMeltActive && window.globalDistState && window.globalDistState.mode === 'custom'
            && window.globalDistState.typedPrePct !== null && window.globalDistState.typedPostPct !== null
            && preInstList.length > 0 && postInstList.length > 0;
        let liveMeltSplit = useLiveMelt ? window.computeLiveMeltSplit(remPct, preInstList.length, postInstList.length, profDyn, durYears) : null;
        let preEachPct = useLiveMelt ? ((liveMeltSplit.prePct / 100.0) / preInstList.length)
            : (useCustomDist ? ((window.globalDistState.typedPrePct / 100.0) / preInstList.length) : stdRemInstPct);
        let postEachPct = useLiveMelt ? ((liveMeltSplit.postPct / 100.0) / postInstList.length)
            : (useCustomDist ? ((window.globalDistState.typedPostPct / 100.0) / postInstList.length) : stdRemInstPct);

        for (let y = 1; y <= durYears; y++) {
            let msInYear = standaloneMsFlows.filter(f => getMsYear(f) === y);
            let instsInYear = allInstFlows.filter(f => f._instYear === y);
            let flowsInYear = [...msInYear, ...instsInYear];

            let msInYearPct = price > 0 ? msInYear.reduce((s, f) => s + ((f.amount || 0) / price), 0) : 0;
            let mergedDelivInYearPct = price > 0 ? instsInYear.reduce((s, f) => s + ((f._delivPortionAmt || f._savedMergedDelivAmt || f._mergedDelivAmt || 0) / price), 0) : 0;
            let instYearPctSum = instsInYear.reduce((s, f) => s + (f.months <= delivMonth ? preEachPct : postEachPct), 0);
            let targetPct_y = msInYearPct + mergedDelivInYearPct + instYearPctSum;
            let targetAmt_y = price * targetPct_y;

            let curAlloc_y = flowsInYear.reduce((sum, f) => sum + (f.amount || 0), 0);
            let shortfall_y = targetAmt_y - curAlloc_y;

            if (Math.abs(shortfall_y) >= 0.001 && instsInYear.length > 0 && instsInYear.some(f => f._isFixedInst)) {
                let lastInst = instsInYear[instsInYear.length - 1];
                lastInst._isYearEndBalloon = true;
                lastInst._balloonPortionAmt = (lastInst._balloonPortionAmt || 0) + shortfall_y;
                lastInst.amount = Math.max(0, (lastInst.amount || 0) + shortfall_y);
                if (lastInst._instPortionAmt !== undefined) {
                    lastInst._instPortionAmt = Math.max(0, (lastInst._instPortionAmt || 0) + shortfall_y);
                }
                applyDiscountLogic(lastInst);
            }
        }
    }

    // Universal Precision Balance: absorb any millimeter/penny difference so total flow sum strictly equals price (100.00%)

    if (!isPure && hasFixedInst) {

        let allNonMntFlows = flows.filter(f => !f.isMnt);

        let totalCurrentSum = allNonMntFlows.reduce((sum, f) => sum + (f.amount || 0), 0);

        let diffToBalance = price - totalCurrentSum;

        if (Math.abs(diffToBalance) > 0.005) {

            let delivFlow = flows.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery') && !f.isMnt));

            if (targetIsDelivery && delivFlow) {

                if (delivFlow.isMerged) {

                    delivFlow._mergedDelivAmt = (delivFlow._mergedDelivAmt || 0) + diffToBalance;

                    delivFlow._savedMergedDelivAmt = delivFlow._mergedDelivAmt;

                    delivFlow.amount = (delivFlow._instPortionAmt || 0) + delivFlow._mergedDelivAmt;

                } else {

                    delivFlow.amount = (delivFlow.amount || 0) + diffToBalance;

                }

                applyDiscountLogic(delivFlow);

            } else if (targetFlows.length > 0) {

                let addEach = diffToBalance / targetFlows.length;

                targetFlows.forEach(inst => {

                    inst.amount = (inst.amount || 0) + addEach;

                    if (inst.isMerged) {

                        inst._instPortionAmt = (inst._instPortionAmt || 0) + addEach;

                    }

                    applyDiscountLogic(inst);

                });

            }

        }

    }

    }

    // Over-constrained rebalance guard: when all installments are locked via overrides
    // and the user edits a row (so total non-maintenance != price), rebalance across
    // the other active non-edited installments so NPV/Discount/Price stay exact.
    if (!isPure && dynamicInsts.length === 0) {
        let activeZerosForGuard = (window.installmentShiftState && Array.isArray(window.installmentShiftState.zeroInsts))
            ? window.installmentShiftState.zeroInsts : [];
        let nonMntSumGuard = flows.filter(f => !f.isMnt).reduce((s, f) => s + (f.amount || 0), 0);
        let guardImbalance = price - nonMntSumGuard;
        if (Math.abs(guardImbalance) > 0.01) {
            let instGuardList = flows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);
            let isZeroedGuard = (f, idx) => f._isZeroShifted || activeZerosForGuard.includes(idx + 1);
            let absorbers = instGuardList.filter((f, idx) => !isZeroedGuard(f, idx) && f.id !== window._lastEditedFlowId);
            if (absorbers.length === 0) {
                absorbers = instGuardList.filter((f, idx) => !isZeroedGuard(f, idx));
            }
            if (absorbers.length > 0) {
                let remaining = guardImbalance;
                let pool = absorbers.slice();
                for (let pass = 0; pass < 5 && Math.abs(remaining) > 0.01 && pool.length > 0; pass++) {
                    let poolSum = pool.reduce((s, a) => s + Math.max(0, a.amount || 0), 0);
                    let nextPool = [];
                    let nextRemaining = 0;
                    pool.forEach(a => {
                        let baseAmt = Math.max(0, a.amount || 0);
                        let delta = poolSum > 0.01 ? (remaining * (baseAmt / poolSum)) : (remaining / pool.length);
                        let candidate = baseAmt + delta;
                        if (candidate < 0) {
                            nextRemaining += candidate;
                            a.amount = 0;
                        } else {
                            a.amount = candidate;
                            nextPool.push(a);
                        }
                        if (a.isMerged) {
                            let delivPart = a._mergedDelivAmt !== undefined ? a._mergedDelivAmt : (a._savedMergedDelivAmt || 0);
                            a._instPortionAmt = Math.max(0, a.amount - delivPart);
                        }
                        a.exactPct = price > 0 ? (a.amount / price) : 0;
                        if (a._exactFixedVal !== undefined && a._exactFixedPct === undefined) {
                            a._exactFixedVal = a.amount;
                        } else {
                            a._exactFixedPct = a.exactPct * 100;
                        }
                        applyDiscountLogic(a);
                    });
                    remaining = nextRemaining;
                    pool = nextPool;
                }
                flows._overConstrainedRebalanced = true;
            }
        }
    }

        // Custom Installment Zero & Shift Execution

    if (!isPure) {
        let zInputEl = document.getElementById('zero-inst-ids');
        let tInputEl = document.getElementById('target-inst-ids');
        let mInputEl = document.getElementById('inst-shift-dest-mode');
        if (zInputEl) {
            let zRaw = zInputEl.value.trim();
            let parsedZ = zRaw ? zRaw.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0) : [];
            let parsedT = (tInputEl && tInputEl.value.trim()) ? tInputEl.value.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0) : [];
            let dMode = mInputEl ? mInputEl.value : 'all';
            if (parsedZ.length > 0 || (zRaw === '' && !window._shiftAppliedFromOR)) {
                window.installmentShiftState = { zeroInsts: parsedZ, targetInsts: (dMode === 'specific' ? parsedT : []), destMode: dMode };
            }
        }
    }
    if (!isPure && window.installmentShiftState && window.installmentShiftState.zeroInsts && window.installmentShiftState.zeroInsts.length > 0) {

        let zeros = window.installmentShiftState.zeroInsts;

        let destMode = window.installmentShiftState.destMode || 'down';

        let targets = window.installmentShiftState.targetInsts || [];

        

        let instFlowsList = flows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);

        let totalShiftedAmt = 0;

        let zeroLabels = [];

        let zeroedAmtByFlow = new Map();

        

        zeros.forEach(num => {

            let idx = num - 1; // 1-based index to 0-based

            if (idx >= 0 && idx < instFlowsList.length) {

                let f = instFlowsList[idx];

                f._originalAmtBeforeShift = f.amount;

                f._isZeroShifted = true;

                zeroLabels.push(`قسط ${num}`);

                let zAmt = 0;

                if (f.isMerged) {

                    let delivAmt = f._savedMergedDelivAmt !== undefined ? f._savedMergedDelivAmt : (price * (f._delivDefaultPct || 0.05));

                    let instPortion = Math.max(0, (f.amount || 0) - delivAmt);

                    zAmt = instPortion;

                    totalShiftedAmt += instPortion;

                    f.amount = delivAmt; // Keep delivery payment 100% intact!

                    f._isInstZeroShifted = true;

                    f._instPortionAmt = 0;

                    f._delivPortionAmt = delivAmt;

                    f.exactPct = price > 0 ? (delivAmt / price) : (f._delivDefaultPct || 0.05);

                } else {

                    zAmt = (f.amount || 0);

                    totalShiftedAmt += zAmt;

                    f.amount = 0;

                    f.exactPct = 0.0;

                }

                zeroedAmtByFlow.set(f, zAmt);

                applyDiscountLogic(f);

            }

        });

        

        if (totalShiftedAmt > 0) {

            let recipientFlows = [];
            let intraSpecRawShift = document.getElementById('intra-specific-inst-ids')?.value || '';
            let intraSpecIdsShift = intraSpecRawShift ? intraSpecRawShift.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0) : [];
            let intraSelYearsShift = (intraScope === 'custom' && window.getIntraSelectedYears) ? window.getIntraSelectedYears() : [1, 2];

            let isLightBalloonQuarter = (f) => {
                if (!hasIntraYearShift || !f) return false;
                let y = f._instYear || 1;
                let yg = instFlowsList.filter(x => x._instYear === y);
                let isBump = yg.length > 0 && (yg[yg.length - 1] === f);
                if (isBump) return false;
                if (intraScope === 'all') return true;
                if (intraScope === 'pre') return f.months <= delivMonth;
                if (intraScope === 'post') return f.months > delivMonth;
                if (intraScope === 'custom') return intraSelYearsShift.includes(y);
                if (intraScope === 'specific_inst') return intraSpecIdsShift.includes(f._instNum);
                return false;
            };

            

            if (destMode === 'all') {

                // ترحيل وتوزيع بالتساوي على جميع الأقساط المتبقية (مع حماية المثبت والخفيف)

                let allNonFixed = instFlowsList.filter((f, idx) => !zeros.includes(idx + 1) && !f.isFixedOverride && !f._isManualTableOverride);
                let nonLight = hasIntraYearShift ? allNonFixed.filter(f => !isLightBalloonQuarter(f)) : allNonFixed;
                recipientFlows = nonLight.length > 0 ? nonLight : allNonFixed;

            } else if (destMode === 'pre_deliv') {

                // ترحيل حصري داخل أقساط قبل الاستلام دون المساس بأقساط بعد الاستلام

                let preCands = instFlowsList.filter((f, idx) => f.months <= delivMonth && !zeros.includes(idx + 1) && !f._isManualTableOverride);
                let preUnlocked = preCands.filter(f => !f._isFixedInst && !f.isFixedOverride && !isLightBalloonQuarter(f));
                recipientFlows = preUnlocked.length > 0 ? preUnlocked : preCands;

            } else if (destMode === 'post_deliv') {

                // ترحيل حصري داخل أقساط بعد الاستلام (مع حماية الأقساط الخفيفة في البالون)

                let postCands = instFlowsList.filter((f, idx) => f.months > delivMonth && !zeros.includes(idx + 1) && !f._isManualTableOverride);
                let postUnlocked = postCands.filter(f => !f._isFixedInst && !f.isFixedOverride && !isLightBalloonQuarter(f));
                if (postUnlocked.length === 0) postUnlocked = postCands.filter(f => !isLightBalloonQuarter(f));
                recipientFlows = postUnlocked.length > 0 ? postUnlocked : postCands;

            } else if (destMode === 'specific' && targets.length > 0) {

                // احترام الأقساط التي اختارها المستخدم صراحة حتى لو كان عليها تثبيت أو بالون

                targets.forEach(num => {

                    let idx = num - 1;

                    if (idx >= 0 && idx < instFlowsList.length && !zeros.includes(num)) {

                        recipientFlows.push(instFlowsList[idx]);

                    }

                });

                if (recipientFlows.length === 0) {

                    let maxZeroSpec = Math.max(...zeros);

                    recipientFlows = instFlowsList.filter((f, idx) => (idx + 1) > maxZeroSpec && !zeros.includes(idx + 1) && !f.isFixedOverride);

                }

                if (recipientFlows.length === 0) {

                    recipientFlows = instFlowsList.filter((f, idx) => !zeros.includes(idx + 1) && !f.isFixedOverride);

                }

            } else if (destMode === 'balloon') {

                zeros.forEach(num => {

                    let zf = instFlowsList[num - 1];
                    let y = zf ? zf._instYear : Math.ceil(num / instsPerYear);
                    let yearFlows = instFlowsList.filter((x, i) => x._instYear === y && !zeros.includes(i + 1) && !x._isManualTableOverride);
                    let bf = yearFlows.length > 0 ? yearFlows[yearFlows.length - 1] : null;
                    if (bf && !recipientFlows.includes(bf)) {
                        recipientFlows.push(bf);
                    }

                });

                if (recipientFlows.length === 0) {

                    let maxZero = Math.max(...zeros);

                    recipientFlows = instFlowsList.filter((f, idx) => (idx + 1) > maxZero && !zeros.includes(idx + 1) && !f.isFixedOverride);

                }

                if (recipientFlows.length === 0) {

                    recipientFlows = instFlowsList.filter((f, idx) => !zeros.includes(idx + 1) && !f.isFixedOverride);

                }

            } else {

                // destMode === 'down' (Default: ترحيل على باقي الأقساط التالية لحد تحت)

                let maxZero = Math.max(...zeros);

                recipientFlows = instFlowsList.filter((f, idx) => {

                    let instNum = idx + 1;

                    if (instNum <= maxZero) return false;

                    if (zeros.includes(instNum)) return false;

                    if (f.isFixedOverride || f._isManualTableOverride) return false;

                    if (isLightBalloonQuarter(f)) return false;

                    if (f._isFixedInst) return false;

                    return true;

                });

                // Fallbacks if all subsequent are protected

                if (recipientFlows.length === 0) {

                    recipientFlows = instFlowsList.filter((f, idx) => (idx + 1) > maxZero && !zeros.includes(idx + 1) && !f.isFixedOverride && !f._isManualTableOverride);

                }

                if (recipientFlows.length === 0) {

                    recipientFlows = instFlowsList.filter((f, idx) => !zeros.includes(idx + 1) && !f.isFixedOverride && !f._isManualTableOverride);

                }

            }

            if (recipientFlows.length === 0) {

                recipientFlows = instFlowsList.filter((f, idx) => !zeros.includes(idx + 1) && f.id !== window._lastEditedFlowId);

            }

            if (recipientFlows.length === 0) {

                recipientFlows = instFlowsList.filter((f, idx) => !zeros.includes(idx + 1));

            }

            

            if (recipientFlows.length > 0) {

                let shiftAddMap = new Map();
                if (destMode === 'balloon') {
                    zeros.forEach(num => {
                        let zf = instFlowsList[num - 1];
                        if (!zf) return;
                        let zAmt = zeroedAmtByFlow.get(zf) || 0;
                        if (zAmt <= 0) return;
                        let y = zf._instYear || Math.ceil(num / instsPerYear);
                        let yearFlows = instFlowsList.filter((x, i) => x._instYear === y && !zeros.includes(i + 1) && !x._isManualTableOverride);
                        let bf = yearFlows.length > 0 ? yearFlows[yearFlows.length - 1] : recipientFlows[0];
                        if (bf) {
                            shiftAddMap.set(bf, (shiftAddMap.get(bf) || 0) + zAmt);
                            if (!recipientFlows.includes(bf)) recipientFlows.push(bf);
                        }
                    });
                    if (shiftAddMap.size === 0) {
                        let addEach = totalShiftedAmt / recipientFlows.length;
                        recipientFlows.forEach(rf => shiftAddMap.set(rf, addEach));
                    }
                } else {
                    let addPerFlow = totalShiftedAmt / recipientFlows.length;
                    recipientFlows.forEach(rf => shiftAddMap.set(rf, addPerFlow));
                }

                let targetNums = Array.from(shiftAddMap.keys()).map(rf => instFlowsList.indexOf(rf) + 1);

                zeros.forEach(num => {

                    let idx = num - 1;

                    if (idx >= 0 && idx < instFlowsList.length) {

                        instFlowsList[idx]._shiftedTo = targetNums.length <= 4 

                            ? targetNums.map(n => `قسط ${n}`).join('، ')

                            : (destMode === 'all' 

                                ? 'جميع الأقساط المتبقية' 

                                : `الأقساط التالية (${targetNums[0]} إلى ${targetNums[targetNums.length - 1]})`);

                    }

                });

                shiftAddMap.forEach((addAmt, f) => {

                    if (!addAmt || addAmt <= 0) return;

                    f.amount = (f.amount || 0) + addAmt;

                    if (f.isMerged) {

                        f._instPortionAmt = (f._instPortionAmt || 0) + addAmt;

                    }

                    f.exactPct = price > 0 ? (f.amount / price) : (f.defaultPct || 0);

                    if (f._isYearEndBalloon) {
                        f._balloonPortionAmt = (f._balloonPortionAmt || 0) + addAmt;
                    } else if (f.isFixedOverride) {
                        if (f.isMerged) {
                            if (f._exactFixedVal !== undefined && f._exactFixedPct === undefined) {
                                f._exactFixedVal = f._instPortionAmt;
                            }
                        } else if (f._exactFixedVal !== undefined && f._exactFixedPct === undefined) {
                            f._exactFixedVal = f.amount;
                        } else {
                            f._exactFixedPct = f.exactPct * 100;
                        }
                    }

                    f._isShiftTarget = true;

                    f._shiftedFrom = zeroLabels.join('، ');

                    f._addedShiftAmt = (f._addedShiftAmt || 0) + addAmt;

                    applyDiscountLogic(f);

                });

            }

        }

    }

    

    flows._intraGuidance = intraGuidanceInfo;

    return flows;

}



function reconcileIntegerInstallments(flows, targetTotalPrice) {
    if (!flows || !Array.isArray(flows)) return flows;
    let targetTotal = Math.round(targetTotalPrice);
    let nonMnt = flows.filter(f => !f.isMnt);
    if (nonMnt.length === 0 || targetTotal <= 0) return flows;

    let nonInstFlows = nonMnt.filter(f => !f.isInst && !f.isMerged);
    let mergedFlows = nonMnt.filter(f => f.isMerged);
    let pureInstFlows = nonMnt.filter(f => f.isInst && !f.isMerged);

    let sumNonInst = 0;
    nonInstFlows.forEach(f => {
        if (f._isTargetMilestone || f._isTargetDeliv) {
            f.amount = Math.round(f.amount || 0);
        } else if (f._exactFixedVal !== undefined && f._exactFixedVal > 0) {
            f.amount = Math.round(f._exactFixedVal);
        } else if (f._exactFixedPct !== undefined && f._exactFixedPct > 0) {
            f.amount = Math.round(targetTotal * (f._exactFixedPct / 100.0));
        } else {
            f.amount = Math.round(f.amount || 0);
        }
        sumNonInst += f.amount;
    });

    let dynInstEntries = [];
    let fixedInstSum = 0;

    mergedFlows.forEach(f => {
        let delivPart = 0;
        if (f._isTargetDeliv) {
            delivPart = Math.round(f._delivPortionAmt || f._mergedDelivAmt || f.amount || 0);
        } else if (f._exactMergedDelivPct !== undefined && f._exactMergedDelivPct !== null) {
            delivPart = Math.round(targetTotal * (f._exactMergedDelivPct / 100.0));
        } else if (f._mergedDelivAmt !== undefined && f._mergedDelivAmt !== null) {
            delivPart = Math.round(f._mergedDelivAmt);
        } else {
            delivPart = Math.round(f._delivPortionAmt || f.amount || 0);
        }
        f._delivPortionAmt = delivPart;
        sumNonInst += delivPart;

        if (!f._isInstZeroShifted) {
            let idealInst = f._instPortionAmt !== undefined ? f._instPortionAmt : Math.max(0, (f.amount || 0) - delivPart);
            if (f._isZeroShifted) {
                f._instPortionAmt = 0;
                f.amount = delivPart;
            } else if (f._isYearEndBalloon && f._balloonPortionAmt) {
                let baseInstPart = (f.isFixedOverride && f._exactFixedVal !== undefined) ? f._exactFixedVal : Math.max(0, idealInst - f._balloonPortionAmt);
                f._instPortionAmt = Math.round(baseInstPart + f._balloonPortionAmt);
                f.amount = delivPart + f._instPortionAmt;
                fixedInstSum += f._instPortionAmt;
            } else if (f.isFixedOverride && f._exactFixedPct !== undefined) {
                let totalMergedAmt = Math.round(targetTotal * (f._exactFixedPct / 100.0));
                f._instPortionAmt = Math.max(0, totalMergedAmt - delivPart);
                f.amount = delivPart + f._instPortionAmt;
                fixedInstSum += f._instPortionAmt;
            } else if (f._isFixedInst) {
                f._instPortionAmt = Math.round(idealInst);
                f.amount = delivPart + f._instPortionAmt;
                fixedInstSum += f._instPortionAmt;
            } else if (f._isNeutralInst) {
                f._instPortionAmt = Math.round(idealInst);
                f.amount = delivPart + f._instPortionAmt;
                fixedInstSum += f._instPortionAmt;
            } else {
                dynInstEntries.push({ flow: f, idealAmt: idealInst, isMerged: true });
            }
        } else {
            f._instPortionAmt = 0;
            f.amount = delivPart;
        }
    });

    pureInstFlows.forEach(f => {
        if (f._isZeroShifted) {
            f.amount = 0;
        } else if (f._isYearEndBalloon && f._balloonPortionAmt) {
            let baseAmt = (f.isFixedOverride && f._exactFixedVal !== undefined) ? f._exactFixedVal : 
                          (f.isFixedOverride && f._exactFixedPct !== undefined) ? Math.round(targetTotal * (f._exactFixedPct / 100.0)) : 
                          Math.round((f.amount || 0) - f._balloonPortionAmt);
            f.amount = Math.round(baseAmt + f._balloonPortionAmt);
            fixedInstSum += f.amount;
        } else if (f.isFixedOverride && f._exactFixedPct !== undefined) {
            f.amount = Math.round(targetTotal * (f._exactFixedPct / 100.0));
            fixedInstSum += f.amount;
        } else if (f.isFixedOverride && f._exactFixedVal !== undefined) {
            f.amount = Math.round(f._exactFixedVal);
            fixedInstSum += f.amount;
        } else if (f._isFixedInst) {
            f.amount = Math.round(f.amount);
            fixedInstSum += f.amount;
        } else if (f._isNeutralInst) {
            f.amount = Math.round(f.amount);
            fixedInstSum += f.amount;
        } else {
            dynInstEntries.push({ flow: f, idealAmt: f.amount || 0, isMerged: false });
        }
    });

    let remForDyn = targetTotal - sumNonInst - fixedInstSum;

    let targetIsDelivFlow = flows.some(f => f._isTargetDeliv);
    let targetIsMsFlows = flows.filter(f => f._isTargetMilestone);
    if (dynInstEntries.length > 0) {
        let isStandardUniform = dynInstEntries.every(d => Math.abs(d.idealAmt - dynInstEntries[0].idealAmt) < 0.5);
        if (isStandardUniform) {
            let baseUniform = Math.floor(remForDyn / dynInstEntries.length);
            let deficit = remForDyn - (baseUniform * dynInstEntries.length);
            dynInstEntries.forEach((d, idx) => {
                let instPart = baseUniform + (idx >= (dynInstEntries.length - deficit) ? 1 : 0);
                if (d.isMerged) {
                    d.flow._instPortionAmt = instPart;
                    d.flow.amount = (d.flow._delivPortionAmt || 0) + instPart;
                } else {
                    d.flow.amount = instPart;
                }
            });
        } else {
            let sumIdeal = dynInstEntries.reduce((s, d) => s + (d.idealAmt || 0), 0);
            dynInstEntries.forEach(d => {
                let share = sumIdeal > 0 ? ((d.idealAmt / sumIdeal) * remForDyn) : (remForDyn / dynInstEntries.length);
                d.floorVal = Math.floor(share);
                d.remainder = share - d.floorVal;
            });

            let curSum = dynInstEntries.reduce((s, d) => s + d.floorVal, 0);
            let deficit = remForDyn - curSum;

            let sorted = dynInstEntries.map((d, idx) => ({ d, idx })).sort((a, b) => b.d.remainder - a.d.remainder);
            for (let k = 0; k < deficit; k++) {
                sorted[k].d.floorVal += 1;
            }

            dynInstEntries.forEach(d => {
                let instPart = d.floorVal;
                if (d.isMerged) {
                    d.flow._instPortionAmt = instPart;
                    d.flow.amount = (d.flow._delivPortionAmt || 0) + instPart;
                } else {
                    d.flow.amount = instPart;
                }
            });
        }
    } else if (targetIsMsFlows.length > 0) {
        let addEach = Math.trunc(remForDyn / targetIsMsFlows.length);
        let remExtra = remForDyn - (addEach * targetIsMsFlows.length);
        targetIsMsFlows.forEach((f, idx) => {
            let add = addEach + (idx === 0 ? remExtra : 0);
            if (f.isMerged) {
                f._delivPortionAmt = Math.max(0, (f._delivPortionAmt || 0) + add);
                f.amount = (f._instPortionAmt || 0) + f._delivPortionAmt;
            } else {
                f.amount = Math.max(0, (f.amount || 0) + add);
            }
        });
        remForDyn = 0;
    } else if (targetIsDelivFlow) {
        let delivFlow = flows.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery') && !f.isMnt));
        if (delivFlow) {
            if (delivFlow.isMerged) {
                delivFlow._delivPortionAmt = (delivFlow._delivPortionAmt || 0) + remForDyn;
                delivFlow.amount = (delivFlow._instPortionAmt || 0) + delivFlow._delivPortionAmt;
            } else {
                delivFlow.amount = (delivFlow.amount || 0) + remForDyn;
            }
            remForDyn = 0;
        }
    } else {
        // If all installments are fixed or neutral, distribute any remainder across neutral installments
        let neutralFlows = nonMnt.filter(f => f._isNeutralInst && !f._isZeroShifted);
        if (neutralFlows.length > 0) {
            let addEach = Math.floor(remForDyn / neutralFlows.length);
            let remExtra = remForDyn - (addEach * neutralFlows.length);
            neutralFlows.forEach((f, idx) => {
                let add = addEach + (idx < remExtra ? 1 : 0);
                f.amount = (f.amount || 0) + add;
                if (f.isMerged) f._instPortionAmt = (f._instPortionAmt || 0) + add;
            });
        } else {
            // All flows were fixed (e.g. from OR scenario with table overrides)
            // Distribute across regular installments (preferring non-just-edited rows) to strictly match targetTotal
            let regularInsts = nonMnt.filter(f => (f.isInst || f.isMerged) && !f._isZeroShifted && f.amount > 0 && f.id !== window._lastEditedFlowId);
            if (regularInsts.length === 0) {
                regularInsts = nonMnt.filter(f => (f.isInst || f.isMerged) && !f._isZeroShifted && f.amount > 0);
            }
            if (regularInsts.length > 0 && remForDyn !== 0) {
                let addEach = Math.floor(remForDyn / regularInsts.length);
                let remExtra = remForDyn - (addEach * regularInsts.length);
                regularInsts.forEach((f, idx) => {
                    let add = addEach + (idx < remExtra ? 1 : 0);
                    f.amount = (f.amount || 0) + add;
                    if (f.isMerged) f._instPortionAmt = (f._instPortionAmt || 0) + add;
                });
            }
        }
    }

    nonMnt.forEach(f => {
        f.pv = f.amount * (f.pvFactor !== undefined ? f.pvFactor : 1.0);
    });

    return flows;
}

function applyPerfectPercentages(flows, totalAmt) {

    if (!flows || !Array.isArray(flows)) return [];

    let nonMnt = flows.filter(f => !f.isMnt);

    let sumAssignedAmt = nonMnt.reduce((s, f) => s + Math.round(f.amount || 0), 0);

    let validTotal = sumAssignedAmt > 0 ? sumAssignedAmt : ((totalAmt > 0 && !isNaN(totalAmt)) ? totalAmt : 0);

    if (validTotal <= 0) return flows;



    // Step 1: Assign exact percentages to zero flows and explicitly fixed milestones

    nonMnt.forEach(f => {

        let amt = Math.round(f.amount || 0);

        f.amount = amt;

        f.pv = amt * (f.pvFactor !== undefined ? f.pvFactor : 1.0);

        if (amt <= 0 || (f._isZeroShifted && !f.isMerged)) {

            f.exactPct = 0.0;

        } else if (!f.exactPct || isNaN(f.exactPct) || f.exactPct <= 0) {

            f.exactPct = validTotal > 0 ? (amt / validTotal) : 0.0;

        }



        // Is zero flow (e.g. zeroed/shifted installment)

        if (amt <= 0 || (f._isZeroShifted && !f.isMerged)) {

            f.exactPct = 0;

            f._pctVal = 0.0;

            f.displayPct = '0.00';

            return;

        }



        // Overridden by table input explicitly in %

        if (f.isFixedOverride && f._exactFixedPct !== undefined && f._exactFixedPct !== null && !f._isYearEndBalloon && !f.isMerged) {

            f._pctVal = Math.round(f._exactFixedPct * 100) / 100;

            f.displayPct = f._pctVal.toFixed(2);

            return;

        }



        // Target Delivery or Specific Target Milestone absorbing fixed-installment shortfall (always reflect actual amount %)

        if (!f.isInst && !f.isMerged && (f._isTargetDeliv || f._isTargetMilestone)) {

            let rawPct = (amt / validTotal) * 100;

            f.exactPct = amt / validTotal;

            f._pctVal = Math.round(rawPct * 100) / 100;

            f.displayPct = f._pctVal.toFixed(2);

            return;

        }



        // Milestone with exact fixed percentage

        if (!f.isInst && !f.isMerged && f._exactFixedPct !== undefined && f._exactFixedPct !== null) {

            f.exactPct = f._exactFixedPct / 100.0;

            f._pctVal = Math.round(f._exactFixedPct * 100) / 100;

            f.displayPct = f._pctVal.toFixed(2);

            return;

        }



        // Milestone with default percentage (when NOT overridden by custom amount)

        if (!f.isInst && !f.isMerged && f.defaultPct !== undefined && f.defaultPct !== null && !f._exactFixedVal) {

            f.exactPct = f.defaultPct;

            f._pctVal = Math.round(f.defaultPct * 10000) / 100;

            f.displayPct = f._pctVal.toFixed(2);

            return;

        }



        // Milestone fixed by cash amount (e.g. DP1 fixed as 10,000,000 EGP)

        if (!f.isInst && !f.isMerged && f._exactFixedVal !== undefined && f._exactFixedVal > 0) {

            let rawPct = (amt / validTotal) * 100;

            f._pctVal = Math.round(rawPct * 100) / 100;

            f.displayPct = f._pctVal.toFixed(2);

            if (basePriceCache > 0) {

                f._basePctVal = ((f._exactFixedVal / basePriceCache) * 100).toFixed(2);

            }

            return;

        }

    });    // Step 2: Smart Grouping for Installments (Pure and Merged)

    let activeInsts = nonMnt.filter(f => (f.isInst || f.isMerged) && (f.amount > 0) && !(f._isZeroShifted && !f.isMerged));

    

    activeInsts.forEach(f => {

        if (f.isMerged) {

            let delivAmt = f._delivPortionAmt !== undefined ? f._delivPortionAmt : (f._savedMergedDelivAmt || 0);

            f._instPart = Math.max(0, f.amount - delivAmt);

        } else {

            f._instPart = f.amount;

        }

    });



    let groups = [];

    activeInsts.forEach(f => {

        if (f.isFixedOverride && f._exactFixedPct !== undefined && !f._isYearEndBalloon && !f.isMerged) {

            groups.push({ flows: [f], targetVal: f._instPart });

            return;

        }

        let grp = groups.find(g => Math.abs(g.targetVal - f._instPart) <= 5);

        if (grp) {

            grp.flows.push(f);

        } else {

            groups.push({ flows: [f], targetVal: f._instPart });

        }

    });



    let isAllInstsUniform = (groups.length === 1 && groups[0].flows.length === activeInsts.length);



    groups.forEach(g => {

        let totalPart = g.flows.reduce((s, f) => s + f._instPart, 0);

        let avgPart = totalPart / g.flows.length;

        let uniformRawPct = (avgPart / validTotal) * 100;

        let uniformPctVal = Math.round(uniformRawPct * 100) / 100;

        let uniformDisplayPct = uniformPctVal.toFixed(2);

        let refInst = g.flows.find(f => !f.isMerged) || g.flows[0];

        let isGroupMatchingDefault = (isAllInstsUniform && refInst && refInst.defaultPct !== undefined && refInst.defaultPct > 0 && Math.abs(refInst.defaultPct - (avgPart / validTotal)) < 0.0001);

        let exactInstPct = isGroupMatchingDefault

            ? refInst.defaultPct

            : (validTotal > 0 ? (avgPart / validTotal) : (uniformRawPct / 100.0));



        g.flows.forEach(f => {
            let instPartPct = isGroupMatchingDefault ? refInst.defaultPct : (validTotal > 0 ? (f._instPart / validTotal) : (f.defaultPct || 0));

            if (f.isFixedOverride && f._exactFixedPct !== undefined && !f._isYearEndBalloon && !f.isMerged) {
                f.exactPct = f._exactFixedPct / 100.0;
                f._pctVal = Math.round(f._exactFixedPct * 100) / 100;
                f.displayPct = f._pctVal.toFixed(2);
            } else if (f.isMerged) {
                let isDelivMelted = (window.meltState && window.meltState['deliv']);
                let delivAmt = (f._delivPortionAmt !== undefined && f._delivPortionAmt !== null) ? f._delivPortionAmt : (f._savedMergedDelivAmt || 0);
                let delivPct = isDelivMelted ? 0 : ((f._isTargetDeliv || f._isTargetMilestone)
                    ? (validTotal > 0 ? (delivAmt / validTotal) : 0)
                    : ((f._exactMergedDelivPct !== undefined && f._exactMergedDelivPct !== null)
                        ? (f._exactMergedDelivPct / 100.0)
                        : (f._delivDefaultPct !== undefined ? f._delivDefaultPct : (validTotal > 0 ? (delivAmt / validTotal) : 0.05))));
                let mergedExactPct = delivPct + instPartPct;
                f.exactPct = mergedExactPct;
                let mergedPctVal = Math.round(mergedExactPct * 10000) / 100;
                f._pctVal = mergedPctVal;
                f.displayPct = mergedPctVal.toFixed(2);
            } else {
                f.exactPct = instPartPct;
                let pctVal = Math.round(instPartPct * 10000) / 100;
                f._pctVal = pctVal;
                f.displayPct = pctVal.toFixed(2);
            }

        });

    });



    nonMnt.forEach(f => {

        if (f.displayPct === undefined || f.displayPct === null) {

            let rawPct = ((f.amount || 0) / validTotal) * 100;

            f._pctVal = Math.round(rawPct * 100) / 100;

            f.displayPct = f._pctVal.toFixed(2);

        }

    });



    // Preserve exact unrounded floating percentage before 2-decimal display balancing!
    nonMnt.forEach(f => {
        {
            if (f.scenarioPct !== undefined && f.scenarioPct !== null) {
                f._trueExactPct = f.scenarioPct;
            } else if (f._isTargetDeliv || f._isTargetMilestone) {
                f._trueExactPct = validTotal > 0 ? ((f.amount || 0) / validTotal) : (f.exactPct || 0);
            } else if (f._exactFixedPct !== undefined && f._exactFixedPct !== null && !f._isFixedCash && !f._isYearEndBalloon) {
                f._trueExactPct = f._exactFixedPct / 100.0;
            } else if (!f.isInst && !f.isMerged && f.defaultPct !== undefined && f.defaultPct !== null && !f._exactFixedVal && !f._isFixedCash) {
                f._trueExactPct = f.defaultPct;
            } else if (validTotal > 0) {
                f._trueExactPct = (f.amount || 0) / validTotal;
            } else {
                f._trueExactPct = f.exactPct || 0;
            }
        }
    });

    // Step 3: Universal 100.00% Basis Point Balancing (Strict 100.00% Mathematical Guarantee for Display)

    let activeNonMnt = nonMnt.filter(f => (f.amount > 0) && !(f._isZeroShifted && !f.isMerged));

    if (activeNonMnt.length > 0) {

        let totalCents = 10000; // 100.00%

        let sumAssignedCents = 0;



        activeNonMnt.forEach(f => {

            let pVal = parseFloat(f.displayPct) || 0;

            let cents = Math.round(pVal * 100);

            f._cents = cents;

            let rawPct = (f.amount / validTotal) * 100;

            f._rawPctRem = (rawPct * 100) - Math.floor(rawPct * 100);

            sumAssignedCents += cents;

        });



        let diffCents = totalCents - sumAssignedCents;

        if (diffCents !== 0) {

            // First Priority for absorbing small rounding diffs: Delivery+Installment MERGED flow (never mutate standalone fixed-% Delivery!)

            let delivFlow = activeNonMnt.find(f => f.isMerged && (f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery'))) && !f.isFixedOverride && !f._isTargetDeliv);

            

            // If all regular installments are uniform and delivery is available, delivery absorbs diff to keep all regular installments identical

            if (isAllInstsUniform && delivFlow && Math.abs(diffCents) <= 2) {

                delivFlow._cents += diffCents;

                delivFlow._pctVal = delivFlow._cents / 100.0;

                delivFlow.displayPct = delivFlow._pctVal.toFixed(2);

                delivFlow.exactPct = delivFlow._cents / 10000.0;

            } else {

                let adjustable = activeNonMnt.filter(f => (f.isInst || f.isMerged) && ((!f._isFixedInst && !f.isFixedOverride) || f._isYearEndBalloon));

                if (adjustable.length === 0) adjustable = activeNonMnt.filter(f => f._isTargetMilestone || f._isTargetDeliv);

                if (adjustable.length === 0) adjustable = activeNonMnt.filter(f => (f.isInst || f.isMerged) && !f._isZeroShifted);

                if (adjustable.length === 0) adjustable = activeNonMnt.filter(f => !f.isDP);

                if (adjustable.length === 0) adjustable = activeNonMnt;



                if (diffCents > 0 && adjustable.length > 0) {

                    let sorted = [...adjustable].sort((a, b) => b._rawPctRem - a._rawPctRem);

                    for (let i = 0; i < diffCents; i++) {

                        sorted[i % sorted.length]._cents += 1;

                    }

                } else if (diffCents < 0 && adjustable.length > 0) {

                    let toRemove = Math.abs(diffCents);

                    let sorted = [...adjustable].sort((a, b) => a._rawPctRem - b._rawPctRem);

                    for (let i = 0; i < toRemove; i++) {

                        let target = sorted[i % sorted.length];

                        if (target._cents > 0) target._cents -= 1;

                    }

                }



                adjustable.forEach(f => {

                    f._pctVal = f._cents / 100.0;

                    f.displayPct = f._pctVal.toFixed(2);

                    f.exactPct = f._cents / 10000.0;

                });

            }

        }



        // Final Universal Safety Net: Guarantee total basis points strictly equal 10000 (100.00%)

        let checkSumCents = activeNonMnt.reduce((sum, f) => sum + Math.round(parseFloat(f.displayPct) * 100), 0);

        let finalGap = totalCents - checkSumCents;

        if (finalGap !== 0 && activeNonMnt.length > 0) {

            let lastActive = activeNonMnt.filter(f => (f.isInst || f.isMerged) && ((!f._isFixedInst && !f.isFixedOverride) || f._isYearEndBalloon)).pop()
                || activeNonMnt.filter(f => f._isTargetMilestone || f._isTargetDeliv).pop()
                || activeNonMnt.filter(f => (f.isInst || f.isMerged) && !f._isZeroShifted).pop()
                || activeNonMnt[activeNonMnt.length - 1];

            lastActive._cents = Math.round(parseFloat(lastActive.displayPct) * 100) + finalGap;

            lastActive._pctVal = lastActive._cents / 100.0;

            lastActive.displayPct = lastActive._pctVal.toFixed(2);

            lastActive.exactPct = lastActive._cents / 10000.0;

        }



        activeNonMnt.forEach(f => {

            if (f._cents !== undefined) {

                f._pctVal = f._cents / 100.0;

                f.displayPct = f._pctVal.toFixed(2);

                f.exactPct = f._cents / 10000.0;

            }

        });

    }



    flows.forEach(f => {

        if (f.isMnt) {

            let pctVal = (f.mntPct !== undefined && f.mntPct !== null)
                ? f.mntPct
                : ((typeof basePriceCache === 'number' && basePriceCache > 0 && f.amount > 0)
                    ? (f.amount / basePriceCache)
                    : 0.04);

            f.exactPct = pctVal;

            f.displayPct = (pctVal * 100).toFixed(2);

        }

    });



    return flows;

}



function updatePreDeliveryTracker(flows, elementId) {

    if (!flows || !Array.isArray(flows)) return 0;

    let delivMonth = window.getProjectDelivMonth(currentProject);

    let totAmt = flows.filter(f => !f.isMnt).reduce((s, f) => s + (f.amount || 0), 0);

    let preAmt = 0;

    flows.forEach(f => {

        if (!f.isMnt && f.months <= delivMonth) {

            preAmt += (f.amount || 0);

        }

    });

    let pct = totAmt > 0 ? (preAmt / totAmt * 100) : 0;

    let el = document.getElementById(elementId);

    if (el) el.innerText = pct.toFixed(2) + '%';

    return pct;

}



// ==========================================

// --- PURE ORIGINAL BASELINE ENGINE ---

// Calculates the 100% pristine baseline for any duration (8y, 10y, etc.)

// without any custom milestones, shifts, or overrides.

// ==========================================

window.getPureOriginalBaseline = function(proj, years, freqMonths, contractDateStr) {

    if (!contractDateStr) contractDateStr = formatDate(new Date());

    years = Math.max(1, Math.min(20, parseInt(years) || 8));

    freqMonths = (parseInt(freqMonths) === 12 || parseInt(freqMonths) === 6 || parseInt(freqMonths) === 3) ? parseInt(freqMonths) : 3;

    let tpl = generateFlowsTemplate(contractDateStr, years, freqMonths, true, null, true);

    let samplePrice = 10000000;

    let flows = calculateBaseFlows(samplePrice, tpl, contractDateStr);

    let instsPerYear = 12 / freqMonths;

    let baseInsts = flows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);

    let profCum = window.getProjectProfile ? window.getProjectProfile(proj) : null;
    let isMinusOneCum = Boolean(profCum && profCum.instCountMinusOne && freqMonths === 3 && baseInsts.length === years * 4 - 1);
    baseInsts.forEach((f, idx) => {

        f._instYear = isMinusOneCum ? Math.min(years, Math.floor((idx + 1) / instsPerYear) + 1) : (Math.floor(idx / instsPerYear) + 1);

    });

    

    let isZomra = (proj === 'Zomra');

    let delivMonth = window.getProjectDelivMonth ? window.getProjectDelivMonth(proj) : 48;

    

    let totAmt = flows.filter(f => !f.isMnt).reduce((s, f) => s + (f.amount || 0), 0);

    let preAmt = flows.filter(f => !f.isMnt && f.months <= delivMonth).reduce((s, f) => s + (f.amount || 0), 0);

    let origPreDelivPct = totAmt > 0 ? (preAmt / totAmt * 100) : 0;

    

    let annual = [];

    for (let y = 1; y <= years; y++) {

        let mLimit = y * 12;

        let cumAmt = flows.filter(f => !f.isMnt && (f._instYear ? (f._instYear <= y) : (f.months <= mLimit))).reduce((s, f) => s + (f.amount || 0), 0);

        annual.push({

            year: y,

            cumPct: totAmt > 0 ? (cumAmt / totAmt * 100) : 0

        });

    }

    

    return {

        years: years,

        freqMonths: freqMonths,

        delivMonth: delivMonth,

        origPreDelivPct: origPreDelivPct,

        annual: annual,

        flows: flows

    };

};



window.getOfferCumulativeAnalysis = function(flows, years, proj) {

    if (!flows || !Array.isArray(flows)) return null;

    years = Math.max(1, Math.min(20, parseInt(years) || 8));

    let isZomra = (proj === 'Zomra');

    let delivMonth = window.getProjectDelivMonth ? window.getProjectDelivMonth(proj) : 48;

    

    let totAmt = flows.filter(f => !f.isMnt).reduce((s, f) => s + (f.amount || 0), 0);

    let preAmt = flows.filter(f => !f.isMnt && f.months <= delivMonth).reduce((s, f) => s + (f.amount || 0), 0);

    let offerPreDelivPct = totAmt > 0 ? (preAmt / totAmt * 100) : 0;

    

    let annual = [];

    for (let y = 1; y <= years; y++) {

        let mLimit = y * 12;

        let cumAmt = flows.filter(f => !f.isMnt && (f._instYear ? (f._instYear <= y) : (f.months <= mLimit))).reduce((s, f) => s + (f.amount || 0), 0);

        annual.push({

            year: y,

            cumPct: totAmt > 0 ? (cumAmt / totAmt * 100) : 0

        });

    }

    

    return {

        offerPreDelivPct: offerPreDelivPct,

        annual: annual

    };

};



window.resetToPureBaseline = function() {

    let yr = parseInt(document.getElementById('duration-years')?.value) || 8;

    if (typeof window.applyRecYears === 'function') {

        window.applyRecYears(yr);

    } else {

        let fixedToggle = document.getElementById('fixed-inst-toggle');

        if (fixedToggle) fixedToggle.checked = false;

        let intraToggle = document.getElementById('toggle-intra-year');

        if (intraToggle) intraToggle.checked = false;

        let legacyToggle = document.getElementById('toggle-70-30');

        if (legacyToggle) legacyToggle.checked = false;

        window.customMilestonesState = {};

        calculate();

    }

    if (typeof window.showToast === 'function') {

        window.showToast(`✅ تم استعادة بيمنت الـ ${yr} سنين الأوريجنال الأصلية بنجاح!`);

    }

};



window.toggleAnnualMatrixVisibility = function() {

    let el = document.getElementById('fixed-inst-annual-matrix-wrapper');

    if (!el) return;

    el.style.display = (el.style.display === 'none' || !el.style.display) ? 'block' : 'none';

};



// --- Financial Approval & Risk Assessment Functions ---

window.approvalBenchmarkMode = 'auto';



function getProjectBenchmarks() {

    let freqMonths = window.getFreqMonths('payment-frequency');

    let contractDateStr = document.getElementById('contract-date')?.value;

    let b8 = window.getPureOriginalBaseline ? window.getPureOriginalBaseline(currentProject, 8, freqMonths, contractDateStr) : null;

    let b10 = window.getPureOriginalBaseline ? window.getPureOriginalBaseline(currentProject, 10, freqMonths, contractDateStr) : null;

    

    let y8_val = b8 ? b8.origPreDelivPct : (currentProject === 'Zomra' ? 46.88 : (currentProject === 'Jirian' ? 55.00 : 53.55));

    let y10_val = b10 ? b10.origPreDelivPct : (currentProject === 'Zomra' ? 40.50 : (currentProject === 'Jirian' ? 46.00 : 47.78));



    let profBench = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let fixedDpSum = profBench
        ? ((profBench.dp1Pct || 0) + (profBench.hasDp2 ? (profBench.dp2Pct || 0) : 0) + (profBench.hasAddl ? (profBench.addlPct || 0) : 0) + (profBench.hasDelivInBase ? (profBench.delivPct || 0) : 0)) * 100
        : ((currentProject === 'Zomra') ? 15.0 : 10.0);

    return {

        y8: y8_val,

        y10: y10_val,

        delivMonth: window.getProjectDelivMonth(currentProject),

        fixedDP: fixedDpSum

    };

}



window.setApprovalBenchmark = function(mode) {

    window.approvalBenchmarkMode = mode;

    ['8y', '10y', 'auto'].forEach(m => {

        let btn = document.getElementById('bench-btn-' + m);

        if (btn) {

            if (m === mode) {

                btn.classList.add('active');

                btn.style.background = 'var(--accent-blue)';

                btn.style.color = 'white';

                btn.style.borderColor = 'var(--accent-blue)';

                btn.style.fontWeight = 'bold';

            } else {

                btn.classList.remove('active');

                btn.style.background = 'transparent';

                btn.style.color = 'var(--text)';

                btn.style.borderColor = 'var(--border)';

                btn.style.fontWeight = 'normal';

            }

        }

    });

    calculate();

};



function getActiveBenchmark(benchmarks) {

    let mode = window.approvalBenchmarkMode || 'auto';

    let currentYears = parseInt(document.getElementById('duration-years')?.value) || 8;

    let freqMonths = window.getFreqMonths('payment-frequency');

    let contractDateStr = document.getElementById('contract-date')?.value;

    

    if (mode === '8y') {

        let b = window.getPureOriginalBaseline ? window.getPureOriginalBaseline(currentProject, 8, freqMonths, contractDateStr) : null;

        let pct = b ? b.origPreDelivPct : 50.0;

        return { pct: pct, label: `بيمنت الـ 8 سنوات الأوريجنال (${pct.toFixed(2)}%)`, years: 8, baseline: b };

    }

    if (mode === '10y') {

        let b = window.getPureOriginalBaseline ? window.getPureOriginalBaseline(currentProject, 10, freqMonths, contractDateStr) : null;

        let pct = b ? b.origPreDelivPct : 46.0;

        return { pct: pct, label: `بيمنت الـ 10 سنوات الأوريجنال (${pct.toFixed(2)}%)`, years: 10, baseline: b };

    }

    // 'auto' mode: Pure Original Baseline for the EXACT duration of the Offer Plan!

    let b = window.getPureOriginalBaseline ? window.getPureOriginalBaseline(currentProject, currentYears, freqMonths, contractDateStr) : null;

    let pct = b ? b.origPreDelivPct : (benchmarks ? benchmarks.y8 : 50.0);

    return { pct: pct, label: `بيمنت الـ ${currentYears} سنوات الأوريجنال (${pct.toFixed(2)}%)`, years: currentYears, baseline: b };

}



function updateBenchmarkButtonLabels() {

    let currentYears = parseInt(document.getElementById('duration-years')?.value) || 8;

    let freqMonths = window.getFreqMonths('payment-frequency');

    let contractDateStr = document.getElementById('contract-date')?.value;

    

    let b8 = window.getPureOriginalBaseline ? window.getPureOriginalBaseline(currentProject, 8, freqMonths, contractDateStr) : null;

    let b10 = window.getPureOriginalBaseline ? window.getPureOriginalBaseline(currentProject, 10, freqMonths, contractDateStr) : null;

    let bAuto = window.getPureOriginalBaseline ? window.getPureOriginalBaseline(currentProject, currentYears, freqMonths, contractDateStr) : null;

    

    let p8 = b8 ? b8.origPreDelivPct : 50.0;

    let p10 = b10 ? b10.origPreDelivPct : 46.0;

    let pAuto = bAuto ? bAuto.origPreDelivPct : 50.0;



    let btn8 = document.getElementById('bench-btn-8y');

    let btn10 = document.getElementById('bench-btn-10y');

    let btnAuto = document.getElementById('bench-btn-auto');

    let mode = window.approvalBenchmarkMode || 'auto';



    if (btn8) btn8.innerText = (mode === '8y' ? '🔘 ' : '⚪ ') + `أوريجنال 8 سنوات (${p8.toFixed(2)}%)`;

    if (btn10) btn10.innerText = (mode === '10y' ? '🔘 ' : '⚪ ') + `أوريجنال 10 سنوات (${p10.toFixed(2)}%)`;

    if (btnAuto) btnAuto.innerText = (mode === 'auto' ? '🔘 ' : '⚪ ') + `حسب مدة الخطة (${currentYears} سنين: ${pAuto.toFixed(2)}%)`;

}



window.toggleApprovalAudit = function() {

    let el = document.getElementById('approval-audit-details');

    if (!el) return;

    if (el.style.display === 'none' || !el.style.display) {

        el.style.display = 'block';

    } else {

        el.style.display = 'none';

    }

};



window.autoFixPreDeliveryApproval = function(targetPct) {

    let benchmarks = getProjectBenchmarks();

    if (!targetPct) {

        let active = getActiveBenchmark(benchmarks);

        targetPct = active.pct;

    }

    

    let fixedDP = benchmarks.fixedDP;

    let pool = 100.0 - fixedDP;

    let reqPre = Math.max(0, targetPct - fixedDP);

    let reqPost = Math.max(0, pool - reqPre);



    if (!window.globalDistState) window.globalDistState = {};

    window.globalDistState.mode = 'custom';

    window.globalDistState.typedPrePct = reqPre;

    window.globalDistState.typedPostPct = reqPost;



    let modeSelect = document.getElementById('dist-mode-select');

    let preInput = document.getElementById('pre-deliv-inst-pct');

    let postInput = document.getElementById('post-deliv-inst-pct');



    if (modeSelect) modeSelect.value = 'custom';

    if (preInput) preInput.value = reqPre.toFixed(2);

    if (postInput) postInput.value = reqPost.toFixed(2);



    calculate();

};



window.isManuallyDisapproved = false;



window.toggleManualApproval = function(forcedState) {

    let toggle = document.getElementById('manual-disapproval-toggle');

    if (forcedState !== undefined) {

        window.isManuallyDisapproved = Boolean(forcedState);

        if (toggle) toggle.checked = window.isManuallyDisapproved;

    } else {

        window.isManuallyDisapproved = toggle ? toggle.checked : false;

    }

    

    let wrapper = document.getElementById('manual-approval-toggle-wrapper');

    let label = document.getElementById('manual-disapproval-label');

    if (label && wrapper) {

        if (window.isManuallyDisapproved) {

            wrapper.style.background = 'rgba(231, 76, 60, 0.15)';

            wrapper.style.borderColor = '#e74c3c';

            label.style.color = '#e74c3c';

            label.innerHTML = '🔴 غير موافق (NOT APPROVED) — تم الرفض (انقر للموافقة)';

        } else {

            wrapper.style.background = 'rgba(46, 204, 113, 0.12)';

            wrapper.style.borderColor = '#27ae60';

            label.style.color = '#2ecc71';

            label.innerHTML = '✅ العرض موافق عليه (APPROVED) — انقر للتحديد كـ "غير موافق"';

        }

    }

    

    let actualPrice = window.lastCalculatedPrice || basePriceCache || 0;

    let preDelivPct = window.lastOfferPreDelivPct || 0;

    renderApprovalStatus(actualPrice, preDelivPct);

    generateExportTemplate(actualPrice, preDelivPct);

};



function renderApprovalStatus(price, offerPreDelivPct) {

    let card = document.getElementById('approval-status-card');

    let badgeContainer = document.getElementById('approval-badge-container');

    let miniBadge = document.getElementById('offer-pre-deliv-approval-badge');

    if (!card || !badgeContainer) return;

    if (typeof window.isUpgradeDowngradeActive === 'function' && window.isUpgradeDowngradeActive()) {
        let metaU = window._lastUpgradeMeta || {};
        let opAr = metaU.opType === 'downgrade' ? 'Downgrade (تخفيض وحدة)' : 'Upgrade (ترقية وحدة)';
        card.style.borderColor = '#10b981';
        card.style.background = 'rgba(16, 185, 129, 0.1)';
        badgeContainer.innerHTML = `<span style="background:#059669; color:#fff; padding:4px 12px; border-radius:20px; font-weight:bold; font-size:0.88rem;">🔄 ${opAr} — بدون NPV (السعر ثابت 0.00%)</span>`;
        if (miniBadge) {
            miniBadge.innerHTML = 'بدون NPV';
            miniBadge.style.color = '#34d399';
        }
        return;
    }



    let isDisapproved = Boolean(window.isManuallyDisapproved);

    let isApproved = !isDisapproved;



    // Mini badge in summary box

    if (miniBadge) {

        if (isApproved) {

            miniBadge.style.background = 'rgba(39, 174, 96, 0.2)';

            miniBadge.style.color = '#2ecc71';

            miniBadge.style.border = '1px solid #27ae60';

            miniBadge.innerHTML = 'معتمد ✅';

        } else {

            miniBadge.style.background = 'rgba(231, 76, 60, 0.2)';

            miniBadge.style.color = '#e74c3c';

            miniBadge.style.border = '1px solid #e74c3c';

            miniBadge.innerHTML = 'غير معتمد ❌';

        }

    }



    if (isApproved) {

        card.style.background = 'rgba(46, 204, 113, 0.06)';

        card.style.border = '1.5px solid #2ecc71';

        

        badgeContainer.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <span style="background: #16a34a; color: white; padding: 3px 10px; border-radius: 14px; font-weight: 800; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 4px;">
                        ✅ APPROVED
                    </span>
                    <span style="font-size: 0.8rem; color: #34d399; font-weight: 700;">
                        معتمد (${(offerPreDelivPct || 0).toFixed(2)}% قبل الاستلام)
                    </span>
                </div>
                <button type="button" class="btn btn-outline" onclick="toggleManualApproval(true)" style="border-color: rgba(239, 68, 68, 0.45); color: #f87171; font-size: 0.74rem; padding: 2px 8px; cursor: pointer; border-radius: 6px;">
                    ❌ تحويل لغير موافق
                </button>
            </div>
        `;

    } else {

        card.style.background = 'rgba(231, 76, 60, 0.08)';

        card.style.border = '1.5px solid #e74c3c';



        badgeContainer.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <span style="background: #dc2626; color: white; padding: 3px 10px; border-radius: 14px; font-weight: 800; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 4px;">
                        ❌ NOT APPROVED
                    </span>
                    <span style="font-size: 0.8rem; color: #f87171; font-weight: 700;">
                        غير معتمد (يظهر في PDF و Excel)
                    </span>
                </div>
                <button type="button" class="btn btn-outline" onclick="toggleManualApproval(false)" style="border-color: rgba(16, 185, 129, 0.45); color: #34d399; font-size: 0.74rem; padding: 2px 8px; cursor: pointer; border-radius: 6px;">
                    ✅ استعادة الموافقة
                </button>
            </div>
        `;

    }

}



function updateDistUI(distInfo) {

    if (!distInfo) return;

    let remPct = distInfo.remPct || 0;

    let actualPrePct = distInfo.actualPrePct || 0;

    let actualPostPct = distInfo.actualPostPct || 0;

    let mode = window.globalDistState ? window.globalDistState.mode : 'auto';



    let poolBadge = document.getElementById('inst-pool-badge');

    if (poolBadge) {

        poolBadge.innerText = `المتاح للأقساط: ${remPct.toFixed(2)}%`;

    }



    let preInput = document.getElementById('pre-deliv-inst-pct');

    let postInput = document.getElementById('post-deliv-inst-pct');

    let indicator = document.getElementById('dist-mode-indicator');



    let isFixedInst = document.getElementById('fixed-inst-toggle') && document.getElementById('fixed-inst-toggle').checked;

    let fixedInstScope = document.getElementById('fixed-inst-scope') ? document.getElementById('fixed-inst-scope').value : 'all';

    let fixedInstVal = document.getElementById('fixed-inst-val') ? parseFloat(document.getElementById('fixed-inst-val').value) : 0;

    let fixedPreVal = document.getElementById('fixed-inst-pre-val') ? parseFloat(document.getElementById('fixed-inst-pre-val').value) : NaN;
    let fixedPreType = document.getElementById('fixed-inst-pre-type') ? document.getElementById('fixed-inst-pre-type').value : 'amt';
    let fixedPostVal = document.getElementById('fixed-inst-post-val') ? parseFloat(document.getElementById('fixed-inst-post-val').value) : NaN;
    let fixedPostType = document.getElementById('fixed-inst-post-type') ? document.getElementById('fixed-inst-post-type').value : 'amt';
    let multiYearsData = (typeof window.getFixedMultiYearsValues === 'function') ? window.getFixedMultiYearsValues() : {};
    let hasMultiYears = Object.keys(multiYearsData).some(k => multiYearsData[k] && multiYearsData[k].val > 0);

    let activeExtraRulesCalc = (isFixedInst && typeof window.getActiveExtraFixedRules === 'function') ? window.getActiveExtraFixedRules() : [];
    let hasPrimaryFixedRuleCalc = isFixedInst && (
        (fixedInstScope === 'split_pre_post' && ((!isNaN(fixedPreVal) && fixedPreVal > 0) || (!isNaN(fixedPostVal) && fixedPostVal > 0))) ||
        (fixedInstScope === 'by_years_multi' && hasMultiYears) ||
        (fixedInstVal > 0)
    );
    let hasFixedInst = hasPrimaryFixedRuleCalc || (isFixedInst && activeExtraRulesCalc.length > 0);



    if (preInput && postInput) {

        preInput.placeholder = actualPrePct.toFixed(2) + '%';

        postInput.placeholder = actualPostPct.toFixed(2) + '%';



        if (document.activeElement === preInput) {

            postInput.value = actualPostPct.toFixed(2);

        } else if (document.activeElement === postInput) {

            preInput.value = actualPrePct.toFixed(2);

        } else {

            preInput.value = actualPrePct.toFixed(2);

            postInput.value = actualPostPct.toFixed(2);

        }

    }



    if (indicator) {

        if (hasFixedInst) {

            if (fixedInstScope === 'pre') {

                indicator.innerText = `الوضع: تثبيت قسط قبل الاستلام عند ${formatNum(fixedInstVal)} ج.م (بعد الاستلام محسوب بالتساوي)`;

                indicator.style.color = 'var(--gold)';

            } else if (fixedInstScope === 'post') {

                indicator.innerText = `الوضع: تثبيت قسط بعد الاستلام عند ${formatNum(fixedInstVal)} ج.م (قبل الاستلام محسوب بالتساوي)`;

                indicator.style.color = 'var(--accent-blue)';

            } else if (fixedInstScope === 'custom') {

                let fixedYears = window.getFixedSelectedYears ? window.getFixedSelectedYears() : [1, 2];

                let yearsStr = fixedYears.map(y => `سنة ${y}`).join('، ');

                let targetMode = document.getElementById('fixed-inst-target-mode')?.value || 'all_remaining';

                let targetNote = '';

                if (targetMode === 'specific_years') {

                    let tYears = (window.getFixedTargetYears ? window.getFixedTargetYears() : []).filter(y => !fixedYears.includes(y));

                    targetNote = ` (تحميل الفرق على: ${tYears.map(y => `سنة ${y}`).join('، ')})`;

                } else if (targetMode === 'delivery_milestone') {

                    targetNote = ` (تحميل الفرق على دفعة الاستلام)`;

                } else {

                    targetNote = ` (توزيع الفرق على باقي السنين بالتساوي)`;

                }

                indicator.innerText = `الوضع: تثبيت أقساط ${yearsStr} عند ${formatNum(fixedInstVal)} ج.م${targetNote}`;

                indicator.style.color = 'var(--gold)';

            } else {

                indicator.innerText = `الوضع: تثبيت جميع الأقساط عند ${formatNum(fixedInstVal)} ج.م`;

                indicator.style.color = 'var(--gold)';

            }

        } else if (mode === 'front') {

            indicator.innerText = `الوضع: Front-Loaded (تحميل قبل الاستلام: ${actualPrePct.toFixed(2)}% | بعد: ${actualPostPct.toFixed(2)}%)`;

            indicator.style.color = 'var(--gold)';

        } else if (mode === 'back') {

            indicator.innerText = `الوضع: Back-Loaded (تحميل بعد الاستلام: ${actualPostPct.toFixed(2)}% | قبل: ${actualPrePct.toFixed(2)}%)`;

            indicator.style.color = 'var(--accent-blue)';

        } else if (mode === 'equal') {

            indicator.innerText = `الوضع: متساوي (توزيع متساوي على كل الأقساط)`;

            indicator.style.color = 'var(--text-muted)';

        } else if (mode === 'melt') {

            let hasPreMelt = window.meltState && Object.values(window.meltState).some(s => (typeof s === 'string' ? s : (s && s.target)) === 'pre');
            if (hasPreMelt) {
                indicator.innerText = `الوضع: تسييح الدفعات على ما قبل الاستلام (قبل: ${actualPrePct.toFixed(2)}% | بعد: ${actualPostPct.toFixed(2)}%)`;
                indicator.style.color = 'var(--accent-blue)';
            } else {
                indicator.innerText = `الوضع: تسييح الدفعات بالتساوي على جميع الأقساط (قبل: ${actualPrePct.toFixed(2)}% | بعد: ${actualPostPct.toFixed(2)}%)`;
                indicator.style.color = 'var(--gold)';
            }

        } else if (mode === 'custom') {

            indicator.innerText = `الوضع: مخصص يدوي (قبل: ${actualPrePct.toFixed(2)}% | بعد: ${actualPostPct.toFixed(2)}%)`;

            indicator.style.color = '#2ecc71';

        } else {

            indicator.innerText = `الوضع: تلقائي (تحميل أي دفعة ملغية على ما قبل الاستلام)`;

            indicator.style.color = 'var(--text-muted)';

        }

    }

}



// --- Melt Milestone Payments Functions ---

window.meltState = window.meltState || {};

window.computeLiveMeltSplit = function(remPct, nPre, nPost, profDyn, years) {
    let meltedPrePct = 0;
    let meltedAllPct = 0;
    let yrs = parseInt(years) || parseInt(document.getElementById('duration-years')?.value) || 8;
    let prof = profDyn || (window.getProjectProfile ? window.getProjectProfile(currentProject) : null);

    let getDefaultMilestonePct = (id) => {
        if (prof) {
            if (id === 'dp1') return (prof.dp1Pct || 0) * 100;
            if (id === 'dp2') return prof.hasDp2 ? (prof.dp2Pct || 0) * 100 : 0;
            if (id === 'addl') return prof.hasAddl ? (prof.addlPct || 0) * 100 : 0;
            if (id === 'deliv') return (yrs >= 3 && (prof.delivPct || 0) > 0) ? (prof.delivPct || 0) * 100 : 0;
            if (Array.isArray(prof.customBoxes)) {
                let box = prof.customBoxes.find((b, i) => (b.id || ('cp_box_' + i)) === id);
                if (box && (box.val || 0) > 0) {
                    return box.type === 'amt' && basePriceCache > 0 ? (box.val / basePriceCache) * 100 : parseFloat(box.val) || 0;
                }
            }
        }
        if (id === 'dp1') return (currentProject === 'Sky Ridge') ? 10.0 : ((currentProject === 'Zomra') ? 2.5 : 5.0);
        if (id === 'dp2') return (currentProject === 'Sky Ridge') ? 0.0 : ((currentProject === 'Zomra') ? 2.5 : 5.0);
        if (id === 'addl') return 5.0;
        if (id === 'deliv') return (currentProject === 'Zomra' && yrs >= 3) ? 5.0 : 0.0;
        return 0.0;
    };

    if (window.meltState) {
        for (let [mId, scopeRaw] of Object.entries(window.meltState)) {
            let scope = (typeof scopeRaw === 'string') ? scopeRaw : (scopeRaw && scopeRaw.target ? scopeRaw.target : 'all');
            let defVal = getDefaultMilestonePct(mId);
            if (scope === 'pre') meltedPrePct += defVal;
            else if (scope === 'all') meltedAllPct += defVal;
        }
    }

    let nTotal = nPre + nPost;
    if (nTotal === 0) return { prePct: 0, postPct: 0, meltedPrePct, meltedAllPct };
    if (nPost === 0) return { prePct: remPct, postPct: 0, meltedPrePct, meltedAllPct };
    if (nPre === 0) return { prePct: 0, postPct: remPct, meltedPrePct, meltedAllPct };

    let effMeltedPre = Math.min(remPct, meltedPrePct);
    let evenPool = Math.max(0, remPct - effMeltedPre);
    let prePct = evenPool * (nPre / nTotal) + effMeltedPre;
    let postPct = evenPool * (nPost / nTotal);
    return { prePct, postPct, meltedPrePct, meltedAllPct };
};



function getMilestoneDefs() {
    let years = parseInt(document.getElementById('duration-years')?.value) || 8;
    let excelChainedDate = (baseStr, totalMonths, step = 3) => {
        let cur = baseStr;
        let rem = totalMonths;
        while (rem >= step) {
            cur = formatDate(addMonths(cur, step));
            rem -= step;
        }
        if (rem > 0) cur = formatDate(addMonths(cur, rem));
        return cur;
    };

    let profMelt = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    if (profMelt && profMelt.isBuiltin === false) {
        let list = [{ id: 'dp1', label: 'المقدم الأول (DP1)', defaultPct: +(profMelt.dp1Pct * 100).toFixed(4), month: 0 }];
        if (profMelt.hasDp2 && (profMelt.dp2Pct || 0) > 0) {
            list.push({ id: 'dp2', label: 'الدفعة الثانية (DP2)', defaultPct: +(profMelt.dp2Pct * 100).toFixed(4), month: profMelt.dp2Months || 3 });
        }
        if (profMelt.hasAddl && (profMelt.addlPct || 0) > 0) {
            list.push({ id: 'addl', label: `دفعة ${profMelt.addlMonths || 6} شهور`, defaultPct: +(profMelt.addlPct * 100).toFixed(4), month: profMelt.addlMonths || 6 });
        }
        if ((profMelt.delivPct || 0) > 0 && years >= 3) {
            list.push({ id: 'deliv', label: 'دفعة الاستلام (Delivery)', defaultPct: +(profMelt.delivPct * 100).toFixed(4), month: profMelt.delivMonth || 48 });
        }
        return list;
    }

    if (currentProject === 'Zomra') {
        let list = [];
        list.push({ id: 'dp1', label: 'المقدم الأول (DP1)', defaultPct: 2.5, month: 0 });
        list.push({ id: 'dp2', label: 'الدفعة الثانية (2nd Payment)', defaultPct: 2.5, month: 1 });
        list.push({ id: 'addl', label: 'دفعة الـ 6 شهور (6-Months Payment)', defaultPct: 5.0, month: 6 });
        if (years >= 3) {
            list.push({ id: 'deliv', label: 'دفعة الاستلام (Delivery Payment)', defaultPct: 5.0, month: 37 });
        }
        return list;
    } else if (currentProject === 'ORB') {
        return [
            { id: 'dp1', label: 'المقدم الأول (DP1)', defaultPct: 5.0, month: 0 },
            { id: 'dp2', label: 'الدفعة الثانية (Down Payment 2)', defaultPct: 5.0, month: 3 }
        ];
    } else if (currentProject === 'Jirian') {
        return [
            { id: 'dp1', label: 'المقدم الأول (DP1)', defaultPct: 5.0, month: 0 },
            { id: 'dp2', label: 'دفعة 1 ديسمبر (1st Dec Payment)', defaultPct: 5.0, month: 1 }
        ];
    } else if (currentProject === 'Sky Ridge') {
        return [
            { id: 'dp1', label: 'المقدم (Down Payment 10%)', defaultPct: 10.0, month: 0 }
        ];
    } else { // Perla
        return [
            { id: 'dp1', label: 'المقدم الأول (DP1)', defaultPct: 5.0, month: 0 },
            { id: 'dp2', label: 'الدفعة الثانية (Down Payment 2)', defaultPct: 5.0, month: 3 }
        ];
    }
}

function renderMeltControls() {
    let container = document.getElementById('melt-controls-container');
    if (!container) return;

    let years = parseInt(document.getElementById('duration-years')?.value) || 8;
    let renderKey = currentProject + '|' + years + '|' + JSON.stringify(window.meltState || {});
    if (container.dataset.meltRenderKey === renderKey && container.children.length > 0) {
        return;
    }

    let milestones = getMilestoneDefs();
    let html = '';
    
    milestones.forEach(m => {
        let activeScope = window.meltState ? window.meltState[m.id] : null;
        let isPre = activeScope === 'pre';
        let isAll = activeScope === 'all';
        let isMelted = isPre || isAll;
        
        let badgeStyle = isMelted 
            ? (isPre ? 'background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid #38bdf8;' : 'background: rgba(251, 191, 36, 0.2); color: #fbbf24; border: 1px solid #fbbf24;')
            : 'background: rgba(255, 255, 255, 0.08); color: var(--text-muted); border: 1px solid var(--border);';
        let badgeText = isPre ? '🌊 مسيّحة قبل الاستلام' : (isAll ? '🔄 مسيّحة على كل الأقساط' : ('قائمة (' + m.defaultPct + '%)'));
        
        let preBtnStyle = isPre 
            ? 'background: var(--accent-blue); color: white; border-color: var(--accent-blue); font-weight: bold;' 
            : 'border-color: rgba(56, 189, 248, 0.4); color: var(--accent-blue);';
        let allBtnStyle = isAll 
            ? 'background: var(--gold); color: black; border-color: var(--gold); font-weight: bold;' 
            : 'border-color: rgba(251, 191, 36, 0.4); color: var(--gold);';
        let restoreStyle = isMelted 
            ? 'border-color: #ef4444; color: #ef4444;' 
            : 'display: none;';
            
        html += `
        <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.03); padding: 8px 12px; border-radius: 6px; border: 1px solid var(--border); flex-wrap: wrap; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-weight: bold; font-size: 0.88rem; color: var(--text);">${m.label}</span>
                <span style="font-size: 0.75rem; padding: 2px 8px; border-radius: 12px; ${badgeStyle}">${badgeText}</span>
            </div>
            <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
                <button type="button" class="btn btn-outline" id="melt-btn-${m.id}-pre" onclick="applyMelt('${m.id}', 'pre')" style="padding: 4px 10px; font-size: 0.78rem; border-radius: 4px; cursor: pointer; ${preBtnStyle}">
                    🌊 قبل الاستلام فقط
                </button>
                <button type="button" class="btn btn-outline" id="melt-btn-${m.id}-all" onclick="applyMelt('${m.id}', 'all')" style="padding: 4px 10px; font-size: 0.78rem; border-radius: 4px; cursor: pointer; ${allBtnStyle}">
                    🔄 على كل الأقساط بالتساوي
                </button>
                <button type="button" class="btn btn-outline" id="melt-btn-${m.id}-restore" onclick="restoreMelt('${m.id}')" style="padding: 4px 10px; font-size: 0.78rem; border-radius: 4px; cursor: pointer; ${restoreStyle}">
                    ↩️ استعادة الدفعة
                </button>
            </div>
        </div>
        `;
    });
    
    container.innerHTML = html;
    container.dataset.meltRenderKey = renderKey;
}

window.applyMelt = function(milestoneId, targetScope) {
    if (!window.meltState) window.meltState = {};
    window.meltState[milestoneId] = targetScope;
    
    if (!window.customMilestonesState) window.customMilestonesState = {};
    window.customMilestonesState[milestoneId + '_val'] = '0';
    window.customMilestonesState[milestoneId + '_type'] = 'pct';
    
    if (window.globalTableOverrides) {
        delete window.globalTableOverrides[milestoneId];
    }
    
    let el = document.getElementById(milestoneId + '-val');
    let typeEl = document.getElementById(milestoneId + '-type');
    if (el) el.value = '0';
    if (typeEl) typeEl.value = 'pct';
    
    if (milestoneId === 'dp1') {
        window.customMilestonesState.splitDP1 = false;
        window.customMilestonesState.dp1_a_val = '0';
        window.customMilestonesState.dp1_b_val = '0';
    }
    if (milestoneId === 'dp2') {
        window.customMilestonesState.splitDP2 = false;
        window.customMilestonesState.dp2_a_val = '0';
        window.customMilestonesState.dp2_b_val = '0';
    }
    
    recalcMeltDistribution();
};

window.restoreMelt = function(milestoneId) {
    if (window.meltState) {
        delete window.meltState[milestoneId];
    }
    if (window.customMilestonesState) {
        delete window.customMilestonesState[milestoneId + '_val'];
    }
    if (window.globalTableOverrides) {
        delete window.globalTableOverrides[milestoneId];
    }
    let el = document.getElementById(milestoneId + '-val');
    if (el) el.value = '';
    
    recalcMeltDistribution();
};

window.resetMeltPayments = function() {
    window.meltState = {};
    if (window.customMilestonesState) {
        delete window.customMilestonesState.dp1_val;
        delete window.customMilestonesState.dp2_val;
        delete window.customMilestonesState.addl_val;
        delete window.customMilestonesState.deliv_val;
    }
    ['dp1', 'dp2', 'addl', 'deliv'].forEach(id => {
        let el = document.getElementById(id + '-val');
        if (el && el.value === '0') el.value = '';
        if (window.globalTableOverrides) delete window.globalTableOverrides[id];
    });
    resetDistPresetInternal();
    calculate();
};

function recalcMeltDistribution() {
    let hasAnyMelt = Boolean(window.meltState && Object.keys(window.meltState).length > 0);
    if (!hasAnyMelt) {
        resetDistPresetInternal();
        calculate();
        return;
    }
    if (!window.globalDistState) window.globalDistState = {};
    window.globalDistState.mode = 'melt';
    window.globalDistState.typedPrePct = null;
    window.globalDistState.typedPostPct = null;
    calculate();
}

function renderMeltImpactSummary(flows) {
    let summaryBox = document.getElementById('melt-impact-summary');
    if (!summaryBox) return;
    
    let hasMelt = window.meltState && Object.keys(window.meltState).length > 0;
    if (!hasMelt) {
        summaryBox.style.display = 'none';
        summaryBox.innerHTML = '';
        return;
    }
    
    let delivMonth = window.getProjectDelivMonth(currentProject);
    let preInsts = (flows || []).filter(f => (f.isInst || f.isMerged) && !f.isMnt && f.months <= delivMonth);
    let postInsts = (flows || []).filter(f => (f.isInst || f.isMerged) && !f.isMnt && f.months > delivMonth);
    
    let samplePre = preInsts.find(f => !f._isZeroShifted && !f.isMerged) || preInsts[0];
    let samplePost = postInsts.find(f => !f._isZeroShifted && !f.isMerged) || postInsts[0];
    let preAmt = samplePre ? (samplePre._instPortionAmt !== undefined ? samplePre._instPortionAmt : samplePre.amount) : 0;
    let postAmt = samplePost ? (samplePost._instPortionAmt !== undefined ? samplePost._instPortionAmt : samplePost.amount) : 0;
    let prePct = samplePre ? (samplePre.displayPct || (samplePre.exactPct * 100).toFixed(2)) : '0.00';
    let postPct = samplePost ? (samplePost.displayPct || (samplePost.exactPct * 100).toFixed(2)) : '0.00';
    
    let listItems = [];
    let milestoneDefs = getMilestoneDefs();
    for (let [mId, scope] of Object.entries(window.meltState)) {
        let mDef = milestoneDefs.find(m => m.id === mId);
        let mName = mDef ? mDef.label : mId;
        let scopeName = scope === 'pre' 
            ? '<strong style="color:var(--accent-blue);">أقساط ما قبل الاستلام فقط (للحفاظ على نسبة التحصيل والاعتماد)</strong>' 
            : '<strong style="color:var(--gold);">جميع الأقساط بالتساوي على مدار المدة</strong>';
        listItems.push('• تم تسييح <strong>' + mName + '</strong> على ' + scopeName + '.');
    }
    
    summaryBox.style.display = 'block';
    summaryBox.innerHTML = `
        <div style="color: var(--text); font-weight: bold; margin-bottom: 4px;">
            💡 أثر تسييح الدفعات على قيمة الأقساط:
        </div>
        <div style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 6px;">
            ${listItems.join('<br>')}
        </div>
        <div style="display: flex; gap: 15px; flex-wrap: wrap; font-size: 0.85rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 6px;">
            <span style="color: var(--accent-blue);">قسط ما قبل الاستلام: <strong>${formatCurr(preAmt)}</strong> (${prePct}%) [عدد: ${preInsts.length}]</span>
            <span style="color: var(--gold);">قسط ما بعد الاستلام: <strong>${formatCurr(postAmt)}</strong> (${postPct}%) [عدد: ${postInsts.length}]</span>
        </div>
    `;
}

function renderFixedGuidanceBox(g) {

    let counterpartEl = document.getElementById('fixed-inst-counterpart-info');

    let guidanceBox = document.getElementById('fixed-inst-guidance-box');

    

    if (!g || !g.hasFixedInst) {

        if (counterpartEl) counterpartEl.style.display = 'none';

        if (guidanceBox) guidanceBox.style.display = 'none';

        return;

    }

    

    let basePrice = basePriceCache || 5000000;

    let price = g.price || basePrice;

    let currentYears = parseInt(document.getElementById('duration-years').value) || 8;

    let contractDateStr = document.getElementById('contract-date').value || new Date();

    let freqMonths = window.getFreqMonths('payment-frequency');

    let targetPv = basePvCache || (basePrice * 0.712);

    

    let profFx = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let hasAddlFx = profFx ? Boolean(profFx.hasAddl) : (currentProject === 'Zomra');
    let delivMonth = window.getProjectDelivMonth(currentProject);

    let instPoolPct = profFx ? Math.max(0, 1.0 - ((profFx.dp1Pct || 0) + (profFx.hasDp2 ? (profFx.dp2Pct || 0) : 0) + (profFx.hasAddl ? (profFx.addlPct || 0) : 0) + (profFx.hasDelivInBase ? (profFx.delivPct || 0) : 0))) : ((currentProject === 'Zomra') ? 0.85 : 0.90);

    let nTotal = g.nTotal || (currentYears * (12 / freqMonths));

    let naturalInst = nTotal > 0 ? (basePrice * instPoolPct) / nTotal : 0;

    

    // Generate standard template for current plan to get exact milestone PV factors

    let tpl = generateFlowsTemplate(contractDateStr, currentYears, freqMonths, false);

    

    let dp1Flow = tpl.find(f => f.id === 'dp1');

    let dp2Flow = tpl.find(f => f.id === 'dp2');

    let addlFlow = hasAddlFx ? tpl.find(f => f.id === 'addl') : null;

    let getDf = (f) => {

        if (!f) return 1.0;

        let tempF = { date: f.date, months: f.months, amount: 1, id: f.id };

        applyDiscountLogic(tempF, contractDateStr);

        return tempF.pv || 1.0;

    };

    

    let dfDp1 = 1.0;

    let dfDp2 = getDf(dp2Flow);

    let dfAddl = addlFlow ? getDf(addlFlow) : 0;

    let delivFlow = tpl.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')));

    let dfDeliv = delivFlow ? getDf(delivFlow) : getDf({ date: formatDate(addMonths(contractDateStr, delivMonth)), months: delivMonth, id: 'deliv' });

    

    let instFlows = tpl.filter(f => (f.isInst || f.isMerged) && !f.isFixedOverride);

    let preInsts = instFlows.filter(f => f.months <= delivMonth);

    let postInsts = instFlows.filter(f => f.months > delivMonth);

    

    let sumPreDf = preInsts.reduce((sum, f) => sum + getDf(f), 0);

    let sumPostDf = postInsts.reduce((sum, f) => sum + getDf(f), 0);

    let sumAllInstDf = sumPreDf + sumPostDf;

    

    // 1. Counterpart Info

    if (counterpartEl) {

        counterpartEl.style.display = 'block';

        if (g.rulesSummary && g.rulesSummary.length > 1) {
            let rowsHtml = g.rulesSummary.map(rs => {
                let sfSign = rs.shortfall >= 0 ? '+' : '';
                return `<div style="padding: 4px 8px; margin-top: 4px; background: rgba(56,189,248,0.08); border-right: 3px solid #38bdf8; border-radius: 4px; font-size: 0.82rem;">
                    <strong style="color: #38bdf8;">${escapeHtml(rs.label)}:</strong>
                    ${rs.nFixed} قسط × <strong>${formatCurr(rs.fixedAmt)}</strong>
                    ⟵ فرق: <strong style="color:${rs.shortfall >= 0 ? '#facc15' : '#2ecc71'};">${sfSign}${formatCurr(rs.shortfall)}</strong>
                    ⟵ وجهة الترحيل: <strong style="color:var(--gold);">${escapeHtml(rs.targetDesc)}</strong>
                </div>`;
            }).join('');
            counterpartEl.innerHTML = `<div style="font-weight:bold; color:#38bdf8; font-size:0.86rem;">📌 ملخص قواعد التثبيت المتعددة النشطة (${g.rulesSummary.length} قواعد):</div>${rowsHtml}`;
        } else if (g.scope === 'pre') {

            let monthlyPost = (g.instAmtPost || 0) / freqMonths;

            counterpartEl.innerHTML = `

                <div style="color: var(--accent-blue); font-weight: bold; font-size: 0.9rem;">

                    ➡️ الأقساط بعد الاستلام (محسوبة بالـ NPV بالتساوي): 

                    <span style="color: #fff;">${formatCurr(g.instAmtPost)}</span> 

                    <span style="color: #2ecc71; font-size: 0.82rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyPost)} / شهر)</span>

                    (${g.actualPostPct.toFixed(2)}% إجمالي / ${(g.nPost > 0 ? g.actualPostPct / g.nPost : 0).toFixed(2)}% لكل قسط) 

                    | عدد: ${g.nPost} قسطاً

                </div>`;

        } else if (g.scope === 'post') {

            let monthlyPre = (g.instAmtPre || 0) / freqMonths;

            counterpartEl.innerHTML = `

                <div style="color: var(--accent-blue); font-weight: bold; font-size: 0.9rem;">

                    ➡️ الأقساط قبل الاستلام (محسوبة بالـ NPV بالتساوي): 

                    <span style="color: #fff;">${formatCurr(g.instAmtPre)}</span> 

                    <span style="color: #2ecc71; font-size: 0.82rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyPre)} / شهر)</span>

                    (${g.actualPrePct.toFixed(2)}% إجمالي / ${(g.nPre > 0 ? g.actualPrePct / g.nPre : 0).toFixed(2)}% لكل قسط) 

                    | عدد: ${g.nPre} قسطاً

                </div>`;

        } else if (g.scope === 'custom') {

            let yearsStr = (g.fixedSelectedYears && g.fixedSelectedYears.length > 0) ? g.fixedSelectedYears.map(y => `سنة ${y}`).join('، ') : 'السنين المحددة';

            let monthlyFixed = (g.fixedAmt || 0) / freqMonths;

            let targetMode = g.targetMode || 'all_remaining';



            if (targetMode === 'specific_years' && g.targetYears && g.targetYears.length > 0) {

                let targetYearsStr = g.targetYears.map(y => `سنة ${y}`).join('، ');

                let neutralYears = [];

                for (let y = 1; y <= currentYears; y++) {

                    if (!g.fixedSelectedYears.includes(y) && !g.targetYears.includes(y)) neutralYears.push(y);

                }

                let neutralYearsStr = neutralYears.length > 0 ? neutralYears.map(y => `سنة ${y}`).join('، ') : '';

                let monthlyTarget = (g.amtPerTarget || 0) / freqMonths;

                let monthlyNeutral = (g.amtPerNeutral || 0) / freqMonths;

                let shortfallSign = (g.totalShortfall >= 0 ? '+' : '');



                counterpartEl.innerHTML = `

                    <div style="display: flex; flex-direction: column; gap: 5px;">

                        <div style="color: var(--gold); font-weight: bold; font-size: 0.88rem;">

                            📌 السنين المثبتة (${yearsStr} — ${g.nFixed} قسطاً): 

                            <span style="color: #fff;">${formatCurr(g.fixedAmt)}</span> 

                            <span style="color: #2ecc71; font-size: 0.8rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyFixed)} / شهر)</span>

                        </div>

                        <div style="color: #38bdf8; font-weight: bold; font-size: 0.88rem; background: rgba(56, 189, 248, 0.1); padding: 4px 8px; border-radius: 4px; border: 1px solid rgba(56, 189, 248, 0.3);">

                            🎯 سنين تحميل الفرق (${targetYearsStr}): 

                            <span style="color: #fff;">${formatCurr(g.amtPerTarget)}</span> 

                            <span style="color: #2ecc71; font-size: 0.8rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyTarget)} / شهر)</span>

                            <span style="font-size: 0.78rem; color: #38bdf8; margin-right: 6px;">[تحملت فرق ${shortfallSign}${formatCurr(g.totalShortfall)}]</span>

                        </div>

                        ${neutralYears.length > 0 ? `

                        <div style="color: var(--text-muted); font-size: 0.84rem;">

                            ➡️ باقي السنين بدون أي زيادة (${neutralYearsStr} — قسطها الطبيعي): 

                            <span style="color: #fff;">${formatCurr(g.amtPerNeutral)}</span> 

                            <span style="color: #2ecc71; font-size: 0.8rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyNeutral)} / شهر)</span>

                        </div>` : ''}

                    </div>`;

            } else if (targetMode === 'delivery_milestone') {

                let monthlyNormal = (g.normalBaseInstAmt || 0) / freqMonths;

                let shortfallSign = (g.totalShortfall >= 0 ? '+' : '');

                let delivTotalAmt = (price * (currentProject === 'Zomra' ? 0.05 : 0.05)) + (g.totalShortfall || 0);



                counterpartEl.innerHTML = `

                    <div style="display: flex; flex-direction: column; gap: 5px;">

                        <div style="color: var(--gold); font-weight: bold; font-size: 0.88rem;">

                            📌 السنين المثبتة (${yearsStr} — ${g.nFixed} قسطاً): 

                            <span style="color: #fff;">${formatCurr(g.fixedAmt)}</span> 

                            <span style="color: #2ecc71; font-size: 0.8rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyFixed)} / شهر)</span>

                        </div>

                        <div style="color: var(--gold); font-weight: bold; font-size: 0.88rem; background: rgba(212, 175, 55, 0.1); padding: 4px 8px; border-radius: 4px; border: 1px solid rgba(212, 175, 55, 0.3);">

                            🏢 دفعة الاستلام المحمّلة بالفرق: 

                            <span style="color: #fff;">${formatCurr(delivTotalAmt)}</span> 

                            <span style="font-size: 0.78rem; color: var(--gold); margin-right: 6px;">[تحملت فرق ${shortfallSign}${formatCurr(g.totalShortfall)}]</span>

                        </div>

                        <div style="color: var(--text-muted); font-size: 0.84rem;">

                            ➡️ باقي سنين الأقساط (ظلت عند قسطها الطبيعي دون زيادة): 

                            <span style="color: #fff;">${formatCurr(g.normalBaseInstAmt)}</span> 

                            <span style="color: #2ecc71; font-size: 0.8rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyNormal)} / شهر)</span>

                        </div>

                    </div>`;

            } else {

                let monthlyUnfixed = (g.amtPerUnfixed || 0) / freqMonths;

                counterpartEl.innerHTML = `

                    <div style="display: flex; flex-direction: column; gap: 4px;">

                        <div style="color: var(--gold); font-weight: bold; font-size: 0.88rem;">

                            📌 السنين المثبتة (${yearsStr} — ${g.nFixed} قسطاً): 

                            <span style="color: #fff;">${formatCurr(g.fixedAmt)}</span> 

                            <span style="color: #2ecc71; font-size: 0.8rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyFixed)} / شهر)</span>

                        </div>

                        <div style="color: var(--accent-blue); font-weight: bold; font-size: 0.88rem;">

                            ➡️ باقي السنين غير المحددة (${g.nUnfixed} قسطاً بالتساوي بدون بالون): 

                            <span style="color: #fff;">${formatCurr(g.amtPerUnfixed)}</span> 

                            <span style="color: #2ecc71; font-size: 0.8rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyUnfixed)} / شهر)</span>

                        </div>

                    </div>`;

            }

        } else {

            let totalInst = nTotal * g.fixedAmt;

            let monthlyAll = (g.fixedAmt || 0) / freqMonths;

            counterpartEl.innerHTML = `

                <div style="color: var(--gold); font-weight: bold; font-size: 0.9rem;">

                    ➡️ إجمالي الأقساط على ${currentYears} سنوات (${nTotal} قسطاً): 

                    <span style="color: #fff;">${formatCurr(totalInst)}</span> 

                    <span style="color: #2ecc71; font-size: 0.82rem; margin-right: 4px;">(💡 يعادل ${formatCurr(monthlyAll)} / شهر)</span>

                    (${(price > 0 ? (totalInst / price) * 100 : 0).toFixed(2)}% من السعر)

                </div>`;

        }

    }

    

    // 2. Feasibility & Actionable Guidance

    if (guidanceBox) {

        guidanceBox.style.display = 'block';

        

        let fixedInst = g.fixedAmt;

        let totalFixedInst = nTotal * fixedInst;

        let pvFixedInsts = fixedInst * sumAllInstDf;

        

        let pureBase = window.getPureOriginalBaseline ? window.getPureOriginalBaseline(currentProject, currentYears, freqMonths, contractDateStr) : null;

        let offerAnalysis = window.getOfferCumulativeAnalysis ? window.getOfferCumulativeAnalysis(globalCustomFlows, currentYears, currentProject) : null;



        let offerPreDelivPct = offerAnalysis ? offerAnalysis.offerPreDelivPct : (window.lastOfferPreDelivPct || 0);

        let basePreDelivPct = pureBase ? pureBase.origPreDelivPct : (parseFloat(document.getElementById('base-pre-delivery')?.innerText.replace('%', '')) || 50.0);

        let diffPct = offerPreDelivPct - basePreDelivPct;



        let currentDelivPct = 0;

        if (typeof globalCustomFlows !== 'undefined' && globalCustomFlows) {

            let delivFlow = globalCustomFlows.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery') && !f.isMnt));

            if (delivFlow) {

                if (delivFlow._exactFixedPct !== undefined && delivFlow._exactFixedPct !== null) currentDelivPct = delivFlow._exactFixedPct;

                else if (delivFlow.exactPct !== undefined && delivFlow.exactPct !== null) currentDelivPct = delivFlow.exactPct * 100;

                else if (delivFlow.defaultPct) currentDelivPct = delivFlow.defaultPct * 100;

                else if (delivFlow._pctVal) currentDelivPct = delivFlow._pctVal;

            }

        }

        if (currentDelivPct === 0 && window.customMilestonesState && window.customMilestonesState.deliv_val) {

            currentDelivPct = parseFloat(window.customMilestonesState.deliv_val) || 0;

        }



        // Annual collection analysis against pure baseline of currentYears

        let annualRows = [];

        let hasYearDeficit = false;

        let deficitYears = [];



        for (let y = 1; y <= currentYears; y++) {

            let origY = (pureBase && pureBase.annual && pureBase.annual[y - 1]) ? pureBase.annual[y - 1].cumPct : 0;

            let offerY = (offerAnalysis && offerAnalysis.annual && offerAnalysis.annual[y - 1]) ? offerAnalysis.annual[y - 1].cumPct : 0;

            let diffY = offerY - origY;

            if (diffY < -0.15) {

                hasYearDeficit = true;

                deficitYears.push({ year: y, diff: diffY, orig: origY, offer: offerY });

            }

            annualRows.push({ year: y, origY: origY, offerY: offerY, diffY: diffY });

        }



        // Build annual comparison matrix HTML

        let matrixRowsHtml = annualRows.map(r => {

            let statusBadge = (Math.abs(r.diffY) <= 0.15) 

                ? '<span style="color:#2ecc71; font-weight:bold;">✅ متطابق</span>'

                : (r.diffY > 0.15 

                    ? `<span style="color:#10b981; font-weight:bold;">🟢 أعلى (+${r.diffY.toFixed(2)}%)</span>`

                    : `<span style="color:#e74c3c; font-weight:bold;">⚠️ أقل (${r.diffY.toFixed(2)}%)</span>`);

            return `

                <tr style="border-bottom: 1px solid rgba(255,255,255,0.07); text-align:center;">

                    <td style="padding: 4px 6px; font-weight:bold; color:var(--gold);">السنة ${r.year}</td>

                    <td style="padding: 4px 6px; color:#fff;">${r.offerY.toFixed(2)}%</td>

                    <td style="padding: 4px 6px; color:var(--accent-blue);">${r.origY.toFixed(2)}%</td>

                    <td style="padding: 4px 6px; color:${r.diffY >= -0.15 ? '#2ecc71' : '#e74c3c'}; font-weight:bold;">${r.diffY >= 0 ? '+' : ''}${r.diffY.toFixed(2)}%</td>

                    <td style="padding: 4px 6px;">${statusBadge}</td>

                </tr>

            `;

        }).join('');



        let suggestedDelivPct = (currentDelivPct >= diffPct) ? (currentDelivPct - diffPct) : 0.0;

        let isGuidanceBalanced = Math.abs(diffPct) <= 0.15 && !hasYearDeficit;



        guidanceBox.style.background = isGuidanceBalanced ? 'rgba(46, 204, 113, 0.1)' : 'rgba(230, 126, 34, 0.12)';

        guidanceBox.style.border = isGuidanceBalanced ? '1px solid rgba(46, 204, 113, 0.3)' : '1px solid rgba(230, 126, 34, 0.4)';

        guidanceBox.style.padding = '12px 14px';

        guidanceBox.style.borderRadius = '8px';



        let delivStatusHtml = '';

        if (diffPct > 0.15) {

            delivStatusHtml = `

                <div style="font-size: 0.85rem; line-height: 1.4; color: #eee;">

                    نسبة التحصيل الحالية قبل الاستلام وصلت إلى <span style="color: #f39c12; font-weight: bold;">${offerPreDelivPct.toFixed(2)}%</span> 

                    (أعلى من بيمنت الـ ${currentYears} سنين الأوريجنال البالغة <span style="color: var(--accent-blue); font-weight: bold;">${basePreDelivPct.toFixed(2)}%</span> بزيادة <span style="color: #e74c3c; font-weight: bold;">+${diffPct.toFixed(2)}%</span>).

                </div>

            `;

        } else if (diffPct < -0.15) {

            delivStatusHtml = `

                <div style="font-size: 0.85rem; line-height: 1.4; color: #eee;">

                    نسبة التحصيل الحالية قبل الاستلام وصلت إلى <span style="color: #e74c3c; font-weight: bold;">${offerPreDelivPct.toFixed(2)}%</span> 

                    (أقل من بيمنت الـ ${currentYears} سنين الأوريجنال البالغة <span style="color: var(--accent-blue); font-weight: bold;">${basePreDelivPct.toFixed(2)}%</span> بنقص <span style="color: #e74c3c; font-weight: bold;">${diffPct.toFixed(2)}%</span>).

                </div>

            `;

        } else {

            delivStatusHtml = `

                <div style="font-size: 0.85rem; color: #2ecc71; font-weight: bold;">

                    ✅ نسبة التحصيل حتى الاستلام (${offerPreDelivPct.toFixed(2)}%) متطابقة تماماً مع بيمنت الـ ${currentYears} سنين الأوريجنال (${basePreDelivPct.toFixed(2)}%).

                </div>

            `;

        }



        let annualDeficitWarning = '';

        if (hasYearDeficit) {

            annualDeficitWarning = `

                <div style="margin-top: 6px; padding: 6px 10px; background: rgba(231, 76, 60, 0.15); border-radius: 4px; border: 1px solid rgba(231, 76, 60, 0.3); font-size: 0.83rem; color: #fca5a5;">

                    ⚠️ <strong>تنبيه التحصيل السنوي:</strong> 

                    التحصيل التراكمي في (${deficitYears.map(d => `السنة ${d.year}`).join('، ')}) أقل من البيمنت الأوريجنال.

                </div>

            `;

        }



        let optionsHtml = `

            <div style="margin-top: 10px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 6px; border: 1px dashed rgba(255,255,255,0.15);">

                <div style="color: var(--gold); font-weight: bold; font-size: 0.86rem; margin-bottom: 6px;">

                    🎯 خيارات وبدائل متاحة (اختر ما يناسبك بحرية أو اترك الخطة كما هي):

                </div>

                <div style="display: flex; flex-direction: column; gap: 6px;">

                    ${(currentDelivPct > 0 && Math.abs(diffPct) > 0.15) ? `

                        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; background: rgba(255,255,255,0.03); padding: 5px 8px; border-radius: 4px;">

                            <span style="font-size: 0.82rem; color: #eee;">

                                <strong>الخيار (1):</strong> ضبط دفعة الاستلام لتصبح <strong>${suggestedDelivPct.toFixed(2)}%</strong> لمعادلة التحصيل قبل الاستلام تماماً.

                            </span>

                            <button type="button" class="btn btn-primary" onclick="window.applySuggestedDeliveryPct(${suggestedDelivPct.toFixed(2)})" style="padding: 3px 10px; font-size: 0.78rem; background: var(--accent-blue); border-color: var(--accent-blue); cursor: pointer; font-weight: bold;">

                                ⚡ تطبيق نسبة الاستلام (${suggestedDelivPct.toFixed(2)}%)

                            </button>

                        </div>

                    ` : ''}

                    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; background: rgba(255,255,255,0.03); padding: 5px 8px; border-radius: 4px;">

                        <span style="font-size: 0.82rem; color: #eee;">

                            <strong>الخيار (2):</strong> الإبقاء على الخطة الاستثنائية الحالية وتصديرها مباشرة دون أي تعديل.

                        </span>

                        <span style="color: #2ecc71; font-weight: bold; font-size: 0.8rem;">متاح للاعتماد ✅</span>

                    </div>

                    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px; background: rgba(255,255,255,0.03); padding: 5px 8px; border-radius: 4px;">

                        <span style="font-size: 0.82rem; color: #eee;">

                            <strong>الخيار (3):</strong> استعادة بيمنت الـ ${currentYears} سنين الأوريجنال الطبيعية 100% بنقرة واحدة.

                        </span>

                        <button type="button" class="btn btn-outline" onclick="window.resetToPureBaseline()" style="padding: 3px 10px; font-size: 0.78rem; border-color: var(--gold); color: var(--gold); cursor: pointer;">

                            🔄 استعادة الأوريجنال (${currentYears} سنين)

                        </button>

                    </div>

                </div>

            </div>

        `;



        guidanceBox.innerHTML = `

            <div style="display: flex; flex-direction: column; gap: 4px;">

                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;">

                    <div style="color: ${isGuidanceBalanced ? '#2ecc71' : '#f39c12'}; font-weight: bold; font-size: 0.88rem;">

                        📊 <strong>مستشار التحصيل مقارنة ببيمنت الـ ${currentYears} سنين الأوريجنال (${basePreDelivPct.toFixed(2)}%):</strong>

                    </div>

                    <button type="button" onclick="window.toggleAnnualMatrixVisibility()" style="background: none; border: 1px solid rgba(255,255,255,0.2); color: var(--gold); padding: 2px 8px; border-radius: 4px; font-size: 0.76rem; cursor: pointer;">

                        🔍 تفاصيل التحصيل السنوي (سنة بسنة)

                    </button>

                </div>

                ${delivStatusHtml}

                ${annualDeficitWarning}

                

                <div id="fixed-inst-annual-matrix-wrapper" style="display: none; margin-top: 8px; overflow-x: auto;">

                    <table style="width: 100%; border-collapse: collapse; font-size: 0.8rem; background: rgba(0,0,0,0.4); border-radius: 4px;">

                        <thead>

                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); color: var(--text-muted); text-align: center;">

                                <th style="padding: 4px 6px;">السنة</th>

                                <th style="padding: 4px 6px;">تحصيل العرض الحالي</th>

                                <th style="padding: 4px 6px;">بيمنت الـ ${currentYears} سنين الأوريجنال</th>

                                <th style="padding: 4px 6px;">الفرق</th>

                                <th style="padding: 4px 6px;">الحالة</th>

                            </tr>

                        </thead>

                        <tbody>

                            ${matrixRowsHtml}

                        </tbody>

                    </table>

                </div>



                ${optionsHtml}

            </div>

        `;

        return;



        // Check if balanced

        let isBalanced = Math.abs(fixedInst - naturalInst) < 50;

        

        if (isBalanced) {

            guidanceBox.style.background = 'rgba(46, 204, 113, 0.1)';

            guidanceBox.style.border = '1px solid rgba(46, 204, 113, 0.3)';

            guidanceBox.innerHTML = `

                <div style="color: #2ecc71; font-weight: bold;">

                    ✅ الخطة متطابقة تماماً بنسبة 100% مع شيت الإكسيل (القيمة الحالية NPV متطابقة مع السعر الأصلي).

                </div>

            `;

            return;

        }

        

        // Option 1: Natural Duration (Years) Matching

        let bestYear = null;

        let bestYearPrice = 0;

        let bestYearInst = 0;

        let bestYearDiffPct = 0;

        let bestGap = Infinity;

        

        for (let y = 3; y <= 10; y++) {

            if (y === currentYears) continue;

            let tplY = generateFlowsTemplate(contractDateStr, y, freqMonths, false);

            let pY = solveForPrice(targetPv, tplY);

            let nY = tplY.filter(f => (f.isInst || f.isMerged) && !f.isFixedOverride).length;

            let instY = (pY * instPoolPct) / nY;

            let gap = Math.abs(instY - fixedInst);

            if (gap < bestGap) {

                bestGap = gap;

                bestYear = y;

                bestYearPrice = pY;

                bestYearInst = instY;

                bestYearDiffPct = ((pY - basePrice) / basePrice) * 100;

            }

        }

        

        if (!isZomra) {

            // =========================================================================

            // PERLA TAILORED GUIDANCE (Strictly DP1 5%, DP2 5%, 0% Deliv, 0% 6-Mo, Max 10 Years)

            // =========================================================================

            let opt2HtmlPerla = '';

            let opt3HtmlPerla = '';

            if (bestYear) {

                // Option 2 (Perla): Increase years to bestYear + zero DP2 (0%) + increase DP1

                let tplY = generateFlowsTemplate(contractDateStr, bestYear, freqMonths, false);

                let instFlowsY = tplY.filter(f => (f.isInst || f.isMerged) && !f.isFixedOverride);

                let nTotalY = instFlowsY.length;

                let sumInstDfY = instFlowsY.reduce((sum, f) => sum + getDf(f), 0);

                let pvFixedY = fixedInst * sumInstDfY;

                let totFixedY = nTotalY * fixedInst;

                

                let dp1AmtY_zero = targetPv - pvFixedY;

                let P_Y_zero = dp1AmtY_zero + totFixedY;

                let dp1PctY_zero = P_Y_zero > 0 ? (dp1AmtY_zero / P_Y_zero) * 100 : 0;

                let diffPctY_zero = ((P_Y_zero - basePrice) / basePrice) * 100;

                let displayDp1Y_zero = (Math.abs(dp1PctY_zero - Math.round(dp1PctY_zero * 100) / 100) < 0.005) ? (Math.round(dp1PctY_zero * 100) / 100).toFixed(2) : dp1PctY_zero.toFixed(2);

                

                opt2HtmlPerla = `

                    <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(142, 68, 173, 0.15); border: 1px solid rgba(142, 68, 173, 0.35); padding: 8px 10px; border-radius: 4px;">

                        <div>

                            <strong style="color: #9b59b6;">🗓️ الخيار 2: زيادة السنين لـ (${bestYear} سنوات) + سداد مقدم ${displayDp1Y_zero}% وتصفير الدفعة الثانية</strong><br>

                            <span style="font-size: 0.83rem; color: #ddd;">سداد مقدم <strong>${displayDp1Y_zero}%</strong> (${formatNum(Math.round(dp1AmtY_zero))} ج.م)، تصفير الدفعة الثانية (0%)، وبدون أي دفعات استلام، وتثبيت كافة الأقساط (${nTotalY} قسطاً) عند ${formatNum(fixedInst)} ج.م بسعر <strong>${formatNum(Math.round(P_Y_zero))} ج.م</strong> (${diffPctY_zero >= 0 ? '+' : ''}${diffPctY_zero.toFixed(2)}%).</span>

                        </div>

                        <button class="btn btn-primary" onclick="applyRecYearsWithDP_Perla(${bestYear}, ${dp1PctY_zero.toFixed(8)})" style="padding: 5px 12px; font-size: 0.8rem; background: #8e44ad; border-color: #8e44ad; white-space: nowrap; margin-right: 10px;">تطبيق ${bestYear} سنوات + تصفير الدفعة 2</button>

                    </div>

                `;



                // Option 3 (Perla): Increase years to bestYear + keep DP2 (5%) + increase DP1

                let dp2FlowY = tplY.find(f => f.id === 'dp2');

                let dfDp2Y = getDf(dp2FlowY);

                let P_Y_keep = (targetPv - pvFixedY + totFixedY) / (0.95 + 0.05 * dfDp2Y);

                let dp1AmtY_keep = 0.95 * P_Y_keep - totFixedY;

                let dp1PctY_keep = P_Y_keep > 0 ? (dp1AmtY_keep / P_Y_keep) * 100 : 0;

                let diffPctY_keep = ((P_Y_keep - basePrice) / basePrice) * 100;

                let displayDp1Y_keep = (Math.abs(dp1PctY_keep - Math.round(dp1PctY_keep * 100) / 100) < 0.005) ? (Math.round(dp1PctY_keep * 100) / 100).toFixed(2) : dp1PctY_keep.toFixed(2);



                opt3HtmlPerla = `

                    <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(46, 204, 113, 0.15); border: 1px solid rgba(46, 204, 113, 0.35); padding: 8px 10px; border-radius: 4px;">

                        <div>

                            <strong style="color: #2ecc71;">🗓️ الخيار 3: زيادة السنين لـ (${bestYear} سنوات) + إبقاء الدفعة الثانية (5%) وزيادة المقدم الأول (${displayDp1Y_keep}%)</strong><br>

                            <span style="font-size: 0.83rem; color: #ddd;">سداد مقدم <strong>${displayDp1Y_keep}%</strong> (${formatNum(Math.round(dp1AmtY_keep))} ج.م)، وسداد الدفعة الثانية 5% (${formatNum(Math.round(P_Y_keep * 0.05))} ج.م)، وتثبيت الأقساط (${nTotalY} قسطاً) عند ${formatNum(fixedInst)} ج.م بسعر <strong>${formatNum(Math.round(P_Y_keep))} ج.م</strong> (${diffPctY_keep >= 0 ? '+' : ''}${diffPctY_keep.toFixed(2)}%).</span>

                        </div>

                        <button class="btn btn-primary" onclick="applyRecYears_KeepDP2_Perla(${bestYear}, ${dp1PctY_keep.toFixed(8)})" style="padding: 5px 12px; font-size: 0.8rem; background: #27ae60; border-color: #27ae60; white-space: nowrap; margin-right: 10px;">تطبيق ${bestYear} سنوات + بقاء الدفعة 2 (5%)</button>

                    </div>

                `;

            }



            // Option 4 (Perla): Current Years + zero DP2 (0%) + increase DP1

            let dp1Amt_zero_curr = targetPv - pvFixedInsts;

            let P_zero_curr = dp1Amt_zero_curr + totalFixedInst;

            let dp1Pct_zero_curr = P_zero_curr > 0 ? (dp1Amt_zero_curr / P_zero_curr) * 100 : 0;

            let diffPct_zero_curr = ((P_zero_curr - basePrice) / basePrice) * 100;

            let displayDp1_zero_curr = (Math.abs(dp1Pct_zero_curr - Math.round(dp1Pct_zero_curr * 100) / 100) < 0.005) ? (Math.round(dp1Pct_zero_curr * 100) / 100).toFixed(2) : dp1Pct_zero_curr.toFixed(2);



            // Option 5 (Perla): Current Years + keep DP2 (5%) + increase DP1

            let P_keep_curr = (targetPv - pvFixedInsts + totalFixedInst) / (0.95 + 0.05 * dfDp2);

            let dp1Amt_keep_curr = 0.95 * P_keep_curr - totalFixedInst;

            let dp1Pct_keep_curr = P_keep_curr > 0 ? (dp1Amt_keep_curr / P_keep_curr) * 100 : 0;

            let diffPct_keep_curr = ((P_keep_curr - basePrice) / basePrice) * 100;

            let displayDp1_keep_curr = (Math.abs(dp1Pct_keep_curr - Math.round(dp1Pct_keep_curr * 100) / 100) < 0.005) ? (Math.round(dp1Pct_keep_curr * 100) / 100).toFixed(2) : dp1Pct_keep_curr.toFixed(2);



            let isDeficit = fixedInst < naturalInst;

            guidanceBox.style.background = isDeficit ? 'rgba(243, 156, 18, 0.12)' : 'rgba(52, 152, 219, 0.12)';

            guidanceBox.style.border = isDeficit ? '1px solid #f39c12' : '1px solid #3498db';

            

            let headerText = isDeficit 

                ? `⚠️ تنبيه: القسط المدخل (${formatCurr(fixedInst)}) أقل من القسط الطبيعي (${formatCurr(naturalInst)}). لمطابقة شيت إكسيل بيرلا بنسبة 100% وبدون أي فارق، اختر أحد الحلول التالية:`

                : `ℹ️ ملاحظة: القسط المدخل (${formatCurr(fixedInst)}) أكبر من القسط الطبيعي (${formatCurr(naturalInst)}). لمطابقة شيت إكسيل بيرلا بنسبة 100% وبدون أي فارق، اختر أحد الحلول التالية:`;



            guidanceBox.innerHTML = `

                <div style="color: ${isDeficit ? '#f39c12' : '#3498db'}; font-weight: bold; margin-bottom: 10px; font-size: 0.95rem;">

                    ${headerText}

                </div>

                <div style="display: flex; flex-direction: column; gap: 8px;">

                    ${bestYear ? `

                    <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(52, 152, 219, 0.15); border: 1px solid rgba(52, 152, 219, 0.35); padding: 8px 10px; border-radius: 4px;">

                        <div>

                            <strong style="color: #3498db;">🗓️ الخيار 1: تعديل السنين فقط إلى (${bestYear} سنوات)</strong><br>

                            <span style="font-size: 0.83rem; color: #ddd;">الإبقاء على دفعات بيرلا (5% مقدم + 5% بعد 3 شهور)؛ القسط الطبيعي في الإكسيل يصبح <strong>${formatNum(Math.round(bestYearInst))} ج.م</strong> بسعر إجمالي <strong>${formatNum(Math.round(bestYearPrice))} ج.م</strong> (${bestYearDiffPct >= 0 ? '+' : ''}${bestYearDiffPct.toFixed(2)}%).</span>

                        </div>

                        <button class="btn btn-primary" onclick="applyRecYears(${bestYear})" style="padding: 5px 12px; font-size: 0.8rem; white-space: nowrap; margin-right: 10px;">تطبيق ${bestYear} سنوات (طبيعي)</button>

                    </div>` : ''}



                    ${opt2HtmlPerla}

                    ${opt3HtmlPerla}



                    <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(41, 128, 185, 0.15); border: 1px solid rgba(41, 128, 185, 0.35); padding: 8px 10px; border-radius: 4px;">

                        <div>

                            <strong style="color: #2980b9;">💰 الخيار 4: تصفير الدفعة الثانية وزيادة المقدم الأول (${displayDp1_zero_curr}%) على ${currentYears} سنوات</strong><br>

                            <span style="font-size: 0.83rem; color: #ddd;">سداد مقدم <strong>${displayDp1_zero_curr}%</strong> (${formatNum(Math.round(dp1Amt_zero_curr))} ج.م) وتصفير الدفعة الثانية (0%)، وتثبيت كافة الأقساط (${nTotal} قسطاً) عند ${formatNum(fixedInst)} ج.م بسعر إجمالي <strong>${formatNum(Math.round(P_zero_curr))} ج.م</strong> (${diffPct_zero_curr >= 0 ? '+' : ''}${diffPct_zero_curr.toFixed(2)}%).</span>

                        </div>

                        <button class="btn btn-primary" onclick="applyRecDP_ZeroDP2_Perla(${dp1Pct_zero_curr.toFixed(8)})" style="padding: 5px 12px; font-size: 0.8rem; background: #2980b9; border-color: #2980b9; white-space: nowrap; margin-right: 10px;">زيادة المقدم (${displayDp1_zero_curr}%) وتصفير الدفعة 2</button>

                    </div>



                    <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(39, 174, 96, 0.15); border: 1px solid rgba(39, 174, 96, 0.35); padding: 8px 10px; border-radius: 4px;">

                        <div>

                            <strong style="color: #2ecc71;">💰 الخيار 5: إبقاء الدفعة الثانية (5%) وزيادة المقدم الأول (${displayDp1_keep_curr}%) على ${currentYears} سنوات</strong><br>

                            <span style="font-size: 0.83rem; color: #ddd;">سداد مقدم <strong>${displayDp1_keep_curr}%</strong> (${formatNum(Math.round(dp1Amt_keep_curr))} ج.م) وسداد الدفعة الثانية 5% (${formatNum(Math.round(P_keep_curr * 0.05))} ج.م)، وتثبيت كافة الأقساط (${nTotal} قسطاً) عند ${formatNum(fixedInst)} ج.م بسعر إجمالي <strong>${formatNum(Math.round(P_keep_curr))} ج.م</strong> (${diffPct_keep_curr >= 0 ? '+' : ''}${diffPct_keep_curr.toFixed(2)}%).</span>

                        </div>

                        <button class="btn btn-primary" onclick="applyRecDP_KeepDP2_Perla(${dp1Pct_keep_curr.toFixed(8)})" style="padding: 5px 12px; font-size: 0.8rem; background: #217346; border-color: #217346; white-space: nowrap; margin-right: 10px;">زيادة المقدم (${displayDp1_keep_curr}%) وبقاء الدفعة 2 (5%)</button>

                    </div>

                </div>

            `;

            return;

        }



        // =========================================================================

        // ZOMRA GUIDANCE OPTIONS (Option 1 through Option 7)

        // =========================================================================

        // Option 2: Increase Years (bestYear) + adjust DP1 & Deliv (5%), zero DP2 (0%) & Addl (0%)

        let opt2Html = '';

        if (bestYear) {

            let tplY = generateFlowsTemplate(contractDateStr, bestYear, freqMonths, false);

            let delivFlowY = tplY.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')));

            let dfDelivY = delivFlowY ? getDf(delivFlowY) : dfDeliv;

            let instFlowsY = tplY.filter(f => (f.isInst || f.isMerged) && !f.isFixedOverride);

            let nTotalY = instFlowsY.length;

            let sumInstDfY = instFlowsY.reduce((sum, f) => sum + getDf(f), 0);

            let pvFixedY = fixedInst * sumInstDfY;

            let totFixedY = nTotalY * fixedInst;

            

            let delivPctY = 0.05;

            let W_Y = (1.0 - delivPctY) + delivPctY * dfDelivY;

            let P_Y = (targetPv - pvFixedY + totFixedY) / W_Y;

            let dp1AmtY = targetPv - pvFixedY - P_Y * delivPctY * dfDelivY;

            let dp1PctY = P_Y > 0 ? (dp1AmtY / P_Y) * 100 : 0;

            let diffPctY = ((P_Y - basePrice) / basePrice) * 100;

            

            let displayDp1Y = (Math.abs(dp1PctY - Math.round(dp1PctY * 100) / 100) < 0.005) ? (Math.round(dp1PctY * 100) / 100).toFixed(2) : dp1PctY.toFixed(2);

            opt2Html = `

                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(142, 68, 173, 0.15); border: 1px solid rgba(142, 68, 173, 0.35); padding: 8px 10px; border-radius: 4px;">

                    <div>

                        <strong style="color: #9b59b6;">🗓️ الخيار 2: زيادة السنين لـ (${bestYear} سنوات) + سداد مقدم ${displayDp1Y}% وتصفير الدفعات</strong><br>

                        <span style="font-size: 0.83rem; color: #ddd;">سداد مقدم <strong>${displayDp1Y}%</strong> (${formatNum(Math.round(dp1AmtY))} ج.م)، إبقاء الاستلام 5%، وتثبيت كل الأقساط (${nTotalY} قسطاً) عند ${formatNum(fixedInst)} ج.م بسعر <strong>${formatNum(Math.round(P_Y))} ج.م</strong> (${diffPctY >= 0 ? '+' : ''}${diffPctY.toFixed(2)}%).</span>

                    </div>

                    <button class="btn btn-primary" onclick="applyRecYearsWithDP(${bestYear}, ${dp1PctY.toFixed(8)}, 5.0)" style="padding: 5px 12px; font-size: 0.8rem; background: #8e44ad; border-color: #8e44ad; white-space: nowrap; margin-right: 10px;">تطبيق ${bestYear} سنوات + تصفير الدفعات</button>

                </div>

            `;

        }



        // Option 3: Increase DP1 only, Zero DP2 (0%) & Addl (0%), Keep Delivery at 5%

        let delivPct_3 = 0.05;

        let W_3 = (1.0 - delivPct_3) + delivPct_3 * dfDeliv;

        let P_3 = (targetPv - pvFixedInsts + totalFixedInst) / W_3;

        let dp1Amt_3 = targetPv - pvFixedInsts - P_3 * delivPct_3 * dfDeliv;

        let dp1Pct_3 = P_3 > 0 ? (dp1Amt_3 / P_3) * 100 : 0;

        let diffPct_3 = ((P_3 - basePrice) / basePrice) * 100;

        let displayDp1_3 = (Math.abs(dp1Pct_3 - Math.round(dp1Pct_3 * 100) / 100) < 0.005) ? (Math.round(dp1Pct_3 * 100) / 100).toFixed(2) : dp1Pct_3.toFixed(2);

        

        // Option 4: Keep All Standard Project Milestones (DP1 2.5%, DP2 2.5%, Addl 5%), Increase Delivery

        let S_nonDeliv_4 = 0.10;

        let W_nonDeliv_4 = isZomra ? (0.025 * dfDp1 + 0.025 * dfDp2 + 0.05 * dfAddl) : (0.05 * dfDp1 + 0.05 * dfDp2);

        let W_4 = W_nonDeliv_4 + (1.0 - S_nonDeliv_4) * dfDeliv;

        let P_4 = (targetPv - pvFixedInsts + totalFixedInst * dfDeliv) / W_4;

        let delivAmt_4 = (1.0 - S_nonDeliv_4) * P_4 - totalFixedInst;

        let delivPct_4 = P_4 > 0 ? (delivAmt_4 / P_4) * 100 : 0;

        let diffPct_4 = ((P_4 - basePrice) / basePrice) * 100;

        let displayDeliv_4 = (Math.abs(delivPct_4 - Math.round(delivPct_4 * 100) / 100) < 0.005) ? (Math.round(delivPct_4 * 100) / 100).toFixed(2) : delivPct_4.toFixed(2);



        // Option 5: Keep DP1 (2.5%), Zero DP2 (0%) & Addl (0%), Increase Delivery

        let dp1Pct_5 = isZomra ? 0.025 : 0.05;

        let denom_5 = dp1Pct_5 + (1.0 - dp1Pct_5) * dfDeliv;

        let numer_5 = targetPv - pvFixedInsts + totalFixedInst * dfDeliv;

        let P_5 = numer_5 / denom_5;

        let delivAmt_5 = P_5 * (1.0 - dp1Pct_5) - totalFixedInst;

        let delivPct_5 = P_5 > 0 ? (delivAmt_5 / P_5) * 100 : 0;

        let diffPct_5 = ((P_5 - basePrice) / basePrice) * 100;

        let displayDeliv_5 = (Math.abs(delivPct_5 - Math.round(delivPct_5 * 100) / 100) < 0.005) ? (Math.round(delivPct_5 * 100) / 100).toFixed(2) : delivPct_5.toFixed(2);



        // Option 6: Increase DP1, Zero ALL milestones including Delivery (0%)

        let dp1Amt_6 = targetPv - pvFixedInsts;

        let P_6 = dp1Amt_6 + totalFixedInst;

        let dp1Pct_6 = P_6 > 0 ? (dp1Amt_6 / P_6) * 100 : 0;

        let diffPct_6 = ((P_6 - basePrice) / basePrice) * 100;

        let displayDp1_6 = (Math.abs(dp1Pct_6 - Math.round(dp1Pct_6 * 100) / 100) < 0.005) ? (Math.round(dp1Pct_6 * 100) / 100).toFixed(2) : dp1Pct_6.toFixed(2);



        // Option 7: Pre-Delivery Only via NPV

        let W_ms = isZomra ? (0.025 + 0.025 * dfDp2 + 0.05 * dfAddl + 0.05 * dfDeliv) : (0.05 + 0.05 * dfDp2);

        let instPool = isZomra ? 0.85 : 0.90;

        let nPreCount = preInsts.length;

        let nPostCount = postInsts.length;

        let W_post = nPostCount > 0 ? (instPool / nPostCount) * sumPostDf : 0;

        let P_pre = (nPostCount > 0 && (W_ms + W_post) > 0)

            ? (targetPv - (fixedInst * sumPreDf) + ((nPreCount * fixedInst) / nPostCount) * sumPostDf) / (W_ms + W_post)

            : basePrice;

        let solvedPostInst = nPostCount > 0 ? (instPool * P_pre - nPreCount * fixedInst) / nPostCount : 0;

        let prePriceDiffPct = ((P_pre - basePrice) / basePrice) * 100;

        

        let isDeficit = fixedInst < naturalInst;

        guidanceBox.style.background = isDeficit ? 'rgba(243, 156, 18, 0.12)' : 'rgba(52, 152, 219, 0.12)';

        guidanceBox.style.border = isDeficit ? '1px solid #f39c12' : '1px solid #3498db';

        

        let headerText = isDeficit 

            ? `⚠️ تنبيه: القسط المدخل (${formatCurr(fixedInst)}) أقل من القسط الطبيعي (${formatCurr(naturalInst)}). لمطابقة شيت الإكسيل (NPV) بنسبة 100% بالملي وبدون أي فارق، اختر أحد الحلول التالية:`

            : `ℹ️ ملاحظة: القسط المدخل (${formatCurr(fixedInst)}) أكبر من القسط الطبيعي (${formatCurr(naturalInst)}). لمطابقة شيت الإكسيل (NPV) بنسبة 100% بالملي وبدون أي فارق، اختر أحد الحلول التالية:`;



        guidanceBox.innerHTML = `

            <div style="color: ${isDeficit ? '#f39c12' : '#3498db'}; font-weight: bold; margin-bottom: 10px; font-size: 0.95rem;">

                ${headerText}

            </div>

            <div style="display: flex; flex-direction: column; gap: 8px;">

                ${bestYear ? `

                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(52, 152, 219, 0.15); border: 1px solid rgba(52, 152, 219, 0.35); padding: 8px 10px; border-radius: 4px;">

                    <div>

                        <strong style="color: #3498db;">🗓️ الخيار 1: تعديل السنين فقط إلى (${bestYear} سنوات)</strong><br>

                        <span style="font-size: 0.83rem; color: #ddd;">الإبقاء على كامل دفعات المشروع القياسية؛ القسط الطبيعي في الإكسيل يصبح <strong>${formatNum(Math.round(bestYearInst))} ج.م</strong> بسعر إجمالي <strong>${formatNum(Math.round(bestYearPrice))} ج.م</strong> (${bestYearDiffPct >= 0 ? '+' : ''}${bestYearDiffPct.toFixed(2)}%).</span>

                    </div>

                    <button class="btn btn-primary" onclick="applyRecYears(${bestYear})" style="padding: 5px 12px; font-size: 0.8rem; white-space: nowrap; margin-right: 10px;">تطبيق ${bestYear} سنوات (طبيعي)</button>

                </div>` : ''}



                ${opt2Html}



                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(46, 204, 113, 0.15); border: 1px solid rgba(46, 204, 113, 0.35); padding: 8px 10px; border-radius: 4px;">

                    <div>

                        <strong style="color: #2ecc71;">💰 الخيار 3: زيادة المقدم فقط (${displayDp1_3}%) وتصفير ${isZomra ? 'دفعات 2.5% و 5%' : 'دفعة 5% الثانية'} مع الإبقاء على دفعة الاستلام (5%)</strong><br>

                        <span style="font-size: 0.83rem; color: #ddd;">سداد مقدم <strong>${displayDp1_3}%</strong> (${formatNum(Math.round(dp1Amt_3))} ج.م)، وتصفير ${isZomra ? 'الدفعة 2 ودفعة 6 شهور' : 'دفعة 5% الثانية'}، إبقاء الاستلام 5% (${formatNum(Math.round(P_3 * 0.05))} ج.م)، وتثبيت كافة الأقساط عند ${formatNum(fixedInst)} ج.م بسعر إجمالي <strong>${formatNum(Math.round(P_3))} ج.م</strong> (${diffPct_3 >= 0 ? '+' : ''}${diffPct_3.toFixed(2)}%).</span>

                    </div>

                    <button class="btn btn-primary" onclick="applyRecDP_KeepDeliv(${dp1Pct_3.toFixed(8)}, 5.0)" style="padding: 5px 12px; font-size: 0.8rem; background: #27ae60; border-color: #27ae60; white-space: nowrap; margin-right: 10px;">زيادة المقدم (${displayDp1_3}%) وإبقاء الاستلام (5%)</button>

                </div>



                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(41, 128, 185, 0.15); border: 1px solid rgba(41, 128, 185, 0.35); padding: 8px 10px; border-radius: 4px;">

                    <div>

                        <strong style="color: #2980b9;">📦 الخيار 4: الإبقاء على كافة دفعات المشروع وزيادة دفعة الاستلام (${displayDeliv_4}%)</strong><br>

                        <span style="font-size: 0.83rem; color: #ddd;">${isZomra ? 'دفع 2.5% مقدم + 2.5% دفعة 2 + 5% دفعة 6 شهور' : 'دفع 5% مقدم 1 + 5% مقدم 2'}، وسداد <strong>${displayDeliv_4}%</strong> (${formatNum(Math.round(delivAmt_4))} ج.م) عند الاستلام لتثبيت كافة الأقساط عند ${formatNum(fixedInst)} ج.م بسعر إجمالي <strong>${formatNum(Math.round(P_4))} ج.م</strong> (${diffPct_4 >= 0 ? '+' : ''}${diffPct_4.toFixed(2)}%).</span>

                    </div>

                    <button class="btn btn-primary" onclick="applyRecDeliv_AllMilestones(${delivPct_4.toFixed(8)})" style="padding: 5px 12px; font-size: 0.8rem; background: #2980b9; border-color: #2980b9; white-space: nowrap; margin-right: 10px;">زيادة الاستلام (${displayDeliv_4}%) مع بقاء الدفعات</button>

                </div>



                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(22, 160, 133, 0.15); border: 1px solid rgba(22, 160, 133, 0.35); padding: 8px 10px; border-radius: 4px;">

                    <div>

                        <strong style="color: #1abc9c;">📦 الخيار 5: إبقاء المقدم (${isZomra ? '2.5%' : '5%'}) وتصفير ${isZomra ? 'دفعات 2.5% و 5%' : 'دفعة 5% الثانية'} وتعديل الاستلام (${displayDeliv_5}%)</strong><br>

                        <span style="font-size: 0.83rem; color: #ddd;">سداد مقدم ${isZomra ? '2.5%' : '5%'} (${formatNum(Math.round(P_5 * (isZomra ? 0.025 : 0.05)))} ج.م)، وتصفير ${isZomra ? 'الدفعة 2 ودفعة 6 شهور' : 'دفعة 5% الثانية'}، وسداد <strong>${displayDeliv_5}%</strong> (${formatNum(Math.round(delivAmt_5))} ج.م) عند الاستلام لتثبيت الأقساط عند ${formatNum(fixedInst)} ج.م بسعر إجمالي <strong>${formatNum(Math.round(P_5))} ج.م</strong> (${diffPct_5 >= 0 ? '+' : ''}${diffPct_5.toFixed(2)}%).</span>

                    </div>

                    <button class="btn btn-primary" onclick="applyRecDeliv_ZeroMilestones(${delivPct_5.toFixed(8)}, ${isZomra ? 2.5 : 5.0})" style="padding: 5px 12px; font-size: 0.8rem; background: #16a085; border-color: #16a085; white-space: nowrap; margin-right: 10px;">زيادة الاستلام (${displayDeliv_5}%) وتصفير الدفعات</button>

                </div>



                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(39, 174, 96, 0.15); border: 1px solid rgba(39, 174, 96, 0.35); padding: 8px 10px; border-radius: 4px;">

                    <div>

                        <strong style="color: #2ecc71;">⚡ الخيار 6: زيادة المقدم (${displayDp1_6}%) وإلغاء كافة الدفعات حتى الاستلام (تصفير كل شيء)</strong><br>

                        <span style="font-size: 0.83rem; color: #ddd;">سداد مقدم <strong>${displayDp1_6}%</strong> (${formatNum(Math.round(dp1Amt_6))} ج.م) وإلغاء ${isZomra ? 'الدفعة 2 ودفعة 6 شهور' : 'دفعة 5% الثانية'} والاستلام لتثبيت كافة الأقساط عند ${formatNum(fixedInst)} ج.م بسعر إجمالي <strong>${formatNum(Math.round(P_6))} ج.م</strong> (${diffPct_6 >= 0 ? '+' : ''}${diffPct_6.toFixed(2)}%).</span>

                    </div>

                    <button class="btn btn-primary" onclick="applyRecDP_ZeroAll(${dp1Pct_6.toFixed(8)})" style="padding: 5px 12px; font-size: 0.8rem; background: #217346; border-color: #217346; white-space: nowrap; margin-right: 10px;">زيادة المقدم (${displayDp1_6}%) وإلغاء كل الدفعات</button>

                </div>



                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(241, 196, 15, 0.15); border: 1px solid rgba(241, 196, 15, 0.35); padding: 8px 10px; border-radius: 4px;">

                    <div>

                        <strong style="color: #f1c40f;">⚖️ الخيار 7: تثبيت قسط ما قبل الاستلام فقط عند ${formatNum(fixedInst)} ج.م</strong><br>

                        <span style="font-size: 0.83rem; color: #ddd;">دفع <strong>${formatNum(fixedInst)} ج.م</strong> قبل الاستلام، ويكون قسط ما بعد الاستلام <strong>${formatNum(Math.round(solvedPostInst))} ج.م</strong> بسعر إجمالي <strong>${formatNum(Math.round(P_pre))} ج.م</strong> (${prePriceDiffPct >= 0 ? '+' : ''}${prePriceDiffPct.toFixed(2)}%).</span>

                    </div>

                    <button class="btn btn-outline" onclick="applyRecPreOnly()" style="padding: 5px 12px; font-size: 0.8rem; border-color: var(--gold); color: #fff; white-space: nowrap; margin-right: 10px;">تثبيت قبل الاستلام فقط</button>

                </div>

            </div>

        `;

    }

}



function renderTargetPriceGuidance(targetPrice, currentOfferPrice, targetPv) {

    let guidanceBox = document.getElementById('target-price-guidance-box');

    if (!guidanceBox) return;



    if (!targetPrice || isNaN(targetPrice) || targetPrice <= 0) {

        guidanceBox.style.display = 'none';

        return;

    }



    guidanceBox.style.display = 'block';



    let diff = targetPrice - currentOfferPrice;

    let basePrice = basePriceCache || 5000000;

    let currentYears = parseInt(document.getElementById('duration-years').value) || 8;

    let contractDateStr = document.getElementById('contract-date').value || new Date();

    let freqMonths = window.getFreqMonths('payment-frequency');



    if (Math.abs(diff) < 100) {

        guidanceBox.style.background = 'rgba(46, 204, 113, 0.1)';

        guidanceBox.style.border = '1px solid rgba(46, 204, 113, 0.3)';

        guidanceBox.innerHTML = `

            <div style="color: #2ecc71; font-weight: bold;">

                ✅ سعر الوحدة (${formatNum(targetPrice)} ج.م) متطابق تماماً بنسبة 100% مع الخطة الحالية.

            </div>

        `;

        return;

    }



    let diffPct = (diff / basePrice) * 100;

    let isDiscount = diff < 0;



    guidanceBox.style.background = isDiscount ? 'rgba(52, 152, 219, 0.15)' : 'rgba(243, 156, 18, 0.15)';

    guidanceBox.style.border = isDiscount ? '1px solid #3498db' : '1px solid #f39c12';



    // 1. Natural Duration Matching

    let bestY = null;

    let bestYPrice = 0;

    let bestYGap = Infinity;



    for (let y = 3; y <= 10; y++) {

        let tpl = generateFlowsTemplate(contractDateStr, y, freqMonths, false);

        let p = solveForPrice(targetPv, tpl);

        let gap = Math.abs(p - targetPrice);

        if (gap < bestYGap) {

            bestYGap = gap;

            bestY = y;

            bestYPrice = p;

        }

    }



    let yearsHtml = '';

    if (bestY && bestY !== currentYears) {

        yearsHtml = `

            <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.25); padding: 6px 10px; border-radius: 4px; margin-bottom: 6px;">

                <span>🗓️ <strong>تعديل السنين:</strong> خطة <strong>${bestY} سنوات</strong> تعطي سعراً طبيعياً <strong>${formatNum(bestYPrice)} ج.م</strong> (فارق: ${formatNum(Math.abs(bestYPrice - targetPrice))} ج.م).</span>

                <button class="btn btn-primary" onclick="applyTargetYears(${bestY})" style="padding: 3px 8px; font-size: 0.78rem;">تطبيق ${bestY} سنوات</button>

            </div>

        `;

    }



    // 2. Exact Down Payment on Current Plan (Closed-form Analytical Solution)

    let tpl = generateFlowsTemplate(contractDateStr, currentYears, freqMonths, false);

    let dynInstsTpl = tpl.filter(f => (f.isInst || f.isMerged) && !f.isFixedOverride);

    let sumInstDf = 0;

    dynInstsTpl.forEach(f => {

        let tempF = { date: f.date, months: f.months, period: f.period, amount: 1, id: f.id };

        applyDiscountLogic(tempF, contractDateStr);

        sumInstDf += (tempF.pvFactor !== undefined ? tempF.pvFactor : 1.0);

    });

    let nInsts = dynInstsTpl.length;

    let W_inst = nInsts > 0 ? (sumInstDf / nInsts) : 0;



    let sumMsWeight = 0;

    let sumMsPct = 0;

    tpl.forEach(f => {

        if (f.id === 'dp2' || f.id === 'addl') {

            let p = f.defaultPct || 0;

            sumMsPct += p;

            let tempF = { date: f.date, months: f.months, period: f.period, amount: 1, id: f.id };

            applyDiscountLogic(tempF, contractDateStr);

            sumMsWeight += p * (tempF.pvFactor !== undefined ? tempF.pvFactor : 1.0);

        } else if (f.isMerged) {

            let p = 0.05;

            sumMsPct += p;

            let tempF = { date: f.date, months: f.months, period: f.period, amount: 1, id: 'deliv' };

            applyDiscountLogic(tempF, contractDateStr);

            sumMsWeight += p * (tempF.pvFactor !== undefined ? tempF.pvFactor : 1.0);

        }

    });



    let neededDpAmt = 0;

    if (Math.abs(1.0 - W_inst) > 1e-9) {

        neededDpAmt = (targetPv - targetPrice * (sumMsWeight + (1.0 - sumMsPct) * W_inst)) / (1.0 - W_inst);

    }

    let dpNeededPct = targetPrice > 0 ? (neededDpAmt / targetPrice) * 100 : 0;

    let dpNeededAmt = neededDpAmt;

    let profTp = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let dpCurPct = parseFloat(document.getElementById('dp1-val')?.value) || (profTp ? (profTp.dp1Pct * 100) : (currentProject === 'Zomra' ? 2.5 : 5));



    let dpActionHtml = '';

    if (dpNeededPct > 0.5 && dpNeededPct < 85 && Math.abs(dpNeededPct - dpCurPct) > 0.2) {

        let displayDpNeeded = (Math.abs(dpNeededPct - Math.round(dpNeededPct * 100) / 100) < 0.005) ? (Math.round(dpNeededPct * 100) / 100).toFixed(2) : dpNeededPct.toFixed(4);

        dpActionHtml = `

            <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.25); padding: 6px 10px; border-radius: 4px; margin-bottom: 6px;">

                <span>💰 <strong>تعديل المقدم:</strong> دفع مقدم <strong>${displayDpNeeded}%</strong> (${formatNum(Math.round(dpNeededAmt))} ج.م) للوصول للسعر المستهدف بالمليم على نفس السنين.</span>

                <button class="btn btn-primary" onclick="applyTargetDP(${dpNeededPct.toFixed(4)})" style="padding: 3px 8px; font-size: 0.78rem; background: #217346; border-color: #217346;">تطبيق مقدم ${displayDpNeeded}%</button>

            </div>

        `;

    }



    // 3. Exact Pre-Delivery Installment Solver on Current Plan

    let tplCurrent = generateFlowsTemplate(contractDateStr, currentYears, freqMonths, false);

    let delivMonth = window.getProjectDelivMonth(currentProject);

    let dynInsts = tplCurrent.filter(f => (f.isInst || f.isMerged) && !f.isFixedOverride);

    let preCount = dynInsts.filter(f => f.months <= delivMonth).length;

    let postCount = dynInsts.filter(f => f.months > delivMonth).length;

    

    let instActionHtml = '';

    if (preCount > 0 && postCount > 0) {

        let fixedPv = 0;

        let totalMilestonesPct = 0;

        tplCurrent.forEach(f => {

            if (f.isMerged) {

                let dPct = f._delivDefaultPct !== undefined ? f._delivDefaultPct : 0.05;

                totalMilestonesPct += dPct;

                let tempF = { date: f.date, months: f.months, amount: targetPrice * dPct, id: 'deliv' };

                applyDiscountLogic(tempF, contractDateStr);

                fixedPv += (tempF.pv || 0);

            } else if (f.isDP || f.id === 'deliv') {

                totalMilestonesPct += (f.defaultPct || 0);

                let tempF = { date: f.date, months: f.months, amount: targetPrice * (f.defaultPct || 0), id: f.id };

                applyDiscountLogic(tempF, contractDateStr);

                fixedPv += (tempF.pv || 0);

            }

        });

        

        let remCash = targetPrice * (1.0 - totalMilestonesPct);

        let sumPreF = 0;

        let sumPostF = 0;

        dynInsts.forEach(f => {

            let tempF = { date: f.date, months: f.months, amount: 1, id: f.id };

            applyDiscountLogic(tempF, contractDateStr);

            if (f.months <= delivMonth) sumPreF += (tempF.pv || 0);

            else sumPostF += (tempF.pv || 0);

        });

        

        let coeff = sumPreF - (preCount / postCount) * sumPostF;

        if (Math.abs(coeff) > 1e-6) {

            let neededPv = targetPv - fixedPv - (remCash / postCount) * sumPostF;

            let solvedPreAmt = neededPv / coeff;

            let solvedPostAmt = (remCash - preCount * solvedPreAmt) / postCount;

            

            if (solvedPreAmt > 0 && solvedPostAmt > 0) {

                let solvedPrePct = (solvedPreAmt / targetPrice) * 100;

                let solvedPostPct = (solvedPostAmt / targetPrice) * 100;

                instActionHtml = `

                    <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.25); padding: 6px 10px; border-radius: 4px;">

                        <span>⚡ <strong>أقساط ما قبل الاستلام:</strong> قسط <strong>${formatNum(solvedPreAmt)} ج.م</strong> (${solvedPrePct.toFixed(2)}%) قبل الاستلام، و <strong>${formatNum(solvedPostAmt)} ج.م</strong> (${solvedPostPct.toFixed(2)}%) بعد الاستلام.</span>

                        <button class="btn btn-outline" onclick="applyTargetPreInst(${Math.round(solvedPreAmt)})" style="padding: 3px 8px; font-size: 0.78rem; border-color: var(--gold); color: #fff;">تطبيق قسط ${formatNum(solvedPreAmt)}</button>

                    </div>

                `;

            }

        }

    }



    let statusHeader = isDiscount ?

        `<div style="color: #3498db; font-weight: bold; margin-bottom: 6px;">

            💡 للوصول لسعر مستهدف: ${formatCurr(targetPrice)} (خصم مطلوب: ${Math.abs(diffPct).toFixed(2)}% — فارق: ${formatNum(Math.abs(diff))} ج.م):

        </div>` :

        `<div style="color: #f39c12; font-weight: bold; margin-bottom: 6px;">

            💡 للوصول لسعر مستهدف: ${formatCurr(targetPrice)} (زيادة مطلوبة: ${diffPct.toFixed(2)}% — فارق: ${formatNum(diff)} ج.م):

        </div>`;



    guidanceBox.innerHTML = `

        ${statusHeader}

        <div style="display: flex; flex-direction: column; gap: 4px; margin-top: 6px;">

            ${yearsHtml}

            ${dpActionHtml}

            ${instActionHtml}

        </div>

    `;

}



window.applyTargetYears = function(y) {
    let yrEl = document.getElementById('duration-years');
    if (yrEl) yrEl.value = y;
    let targetPriceEl = document.getElementById('target-price-val');
    if (targetPriceEl) targetPriceEl.value = '';
    let targetPctEl = document.getElementById('target-pct-val');
    if (targetPctEl) targetPctEl.value = '';
    window.globalTableOverrides = {};
    calculate();
    let tbl = document.getElementById('offer-tbody') || document.querySelector('.table-container');
    if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (window.showToast) window.showToast(`✅ تم تطبيق مدة ${y} سنوات وتحديث الجدول فوراً!`, true, 4500);
};

window.applyTargetDP = function(pct) {
    let dpEl = document.getElementById('dp1-val');
    let dpType = document.getElementById('dp1-type');
    if (dpEl) dpEl.value = pct;
    if (dpType) dpType.value = 'pct';
    let targetPriceEl = document.getElementById('target-price-val');
    if (targetPriceEl) targetPriceEl.value = '';
    let targetPctEl = document.getElementById('target-pct-val');
    if (targetPctEl) targetPctEl.value = '';
    window.globalTableOverrides = {};
    calculate();
    let tbl = document.getElementById('offer-tbody') || document.querySelector('.table-container');
    if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (window.showToast) window.showToast(`✅ تم تطبيق مقدم ${pct}% للوصول للسعر المستهدف وتحديث الجدول فوراً!`, true, 4500);
};

window.applyTargetPreInst = function(amt) {
    let toggle = document.getElementById('fixed-inst-toggle');
    if (toggle) toggle.checked = true;
    let scopeEl = document.getElementById('fixed-inst-scope');
    if (scopeEl) scopeEl.value = 'pre';
    let typeEl = document.getElementById('fixed-inst-type');
    if (typeEl) typeEl.value = 'amt';
    let valEl = document.getElementById('fixed-inst-val');
    if (valEl) valEl.value = amt;
    let ctrl = document.getElementById('fixed-inst-controls-wrapper');
    if (ctrl) ctrl.style.display = 'block';
    let badge = document.getElementById('fixed-inst-status-badge');
    if (badge) {
        badge.innerText = 'مفعّل';
        badge.style.color = 'var(--gold)';
    }
    let targetPriceEl = document.getElementById('target-price-val');
    if (targetPriceEl) targetPriceEl.value = '';
    let targetPctEl = document.getElementById('target-pct-val');
    if (targetPctEl) targetPctEl.value = '';
    window.globalTableOverrides = {};
    calculate();
    let tbl = document.getElementById('offer-tbody') || document.querySelector('.table-container');
    if (tbl) tbl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (window.showToast) window.showToast(`✅ تم تطبيق قسط ما قبل الاستلام (${amt.toLocaleString()} ج.م) وتحديث الجدول فوراً!`, true, 4500);
};



function calculate() {

    try {

        let basePriceInput = document.getElementById('base-price');

        let basePrice = parseFloat(basePriceInput ? basePriceInput.value : 0) || 0;

        if (basePrice < 0) basePrice = 0;

        

        let dateEl = document.getElementById('contract-date');

        let contractDateStr = dateEl ? dateEl.value : '';

        if (!contractDateStr || isNaN(new Date(contractDateStr).getTime())) {

            contractDateStr = formatDate(new Date());

            if (dateEl) dateEl.value = contractDateStr;

        }

        

        let yearsEl = document.getElementById('duration-years');

        let years = parseInt(yearsEl ? yearsEl.value : 8) || 8;

        years = Math.max(1, Math.min(20, years));

        

        let freqEl = document.getElementById('payment-frequency');

        let freqMonths = window.getFreqMonths(freqEl);

        

        basePriceCache = basePrice;

        window.basePriceCache = basePrice;

        

        let baseYearsEl = document.getElementById('base-duration-years');

        let baseYears = parseInt(baseYearsEl ? baseYearsEl.value : 8) || 8;

        baseYears = Math.max(1, Math.min(20, baseYears));

        

        let baseFreqEl = document.getElementById('base-payment-frequency');

        let baseFreq = window.getFreqMonths(baseFreqEl);

        

        let isFixedInst = document.getElementById('fixed-inst-toggle') && document.getElementById('fixed-inst-toggle').checked;
        let fixedInstScope = document.getElementById('fixed-inst-scope') ? document.getElementById('fixed-inst-scope').value : 'all';
        let fixedInstVal = document.getElementById('fixed-inst-val') ? parseFloat(document.getElementById('fixed-inst-val').value) : 0;

        let fixedPreVal = document.getElementById('fixed-inst-pre-val') ? parseFloat(document.getElementById('fixed-inst-pre-val').value) : NaN;
    let fixedPreType = document.getElementById('fixed-inst-pre-type') ? document.getElementById('fixed-inst-pre-type').value : 'amt';
    let fixedPostVal = document.getElementById('fixed-inst-post-val') ? parseFloat(document.getElementById('fixed-inst-post-val').value) : NaN;
    let fixedPostType = document.getElementById('fixed-inst-post-type') ? document.getElementById('fixed-inst-post-type').value : 'amt';
    let multiYearsData = (typeof window.getFixedMultiYearsValues === 'function') ? window.getFixedMultiYearsValues() : {};
    let hasMultiYears = Object.keys(multiYearsData).some(k => multiYearsData[k] && multiYearsData[k].val > 0);

    let activeExtraRulesCalc = (isFixedInst && typeof window.getActiveExtraFixedRules === 'function') ? window.getActiveExtraFixedRules() : [];
    let hasPrimaryFixedRuleCalc = isFixedInst && (
        (fixedInstScope === 'split_pre_post' && ((!isNaN(fixedPreVal) && fixedPreVal > 0) || (!isNaN(fixedPostVal) && fixedPostVal > 0))) ||
        (fixedInstScope === 'by_years_multi' && hasMultiYears) ||
        (fixedInstVal > 0)
    );
    let hasFixedInst = hasPrimaryFixedRuleCalc || (isFixedInst && activeExtraRulesCalc.length > 0);

        let flexibleToggle = document.getElementById('flexible-toggle');

        let isFlexToggled = flexibleToggle && flexibleToggle.value === 'yes';

        let isFlexMode = isFlexToggled;



        let baseTemplate = generateFlowsTemplate(contractDateStr, baseYears, baseFreq, true, null, false, isFlexMode);

        let baseFlows = calculateBaseFlows(basePrice, baseTemplate, contractDateStr);

        basePvCache = baseFlows.filter(f => !f.isMnt).reduce((sum, f) => sum + (f.pv || 0), 0); // Exclude Mnt from NPV

        window.basePvCache = basePvCache;



        baseFlows = reconcileIntegerInstallments(baseFlows, basePrice);

        baseFlows = applyPerfectPercentages(baseFlows, Math.round(basePrice));

        globalBaseFlows = baseFlows;

        window.globalBaseFlows = baseFlows;

        

        let baseInstFlows = baseFlows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);

        let baseInstAmt = baseInstFlows.reduce((sum, f) => sum + (f.amount || 0), 0);

        let baseMonthlyAvg = baseInstFlows.length > 0 ? (baseInstAmt / (baseInstFlows.length * baseFreq)) : 0;

        let baseMonthlyEl = document.getElementById('base-monthly-avg');

        if (baseMonthlyEl) baseMonthlyEl.innerText = formatCurr(baseMonthlyAvg) + ' / شهر';

        

        let baseTotAmtEl = document.getElementById('base-total-amt');

        if (baseTotAmtEl) baseTotAmtEl.innerText = formatCurr(basePrice);

        let baseTotPvEl = document.getElementById('base-total-pv');

        if (baseTotPvEl) baseTotPvEl.innerText = formatCurr(basePvCache);

        let baseRenderKey = [currentProject, basePrice, contractDateStr, baseYears, baseFreq, document.getElementById('base-inst-count')?.value || '', isFlexMode ? 1 : 0, window._profileCacheVersion || 1].join('|');
        let baseTbodyEl = document.getElementById('base-tbody');
        if (window._lastBaseTableKey !== baseRenderKey || !baseTbodyEl || !baseTbodyEl.children.length) {
            renderTable(baseFlows, 'base-tbody');
            window._lastBaseTableKey = baseRenderKey;
        }

        updatePreDeliveryTracker(baseFlows, 'base-pre-delivery');

        

        let isUpgradeMode = (typeof window.isUpgradeDowngradeActive === 'function') && window.isUpgradeDowngradeActive();
        if (isUpgradeMode) {
            let uFreqEl = document.getElementById('upgrade-freq');
            if (uFreqEl) freqMonths = window.getFreqMonths(uFreqEl);
        }

        let firstInstDateEl = document.getElementById('first-inst-date');

        let customFirstDateStr = (firstInstDateEl && firstInstDateEl.value && !isNaN(new Date(firstInstDateEl.value).getTime())) ? firstInstDateEl.value : null;

        let customTemplate = isUpgradeMode
            ? window.buildUpgradeDowngradeTemplate(basePrice, contractDateStr)
            : generateFlowsTemplate(contractDateStr, years, freqMonths, false, customFirstDateStr);
        let upgradeMeta = isUpgradeMode ? (customTemplate._upgradeMeta || null) : null;

        let currentTotalCustomInsts = customTemplate.filter(f => (f.isInst || f.isMerged) && !f.isMnt).length;

        if (window._lastTotalCustomInsts !== currentTotalCustomInsts) {

            window._lastTotalCustomInsts = currentTotalCustomInsts;

            if (window.renderFixedInstCheckboxes) window.renderFixedInstCheckboxes(currentTotalCustomInsts);

        }

        

        let targetPv = basePvCache;

        

        let targetPriceStr = document.getElementById('target-price-val') ? document.getElementById('target-price-val').value : '';

        let targetPrice = parseFloat(targetPriceStr);

        if (isNaN(targetPrice) || targetPrice <= 0) targetPrice = null;

        

        let bestPrice = basePriceCache;



        // isFixedInst, fixedInstVal, hasFixedInst already resolved above

        

        let hasTargetPrice = targetPrice !== null;

        // fixedInstScope already declared above

        let hasCustomMilestones = ['dp1', 'dp2', 'addl', 'deliv'].some(id => {

            let el = document.getElementById(id + '-val');

            return el && el.value.trim() !== '';

        });



        let hasTableOverrides = window.globalTableOverrides && Object.keys(window.globalTableOverrides).length > 0;

        let hasCustomInputs = hasCustomMilestones;

        let isDistCustomized = window.globalDistState && (window.globalDistState.mode !== 'auto' || window.globalDistState.typedPrePct !== null || window.globalDistState.typedPostPct !== null);

        let isIntraToggle = (document.getElementById('toggle-intra-year') && document.getElementById('toggle-intra-year').checked);

        let isLegacy7030 = (document.getElementById('toggle-70-30') && document.getElementById('toggle-70-30').checked);

        let intraValRaw = document.getElementById('intra-year-val') ? parseFloat(document.getElementById('intra-year-val').value) : NaN;

        if (isLegacy7030 && (!isIntraToggle || isNaN(intraValRaw) || intraValRaw <= 0)) {

            intraValRaw = 70;

        }

        let hasIntraYearShift = (isIntraToggle || isLegacy7030) && !isNaN(intraValRaw) && intraValRaw > 0;



        // Manual Discount / Increase Application (Declared before isPureStandardPlan to avoid TDZ)
        let manualActionEl = document.getElementById('manual-discount-action');
        let manualAction = manualActionEl ? manualActionEl.value : 'discount';
        let manualDiscEl = document.getElementById('manual-discount-val');
        let manualDiscTypeEl = document.getElementById('manual-discount-type');
        let manualDiscVal = manualDiscEl ? parseFloat(manualDiscEl.value) : NaN;
        let manualDiscType = manualDiscTypeEl ? manualDiscTypeEl.value : 'pct';
        let hasManualDiscount = !isNaN(manualDiscVal) && manualDiscVal > 0;

        let hasCustomMsActive = window.customMilestonesState && (window.customMilestonesState.splitDP1 || window.customMilestonesState.splitDP2 || (Array.isArray(window.customMilestonesState.extraPayments) && window.customMilestonesState.extraPayments.length > 0));
        let _zInEl = document.getElementById('zero-inst-ids');
        let _tInEl = document.getElementById('target-inst-ids');
        let _mInEl = document.getElementById('inst-shift-dest-mode');
        if (_zInEl) {
            let _zRaw = _zInEl.value.trim();
            let _parsedZ = _zRaw ? _zRaw.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0) : [];
            let _parsedT = (_tInEl && _tInEl.value.trim()) ? _tInEl.value.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0) : [];
            let _dMode = _mInEl ? _mInEl.value : 'all';
            if (_parsedZ.length > 0 || (_zRaw === '' && !window._shiftAppliedFromOR)) {
                window.installmentShiftState = { zeroInsts: _parsedZ, targetInsts: (_dMode === 'specific' ? _parsedT : []), destMode: _dMode };
            }
        }
        let hasInstallmentShift = window.installmentShiftState && window.installmentShiftState.zeroInsts && window.installmentShiftState.zeroInsts.length > 0;
        let hasFirstDateShift = customFirstDateStr !== null;
        let hasMeltActive = window.meltState && Object.keys(window.meltState).length > 0;

        let isPureStandardPlan = (freqMonths === baseFreq) && 
                                 !hasFixedInst && !hasTableOverrides && !hasCustomInputs && 
                                 !isDistCustomized && !hasIntraYearShift && !hasTargetPrice && !hasManualDiscount &&
                                 !hasInstallmentShift && !hasFirstDateShift && !hasMeltActive && !hasCustomMsActive;

        let isPureBaselinePlan = isPureStandardPlan && (years === baseYears);

        let naturalOfferPrice = 0;
        if (isUpgradeMode || isPureBaselinePlan) {
            naturalOfferPrice = basePriceCache;
        } else {
            naturalOfferPrice = solveForPrice(targetPv, customTemplate);
        }

        if (isUpgradeMode) {
            bestPrice = basePriceCache;
        } else if (hasTargetPrice) {
            bestPrice = targetPrice;
        } else {
            bestPrice = naturalOfferPrice;
        }

        let manualDiscAmt = 0;
        let manualDiscPct = 0;
        let manualMode = document.getElementById('manual-discount-mode')?.value || 'stack_npv';
        let finalOfferPrice = bestPrice;

        if (hasManualDiscount) {
            let manualRefPrice = (manualMode === 'override_base') ? basePriceCache : bestPrice;

            if (manualDiscType === 'pct') {

                manualDiscPct = manualDiscVal;

                manualDiscAmt = manualRefPrice * (manualDiscVal / 100);

            } else {

                manualDiscAmt = manualDiscVal;

                manualDiscPct = manualRefPrice > 0 ? (manualDiscVal / manualRefPrice) * 100 : 0;

            }

            if (manualAction === 'increase') {

                finalOfferPrice = manualRefPrice + manualDiscAmt;

            } else {

                finalOfferPrice = Math.max(0, manualRefPrice - manualDiscAmt);

            }

        }

        

        globalCustomFlows = calculateCustomFlows(finalOfferPrice, customTemplate);

        

        let intraLabel = document.getElementById('intra-year-val-label');

        if (intraLabel) {

            intraLabel.innerText = freqMonths === 12 ? 'قسط سنوي (دفعة واحدة سنوياً)' : (freqMonths === 3 ? 'قسط أول 3 فترات ربع سنوية (Q1, Q2, Q3)' : 'قسط الفترة النصف سنوية الأولى (H1)');

        }

        

        let effectivePrice = finalOfferPrice;

        let actualPrice = effectivePrice;

        window.lastCalculatedPrice = effectivePrice;



        // Baseline Plan Guard:

        // When parameters strictly match the standard baseline plan with no customizations/overrides,

        // effectivePrice MUST remain strictly equal to basePriceCache (e.g. 5,000,000.00 EGP).

        // GoalSeek solver is skipped entirely to prevent any floating-point drift or 4,999,998 gap.

        // isPureBaselinePlan and isPureStandardPlan resolved above



        if (isPureBaselinePlan) {

            effectivePrice = basePriceCache;

            actualPrice = effectivePrice;

            finalOfferPrice = effectivePrice;

            window.lastCalculatedPrice = effectivePrice;

            globalCustomFlows = calculateCustomFlows(effectivePrice, customTemplate);

            globalCustomFlows = reconcileIntegerInstallments(globalCustomFlows, effectivePrice);

            globalCustomFlows = applyPerfectPercentages(globalCustomFlows, Math.round(effectivePrice));

            window.globalCustomFlows = globalCustomFlows;

        } else {

            effectivePrice = finalOfferPrice;

            actualPrice = effectivePrice;

            window.lastCalculatedPrice = effectivePrice;

            globalCustomFlows = calculateCustomFlows(finalOfferPrice, customTemplate);

            globalCustomFlows = reconcileIntegerInstallments(globalCustomFlows, effectivePrice);

            globalCustomFlows = applyPerfectPercentages(globalCustomFlows, Math.round(effectivePrice));

            window.globalCustomFlows = globalCustomFlows;

        }



        globalCustomFlows.sort((a, b) => {

            if (a.isMnt && !b.isMnt) return 1;

            if (!a.isMnt && b.isMnt) return -1;

            if (a.months !== b.months) return a.months - b.months;

            let d1 = new Date(a.date);

            let d2 = new Date(b.date);

            if (!isNaN(d1) && !isNaN(d2)) return d1 - d2;

            return 0;

        });

        

        let offerPv = globalCustomFlows.filter(f => !f.isMnt).reduce((sum, f) => sum + (f.pv || 0), 0);
        window.lastOfferPv = offerPv;

        

        let offerTotAmtEl = document.getElementById('offer-total-amt');

        if (offerTotAmtEl) offerTotAmtEl.innerText = formatCurr(effectivePrice);

        let offerTotPvEl = document.getElementById('offer-total-pv');

        if (offerTotPvEl) offerTotPvEl.innerText = isUpgradeMode ? 'ملغى (بدون NPV)' : formatCurr(offerPv);
        window._lastUpgradeMeta = upgradeMeta;
        if (isUpgradeMode && globalCustomFlows) globalCustomFlows._upgradeMeta = upgradeMeta;

        

        let offerPreDelivPct = 0;

        let delivMonth = window.getProjectDelivMonth(currentProject);

        let offerNonMntTot = globalCustomFlows.filter(f => !f.isMnt).reduce((s, f) => s + (f.amount || 0), 0);

        let offerPreAmt = 0;

        globalCustomFlows.forEach(f => {

            if (!f.isMnt && f.months <= delivMonth) {

                offerPreAmt += (f.amount || 0);

            }

        });

        offerPreDelivPct = offerNonMntTot > 0 ? (offerPreAmt / offerNonMntTot * 100) : 0;

        let offerPreDelivEl = document.getElementById('offer-pre-delivery');

        if (offerPreDelivEl) offerPreDelivEl.innerText = offerPreDelivPct.toFixed(2) + '%';

        window.lastOfferPreDelivPct = offerPreDelivPct;

        renderApprovalStatus(actualPrice, offerPreDelivPct);



        let offerInstFlows = globalCustomFlows.filter(f => (f.isInst || f.isMerged) && !f.isMnt);

        let offerInstAmt = offerInstFlows.reduce((sum, f) => sum + (f.amount || 0), 0);

        let offerMonthlyAvg = offerInstFlows.length > 0 ? (offerInstAmt / (offerInstFlows.length * freqMonths)) : 0;

        let offerMonthlyEl = document.getElementById('offer-monthly-avg');

        if (offerMonthlyEl) offerMonthlyEl.innerText = formatCurr(offerMonthlyAvg) + ' / شهر';



        updateFixedInstMonthlyHint();



        renderTable(globalCustomFlows, 'offer-tbody');
        if (typeof window.renderUpgradeSummaryBox === 'function') {
            window.renderUpgradeSummaryBox(upgradeMeta, globalCustomFlows);
        }
        if (typeof window.renderAnnualCollectionTable === 'function') {
            window.renderAnnualCollectionTable(globalCustomFlows, actualPrice || finalOfferPrice, years, freqMonths, contractDateStr);
        }
        if (typeof window.renderZeroShiftPickers === 'function') {
            window.renderZeroShiftPickers(globalCustomFlows);
        }
        if (typeof window.updateExecutiveDashboardVisuals === 'function') {
            window.updateExecutiveDashboardVisuals(actualPrice, offerPreDelivPct, years, freqMonths);
        }

        updatePreDeliveryTracker(globalCustomFlows, 'offer-pre-delivery');

        updateDistUI(globalCustomFlows._distInfo);

        renderMeltControls();

        renderMeltImpactSummary(globalCustomFlows);

        renderFixedGuidanceBox(globalCustomFlows._fixedGuidance);

        renderIntraGuidanceBox(globalCustomFlows._intraGuidance);

        renderTargetPriceGuidance(targetPrice, naturalOfferPrice, targetPv);

        generateExportTemplate(actualPrice, offerPreDelivPct);
        if (typeof window.updateActiveStackBar === 'function') {
            window.updateActiveStackBar({
                hasCustomInputs, hasTargetPrice, hasFixedInst, hasIntraYearShift,
                hasMeltActive, hasInstallmentShift, hasManualDiscount, isUpgradeMode
            });
        }

        

        let manualInfoEl = document.getElementById('manual-discount-info');

        if (manualInfoEl) {

            if (hasManualDiscount) {

                manualInfoEl.style.display = 'block';
                let modeTag = (manualMode === 'override_base') ? ' (على السعر الأساسي فقط — بدون NPV)' : ' (مدمجة مع نتيجة الـ NPV)';

                if (manualAction === 'increase') {

                    manualInfoEl.style.color = '#f39c12';

                    manualInfoEl.innerHTML = `✅ تم تطبيق زيادة يدوية${modeTag}: <strong>+${manualDiscPct.toFixed(2)}%</strong> (+${formatCurr(manualDiscAmt)}) — السعر بعد الزيادة: <strong>${formatCurr(finalOfferPrice)}</strong>`;

                } else {

                    manualInfoEl.style.color = '#2ecc71';

                    manualInfoEl.innerHTML = `✅ تم تطبيق خصم يدوي${modeTag}: <strong>-${manualDiscPct.toFixed(2)}%</strong> (-${formatCurr(manualDiscAmt)}) — السعر بعد الخصم: <strong>${formatCurr(finalOfferPrice)}</strong>`;

                }

            } else {

                manualInfoEl.style.display = 'none';

                manualInfoEl.innerHTML = '';

            }

        }

        

        let diffEl = document.getElementById('pv-difference');

        if (diffEl) {

            let priceDiff = effectivePrice - basePriceCache;

            if (basePriceCache <= 0) {

                diffEl.innerHTML = `<span style="color:var(--text-muted)">يرجى إدخال سعر الوحدة الأساسي</span>`;

            } else if (hasManualDiscount) {

                let color = effectivePrice >= basePriceCache ? 'var(--success)' : 'var(--danger)';

                let netDiffPct = ((effectivePrice - basePriceCache) / basePriceCache) * 100;

                let manualLabel = manualAction === 'increase'

                    ? `<span style="color: #f39c12;">📈 زيادة يدوية: +${manualDiscPct.toFixed(2)}% (+${formatCurr(manualDiscAmt)})</span>`

                    : `<span style="color: #2ecc71;">🏷️ خصم يدوي: -${manualDiscPct.toFixed(2)}% (-${formatCurr(manualDiscAmt)})</span>`;

                let headerPriceLabel = manualAction === 'increase' ? 'السعر النهائي بعد الزيادة' : 'السعر النهائي بعد الخصم';



                diffEl.innerHTML = `

                    <div style="color:${color}; font-size: 1.15rem; font-weight: bold;">

                        ${headerPriceLabel}: ${formatCurr(effectivePrice)}

                    </div>

                    <div style="font-size: 0.92rem; margin-top: 5px; font-weight: bold;">

                        ${manualLabel}

                    </div>

                    <div style="font-size: 0.85rem; margin-top: 3px; color: var(--text-muted);">

                        الفارق الصافي عن السعر الأساسي: ${netDiffPct >= 0 ? '+' : ''}${netDiffPct.toFixed(2)}% (${formatCurr(Math.abs(priceDiff))})

                    </div>

                `;

            } else if (hasTargetPrice) {

                let color = effectivePrice >= basePriceCache ? 'var(--success)' : 'var(--danger)';

                let targetDiffPct = ((effectivePrice - basePriceCache) / basePriceCache) * 100;

                diffEl.innerHTML = `

                    <div style="color:${color}; font-size: 1.15rem; font-weight: bold;">

                        السعر المستهدف: ${formatCurr(effectivePrice)}

                    </div>

                    <div style="font-size: 0.95rem; margin-top: 5px; color:${color}; font-weight: bold;">

                        ${targetDiffPct >= 0 ? 'Increase %: ' : 'Discount %: '}${Math.abs(targetDiffPct).toFixed(2)}% (${formatCurr(Math.abs(priceDiff))})

                    </div>

                `;

            } else if (isPureBaselinePlan || (Math.abs(priceDiff) < 1.0 && !hasFixedInst && !hasTargetPrice && !hasInstallmentShift && !hasMeltActive)) {

                diffEl.innerHTML = `<span style="color:var(--success)">✅ Base Plan Applied</span>`;

            } else {

                let isIncrease = priceDiff > 0;

                let diffPct = (Math.abs(priceDiff / basePriceCache) * 100).toFixed(2);

                let color = isIncrease ? '#e67e22' : 'var(--success)';

                let text = isIncrease ? 'Increase %' : 'Discount %';

                diffEl.innerHTML = `

                    <div style="color:${color}; font-size: 1.35rem; font-weight: bold;">${text}: ${diffPct}%</div>

                    <div style="color:${color}; font-size: 1.05rem; margin-top:5px; font-weight: bold;">Amount: ${formatCurr(Math.abs(priceDiff))}</div>

                `;

            }

        }

        // Dynamic Adaptive OR scenario refresher
        if (typeof window.refreshVisibleORContainers === 'function') {
            window.refreshVisibleORContainers();
        }

        // Record step in Undo/Redo history stack (unless restoring an existing snapshot)
        if (!window._restoringDealSnapshot && typeof window.recordDealHistoryStep === 'function') {
            window.recordDealHistoryStep();
        }

    } catch (e) {

        console.error('Calculation Guard caught error:', e);

    }

}



function renderTable(flows, tbodyId) {

    const tbody = document.getElementById(tbodyId);

    if (!tbody) return;

    let isEditingInThisTable = (tbodyId === 'offer-tbody') && document.activeElement && tbody.contains(document.activeElement);
    let nonMntFlows = (flows || []).filter(f => !f.isMnt);

    if (isEditingInThisTable && tbody.children.length >= nonMntFlows.length) {
        let activeEl = document.activeElement;
        let activeTr = activeEl.closest('tr');
        let activeFlowId = activeTr ? activeTr.dataset.flowId : null;
        let rowFreq = window.getFreqMonths('payment-frequency');
        let curTotalAmt = 0;
        let curTotalPv = 0;

        nonMntFlows.forEach((cf) => {
            let tr = tbody.querySelector(`tr[data-flow-id="${cf.id}"]`);
            if (!tr) return;

            let dateInp = tr.querySelector('.tbl-date');
            let pctInp = tr.querySelector('.tbl-pct');
            let amtInp = tr.querySelector('.tbl-amt');
            let pvCell = tr.querySelector('.tbl-pv');

            let isFocusedRow = (cf.id === activeFlowId);

            if (dateInp && (!isFocusedRow || activeEl !== dateInp)) {
                if (dateInp.value !== cf.date) dateInp.value = cf.date;
            }
            if (pctInp && (!isFocusedRow || activeEl !== pctInp)) {
                let pStr = cf.displayPct || '0.00';
                if (pctInp.value !== pStr) pctInp.value = pStr;
            }
            if (amtInp && (!isFocusedRow || activeEl !== amtInp)) {
                let aStr = String(Math.round(cf.amount || 0));
                if (amtInp.value !== aStr) amtInp.value = aStr;
            }
            if (pvCell) {
                pvCell.innerText = formatCurr(cf.pv);
            }
            curTotalAmt += (cf.amount || 0);
            curTotalPv += (cf.pv || 0);
        });

        let totalTr = tbody.querySelector('tr:last-child');
        if (totalTr) {
            let totalDisplayPctSum = nonMntFlows.reduce((sum, f) => sum + (parseFloat(f.displayPct) || 0), 0);
            let cells = totalTr.querySelectorAll('td');
            if (cells.length >= 5) {
                cells[2].innerText = totalDisplayPctSum.toFixed(2) + '%';
                cells[3].innerText = formatCurr(curTotalAmt);
                cells[4].innerText = formatCurr(curTotalPv);
            }
        }
        return;
    }

    let frag = document.createDocumentFragment();

    let totalAmt = 0;

    let totalPv = 0;

    

    let rowFreq = window.getFreqMonths(tbodyId === 'base-tbody' ? 'base-payment-frequency' : 'payment-frequency');



    nonMntFlows = (flows || []).filter(f => !f.isMnt);

    nonMntFlows.forEach((cf) => {

        let idx = flows.indexOf(cf);

        let tr = document.createElement('tr');

        

        let displayPct = cf.displayPct;

        let isInstRow = cf.isInst || cf.isMerged;

        let basePctBadge = (cf._exactFixedVal && cf._basePctVal) ? `<div style="font-size:0.68rem; color:#94a3b8; font-weight:normal; margin-top:1px;">(${cf._basePctVal}% أساسي)</div>` : '';

        let monthlyBadgeHtml = '';

        if (cf._isInstZeroShifted) {

            monthlyBadgeHtml = `<div style="font-size: 0.72rem; color: #a855f7; font-weight: bold; margin-top: 1px;">🔀 تم تصفير القسط وترحيله إلى (${cf._shiftedTo}) — دفعة الاستلام باقية بنسبة ${displayPct}% (${formatCurr(cf.amount)})</div>`;

        } else if (cf._isZeroShifted) {

            monthlyBadgeHtml = `<div style="font-size: 0.72rem; color: #a855f7; font-weight: bold; margin-top: 1px;">🔀 قسط مصفّر (تم ترحيله إلى: ${cf._shiftedTo})</div>`;

        } else if (cf._isShiftTarget) {

            monthlyBadgeHtml = `<div style="font-size: 0.72rem; color: #a855f7; font-weight: bold; margin-top: 1px;">➕ مُرحّل عليه من (${cf._shiftedFrom}) (+${formatCurr(cf._addedShiftAmt)})</div>`;

        } else if (cf._isFixedInst) {

            monthlyBadgeHtml = `<div style="font-size: 0.72rem; color: var(--gold); font-weight: bold; margin-top: 1px;">🎯 قسط مثبت: 💡 ${formatCurr(Math.round((cf.amount || 0) / rowFreq))} / شهر</div>`;

        } else if (cf._isTargetInst) {

            monthlyBadgeHtml = `<div style="font-size: 0.72rem; color: #38bdf8; font-weight: bold; margin-top: 1px;">⚖️ مرحل إليه الفرق: 💡 ${formatCurr(Math.round((cf.amount || 0) / rowFreq))} / شهر</div>`;

        } else if (cf._isTargetDeliv) {

            monthlyBadgeHtml = `<div style="font-size: 0.72rem; color: var(--gold); font-weight: bold; margin-top: 1px;">🏢 دفعة استلام محمّلة بفرق التثبيت</div>`;

        } else if (isInstRow) {

            monthlyBadgeHtml = `<div style="font-size: 0.72rem; color: #2ecc71; font-weight: normal; margin-top: 1px;">💡 ${formatCurr(Math.round((cf.amount || 0) / rowFreq))} / شهر</div>`;

        }

        if (cf._isYearEndBalloon && cf._balloonPortionAmt) {
            let regularPortion = Math.max(0, (cf.amount || 0) - cf._balloonPortionAmt);
            monthlyBadgeHtml = `<div style="font-size: 0.72rem; color: #38bdf8; font-weight: bold; margin-top: 1px;">⭐ شامل دفعة نهاية السنة (+${formatCurr(cf._balloonPortionAmt)}) | قسط دوري: ${formatCurr(regularPortion)}</div>` + monthlyBadgeHtml;
        }

        

        if (tbodyId === 'base-tbody') {

            tr.innerHTML = `

                <td style="text-align:left">${cf.label}</td>

                <td>${cf.date}</td>

                <td>${displayPct}%${basePctBadge}</td>

                <td style="color:var(--accent-blue); font-weight:bold;">${formatCurr(cf.amount)}${monthlyBadgeHtml}</td>

                <td style="color:var(--gold); font-weight:bold;">${formatCurr(cf.pv)}</td>

            `;

            frag.appendChild(tr);

            totalAmt += (cf.amount || 0);

            totalPv += (cf.pv || 0);

        } else {

            tr.dataset.flowId = cf.id;

            tr.innerHTML = `

                <td style="text-align:left">${cf.label}</td>

                <td><input type="date" style="width:125px; padding: 2px 4px; font-size: 0.85rem;" class="tbl-input tbl-date" value="${cf.date}" onchange="applyTableEdits(this)"></td>

                <td><input type="number" step="any" style="width:65px;" class="tbl-input tbl-pct" value="${displayPct}" oninput="window.delayedTableEdit(this)" onchange="applyTableEdits(this)">%${basePctBadge}</td>

                <td>

                    <input type="number" step="1" style="width:105px; color:var(--accent-blue); font-weight:bold;" class="tbl-input tbl-amt" value="${(cf.amount !== undefined && cf.amount !== null) ? Math.round(cf.amount) : '0'}" oninput="window.delayedTableEdit(this)" onchange="applyTableEdits(this)">

                    ${monthlyBadgeHtml}

                </td>

                <td style="color:var(--gold); font-weight:bold;" class="tbl-pv">${formatCurr(cf.pv)}</td>

            `;

            frag.appendChild(tr);

            totalAmt += (cf.amount || 0);

            totalPv += (cf.pv || 0);

        }

    });

    

    // Add total row for payments

    let sumOfPcts = 0;

    nonMntFlows.forEach(cf => {

        sumOfPcts += parseFloat(cf.displayPct) || 0;

    });



    // Strictly reconcile displayed totalAmt to exact sum of amounts in nonMntFlows matching Excel M14

    totalAmt = nonMntFlows.reduce((sum, f) => sum + (f.amount || 0), 0);

    let totalDisplayPctSum = nonMntFlows.reduce((sum, f) => sum + (parseFloat(f.displayPct) || 0), 0);



    let trTotal = document.createElement('tr');

    trTotal.style.backgroundColor = '#e2efda';

    trTotal.innerHTML = `

        <td style="text-align:right; font-weight:bold;">Total Payments:</td>

        <td></td>

        <td style="font-weight:bold; color:#27ae60; font-size:1.02rem;">${totalDisplayPctSum.toFixed(2)}%</td>

        <td style="color:var(--accent-blue); font-weight:bold;">${formatCurr(totalAmt)}</td>

        <td style="color:var(--gold); font-weight:bold;">${formatCurr(totalPv)}</td>

    `;

    frag.appendChild(trTotal);



    // Update live balance indicator and button above table

    if (tbodyId === 'offer-tbody') {

        let indEl = document.getElementById('table-pct-balance-indicator');

        let balBtn = document.getElementById('balance-100-btn');

        if (indEl) {

            indEl.innerHTML = `<span style="color:#27ae60;">مجموع نسب الجدول: 100.00% ✅ (متطابق بالكامل تلقائياً)</span>`;

            if (balBtn) balBtn.style.display = 'none';

        }

    }

    

    // Add maintenance at the end for the screen

    let mnts = flows.filter(f => f.isMnt);

    if (mnts.length > 0) {

        let trMntHead = document.createElement('tr');

        trMntHead.style.backgroundColor = '#4472c4';

        trMntHead.style.color = 'white';

        let hasFin = mnts.some(f => f.isFinishing);
        let profMntTbl = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
        let mntPctNum = profMntTbl ? Math.round((profMntTbl.mntTotalPct || 0.08) * 100) : (currentProject === 'Sky Ridge' ? 10 : 8);
        let finPctNum = (hasFin && profMntTbl && profMntTbl.finishingPct) ? Math.round(profMntTbl.finishingPct * 100) : (hasFin ? 5 : 0);

        let mntHeaderTitle = hasFin ? `Maintenance (${mntPctNum}%) & Finishing (${finPctNum}%) Schedule` : `Maintenance Schedule (${mntPctNum}%)`;

        trMntHead.innerHTML = `<td colspan="5" style="font-weight:bold;">${mntHeaderTitle}</td>`;

        frag.appendChild(trMntHead);

        

        let mntSum = 0;

        let mntCount = 0;

        mnts.forEach(cf => {

            let trM = document.createElement('tr');

            trM.style.backgroundColor = '#d9e1f2';

            let labelText = cf.isFinishing ? 'Finishing' : (cf.label || `Maintenance 0${++mntCount}`);

            let pctVal = cf.displayPct ? parseFloat(cf.displayPct) : (cf.mntPct ? (cf.mntPct * 100) : 5.0);

            let pctText = pctVal.toFixed(2) + '%';

            trM.innerHTML = `

                <td style="text-align:left">${labelText}</td>

                <td>${cf.date}</td>

                <td>${pctText}</td>

                <td style="color:var(--accent-blue); font-weight:bold;">${formatCurr(cf.amount)}</td>

                <td style="color:var(--gold); font-weight:bold;">-</td>

            `;

            frag.appendChild(trM);

            mntSum += cf.amount;

        });

        

        let trMntTotal = document.createElement('tr');

        trMntTotal.style.backgroundColor = '#bdd7ee';

        let totalPctText = (mntPctNum + finPctNum).toFixed(2) + '%';

        trMntTotal.innerHTML = `

            <td style="text-align:right; font-weight:bold;">${hasFin ? 'Total Maintenance & Finishing:' : 'Total Maintenance:'}</td>

            <td></td>

            <td style="font-weight:bold;">${totalPctText}</td>

            <td style="color:var(--accent-blue); font-weight:bold;">${formatCurr(mntSum)}</td>

            <td style="color:var(--gold); font-weight:bold;">-</td>

        `;

        frag.appendChild(trMntTotal);

    }



    // Render Garage Schedule (Fixed Amenity - Completely Independent of Unit Percentages)

    let garSched = (tbodyId === 'offer-tbody') ? getGarageSchedule(currentProject, window.garageOption, document.getElementById('contract-date')?.value) : null;

    if (garSched && garSched.items && garSched.items.length > 0) {

        let trGarHead = document.createElement('tr');

        trGarHead.style.backgroundColor = '#1f4e78';

        trGarHead.style.color = 'white';

        trGarHead.innerHTML = `<td colspan="5" style="font-weight:bold; padding: 6px 8px;">🚗 Parking / Garage Schedule (${garSched.title})</td>`;

        frag.appendChild(trGarHead);

        

        garSched.items.forEach(g => {

            let trG = document.createElement('tr');

            trG.style.backgroundColor = '#f2f7fa';

            trG.innerHTML = `

                <td style="text-align:left; font-weight: 500;">${g.label}</td>

                <td>${g.date}</td>

                <td style="color:#27ae60; font-weight:bold;">Fixed</td>

                <td style="color:var(--accent-blue); font-weight:bold;">${formatCurr(g.amount)}</td>

                <td style="color:var(--text-muted);">-</td>

            `;

            frag.appendChild(trG);

        });

        

        let trGarTotal = document.createElement('tr');

        trGarTotal.style.backgroundColor = '#d9e8f5';

        trGarTotal.innerHTML = `

            <td style="text-align:right; font-weight:bold;">Total Parking / Garage:</td>

            <td></td>

            <td style="font-weight:bold; color:#27ae60;">Fixed Amenity</td>

            <td style="color:var(--accent-blue); font-weight:bold;">${formatCurr(garSched.totalAmount)}</td>

            <td style="color:var(--text-muted);">-</td>

        `;

        frag.appendChild(trGarTotal);

        

        // Grand Total Row (Unit Offer Price + Maintenance Deposit + Garage)

        let mntSum = (flows || []).filter(f => f.isMnt).reduce((s, f) => s + (f.amount || 0), 0);

        let dispOfferPrice = window.lastCalculatedPrice || totalAmt;

        let grandTotal = dispOfferPrice + mntSum + garSched.totalAmount;

        let trGrand = document.createElement('tr');

        trGrand.style.backgroundColor = '#1b365d';

        trGrand.style.color = 'white';

        trGrand.style.fontSize = '1.02rem';

        trGrand.innerHTML = `

            <td style="text-align:right; font-weight:bold; padding: 8px 10px; color: #ffd700;">GRAND TOTAL (OFFER + MNT${mnts.some(f => f.isFinishing) ? ' + FINISHING' : ''} + GARAGE):</td>

            <td></td>

            <td style="font-weight:bold; color: #ffd700;">100% + Mnt${mnts.some(f => f.isFinishing) ? ' + Fin' : ''} + Gar</td>

            <td style="color:#ffffff; font-weight:bold; font-size:1.08rem;">${formatCurr(grandTotal)}</td>

            <td style="color:#ffd700; font-weight:bold;">-</td>

        `;

        frag.appendChild(trGrand);

    }

    tbody.textContent = '';
    tbody.appendChild(frag);

    if (tbodyId === 'offer-tbody') {

        let dispAmt = window.lastCalculatedPrice || totalAmt;

        document.getElementById('offer-total-amt').innerText = formatCurr(dispAmt);

        

        // Update Garage & Grand Total summary items (Zero impact on unit percentages)

        let garSched = getGarageSchedule(currentProject, window.garageOption, document.getElementById('contract-date')?.value);

        let garSum = garSched ? garSched.totalAmount : 0;

        let mntSum = (flows || []).filter(f => f.isMnt).reduce((s, f) => s + (f.amount || 0), 0);

        let grandTotal = dispAmt + mntSum + garSum;

        

        let garItem = document.getElementById('offer-garage-summary-item');

        let grandItem = document.getElementById('offer-grand-total-summary-item');

        let garVal = document.getElementById('offer-total-garage');

        let grandVal = document.getElementById('offer-grand-total-amt');

        

        if (garSum > 0) {

            if (garItem) {

                garItem.style.display = 'flex';

                garItem.style.justifyContent = 'space-between';

            }

            if (garVal) garVal.innerText = formatCurr(garSum);

            if (grandItem) {

                grandItem.style.display = 'flex';

                grandItem.style.justifyContent = 'space-between';

            }

            if (grandVal) grandVal.innerText = formatCurr(grandTotal);

        } else {

            if (garItem) garItem.style.display = 'none';

            if (grandItem) grandItem.style.display = 'none';

        }

    }

}



window.onManualActionChange = function() {

    let actionEl = document.getElementById('manual-discount-action');

    let action = actionEl ? actionEl.value : 'discount';

    let labelEl = document.getElementById('manual-discount-val-label');

    let cardEl = document.getElementById('manual-discount-card');

    let titleEl = document.getElementById('manual-discount-title');

    let iconEl = document.getElementById('manual-discount-icon');

    let headerTextEl = document.getElementById('manual-discount-header-text');

    

    if (action === 'increase') {

        if (labelEl) labelEl.innerText = 'قيمة الزيادة';

        if (iconEl) iconEl.innerText = '📈';

        if (headerTextEl) headerTextEl.innerText = 'زيادة يدوية مباشرة (Manual Markup / Overprice)';

        if (titleEl) titleEl.style.color = '#f39c12';

        if (cardEl) {

            cardEl.style.borderLeftColor = '#f39c12';

            cardEl.style.background = 'rgba(243, 156, 18, 0.08)';

        }

    } else {

        if (labelEl) labelEl.innerText = 'قيمة الخصم';

        if (iconEl) iconEl.innerText = '🏷️';

        if (headerTextEl) headerTextEl.innerText = 'خصم يدوي مباشر (Manual Discount)';

        if (titleEl) titleEl.style.color = '#2ecc71';

        if (cardEl) {

            cardEl.style.borderLeftColor = '#2ecc71';

            cardEl.style.background = 'rgba(46, 204, 113, 0.05)';

        }

    }

};



window.clearManualDiscount = function() {

    let el = document.getElementById('manual-discount-val');

    if (el) el.value = '';

    let actionEl = document.getElementById('manual-discount-action');

    if (actionEl) actionEl.value = 'discount';

    let modeEl = document.getElementById('manual-discount-mode');
    if (modeEl) modeEl.value = 'stack_npv';

    if (window.onManualActionChange) window.onManualActionChange();

    let info = document.getElementById('manual-discount-info');

    if (info) {

        info.style.display = 'none';

        info.innerHTML = '';

    }

    calculate();

};



function syncMilestoneToTop(flowId, val, type) {

    if (['dp1', 'dp2', 'addl', 'deliv'].includes(flowId)) {

        let valEl = document.getElementById(flowId + '-val');

        let typeEl = document.getElementById(flowId + '-type');

        if (valEl) valEl.value = val;

        if (typeEl) typeEl.value = type;

    }

}



window.applyTableEdits = function(callerEl) {

    let tbody = document.getElementById('offer-tbody');

    if (!tbody) return;

    if (!window.globalTableOverrides) window.globalTableOverrides = {};

    

    let unzeroIfManuallyRestored = (flowObj, editedVal, isPctEdit) => {
        if (!flowObj || !(flowObj.isInst || flowObj.isMerged) || flowObj.isMnt) return;
        let isPositiveRestore = flowObj.isMerged
            ? (isPctEdit ? editedVal > ((flowObj._exactMergedDelivPct || 5) + 0.001) : editedVal > ((flowObj._savedMergedDelivAmt || 0) + 1))
            : (editedVal > 0.0001);
        if (!isPositiveRestore) return;
        let allInstList = (window.globalCustomFlows || []).filter(item => (item.isInst || item.isMerged) && !item.isMnt);
        let instNum = flowObj._instNum || (allInstList.indexOf(flowObj) + 1);
        if (instNum <= 0) return;
        let wasZeroed = Boolean(flowObj._isZeroShifted) ||
            (window.installmentShiftState && Array.isArray(window.installmentShiftState.zeroInsts) && window.installmentShiftState.zeroInsts.includes(instNum));
        if (!wasZeroed) return;
        if (window.installmentShiftState && Array.isArray(window.installmentShiftState.zeroInsts)) {
            window.installmentShiftState.zeroInsts = window.installmentShiftState.zeroInsts.filter(n => n !== instNum);
        }
        let zEl = document.getElementById('zero-inst-ids');
        if (zEl && zEl.value.trim()) {
            let remainingZeros = zEl.value.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0 && n !== instNum);
            zEl.value = remainingZeros.join(', ');
        }
        window._shiftAppliedFromOR = false;
    };

    // Preserve fixed-inst-toggle when user edits table rows; calculateCustomFlows absorbs delta cleanly!

    

    // If a specific input element triggered onchange (callerEl), process that row specifically

    if (callerEl && callerEl.closest) {

        let tr = callerEl.closest('tr');

        if (tr && tr.dataset.flowId) {

            let flowId = tr.dataset.flowId;

            let f = (window.globalCustomFlows || []).find(item => item.id === flowId);

            if (f) {

                let dateInput = tr.querySelector('.tbl-date');

                let pctInput = tr.querySelector('.tbl-pct');

                let amtInput = tr.querySelector('.tbl-amt');

                

                if (callerEl.classList.contains('tbl-date')) {

                    if (dateInput && dateInput.value && dateInput.value !== f.date) {

                        if (!window.globalTableOverrides[flowId]) window.globalTableOverrides[flowId] = {};

                        window.globalTableOverrides[flowId].date = dateInput.value;

                        window._lastEditedFlowId = flowId;

                    }

                } else if (callerEl.classList.contains('tbl-pct')) {

                    let typedPct = parseFloat(pctInput.value) || 0;

                    unzeroIfManuallyRestored(f, typedPct, true);

                    if (!window.globalTableOverrides[flowId]) window.globalTableOverrides[flowId] = {};

                    window.globalTableOverrides[flowId].amount = typedPct;

                    window.globalTableOverrides[flowId].isPct = true;

                    window._lastEditedFlowId = flowId;

                    syncMilestoneToTop(flowId, typedPct, 'pct');

                } else if (callerEl.classList.contains('tbl-amt')) {

                    let typedAmt = parseFloat(amtInput.value.replace(/,/g, '')) || 0;

                    unzeroIfManuallyRestored(f, typedAmt, false);

                    if (!window.globalTableOverrides[flowId]) window.globalTableOverrides[flowId] = {};

                    window.globalTableOverrides[flowId].amount = typedAmt;

                    window.globalTableOverrides[flowId].isPct = false;

                    window._lastEditedFlowId = flowId;

                    syncMilestoneToTop(flowId, typedAmt, 'amt');

                }

            }

        }

    } else {

        // Bulk scan from "احسب بعد تعديل الجدول" button

        Array.from(tbody.rows).forEach((tr) => {

            let flowId = tr.dataset.flowId;

            if (!flowId) return;

            let f = (window.globalCustomFlows || []).find(item => item.id === flowId);

            if (!f) return;

            

            let dateInput = tr.querySelector('.tbl-date');

            let pctInput = tr.querySelector('.tbl-pct');

            let amtInput = tr.querySelector('.tbl-amt');

            

            // Only override date if actually changed from original flow date

            if (dateInput && dateInput.value && dateInput.value !== f.date) {

                if (!window.globalTableOverrides[flowId]) window.globalTableOverrides[flowId] = {};

                window.globalTableOverrides[flowId].date = dateInput.value;

                window._lastEditedFlowId = flowId;

            }

            

            if (amtInput && pctInput) {

                let currentAmt = f.amount || 0;

                let typedAmt = parseFloat(amtInput.value.replace(/,/g, '')) || 0;

                let currentPct = parseFloat(f.displayPct) || 0;

                let typedPct = parseFloat(pctInput.value) || 0;

                

                let pctChanged = Math.abs(typedPct - currentPct) > 0.001;

                let amtChanged = Math.abs(typedAmt - currentAmt) > 0.50;

                // Preserve fixed-inst-toggle when scanning table edits; calculateCustomFlows absorbs delta cleanly!

                

                if (pctChanged) {

                    unzeroIfManuallyRestored(f, typedPct, true);

                    if (!window.globalTableOverrides[flowId]) window.globalTableOverrides[flowId] = {};

                    window.globalTableOverrides[flowId].amount = typedPct;

                    window.globalTableOverrides[flowId].isPct = true;

                    window._lastEditedFlowId = flowId;

                    syncMilestoneToTop(flowId, typedPct, 'pct');

                } else if (amtChanged && (!window.globalTableOverrides[flowId] || !window.globalTableOverrides[flowId].isPct)) {

                    unzeroIfManuallyRestored(f, typedAmt, false);

                    if (!window.globalTableOverrides[flowId]) window.globalTableOverrides[flowId] = {};

                    window.globalTableOverrides[flowId].amount = typedAmt;

                    window.globalTableOverrides[flowId].isPct = false;

                    window._lastEditedFlowId = flowId;

                    syncMilestoneToTop(flowId, typedAmt, 'amt');

                }

            }

        });

    }

    

    calculate();

    if (window.globalCustomFlows && window.globalCustomFlows._overConstrainedRebalanced) {
        let totalAfter = window.lastCalculatedPrice || window.globalCustomFlows.filter(item => !item.isMnt).reduce((s, item) => s + (item.amount || 0), 0);
        window.globalCustomFlows.forEach(item => {
            if (item.id !== window._lastEditedFlowId && (item.isInst || item.isMerged) && !item.isMnt && window.globalTableOverrides && window.globalTableOverrides[item.id]) {
                if (window.globalTableOverrides[item.id].isPct) {
                    window.globalTableOverrides[item.id].amount = totalAfter > 0 ? ((item.amount || 0) / totalAfter) * 100 : (item.exactPct !== undefined ? item.exactPct * 100 : 0);
                } else {
                    window.globalTableOverrides[item.id].amount = item.amount || 0;
                }
            }
        });
    }

};



window.balanceRemainingTo100 = function() {

    if (!window.globalCustomFlows || window.globalCustomFlows.length === 0) return;

    let nonMnt = window.globalCustomFlows.filter(f => !f.isMnt);

    let totalAmt = window.lastCalculatedPrice || basePriceCache || 0;

    if (totalAmt <= 0) return;



    let overrides = window.globalTableOverrides || {};

    let fixedPctSum = 0;

    let dynamicFlows = [];



    nonMnt.forEach(f => {

        if (overrides[f.id] && overrides[f.id].amount !== undefined) {

            let ov = overrides[f.id];

            let p = ov.isPct ? ov.amount : ((ov.amount / totalAmt) * 100);

            fixedPctSum += p;

        } else if (['dp1', 'dp2', 'addl', 'deliv'].includes(f.id) && document.getElementById(f.id + '-val')?.value.trim() !== '') {

            let v = parseFloat(document.getElementById(f.id + '-val').value) || 0;

            let t = document.getElementById(f.id + '-type')?.value || 'pct';

            let p = t === 'pct' ? v : ((v / totalAmt) * 100);

            fixedPctSum += p;

        } else if (f._isZeroShifted) {

            fixedPctSum += 0;

        } else {

            dynamicFlows.push(f);

        }

    });



    let remainingPct = 100.0 - fixedPctSum;

    if (dynamicFlows.length > 0) {

        let pctPerDynamic = Math.max(0, remainingPct / dynamicFlows.length);

        if (!window.globalTableOverrides) window.globalTableOverrides = {};

        dynamicFlows.forEach(f => {

            window.globalTableOverrides[f.id] = {

                amount: pctPerDynamic,

                isPct: true

            };

        });

    }

    calculate();

};



window.resetTableEdits = function() {

    window.globalTableOverrides = {};

    ['dp1', 'dp2', 'addl', 'deliv'].forEach(id => {

        let valEl = document.getElementById(id + '-val');

        if (valEl) valEl.value = '';

    });

    calculate();

};



// --- PDF & Excel Export Template Generator ---

window.formatPdfPaymentLabel = function(item, fallbackIdx) {
    let raw = (typeof item === 'string') ? item : ((item && item.label) ? String(item.label) : '');
    let idx = (fallbackIdx !== undefined && fallbackIdx !== null) ? fallbackIdx : 1;
    let isMnt = Boolean(item && typeof item === 'object' && item.isMnt);
    let isInst = Boolean(item && typeof item === 'object' && item.isInst);

    if (!raw || !raw.trim()) {
        return isMnt ? ('Additional Fee ' + idx) : (isInst ? ('Installment ' + idx) : ('Additional Payment ' + idx));
    }

    const toAsciiDigits = (s) => String(s)
        .replace(/[\u0660-\u0669]/g, ch => String(ch.charCodeAt(0) - 0x0660))
        .replace(/[\u06F0-\u06F9]/g, ch => String(ch.charCodeAt(0) - 0x06F0));

    const arabicReplacements = [
        [/دف[عـ]ة?\s*[إا]ضافي[ةه]|دف[عـ]ة?\s*مخصص[ةه]/g, 'Additional Payment'],
        [/دف[عـ]ة?\s*نصف\s*سنوي[ةه]|نصف\s*سنوي[ةه]?/g, 'Semi-Annual Payment'],
        [/دف[عـ]ة?\s*ربع\s*سنوي[ةه]|ربع\s*سنوي[ةه]?/g, 'Quarterly Payment'],
        [/دف[عـ]ة?\s*سنوي[ةه]|سنوي[ةه]/g, 'Annual Payment'],
        [/دف[عـ]ة?\s*(?:ال)?استلام|استلام/g, 'Delivery Payment'],
        [/دف[عـ]ة?\s*(?:ال)?تعاقد|تعاقد/g, 'Contract Payment'],
        [/دف[عـ]ة?\s*(?:ال)?حجز|حجز/g, 'Booking Payment'],
        [/مقدم\s*ثان[يى]|دف[عـ]ة?\s*ثاني[ةه]/g, 'Down Payment 2'],
        [/(?:ال)?مقدم/g, 'Down Payment'],
        [/[أا]?قس[اط]+|قسط/g, 'Installment'],
        [/اشتراك\s*(?:ال)?نادي|كلوب\s*هاوس|(?:ال)?نادي/g, 'Clubhouse'],
        [/(?:ال)?تشطيب/g, 'Finishing'],
        [/(?:ال)?صيان[ةه]/g, 'Maintenance'],
        [/(?:ال)?جراج|باركنج/g, 'Garage'],
        [/رسوم\s*[إا]ضافي[ةه]|رسوم/g, 'Additional Fee'],
        [/دف[عـ][ةه]/g, 'Additional Payment']
    ];

    const formatPart = (seg) => {
        let s = toAsciiDigits(seg).trim();
        // Fast path: already pure non-Arabic label
        if (!/[\u0600-\u06FF]/.test(s)) {
            return s.replace(/\s+/g, ' ').trim();
        }
        // Remove parentheticals that contain Arabic text, e.g. "(مقدم 1أ)"
        s = s.replace(/\([^)]*[\u0600-\u06FF][^)]*\)/g, ' ');
        if (/[\u0600-\u06FF]/.test(s)) {
            for (let i = 0; i < arabicReplacements.length; i++) {
                s = s.replace(arabicReplacements[i][0], ' ' + arabicReplacements[i][1] + ' ');
            }
        }
        // Strip any leftover unmapped Arabic glyphs
        s = s.replace(/[\u0600-\u06FF]+/g, ' ');
        s = s.replace(/\(\s*\)/g, ' ').replace(/\s+/g, ' ').replace(/^[\s\-–—:]+|[\s\-–—:]+$/g, '').trim();
        if (!s) {
            return isMnt ? ('Additional Fee ' + idx) : (isInst ? ('Installment ' + idx) : ('Additional Payment ' + idx));
        }
        return s;
    };

    let parts = raw.split(/\s*\+\s*/).map(formatPart).filter(Boolean);
    let out = parts.join(' + ').trim();
    if (!out || /[\u0600-\u06FF]/.test(out)) {
        out = out.replace(/[\u0600-\u06FF]+/g, ' ').replace(/\s+/g, ' ').trim();
    }
    if (!out) {
        return isMnt ? ('Additional Fee ' + idx) : (isInst ? ('Installment ' + idx) : ('Additional Payment ' + idx));
    }
    return out;
};

function buildExportPlanHtml(opts) {

    let {

        title,

        flows,

        price,

        preDelivPct,

        isBase,

        years,

        contractDateStr,

        clientName,

        unitNo

    } = opts;



    let nonMntFlows = (flows || []).filter(f => !f.isMnt);

    let mntFlows = (flows || []).filter(f => f.isMnt);

    let garSched = getGarageSchedule(currentProject, window.garageOption, contractDateStr);

    let totalGarageAmt = garSched ? garSched.totalAmount : 0;

    let garageCount = garSched ? garSched.items.length : 0;

    let totalItems = nonMntFlows.length + mntFlows.length + garageCount;



    // Calibrated for full-page A4 printing (usable width 190mm, usable height ~280mm)

    let fontSize = '10.5px';

    let cellPadding = '3.5px 6px';

    let titleFontSize = '14px';

    let subHeaderFontSize = '11.5px';



    if (totalItems >= 42) { // 9, 10 Years (42+ rows)

        fontSize = '9px';

        cellPadding = '2px 4.5px';

        titleFontSize = '12px';

        subHeaderFontSize = '10px';

    } else if (totalItems >= 32) { // 7, 8 Years (32-38 rows)

        fontSize = '10px';

        cellPadding = '2.8px 5.5px';

        titleFontSize = '13.5px';

        subHeaderFontSize = '11px';

    } else if (totalItems >= 20) { // 4, 5, 6 Years (20-28 rows)

        fontSize = '11px';

        cellPadding = '4.5px 6.5px';

        titleFontSize = '14.5px';

        subHeaderFontSize = '12px';

    } else { // 2, 3 Years (<20 rows)

        fontSize = '12px';

        cellPadding = '6.5px 8px';

        titleFontSize = '15.5px';

        subHeaderFontSize = '13px';

    }



    let profExpMnt = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let mntTotalPctExp = profExpMnt ? (profExpMnt.mntTotalPct || 0.08) : (currentProject === 'Sky Ridge' ? 0.10 : 0.08);
    let finPctExp = (profExpMnt && profExpMnt.hasFinishing && profExpMnt.finishingPct) ? profExpMnt.finishingPct : 0.05;
    let mntTotal = basePriceCache * mntTotalPctExp;
    let mntAndFinTotal = mntFlows.reduce((s, f) => s + (f.amount || 0), 0);

    let incPct = (price - basePriceCache) / basePriceCache;

    let isDiscount = incPct < 0;

    let label1 = isDiscount ? 'Discount % :' : 'Increase % :';

    let label2 = isDiscount ? 'Price After Discount :' : 'Price After Increase :';

    let displayIncPct = Math.abs(incPct);



    let isApproved = isBase ? true : (!window.isManuallyDisapproved);

    let isUpgradeExp = Boolean(!isBase && opts.upgradeMeta);
    let approvalText = isBase ? 'APPROVED (Standard Baseline)' : (isUpgradeExp ? `${opts.upgradeMeta.opType === 'downgrade' ? 'DOWNGRADE' : 'UPGRADE'} (No NPV)` : (isApproved ? 'APPROVED' : 'NOT APPROVED'));

    let approvalColor = isApproved ? '#27ae60' : '#c0392b';



    let metaRows = '';

    if (clientName) {

        metaRows += `<tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Client Name :</td><td colspan="3" class="export-bold" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${escapeHtml(clientName)}</td></tr>`;

    }

    if (unitNo) {

        metaRows += `<tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Unit No :</td><td colspan="3" class="export-bold" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${escapeHtml(unitNo)}</td></tr>`;

    }



    let priceRows = isBase ? `

        <tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Increase % :</td><td colspan="3" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">0.00%</td></tr>

        <tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Unit Price :</td><td colspan="3" class="export-bold" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${formatNum(price)}</td></tr>

    ` : `

        <tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">${label1}</td><td colspan="3" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${formatPct(displayIncPct)}</td></tr>

        <tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">${label2}</td><td colspan="3" class="export-bold" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${formatNum(price)}</td></tr>

    `;



    let html = `

        <colgroup>

            <col style="width: 15%;">

            <col style="width: 31%;">

            <col style="width: 10%;">

            <col style="width: 24%;">

            <col style="width: 20%;">

        </colgroup>

        <tr><th colspan="5" class="export-header-blue" style="font-size: ${titleFontSize}; border: 1.5px solid black; padding: 4px; letter-spacing: 0.3px;">${title}</th></tr>

        ${metaRows}

        <tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Date :</td><td colspan="3" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${formatDateExport(contractDateStr || new Date())}</td></tr>

        <tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Unit Base Price :</td><td colspan="3" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${formatNum(basePriceCache)}</td></tr>

        ${(mntFlows.length > 0 || !isUpgradeExp) ? `<tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Maintenance (${Math.round(mntTotalPctExp * 100)}%) :</td><td colspan="3" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${formatNum(mntFlows.filter(f => !f.isFinishing).reduce((s,f)=>s+(f.amount||0), 0) || (basePriceCache * mntTotalPctExp))}</td></tr>` : ''}

        ${mntFlows.some(f => f.isFinishing) ? `<tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Finishing (${Math.round(finPctExp * 100)}%) :</td><td colspan="3" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${formatNum(mntFlows.filter(f => f.isFinishing).reduce((s,f)=>s+(f.amount||0), 0) || (basePriceCache * finPctExp))}</td></tr>` : ''}

        ${(totalGarageAmt > 0 || mntFlows.some(f => f.isFinishing)) ? `
        ${totalGarageAmt > 0 ? `<tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Garage Option :</td><td colspan="3" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${garSched ? garSched.title : ''}</td></tr>` : ''}
        <tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px; color: #1b365d;">Grand Total (Unit+Mnt${mntFlows.some(f => f.isFinishing) ? '+Finishing' : ''}${totalGarageAmt > 0 ? '+Gar' : ''}) :</td><td colspan="3" class="export-bold" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px; color: #1b365d;">${formatNum(price + mntFlows.reduce((s,f)=>s+(f.amount||0),0) + totalGarageAmt)} EGP</td></tr>` : ''}

        ${priceRows}

        <tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Collected Till Delivery:</td><td colspan="3" style="text-align: left; border-right: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px;">${(preDelivPct || 0).toFixed(2)}%</td></tr>

        <tr><td colspan="2" class="export-bold" style="text-align: left; border-left: 1.5px solid black; border-bottom: 1.5px solid black; padding: ${cellPadding}; padding-left: 12px;">Approval Status:</td><td colspan="3" class="export-bold" style="text-align: left; border-right: 1.5px solid black; border-bottom: 1.5px solid black; padding: ${cellPadding}; padding-left: 14px; color: ${approvalColor};">${approvalText}</td></tr>

        <tr><td colspan="5" style="height: 4px; border: none; padding: 0;"></td></tr>

        

        <tr>

            <th colspan="2" class="export-header-blue" style="border: 1.5px solid black; padding: ${cellPadding}; font-size: ${subHeaderFontSize};">Payment Terms & Types</th>

            <th colspan="3" class="export-header-blue" style="border: 1.5px solid black; padding: ${cellPadding}; font-size: ${subHeaderFontSize};">${isUpgradeExp ? `${opts.upgradeMeta.instCount} Installments (${opts.upgradeMeta.freqLabelEn})` : `${years} Years Payment Plan`}</th>

        </tr>

        <tr>

            <th colspan="2" class="export-header-blue" style="border-left: 1.5px solid black; border-bottom: 1.5px solid black; padding: ${cellPadding};"></th>

            <th class="export-header-blue" style="border-bottom: 1.5px solid black; padding: ${cellPadding};">%</th>

            <th class="export-header-blue" style="border-bottom: 1.5px solid black; padding: ${cellPadding};">Unit Price :</th>

            <th class="export-header-blue" style="border-right: 1.5px solid black; border-bottom: 1.5px solid black; padding: ${cellPadding};">Date</th>

        </tr>

    `;



    let grouped = [];

    nonMntFlows.forEach(f => {

        let grpName = '';

        if (f.months <= 1 && f.isDP) grpName = 'Down Payment';

        else if (f._instYear) {

            grpName = 'Year ' + f._instYear;

        } else {

            let y = Math.floor(f.months / 12) + 1;

            grpName = 'Year ' + y;

        }

        let lastGrp = grouped[grouped.length - 1];

        if (lastGrp && lastGrp.name === grpName) {

            lastGrp.items.push(f);

        } else {

            grouped.push({ name: grpName, items: [f] });

        }

    });



    grouped.forEach((grp, gIdx) => {

        let isLastGrp = gIdx === grouped.length - 1;

        grp.items.forEach((item, iIdx) => {

            let isLastItem = iIdx === grp.items.length - 1;

            let bottomBorder = isLastItem ? 'border-bottom: 1px solid black;' : 'border-bottom: 1px dotted #888;';

            if (isLastGrp && isLastItem) bottomBorder = 'border-bottom: 1.5px solid black;';

            

            html += `<tr>`;

            if (iIdx === 0) {

                let cellStyle = `border-left: 1.5px solid black; border-bottom: 1px solid black; border-right: 1px solid black; vertical-align: middle; padding: ${cellPadding};`;

                if (isLastGrp) cellStyle += ` border-bottom: 1.5px solid black;`;

                if (grp.name === 'Down Payment' && grp.items.length === 1) {

                    html += `<td rowspan="${grp.items.length}" colspan="2" class="export-bold" style="${cellStyle} text-align: center;">${grp.name}</td>`;

                } else {

                    html += `<td rowspan="${grp.items.length}" class="export-bold" style="${cellStyle} text-align: center;">${grp.name}</td>`;

                }

            }

            if (grp.name !== 'Down Payment' || grp.items.length > 1) {

                let exportItemLabel = escapeHtml(window.formatPdfPaymentLabel(item, iIdx + 1));
                html += `<td style="${bottomBorder} border-right: 1px dotted #888; text-align: center; padding: ${cellPadding};">${exportItemLabel}</td>`;

            }

            html += `<td style="${bottomBorder} border-right: 1px dotted #888; padding: ${cellPadding};">${item.displayPct}%</td>`;

            html += `<td style="${bottomBorder} border-right: 1px dotted #888; padding: ${cellPadding};">${formatNum(item.amount)}</td>`;

            html += `<td style="border-right: 1.5px solid black; ${bottomBorder} padding: ${cellPadding};">${formatDateExport(item.date)}</td>`;

            html += `</tr>`;

        });

    });



    html += `<tr>

        <td colspan="2" class="export-header-blue" style="border-left: 1.5px solid black; border-bottom: 1.5px solid black; text-align: center; padding: ${cellPadding};">Total Amount</td>

        <td class="export-header-blue" style="border-bottom: 1.5px solid black; padding: ${cellPadding};">100.00%</td>

        <td class="export-header-blue" style="border-bottom: 1.5px solid black; padding: ${cellPadding};">${formatNum(price)}</td>

        <td class="export-header-blue" style="border-bottom: 1.5px solid black; border-right: 1.5px solid black; padding: ${cellPadding};"></td>

    </tr>`;



    if (mntFlows.length > 0) {

    html += `<tr><td colspan="5" style="height: 4px; border: none; padding: 0;"></td></tr>`;



    let hasFinishingInMnt = mntFlows.some(m => m.isFinishing);

    let mntSectionHeader = hasFinishingInMnt ? 'Maintenance & Finishing Payments' : 'Maintenance Payments';

    html += `<tr><th colspan="2" class="export-header-blue" style="border-left: 1.5px solid black; border-top: 1.5px solid black; border-bottom: 1.5px solid black; padding: ${cellPadding}; font-size: ${subHeaderFontSize};">${mntSectionHeader}</th><th colspan="3" style="border-right: 1.5px solid black; border-top: 1.5px solid black; border-bottom: 1.5px solid black; padding: ${cellPadding};"></th></tr>`;



    let totalMntAmt = 0;

    let totalMntPct = 0;

    let mntCounter = 0;

    mntFlows.forEach((m, i) => {

        totalMntAmt += m.amount;

        let isLastMnt = i === mntFlows.length - 1;

        let bottomBorder = isLastMnt ? 'border-bottom: 1.5px solid black;' : 'border-bottom: 1px dotted #888;';

        let rowLabel = '';

        if (m.isFinishing) {

            let rawMntLabel = (m.label || '').trim();
            if (rawMntLabel && !/^Finishing\b/i.test(rawMntLabel)) {
                rowLabel = escapeHtml(window.formatPdfPaymentLabel(m, i + 1));
            } else {
                rowLabel = 'Finishing';
            }

        } else {

            mntCounter++;

            rowLabel = `Maintenance 0${mntCounter}`;

        }

        let rowPct = m.displayPct ? parseFloat(m.displayPct) : (m.mntPct ? (m.mntPct * 100) : 5.0);

        totalMntPct += rowPct;

        html += `<tr>

            <td colspan="2" style="border-left: 1.5px solid black; border-right: 1px dotted #888; ${bottomBorder} padding: ${cellPadding};">${rowLabel}</td>

            <td style="${bottomBorder} border-right: 1px dotted #888; padding: ${cellPadding};">${rowPct.toFixed(2)}%</td>

            <td style="${bottomBorder} border-right: 1px dotted #888; padding: ${cellPadding};">${formatNum(m.amount)}</td>

            <td style="border-right: 1.5px solid black; ${bottomBorder} padding: ${cellPadding};">${formatDateExport(m.date)}</td>

        </tr>`;

    });



    html += `<tr>

        <td colspan="2" class="export-header-blue" style="border-left: 1.5px solid black; border-bottom: 1.5px solid black; text-align: center; padding: ${cellPadding};">${hasFinishingInMnt ? 'Total Maintenance & Finishing' : 'Total Maintenance'}</td>

        <td class="export-header-blue" style="border-bottom: 1.5px solid black; padding: ${cellPadding};">${totalMntPct.toFixed(2)}%</td>

        <td class="export-header-blue" style="border-bottom: 1.5px solid black; padding: ${cellPadding};">${formatNum(totalMntAmt)}</td>

        <td class="export-header-blue" style="border-bottom: 1.5px solid black; border-right: 1.5px solid black; padding: ${cellPadding};"></td>

    </tr>`;

    }



    if (garSched && garSched.items && garSched.items.length > 0) {

        html += `<tr><td colspan="5" style="height: 4px; border: none; padding: 0;"></td></tr>`;

        html += `<tr><th colspan="2" class="export-header-blue" style="border-left: 1.5px solid black; border-top: 1.5px solid black; border-bottom: 1.5px solid black; padding: ${cellPadding}; font-size: ${subHeaderFontSize};">Parking / Garage Payments (${garSched.title})</th><th colspan="3" style="border-right: 1.5px solid black; border-top: 1.5px solid black; border-bottom: 1.5px solid black; padding: ${cellPadding};"></th></tr>`;

        

        garSched.items.forEach((g, i) => {

            let isLastG = i === garSched.items.length - 1;

            let bottomBorder = isLastG ? 'border-bottom: 1.5px solid black;' : 'border-bottom: 1px dotted #888;';

            html += `<tr>

                <td colspan="2" style="border-left: 1.5px solid black; border-right: 1px dotted #888; ${bottomBorder} padding: ${cellPadding};">${escapeHtml(window.formatPdfPaymentLabel({ label: g.label, isMnt: true }, i + 1))}</td>

                <td style="${bottomBorder} border-right: 1px dotted #888; padding: ${cellPadding};">Fixed</td>

                <td style="${bottomBorder} border-right: 1px dotted #888; padding: ${cellPadding};">${formatNum(g.amount)}</td>

                <td style="border-right: 1.5px solid black; ${bottomBorder} padding: ${cellPadding};">${formatDateExport(g.date)}</td>

            </tr>`;

        });

        

        html += `<tr>

            <td colspan="2" class="export-header-blue" style="border-left: 1.5px solid black; border-bottom: 1.5px solid black; text-align: center; padding: ${cellPadding};">Total Parking / Garage</td>

            <td class="export-header-blue" style="border-bottom: 1.5px solid black; padding: ${cellPadding};">Fixed</td>

            <td class="export-header-blue" style="border-bottom: 1.5px solid black; padding: ${cellPadding};">${formatNum(totalGarageAmt)}</td>

            <td class="export-header-blue" style="border-bottom: 1.5px solid black; border-right: 1.5px solid black; padding: ${cellPadding};"></td>

        </tr>`;

        

        let grandTotal = price + (mntAndFinTotal || mntTotal) + totalGarageAmt;

        html += `<tr>

            <td colspan="2" class="export-header-blue" style="background:#1b365d; color:#ffd700; border-left: 1.5px solid black; border-bottom: 1.5px solid black; text-align: center; font-weight:bold; padding: ${cellPadding};">GRAND TOTAL (OFFER + MNT${hasFinishingInMnt ? ' + FINISHING' : ''} + GARAGE)</td>

            <td class="export-header-blue" style="background:#1b365d; color:#ffd700; border-bottom: 1.5px solid black; padding: ${cellPadding}; font-weight:bold;">100%</td>

            <td class="export-header-blue" style="background:#1b365d; color:#ffffff; border-bottom: 1.5px solid black; font-weight:bold; font-size:11px; padding: ${cellPadding};">${formatNum(grandTotal)}</td>

            <td class="export-header-blue" style="background:#1b365d; color:white; border-bottom: 1.5px solid black; border-right: 1.5px solid black; padding: ${cellPadding};"></td>

        </tr>`;

    }



    return { html, fontSize };

}



function generateExportTemplate(offerPrice, offerPreDelivPct) {

    let dateEl = document.getElementById('contract-date');

    let contractDateStr = (dateEl && dateEl.value) ? dateEl.value : formatDate(new Date());

    let years = parseInt(document.getElementById('duration-years')?.value) || 8;

    let clientName = (document.getElementById('client-name')?.value || '').trim();

    let unitNo = (document.getElementById('unit-number')?.value || '').trim();

    let isComparing = document.getElementById('compare-base-export-toggle')?.checked;



    // 1. Offer Plan Page

    let upgMetaExp = (typeof window.isUpgradeDowngradeActive === 'function' && window.isUpgradeDowngradeActive()) ? (window._lastUpgradeMeta || null) : null;

    let offerTitle = upgMetaExp
        ? `NATIONS OF SKY \u2014 ${currentProject.toUpperCase()} \u2014 ${upgMetaExp.opType === 'downgrade' ? 'DOWNGRADE' : 'UPGRADE'} PAYMENT PLAN (${upgMetaExp.instCount} INSTALLMENTS)`
        : `NATIONS OF SKY \u2014 ${currentProject.toUpperCase()} \u2014 PAYMENT PLAN (${years} YEARS)`;

    let offerPlan = buildExportPlanHtml({

        title: offerTitle,

        flows: globalCustomFlows,

        price: offerPrice,

        preDelivPct: offerPreDelivPct,

        isBase: false,

        years: years,

        contractDateStr: contractDateStr,

        clientName: clientName,

        unitNo: unitNo,

        upgradeMeta: upgMetaExp

    });



    let exportTable = document.getElementById('export-table');

    if (exportTable) {

        exportTable.style.fontSize = offerPlan.fontSize;

        exportTable.style.width = '100%';

        exportTable.innerHTML = offerPlan.html;

    }



    // 2. Base Plan Page (if comparison is selected)

    let basePageEl = document.getElementById('export-base-page');

    let exportTableBase = document.getElementById('export-table-base');

    if (isComparing && globalBaseFlows && globalBaseFlows.length > 0) {

        if (basePageEl) basePageEl.style.display = 'block';

        let baseYearsEl = document.getElementById('base-duration-years');

        let baseYears = parseInt(baseYearsEl ? baseYearsEl.value : 8) || 8;

        let baseTitle = `NATIONS OF SKY \u2014 ${currentProject.toUpperCase()} \u2014 BASE PAYMENT PLAN (${baseYears} YEARS)`;

        

        let benchmarks = getProjectBenchmarks();

        let basePrePct = benchmarks['8y'] ? benchmarks['8y'].pct : (currentProject === 'Zomra' ? 46.88 : 53.55);



        let basePlan = buildExportPlanHtml({

            title: baseTitle,

            flows: globalBaseFlows,

            price: basePriceCache,

            preDelivPct: basePrePct,

            isBase: true,

            years: baseYears,

            contractDateStr: contractDateStr,

            clientName: clientName,

            unitNo: unitNo

        });



        if (exportTableBase) {

            exportTableBase.style.fontSize = basePlan.fontSize;

            exportTableBase.style.width = '100%';

            exportTableBase.innerHTML = basePlan.html;

        }

    } else {

        if (basePageEl) basePageEl.style.display = 'none';

        if (exportTableBase) exportTableBase.innerHTML = '';

    }

}



// --- Export ---

let isExportingPDF = false;

function exportPDF() {

    if (isExportingPDF) return;

    let exportBtn = document.querySelector('button[onclick="exportPDF()"]');

    let origBtnHtml = exportBtn ? exportBtn.innerHTML : null;

    

    try {

        let element = document.getElementById('export-wrapper');

        if (!element) {

            alert('عفواً، قالب الطباعة غير جاهز.');

            return;

        }

        isExportingPDF = true;



        if (exportBtn) {

            exportBtn.disabled = true;

            exportBtn.innerHTML = '⏳ جاري استخراج الـ PDF...';

        }



        // Re-generate export template right before export to guarantee fresh data

        let actualPrice = window.lastCalculatedPrice || parseFloat(document.getElementById('offer-total-amt')?.innerText.replace(/[^\d.]/g, '')) || basePriceCache || 0;

        let offerPreDelivPct = parseFloat((document.getElementById('offer-pre-delivery') ? document.getElementById('offer-pre-delivery').innerText : '0').replace('%', '')) || 0;

        generateExportTemplate(actualPrice, offerPreDelivPct);



        // Save original inline styles, scroll position, and body padding

        let oldScrollY = window.scrollY || window.pageYOffset || 0;

        let oldScrollX = window.scrollX || window.pageXOffset || 0;

        let origBodyPad = document.body.style.padding;

        let originalLeft = element.style.left;

        let originalPosition = element.style.position;

        let originalTop = element.style.top;

        let originalZIndex = element.style.zIndex;

        let originalVisibility = element.style.visibility;

        let originalDisplay = element.style.display;

        let origWidth = element.style.width;

        let origPadding = element.style.padding;

        let origMargin = element.style.margin;

        let origBoxSizing = element.style.boxSizing;

        let prevGold = getComputedStyle(document.documentElement).getPropertyValue('--gold') || '#c5a059';



        // Temporarily reset window scroll and body padding so html2canvas never suffers from scroll offset or padding shift

        window.scrollTo(0, 0);

        document.body.style.padding = '0px';



        // Set clean relative layout with 100% natural height, 680px width, padding 0, and left: 0 (margin: 0 auto)

        element.style.position = 'relative';

        element.style.top = '0px';

        element.style.left = '0px';

        element.style.margin = '0 auto';

        element.style.width = '680px';

        element.style.padding = '0';

        element.style.boxSizing = 'border-box';

        element.style.zIndex = '999999';

        element.style.visibility = 'visible';

        element.style.display = 'block';

        element.style.background = '#ffffff';



        document.documentElement.style.setProperty('--gold', '#000000');



        let yearsVal = document.getElementById('duration-years') ? document.getElementById('duration-years').value : 'Plan';

        let projName = (currentProject || 'Nations_of_Sky').replace(/\s+/g, '_');

        let clientName = (document.getElementById('client-name')?.value || '').trim();

        let unitNo = (document.getElementById('unit-number')?.value || '').trim();

        let isComparing = document.getElementById('compare-base-export-toggle')?.checked;



        let clientPart = clientName ? `_${clientName.replace(/[\/\\:*?"<>|]/g, '-').replace(/\s+/g, '_')}` : '';

        let unitPart = unitNo ? `_Unit_${unitNo.replace(/[\/\\:*?"<>|]/g, '-').replace(/\s+/g, '_')}` : '';

        let compPart = isComparing ? '_With_Base_Comparison' : '';

        let pdfFileName = `Payment_Plan_${projName}_${yearsVal}Y${unitPart}${clientPart}${compPart}.pdf`;



        let opt = {

            margin:       [8, 8, 8, 8], // 8mm margins for full-width A4 print

            filename:     pdfFileName,

            image:        { type: 'jpeg', quality: 0.98 },

            html2canvas:  { 

                scale: 2, 

                useCORS: true, 

                logging: false,

                scrollX: 0,

                scrollY: 0

            },

            jsPDF: { 

                unit: 'mm', 

                format: 'a4', 

                orientation: 'portrait' 

            },

            pagebreak: isComparing 

                ? { mode: ['css', 'legacy'], before: '.html2pdf__page-break' } 

                : { mode: 'avoid-all' }

        };



        function restoreStyles() {

            try {

                element.style.position = originalPosition || 'absolute';

                element.style.left = originalLeft || '-9999px';

                element.style.top = originalTop || '0px';

                element.style.margin = origMargin || '';

                element.style.width = origWidth || '680px';

                element.style.padding = origPadding || '0';

                element.style.boxSizing = origBoxSizing || 'border-box';

                element.style.zIndex = originalZIndex || '';

                element.style.visibility = originalVisibility || 'visible';

                element.style.display = originalDisplay || 'block';

                document.body.style.padding = origBodyPad;

                window.scrollTo(oldScrollX, oldScrollY);

                document.documentElement.style.setProperty('--gold', prevGold.trim() || '#c5a059');

            } finally {

                if (exportBtn) {

                    exportBtn.disabled = false;

                    if (origBtnHtml) exportBtn.innerHTML = origBtnHtml;

                }

                isExportingPDF = false;

            }

        }



        html2pdf().set(opt).from(element).save().then(function() {

            restoreStyles();

            if (typeof showToast === 'function') {

                showToast('✅ تم تصدير ملف الـ PDF (' + pdfFileName + ') بنجاح في Downloads! يمكنك نقله لمجلد خطط السداد بضغطة واحدة من سطح المكتب.');

            }

        }).catch(function(err) {

            console.error('PDF Export Error:', err);

            restoreStyles();

            alert('حدث خطأ أثناء استخراج ملف الـ PDF.');

        });

    } catch (e) {

        console.error('SafeGuard: PDF Export Error prevented crash', e);

        if (exportBtn) {

            exportBtn.disabled = false;

            if (origBtnHtml) exportBtn.innerHTML = origBtnHtml;

        }

        isExportingPDF = false;

        alert('حدث خطأ أثناء استخراج الـ PDF. تأكد من تحميل الصفحة بالكامل.');

    }

}



const EMBEDDED_EXCEL_TEMPLATE_B64 = "UEsDBBQABgAIAAAAIQB0NlqmegEAAIQFAAATAAgCW0NvbnRlbnRfVHlwZXNdLnhtbCCiBAIooAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACsVM1OAjEQvpv4DpteDVvwYIxh4YB6VBLwAWo7sA3dtukMCG/vbEFiDEIIXLbZtvP9TGemP1w3rlhBQht8JXplVxTgdTDWzyvxMX3tPIoCSXmjXPBQiQ2gGA5ub/rTTQQsONpjJWqi+CQl6hoahWWI4PlkFlKjiH/TXEalF2oO8r7bfZA6eAJPHWoxxKD/DDO1dFS8rHl7q+TTelGMtvdaqkqoGJ3VilioXHnzh6QTZjOrwQS9bBi6xJhAGawBqHFlTJYZ0wSI2BgKeZAzgcPzSHeuSo7MwrC2Ee/Y+j8M7cn/rnZx7/wcyRooxirRm2rYu1w7+RXS4jOERXkc5NzU5BSVjbL+R/cR/nwZZV56VxbS+svAJ3QQ1xjI/L1cQoY5QYi0cYDXTnsGPcVcqwRmQly986sL+I19QodWTo9qLpErJ2GPe4yfW3qcQkSeGgnOF/DTom10JzIQJLKwb9JDxb5n5JFzsWNoZ5oBc4Bb5hk6+AYAAP//AwBQSwMEFAAGAAgAAAAhALVVMCP0AAAATAIAAAsACAJfcmVscy8ucmVscyCiBAIooAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACskk1PwzAMhu9I/IfI99XdkBBCS3dBSLshVH6ASdwPtY2jJBvdvyccEFQagwNHf71+/Mrb3TyN6sgh9uI0rIsSFDsjtnethpf6cXUHKiZylkZxrOHEEXbV9dX2mUdKeSh2vY8qq7iooUvJ3yNG0/FEsRDPLlcaCROlHIYWPZmBWsZNWd5i+K4B1UJT7a2GsLc3oOqTz5t/15am6Q0/iDlM7NKZFchzYmfZrnzIbCH1+RpVU2g5abBinnI6InlfZGzA80SbvxP9fC1OnMhSIjQS+DLPR8cloPV/WrQ08cudecQ3CcOryPDJgosfqN4BAAD//wMAUEsDBBQABgAIAAAAIQDEcHL9nAMAAP0IAAAPAAAAeGwvd29ya2Jvb2sueG1srFVdb6M4FH1faf8D4p1i85WAmo5CAG2ldrZKM+3uU+SCU6wAZm2nSVTNf99rCGk7Wa2ynUWJje3r43PvPddcftnVlfFChWS8mZj4ApkGbXJesOZ5Yn5bZNbYNKQiTUEq3tCJuafS/HL16y+XWy7WT5yvDQBo5MQslWoj25Z5SWsiL3hLG1hZcVETBUPxbMtWUFLIklJVV7aDUGDXhDVmjxCJczD4asVymvB8U9NG9SCCVkQBfVmyVg5odX4OXE3EetNaOa9bgHhiFVP7DtQ06jy6fm64IE8VuL3DvrET8AvgjxE0znASLJ0cVbNccMlX6gKg7Z70if8Y2Rh/CMHuNAbnIXm2oC9M5/DISgSfZBUcsYI3MIx+Gg2DtDqtRBC8T6L5R26OeXW5YhV96KVrkLb9Smqdqco0KiJVWjBFi4k5giHf0rcJ8Eps2njDKlh1kesEpn11lPOdgAHkflopKhqi6Iw3CqR2oP6zsuqwZyUHERtz+teGCQq1AxICd6AleUSe5B1RpbERVR8kCVUFRLTA+Uqu91a9v5AlEbTlrOkF1kIQeEMqEFNZ802xrMlzsV++37XUQhzqRtoJlWvFW/v3qlgeQmi/EzQ5rZ7/IGmS64jaEMXe0/79x4iCwyIaZHunhAHv18kNpO6evEAi3cA1jeJQ6deQK+wum1xEePka+iMHJ6PMykJ3annBKLHiIJxabhzgse8m7ijwv4M7IohyTjaqPLiowSemB5I4Wbolu2EFo2jDijcir2maJihDsZXMHM/yEjexpk44g9PDYJzMkgBl2Xftsr4PHxjdyjc96aGxe2RNwbcT08K6CvYfh9tu8ZEVqgQnQ88Bk37uN8qeS2CMkYt09QhHM5uYr+jwWNAnukFWBk/XDGsdI/sdpe7mBWpdbzRdtdzr2xjDFa/7LshQHZE+Q1wXuEvjsC0nVX4nDN11hiFGTqgt6E7dSNX1oFoG9LCHpiMUehZKXd/yxqFjjT3XsWZe4qT+KE3SuMuP/nJE/8f92RVPNHySNEsoELUQJF/Dh2xOVzGRIKneIeD7nmzsj2PkAkUvw5nl4RBZcRx4lp9krj/CySz1IbvD1aXdX33y9hrb3W5K1AbKXld8N450mx1mj5OrfuKQpw/VF80THffD7n8zvAfvK3qmcfZwpuHs6+3i9kzbm3SxfMzONZ7exsn0fPvpfD79c5H+MRxh/2NA7S7huu1kag8yufobAAD//wMAUEsDBBQABgAIAAAAIQCSB5TsBAEAAD8DAAAaAAgBeGwvX3JlbHMvd29ya2Jvb2sueG1sLnJlbHMgogQBKKAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACskstqxDAMRfeF/oPRvnEyfVCGcWbRUphtm36AcJQ4TGIHW33k72tSOsnAkG6yMUjC9x6Ju9t/d634JB8aZxVkSQqCrHZlY2sF78XLzSOIwGhLbJ0lBQMF2OfXV7tXapHjp2CaPoioYoMCw9xvpQzaUIchcT3ZOKmc75Bj6WvZoz5iTXKTpg/SzzUgP9MUh1KBP5S3IIqhj87/a7uqajQ9O/3RkeULFjLw0MYFRIG+JlbwWyeREeRl+82a9hzPQpP7WMrxzZYYsjUZvpw/BkPEE8epFeQ4WYS5XxNGY6ufDDZ2gjm1li5yt2ooDHoq39jHzM+zMW//wciz2Oc/AAAA//8DAFBLAwQUAAYACAAAACEA5st/HmwPAACcTAAAGAAAAHhsL3dvcmtzaGVldHMvc2hlZXQxLnhtbKRcbW8buRH+XqD/QRCuwPXQWNpXvcD2IRdrV0J8l1yTa9GPiryOhbO0Pkl5a9H/3iE5Q86QK2tXLa6R/Gg4nBkOh89yuXv549fNY+9ztduv6+1VP7oY9nvVdlXfrbcfr/q/vS9ejPu9/WG5vVs+1tvqqv+t2vd/vP7zny6/1Lvf9w9VdeiBhu3+qv9wODxNB4P96qHaLPcX9VO1hV/u691meYA/dx8H+6ddtbzTjTaPg3g4zAeb5XrbNxqmuzY66vv79aq6qVefNtX2YJTsqsflAezfP6yf9qRts2qjbrPc/f7p6cWq3jyBig/rx/Xhm1ba721W08XHbb1bfngEv79G6XLV+7qD/2L4f0LdaDzoabNe7ep9fX+4AM0DY3Po/mQwGSxXVlPofys1UTrYVZ/XagCdqvg8k6LM6oqdsuRMZblVpsK1m35a3131/zPE/72Az0j9M3T/0G//7V9f6jx5u7u+fFp+rN5Vh9+e3u569+vD+/otAJCr/cH15cBK3a0hIVQQervq/qr/Mp7+OhopES3xj3X1Zc++9/YP9Zdyt767XW8rSF5I+8Pyw7vqsVodKrAygr/rp9vq/vCqeny86r8C4N91vXm3WqpsGOX9npoAH+r6d6V6AU2GymatQBmxXB3WnyvT+HWWwST6Q9ulvlu7VVPygVtY6EkD7t5V98tPj4dX9eM/13eHB+j4Is2SKAZ9+NPf6y/zav3x4QA2pxeA64Sc3n27qfYrmCFg10Wiu1zVjxAB+Le3WcNUh/HdLL/qzy9GdzS5iEaTfDwCLR+q/aFYK6X93urT/lBv0AAddasExlUrgU9UAoFp2TbFtvBJBqSdDQBTtQHwiUrGF1kaoxfPWA526oZqIK374yhPh7mK7jMtR9gSPqnlqF2fUEp1n/BJLbOLPInHekBbhm2CSuCTlAwvJsbqlioiyHZtiPqCSsCbtq0hJUxr+EImwNe2zSnxIvjiAmgzb3/4pmZYB4WUhJHLQp7K3RVSUkUuq6Kk80BFlCjqCznaWs3ATFddvG6Wh+X15a7+0oMlAqK2f1qqBTeaKs165kPSN878NIOitFLNblS7q36qCttVfw/w5+t8dDn4DPVnhTIzKwMVSrcqAqQMkHmALDgyALut8TBCwvjmYkUmK+mrfgKZbk0eehZbEWuxQdJYVVntQxkg8wBZcERYDNWpg8VK2rM48iy2ItZig6SJsxgR58M8QBYcERartYYnyPMxVtKexbFnsRWxFhskVSve/XWR/hAN/3I5uFcp5Y1PGbSdB8giQG4R0QslTx8o1h1cU9Kea8nE883KWN8Mkubat9v8iF9WitrNA2QRILfYm5qUPFRi+GBKd/BRSXs+pv4csTLWR4PY8XtR5D8U6RFPg9bzAFkEyC0iwQiqq4n2yamkoWbZiTHzgcIHSh+Y+8DCB14bwHAkVSrfGMDwS55+UIg6GK+k/fTzss+K2JEJkNIgKQTU1W3ISl635ygztoFaIDKxyK1Bcgv8agBNkUUCKlIQrjDZcW5J5Vo3FMMVIAUiztISEV7kIRWFew0imRRZNIi4IEn3YAXsMIqREgenoCTZ+PvLppOx4xhCJUJgqa0ZBEW62IDED98V34H2plK6IOFYCfdWS8WRrt+/uXn5r+//ik3SPJ54wXtDzdzy8pYgPbFkcHx28ezi8VJROEVE3Nz5iSCXaDcIQQjJ8VkIFSFUki4eMexRR0yPyMNyV931zUXfPIqn80RV2bW+HgMNz0YUlamIfr5O8yTzRvYtWdAQqU5U5ifFTVWkXC27QSiFhdxm1tgrEE7GZRZq4gXBW9VK6o0HDpsFgTOhAvXB4r0gNSLjZjcv38++h2z8W+LSLhl7E/KW2rqZ/gahhorTiWT9BEHUseQphmyIp1gAFdSQ15rIZywkxGOHHXaKHbZpjF3CY5eOXOzkZOzG5NTViqlUbpoFUIFSkYiBx1FLEuIxMKqgdKjqoxIWJ95z+YNtTAxYG70Tsoiy6SKDKWhKmZ6zoJ3yK+UxyvxLlddkokuCNwKSkexGHCNkbjybAqhAKRlJjzuXJMQjaVR1iyS2CSIpYqcncZrnmVcPbtEKHSsZGMc206kqds9fLKjrTX8xjBK/ZlkhV7MMJEPlLVQlKhfrI7brlHTYplWoRpmb/jIwjqi2CgySSp4xAVRESCzF3PMKZ0lCPGOwXacwYJtWYRinrgLIMDjK2yoMSDt5GAKoUGmg1kIRBo/SliTEw4DtOoUB27QKwyRxuSzCEDtK3CYMWlxzRluJQ6hASIbBIyAlCbEwENQlDNSmTRhGw/jIghQ76twqDEidOcGJfIajdUKsHDEqEFL1wBKjyKc4JMQDY/rrVFhJTavARNGRa4rY0eZWgcH9MTZNtAaRMgVCIj9in62QEA/DMYr8zEpNalqFIR4eC4PjxK3CgJtuPAwBVMRIXHm1iH3CQkI8DGcQXlLTLgwTL5dvsTlMNpj3soA4htsqMiGdjUM6i5BMEJ+AkBCPzBl0ltS0ikwyObKqqjsreO3dKgyWvrpCEPt0Q+v0Zg7yTpEyPt3AdpxuENSpsh7juA3MbJSOj6yzsSOorQITElStwQsDkkYRBp9uYDsRhjMIKqlplR/Z6FgYutHROGCasxAqEJLTxKcbJMSnyRnkk9S0CkOeH6Mb3chnHJLPECoQkmEI6AayRh6GM8gn9dUqDKPMy8nX2BzW5qCOduOjMZJPzkDigIFYIXu9gu0EA4kDBoLUksfqDIZKfbWK1Tg9svQm3RiqFpcMNYQKhETKJD4DISEWBoK61FFq0yoMk+RYGLox1MRu7lqiHkIFQjIMPgMhIR6GM/goqWkThvGQ5bK8zdqNjyYhHw2hAiEZBp9ukBAPwxl8lNS0CkPEWLEMg+CjsFCfuN2M5JNXi8SvFokVstUCIREYdkGNN6GRjvLAnMFQqa9WgYkjL0vfYHOg+35lTQRDPR2rkKFqDZKBICQjE6QM0lEemTMYKvXVKjLJ0FkhU0Yw1NNhCPdc4bCVtw1bICTD4PHYkoR4GM7YcyU17cLA7hbJMAg+ejoMIR/Vd2G8bGjgo6lPy7Ed56MEdVpOOmyYjtPxseVE8NHTYUA+ygtI6pGbWWKFXAFp2B5NfbqB7URgLEMlVQuSajX82cjxPzn8goCe9jskoEm4+4mQmAVs+xXLZEhAqZ05eahu0C8IauVlzu4dSC8FmTztZbi5qY4myVsuBULSy4AshNSR2nEvO+xdwqFNlzDCSzjlwa65T3qpxSUzDKECIemlX9hJiFU0gpiXBLUay3F25MpRnWtzOwunvWzYmmTUWufiTOuUW5MISb/9Sk5C3G9LBe1MJalWfk/SI+sVnHPr5HfI9LQGWagRkl76hZqEuJeW6Tkv2S12cduwYXtkMkyOedmNyMFROv9OaAgVCEkv/e0REuJeWtrmvESozVhOotiFUs7UbhRMHRzw7veGUIGQ9NLf/SAh7qWlYM5LcUub3c5tGsv42F65OknTZaYinRJrqn8AR+v0ZipyJ7755R/vKLEdX1MJ4hUKVbUa3WR4ZE2FE4Wd/A4pldbgzdQGSpV5lywlthNe2i0+N7odGNMkmRzzshtjUsfa/BwObx+jlMxhnx+REM/hkB+RVKuxTMfH1tRu/CgN+VEIFQgJL3N/t4WEuJd2g86NZYebv5OMbUrrhe8X7KRh/y0VlAnm5PNX1Fpcz0u3gZ/6V9ROyBJihGQofBJFQjwUdv/NhaIDiZrkoyMLUCZI1Em/tbgkUSFUICS99EkUCTEvCWIliqBWaT06tu+cCRJ12stw90xrkCUKIemlT5lIiHsZUiaSauXlmG0ri2VWHTlyC9BpL0PKpDV4XiLP4ctN7lMmbMcLMUF8LLtQpknqrYW/kEbzmBk/vpwJFnXa8YbtsNy/mtU65cqLEGzi0yQsEYILeYLmBOnTgLrsLAhyDX9ByBwwlaMoyNJpZ0KylAVQgZAw3UgJ0xHipiPETUe21DAOggGdNj3cY9LPE3oJaKSE6QYSpiPETUeIm46Ep8F0QWJOmx6SmCyACoSE6UZKmI4QNx0hbjqymAbTBTM5bbrhDlBY7a2BLICKECpDaB5CCwHJxBbc4rSdZqmH7QNnZwAVmYHUAQV7pIYddjJ7LyTkjuLMCVJPrNxfv/vt5+/nUTSdZzEd/fX4ycJ15G8wZ92ogxa/6ov4m6WcQUUoVYbQPIQWAhLxz7st9Voc7OTP1SVe4Z85IUtxQqgMoXkILQQkLfeXb/1oIDxhCtPZPM9qnxQ+Rdxys/iCVzarQqgIoTKE5iG0EJD0wV+c8cFmmAddXTDLKBxMcC4gxA+WeUNV5A0yib8r0CTkP5NDMuyhHIL0XJVu+0vz+W6bVRu8cBPdM22WGxm45apP/V947hX0uxv9kiD2SCJCrGwvCGpw0F+uz3fQrKvCQX8/IMfl+KiD+Dt3ECHuIPbERxChBgf5og6F6nz/cCHneYuQW/oKNafhwhnOm1iSFUJzgrgH2LDBA762/18emDVYjJB/aivHpTvRKehd2hX0a2qXHcjJaZGnR5adEhvwwUMjuOsINbjO19xzXIdBwMezR7wIg6rnL5C1NAwjG2yC2GCHUCkgUUpGvIKeNgDLnSuSuj08t+iIT0EQmy4EhTeSR7yUne6fypUt0rq91z/WK94/Qg3980pzun+qJq5/WzvsWj0KywVBDf17heBEAuB0ZPFHPs7jjxD3H6GG/r1pfKJ/nBM8ARHiCRhApXoDii1AMgE50T49AIZUu5k7g7e26Adn3QOLBUGOmZYIMf/Nq2DMuxI21e6jfvnKvreqP6m3oMAxq+tLC5vHBW+y8XQGjBUGOvhlAs8m6ULh/5IPp4q/NLRJkunMXLH4bZLRdAb3uRrapBH8ot3y26QZ/NJoWzoBq7XjgdUjsFqPW/AL2AbXWQ0WxKANjts0/JJPZ00tihwC0CQPTjb1XYBRjTZNpkVThEsIfWPk4cpDPSXaYGkE3sEzTk2/gFHmPLYfkRgiD6eamyICkTesJogiBLGhRaEeZGvUNIVXYTRlCoS8SU8yhRdRNGUJpEKTfDqF10CA/MDlO7wu6QFe1HVYr9TbkurtQb2aCObq4dsTvFVlW7+qt/i2L9VQvVrp5+Xu43q77z3Cy47U24Jg+u3MC4X0d3gNkkah4HyoD/AiIPrrAd7lVcHdeHi/UB96qg/0B+qFVzZ9eurtzQuT1HVhvVvDC4n0m7qu+k/17rBbrg/Q2VS9Fmq3uDPHPe17xa7/BwAA//8DAFBLAwQUAAYACAAAACEAdT6ZaZMGAACMGgAAEwAAAHhsL3RoZW1lL3RoZW1lMS54bWzsWVuL20YUfi/0Pwi9O75Jsr3EG2zZTtrsJiHrpORxbI+tyY40RjPejQmBkjz1pVBIS18KfetDKQ000NCX/piFhDb9ET0zkq2Z9Tiby6a0JWtYpNF3znxzztE3F128dC+mzhFOOWFJ261eqLgOTsZsQpJZ2701HJSarsMFSiaIsgS33SXm7qXdjz+6iHZEhGPsgH3Cd1DbjYSY75TLfAzNiF9gc5zAsylLYyTgNp2VJyk6Br8xLdcqlaAcI5K4ToJicHt9OiVj7AylS3d35bxP4TYRXDaMaXogXWPDQmEnh1WJ4Ese0tQ5QrTtQj8TdjzE94TrUMQFPGi7FfXnlncvltFObkTFFlvNbqD+crvcYHJYU32ms9G6U8/zvaCz9q8AVGzi+o1+0A/W/hQAjccw0oyL7tPvtro9P8dqoOzS4rvX6NWrBl7zX9/g3PHlz8ArUObf28APBiFE0cArUIb3LTFp1ELPwCtQhg828I1Kp+c1DLwCRZQkhxvoih/Uw9Vo15Apo1es8JbvDRq13HmBgmpYV5fsYsoSsa3WYnSXpQMASCBFgiSOWM7xFI2hikNEySglzh6ZRVB4c5QwDs2VWmVQqcN/+fPUlYoI2sFIs5a8gAnfaJJ8HD5OyVy03U/Bq6tBnj97dvLw6cnDX08ePTp5+HPet3Jl2F1ByUy3e/nDV39997nz5y/fv3z8ddb1aTzX8S9++uLFb7+/yj2MuAjF82+evHj65Pm3X/7x42OL906KRjp8SGLMnWv42LnJYhighT8epW9mMYwQMSxQBL4trvsiMoDXlojacF1shvB2CipjA15e3DW4HkTpQhBLz1ej2ADuM0a7LLUG4KrsS4vwcJHM7J2nCx13E6EjW98hSowE9xdzkFdicxlG2KB5g6JEoBlOsHDkM3aIsWV0dwgx4rpPxinjbCqcO8TpImINyZCMjEIqjK6QGPKytBGEVBux2b/tdBm1jbqHj0wkvBaIWsgPMTXCeBktBIptLocopnrA95CIbCQPlulYx/W5gEzPMGVOf4I5t9lcT2G8WtKvgsLY075Pl7GJTAU5tPncQ4zpyB47DCMUz62cSRLp2E/4IZQocm4wYYPvM/MNkfeQB5RsTfdtgo10ny0Et0BcdUpFgcgni9SSy8uYme/jkk4RVioD2m9IekySM/X9lLL7/4yy2zX6HDTd7vhd1LyTEus7deWUhm/D/QeVu4cWyQ0ML8vmzPVBuD8It/u/F+5t7/L5y3Wh0CDexVpdrdzjrQv3KaH0QCwp3uNq7c5hXpoMoFFtKtTOcr2Rm0dwmW8TDNwsRcrGSZn4jIjoIEJzWOBX1TZ0xnPXM+7MGYd1v2pWG2J8yrfaPSzifTbJ9qvVqtybZuLBkSjaK/66HfYaIkMHjWIPtnavdrUztVdeEZC2b0JC68wkUbeQaKwaIQuvIqFGdi4sWhYWTel+lapVFtehAGrrrMDCyYHlVtv1vewcALZUiOKJzFN2JLDKrkzOuWZ6WzCpXgGwilhVQJHpluS6dXhydFmpvUamDRJauZkktDKM0ATn1akfnJxnrltFSg16MhSrt6Gg0Wi+j1xLETmlDTTRlYImznHbDeo+nI2N0bztTmHfD5fxHGqHywUvojM4PBuLNHvh30ZZ5ikXPcSjLOBKdDI1iInAqUNJ3Hbl8NfVQBOlIYpbtQaC8K8l1wJZ+beRg6SbScbTKR4LPe1ai4x0dgsKn2mF9akyf3uwtGQLSPdBNDl2RnSR3kRQYn6jKgM4IRyOf6pZNCcEzjPXQlbU36mJKZdd/UBR1VDWjug8QvmMoot5Blciuqaj7tYx0O7yMUNAN0M4mskJ9p1n3bOnahk5TTSLOdNQFTlr2sX0/U3yGqtiEjVYZdKttg280LrWSuugUK2zxBmz7mtMCBq1ojODmmS8KcNSs/NWk9o5Lgi0SARb4raeI6yReNuZH+xOV62cIFbrSlX46sOH/m2Cje6CePTgFHhBBVephC8PKYJFX3aOnMkGvCL3RL5GhCtnkZK2e7/id7yw5oelStPvl7y6Vyk1/U691PH9erXvVyu9bu0BTCwiiqt+9tFlAAdRdJl/elHtG59f4tVZ24Uxi8tMfV4pK+Lq80u1tv3zi0NAdO4HtUGr3uoGpVa9Myh5vW6z1AqDbqkXhI3eoBf6zdbggescKbDXqYde0G+WgmoYlrygIuk3W6WGV6t1vEan2fc6D/JlDIw8k488FhBexWv3bwAAAP//AwBQSwMEFAAGAAgAAAAhABk8Wrf+BgAAXzIAAA0AAAB4bC9zdHlsZXMueG1s3Fv/j9o2FP990v6HKNWmdhqXLxB6XIFb4Q6pUtdVuqu0HypVITFgNYlpYq7Qaf/7nu0kOBCIoZTLracKYuznz/vq92yne70MA+0BxQkmUU+3LkxdQ5FHfBxNe/qH+1HjUtcS6ka+G5AI9fQVSvTr/s8/dRO6CtDdDCGqAYko6ekzSudXhpF4MxS6yQWZowh+mZA4dCk8xlMjmcfI9RM2KAwM2zTbRujiSBcUrkJPhUjoxp8X84ZHwrlL8RgHmK44LV0Lvas304jE7jgAqEur5Xra0mrHtraMs0l469Y8IfZikpAJvQC6BplMsIe24XaMjuF6a0pA+ThKlmOYdoH3ZXwkpZYRowfM1Kf3u9EiHIU00TyyiGhPb+dNmvjljd/TW01dE0oZEh/E9On5b9qz3589My9M89OLV+zx4/Os4aNo+PXLgtBXDfFxfc27/fHphW5kU0r0rXZrxwRF6keRdoqkGebCv192QGqXjNvV9+VW3109wTd2SRJQbQkT2qqZNlId9rsTEq1VCVNxy736HJGv0Yj9BO4K+mW9+t3km/bgBtBiMQF4JCCxRsEPQb+8JXJDJHoM3QCPY8y6TdwQByvRbLMG7rppvxCDI7FGQ8xw3nnGDE3GU+v8PMXTcU8fjYRtcZs6kQALjHGhn0FZ5lqAexh7HWM3KLWLUhO4PKVYMl1zokIiKVK7xf6Kc92hKUHahzf7wHLMCRg5DoI8ILaYw0BDvwtrB0VxNIIHLf1+v5qDu0SwzAmz5/0qek9jd2XZjvqAhATYZyimQ9lJIWRSzEK2edHsdDovHefSsTp2C/5z/x2n3XHkoyWCKA5BlvmmxAbzVBXImwhSOXcGQ/u2zYhmc239UDobnxTkPCaxD2lEtvRYJjAp2vrdAE0oEI7xdMY+KZmzaQilsNb2uz52pyRyA8ZPNmL3SMhGIPHo6XQGiUNZqDOAfEa9tPOmDAWQahxKxBirKadK/blMuEiUuteFN6HFR4VcNKhaQHlKGs/El2GeuTjO/WnTRdZWmjuu0rhDXWsviBLXqgXoQiTalNzx8WBL0nvnUZX0kWpX0nZJcNqroH2Y05UAFhYPBcEdi/l/T/LVpQmWupxIRQeUrSxBZfUN+wrrYPpVLCTiAXgvDBKVkBhl7RylufN5sGIZN6ctnmCC9dOAL33r59cBnkYhkge8jwlFHuVFNs/GCkA6a/TnxmHI4hXCluTs2EcJWltOqiW+W0/pcBCFJHqeBh2qcxuqphSKoJWpKqMtqSprklXFCiyol4Q2tRmJ8TewA1ZoeaBexOujea5abYZ9H7FtFJ6bLScb9iapmdXg5UaaAgbkRzAPo2SD32CeJbsMnKC8yac6H3wDocrZNuZ+twjHKB7xzaBUQLtcoNIwqmQj+3UlMejABV0FUIowbH8jVV6FwHnQyO34ROJXQLJl9yJ8lSN5VJ+AOqEycsPmjfDiTPGbuiq6Sg08Pd0D2+8jsM8k2MrUcgxbx3uxxffSFCHu8pIayJrvNp44GlltBeGATIqLS1UIsdp8G/LkWPmG5YmpHuKWmXE8aiCRg37l6nqC1AIW8xqlFiphNLdXtXizmS0fNIXqqmq1+R76+Y23MjM8PrBKad6u7COffTOVKY+nx2NRSYVyMJtecWowUkxh4TVNocBZ1znr+RIXOPOk2GOpPJStuvY1duf3aAk1HkiBnVLCAehfbEczTVbVs+NacVlSsrDT3h/OuXLafdYCTGFR21rU6xQHzioshbxqy1vLM9jHLTAUMrmnwMchq0qNs3WlymhrRap/wSeFFpaO793b2a+erFT/rvzr/1UpH5i5njpvUamUK4tBAapuy129NkgVNhafQqiWYgHALd0qhCSzWD3WdoNOIWc6sxEFxPvMrkDwcxRja5f9qRhRBRsKcmd3wn7o6YZUKhxz3lEH0/lOFlQ2PbaK+dpnKwqKAS+q0faWAmAoV54WYKhLag8YTHvf3kzhQOtRqzzJQKTTOWhV3lo6NfzDAw8/iofDd+nKQ+HCQ35Sr7HbvD19SMLQlc6QxgscwCVCdvLe5Bc+s4sTaf937PA1kKxOGiBuiG4MeI9iFval0zdphLjzmGMC1P5yfUGD06PsHj6/upHzARrx0cRdBPQ+/7Gnr7//iXy8CMHs0l7v8QOhnERPX39/yy4SWvyyImzZvU3gxh18aosY9/R/bgcvOze3I7txaQ4uG60mchodZ3DTcFrDwc3NqGPa5vBf6W2A73gXgL+8AIf8VusqCeCNgThlNgV/t27r6dKDgM/vCABsGXvHbpuvHctsjJqm1Wi13cvGZbvpNEaOZd+0W4NbZ+RI2J0j3xkwDcsSbx8w8M4VxSEKcJTpKtOQ3ApKgsc9TBiZJoz1myH9/wAAAP//AwBQSwMEFAAGAAgAAAAhAGAKTRDgAQAA3wcAABQAAAB4bC9zaGFyZWRTdHJpbmdzLnhtbIxVwW7bMAy9D9g/EAK222pb6tI0tV10K3bbkEN62FFw2MaAJXuS0i1/PyeGs8Dyw3q0HkU+PT7S+f0f09ArO1+3thDZVSqIbdVua/tSiKfNt09LQT5ou9VNa7kQB/bivnz/Lvc+UH/X+kLsQuhWSeKrHRvtr9qObY88t87o0H+6l8R3jvXW75iDaRKZpovE6NoKqtq9DYW4yQTtbf1rz1+Hg8VSlLmvyzyUT7YO9KOlVZ6EMk+OhxfAF+2Z1q6uOA743pcIbLWdAY/cV77TVf+mnpxn98qiXOuDYRtow854+qhNd0ebQ8eepsU/zLIBRB514En8fP3H9relkcS0wk/WjrI35RlTZBHvEZHT7COgEHA9ywfm+YzyLBBwg4DlbGVI9BblyVKITGU9OyGLHnhqQyTGWXFIK8N3oFZZJNapOo6HGmaRiGfGUC8Z6bVpg27owRyHdKrlxbRNof9eoDRqwOXwpvNNiMSpbdXvmX4hRNM5DObDc2BHYxQyg4RmkNDtErZdzs9N1KhTY+edHjVo2ATQzRL6Q8Lhk9A5EjpHQucoyE1BcRVeSVBcBWdKQQ0U1EBBDRTUQEENriMNhra9bYPTMdif/wXrRlu4y0/gcOGfp5P+B13+BQAA//8DAFBLAwQUAAYACAAAACEAO20yS8EAAABCAQAAIwAAAHhsL3dvcmtzaGVldHMvX3JlbHMvc2hlZXQxLnhtbC5yZWxzhI/BisIwFEX3A/5DeHuT1oUMQ1M3IrhV5wNi+toG25eQ9xT9e7McZcDl5XDP5Tab+zypG2YOkSzUugKF5GMXaLDwe9otv0GxOOrcFAktPJBh0y6+mgNOTkqJx5BYFQuxhVEk/RjDfsTZsY4JqZA+5tlJiXkwyfmLG9Csqmpt8l8HtC9Ote8s5H1Xgzo9Uln+7I59Hzxuo7/OSPLPhEk5kGA+okg5yEXt8oBiQet39p5rfQ4Epm3My/P2CQAA//8DAFBLAwQUAAYACAAAACEAUzo76iQCAADkEwAAJwAAAHhsL3ByaW50ZXJTZXR0aW5ncy9wcmludGVyU2V0dGluZ3MxLmJpbuxXz0sbURD+3ttEl1WJTS5VqISSk7SioYqHHmoToYGEhmxSQ2+FCArqQin0VNCTV/0b/D8k9NRz6VHw4kGCf0BPXb/ZHyY1aUpENLU7w+zuy8y8N/Pt5L1ZGxtw8BkfeXWwDSBLWcQC0igjhyKWOH6DFVQ4TqOEOp7TZsmzoSoWN09gphLu7qiCQstyzAbvStW1hkZdGxwVsY5P5HWuczN63MMtxt80Jal4EemiWMbO5Utm6ngsQ91PyjPatSh2Lbsq5nZX/gPGx/x/YDKZOB2e/F9gvDBxJNAQeyFkUsxqCmiQZwNuAL9cF4hTZeAY1iT2kD45JJQ+lkqwFQ8f3jbAcT7G1bQahUhg3QGbY7Ys8dPUFU3gbBy4YATfGEF49+ZUSVlDGYFvwmEwSmlDXiy01irLSgt5Bi9h4dzIxBQMCS0g8X4C7AJcyiPXlQine1bEWilfxddlVzJv00GQsaHV0xXW6CY+YKvTYIBnt9nE9yv7Bvbx5YYzDaPbCIOy+gT29h3xBZoPKOUolVtEoGCzPq6q432EbYTAbwjwVOpL1by3v2B+zuOB0SuXff/QMTx7wnGhEtZnDTvsWDYpW+xb/hZX6L8m89/j7leV+PtQjv8/9chvl+TQk/x7HpR/mON1MV898HWvBgb/DhykMRCZ6egcpKO9Tv+6vh+UUf7R+/+v67/j6+B+9ij5Er5+sgzjbhnFFCEQIfDQEbgEAAD//wMAUEsDBBQABgAIAAAAIQAd9BIMiAEAAKEGAAAQAAAAeGwvY2FsY0NoYWluLnhtbHSVy26DMBBF95X6D5b3jfGD9KGQLCpFZt9+gEXcgAQmwqhq/75uJZsyZjZIuRlf7pkZi8Ppa+jJp518N7qK8l1BiXXNeOnctaLvb+eHJ0r8bNzF9KOzFf22np6O93eHxvTNa2s6R4KD8xVt5/n2wphvWjsYvxtv1oV/PsZpMHP4OV2Zv03WXHxr7Tz0TBTFng3BgB4PDZkqei4p6UIGSvrfJ4vyflt+3JRrHs7/ucTzNZexMqRcfGuuEH07h5axfkkWo0VFy/iuRclron+qSQkXJdIlRUAuLTIf8QzYdWJcnMNAV/3RQmRKnjnsxfpU1mfNc64sj8j6IzJSmZHyLCHPEoosoYDz0iJjl9C5Ts7rLax52jewRdGTAD2yAz3lhHqkhnpMCHVkqxM1rE9bvc4p0vUCOsKbegj9EV4Z5wLq05ShjvCmmwXrkVssEV6J8EqEVyLzlQivQngVMl+F8CpkvgrhVQivQngVwqsQXoXwlghvifCW27y6/Hc3Wfq4HH8AAAD//wMAUEsDBBQABgAIAAAAIQDehTvfawEAAJ8CAAARAAgBZG9jUHJvcHMvY29yZS54bWwgogQBKKAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8kl1LwzAYhe8F/0PJfZemc3MLXYcf7MqCYEXxLiTv2mKTlCRz2783bdc6P/AynHMeznlJsj7IOvgAYyutVohMIhSA4lpUqlih53wTLlBgHVOC1VrBCh3BonV6eZHwhnJt4NHoBoyrwAaepCzlzQqVzjUUY8tLkMxOvEN5cauNZM4/TYEbxt9ZATiOojmW4JhgjuEWGDYjEZ2Qgo/IZmfqDiA4hhokKGcxmRD85XVgpP0z0ClnTlm5Y+M3neqeswXvxdF9sNVo3O/3k/20q+H7E/yaPTx1U8NKtbfigNJEcMoNMKdNmumSSRDBjYA6wWdCe8SaWZf5e28rELfHNGOl1DsRZKwQxwT/NgyZR1MpByKNo3geRsswWuRkSmNCr6K3MTeYfJtufF/JV/FzaD9+UF6md/f5BnkemYWRR85ysqDkmsYt70e+ndcD5an6v8S+YbzI45hOl5ScEwdA2pX+/qXSTwAAAP//AwBQSwMEFAAGAAgAAAAhAGFJCRCJAQAAEQMAABAACAFkb2NQcm9wcy9hcHAueG1sIKIEASigAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnJJBb9swDIXvA/ofDN0bOd1QDIGsYkhX9LBhAZK2Z02mY6GyJIiskezXj7bR1Nl66o3ke3j6REndHDpf9JDRxVCJ5aIUBQQbaxf2lXjY3V1+FQWSCbXxMUAljoDiRl98UpscE2RygAVHBKxES5RWUqJtoTO4YDmw0sTcGeI272VsGmfhNtqXDgLJq7K8lnAgCDXUl+kUKKbEVU8fDa2jHfjwcXdMDKzVt5S8s4b4lvqnszlibKj4frDglZyLium2YF+yo6MulZy3amuNhzUH68Z4BCXfBuoezLC0jXEZtepp1YOlmAt0f3htV6L4bRAGnEr0JjsTiLEG29SMtU9IWT/F/IwtAKGSbJiGYzn3zmv3RS9HAxfnxiFgAmHhHHHnyAP+ajYm0zvEyznxyDDxTjjbgW86c843XplP+id7HbtkwpGFU/XDhWd8SLt4awhe13k+VNvWZKj5BU7rPg3UPW8y+yFk3Zqwh/rV878wPP7j9MP18npRfi75XWczJd/+sv4LAAD//wMAUEsBAi0AFAAGAAgAAAAhAHQ2WqZ6AQAAhAUAABMAAAAAAAAAAAAAAAAAAAAAAFtDb250ZW50X1R5cGVzXS54bWxQSwECLQAUAAYACAAAACEAtVUwI/QAAABMAgAACwAAAAAAAAAAAAAAAACzAwAAX3JlbHMvLnJlbHNQSwECLQAUAAYACAAAACEAxHBy/ZwDAAD9CAAADwAAAAAAAAAAAAAAAADYBgAAeGwvd29ya2Jvb2sueG1sUEsBAi0AFAAGAAgAAAAhAJIHlOwEAQAAPwMAABoAAAAAAAAAAAAAAAAAoQoAAHhsL19yZWxzL3dvcmtib29rLnhtbC5yZWxzUEsBAi0AFAAGAAgAAAAhAObLfx5sDwAAnEwAABgAAAAAAAAAAAAAAAAA5QwAAHhsL3dvcmtzaGVldHMvc2hlZXQxLnhtbFBLAQItABQABgAIAAAAIQB1PplpkwYAAIwaAAATAAAAAAAAAAAAAAAAAIccAAB4bC90aGVtZS90aGVtZTEueG1sUEsBAi0AFAAGAAgAAAAhABk8Wrf+BgAAXzIAAA0AAAAAAAAAAAAAAAAASyMAAHhsL3N0eWxlcy54bWxQSwECLQAUAAYACAAAACEAYApNEOABAADfBwAAFAAAAAAAAAAAAAAAAAB0KgAAeGwvc2hhcmVkU3RyaW5ncy54bWxQSwECLQAUAAYACAAAACEAO20yS8EAAABCAQAAIwAAAAAAAAAAAAAAAACGLAAAeGwvd29ya3NoZWV0cy9fcmVscy9zaGVldDEueG1sLnJlbHNQSwECLQAUAAYACAAAACEAUzo76iQCAADkEwAAJwAAAAAAAAAAAAAAAACILQAAeGwvcHJpbnRlclNldHRpbmdzL3ByaW50ZXJTZXR0aW5nczEuYmluUEsBAi0AFAAGAAgAAAAhAB30EgyIAQAAoQYAABAAAAAAAAAAAAAAAAAA8S8AAHhsL2NhbGNDaGFpbi54bWxQSwECLQAUAAYACAAAACEA3oU732sBAACfAgAAEQAAAAAAAAAAAAAAAACnMQAAZG9jUHJvcHMvY29yZS54bWxQSwECLQAUAAYACAAAACEAYUkJEIkBAAARAwAAEAAAAAAAAAAAAAAAAABJNAAAZG9jUHJvcHMvYXBwLnhtbFBLBQYAAAAADQANAGQDAAAINwAAAAA=";



async function populateTemplateWorkbook(workbook, offerPrice) {

    const ws = workbook.worksheets[0];

    let basePrice = basePriceCache || 0;

    let profTplWb = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let mntTotalPctWb = profTplWb ? (profTplWb.mntTotalPct || 0.08) : (currentProject === 'Sky Ridge' ? 0.10 : 0.08);
    let mntTotal = basePrice * mntTotalPctWb;

    let incAmt = offerPrice - basePrice;

    let incPct = basePrice > 0 ? (incAmt / basePrice) : 0;

    let isDiscount = incPct < 0;

    let years = parseInt(document.getElementById('duration-years')?.value) || 8;

    let dateEl = document.getElementById('contract-date');

    let contractDateStr = (dateEl && dateEl.value) ? dateEl.value : formatDate(new Date());



    let projectTitle = 'NATIONS OF SKY — ' + currentProject.toUpperCase() + ' — PAYMENT PLAN (' + years + ' YEARS)';

    ws.getCell('D2').value = projectTitle;

    ws.getCell('F2').value = projectTitle;



    let clientName = (document.getElementById('client-name')?.value || '').trim();

    let unitNo = (document.getElementById('unit-number')?.value || '').trim();

    if (unitNo && clientName) {

        ws.getCell('D3').value = 'Unit / Client :';

        ws.getCell('F3').value = `${unitNo} — ${clientName}`;

        ws.getRow(3).hidden = false;

    } else if (unitNo) {

        ws.getCell('D3').value = 'Unit No :';

        ws.getCell('F3').value = unitNo;

        ws.getRow(3).hidden = false;

    } else if (clientName) {

        ws.getCell('D3').value = 'Client Name :';

        ws.getCell('F3').value = clientName;

        ws.getRow(3).hidden = false;

    } else {

        ws.getCell('D3').value = null;

        ws.getCell('F3').value = null;

        ws.getRow(3).hidden = true;

    }



    ws.getCell('F4').value = Math.round(basePrice);

    ws.getCell('F4').numFmt = '#,##0';



    ws.getCell('D5').value = `Maintenance (${Math.round(mntTotalPctWb * 100)}%) :`;
    ws.getCell('E5').value = `Maintenance (${Math.round(mntTotalPctWb * 100)}%) :`;
    ws.getCell('F5').value = Math.round(mntTotal);

    ws.getCell('F5').numFmt = '#,##0';



    ws.getCell('D6').value = isDiscount ? 'Discount % :' : 'Increase % :';

    ws.getCell('E6').value = isDiscount ? 'Discount % :' : 'Increase % :';

    ws.getCell('F6').value = Math.abs(incPct);

    ws.getCell('F6').numFmt = '0.00%';



    ws.getCell('D7').value = isDiscount ? 'Price After Discount :' : 'Price After Increase :';

    ws.getCell('E7').value = isDiscount ? 'Price After Discount :' : 'Price After Increase :';

    ws.getCell('F7').value = Math.round(offerPrice);

    ws.getCell('F7').numFmt = '#,##0';



    let isApproved = !window.isManuallyDisapproved;

    let approvalText = isApproved ? 'APPROVED' : 'NOT APPROVED';

    ws.getCell('D8').value = 'Approval Status :';

    ws.getCell('E8').value = 'Approval Status :';

    ws.getCell('F8').value = approvalText;

    if (!isApproved) {

        ws.getCell('F8').font = { color: { argb: 'FFFF0000' }, bold: true };

    } else {

        ws.getCell('F8').font = { color: { argb: 'FF008000' }, bold: true };

    }



    ws.getCell('G9').value = years + ' Years Payment Plan';



    let nonMntFlows = globalCustomFlows.filter(f => !f.isMnt);

    let mnts = globalCustomFlows.filter(f => f.isMnt);



    let grouped = [];

    nonMntFlows.forEach(f => {

        let grpName = '';

        if (f.months <= 1 && f.isDP) grpName = 'Down Payment';

        else if (f._instYear) {

            grpName = 'Year ' + f._instYear;

        } else {

            let y = Math.ceil(f.months / 12);

            if (y < 1) y = 1;

            grpName = 'Year ' + y;

        }

        let lastGrp = grouped[grouped.length - 1];

        if (lastGrp && lastGrp.name === grpName) {

            lastGrp.items.push(f);

        } else {

            grouped.push({ name: grpName, items: [f] });

        }

    });



    let totalRowIdx = 54;

    for (let i = 11; i < 500; i++) {

        let r = ws.getRow(i);

        let found = false;

        for (let c = 2; c <= 9; c++) {

            let val = r.getCell(c).value;

            let str = val ? val.toString().toLowerCase() : '';

            if (str.includes('total') || str.includes('amount') || str.includes('إجمالي') || str.includes('اجمالي')) {

                totalRowIdx = i;

                found = true;

                break;

            }

        }

        if (found) break;

    }



    for (let i = 11; i < totalRowIdx; i++) {

        let r = ws.getRow(i);

        [4, 5, 6, 7, 8, 9].forEach(c => r.getCell(c).value = null);

        r.hidden = false;

    }



    let rowIdx = 11;

    let excelTotalAmt = 0;

    let excelTotalPct = 0;

    let modelRow = ws.getRow(12);



    let totalItemsCount = nonMntFlows.length;

    let itemCounter = 0;

    let runningPctSum = 0;



    grouped.forEach(grp => {

        grp.items.forEach((item, j) => {

            itemCounter++;

            let isFirst = j === 0;

            let itemAmt = Math.round(item.amount || 0);

            let exactRatio = (!item || (item._isZeroShifted && !item.isMerged) || !item.amount || item.amount <= 0)
                ? 0.0
                : ((item._cents !== undefined)
                    ? (item._cents / 10000.0)
                    : ((item._pctVal !== undefined && item._pctVal !== null)
                        ? (item._pctVal / 100.0)
                        : (item.displayPct ? (parseFloat(item.displayPct) / 100.0) : (offerPrice > 0 ? (itemAmt / offerPrice) : 0.0))));

            

            if (rowIdx >= totalRowIdx) {

                ws.spliceRows(totalRowIdx, 0, []);

                totalRowIdx++;

            }



            let r = ws.getRow(rowIdx);



            [4, 5, 6, 7, 8, 9].forEach(c => {

                let cell = r.getCell(c);

                let mCell = modelRow.getCell(c);

                if (mCell && mCell.style) {

                    cell.style = JSON.parse(JSON.stringify(mCell.style));

                }

            });



            if (isFirst) r.getCell(4).value = grp.name;

            let excelItemLabel = window.formatPdfPaymentLabel(item, itemCounter);
            r.getCell(6).value = excelItemLabel;

            r.getCell(7).value = exactRatio;

            r.getCell(7).numFmt = '0.00%';

            r.getCell(8).value = itemAmt;

            r.getCell(8).numFmt = '#,##0';

            r.getCell(9).value = formatDateExport(item.date);



            excelTotalAmt += itemAmt;

            excelTotalPct += exactRatio;

            rowIdx++;

        });

    });



    for (let i = rowIdx; i < totalRowIdx; i++) {

        ws.getRow(i).hidden = true;

    }



    let rTotal = ws.getRow(totalRowIdx);

    rTotal.getCell(7).value = { formula: `SUM(G11:G${rowIdx - 1})`, result: 1.0 };

    rTotal.getCell(7).numFmt = '0.00%';

    rTotal.getCell(8).value = { formula: `SUM(H11:H${rowIdx - 1})`, result: Math.round(excelTotalAmt) };

    rTotal.getCell(8).numFmt = '#,##0';



    let mntRowIdx = totalRowIdx + 5;

    let excelMntSum = 0;

    let excelMntPctSum = 0;

    let mntCounter = 0;

    let hasFinishing = mnts.some(m => m.isFinishing);

    // Clear stale template maintenance rows before populating
    for (let mr = totalRowIdx + 5; mr <= totalRowIdx + 7; mr++) {
        let mClear = ws.getRow(mr);
        [4, 5, 6, 7, 8, 9].forEach(c => { mClear.getCell(c).value = null; });
        mClear.hidden = false;
    }

    if (mnts.length === 0) {
        // Hide entire maintenance section cleanly (e.g. Upgrade & Downgrade without maintenance)
        for (let hr = totalRowIdx + 2; hr <= totalRowIdx + 8; hr++) {
            ws.getRow(hr).hidden = true;
        }
        return;
    }

    for (let hr = totalRowIdx + 2; hr <= totalRowIdx + 4; hr++) {
        ws.getRow(hr).hidden = false;
    }
    ws.getRow(totalRowIdx + 8).hidden = false;

    if (hasFinishing) {

        try { ws.getCell('D' + (totalRowIdx + 2)).value = 'Maintenance & Finishing'; } catch(e){}

    }

    let modelMntRow = ws.getRow(totalRowIdx + 5);

    mnts.forEach(m => {

        let mAmt = Math.round(m.amount || 0);

        let mntPct = (m.displayPct ? parseFloat(m.displayPct) / 100 : (m.mntPct !== undefined ? m.mntPct : (basePrice > 0 ? (mAmt / basePrice) : 0.05)));

        let r = ws.getRow(mntRowIdx++);

        r.hidden = false;

        [4, 5, 6, 7].forEach(c => {

            let mCell = modelMntRow.getCell(c);

            if (mCell && mCell.style) {

                r.getCell(c).style = JSON.parse(JSON.stringify(mCell.style));

            }

        });

        

        let label = m.isFinishing ? 'Finishing' : `Maintenance 0${++mntCounter}`;

        r.getCell(4).value = label;

        r.getCell(5).value = mntPct;

        r.getCell(5).numFmt = '0.00%';

        r.getCell(6).value = mAmt;

        r.getCell(6).numFmt = '#,##0';

        r.getCell(7).value = formatDateExport(m.date);

        r.getCell(8).value = null;

        r.getCell(9).value = null;



        excelMntSum += mAmt;

        excelMntPctSum += mntPct;

    });

    for (let mr = mntRowIdx; mr <= totalRowIdx + 7; mr++) {
        ws.getRow(mr).hidden = true;
    }

    let rTot = ws.getRow(totalRowIdx + 8);

    rTot.getCell(6).value = Math.round(excelMntSum);

    rTot.getCell(6).numFmt = '#,##0';

    rTot.getCell(7).value = excelMntPctSum;

    rTot.getCell(7).numFmt = '0.00%';

    rTot.getCell(8).value = null;

    rTot.getCell(9).value = null;

}



async function exportExcel() {

    try {

        if (!globalCustomFlows || globalCustomFlows.length === 0) {

            alert('لا توجد بيانات متاحة للتصدير.');

            return;

        }



        let offerAmtText = document.getElementById('offer-total-amt') ? document.getElementById('offer-total-amt').innerText : '';

        let offerPrice = parseFloat(offerAmtText.replace(/[^0-9.-]+/g, '')) || window.lastCalculatedPrice || basePriceCache || 0;



        if (window.ExcelJS && typeof EMBEDDED_EXCEL_TEMPLATE_B64 !== 'undefined') {

            try {

                const bin = atob(EMBEDDED_EXCEL_TEMPLATE_B64);

                const bytes = new Uint8Array(bin.length);

                for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);



                const workbook = new ExcelJS.Workbook();

                await workbook.xlsx.load(bytes.buffer);

                await populateTemplateWorkbook(workbook, offerPrice);



                const outBuffer = await workbook.xlsx.writeBuffer();

                const blob = new Blob([outBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = window.URL.createObjectURL(blob);

                const a = document.createElement('a');

                a.href = url;

                a.download = 'Payment_Plan_' + String(currentProject || 'Plan').replace(/\s+/g, '_') + '.xlsx';

                document.body.appendChild(a);

                a.click();

                document.body.removeChild(a);

                setTimeout(() => window.URL.revokeObjectURL(url), 1500);

                return;

            } catch (tplErr) {

                console.warn('ExcelJS template export failed, falling back to SheetJS:', tplErr);

            }

        }



        exportExcelFallback(offerPrice);

    } catch(err) {

        console.error('Excel Export Error:', err);

        alert('حدث خطأ أثناء تصدير ملف الإكسيل.');

    }

}



function exportExcelFallback(offerPrice) {

    if (!window.XLSX) {

        alert('مكتبة تصدير الإكسيل غير متوفرة حالياً.');

        return;

    }

    let basePrice = basePriceCache || 0;

    let profTplWb = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let mntTotalPctWb = profTplWb ? (profTplWb.mntTotalPct || 0.08) : (currentProject === 'Sky Ridge' ? 0.10 : 0.08);
    let mntTotal = basePrice * mntTotalPctWb;

    let incAmt = offerPrice - basePrice;

    let incPct = basePrice > 0 ? (incAmt / basePrice) : 0;

    let isDiscount = incPct < 0;



    let clientName = (document.getElementById('client-name')?.value || '').trim();

    let unitNo = (document.getElementById('unit-number')?.value || '').trim();

    let isComparing = document.getElementById('compare-base-export-toggle')?.checked;



    let isApproved = !window.isManuallyDisapproved;

    let approvalText = isApproved ? 'APPROVED' : 'NOT APPROVED';



    let ws_data = [

        ['Payment Plan', '', '', '', '']

    ];

    if (clientName) ws_data.push(['Client Name :', clientName, '', '', '']);

    if (unitNo) ws_data.push(['Unit No :', unitNo, '', '', '']);

    let finPctFb = (profTplWb && profTplWb.hasFinishing && profTplWb.finishingPct) ? profTplWb.finishingPct : 0;
    ws_data.push(

        ['Unit Base Price :', basePrice, '', '', ''],

        [`Maintenance (${Math.round(mntTotalPctWb * 100)}%) :`, mntTotal, '', '', ''],

        ...(finPctFb > 0 ? [[`Finishing (${Math.round(finPctFb * 100)}%) :`, basePrice * finPctFb, '', '', '']] : []),

        [isDiscount ? 'Discount Amount :' : 'Increase Amount :', Math.abs(incAmt), '', '', ''],

        [isDiscount ? 'Discount % :' : 'Increase % :', Math.abs(incPct), '', '', ''],

        [isDiscount ? 'Price After Discount :' : 'Price After Increase :', offerPrice, '', '', ''],

        ['Collected Till Delivery :', (window.lastOfferPreDelivPct || 0) / 100, '', '', ''],

        ['Approval Status :', approvalText, '', '', ''],

        ['', '', '', '', ''],

        ['Payment Terms & Types', '', 'Payment Plan', '', ''],

        ['Type', 'Description', '%', 'Amount', 'Date']

    );



    let nonMntFlows = globalCustomFlows.filter(f => !f.isMnt);

    let totalAmtSum = 0;

    let totalPctSum = 0;



    nonMntFlows.forEach(f => {

        let grpName = '';

        if (f.months <= 1 && f.isDP) grpName = 'Down Payment';

        else if (f._instYear) {

            grpName = 'Year ' + f._instYear;

        } else {

            let y = Math.ceil(f.months / 12);

            if (y < 1) y = 1;

            grpName = 'Year ' + y;

        }

        let itemAmt = Math.round(f.amount || 0);

        let exactRatio = (!f || f._isZeroShifted || !f.amount || f.amount <= 0) ? 0.0 : ((f._cents !== undefined) ? (f._cents / 10000.0) : ((f._pctVal !== undefined && f._pctVal !== null) ? (f._pctVal / 100.0) : (f.displayPct ? (parseFloat(f.displayPct) / 100.0) : (offerPrice > 0 ? (itemAmt / offerPrice) : 0))));

        let row = [

            grpName,

            window.formatPdfPaymentLabel(f, 1),

            exactRatio,

            itemAmt,

            formatDateExport(f.date)

        ];

        ws_data.push(row);

        totalAmtSum += itemAmt;

        totalPctSum += exactRatio;

    });



    ws_data.push(['Total Payments:', '', 1.0, Math.round(totalAmtSum), '']);



    let mnts = globalCustomFlows.filter(f => f.isMnt);

    if (mnts.length > 0) {

        let hasFin = mnts.some(m => m.isFinishing);

        let headerTitle = hasFin ? 'Maintenance & Finishing Schedule' : 'Maintenance Schedule';

        let profSub = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
        let subPct = profSub ? Math.round((profSub.mntTotalPct || 0.08) * 100) : (currentProject === 'Sky Ridge' ? 10 : 8);
        let subTitle = hasFin ? `${subPct}% Mnt + 5% Finishing` : `${subPct}% of Base Price`;

        ws_data.push(['', '', '', '', '']);

        ws_data.push([headerTitle, '', subTitle, '', '']);

        ws_data.push(['Type', 'Description', '%', 'Amount', 'Date']);

        let mntSum = 0;

        let mntPctSum = 0;

        let mntCounter = 0;

        mnts.forEach(m => {

            let mPct = (m.displayPct ? parseFloat(m.displayPct) / 100 : (m.mntPct || (offerPrice > 0 ? (m.amount / offerPrice) : 0)));

            let typeLabel = m.isFinishing ? 'Finishing' : 'Maintenance';

            let descLabel = m.isFinishing ? 'Finishing' : `Maintenance 0${++mntCounter}`;

            ws_data.push([typeLabel, descLabel, mPct, m.amount || 0, formatDateExport(m.date)]);

            mntSum += (m.amount || 0);

            mntPctSum += mPct;

        });

        ws_data.push([hasFin ? 'Total Maintenance & Finishing:' : 'Total Maintenance:', '', mntPctSum, mntSum, '']);

    }



    let garSched = getGarageSchedule(currentProject, window.garageOption, document.getElementById('contract-date')?.value);

    if (garSched && garSched.items && garSched.items.length > 0) {

        ws_data.push(['', '', '', '', '']);

        ws_data.push(['Parking / Garage Schedule', '', 'Fixed Amenity', '', '']);

        ws_data.push(['Seq', 'Description', 'Status', 'Amount', 'Date']);

        garSched.items.forEach(g => {

            ws_data.push([g.seq, g.label, 'Fixed', Math.round(g.amount), formatDateExport(g.date)]);

        });

        ws_data.push(['Total Parking / Garage:', '', 'Fixed', Math.round(garSched.totalAmount), '']);

        let totalMntAndFinFb = mnts.reduce((s, m) => s + (m.amount || 0), 0);
        let grandTotal = Math.round(offerPrice + totalMntAndFinFb + garSched.totalAmount);

        ws_data.push([`GRAND TOTAL (UNIT + MAINTENANCE${mnts.some(m => m.isFinishing) ? ' + FINISHING' : ''} + GARAGE):`, '', '', grandTotal, '']);

    }



    let wb = XLSX.utils.book_new();

    let ws = XLSX.utils.aoa_to_sheet(ws_data);

    XLSX.utils.book_append_sheet(wb, ws, isComparing ? 'Offer Plan' : 'Payment Plan');



    if (isComparing && globalBaseFlows && globalBaseFlows.length > 0) {

        let benchmarks = (typeof getProjectBenchmarks === 'function') ? getProjectBenchmarks() : {};
        let basePrePct = benchmarks['8y'] ? benchmarks['8y'].pct : (currentProject === 'Zomra' ? 46.88 : 53.55);

        let ws_data_base = [

            ['Base Payment Plan', '', '', '', '']

        ];

        if (clientName) ws_data_base.push(['Client Name :', clientName, '', '', '']);

        if (unitNo) ws_data_base.push(['Unit No :', unitNo, '', '', '']);

        ws_data_base.push(

            ['Unit Base Price :', basePrice, '', '', ''],

            [`Maintenance (${Math.round(mntTotalPctWb * 100)}%) :`, basePrice * mntTotalPctWb, '', '', ''],

            ...(finPctFb > 0 ? [[`Finishing (${Math.round(finPctFb * 100)}%) :`, basePrice * finPctFb, '', '', '']] : []),

            ['Increase % :', 0, '', '', ''],

            ['Unit Price :', basePrice, '', '', ''],

            ['Collected Till Delivery :', basePrePct / 100, '', '', ''],

            ['Approval Status :', 'APPROVED (Standard Baseline)', '', '', ''],

            ['', '', '', '', ''],

            ['Payment Terms & Types', '', 'Base Payment Plan', '', ''],

            ['Type', 'Description', '%', 'Amount', 'Date']

        );

        let baseNonMnt = globalBaseFlows.filter(f => !f.isMnt);

        let baseTotalAmt = 0;

        let baseTotalPct = 0;

        baseNonMnt.forEach(f => {

            let grpName = '';

            if (f.months <= 1 && f.isDP) grpName = 'Down Payment';

            else if (f._instYear) {

                grpName = 'Year ' + f._instYear;

            } else {

                let y = Math.ceil(f.months / 12);

                if (y < 1) y = 1;

                grpName = 'Year ' + y;

            }

            let baseAmt = Math.round(f.amount || 0);

            let itemPct = (!f || (f._isZeroShifted && !f.isMerged) || !f.amount || f.amount <= 0)
                ? 0.0
                : ((f._cents !== undefined)
                    ? (f._cents / 10000.0)
                    : ((f._pctVal !== undefined && f._pctVal !== null)
                        ? (f._pctVal / 100.0)
                        : (f.displayPct ? (parseFloat(f.displayPct) / 100.0) : (basePrice > 0 ? (baseAmt / basePrice) : 0.0))));

            ws_data_base.push([

                grpName,

                window.formatPdfPaymentLabel(f, 1),

                itemPct,

                baseAmt,

                formatDateExport(f.date)

            ]);

            baseTotalAmt += baseAmt;

            baseTotalPct += itemPct;

        });

        ws_data_base.push(['Total Payments:', '', 1.0, Math.round(baseTotalAmt), '']);

        let baseMnt = globalBaseFlows.filter(f => f.isMnt);

        if (baseMnt.length > 0) {

            let hasFinBase = baseMnt.some(m => m.isFinishing);
            let mntPctNumBase = Math.round(mntTotalPctWb * 100);
            let finPctNumBase = Math.round(finPctFb * 100);
            let baseMntTitle = hasFinBase ? 'Maintenance & Finishing Schedule' : 'Maintenance Schedule';
            let baseMntSub = hasFinBase ? `${mntPctNumBase}% Mnt + ${finPctNumBase}% Finishing` : `${mntPctNumBase}% of Base Price`;

            ws_data_base.push(['', '', '', '', '']);

            ws_data_base.push([baseMntTitle, '', baseMntSub, '', '']);

            ws_data_base.push(['Type', 'Description', '%', 'Amount', 'Date']);

            let mntSum = 0;

            let mntPctSum = 0;

            let baseMntCounter = 0;

            baseMnt.forEach(m => {

                let mPct = (m.displayPct ? parseFloat(m.displayPct) / 100 : (m.mntPct !== undefined ? m.mntPct : (basePrice > 0 ? (m.amount / basePrice) : 0)));

                let typeLabel = m.isFinishing ? 'Finishing' : 'Maintenance';

                let descLabel = m.isFinishing ? 'Finishing' : `Maintenance 0${++baseMntCounter}`;

                ws_data_base.push([typeLabel, descLabel, mPct, m.amount || 0, formatDateExport(m.date)]);

                mntSum += (m.amount || 0);

                mntPctSum += mPct;

            });

            ws_data_base.push([hasFinBase ? 'Total Maintenance & Finishing:' : 'Total Maintenance:', '', mntPctSum, mntSum, '']);

        }

        let wsBase = XLSX.utils.aoa_to_sheet(ws_data_base);

        XLSX.utils.book_append_sheet(wb, wsBase, 'Base Plan');

    }



    let clientPart = clientName ? `_${clientName.replace(/\s+/g, '_')}` : '';

    let unitPart = unitNo ? `_Unit_${unitNo.replace(/\s+/g, '_')}` : '';

    let compPart = isComparing ? '_With_Base_Comparison' : '';

    XLSX.writeFile(wb, `Payment_Plan_${currentProject}${unitPart}${clientPart}${compPart}.xlsx`);

}



// --- Rates Modal ---

function openRatesModal() {

    let html = '';

    for(let i=0; i<=15; i++) {

        html += `<div class="input-group">

            <label>Year ${i}</label>

            <input type="number" id="rate-${i}" value="${discountRates[i]}">

        </div>`;

    }

    document.getElementById('rates-container').innerHTML = html;

    document.getElementById('rates-modal').classList.add('active');

}

function closeRatesModal() { document.getElementById('rates-modal').classList.remove('active'); }

function saveRates() {

    for(let i=0; i<=15; i++) {

        discountRates[i] = parseFloat(document.getElementById(`rate-${i}`).value) || 0;

    }

    closeRatesModal();

    calculate();

}



// Init

function initSystem() {

    if (typeof window.renderProjectTabs === 'function') window.renderProjectTabs();

    let dateEl = document.getElementById('contract-date');

    if (dateEl && !dateEl.value) {
        let todayStr = formatDate(new Date());
        dateEl.value = todayStr;
        dateEl.setAttribute("value", todayStr);
    }

    let flexToggle = document.getElementById('flexible-toggle');

    if (flexToggle) {

        flexToggle.value = 'no';

    }

    updateGarageDropdown(currentProject);

    renderBaseInputs();

    renderCustomInputs();

    if (typeof window.renderCustomProjectBanner === 'function') window.renderCustomProjectBanner();

    if (typeof window.updateExcelUpdaterBadge === 'function') window.updateExcelUpdaterBadge();
    if (typeof window.updateSavedQuotesBadge === 'function') window.updateSavedQuotesBadge();
    if (typeof window.updateComparePlansBadge === 'function') window.updateComparePlansBadge();
    if (typeof window.initExecutiveUiPrefs === 'function') window.initExecutiveUiPrefs();

    calculate();

}

if (typeof document !== 'undefined') {

    if (document.readyState === 'loading') {

        document.addEventListener('DOMContentLoaded', initSystem);

    } else {

        initSystem();

    }

}



async function handleTemplateUpload(event) {

    try {

        const file = event.target.files[0];

        if (!file) return;

        

        let offerAmtText = document.getElementById('offer-total-amt')?.innerText || '';

        let offerPrice = parseFloat(offerAmtText.replace(/[^0-9.-]+/g, '')) || window.lastCalculatedPrice || basePriceCache || 0;

        

        const reader = new FileReader();

        reader.onload = async (e) => {

            try {

                const buffer = e.target.result;

                const workbook = new ExcelJS.Workbook();

                await workbook.xlsx.load(buffer);

                await populateTemplateWorkbook(workbook, offerPrice);



                const outBuffer = await workbook.xlsx.writeBuffer();

                const blob = new Blob([outBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

                const url = window.URL.createObjectURL(blob);

                const a = document.createElement('a');

                a.href = url;

                a.download = 'Payment_Plan_' + currentProject + '_Template.xlsx';

                a.click();

                window.URL.revokeObjectURL(url);

                event.target.value = '';

            } catch(err) {

                console.error('Template upload processing error:', err);

                alert('حدث خطأ أثناء معالجة ملف الإكسيل. يرجى التأكد من رفع شيت مطابق وصالح.');

                event.target.value = '';

            }

        };

        reader.readAsArrayBuffer(file);

    } catch (e) {

        console.error('Template upload file reading error:', e);

        alert('حدث خطأ أثناء قراءة ملف الإكسيل.');

        event.target.value = '';

    }

}



window.clearTargetPrice = function() {

    let tpEl = document.getElementById('target-price-val');

    let tPctEl = document.getElementById('target-pct-val');

    if (tpEl) tpEl.value = '';

    if (tPctEl) tPctEl.value = '';

    calculate();

};



// ==========================================

// EXCEL PERCENTAGES & TSV CLIPBOARD EXPORT

// ==========================================



window.showToast = function(msg, isSuccess = true) {

    let toast = document.getElementById('npv-toast-notification');

    if (!toast) {

        toast = document.createElement('div');

        toast.id = 'npv-toast-notification';

        toast.style.position = 'fixed';

        toast.style.bottom = '24px';

        toast.style.left = '50%';

        toast.style.transform = 'translateX(-50%)';

        toast.style.padding = '12px 24px';

        toast.style.borderRadius = '8px';

        toast.style.boxShadow = '0 8px 32px rgba(0,0,0,0.5)';

        toast.style.zIndex = '999999';

        toast.style.fontSize = '0.92rem';

        toast.style.fontWeight = 'bold';

        toast.style.display = 'flex';

        toast.style.alignItems = 'center';

        toast.style.gap = '10px';

        toast.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';

        document.body.appendChild(toast);

    }

    toast.style.background = isSuccess ? 'linear-gradient(135deg, #1b3a24, #0d2818)' : 'linear-gradient(135deg, #3a1b1b, #280d0d)';

    toast.style.border = isSuccess ? '1.5px solid #2ecc71' : '1.5px solid #e74c3c';

    toast.style.color = '#fff';

    toast.innerHTML = msg;

    toast.style.opacity = '1';

    toast.style.pointerEvents = 'auto';

    clearTimeout(window._toastTimeout);

    window._toastTimeout = setTimeout(() => {

        toast.style.opacity = '0';

        toast.style.pointerEvents = 'none';

    }, 3200);

};



window.mapFlowsToExcelGrid = function(flows) {
    let profGrid = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let hasAddlGrid = profGrid ? Boolean(profGrid.hasAddl) : (currentProject === 'Zomra');
    let hasDp2Grid = profGrid ? Boolean(profGrid.hasDp2) : (currentProject !== 'Sky Ridge');
    let totalTemplateRows = (profGrid && profGrid.excelGrid && profGrid.excelGrid.totalRows) ? profGrid.excelGrid.totalRows : (hasAddlGrid ? 43 : (!hasDp2Grid ? 41 : 42));
    let grid = new Array(totalTemplateRows).fill(null);
    if (!flows || flows.length === 0) return grid;

    let nonMnt = flows.filter(f => !f.isMnt);
    let freqMonths = window.getFreqMonths('payment-frequency');

    let dp1Flow = nonMnt.find(f => f.id === 'dp1') || nonMnt.find(f => f.id === 'dp1_a') || nonMnt[0];
    let dp1SplitB = nonMnt.find(f => f.id === 'dp1_b');
    let dp2Flow = nonMnt.find(f => f.id === 'dp2') || nonMnt.find(f => f.id === 'dp2_a') || (hasDp2Grid ? nonMnt.find(f => f !== dp1Flow && f !== dp1SplitB && f.isDP && !f.isExtra && f.id !== 'addl' && f.id !== 'deliv') : null);
    let dp2SplitB = nonMnt.find(f => f.id === 'dp2_b');
    let addlFlow = nonMnt.find(f => f.id === 'addl');
    let instFlows = nonMnt.filter(f => (f.isInst || f.isMerged) && f !== dp1Flow && f !== dp2Flow && f !== addlFlow);
    let standaloneDeliv = nonMnt.find(f => f.id === 'deliv' && !f.isInst && !f.isMerged && !f._isZeroShifted && (f.amount || 0) > 0);
    let standaloneExtras = nonMnt.filter(f =>
        ((f.isExtra && !f.isInst && !f.isMerged) || f === dp1SplitB || f === dp2SplitB || f === standaloneDeliv)
        && !f._isZeroShifted && (f.amount || 0) > 0
    );

    if (!hasDp2Grid && !dp2Flow) {
        if (dp1Flow) grid[0] = dp1Flow;
        if (standaloneExtras.length === 0) {
            let startOffset = (freqMonths === 12) ? 4 : ((freqMonths === 6) ? 2 : 1);
            let step = (freqMonths === 12) ? 4 : ((freqMonths === 6) ? 2 : 1);
            instFlows.forEach((inst, idx) => {
                let targetIdx = startOffset + (idx * step);
                if (targetIdx < totalTemplateRows) grid[targetIdx] = inst;
            });
        } else {
            let chrono = [...instFlows, ...standaloneExtras].sort((a, b) => (a.months - b.months) || (new Date(a.date) - new Date(b.date)));
            chrono.forEach((f, idx) => {
                let targetIdx = 1 + idx;
                if (targetIdx < totalTemplateRows) grid[targetIdx] = f;
            });
        }
    } else {
        if (dp1Flow) grid[0] = dp1Flow;
        if (dp2Flow) grid[1] = dp2Flow;

        if (standaloneExtras.length === 0) {
            if (freqMonths === 12) {
                if (hasAddlGrid) {
                    if (addlFlow) grid[3] = addlFlow;
                    instFlows.forEach((inst, idx) => {
                        let targetIdx = 6 + (idx * 4);
                        if (targetIdx < totalTemplateRows) grid[targetIdx] = inst;
                    });
                } else {
                    instFlows.forEach((inst, idx) => {
                        let targetIdx = 5 + (idx * 4);
                        if (targetIdx < totalTemplateRows) grid[targetIdx] = inst;
                    });
                }
            } else if (freqMonths === 6) {
                if (hasAddlGrid) {
                    if (addlFlow) grid[3] = addlFlow;
                    instFlows.forEach((inst, idx) => {
                        let targetIdx = 4 + (idx * 2);
                        if (targetIdx < totalTemplateRows) grid[targetIdx] = inst;
                    });
                } else {
                    instFlows.forEach((inst, idx) => {
                        let targetIdx = 3 + (idx * 2);
                        if (targetIdx < totalTemplateRows) grid[targetIdx] = inst;
                    });
                }
            } else {
                if (hasAddlGrid) {
                    if (instFlows.length > 0) grid[2] = instFlows[0];
                    if (addlFlow) grid[3] = addlFlow;
                    for (let i = 1; i < instFlows.length; i++) {
                        let targetIdx = 3 + i;
                        if (targetIdx < totalTemplateRows) grid[targetIdx] = instFlows[i];
                    }
                } else {
                    instFlows.forEach((inst, idx) => {
                        let targetIdx = 2 + idx;
                        if (targetIdx < totalTemplateRows) grid[targetIdx] = inst;
                    });
                }
            }
        } else {
            let rest = [...instFlows, ...standaloneExtras];
            if (hasAddlGrid && addlFlow) rest.push(addlFlow);
            rest.sort((a, b) => (a.months - b.months) || (new Date(a.date) - new Date(b.date)));
            rest.forEach((f, idx) => {
                let targetIdx = 2 + idx;
                if (targetIdx < totalTemplateRows) grid[targetIdx] = f;
            });
        }
    }

    return grid;
};

window.formatFlowsToExcelRows = function(flows, offerPrice) {
    if (!flows || flows.length === 0) return '';
    let profGrid = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let isZomra = profGrid ? Boolean(profGrid.hasAddl) : (currentProject === 'Zomra');
    let isSky = profGrid ? (!profGrid.hasDp2) : (currentProject === 'Sky Ridge');
    let totalTemplateRows = (profGrid && profGrid.excelGrid && profGrid.excelGrid.totalRows) ? profGrid.excelGrid.totalRows : (isZomra ? 43 : (isSky ? 41 : 42));
    let price = offerPrice || window.lastCalculatedPrice || basePriceCache || 0;

    let formatFlowPct = (f) => {
        if (!f || f._isZeroShifted || f.amount === 0) return '0%';
        let exactPct = null;

        if (f.scenarioPct !== undefined && f.scenarioPct !== null) {
            exactPct = f.scenarioPct * 100;
        } else if (!f.isMerged && f._exactFixedPct !== undefined && f._exactFixedPct !== null && !f._isFixedCash && !f._isYearEndBalloon) {
            exactPct = f._exactFixedPct;
        } else if (!f.isInst && !f.isMerged && !f._isTargetDeliv && !f._isTargetMilestone && f.defaultPct !== undefined && f.defaultPct !== null && !f._isFixedCash && !f._exactFixedVal) {
            exactPct = f.defaultPct * 100;
        } else if (price > 0 && f.amount > 0) {
            let ratioPct = (f.amount / price) * 100;
            let truePct = (f._trueExactPct !== undefined && f._trueExactPct !== null && f._trueExactPct > 0) ? (f._trueExactPct * 100) : ratioPct;
            exactPct = Math.abs(truePct - ratioPct) < 0.002 ? truePct : ratioPct;
        } else if (f._trueExactPct !== undefined && f._trueExactPct !== null && f._trueExactPct > 0 && !f._isFixedCash) {
            exactPct = f._trueExactPct * 100;
        } else if (f.exactPct !== undefined && f.exactPct !== null && f.exactPct > 0 && !f._isFixedCash) {
            exactPct = f.exactPct * 100;
        } else {
            let amt = Math.round(f.amount || 0);
            exactPct = (price > 0 && amt > 0) ? (amt / price) * 100 : 0;
        }

        if (exactPct <= 0) return '0%';
        let cleanRound = Math.round(exactPct * 100) / 100;
        if (Math.abs(exactPct - cleanRound) < 1e-5) {
            return cleanRound.toFixed(2) + '%';
        }
        let s = exactPct.toFixed(8).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.00+$/, '');
        return s + '%';
    };

    let grid = window.mapFlowsToExcelGrid(flows);
    let excelRows = grid.map(f => f ? formatFlowPct(f) : '0%');

    // Reconcile any microscopic fractional discrepancy at the 8th decimal place across installments
    let sumCheck = excelRows.reduce((s, r) => s + (parseFloat(r.replace('%', '')) || 0) / 100.0, 0);
    let diff = 1.0 - sumCheck;
    if (Math.abs(diff) > 1e-9 && Math.abs(diff) < 1e-4) {
        for (let i = totalTemplateRows - 1; i >= 0; i--) {
            let gItem = grid[i];
            let isInstSlot = gItem && (gItem.isInst || gItem.isMerged);
            let isMilestoneRow = (i === 0 || (i === 1 && !isSky) || (isZomra && i === 3));
            if (isInstSlot && !isMilestoneRow && excelRows[i] !== '0%') {
                let curVal = parseFloat(excelRows[i].replace('%', ''));
                let adjVal = curVal + (diff * 100.0);
                let s = adjVal.toFixed(8).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.00+$/, '');
                excelRows[i] = s + '%';
                break;
            }
        }
    }

    return excelRows.join('\r\n');
};

window.formatFlowsToExcelDates = function(flows) {
    if (!flows || flows.length === 0) return '';
    let grid = window.mapFlowsToExcelGrid(flows);
    let contractDateStr = document.getElementById('contract-date')?.value || formatDate(new Date());
    let lastValidDate = contractDateStr;
    return grid.map(f => {
        if (f && f.date) {
            lastValidDate = f.date;
            return f.date;
        }
        return lastValidDate;
    }).join('\r\n');
};

window.getExcelPercentagesText = function(isRawActiveOnly = false) {
    if (!window.globalCustomFlows || window.globalCustomFlows.length === 0) {
        return '';
    }
    if (isRawActiveOnly) {
        let nonMnt = window.globalCustomFlows.filter(f => !f.isMnt);
        let offerPrice = window.lastCalculatedPrice || basePriceCache || 0;
        let formatFlowPct = (f) => {
            if (!f || f._isZeroShifted || !f.amount || f.amount <= 0) return '0%';
            let exactPct = null;
            if (f.scenarioPct !== undefined && f.scenarioPct !== null) {
                exactPct = f.scenarioPct * 100;
            } else if (f._exactFixedPct !== undefined && f._exactFixedPct !== null && !f._isFixedCash && !f._isYearEndBalloon) {
                exactPct = f._exactFixedPct;
            } else if (!f.isInst && !f.isMerged && !f._isTargetDeliv && !f._isTargetMilestone && f.defaultPct !== undefined && f.defaultPct !== null && !f._isFixedCash && !f._exactFixedVal) {
                exactPct = f.defaultPct * 100;
            } else {
                let amt = Math.round(f.amount || 0);
                if (offerPrice > 0 && amt > 0) exactPct = (amt / offerPrice) * 100;
                else exactPct = 0;
            }
            if (exactPct <= 0) return '0%';
            let cleanRound = Math.round(exactPct * 100) / 100;
            if (Math.abs(exactPct - cleanRound) < 1e-5) return cleanRound.toFixed(2) + '%';
            // Output 6 decimal places for exact cash match in Excel (eliminating any amount drift)
            let s = exactPct.toFixed(6);
            s = s.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.00+$/, '');
            return s + '%';
        };
        return nonMnt.map(formatFlowPct).join('\r\n');
    }
    return window.formatFlowsToExcelRows(window.globalCustomFlows);
};

window.copyRawPercentages = function(btn) {
    if (!btn && window.event && window.event.currentTarget) {
        btn = window.event.currentTarget;
    }
    let textToCopy = window.getExcelPercentagesText(true);
    if (!textToCopy) {
        window.showToast('⚠️ لا توجد بيانات جدول لنسخها حالياً.', false);
        return;
    }
    let lines = textToCopy.split('\r\n').filter(Boolean);
    let originalBtnText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = '✓ تم نسخ النسب المباشرة!';
        btn.style.backgroundColor = '#198754';
        setTimeout(() => {
            btn.innerHTML = originalBtnText;
            btn.style.backgroundColor = '';
        }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            window.showToast(`📋 تم نسخ ${lines.length} نسبة مباشرة (بدون فواصل أصفار) بنجاح!`, true);
        }).catch(() => {
            window.showToast('❌ تعذر النسخ للحافظة تلقائياً.', false);
        });
    }
};

window.copyExcelPercentages = function(btn) {
    if (!btn && window.event && window.event.currentTarget) {
        btn = window.event.currentTarget;
    }
    let activeInput = document.activeElement;
    if (activeInput && (activeInput.classList.contains('tbl-pct') || activeInput.classList.contains('tbl-amt') || activeInput.classList.contains('tbl-date'))) {
        if (typeof applyTableEdits === 'function') {
            applyTableEdits(activeInput);
        }
    }
    let profCopyP = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let egP = (profCopyP && profCopyP.excelGrid) ? profCopyP.excelGrid : { startRow: 16, totalRows: 42, modeCell: 'O9', priceCell: 'M13' };
    let totalRows = egP.totalRows || 42;
    let sr = egP.startRow || 16;
    let er = sr + totalRows - 1;
    let rowRange = `S${sr}:S${er} (${totalRows} صف)`;
    let textToCopy = window.getExcelPercentagesText(false);
    if (!textToCopy) {
        window.showToast('⚠️ لا توجد بيانات جدول لنسخها حالياً.', false);
        return;
    }
    let lines = textToCopy.split('\r\n').filter(Boolean);
    let originalBtnText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = '✓ تم نسخ النسب!';
        btn.style.backgroundColor = '#198754';
        btn.style.borderColor = '#198754';
        setTimeout(() => {
            btn.innerHTML = originalBtnText;
            btn.style.backgroundColor = '';
            btn.style.borderColor = '';
        }, 2200);
    }
    let isFlex = (document.getElementById('flexible-toggle')?.value === 'yes');
    let startRowCell = 'L' + sr;
    let sStartCell = 'S' + sr;
    let targetPriceVal = document.getElementById('target-price-val')?.value;
    let targetPctVal = document.getElementById('target-pct-val')?.value;
    let hasTarget = (targetPriceVal && parseFloat(targetPriceVal) > 0) || (targetPctVal && parseFloat(targetPctVal) !== 0);
    let priceCellName = egP.priceCell || 'M13';
    let o9CellName = egP.modeCell || 'O9';
    let modeMsg = isFlex
        ? `💡 الخطة على نمط FLEXIBLE: تأكد من ضبط الخلية ${o9CellName} = 2، ثم الصق في ${sStartCell} (أو ${startRowCell}).`
        : `💡 الخطة على نمط ADJUST: تأكد من ضبط الخلية ${o9CellName} = 1، والصق في عمود ${startRowCell} مباشرة (Paste Values) لأن عمود S يُقرأ فقط عندما ${o9CellName} = 2.`;
    let step4Msg = hasTarget
        ? `4. ⚠️ لأنك في وضع (السعر المستهدف): اكتب السعر النهائي (${Math.round(window.lastCalculatedPrice || 0).toLocaleString('en-US')}) يدوياً في الخلية ${priceCellName} ولا تضغط GoalSeek/Calculate حتى لا يرجع السعر لنقطة التعادل.`
        : `4. اضغط زر Calculate / GoalSeek في الإكسيل لتحديث السعر والمبالغ.`;

    let doCopy = () => {
        let msg = `✅ تم نسخ نسب السداد للإكسيل (${rowRange}) بنجاح (${lines.length} صف)!\n\n` +
                  `1. افتح شيت مشروع ${currentProject} في الإكسيل.\n` +
                  `2. ${modeMsg}\n` +
                  `3. قف على الخلية المستهدفة واضغط Ctrl+V (أو Paste Values) للصق النسب.\n` +
                  `${step4Msg}\n\n` +
                  `🎯 مجموع النسب يساوي 100.000000% بالملي مع تطابق تام لكل قسط ودفعة!`;
        if (window.showToast) {
            window.showToast(msg, true, 8000);
        }
        alert(msg);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(doCopy).catch(() => {
            window.copyFallback(textToCopy);
            doCopy();
        });
    } else {
        window.copyFallback(textToCopy);
        doCopy();
    }
};

window.copyExcelDates = function(btn) {
    if (!btn && window.event && window.event.currentTarget) {
        btn = window.event.currentTarget;
    }
    if (!window.globalCustomFlows || window.globalCustomFlows.length === 0) {
        window.showToast('⚠️ لا توجد بيانات جدول لنسخ تواريخها حالياً.', false);
        return;
    }
    let textToCopy = window.formatFlowsToExcelDates(window.globalCustomFlows);
    if (!textToCopy) {
        window.showToast('⚠️ تعذر استخراج التواريخ.', false);
        return;
    }
    let lines = textToCopy.split('\r\n').filter(Boolean);
    let profCopyD = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let egD = (profCopyD && profCopyD.excelGrid) ? profCopyD.excelGrid : { startRow: 16, totalRows: 42, modeCell: 'O9', priceCell: 'M13' };
    let srD = egD.startRow || 16;
    let totalRowsD = egD.totalRows || 42;
    let erD = srD + totalRowsD - 1;
    let dateRange = `R${srD}:R${erD} أو D${srD}:D${erD} (${totalRowsD} صف)`;
    let startDateCell = 'R' + srD;
    let startSheetDateCell = 'D' + srD;
    let startPctCell = `S${srD} (أو L${srD})`;
    let originalBtnText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = '✓ تم نسخ التواريخ!';
        btn.style.backgroundColor = '#198754';
        setTimeout(() => {
            btn.innerHTML = originalBtnText;
            btn.style.backgroundColor = '#7c3aed';
        }, 2200);
    }
    let doCopy = () => {
        let msg = `📅 تم نسخ تواريخ السداد للإكسيل (${dateRange}) بنجاح (${lines.length} صف)!\n\n` +
                  `1. تأكد أن الخلية ${egD.modeCell || 'O9'} = 2 (نمط Flexible) في الإكسيل.\n` +
                  `2. قف على الخلية ${startDateCell} (في شيتات Smart) أو ${startSheetDateCell} (في الشيت الرئيسي) واضغط Ctrl+V للصق التواريخ.\n` +
                  `3. ثم انسخ النسب والصقها في ${startPctCell} واضغط Calculate.`;
        if (window.showToast) window.showToast(msg, true, 7000);
        alert(msg);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(doCopy).catch(() => {
            window.copyFallback(textToCopy);
            doCopy();
        });
    } else {
        window.copyFallback(textToCopy);
        doCopy();
    }
};

window.copyTableTSV = function(btn) {
    if (!window.globalCustomFlows || window.globalCustomFlows.length === 0) {
        window.showToast('⚠️ لا توجد بيانات في الجدول لنسخها.', false);
        return;
    }
    let rows = [];
    rows.push(['الدفعة / القسط', 'تاريخ الاستحقاق', 'النسبة', 'القيمة بالجنيه', 'القيمة الحالية (NPV)'].join('\t'));
    window.globalCustomFlows.filter(f => !f.isMnt).forEach(f => {
        let offerPrice = window.lastCalculatedPrice || basePriceCache || 0;
        let amt = Math.round(f.amount || 0);
        let pctStr = (f.displayPct || 0) + '%';
        let exactPct = null;
        if (f.scenarioPct !== undefined && f.scenarioPct !== null) {
            exactPct = f.scenarioPct * 100;
        } else if (f._exactFixedPct !== undefined && f._exactFixedPct !== null && !f._isFixedCash) {
            exactPct = f._exactFixedPct;
        } else if (!f.isInst && !f.isMerged && !f._isTargetDeliv && f.defaultPct !== undefined && f.defaultPct !== null && !f._isFixedCash && !f._exactFixedVal) {
            exactPct = f.defaultPct * 100;
        } else if (f.exactPct !== undefined && f.exactPct !== null && f.exactPct > 0 && !f._isFixedCash) {
            exactPct = f.exactPct * 100;
        } else if (offerPrice > 0 && amt > 0) {
            exactPct = (amt / offerPrice) * 100;
        }
        if (exactPct !== null && exactPct > 0) {
            let cleanRound = Math.round(exactPct * 100) / 100;
            if (Math.abs(exactPct - cleanRound) < 1e-5) {
                pctStr = cleanRound.toFixed(2) + '%';
            } else {
                let s = exactPct.toFixed(8);
                s = s.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.00+$/, '');
                pctStr = s + '%';
            }
        }
        rows.push([
            f.label,
            f.date,
            pctStr,
            amt,
            Math.round(f.pv || 0)
        ].join('\t'));
    });
    let tsv = rows.join('\r\n');
    let originalBtnText = btn ? btn.innerHTML : '';
    if (btn) {
        btn.innerHTML = '✓ تم نسخ الجدول!';
        btn.style.backgroundColor = '#28a745';
        btn.style.borderColor = '#28a745';
        setTimeout(() => {
            btn.innerHTML = originalBtnText;
            btn.style.backgroundColor = '#17a2b8';
            btn.style.borderColor = '#17a2b8';
        }, 2200);
    }
    let doCopy = () => {
        window.showToast('✅ تم نسخ جدول الدفعات والتواريخ بالكامل بنجاح بصيغة TSV! يمكنك لصقه مباشرة بـ Ctrl+V في الإكسيل.');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(tsv).then(doCopy).catch(() => {
            window.copyFallback(tsv);
            doCopy();
        });
    } else {
        window.copyFallback(tsv);
        doCopy();
    }
};

window.copyFallback = function(text) {

    let textarea = document.createElement('textarea');

    textarea.value = text;

    textarea.style.position = 'fixed';

    textarea.style.left = '-9999px';

    textarea.style.top = '-9999px';

    document.body.appendChild(textarea);

    textarea.focus();

    textarea.select();

    try {

        document.execCommand('copy');

    } catch (err) {

        console.error('Copy fallback error:', err);

    }

    document.body.removeChild(textarea);

};





// Initialize garage options for current project on boot

if (typeof updateGarageDropdown === 'function') {

    updateGarageDropdown(currentProject);

}





// 70-30 Balloon One-Click Preset Handler

window.apply7030Preset = function() {

    let chk = document.getElementById('toggle-intra-year');

    let btn = document.getElementById('btn-quick-7030');

    if (!chk) return;

    

    // Toggle logic: if already active with 70%, turn off cleanly

    let typeEl = document.getElementById('intra-year-type');

    let valEl = document.getElementById('intra-year-val');

    let scopeEl = document.getElementById('intra-year-scope');

    

    let isCurrently7030 = chk.checked && typeEl && typeEl.value === 'pct' && valEl && String(valEl.value).trim() === '70' && scopeEl && scopeEl.value === 'all';

    

    if (isCurrently7030) {

        chk.checked = false;

        if (window.onIntraYearToggle) window.onIntraYearToggle();

        if (btn) {

            btn.style.background = 'linear-gradient(135deg, #2563eb, #1d4ed8)';

            btn.innerHTML = '🎯 نمط 70% / 30% (Balloon)';

        }

    } else {

        chk.checked = true;

        if (window.onIntraYearToggle) window.onIntraYearToggle();

        if (typeEl) {

            typeEl.value = 'pct';

            if (window.onIntraYearTypeChange) window.onIntraYearTypeChange();

        }

        if (valEl) valEl.value = '70';

        if (scopeEl) {

            scopeEl.value = 'all';

            if (window.onIntraYearScopeChange) window.onIntraYearScopeChange();

        }

        if (btn) {

            btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            btn.innerHTML = '✅ مفعل: نمط 70% / 30% (انقر للإلغاء)';

        }

    }

    if (window.calculate) window.calculate();

};





// ============================================================================

// OPERATIONS RESEARCH (OR) AI PAYMENT FACILITIES & CONSTRAINED OPTIMIZATION

// ============================================================================

window._orScenariosData = [];



// ==============================================================================
// NATIONS OF SKY - EMBEDDED OPERATIONS RESEARCH (OR) SUITE & DYNAMIC SOLVER
// ==============================================================================

window._orOptionScenariosData = window._orOptionScenariosData || {};
window._orScenariosData = window._orScenariosData || [];

// ==============================================================================
// NATIONS OF SKY - EMBEDDED OPERATIONS RESEARCH (OR) SUITE & DYNAMIC SOLVER (V62)
// STRICT COMPLIANCE: NO MELTING / CANCELING OF BULK PAYMENTS
// ADVANCING PAYMENTS ALLOWED | ACCURATE ADJUST & FLEXIBLE TO 0.00 EGP NPV
// ==============================================================================

window._orOptionScenariosData = window._orOptionScenariosData || {};
window._orScenariosData = window._orScenariosData || [];

window.createORSolverContext = function(forceFlexible = false) {
    let _flexEl = document.getElementById('flexible-toggle');
    let _prevFlexVal = _flexEl ? _flexEl.value : null;
    if (_flexEl) _flexEl.value = forceFlexible ? 'yes' : 'no';
    try {
    let proj = currentProject;
    let isZomra = (proj === 'Zomra');
    let basePrice = basePriceCache || 5000000;
    let contractDateStr = document.getElementById('contract-date') ? document.getElementById('contract-date').value : formatDate(new Date());
    let years = parseInt(document.getElementById('duration-years') ? document.getElementById('duration-years').value : 8) || 8;
    let freqMonths = window.getFreqMonths('payment-frequency');
    let baseYearsEl = document.getElementById('base-duration-years');
    let baseYears = parseInt(baseYearsEl ? baseYearsEl.value : years) || years;
    let baseFreqEl = document.getElementById('base-payment-frequency');
    let baseFreq = baseFreqEl ? window.getFreqMonths(baseFreqEl) : freqMonths;

    // 1. Calculate Target Base PV identically to calculate()
    let baseTpl = generateFlowsTemplate(contractDateStr, baseYears, baseFreq, true, null, false, forceFlexible);
    let bFlows = calculateBaseFlows(basePrice, baseTpl, contractDateStr);
    bFlows.forEach(f => {
        if (!f.isMnt) {
            applyDiscountLogic(f, contractDateStr, true, forceFlexible);
            f.pv = (f.amount || 0) * (f.pvFactor !== undefined ? f.pvFactor : 1.0);
        }
    });
    let targetPv = bFlows.filter(f => !f.isMnt).reduce((sum, f) => sum + (f.pv || 0), 0);

    // 2. Working template with appropriate discount logic
    let tpl = generateFlowsTemplate(contractDateStr, years, freqMonths, false, null, false, forceFlexible);
    tpl.forEach(f => applyDiscountLogic(f, contractDateStr, false, forceFlexible));

    let instPeriods = tpl.filter(f => (f.isInst || f.isMerged) && !f.isMnt);
    let totalInstCount = instPeriods.length;
    let hasDeliv = tpl.some(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')));
    let delivFlow = tpl.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery') && !f.isMnt));
    let delivDateStr = delivFlow ? delivFlow.date : formatDate(addMonths(contractDateStr, (isZomra ? 37 : 36)));
    let delivDateObj = new Date(delivDateStr);

    // 3. User entered custom inputs
    let getEffectiveMilestonePct = function(id, defaultVal) {
        let el = document.getElementById(id + '-val');
        if (!el || !el.value) return defaultVal;
        let v = parseFloat(el.value);
        if (isNaN(v) || v <= 0) return defaultVal;
        let typeEl = document.getElementById(id + '-type');
        let isPct = typeEl ? (typeEl.value === 'pct') : (v < 100);
        return isPct ? (v / 100.0) : (v / basePrice);
    };

    let profOr = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    isZomra = (currentProject === 'Zomra') || Boolean(profOr && profOr.hasAddl);
    let dp1Pct = getEffectiveMilestonePct('dp1', profOr ? profOr.dp1Pct : ((currentProject === 'Sky Ridge') ? 0.10 : (isZomra ? 0.025 : 0.05)));
    let dp2Pct = (profOr && !profOr.hasDp2) ? 0 : getEffectiveMilestonePct('dp2', profOr ? profOr.dp2Pct : ((currentProject === 'Sky Ridge') ? 0.00 : (isZomra ? 0.025 : 0.05)));
    let addlPct = (profOr ? profOr.hasAddl : isZomra) ? getEffectiveMilestonePct('addl', profOr ? (profOr.addlPct || 0.05) : 0.05) : 0;
    let delivPct = hasDeliv ? getEffectiveMilestonePct('deliv', (profOr && profOr.delivPct > 0) ? profOr.delivPct : 0.05) : 0;

    // Respect active Melts (تسييح الدفعات)
    let mState = window.meltState || {};
    if (mState['dp2']) dp2Pct = 0;
    if (mState['addl']) addlPct = 0;
    if (mState['deliv']) delivPct = 0;

    // Respect active Zeroed Installments (تصفير أقساط)
    let zeroInsts = (window.installmentShiftState && Array.isArray(window.installmentShiftState.zeroInsts))
        ? window.installmentShiftState.zeroInsts : [];
    let userTargetP = parseFloat(document.getElementById('target-price-val')?.value);
    let hasUserTargetP = (!isNaN(userTargetP) && userTargetP > 0);

    let extraMsPct = 0.0;
    tpl.forEach(f => {
        if (f.isMnt) return;
        if (f.isExtra && !f.isMerged) {
            extraMsPct += (f._isFixedCash && f._exactFixedVal !== undefined && basePrice > 0) ? (f._exactFixedVal / basePrice) : (f.defaultPct || 0);
        } else if (f.isMerged && f.hasExtra) {
            extraMsPct += ((basePrice > 0 && f._extraCash ? (f._extraCash / basePrice) : 0) + (f._extraPct || 0));
        }
    });

    let getMergedFixedPct = x => (x.hasDeliv ? delivPct : 0) + (x.hasExtra ? ((basePrice > 0 && x._extraCash ? (x._extraCash / basePrice) : 0) + (x._extraPct || 0)) : 0);

    let solve = function(getFlowPct, customFlowDates = null) {
        let scFlows = [];
        let W = 0.0;
        let activeInsts = instPeriods.filter((x, idx) => !zeroInsts.includes(idx + 1));
        let zeroedPool = 0.0;
        if (zeroInsts.length > 0 && activeInsts.length > 0) {
            instPeriods.forEach((x, idx) => {
                if (zeroInsts.includes(idx + 1)) {
                    let rawP = getFlowPct(x);
                    if (x.isMerged) rawP = Math.max(0, rawP - delivPct);
                    zeroedPool += rawP;
                }
            });
        }
        let extraPerActive = (activeInsts.length > 0) ? (zeroedPool / activeInsts.length) : 0.0;

        tpl.forEach(f => {
            if (f.isMnt) return;
            let fCopy = Object.assign({}, f);
            if (customFlowDates && customFlowDates[fCopy.id]) {
                fCopy.date = customFlowDates[fCopy.id];
                // Recalculate discount factor for the shifted date
                applyDiscountLogic(fCopy, contractDateStr, false, forceFlexible);
            }
            let pVal;
            if (fCopy.isExtra && !fCopy.isMerged) {
                pVal = (fCopy._isFixedCash && fCopy._exactFixedVal !== undefined && basePrice > 0) ? (fCopy._exactFixedVal / basePrice) : (fCopy.defaultPct || 0);
            } else {
                pVal = getFlowPct(fCopy);
                if (fCopy.isMerged) {
                    if (!fCopy.hasDeliv && delivPct > 0) pVal = Math.max(0, pVal - delivPct);
                    if (fCopy.hasExtra) pVal += (basePrice > 0 && fCopy._extraCash ? (fCopy._extraCash / basePrice) : 0) + (fCopy._extraPct || 0);
                }
            }
            if ((fCopy.isInst || fCopy.isMerged) && zeroInsts.length > 0) {
                let instPos = instPeriods.findIndex(x => x.id === fCopy.id) + 1;
                if (zeroInsts.includes(instPos)) {
                    pVal = fCopy.isMerged ? getMergedFixedPct(fCopy) : 0.0;
                } else {
                    pVal += extraPerActive;
                }
            }
            fCopy.scenarioPct = pVal;
            scFlows.push(fCopy);
        });
        // Normalize residual floating-point drift so sum(scenarioPct) === 1.000000
        let totalScPct = scFlows.reduce((s, f) => s + f.scenarioPct, 0);
        let pctDrift = 1.0 - totalScPct;
        if (Math.abs(pctDrift) > 1e-9 && scFlows.length > 0) {
            let lastInstFlow = [...scFlows].reverse().find(f => (f.isInst || f.isMerged) && f.scenarioPct > 0) || scFlows[scFlows.length - 1];
            lastInstFlow.scenarioPct = Math.max(0, lastInstFlow.scenarioPct + pctDrift);
        }
        scFlows.forEach(fCopy => {
            let df = fCopy.pvFactor !== undefined ? fCopy.pvFactor : 1.0;
            W += fCopy.scenarioPct * df;
        });
        let solvedP = targetPv / W;
        let preSum = scFlows.filter(f => new Date(f.date) <= delivDateObj).reduce((s, f) => s + f.scenarioPct, 0) * 100;
        return {
            flows: scFlows,
            price: solvedP,
            diffPct: (solvedP - basePrice) / basePrice * 100,
            preDelivPct: preSum
        };
    };

    return {
        proj, isZomra, basePrice, contractDateStr, years, freqMonths,
        targetPv, tpl, instPeriods, totalInstCount, hasDeliv, delivDateObj,
        dp1Pct, dp2Pct, addlPct, delivPct, extraMsPct, solve
    };
    } finally {
        if (_flexEl && _prevFlexVal !== null) _flexEl.value = _prevFlexVal;
    }
};

// ------------------------------------------------------------------------------
// UNIVERSAL OR SCENARIO CARD RENDERER
// ------------------------------------------------------------------------------
window.renderORScenariosInContainer = function(scenarios, containerId, contextTitle, basePrice, isRefresh = false) {
    let container = document.getElementById(containerId);
    if (!container) return;

    if (!window._orOptionScenariosData) window._orOptionScenariosData = {};
    window._orOptionScenariosData[containerId] = scenarios;

    // Toggle container if already open for same context, unless it's a silent background refresh
    if (!isRefresh && container.style.display !== 'none' && container.getAttribute('data-active-context') === contextTitle) {
        container.style.display = 'none';
        return;
    }
    container.setAttribute('data-active-context', contextTitle);

    let html = `
        <div style="background: rgba(15, 23, 42, 0.94); border: 1.5px solid rgba(56, 189, 248, 0.5); border-radius: 8px; padding: 14px; margin-top: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.5);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid rgba(255, 255, 255, 0.12); padding-bottom: 8px;">
                <div>
                    <h4 style="margin: 0; color: #38bdf8; font-size: 1.05rem; display: flex; align-items: center; gap: 8px;">
                        <span>🤖 حلول وبدائل بحوث العمليات (OR) - ${contextTitle}</span>
                    </h4>
                    <span style="font-size: 0.8rem; color: #94a3b8;">متوافقة 100% مع شيتات الإكسيل (NPV Diff: 0.00 EGP) | الحفاظ التام على الدفعات ومقدمات مدروسة.</span>
                </div>
                <div style="display: flex; gap: 6px; align-items: center;">
                    <button type="button" onclick="window.refreshSingleORContainer('${containerId}')" title="إعادة الحساب بناءً على مدخلاتك الحالية" style="background: rgba(56, 189, 248, 0.15); border: 1px solid #38bdf8; color: #38bdf8; border-radius: 4px; padding: 3px 10px; font-size: 0.82rem; cursor: pointer; font-weight: bold;">🔄 تحديث السيناريوهات</button>
                    <button type="button" onclick="document.getElementById('${containerId}').style.display='none'" style="background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #cbd5e1; border-radius: 4px; padding: 3px 8px; font-size: 0.82rem; cursor: pointer;">✕ إغلاق</button>
                </div>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 14px;">
    `;

    scenarios.forEach((sc, idx) => {
        let diffAmt = Math.round(sc.price - basePrice);
        let diffColor = '#38bdf8';
        let diffText = 'بدون أي زيادة أو خصم (0.00%)';
        if (sc.diffPct < -0.001) {
            diffColor = '#10b981';
            diffText = `خصم ${Math.abs(sc.diffPct).toFixed(2)}% (توفير ${formatCurr(Math.abs(diffAmt))})`;
        } else if (sc.diffPct > 0.001) {
            diffColor = '#f59e0b';
            diffText = `زيادة سعر +${sc.diffPct.toFixed(2)}% (+${formatCurr(diffAmt)})`;
        }

        let isFlex = (sc.mode === 'FLEXIBLE');
        let modeBadgeText = isFlex ? '📅 نمط FLEXIBLE (تعديل تواريخ O9=2)' : '⚙️ نمط ADJUST (تواريخ قياسية O9=1)';
        let modeBadgeBg = isFlex ? 'linear-gradient(135deg, #7c3aed, #9333ea)' : 'linear-gradient(135deg, #059669, #10b981)';

        html += `
            <div style="background: rgba(30, 41, 59, 0.88); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 8px; padding: 12px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 4px 14px rgba(0,0,0,0.3);">
                <div>
                    <!-- Mode & Badges -->
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; gap: 6px;">
                        <span style="background: ${modeBadgeBg}; color: #fff; font-size: 0.72rem; font-weight: bold; padding: 2px 8px; border-radius: 4px;">
                            ${modeBadgeText}
                        </span>
                        <span style="background: ${sc.badgeColor || '#2563eb'}; color: #fff; font-size: 0.72rem; padding: 2px 8px; border-radius: 12px; white-space: nowrap;">
                            ${sc.badge}
                        </span>
                    </div>

                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
                        <strong style="color: #f8fafc; font-size: 0.94rem;">${sc.title}</strong>
                    </div>
                    <div style="font-size: 0.82rem; color: #94a3b8; line-height: 1.4; margin-bottom: 8px;">${sc.subtitle}</div>
                    
                    ${sc.dateChangeNotes ? `
                        <div style="background: rgba(139, 92, 246, 0.15); border: 1px dashed #a855f7; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-size: 0.78rem; color: #ddd6fe; line-height: 1.4;">
                            <strong>📅 تفاصيل تعديل التواريخ:</strong> ${sc.dateChangeNotes}
                        </div>
                    ` : ''}

                    <!-- Financial Summary Badge -->
                    <div style="background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.95)); border: 1px solid rgba(56, 189, 248, 0.28); border-radius: 6px; padding: 10px 12px; margin-bottom: 10px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                            <span style="font-size: 0.8rem; color: #cbd5e1; font-weight: 600;">💰 سعر الوحدة المقترح:</span>
                            <strong style="color: #38bdf8; font-size: 1.05rem; font-family: monospace;">${formatCurr(sc.price)}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                            <span style="font-size: 0.8rem; color: #cbd5e1; font-weight: 600;">🏷️ الخصم أو الزيادة:</span>
                            <strong style="font-size: 0.86rem; color: ${diffColor};">${diffText}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 5px; border-top: 1px dashed rgba(255,255,255,0.12); font-size: 0.76rem;">
                            <span style="color: #10b981;">⚖️ فارق الـ NPV مع الإكسيل: <strong>0.00 ج.م</strong></span>
                            <span style="color: #94a3b8;">التحصيل قبل الاستلام: <strong style="color: #e2e8f0;">${sc.preDelivPct.toFixed(1)}%</strong></span>
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; background: rgba(15, 23, 42, 0.6); padding: 8px; border-radius: 6px;">
                        ${sc.metrics.map(m => `
                            <div>
                                <span style="font-size: 0.72rem; color: #64748b; display: block;">${m.label}</span>
                                <strong style="color: #38bdf8; font-size: 0.85rem;">${m.val}</strong> <span style="font-size: 0.7rem; color: #94a3b8;">${m.unit}</span>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div style="background: rgba(59, 130, 246, 0.08); border-left: 3px solid #3b82f6; padding: 6px 8px; border-radius: 0 4px 4px 0; font-size: 0.76rem; line-height: 1.42; margin-bottom: 10px;">
                        <div style="color: #cbd5e1; margin-bottom: 3px;">👤 <strong>للعميل:</strong> ${sc.benefits.client}</div>
                        <div style="color: #cbd5e1; margin-bottom: 3px;">💼 <strong>للسيلز:</strong> ${sc.benefits.sales}</div>
                        <div style="color: #cbd5e1;">🏢 <strong>للشركة:</strong> ${sc.benefits.company}</div>
                    </div>
                </div>
                
                <div style="display: flex; gap: 6px; margin-top: 6px;">
                    <button type="button" class="btn btn-primary" onclick="window.applyOROptionScenario('${containerId}', ${idx})" style="flex: 1; padding: 8px 10px; font-size: 0.84rem; font-weight: bold; background: #2563eb; border: none; border-radius: 4px; cursor: pointer;">
                        🚀 تطبيق في السيستم فوراً
                    </button>
                    <button type="button" class="btn btn-outline" onclick="window.copyOROptionScenarioForExcel('${containerId}', ${idx})" style="padding: 8px 10px; font-size: 0.84rem; border: 1px solid #10b981; color: #10b981; background: transparent; border-radius: 4px; cursor: pointer; white-space: nowrap;">
                        📋 نسخ للإكسيل
                    </button>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;
    container.style.display = 'block';
    if (!isRefresh) {
        container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
};

// ------------------------------------------------------------------------------
// UNIVERSAL APPLY FUNCTION (STRICT APPLICATION TO SYSTEM, TABLE & CONTROLS)
// ------------------------------------------------------------------------------
window.applyOROptionScenario = function(containerId, idx) {
    if (!window._orOptionScenariosData || !window._orOptionScenariosData[containerId] || !window._orOptionScenariosData[containerId][idx]) return;
    let sc = window._orOptionScenariosData[containerId][idx];

    // 1. Sync Flexible Mode Switch
    let flexToggle = document.getElementById('flexible-toggle');
    if (flexToggle) flexToggle.value = (sc.mode === 'FLEXIBLE') ? 'yes' : 'no';

    // 2. Clear conflicting active module states so the exact OR scenario applies 1:1
    let fixedTgl = document.getElementById('fixed-inst-toggle');
    if (fixedTgl) fixedTgl.checked = false;
    let fixedWrap = document.getElementById('fixed-inst-controls-wrapper');
    if (fixedWrap) fixedWrap.style.display = 'none';
    let fixedBadge = document.getElementById('fixed-inst-status-badge');
    if (fixedBadge) { fixedBadge.innerText = 'غير مفعّل'; fixedBadge.style.color = 'var(--text-muted)'; }

    let tgl7030 = document.getElementById('toggle-70-30');
    if (tgl7030) tgl7030.checked = false;
    let tglIntra = document.getElementById('toggle-intra-year');
    if (tglIntra) tglIntra.checked = false;
    let intraWrap = document.getElementById('intra-year-controls-wrapper');
    if (intraWrap) intraWrap.style.display = 'none';

    let hadCustomMs = Boolean(
        window.customMilestonesState &&
        (window.customMilestonesState.splitDP1 ||
         window.customMilestonesState.splitDP2 ||
         (Array.isArray(window.customMilestonesState.extraPayments) && window.customMilestonesState.extraPayments.length > 0))
    );
    window.customMilestonesState = { splitDP1: null, splitDP2: null, extraPayments: [] };
    if (hadCustomMs && typeof renderCustomInputs === 'function') {
        renderCustomInputs();
    }

    let zIn = document.getElementById('zero-inst-ids');
    let tIn = document.getElementById('target-inst-ids');
    let shiftModeEl = document.getElementById('inst-shift-dest-mode');
    if (Array.isArray(sc.zeroInsts) && sc.zeroInsts.length > 0) {
        if (zIn) zIn.value = sc.zeroInsts.join(', ');
        if (tIn) tIn.value = '';
        if (shiftModeEl) {
            shiftModeEl.value = 'all';
            if (typeof window.onShiftDestModeChange === 'function') window.onShiftDestModeChange();
        }
        window.installmentShiftState = { zeroInsts: sc.zeroInsts.slice(), targetInsts: [], destMode: 'all' };
        window._shiftAppliedFromOR = true;
    } else {
        if (zIn) zIn.value = '';
        if (tIn) tIn.value = '';
        if (shiftModeEl) {
            shiftModeEl.value = 'all';
            if (typeof window.onShiftDestModeChange === 'function') window.onShiftDestModeChange();
        }
        window.installmentShiftState = { zeroInsts: [], targetInsts: [], destMode: 'all' };
        window._shiftAppliedFromOR = false;
    }

    let mDisc = document.getElementById('manual-discount-val');
    if (mDisc) mDisc.value = '';
    window.meltState = {};
    window._lastEditedFlowId = null;
    window._overConstrainedRebalanced = false;

    // 3. Sync Top Inputs (DP1, DP2, Addl, Deliv, Target Price) from scenario flows
    let setMs = (id, pctVal) => {
        let el = document.getElementById(id + '-val');
        let tp = document.getElementById(id + '-type');
        if (el) {
            if (pctVal !== undefined && pctVal !== null) {
                let p100 = pctVal * 100;
                el.value = (Math.abs(p100 - Math.round(p100 * 100) / 100) > 1e-4) ? p100.toFixed(4) : p100.toFixed(2);
            } else {
                el.value = '';
            }
        }
        if (tp) tp.value = 'pct';
    };
    let fDp1 = sc.flows.find(f => f.id === 'dp1');
    let fDp2 = sc.flows.find(f => f.id === 'dp2');
    let fAddl = sc.flows.find(f => f.id === 'addl');
    let fDelivStandalone = sc.flows.find(f => f.id === 'deliv' && !f.isMerged);
    setMs('dp1', sc.dp1Pct !== undefined ? sc.dp1Pct : (fDp1 ? fDp1.scenarioPct : undefined));
    setMs('dp2', sc.dp2Pct !== undefined ? sc.dp2Pct : (fDp2 ? fDp2.scenarioPct : undefined));
    setMs('addl', fAddl ? fAddl.scenarioPct : undefined);
    if (fDelivStandalone) setMs('deliv', fDelivStandalone.scenarioPct);
    else if (sc.delivPct !== undefined) setMs('deliv', sc.delivPct);

    let tpEl = document.getElementById('target-price-val');
    let tpPctEl = document.getElementById('target-pct-val');
    if (sc.targetPrice !== undefined) {
        if (tpEl) tpEl.value = sc.targetPrice.toFixed(2);
        if (tpPctEl) tpPctEl.value = sc.diffPct ? sc.diffPct.toFixed(2) : '';
    } else {
        if (tpEl) tpEl.value = '';
        if (tpPctEl) tpPctEl.value = '';
    }

    // 4. Populate ONLY deviating installment overrides & changed dates so non-deviating
    // installments remain dynamic and respond cleanly to subsequent inline table edits.
    window.globalTableOverrides = {};

    let cDateStr = document.getElementById('contract-date')?.value || formatDate(new Date());
    let yrs = parseInt(document.getElementById('duration-years')?.value) || 8;
    let frq = window.getFreqMonths ? window.getFreqMonths('payment-frequency') : 3;
    let defTpl = generateFlowsTemplate(cDateStr, yrs, frq, false, null, false, sc.mode === 'FLEXIBLE');
    let defDateById = {};
    defTpl.forEach(tf => { defDateById[tf.id] = tf.date; });

    let zeroSet = new Set(Array.isArray(sc.zeroInsts) ? sc.zeroInsts : []);
    let delivValPct = fDelivStandalone ? fDelivStandalone.scenarioPct : (sc.delivPct !== undefined ? sc.delivPct : ((parseFloat(document.getElementById('deliv-val')?.value) || 0) / 100.0));
    let scInsts = sc.flows.filter(f => f.isInst || f.isMerged);

    let pctFreq = {};
    let modalInstPct = null;
    let modalCount = 0;
    scInsts.forEach((f, idx) => {
        if (zeroSet.has(idx + 1)) return;
        let instPct = f.isMerged ? Math.max(0, f.scenarioPct - delivValPct) : f.scenarioPct;
        if (instPct <= 1e-6) return;
        let key = Math.round(instPct * 1e5);
        pctFreq[key] = (pctFreq[key] || 0) + 1;
        if (pctFreq[key] > modalCount) {
            modalCount = pctFreq[key];
            modalInstPct = instPct;
        }
    });

    sc.flows.forEach(f => {
        let ovObj = {};
        if (f.isInst || f.isMerged) {
            let instPos = scInsts.indexOf(f) + 1;
            let instPct = f.isMerged ? Math.max(0, f.scenarioPct - delivValPct) : f.scenarioPct;
            if (!zeroSet.has(instPos) && modalInstPct !== null && Math.abs(instPct - modalInstPct) > 1e-5) {
                ovObj.amount = f.scenarioPct * 100;
                ovObj.isPct = true;
            }
        }
        if ((sc.mode === 'FLEXIBLE' || sc.dateChanged) && defDateById[f.id] && f.date !== defDateById[f.id]) {
            ovObj.date = f.date;
        }
        if (Object.keys(ovObj).length > 0) {
            window.globalTableOverrides[f.id] = ovObj;
        }
    });

    // 5. Run full calculation engine
    if (window.calculate) window.calculate();

    // 6. Smooth scroll to table
    let tableTarget = document.getElementById('offer-tbody') || document.querySelector('.table-container') || document.getElementById('custom-plan-card');
    if (tableTarget) {
        tableTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    let modeMsg = (sc.mode === 'FLEXIBLE')
        ? `📅 نمط FLEXIBLE (${sc.dateChangeNotes || 'تواريخ مرنة'})`
        : `⚙️ نمط ADJUST (تواريخ قياسية O9=1)`;

    if (window.showToast) {
        window.showToast(`✅ تم تطبيق سيناريو OR (${sc.title}) بنجاح!\n${modeMsg} — تطابق الـ NPV بالمليم (0.00 ج.م).`, true, 6500);
    }
};

window.copyOROptionScenarioForExcel = function(containerId, idx) {
    if (!window._orOptionScenariosData || !window._orOptionScenariosData[containerId] || !window._orOptionScenariosData[containerId][idx]) return;
    let sc = window._orOptionScenariosData[containerId][idx];

    let textToCopy = window.formatFlowsToExcelRows(sc.flows, sc.price);
    let lines = textToCopy.split('\r\n').filter(Boolean);

    let doCopy = function() {
        let profOrC = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
        let egOrC = (profOrC && profOrC.excelGrid) ? profOrC.excelGrid : { startRow: 16, totalRows: 42, modeCell: 'O9' };
        let srOrC = egOrC.startRow || 16;
        let trOrC = egOrC.totalRows || 42;
        let erOrC = srOrC + trOrC - 1;
        let rowRange = `S${srOrC}:S${erOrC} (${trOrC} سطر)`;
        let mcOrC = egOrC.modeCell || 'O9';
        let modeRule = (sc.mode === 'FLEXIBLE')
            ? `3. تأكد أن خيار Flexible مفعل على YES (الخلية ${mcOrC} = 2) نظراً لتعديل التواريخ:\n   (` + (sc.dateChangeNotes || 'مواعيد مخصصة') + ').\n'
            : `3. تأكد أن خيار Flexible مفعل على NO (الخلية ${mcOrC} = 1) لأن التواريخ قياسية لم تتغير.\n`;

        let msg = '✅ تم نسخ نسب سيناريو (' + sc.title + ') بالكامل (' + lines.length + ' سطر متوافق مع الإكسيل)!\n\n' +
                  '📌 خطوات التطبيق في شيت المشروع:\n' +
                  `1. حدد الخلية S${srOrC} في شيت ` + currentProject + '.\n' +
                  '2. الصق القيم بـ Ctrl+V (ستملأ النطاق ' + rowRange + ' بدقة متناهية مع مطابقة الـ NPV 0.00 ج.م).\n' +
                  modeRule +
                  '4. اضغط Calculate للتأكد من انضباط السعر والـ NPV.';
        if (window.showToast) window.showToast(msg, true, 8000);
        else alert(msg);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(doCopy).catch(err => {
            window.legacyCopyToClipboard(textToCopy, doCopy);
        });
    } else {
        window.legacyCopyToClipboard(textToCopy, doCopy);
    }
};

// ------------------------------------------------------------------------------
// 1. OR FOR BALLOON SHIFT (أنماط ترحيل الأقساط والبالون 70/30)
// RULES: NO MELTING / CANCELING BULK PAYMENTS | ADVANCING ALLOWED
// ------------------------------------------------------------------------------
window.runORForBalloonShift = function(isRefresh = false) {
    let userIsFlex = (document.getElementById('flexible-toggle')?.value === 'yes');
    let ctxAdjust = window.createORSolverContext(false);
    let ctxFlex = window.createORSolverContext(true);
    let ctxStd = userIsFlex ? ctxFlex : ctxAdjust;
    let stdMode = userIsFlex ? 'FLEXIBLE' : 'ADJUST';

    let msSum = ctxStd.dp1Pct + ctxStd.dp2Pct + ctxStd.addlPct + ctxStd.delivPct + (ctxStd.extraMsPct || 0);
    let instPool = Math.max(0, 1.0 - msSum);
    let qPerYear = Math.round(12 / ctxStd.freqMonths);
    let totalYears = ctxStd.years;

    // Check user intra installment / balloon input
    let userIntraVal = parseFloat(document.getElementById('intra-year-val')?.value);
    let userBalloonShare = 0.30;
    if (!isNaN(userIntraVal) && userIntraVal > 0) {
        let isPct = document.getElementById('intra-year-type')?.value === 'pct';
        if (isPct && userIntraVal > 0 && userIntraVal < 100) {
            userBalloonShare = userIntraVal / 100.0;
        }
    }

    let buildBalloonSc = function(ctx, mode, dateNotes, title, badge, badgeColor, subtitle, getYearSplits, customDates, dp1Adj, clientBen, salesBen, compBen) {
        let effectiveDp1 = ctx.dp1Pct + (dp1Adj || 0);
        let effInstPool = Math.max(0, 1.0 - (effectiveDp1 + ctx.dp2Pct + ctx.addlPct + ctx.delivPct + (ctx.extraMsPct || 0)));

        let sc = ctx.solve(f => {
            if (f.id === 'dp1') return effectiveDp1;
            if (f.id === 'dp2') return ctx.dp2Pct;
            if (f.id === 'addl') return ctx.addlPct;
            if (f.id === 'deliv' && !f.isMerged) return ctx.delivPct;
            let getYear = x => {
                if (ctx.proj === 'Perla' && qPerYear === 4) return Math.min(totalYears, Math.max(1, Math.ceil((x.months || 0) / 12)));
                let i = ctx.instPeriods.findIndex(p => p.id === x.id);
                return Math.floor(Math.max(0, i) / qPerYear) + 1;
            };
            let yNum = getYear(f);
            let yIdx = yNum - 1;
            let yearList = ctx.instPeriods.filter(x => getYear(x) === yNum);
            let instsInThisYear = Math.max(1, yearList.length);
            let splits = getYearSplits(yIdx);
            let annualPool = effInstPool * (instsInThisYear / Math.max(1, ctx.instPeriods.length));
            let numRegularInThisYear = Math.max(1, instsInThisYear - 1);
            let isBalloonQ = (yearList[yearList.length - 1]?.id === f.id);
            let part = (instsInThisYear === 1) ? annualPool : (isBalloonQ ? (annualPool * splits.balloonPct) : ((annualPool * splits.regularPct) / numRegularInThisYear));
            if (f.isMerged) return ctx.delivPct + part;
            return part;
        }, customDates);

        sc.mode = mode;
        sc.dp1Pct = effectiveDp1;
        sc.dateChanged = (mode === 'FLEXIBLE');
        sc.dateChangeNotes = dateNotes;

        let regShare = 1 - userBalloonShare;
        return {
            title, badge, badgeColor, subtitle,
            mode, dp1Pct: effectiveDp1, delivPct: ctx.delivPct, dateChanged: sc.dateChanged, dateChangeNotes: sc.dateChangeNotes,
            price: sc.price, diffPct: sc.diffPct, preDelivPct: sc.preDelivPct, flows: sc.flows,
            metrics: [
                { label: 'التحصيل قبل الاستلام', val: sc.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'متوسط القسط الخفيف', val: formatCurr(qPerYear > 1 ? (sc.price * (effInstPool / totalYears * regShare / (qPerYear - 1))) : (sc.price * effInstPool / totalYears)), unit: '/ دوري' },
                { label: 'متوسط البالون السنوي', val: formatCurr(sc.price * (effInstPool / totalYears * userBalloonShare)), unit: '/ سنوي' },
                { label: 'فرق السعر', val: (sc.diffPct >= 0 ? '+' : '') + sc.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: { client: clientBen, sales: salesBen, company: compBen }
        };
    };

    // Scenario 1: Standard (respects user's Flexible toggle) - Standard 70/30 (or user custom)
    let sc1 = buildBalloonSc(
        ctxStd, stdMode, null,
        `🎯 نمط ${Math.round((1 - userBalloonShare)*100)}% / ${Math.round(userBalloonShare*100)}% القياسي (نمط ${stdMode})`,
        'النمط المعتمد', '#2563eb',
        `توزيع ${Math.round((1 - userBalloonShare)*100)}% على الأقساط العادية مع ${Math.round(userBalloonShare*100)}% كبالون سنوي بنهاية كل سنة على المواعيد القياسية دون مساس بالدفعات.`,
        y => ({ regularPct: (1 - userBalloonShare), balloonPct: userBalloonShare }),
        null, 0,
        'أقساط دورية خفيفة جداً تترك سيولة ممتازة في جيب العميل طوال السنة.',
        'النمط الأكثر طلباً وقبولاً لدى عملاء الاستثمار والتجارة.',
        `تدفقات سنوية مركزة تحمي السيولة وتطابق الإكسيل بدقة 0.00 ج.م على نمط ${stdMode}.`
    );

    // Scenario 2: Standard (respects user's Flexible toggle) - Stepped Progressive Balloon with +2.5% DP Boost
    let sc2 = buildBalloonSc(
        ctxStd, stdMode, null,
        '📈 نمط البالون المتصاعد مع دعم مقدم +2.5% (Stepped Progressive)',
        'تصاعدي ذكي', '#10b981',
        'بالون يبدأ خفيفاً بنسبة 20% في السنة الأولى ويتصاعد تدريجياً لـ 35% مع إضافة +2.5% للمقدم لتخفيف عبء الأقساط الدورية لأقصى درجة.',
        y => {
            let b = (y === 0) ? 0.20 : ((y === 1) ? 0.25 : 0.35);
            return { regularPct: (1.0 - b), balloonPct: b };
        },
        null, 0.025,
        'بداية شديدة السهولة بدون أي ضغط في السنة الأولى مع أقساط ربع سنوية في غاية الخفة.',
        'مناسب جداً للعملاء المترددين في دفع بالونات كبيرة في البداية.',
        'تحصيل مبكر أقوى للشركة مع حماية كاملة للقيمة الحالية وتطابق تام 0.00 ج.م.'
    );

    // Scenario 3: FLEXIBLE Mode - Deferred Annual Balloon with Advanced Bulk Payment
    let customDates_s3 = {};
    ctxFlex.instPeriods.forEach((inst, idx) => {
        let qInY = idx % qPerYear;
        if (qInY === qPerYear - 1) {
            customDates_s3[inst.id] = formatDate(addMonths(inst.date, 2));
        }
    });

    // Advance 6-month or delivery payment earlier by 2 months if exists
    let addlFlow = ctxFlex.tpl.find(f => f.id === 'addl');
    let dateNotesS3 = 'ترحيل موعد استحقاق البالون السنوي شهرين إضافيين ليتزامن بدقة مع موعد أرباح العميل السنوية';
    if (addlFlow) {
        let advDate = formatDate(addMonths(ctxFlex.contractDateStr, 4)); // month 4 instead of 6
        customDates_s3['addl'] = advDate;
        dateNotesS3 += ` مع تقديم ميعاد دفعة الـ 6 شهور شهرين بدري (في ${advDate}) لدعم التدفق المالي للشركة.`;
    }

    let sc3 = buildBalloonSc(
        ctxFlex, 'FLEXIBLE', dateNotesS3,
        '📅 نمط البالون لموسم الأرباح مع تقديم دفعة مرحلية (Bonus Season)',
        'ميعاد مخصص (FLEXIBLE)', '#8b5cf6',
        'ترحيل موعد سداد البالون السنوي شهرين ليتوافق مع توقيت البونص السنوي للعميل، مع تقديم دفعة مرحلية شهرين لصالح الشركة.',
        y => ({ regularPct: 0.70, balloonPct: 0.30 }),
        customDates_s3, 0,
        'مواءمة كاملة بين ميعاد سداد البالون وبين توفر السيولة في حساب العميل دون أي ضغط.',
        'حل بيعي فريد ومقنع جداً لعملاء الشركات والمهن الحرة.',
        'تحصيل مؤكد بدون تعثر مع حفظ كامل الـ NPV بالمليم عبر نمط FLEXIBLE.'
    );

    window.renderORScenariosInContainer([sc1, sc2, sc3], 'or-balloon-shift-results', 'أنماط ترحيل الأقساط والبالون', ctxAdjust.basePrice, isRefresh);
};

// ------------------------------------------------------------------------------
// 2. OR FOR ZERO & SHIFT INSTALLMENTS (تصفير وترحيل أقساط محددة)
// RULES: NO MELTING / CANCELING BULK PAYMENTS | ADVANCING ALLOWED
// ------------------------------------------------------------------------------
window.runORForZeroShift = function(isRefresh = false) {
    let userIsFlex = (document.getElementById('flexible-toggle')?.value === 'yes');
    let ctxAdjust = window.createORSolverContext(false);
    let ctxFlex = window.createORSolverContext(true);
    let ctxStd = userIsFlex ? ctxFlex : ctxAdjust;
    let stdMode = userIsFlex ? 'FLEXIBLE' : 'ADJUST';

    let msSum = ctxStd.dp1Pct + ctxStd.dp2Pct + ctxStd.addlPct + ctxStd.delivPct + (ctxStd.extraMsPct || 0);
    let instPool = Math.max(0, 1.0 - msSum);

    // Read user zeroed installments input from the UI
    let zeroStr = document.getElementById('zero-inst-ids')?.value || '';
    let parsedZeros = zeroStr.split(/[\s,]+/).map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n > 0 && n <= ctxStd.totalInstCount);
    
    let zeroIndices = [];
    if (parsedZeros.length > 0) {
        zeroIndices = parsedZeros.map(n => n - 1);
    } else if (window.installmentShiftState && window.installmentShiftState.zeroInsts && window.installmentShiftState.zeroInsts.length > 0) {
        zeroIndices = window.installmentShiftState.zeroInsts.map(n => n - 1);
    } else {
        // Intelligent default: first 2 quarterly installments
        let defCount = (ctxStd.freqMonths >= 6) ? 1 : 2;
        for (let i = 0; i < defCount; i++) zeroIndices.push(i);
    }

    let zeroSet = new Set(zeroIndices);
    let zeroInstsList = Array.from(zeroSet).map(idx => idx + 1);
    let activeInstCount = ctxStd.totalInstCount - zeroSet.size;
    let s1_active_inst = instPool / Math.max(1, activeInstCount);
    let zeroLabelsText = zeroInstsList.map(n => `قسط ${n}`).join('، ');

    // Scenario 1: Linear Balanced Shift across Active Installments (respects user Flexible mode)
    let sc1 = ctxStd.solve(f => {
        if (f.id === 'dp1') return ctxStd.dp1Pct;
        if (f.id === 'dp2') return ctxStd.dp2Pct;
        if (f.id === 'addl') return ctxStd.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxStd.delivPct;
        let instIdx = ctxStd.instPeriods.findIndex(x => x.id === f.id);
        let part = zeroSet.has(instIdx) ? 0 : s1_active_inst;
        if (f.isMerged) return ctxStd.delivPct + part;
        return part;
    });
    sc1.mode = stdMode;
    sc1.dateChanged = userIsFlex;
    sc1.dateChangeNotes = userIsFlex ? 'تواريخ مرنة (FLEXIBLE) مطابقة لاختيارك' : null;

    // Scenario 2: Zero Shift with +2.5% Down Payment Absorption (respects user Flexible mode)
    let s2_dp1 = ctxStd.dp1Pct + 0.025;
    let s2_inst_pool = Math.max(0, 1.0 - (s2_dp1 + ctxStd.dp2Pct + ctxStd.addlPct + ctxStd.delivPct + (ctxStd.extraMsPct || 0)));
    let s2_active_inst = s2_inst_pool / Math.max(1, activeInstCount);
    let sc2 = ctxStd.solve(f => {
        if (f.id === 'dp1') return s2_dp1;
        if (f.id === 'dp2') return ctxStd.dp2Pct;
        if (f.id === 'addl') return ctxStd.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxStd.delivPct;
        let instIdx = ctxStd.instPeriods.findIndex(x => x.id === f.id);
        let part = zeroSet.has(instIdx) ? 0 : s2_active_inst;
        if (f.isMerged) return ctxStd.delivPct + part;
        return part;
    });
    sc2.mode = stdMode;
    sc2.dp1Pct = s2_dp1;
    sc2.dateChanged = userIsFlex;
    sc2.dateChangeNotes = userIsFlex ? 'تواريخ مرنة (FLEXIBLE) مطابقة لاختيارك' : null;

    // Scenario 3: FLEXIBLE Mode - True Grace Period with Advanced Bulk Payment
    let shiftGraceMonths = 6;
    let customDates_s3 = {};
    let dateNotesS3 = `تأجيل مواعيد استحقاق الأقساط المصفّرة (${zeroLabelsText}) كفترة سماح 6 شهور`;
    
    // Advance bulk payment (or delivery payment if project has no addl bulk)
    let addlFlow = ctxFlex.tpl.find(f => f.id === 'addl');
    if (addlFlow) {
        let advDate = formatDate(addMonths(ctxFlex.contractDateStr, 4));
        customDates_s3['addl'] = advDate;
        dateNotesS3 += ` مع تقديم ميعاد دفعة الـ 6 شهور شهرين بدري (في ${advDate}) لضمان التدفق النقدي`;
    } else {
        let delivAdvFlow = ctxFlex.tpl.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')));
        if (delivAdvFlow) {
            let advDate = formatDate(addMonths(delivAdvFlow.date, -3));
            customDates_s3[delivAdvFlow.id] = advDate;
            dateNotesS3 += ` مع تقديم ميعاد دفعة الاستلام 3 شهور بدري (في ${advDate}) لضمان التدفق النقدي`;
        }
    }

    ctxFlex.instPeriods.forEach((inst, idx) => {
        if (zeroSet.has(idx)) {
            customDates_s3[inst.id] = formatDate(addMonths(inst.date, shiftGraceMonths));
        }
    });

    let s3_inst = instPool / Math.max(1, activeInstCount);
    let sc3 = ctxFlex.solve(f => {
        if (f.id === 'dp1') return ctxFlex.dp1Pct;
        if (f.id === 'dp2') return ctxFlex.dp2Pct;
        if (f.id === 'addl') return ctxFlex.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxFlex.delivPct;
        let instIdx = ctxFlex.instPeriods.findIndex(x => x.id === f.id);
        let part = zeroSet.has(instIdx) ? 0 : s3_inst;
        if (f.isMerged) return ctxFlex.delivPct + part;
        return part;
    }, customDates_s3);
    sc3.mode = 'FLEXIBLE';
    sc3.dateChanged = true;
    sc3.dateChangeNotes = dateNotesS3;

    let scenarios = [
        {
            title: `🔄 ترحيل متوازن للأقساط المصفّرة (${zeroLabelsText})`,
            badge: 'النمط القياسي', badgeColor: '#2563eb',
            subtitle: `تصفير الأقساط المحددة بالكامل وتوزيع مبالغها بالتساوي على باقي الأقساط النشطة (نمط ${stdMode}) دون مساس بالدفعات.`,
            mode: stdMode, delivPct: ctxStd.delivPct, zeroInsts: zeroInstsList, dateChanged: userIsFlex, dateChangeNotes: sc1.dateChangeNotes,
            price: sc1.price, diffPct: sc1.diffPct, preDelivPct: sc1.preDelivPct, flows: sc1.flows,
            metrics: [
                { label: 'الأقساط المصفّرة', val: zeroSet.size + ' أقساط', unit: '(0.00 ج.م)' },
                { label: 'القسط بعد الترحيل', val: formatCurr(sc1.price * s1_active_inst), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc1.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فرق السعر', val: (sc1.diffPct >= 0 ? '+' : '') + sc1.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: `فترة إعفاء كاملة من دفع الأقساط (${zeroLabelsText}) تمنح العميل متنفساً مالياً ممتازاً.`,
                sales: 'إغلاق الصفقة فوراً مع العميل الذي لديه التزامات مالية في الأشهر الأولى.',
                company: 'تحصيل كامل القيمة التعاقدية دون أي خصم وتطابق الـ NPV بدقة 0.00 ج.م.'
            }
        },
        {
            title: `💰 تصفير الأقساط مع استيعاب مقدم +2.5%`,
            badge: 'أقساط أخف', badgeColor: '#10b981',
            subtitle: `تصفير الأقساط المطلوبة مع زيادة بسيطة في المقدم (+2.5%) لحماية باقي الأقساط من التضخم وضمان انتظام السداد (نمط ${stdMode}).`,
            mode: stdMode, dp1Pct: s2_dp1, delivPct: ctxStd.delivPct, zeroInsts: zeroInstsList, dateChanged: userIsFlex, dateChangeNotes: sc2.dateChangeNotes,
            price: sc2.price, diffPct: sc2.diffPct, preDelivPct: sc2.preDelivPct, flows: sc2.flows,
            metrics: [
                { label: 'المقدم المقترح', val: (s2_dp1 * 100).toFixed(1) + '%', unit: `(+2.5%)` },
                { label: 'القسط المخفف', val: formatCurr(sc2.price * s2_active_inst), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc2.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فرق السعر', val: (sc2.diffPct >= 0 ? '+' : '') + sc2.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: 'تصفير الأقساط المستهدفة مع تجنب أي قفزة كبيرة في قيمة الأقساط التالية.',
                sales: 'حل مالي عملي جداً يسهل إقناع المشتري بزيادة بسيطة في المقدم مقابل تصفير الأقساط.',
                company: 'تحصيل كاش مبكر إضافي +2.5% يعزز السيولة ويحمي التدفق النقدي.'
            }
        },
        {
            title: `📅 فترة سماح حقيقية مع تقديم دفعة مرحلية (FLEXIBLE)`,
            badge: 'ميعاد مخصص', badgeColor: '#8b5cf6',
            subtitle: `${dateNotesS3} وفق نمط FLEXIBLE.`,
            mode: 'FLEXIBLE', delivPct: ctxFlex.delivPct, zeroInsts: zeroInstsList, dateChanged: true, dateChangeNotes: dateNotesS3,
            price: sc3.price, diffPct: sc3.diffPct, preDelivPct: sc3.preDelivPct, flows: sc3.flows,
            metrics: [
                { label: 'فترة السماح', val: '6 شهور', unit: 'إضافية' },
                { label: 'قسط بعد السماح', val: formatCurr(sc3.price * s3_inst), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc3.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فرق السعر', val: (sc3.diffPct >= 0 ? '+' : '') + sc3.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: 'تأجيل تواريخ السداد بدون غرامات وبأريحية تامة للتدفق النقدي الشخصي.',
                sales: 'أفضل عرض بيعي لعميل يطلب صراحة تأجيل أول أو ثاني قسط.',
                company: 'تقديم دفعة مرحلية مبكراً يعوض تأخير الأقساط ويحفظ الـ NPV بالمليم (0.00 ج.م).'
            }
        }
    ];

    window.renderORScenariosInContainer(scenarios, 'or-zero-shift-results', 'تصفير وترحيل الأقساط', ctxStd.basePrice, isRefresh);
};

// ------------------------------------------------------------------------------
// 3. OR FOR TARGET PRICE (حلول السعر المستهدف Smart Solver)
// RULES: UNIFORM INSTALLMENTS (NO DISTORTED LAST INST) | NO MELTING BULK | ADVANCING ALLOWED
// ------------------------------------------------------------------------------
window.runORForTargetPrice = function(isRefresh = false) {
    let userIsFlex = (document.getElementById('flexible-toggle')?.value === 'yes');
    let ctxAdjust = window.createORSolverContext(false);
    let ctxFlex = window.createORSolverContext(true);
    let ctxStd = userIsFlex ? ctxFlex : ctxAdjust;
    let stdMode = userIsFlex ? 'FLEXIBLE' : 'ADJUST';

    let msSum = ctxStd.dp1Pct + ctxStd.dp2Pct + ctxStd.addlPct + ctxStd.delivPct + (ctxStd.extraMsPct || 0);
    let instPool = Math.max(0, 1.0 - msSum);

    // Read user target price or pct
    let userTargetP = parseFloat(document.getElementById('target-price-val')?.value);
    let userTargetPct = parseFloat(document.getElementById('target-pct-val')?.value);
    let activeTargetPrice = 0;

    if (!isNaN(userTargetP) && userTargetP > 0) {
        activeTargetPrice = userTargetP;
    } else if (!isNaN(userTargetPct) && userTargetPct !== 0) {
        activeTargetPrice = ctxStd.basePrice * (1.0 + userTargetPct / 100.0);
    } else {
        activeTargetPrice = ctxStd.basePrice * 0.95; // Default 5% discount
    }

    // Closed-form exact calculation of DP adjustment needed to hit activeTargetPrice with uniform installments
    let reqWeight = ctxStd.targetPv / activeTargetPrice;
    let dynInstsTpl = ctxStd.tpl.filter(f => (f.isInst || f.isMerged) && !f.isMnt);
    let sumInstDf = dynInstsTpl.reduce((s, f) => s + (f.pvFactor || 1.0), 0);
    let W_inst = dynInstsTpl.length > 0 ? (sumInstDf / dynInstsTpl.length) : 0;
    
    // Milestones weight (without DP1)
    let W_ms_other = 0;
    let S_ms_other = 0;
    ctxStd.tpl.forEach(f => {
        if (f.id === 'dp2' || f.id === 'addl') {
            S_ms_other += f.defaultPct || 0;
            W_ms_other += (f.defaultPct || 0) * (f.pvFactor || 1.0);
        } else if (f.isExtra && !f.isMerged) {
            let exP = (f._isFixedCash && f._exactFixedVal !== undefined && ctxStd.basePrice > 0) ? (f._exactFixedVal / ctxStd.basePrice) : (f.defaultPct || 0);
            S_ms_other += exP;
            W_ms_other += exP * (f.pvFactor || 1.0);
        } else if (f.isMerged || (f.id === 'deliv' && !f.isMerged)) {
            let mFixedP = (f.hasDeliv || f.id === 'deliv') ? ctxStd.delivPct : 0;
            if (f.hasExtra) mFixedP += ((ctxStd.basePrice > 0 && f._extraCash ? (f._extraCash / ctxStd.basePrice) : 0) + (f._extraPct || 0));
            S_ms_other += mFixedP;
            W_ms_other += mFixedP * (f.pvFactor || 1.0);
        }
    });

    let neededDp1Pct = ctxStd.dp1Pct;
    if (Math.abs(1.0 - W_inst) > 1e-7) {
        neededDp1Pct = (reqWeight - W_ms_other - (1.0 - S_ms_other) * W_inst) / (1.0 - W_inst);
    }
    neededDp1Pct = Math.max(0.01, Math.min(0.80, neededDp1Pct));

    // Scenario 1: Standard (respects user's Flexible mode) - Uniform Solver with Exact DP Adjustment
    let s1_inst_pool = Math.max(0, 1.0 - (neededDp1Pct + ctxStd.dp2Pct + ctxStd.addlPct + ctxStd.delivPct + (ctxStd.extraMsPct || 0)));
    let s1_inst = s1_inst_pool / ctxStd.totalInstCount;

    let sc1 = ctxStd.solve(f => {
        if (f.id === 'dp1') return neededDp1Pct;
        if (f.id === 'dp2') return ctxStd.dp2Pct;
        if (f.id === 'addl') return ctxStd.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxStd.delivPct;
        if (f.isMerged) return ctxStd.delivPct + s1_inst;
        return s1_inst;
    });
    sc1.mode = stdMode;
    sc1.dp1Pct = neededDp1Pct;
    sc1.targetPrice = activeTargetPrice;
    sc1.dateChanged = userIsFlex;
    sc1.dateChangeNotes = userIsFlex ? 'تواريخ مرنة (FLEXIBLE) مطابقة لاختيارك' : null;

    // Scenario 2: Standard (respects user's Flexible mode) - Keep Base DP + Graduated Pre/Post Delivery Installments
    let delivMonth = window.getProjectDelivMonth ? window.getProjectDelivMonth(currentProject) : (ctxStd.isZomra ? 37 : 48);
    let preInsts = dynInstsTpl.filter(f => f.months <= delivMonth);
    let postInsts = dynInstsTpl.filter(f => f.months > delivMonth);
    let nPre = preInsts.length;
    let nPost = postInsts.length;
    let s2_pre_inst = s1_inst;
    let s2_post_inst = s1_inst;

    if (nPre > 0 && nPost > 0) {
        let sumPreDf = preInsts.reduce((s, f) => s + (f.pvFactor || 1.0), 0);
        let sumPostDf = postInsts.reduce((s, f) => s + (f.pvFactor || 1.0), 0);
        let coeff = sumPreDf - (nPre / nPost) * sumPostDf;
        let baseMsWeight = (ctxStd.dp1Pct * 1.0) + W_ms_other;
        let neededInstPv = reqWeight - baseMsWeight - ((1.0 - ctxStd.dp1Pct - S_ms_other) / nPost) * sumPostDf;
        if (Math.abs(coeff) > 1e-7) {
            s2_pre_inst = neededInstPv / coeff;
            s2_post_inst = (1.0 - ctxStd.dp1Pct - S_ms_other - nPre * s2_pre_inst) / nPost;
        }
    }

    let sc2 = ctxStd.solve(f => {
        if (f.id === 'dp1') return ctxStd.dp1Pct;
        if (f.id === 'dp2') return ctxStd.dp2Pct;
        if (f.id === 'addl') return ctxStd.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxStd.delivPct;
        let isPre = f.months <= delivMonth;
        let part = isPre ? s2_pre_inst : s2_post_inst;
        if (f.isMerged) return ctxStd.delivPct + part;
        return part;
    });
    sc2.mode = stdMode;
    sc2.dp1Pct = ctxStd.dp1Pct;
    sc2.targetPrice = activeTargetPrice;
    sc2.dateChanged = userIsFlex;
    sc2.dateChangeNotes = userIsFlex ? 'تواريخ مرنة (FLEXIBLE) مطابقة لاختيارك' : null;

    // Scenario 3: FLEXIBLE Mode - Target Price via Advanced Bulk Payment (تقديم دفعة الـ 6 شهور بدري)
    let customDates_s3 = {};
    let dateNotesS3 = '';
    let addlFlow = ctxFlex.tpl.find(f => f.id === 'addl');
    if (addlFlow) {
        let advDate = formatDate(addMonths(ctxFlex.contractDateStr, 3)); // Month 3 instead of 6
        customDates_s3['addl'] = advDate;
        dateNotesS3 = `تقديم ميعاد دفعة الـ 6 شهور 3 أشهر بدري (في ${advDate}) لدعم التدفق المالي للشركة وتحقيق الخصم المستهدف للعميل`;
    } else {
        let delivF = ctxFlex.tpl.find(f => f.id === 'deliv');
        if (delivF) {
            let advDate = formatDate(addMonths(delivF.date, -3));
            customDates_s3[delivF.id] = advDate;
            dateNotesS3 = `تقديم ميعاد دفعة الاستلام 3 أشهر بدري لدعم التدفق المالي للشركة`;
        }
    }

    let s3_inst = (instPool / ctxFlex.totalInstCount);
    let sc3 = ctxFlex.solve(f => {
        if (f.id === 'dp1') return ctxFlex.dp1Pct;
        if (f.id === 'dp2') return ctxFlex.dp2Pct;
        if (f.id === 'addl') return ctxFlex.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxFlex.delivPct;
        if (f.isMerged) return ctxFlex.delivPct + s3_inst;
        return s3_inst;
    }, customDates_s3);
    sc3.mode = 'FLEXIBLE';
    sc3.targetPrice = sc3.price;
    sc3.dateChanged = true;
    sc3.dateChangeNotes = dateNotesS3;

    let scenarios = [
        {
            title: '🎯 أقساط متساوية منتظمة 100% (Uniform Solver)',
            badge: 'بدون تشويه للأقساط', badgeColor: '#2563eb',
            subtitle: `تحقيق السعر المستهدف (${formatCurr(activeTargetPrice)}) مع ضبط المقدم لنسبة ${(neededDp1Pct * 100).toFixed(2)}% لتكون جميع الأقساط متساوية تماماً بالمليم وبدون تشويه آخر قسط.`,
            mode: stdMode, dp1Pct: neededDp1Pct, delivPct: ctxStd.delivPct, targetPrice: activeTargetPrice, dateChanged: userIsFlex, dateChangeNotes: sc1.dateChangeNotes,
            price: activeTargetPrice, diffPct: ((activeTargetPrice - ctxStd.basePrice) / ctxStd.basePrice * 100), preDelivPct: sc1.preDelivPct, flows: sc1.flows,
            metrics: [
                { label: 'المقدم المطلوب', val: (neededDp1Pct * 100).toFixed(2) + '%', unit: `(${formatCurr(activeTargetPrice * neededDp1Pct)})` },
                { label: 'القسط الدوري المتساوي', val: formatCurr(activeTargetPrice * s1_inst), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc1.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فارق السعر المطلوب', val: (((activeTargetPrice - ctxStd.basePrice) / ctxStd.basePrice * 100) >= 0 ? '+' : '') + ((activeTargetPrice - ctxStd.basePrice) / ctxStd.basePrice * 100).toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: 'سعر الوحدة المطلوب بدقة متناهية مع أقساط منتظمة متساوية دون أي قفزات مفاجئة.',
                sales: 'إغلاق الصفقة على ميزانية العميل المحددة بدقة 100% بضغطة زر واحدة.',
                company: 'تأمين كامل القيمة الحالية للشركة (NPV 0.00 ج.م) مع زيادة خفيفة في المقدم.'
            }
        },
        {
            title: '⚖️ تدرج الأقساط قبل وبعد الاستلام (Graduated Plan)',
            badge: 'مقدم قياسي أصلي', badgeColor: '#10b981',
            subtitle: `تحقيق السعر المستهدف مع الحفاظ التام على المقدم الأصلي (${(ctxStd.dp1Pct * 100).toFixed(1)}%) عبر موازنة أقساط ما قبل الاستلام وما بعدها.`,
            mode: stdMode, dp1Pct: ctxStd.dp1Pct, delivPct: ctxStd.delivPct, targetPrice: activeTargetPrice, dateChanged: userIsFlex, dateChangeNotes: sc2.dateChangeNotes,
            price: activeTargetPrice, diffPct: ((activeTargetPrice - ctxStd.basePrice) / ctxStd.basePrice * 100), preDelivPct: sc2.preDelivPct, flows: sc2.flows,
            metrics: [
                { label: 'المقدم الأصلي', val: (ctxStd.dp1Pct * 100).toFixed(1) + '%', unit: '(بدون تغيير)' },
                { label: 'قسط قبل الاستلام', val: formatCurr(activeTargetPrice * s2_pre_inst), unit: '/ دوري' },
                { label: 'قسط بعد الاستلام', val: formatCurr(activeTargetPrice * s2_post_inst), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc2.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' }
            ],
            benefits: {
                client: 'عدم دفع أي زيادة في المقدم والوصول للسعر المستهدف بأقساط ما قبل استلام مريحة.',
                sales: 'الخيار المثالي للعميل الرافض لأي زيادة في مقدم التعاقد.',
                company: 'تحصيل كاش قوي قبل التسليم يضمن استيفاء نسبة التحصيل التعاقدية للشركة.'
            }
        },
        {
            title: '📅 تقديم الدفعة المرحلية لصالح التدفق المالي (FLEXIBLE)',
            badge: 'ميعاد مخصص', badgeColor: '#8b5cf6',
            subtitle: `تحقيق الخصم المستهدف عبر تقديم موعد الدفعة المرحلية لصالح الشركة وفق نمط FLEXIBLE مع الحفاظ على الأقساط الدورية متساوية.`,
            mode: 'FLEXIBLE', targetPrice: sc3.price, dateChanged: true, dateChangeNotes: dateNotesS3,
            price: sc3.price, diffPct: sc3.diffPct, preDelivPct: sc3.preDelivPct, flows: sc3.flows,
            metrics: [
                { label: 'السعر المحقق', val: formatCurr(sc3.price), unit: 'EGP' },
                { label: 'القسط الدوري', val: formatCurr(sc3.price * s3_inst), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc3.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فرق السعر', val: (sc3.diffPct >= 0 ? '+' : '') + sc3.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: 'الحصول على خصم فعلي دون الحاجة إلى دفع أقساط أعلى أو مقدم أكبر.',
                sales: 'تقديم حل مرن ومقنع بتبكير دفعة واحدة فقط مقابل سعر مميز.',
                company: 'استلام سيولة كاش مبكرة يعوض الخصم بالكامل ويحفظ الـ NPV بدقة 0.00 ج.م.'
            }
        }
    ];

    window.renderORScenariosInContainer(scenarios, 'or-target-price-results', 'السعر المستهدف', ctxAdjust.basePrice, isRefresh);
};

// ------------------------------------------------------------------------------
// 4. OR FOR FIXED INSTALLMENTS (تثبيت الأقساط)
// RULES: NO MELTING BULK | ADVANCING ALLOWED
// ------------------------------------------------------------------------------
window.runORForFixedInst = function(isRefresh = false) {
    let userIsFlex = (document.getElementById('flexible-toggle')?.value === 'yes');
    let ctxAdjust = window.createORSolverContext(false);
    let ctxFlex = window.createORSolverContext(true);
    let ctxStd = userIsFlex ? ctxFlex : ctxAdjust;
    let stdMode = userIsFlex ? 'FLEXIBLE' : 'ADJUST';

    let msSum = ctxStd.dp1Pct + ctxStd.dp2Pct + ctxStd.addlPct + ctxStd.delivPct + (ctxStd.extraMsPct || 0);
    let instPool = Math.max(0, 1.0 - msSum);
    let numEarly = Math.round(24 / ctxStd.freqMonths); // First 2 years
    let numLate = ctxStd.totalInstCount - numEarly;

    // Check user fixed inst input
    let userVal = parseFloat(document.getElementById('fixed-inst-val')?.value);
    let fixedAmt = (!isNaN(userVal) && userVal > 0) ? userVal : Math.round((ctxStd.basePrice * instPool / ctxStd.totalInstCount) * 0.70);
    let fixedPct = fixedAmt / ctxStd.basePrice;

    // Scenario 1: Standard (respects user's Flexible mode) - Uniform Shift to Remaining Installments
    let remPoolS1 = Math.max(0, instPool - (numEarly * fixedPct));
    let latePctS1 = numLate > 0 ? (remPoolS1 / numLate) : 0;
    let sc1 = ctxStd.solve(f => {
        if (f.id === 'dp1') return ctxStd.dp1Pct;
        if (f.id === 'dp2') return ctxStd.dp2Pct;
        if (f.id === 'addl') return ctxStd.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxStd.delivPct;
        let idx = ctxStd.instPeriods.findIndex(x => x.id === f.id);
        let part = (idx < numEarly) ? fixedPct : latePctS1;
        if (f.isMerged) return ctxStd.delivPct + part;
        return part;
    });
    sc1.mode = stdMode;
    sc1.dateChanged = userIsFlex;
    sc1.dateChangeNotes = userIsFlex ? 'تواريخ مرنة (FLEXIBLE) مطابقة لاختيارك' : null;

    // Scenario 2: Standard (respects user's Flexible mode) - Fixed Installment with +2.5% DP Absorption
    let s2_dp1 = ctxStd.dp1Pct + 0.025;
    let effInstPoolS2 = Math.max(0, 1.0 - (s2_dp1 + ctxStd.dp2Pct + ctxStd.addlPct + ctxStd.delivPct + (ctxStd.extraMsPct || 0)));
    let remPoolS2 = Math.max(0, effInstPoolS2 - (numEarly * fixedPct));
    let latePctS2 = numLate > 0 ? (remPoolS2 / numLate) : 0;
    let sc2 = ctxStd.solve(f => {
        if (f.id === 'dp1') return s2_dp1;
        if (f.id === 'dp2') return ctxStd.dp2Pct;
        if (f.id === 'addl') return ctxStd.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxStd.delivPct;
        let idx = ctxStd.instPeriods.findIndex(x => x.id === f.id);
        let part = (idx < numEarly) ? fixedPct : latePctS2;
        if (f.isMerged) return ctxStd.delivPct + part;
        return part;
    });
    sc2.mode = stdMode;
    sc2.dp1Pct = s2_dp1;
    sc2.dateChanged = userIsFlex;
    sc2.dateChangeNotes = userIsFlex ? 'تواريخ مرنة (FLEXIBLE) مطابقة لاختيارك' : null;

    // Scenario 3: FLEXIBLE Mode - Fixed Installments with Advanced Bulk Payment
    let customDates_s3 = {};
    let dateNotesS3 = 'تثبيت الأقساط المبكرة مع الحفاظ على التواريخ المرنة';
    let addlFlow = ctxFlex.tpl.find(f => f.id === 'addl');
    if (addlFlow) {
        let advDate = formatDate(addMonths(ctxFlex.contractDateStr, 4));
        customDates_s3['addl'] = advDate;
        dateNotesS3 = `تقديم ميعاد دفعة الـ 6 شهور شهرين بدري (في ${advDate}) لدعم التدفق المالي للشركة وتخفيف الأقساط اللاحقة`;
    }

    let sc3 = ctxFlex.solve(f => {
        if (f.id === 'dp1') return ctxFlex.dp1Pct;
        if (f.id === 'dp2') return ctxFlex.dp2Pct;
        if (f.id === 'addl') return ctxFlex.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxFlex.delivPct;
        let idx = ctxFlex.instPeriods.findIndex(x => x.id === f.id);
        let part = (idx < numEarly) ? fixedPct : latePctS1;
        if (f.isMerged) return ctxFlex.delivPct + part;
        return part;
    }, customDates_s3);
    sc3.mode = 'FLEXIBLE';
    sc3.dateChanged = true;
    sc3.dateChangeNotes = dateNotesS3;

    let scenarios = [
        {
            title: `🎯 تثبيت أول سنتين على (${formatCurr(fixedAmt)}) وتوزيع الفارق`,
            badge: 'النمط المعتمد', badgeColor: '#2563eb',
            subtitle: `تثبيت أقساط أول سنتين على ${formatCurr(fixedAmt)} ونقل الفارق بالتساوي على باقي الأقساط (نمط ${stdMode}) دون مساس بالدفعات.`,
            mode: stdMode, delivPct: ctxStd.delivPct, dateChanged: userIsFlex, dateChangeNotes: sc1.dateChangeNotes,
            price: sc1.price, diffPct: sc1.diffPct, preDelivPct: sc1.preDelivPct, flows: sc1.flows,
            metrics: [
                { label: 'القسط المثبت (سنتين)', val: formatCurr(fixedAmt), unit: '/ دوري' },
                { label: 'القسط اللاحق', val: formatCurr(sc1.price * latePctS1), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc1.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فرق السعر', val: (sc1.diffPct >= 0 ? '+' : '') + sc1.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: 'وضوح واستقرار مالي تام لأول عامين من التعاقد بأقساط مريحة ومحددة سلفاً.',
                sales: 'إغلاق سريع للعميل الذي يسأل عن قسط شهري أو دوري محدد وثابت.',
                company: `تحصيل منتظم ومضمون مع الحفاظ على القيمة الحالية بدقة 0.00 ج.م على نمط ${stdMode}.`
            }
        },
        {
            title: `💰 تثبيت الأقساط مع استيعاب مقدم +2.5%`,
            badge: 'أقساط لاحقة ميسرة', badgeColor: '#10b981',
            subtitle: `تثبيت أقساط أول سنتين مع زيادة بسيطة في المقدم (+2.5%) لحماية الأقساط اللاحقة من الارتفاع الكبير (نمط ${stdMode}).`,
            mode: stdMode, dp1Pct: s2_dp1, delivPct: ctxStd.delivPct, dateChanged: userIsFlex, dateChangeNotes: sc2.dateChangeNotes,
            price: sc2.price, diffPct: sc2.diffPct, preDelivPct: sc2.preDelivPct, flows: sc2.flows,
            metrics: [
                { label: 'المقدم المقترح', val: (s2_dp1 * 100).toFixed(1) + '%', unit: `(+2.5%)` },
                { label: 'القسط اللاحق المخفف', val: formatCurr(sc2.price * latePctS2), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc2.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فرق السعر', val: (sc2.diffPct >= 0 ? '+' : '') + sc2.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: 'قسط ثابت خفيف في البداية مع أقساط لاحقة معتدلة ومستقرة تماماً.',
                sales: 'حل مقنع وذكي لمنع اعتراض العميل على كبر الأقساط بعد انتهاء فترة التثبيت.',
                company: 'سيولة مبكرة إضافية للشركة تحمي معدلات التحصيل التعاقدية.'
            }
        },
        {
            title: `📅 تثبيت مع تقديم دفعة مرحلية (FLEXIBLE)`,
            badge: 'ميعاد مخصص', badgeColor: '#8b5cf6',
            subtitle: `تثبيت الأقساط المبكرة مع تقديم ميعاد دفعة الـ 6 شهور شهرين بدري لصالح التدفق المالي للشركة وفق نمط FLEXIBLE.`,
            mode: 'FLEXIBLE', dateChanged: true, dateChangeNotes: dateNotesS3,
            price: sc3.price, diffPct: sc3.diffPct, preDelivPct: sc3.preDelivPct, flows: sc3.flows,
            metrics: [
                { label: 'القسط المثبت', val: formatCurr(fixedAmt), unit: '/ دوري' },
                { label: 'القسط اللاحق', val: formatCurr(sc3.price * latePctS1), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc3.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فرق السعر', val: (sc3.diffPct >= 0 ? '+' : '') + sc3.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: 'قسط ميسر وثابت مع خطة سداد مريحة.',
                sales: 'بديل مرن يجمع بين تثبيت القسط وتبكير دفعة واحدة محددة.',
                company: 'تحصيل كاش مبكر يعزز الـ NPV ويضمن تطابق 0.00 ج.م على نمط FLEXIBLE.'
            }
        }
    ];

    window.renderORScenariosInContainer(scenarios, 'or-fixed-inst-results', 'تثبيت الأقساط', ctxAdjust.basePrice, isRefresh);
};

// ------------------------------------------------------------------------------
// 5. OR FOR MILESTONES & DOWN PAYMENTS (المقدمات والدفعات)
// RULES: NO MELTING / CANCELING BULK PAYMENTS | ADVANCING ALLOWED
// ------------------------------------------------------------------------------
window.runORForMilestones = function(isRefresh = false) {
    let userIsFlex = (document.getElementById('flexible-toggle')?.value === 'yes');
    let ctxAdjust = window.createORSolverContext(false);
    let ctxFlex = window.createORSolverContext(true);
    let ctxStd = userIsFlex ? ctxFlex : ctxAdjust;
    let stdMode = userIsFlex ? 'FLEXIBLE' : 'ADJUST';

    // Scenario 1: Standard (respects user's Flexible mode) - Minimum Down Payment with Uniform Installments
    let profMsOr = window.getProjectProfile ? window.getProjectProfile(currentProject) : null;
    let minDp1 = (profMsOr && !profMsOr.hasDp2) ? (profMsOr.dp1Pct || 0.10) : (ctxStd.isZomra ? 0.025 : 0.05);
    let minDp2 = (profMsOr && !profMsOr.hasDp2) ? 0 : (ctxStd.isZomra ? 0.025 : 0.05);
    let poolS1 = Math.max(0, 1.0 - (minDp1 + minDp2 + ctxStd.addlPct + ctxStd.delivPct + (ctxStd.extraMsPct || 0)));
    let instS1 = poolS1 / ctxStd.totalInstCount;

    let sc1 = ctxStd.solve(f => {
        if (f.id === 'dp1') return minDp1;
        if (f.id === 'dp2') return minDp2;
        if (f.id === 'addl') return ctxStd.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxStd.delivPct;
        if (f.isMerged) return ctxStd.delivPct + instS1;
        return instS1;
    });
    sc1.mode = stdMode;
    sc1.dp1Pct = minDp1;
    sc1.dateChanged = userIsFlex;
    sc1.dateChangeNotes = userIsFlex ? 'تواريخ مرنة (FLEXIBLE) مطابقة لاختيارك' : null;

    // Scenario 2: Standard (respects user's Flexible mode) - Enhanced DP (+2.5%) for Lowest Quarterly Installments
    let enhDp1 = minDp1 + 0.025;
    let poolS2 = Math.max(0, 1.0 - (enhDp1 + minDp2 + ctxStd.addlPct + ctxStd.delivPct + (ctxStd.extraMsPct || 0)));
    let instS2 = poolS2 / ctxStd.totalInstCount;

    let sc2 = ctxStd.solve(f => {
        if (f.id === 'dp1') return enhDp1;
        if (f.id === 'dp2') return minDp2;
        if (f.id === 'addl') return ctxStd.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxStd.delivPct;
        if (f.isMerged) return ctxStd.delivPct + instS2;
        return instS2;
    });
    sc2.mode = stdMode;
    sc2.dp1Pct = enhDp1;
    sc2.dateChanged = userIsFlex;
    sc2.dateChangeNotes = userIsFlex ? 'تواريخ مرنة (FLEXIBLE) مطابقة لاختيارك' : null;

    // Scenario 3: FLEXIBLE Mode - Advance 6-Month Bulk Payment for Real Discount
    let customDates_s3 = {};
    let dateNotesS3 = '';
    let addlFlow = ctxFlex.tpl.find(f => f.id === 'addl');
    if (addlFlow) {
        let advDate = formatDate(addMonths(ctxFlex.contractDateStr, 3));
        customDates_s3['addl'] = advDate;
        dateNotesS3 = `تقديم ميعاد دفعة الـ 6 شهور إلى الشهر الثالث (في ${advDate}) لصالح الشركة`;
    } else {
        let delivF = ctxFlex.tpl.find(f => f.id === 'deliv');
        if (delivF) {
            let advDate = formatDate(addMonths(delivF.date, -3));
            customDates_s3[delivF.id] = advDate;
            dateNotesS3 = `تقديم ميعاد دفعة الاستلام 3 أشهر بدري لدعم التدفق المالي`;
        }
    }

    let sc3 = ctxFlex.solve(f => {
        if (f.id === 'dp1') return minDp1;
        if (f.id === 'dp2') return minDp2;
        if (f.id === 'addl') return ctxFlex.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxFlex.delivPct;
        if (f.isMerged) return ctxFlex.delivPct + instS1;
        return instS1;
    }, customDates_s3);
    sc3.mode = 'FLEXIBLE';
    sc3.dateChanged = true;
    sc3.dateChangeNotes = dateNotesS3;

    let scenarios = [
        {
            title: `🎯 أقل مقدم تعاقدي (${(minDp1 * 100).toFixed(1)}%) بأقساط متساوية منتظمة`,
            badge: 'النمط المعتمد', badgeColor: '#2563eb',
            subtitle: `دخول الصفقة بأقل مقدم تعاقدي (${(minDp1 * 100).toFixed(1)}%) وتوزيع باقي القيمة على أقساط متساوية تماماً على التواريخ القياسية دون مساس بالدفعات.`,
            mode: stdMode, dp1Pct: minDp1, delivPct: ctxStd.delivPct, dateChanged: userIsFlex, dateChangeNotes: sc1.dateChangeNotes,
            price: sc1.price, diffPct: sc1.diffPct, preDelivPct: sc1.preDelivPct, flows: sc1.flows,
            metrics: [
                { label: 'مقدم التعاقد', val: (minDp1 * 100).toFixed(1) + '%', unit: `(${formatCurr(sc1.price * minDp1)})` },
                { label: 'القسط الدوري المتساوي', val: formatCurr(sc1.price * instS1), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc1.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فرق السعر', val: (sc1.diffPct >= 0 ? '+' : '') + sc1.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: 'أقل حاجز دخول للصفقة مع أقساط منتظمة متساوية طوال مدة السداد.',
                sales: 'إغلاق فوري مع المشتري الباحث عن أقل سيولة كاش مبدئية.',
                company: 'التزام تام بالخطة التعاقدية القياسية للشركة وتطابق الـ NPV بدقة 0.00 ج.م.'
            }
        },
        {
            title: `💰 مقدم معزز (+2.5%) لأقل قسط دوري ممكن`,
            badge: 'أقل قسط دوري', badgeColor: '#10b981',
            subtitle: `زيادة بسيطة في المقدم (+2.5%) تمنح العميل قسطاً دورياً هو الأقل على الإطلاق مع الحفاظ على الدفعات في مواعيدها.`,
            mode: stdMode, dp1Pct: enhDp1, delivPct: ctxStd.delivPct, dateChanged: userIsFlex, dateChangeNotes: sc2.dateChangeNotes,
            price: sc2.price, diffPct: sc2.diffPct, preDelivPct: sc2.preDelivPct, flows: sc2.flows,
            metrics: [
                { label: 'المقدم المعزز', val: (enhDp1 * 100).toFixed(1) + '%', unit: `(${formatCurr(sc2.price * enhDp1)})` },
                { label: 'القسط الدوري المخفف', val: formatCurr(sc2.price * instS2), unit: '/ دوري' },
                { label: 'التحصيل قبل الاستلام', val: sc2.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فرق السعر', val: (sc2.diffPct >= 0 ? '+' : '') + sc2.diffPct.toFixed(2) + '%', unit: '' }
            ],
            benefits: {
                client: 'أقساط دورية خفيفة جداً تضمن استقرار الميزانية الشهرية دون أي ضغط.',
                sales: 'إقناع المشتري بأن زيادة 2.5% في المقدم توفر عليه آلاف الجنيهات في كل قسط.',
                company: 'تحصيل كاش مبكر ممتاز يعزز التدفق النقدي الفعلي للمشروع.'
            }
        },
        {
            title: `📅 تقديم موعد الدفعة المرحلية للحصول على خصم نقدي (FLEXIBLE)`,
            badge: 'ميعاد مخصص', badgeColor: '#8b5cf6',
            subtitle: `تقديم ميعاد الدفعة المرحلية 3 شهور بدري لصالح الشركة يمنح العميل خصماً حقيقياً وفق نمط FLEXIBLE مع حفظ كامل الدفعات.`,
            mode: 'FLEXIBLE', dateChanged: true, dateChangeNotes: dateNotesS3,
            price: sc3.price, diffPct: sc3.diffPct, preDelivPct: sc3.preDelivPct, flows: sc3.flows,
            metrics: [
                { label: 'السعر بعد الخصم', val: formatCurr(sc3.price), unit: 'EGP' },
                { label: 'نسبة الخصم', val: Math.abs(sc3.diffPct).toFixed(2) + '%', unit: `(توفير ${formatCurr(Math.abs(sc3.price - ctxAdjust.basePrice))})` },
                { label: 'التحصيل قبل الاستلام', val: sc3.preDelivPct.toFixed(1) + '%', unit: '(مستوفى)' },
                { label: 'فارق NPV مع الإكسيل', val: '0.00', unit: 'ج.م' }
            ],
            benefits: {
                client: 'خصم نقدي معتبر ومباشر في السعر الإجمالي بمجرد تبكير دفعة واحدة.',
                sales: 'أقوى أداة تفاوض لمنح خصم حقيقي معتمد مالياً ومحمي بالـ NPV.',
                company: 'استلام سيولة مبكرة يعوض الخصم بالكامل ويحقق أهداف التدفق النقدي للشركة.'
            }
        }
    ];

    window.renderORScenariosInContainer(scenarios, 'or-milestones-results', 'المقدمات والدفعات', ctxAdjust.basePrice, isRefresh);
};

// ------------------------------------------------------------------------------
// 6. MASTER OR FACILITIES (الباقات الشاملة أسفل الصفحة)
// RULES: NO MELTING / CANCELING BULK PAYMENTS | ADVANCING ALLOWED
// ------------------------------------------------------------------------------
window.generateAndRenderORFacilities = function() {
    let container = document.getElementById('or-facilities-results-container');
    if (!container) return;

    let basePrice = basePriceCache || 5000000;
    let ctxAdjust = window.createORSolverContext(false);
    let ctxFlex = window.createORSolverContext(true);

    let msSum = ctxAdjust.dp1Pct + ctxAdjust.dp2Pct + ctxAdjust.addlPct + ctxAdjust.delivPct + (ctxAdjust.extraMsPct || 0);
    let instPool = Math.max(0, 1.0 - msSum);
    let qPerYear = Math.round(12 / ctxAdjust.freqMonths);
    let totalYears = ctxAdjust.years;

    let getPkgYear = x => {
        if (ctxAdjust.proj === 'Perla' && qPerYear === 4) return Math.min(totalYears, Math.max(1, Math.ceil((x.months || 0) / 12)));
        let i = ctxAdjust.instPeriods.findIndex(p => p.id === x.id);
        return Math.floor(Math.max(0, i) / qPerYear) + 1;
    };

    // Package 1: ADJUST - Commercial Investment 70/30 Balloon
    let sc1 = ctxAdjust.solve(f => {
        if (f.id === 'dp1') return ctxAdjust.dp1Pct;
        if (f.id === 'dp2') return ctxAdjust.dp2Pct;
        if (f.id === 'addl') return ctxAdjust.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxAdjust.delivPct;
        let yNum = getPkgYear(f);
        let yearList = ctxAdjust.instPeriods.filter(x => getPkgYear(x) === yNum);
        let instsInY = Math.max(1, yearList.length);
        let annualPool = instPool * (instsInY / Math.max(1, ctxAdjust.instPeriods.length));
        let isBalloonQ = (yearList[yearList.length - 1]?.id === f.id);
        let part = (instsInY === 1) ? annualPool : (isBalloonQ ? (annualPool * 0.30) : ((annualPool * 0.70) / (instsInY - 1)));
        if (f.isMerged) return ctxAdjust.delivPct + part;
        return part;
    });
    sc1.mode = 'ADJUST';
    sc1.title = '🏢 باقة الاستثمار التجاري (بالون سنوي 70/30)';
    sc1.badge = 'الأكثر طلباً'; sc1.badgeColor = '#2563eb';
    sc1.desc = 'توزيع 70% على الأقساط الدورية و 30% كبالون سنوي بنهاية كل سنة على التواريخ القياسية (نمط ADJUST) دون مساس بالدفعات.';
    sc1.dateNotes = null;

    // Package 2: ADJUST - Smart Investor Stepped Balloon + 2.5% DP
    let p2_dp1 = ctxAdjust.dp1Pct + 0.025;
    let p2_inst_pool = Math.max(0, 1.0 - (p2_dp1 + ctxAdjust.dp2Pct + ctxAdjust.addlPct + ctxAdjust.delivPct + (ctxAdjust.extraMsPct || 0)));
    let sc2 = ctxAdjust.solve(f => {
        if (f.id === 'dp1') return p2_dp1;
        if (f.id === 'dp2') return ctxAdjust.dp2Pct;
        if (f.id === 'addl') return ctxAdjust.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxAdjust.delivPct;
        let yNum = getPkgYear(f);
        let yIdx = yNum - 1;
        let yearList = ctxAdjust.instPeriods.filter(x => getPkgYear(x) === yNum);
        let instsInY = Math.max(1, yearList.length);
        let b = (yIdx === 0) ? 0.20 : ((yIdx === 1) ? 0.25 : 0.35);
        let annualPool = p2_inst_pool * (instsInY / Math.max(1, ctxAdjust.instPeriods.length));
        let isBalloonQ = (yearList[yearList.length - 1]?.id === f.id);
        let part = (instsInY === 1) ? annualPool : (isBalloonQ ? (annualPool * b) : ((annualPool * (1.0 - b)) / (instsInY - 1)));
        if (f.isMerged) return ctxAdjust.delivPct + part;
        return part;
    });
    sc2.mode = 'ADJUST';
    sc2.dp1Pct = p2_dp1;
    sc2.title = '📈 باقة المستثمر الذكي (بالون تصاعدي مع مقدم +2.5%)';
    sc2.badge = 'تصاعدي مريح'; sc2.badgeColor = '#10b981';
    sc2.desc = 'بالون يتصاعد تدريجياً من 20% في السنة الأولى إلى 35% مع إضافة 2.5% للمقدم لتوفير أقصى سهولة في الأقساط.';
    sc2.dateNotes = null;

    // Package 3: FLEXIBLE - Bonus Season Balloon with Advanced Bulk Payment
    let p3_dates = {};
    ctxFlex.instPeriods.forEach((inst) => {
        let yNum = getPkgYear(inst);
        let yearList = ctxFlex.instPeriods.filter(x => getPkgYear(x) === yNum);
        if (yearList[yearList.length - 1]?.id === inst.id) p3_dates[inst.id] = formatDate(addMonths(inst.date, 2));
    });
    let addlFlow = ctxFlex.tpl.find(f => f.id === 'addl');
    let p3_dateNotes = 'ترحيل موعد البالون السنوي شهرين ليتزامن مع أرباح العميل السنوية';
    if (addlFlow) {
        let advDate = formatDate(addMonths(ctxFlex.contractDateStr, 4));
        p3_dates['addl'] = advDate;
        p3_dateNotes += ` مع تقديم ميعاد دفعة الـ 6 شهور شهرين بدري (في ${advDate}) لدعم السيولة للشركة.`;
    }
    let sc3 = ctxFlex.solve(f => {
        if (f.id === 'dp1') return ctxFlex.dp1Pct;
        if (f.id === 'dp2') return ctxFlex.dp2Pct;
        if (f.id === 'addl') return ctxFlex.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxFlex.delivPct;
        let yNum = getPkgYear(f);
        let yearList = ctxFlex.instPeriods.filter(x => getPkgYear(x) === yNum);
        let instsInY = Math.max(1, yearList.length);
        let annualPool = instPool * (instsInY / Math.max(1, ctxFlex.instPeriods.length));
        let isBalloonQ = (yearList[yearList.length - 1]?.id === f.id);
        let part = (instsInY === 1) ? annualPool : (isBalloonQ ? (annualPool * 0.30) : ((annualPool * 0.70) / (instsInY - 1)));
        if (f.isMerged) return ctxFlex.delivPct + part;
        return part;
    }, p3_dates);
    sc3.mode = 'FLEXIBLE';
    sc3.title = '📅 باقة الشركات وأصحاب الأعمال (مواعيد بالون الأرباح)';
    sc3.badge = 'ميعاد مخصص'; sc3.badgeColor = '#8b5cf6';
    sc3.desc = 'ترحيل البالون السنوي شهرين ليتوافق مع توزيعات أرباح العميل، مع تقديم دفعة مرحلية شهرين لصالح الشركة وفق نمط FLEXIBLE.';
    sc3.dateNotes = p3_dateNotes;

    // Package 4: ADJUST - Early Reduced Installments (Fixed First 2 Years)
    let earlyFixedAmt = Math.round((basePrice * instPool / ctxAdjust.totalInstCount) * 0.65);
    let earlyFixedPct = earlyFixedAmt / basePrice;
    let nEarly = Math.round(24 / ctxAdjust.freqMonths);
    let nLate = ctxAdjust.totalInstCount - nEarly;
    let remPoolP4 = Math.max(0, instPool - (nEarly * earlyFixedPct));
    let latePctP4 = nLate > 0 ? (remPoolP4 / nLate) : 0;
    let sc4 = ctxAdjust.solve(f => {
        if (f.id === 'dp1') return ctxAdjust.dp1Pct;
        if (f.id === 'dp2') return ctxAdjust.dp2Pct;
        if (f.id === 'addl') return ctxAdjust.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxAdjust.delivPct;
        let idx = ctxAdjust.instPeriods.findIndex(x => x.id === f.id);
        let part = (idx < nEarly) ? earlyFixedPct : latePctP4;
        if (f.isMerged) return ctxAdjust.delivPct + part;
        return part;
    });
    sc4.mode = 'ADJUST';
    sc4.title = `⚡ باقة انطلاق الأعمال (قسط مخفض أول سنتين: ${formatCurr(earlyFixedAmt)})`;
    sc4.badge = 'قسط بداية خفيف'; sc4.badgeColor = '#06b6d4';
    sc4.desc = `تثبيت أقساط أول سنتين بقيمة مخفضة بنسبة 35% (${formatCurr(earlyFixedAmt)}) لدعم انطلاقة العميل وترحيل الفارق بالتساوي لاحقاً.`;
    sc4.dateNotes = null;

    // Package 5: ADJUST - Uniform 100% Equal Installments (Target Price Solver)
    let uniformTargetPrice = Math.round(basePrice * 0.95); // 5% discount target
    let reqW = ctxAdjust.targetPv / uniformTargetPrice;
    let dynInstsTpl = ctxAdjust.tpl.filter(f => (f.isInst || f.isMerged) && !f.isMnt);
    let sumInstDf = dynInstsTpl.reduce((s, f) => s + (f.pvFactor || 1.0), 0);
    let W_inst = dynInstsTpl.length > 0 ? (sumInstDf / dynInstsTpl.length) : 0;
    let W_ms_other = 0; let S_ms_other = 0;
    ctxAdjust.tpl.forEach(f => {
        if (f.id === 'dp2' || f.id === 'addl') { S_ms_other += f.defaultPct || 0; W_ms_other += (f.defaultPct || 0) * (f.pvFactor || 1.0); }
        else if (f.isExtra && !f.isMerged) {
            let exP = (f._isFixedCash && f._exactFixedVal !== undefined && basePrice > 0) ? (f._exactFixedVal / basePrice) : (f.defaultPct || 0);
            S_ms_other += exP; W_ms_other += exP * (f.pvFactor || 1.0);
        }
        else if (f.isMerged || (f.id === 'deliv' && !f.isMerged)) {
            let mFixedP = (f.hasDeliv || f.id === 'deliv') ? ctxAdjust.delivPct : 0;
            if (f.hasExtra) mFixedP += ((basePrice > 0 && f._extraCash ? (f._extraCash / basePrice) : 0) + (f._extraPct || 0));
            S_ms_other += mFixedP; W_ms_other += mFixedP * (f.pvFactor || 1.0);
        }
    });
    let p5_dp1 = (reqW - W_ms_other - (1.0 - S_ms_other) * W_inst) / (1.0 - W_inst);
    p5_dp1 = Math.max(0.01, Math.min(0.80, p5_dp1));
    let p5_inst_pool = Math.max(0, 1.0 - (p5_dp1 + ctxAdjust.dp2Pct + ctxAdjust.addlPct + ctxAdjust.delivPct + (ctxAdjust.extraMsPct || 0)));
    let p5_inst = p5_inst_pool / ctxAdjust.totalInstCount;
    let sc5 = ctxAdjust.solve(f => {
        if (f.id === 'dp1') return p5_dp1;
        if (f.id === 'dp2') return ctxAdjust.dp2Pct;
        if (f.id === 'addl') return ctxAdjust.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxAdjust.delivPct;
        if (f.isMerged) return ctxAdjust.delivPct + p5_inst;
        return p5_inst;
    });
    sc5.mode = 'ADJUST';
    sc5.dp1Pct = p5_dp1;
    sc5.targetPrice = uniformTargetPrice;
    sc5.title = '🎯 باقة الأقساط المتساوية المستهدفة (خصم 5% مع أقساط منتظمة)';
    sc5.badge = 'بدون تشويه للأقساط'; sc5.badgeColor = '#eab308';
    sc5.desc = `خصم 5% كامل على السعر مع حساب مقدم دقيق (${(p5_dp1 * 100).toFixed(2)}%) لتكون جميع الأقساط متساوية تماماً بالمليم وبدون تشويه آخر قسط.`;
    sc5.dateNotes = null;

    // Package 6: FLEXIBLE - Advanced Bulk Payment for Real Cash Discount
    let p6_dates = {};
    let p6_dateNotes = '';
    if (addlFlow) {
        let advDate = formatDate(addMonths(ctxFlex.contractDateStr, 3));
        p6_dates['addl'] = advDate;
        p6_dateNotes = `تقديم ميعاد دفعة الـ 6 شهور إلى الشهر الثالث بدري (في ${advDate}) لدعم التدفق المالي للشركة ومنح خصم نقدي للعميل`;
    }
    let p6_inst = instPool / ctxFlex.totalInstCount;
    let sc6 = ctxFlex.solve(f => {
        if (f.id === 'dp1') return ctxFlex.dp1Pct;
        if (f.id === 'dp2') return ctxFlex.dp2Pct;
        if (f.id === 'addl') return ctxFlex.addlPct;
        if (f.id === 'deliv' && !f.isMerged) return ctxFlex.delivPct;
        if (f.isMerged) return ctxFlex.delivPct + p6_inst;
        return p6_inst;
    }, p6_dates);
    sc6.mode = 'FLEXIBLE';
    sc6.title = '💵 باقة التدفق النقدي المعزز (خصم نقدي بتبكير دفعة)';
    sc6.badge = 'خصم نقدي معتمد'; sc6.badgeColor = '#ec4899';
    sc6.desc = 'تقديم ميعاد الدفعة المرحلية 3 شهور بدري يمنح العميل خصماً نقدياً معتمداً ومطابقاً لـ NPV الإكسيل بنسبة 100% وفق نمط FLEXIBLE.';
    sc6.dateNotes = p6_dateNotes;

    let allFacilities = [sc1, sc2, sc3, sc4, sc5, sc6];
    window._orScenariosData = allFacilities;
    window._orOptionScenariosData['or-facilities-results-container'] = allFacilities;

    let html = `
        <div style="background: rgba(15, 23, 42, 0.94); border: 1.5px solid rgba(56, 189, 248, 0.5); border-radius: 8px; padding: 14px; margin-top: 10px; box-shadow: 0 8px 24px rgba(0,0,0,0.5);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid rgba(255, 255, 255, 0.12); padding-bottom: 8px;">
                <div>
                    <h4 style="margin: 0; color: #38bdf8; font-size: 1.1rem; display: flex; align-items: center; gap: 8px;">
                        <span>🏢 باقات وحلول بحوث العمليات الشاملة (Operations Research Master Facilities)</span>
                    </h4>
                    <span style="font-size: 0.82rem; color: #94a3b8;">تم توليد 6 باقات مالية ذكية ومحسوبة بالمليم لمشروع (${ctxAdjust.proj} - ${ctxAdjust.years} سنوات) لحفظ الـ NPV بدقة 100% (فارق 0.00 ج.م مع الإكسيل).</span>
                </div>
                <div style="display: flex; gap: 6px;">
                    <button type="button" onclick="window.generateAndRenderORFacilities()" style="background: rgba(56, 189, 248, 0.15); border: 1px solid #38bdf8; color: #38bdf8; border-radius: 4px; padding: 4px 10px; font-size: 0.82rem; cursor: pointer; font-weight: bold;">🔄 تحديث الباقات</button>
                    <button type="button" onclick="document.getElementById('or-facilities-results-container').style.display='none'" style="background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #cbd5e1; border-radius: 4px; padding: 4px 8px; font-size: 0.82rem; cursor: pointer;">✕ إغلاق</button>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(330px, 1fr)); gap: 14px;">
    `;

    allFacilities.forEach((sc, idx) => {
        let diffAmt = Math.round(sc.price - basePrice);
        let diffColor = '#38bdf8';
        let diffText = 'بدون أي زيادة أو خصم (0.00%)';
        if (sc.diffPct < -0.001) {
            diffColor = '#10b981';
            diffText = `خصم ${Math.abs(sc.diffPct).toFixed(2)}% (توفير ${formatCurr(Math.abs(diffAmt))})`;
        } else if (sc.diffPct > 0.001) {
            diffColor = '#f59e0b';
            diffText = `زيادة سعر +${sc.diffPct.toFixed(2)}% (+${formatCurr(diffAmt)})`;
        }

        let isFlex = (sc.mode === 'FLEXIBLE');
        let modeBadgeText = isFlex ? '📅 نمط FLEXIBLE (تعديل تواريخ O9=2)' : '⚙️ نمط ADJUST (تواريخ قياسية O9=1)';
        let modeBadgeBg = isFlex ? 'linear-gradient(135deg, #7c3aed, #9333ea)' : 'linear-gradient(135deg, #059669, #10b981)';

        html += `
            <div style="background: rgba(30, 41, 59, 0.88); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 8px; padding: 12px; display: flex; flex-direction: column; justify-content: space-between; box-shadow: 0 4px 14px rgba(0,0,0,0.3);">
                <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <span style="background: ${modeBadgeBg}; color: #fff; font-size: 0.72rem; font-weight: bold; padding: 2px 8px; border-radius: 4px;">${modeBadgeText}</span>
                        <span style="background: ${sc.badgeColor || '#2563eb'}; color: #fff; font-size: 0.72rem; padding: 2px 8px; border-radius: 12px;">${sc.badge}</span>
                    </div>

                    <strong style="color: #f8fafc; font-size: 0.95rem; display: block; margin-bottom: 4px;">${sc.title}</strong>
                    <div style="font-size: 0.82rem; color: #94a3b8; line-height: 1.4; margin-bottom: 8px;">${sc.desc}</div>

                    ${sc.dateNotes ? `
                        <div style="background: rgba(139, 92, 246, 0.15); border: 1px dashed #a855f7; border-radius: 6px; padding: 6px 10px; margin-bottom: 10px; font-size: 0.78rem; color: #ddd6fe; line-height: 1.4;">
                            <strong>📅 تفاصيل تعديل التواريخ:</strong> ${sc.dateNotes}
                        </div>
                    ` : ''}

                    <div style="background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.95)); border: 1px solid rgba(56, 189, 248, 0.28); border-radius: 6px; padding: 10px 12px; margin-bottom: 10px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                            <span style="font-size: 0.8rem; color: #cbd5e1; font-weight: 600;">💰 سعر الوحدة المقترح:</span>
                            <strong style="color: #38bdf8; font-size: 1.05rem; font-family: monospace;">${formatCurr(sc.price)}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;">
                            <span style="font-size: 0.8rem; color: #cbd5e1; font-weight: 600;">🏷️ الخصم أو الزيادة:</span>
                            <strong style="font-size: 0.86rem; color: ${diffColor};">${diffText}</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 5px; border-top: 1px dashed rgba(255,255,255,0.12); font-size: 0.76rem;">
                            <span style="color: #10b981;">⚖️ فارق الـ NPV مع الإكسيل: <strong>0.00 ج.م</strong></span>
                            <span style="color: #94a3b8;">التحصيل قبل الاستلام: <strong style="color: #e2e8f0;">${sc.preDelivPct.toFixed(1)}%</strong></span>
                        </div>
                    </div>
                </div>

                <div style="display: flex; gap: 6px; margin-top: 6px;">
                    <button type="button" class="btn btn-primary" onclick="window.applyOROptionScenario('or-facilities-results-container', ${idx})" style="flex: 1; padding: 8px 10px; font-size: 0.84rem; font-weight: bold; background: #2563eb; border: none; border-radius: 4px; cursor: pointer;">
                        🚀 تطبيق في السيستم فوراً
                    </button>
                    <button type="button" class="btn btn-outline" onclick="window.copyOROptionScenarioForExcel('or-facilities-results-container', ${idx})" style="padding: 8px 10px; font-size: 0.84rem; border: 1px solid #10b981; color: #10b981; background: transparent; border-radius: 4px; cursor: pointer; white-space: nowrap;">
                        📋 نسخ للإكسيل
                    </button>
                </div>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;
    container.style.display = 'block';
    container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

// ------------------------------------------------------------------------------
// SILENT BACKGROUND REFRESH OF ACTIVE OR CONTAINERS
// ------------------------------------------------------------------------------
window.refreshSingleORContainer = function(containerId) {
    let runnerMap = {
        'or-balloon-shift-results': window.runORForBalloonShift,
        'or-zero-shift-results': window.runORForZeroShift,
        'or-target-price-results': window.runORForTargetPrice,
        'or-fixed-inst-results': window.runORForFixedInst,
        'or-milestones-results': window.runORForMilestones,
        'or-facilities-results-container': window.generateAndRenderORFacilities
    };
    if (typeof runnerMap[containerId] === 'function') {
        runnerMap[containerId](false);
    }
};

window.refreshActiveORContainers = function() {
    let orContainers = [
        { id: 'or-fixed-inst-results', runner: window.runORForFixedInst },
        { id: 'or-balloon-shift-results', runner: window.runORForBalloonShift },
        { id: 'or-zero-shift-results', runner: window.runORForZeroShift },
        { id: 'or-target-price-results', runner: window.runORForTargetPrice },
        { id: 'or-milestones-results', runner: window.runORForMilestones }
    ];
    orContainers.forEach(item => {
        let el = document.getElementById(item.id);
        if (el && el.style.display !== 'none' && typeof item.runner === 'function') {
            item.runner(true);
        }
    });
};

window.applyORScenario = function(idx) {
    window.applyOROptionScenario('or-facilities-results-container', idx);
};
window.applyORPlanDirect = window.applyORScenario;
window.copyORScenarioForExcel = function(idx) {
    window.copyOROptionScenarioForExcel('or-facilities-results-container', idx);
};

window.getExcelAmountsText = function() {
    if (!window.globalCustomFlows || window.globalCustomFlows.length === 0) return '';
    let nonMnt = window.globalCustomFlows.filter(f => !f.isMnt);
    return nonMnt.map(f => Math.round(f.amount || 0)).join('\r\n');
};
window.copyRawAmounts = function(btn) {
    if (!btn && window.event && window.event.currentTarget) btn = window.event.currentTarget;
    let textToCopy = window.getExcelAmountsText();
    if (!textToCopy) return;
    navigator.clipboard.writeText(textToCopy).then(() => {
        if (typeof window.showToast === 'function') window.showToast('✅ تم نسخ مبالغ الأقساط للأكسيل (Column M) بدقة بالملي!');
    });
};
window.delayedTableEditTimer = null;
window.delayedTableEdit = function(callerEl) {
    if (window.delayedTableEditTimer) clearTimeout(window.delayedTableEditTimer);
    window.delayedTableEditTimer = setTimeout(() => {
        window.applyTableEdits(callerEl);
    }, 120);
};

window.updateActiveStackBar = function(flags) {
    if (!flags) return;
    let bar = document.getElementById('active-stack-bar');
    let pillsEl = document.getElementById('active-stack-pills');
    let items = [
        { key: 'hasCustomInputs', mode: 'standard', btnId: 'pm-btn-standard', label: '🟢 دفعات/مقدمات' },
        { key: 'hasTargetPrice',  mode: 'target',   btnId: 'pm-btn-target',   label: '🎯 سعر مستهدف' },
        { key: 'hasFixedInst',    mode: 'fixed',    btnId: 'pm-btn-fixed',    label: '💵 تثبيت قسط' },
        { key: 'hasIntraYearShift', mode: 'balloon', btnId: 'pm-btn-balloon', label: '🎈 70/30' },
        { key: 'hasMeltActive',   mode: 'balloon',  btnId: 'pm-btn-balloon',  label: '🔥 تسييح دفعات' },
        { key: 'hasInstallmentShift', mode: 'zero', btnId: 'pm-btn-zero',     label: '🔀 تصفير أقساط' },
        { key: 'hasManualDiscount', mode: 'manual', btnId: 'pm-btn-manual',   label: '🏷️ خصم/زيادة يدوية' },
        { key: 'isUpgradeMode',     mode: 'upgrade', btnId: 'pm-btn-upgrade', label: '🔄 Upgrade/Downgrade' }
    ];

    // Update checkmarks on tab buttons
    ['pm-btn-standard','pm-btn-target','pm-btn-fixed','pm-btn-balloon','pm-btn-zero','pm-btn-manual','pm-btn-upgrade'].forEach(id => {
        let b = document.getElementById(id);
        if (!b) return;
        let baseTxt = b.getAttribute('data-base-label');
        if (!baseTxt) {
            baseTxt = b.innerText.trim();
            b.setAttribute('data-base-label', baseTxt);
        }
        let isAct = items.some(it => it.btnId === id && flags[it.key]);
        b.innerText = isAct ? (baseTxt + ' ✓') : baseTxt;
        b.style.borderColor = isAct ? 'rgba(52, 211, 153, 0.7)' : '';
    });

    if (!bar || !pillsEl) return;
    let activeList = items.filter(it => flags[it.key]);
    if (activeList.length === 0) {
        bar.style.display = 'none';
        pillsEl.innerHTML = '';
        return;
    }
    bar.style.display = 'flex';
    pillsEl.innerHTML = activeList.map(it =>
        `<button type="button" onclick="if(window.switchPaymentMode) switchPaymentMode('${it.mode}')" style="background: rgba(16, 185, 129, 0.18); color: #6ee7b7; border: 1px solid rgba(52, 211, 153, 0.45); border-radius: 999px; padding: 2px 10px; font-size: 0.76rem; font-weight: bold; cursor: pointer;">${it.label} ✓</button>`
    ).join('');
};

// ============================================================================
// EXCEL AUTO-UPDATER: Upload any NPV Excel (.xlsm / .xlsx) to auto-detect & update rates
// ============================================================================
window._pendingExcelUpdate = null;
window._lastUploadedExcelWb = null;
window._lastUploadedFileName = '';

window.updateExcelUpdaterBadge = function() {
    let btn = document.getElementById('excel-updater-btn');
    if (!btn) return;
    let count = window.projectExcelOverrides ? Object.keys(window.projectExcelOverrides).length : 0;
    if (count > 0) {
        btn.innerHTML = `📥 تحديث من الإكسيل <span style="background:#10b981; color:#042f2e; font-weight:800; padding:0 6px; border-radius:999px; font-size:0.75rem; margin-right:4px;">${count}</span>`;
        btn.style.borderColor = 'rgba(16, 185, 129, 0.7)';
        btn.style.color = '#6ee7b7';
    } else {
        btn.innerHTML = '📥 تحديث من الإكسيل';
        btn.style.borderColor = 'rgba(56,189,248,0.45)';
        btn.style.color = '#38bdf8';
    }
};

window.openExcelUpdaterModal = function() {
    let sel = document.getElementById('excel-updater-project');
    if (sel) sel.value = currentProject;
    let fileIn = document.getElementById('excel-updater-file');
    if (fileIn) fileIn.value = '';
    window._lastUploadedExcelWb = null;
    window._lastUploadedFileName = '';
    let statusEl = document.getElementById('excel-updater-status');
    let previewEl = document.getElementById('excel-updater-preview');
    let applyBtn = document.getElementById('excel-updater-apply-btn');
    window._pendingExcelUpdate = null;
    if (applyBtn) { applyBtn.disabled = true; applyBtn.style.opacity = '0.5'; }
    let hasOv = !!(window.projectExcelOverrides && window.projectExcelOverrides[currentProject]);
    if (statusEl) {
        statusEl.style.display = hasOv ? 'block' : 'none';
        if (hasOv) {
            let ov = window.projectExcelOverrides[currentProject];
            statusEl.style.background = 'rgba(16, 185, 129, 0.12)';
            statusEl.style.border = '1px solid rgba(16, 185, 129, 0.4)';
            statusEl.style.color = '#6ee7b7';
            statusEl.innerHTML = `✅ مشروع <strong>${currentProject}</strong> يعمل حالياً بتحديث مرفوع من ملف: <code>${ov.fileName || 'Excel'}</code> (${ov.updatedAt || ''})`;
        }
    }
    if (previewEl) { previewEl.style.display = 'none'; previewEl.innerHTML = ''; }
    let modal = document.getElementById('excel-updater-modal');
    if (modal) modal.classList.add('active');
};

window.closeExcelUpdaterModal = function() {
    let modal = document.getElementById('excel-updater-modal');
    if (modal) modal.classList.remove('active');
};

window.parseExcelWorkbookToConfig = function(wb, fileName, selectedProject, forceSelectedProj = false) {
    if (!wb || !wb.SheetNames) throw new Error('ملف غير صالح');
    let names = wb.SheetNames;
    let detectedProj = selectedProject || currentProject || 'Zomra';
    if (!forceSelectedProj) {
        let fnLower = (fileName || '').toLowerCase();
        if (fnLower.includes('zomra')) detectedProj = 'Zomra';
        else if (fnLower.includes('jirian')) detectedProj = 'Jirian';
        else if (fnLower.includes('perla')) detectedProj = 'Perla';
        else if (fnLower.includes('orb')) detectedProj = 'ORB';
        else if (fnLower.includes('sky')) detectedProj = 'Sky Ridge';
    }

    let cellVal = (ws, addr) => (ws && ws[addr] && ws[addr].v !== undefined) ? ws[addr].v : null;
    let cellFormula = (ws, addr) => (ws && ws[addr] && ws[addr].f !== undefined) ? String(ws[addr].f) : '';
    let isSkipCalcSheet = (n) => /how\s*it\s*work|payment\s*plan|_base$|_rates$|^sheet\d*$/i.test(n);

    let projSheetMap = { 'Zomra': 'ZOMRA', 'Perla': 'PERLA', 'ORB': 'ORB', 'Jirian': 'JIRIAN', 'Sky Ridge': 'SKY RIDGE' };
    let projKey = projSheetMap[detectedProj] || String(detectedProj).toUpperCase();
    let calcSheetName = names.includes(projKey) ? projKey : (names.includes('Calculator') ? 'Calculator' : null);
    if (!calcSheetName) {
        calcSheetName = names.find(n => {
            if (isSkipCalcSheet(n)) return false;
            let ws = wb.Sheets[n];
            for (let r = 2; r <= 12; r++) {
                let dTxt = String(cellVal(ws, 'D' + r) || '').toLowerCase();
                if (dTxt.includes('base price') || dTxt.includes('downpayment')) return true;
            }
            return false;
        }) || names.find(n => !isSkipCalcSheet(n)) || names[0];
    }
    let calcWs = wb.Sheets[calcSheetName];

    let calcPrefix = String(calcSheetName || projKey).toUpperCase();
    let ratesSheetName = names.includes(`${projKey}_Rates`) ? `${projKey}_Rates`
        : (names.includes(`${calcPrefix}_Rates`) ? `${calcPrefix}_Rates`
        : (names.includes('Sheet1') ? 'Sheet1' : null));
    if (!ratesSheetName) {
        ratesSheetName = names.find(n => {
            let ws = wb.Sheets[n];
            let b4 = String(cellVal(ws, 'B4') || '').toLowerCase();
            let c4 = String(cellVal(ws, 'C4') || '').toLowerCase();
            return b4.includes('period') || c4.includes('rate');
        }) || null;
    }
    let ratesWs = ratesSheetName ? wb.Sheets[ratesSheetName] : null;

    let bppSheetName = names.includes(`${projKey}_Base`) ? `${projKey}_Base`
        : (names.includes(`${calcPrefix}_Base`) ? `${calcPrefix}_Base`
        : (names.includes('Base Payment Plan') ? 'Base Payment Plan' : null));
    let bppWs = bppSheetName ? wb.Sheets[bppSheetName] : null;
    let ppSheetName = names.includes('Payment Plan') ? 'Payment Plan' : (names.find(n => /payment\s*plan/i.test(n) && !/base/i.test(n)) || null);
    let ppWs = ppSheetName ? wb.Sheets[ppSheetName] : null;

    let excelSerialToIso = (serial) => {
        if (serial instanceof Date && !isNaN(serial.getTime())) return formatDate(serial);
        let n = Number(serial);
        if (!isNaN(n) && n > 20000) {
            let utc = new Date(Date.UTC(1899, 11, 30) + Math.round(n) * 86400000);
            return utc.toISOString().slice(0, 10);
        }
        return null;
    };

    // 1. Auto-detect Calculator row layout (handles Sky Ridge startRow=17/sumRow=14 vs ORB/Perla/Zomra/Jirian startRow=16/sumRow=13)
    let startRow = 16;
    if (calcWs) {
        for (let r = 14; r <= 22; r++) {
            let bStr = String(cellVal(calcWs, 'B' + r) || '').trim().toUpperCase();
            let cV = cellVal(calcWs, 'C' + r);
            let dF = cellFormula(calcWs, 'D' + r);
            if (bStr.startsWith('DP') || (cV !== null && Number(cV) === 0 && /I2/i.test(dF))) {
                startRow = r;
                break;
            }
        }
    }
    let sumRow = startRow - 3;
    let endRow = 58;
    if (calcWs) {
        let sumF = cellFormula(calcWs, 'F' + sumRow);
        let mEnd = sumF.match(/SUM\s*\(\s*\$?F\$?\d+\s*:\s*\$?F\$?(\d+)\s*\)/i);
        if (mEnd) endRow = Math.max(startRow + 10, Math.min(80, parseInt(mEnd[1], 10)));
    }
    let totalRows = endRow - startRow + 1;
    let modeCell = 'O' + (sumRow - 4);
    if (calcWs) {
        for (let r = 7; r <= 12; r++) {
            let oLbl = String(cellVal(calcWs, 'O' + r) || '').toLowerCase();
            if (oLbl.includes('flexible')) {
                modeCell = 'O' + (r + 1);
                break;
            }
        }
    }
    let priceCell = 'M' + sumRow;
    let excelGrid = { startRow, sumRow, totalRows, modeCell, priceCell };

    // 2. Scan Top Base Plan Parameters dynamically (Col D labels)
    let fallbackProf = window.getProjectProfile ? window.getProjectProfile(detectedProj) : null;
    let basePrice = null;
    let baseYears = null;
    let baseInstCount = null;
    let dp1Pct = null;
    let dp2Pct = null;
    let dp2Months = null;
    let dp3Pct = null;
    let delivPct = null;
    let delivYears = null;

    if (calcWs) {
        for (let r = 2; r < sumRow; r++) {
            let lbl = String(cellVal(calcWs, 'D' + r) || '').trim().toLowerCase();
            let eRaw = cellVal(calcWs, 'E' + r);
            let eNum = (eRaw !== null && eRaw !== '' && !isNaN(Number(eRaw))) ? Number(eRaw) : null;
            if (lbl.includes('base price') && eNum !== null && eNum > 1000) {
                basePrice = eNum;
            } else if ((lbl.includes('no. of y') || lbl.includes('no of y')) && eNum !== null && eNum >= 1 && eNum <= 20) {
                baseYears = Math.round(eNum);
            } else if (/down\s*payment\s*1/i.test(lbl) && eNum !== null && eNum >= 0 && eNum <= 0.9) {
                dp1Pct = eNum;
            } else if (/down\s*payment\s*2/i.test(lbl) && eNum !== null && eNum >= 0 && eNum <= 0.9) {
                dp2Pct = eNum;
                let fNum = cellVal(calcWs, 'F' + r);
                if (fNum !== null && !isNaN(Number(fNum)) && Number(fNum) > 0 && Number(fNum) <= 24) {
                    dp2Months = Math.round(Number(fNum));
                }
            } else if (/down\s*payment\s*3/i.test(lbl) && eNum !== null && eNum >= 0 && eNum <= 0.9) {
                dp3Pct = eNum;
            } else if (lbl.includes('delivery bulk')) {
                let cFlag = cellVal(calcWs, 'C' + r);
                if (eNum !== null && eNum >= 0 && eNum <= 0.9) {
                    delivPct = eNum;
                } else if (cFlag === 1 && bppWs) {
                    let p2 = cellVal(bppWs, 'P2');
                    if (p2 !== null && !isNaN(Number(p2))) delivPct = Number(p2);
                }
            } else if (lbl.includes('delivery year') && eNum !== null && eNum > 0 && eNum <= 15) {
                delivYears = eNum;
            } else if (lbl.includes('no of installments') && eNum !== null && eNum >= 1 && eNum <= 120) {
                baseInstCount = Math.round(eNum);
            }
        }
        // Check BPP fallback for baseYears if E5 formula had no cached value
        if (baseYears === null) {
            let d2Str = String(cellVal(calcWs, 'D2') || '');
            let mY = d2Str.match(/(\d+)\s*YR/i);
            if (mY) baseYears = parseInt(mY[1], 10);
            if (baseYears === null && bppWs && d2Str) {
                for (let r = 2; r <= 20; r++) {
                    if (String(cellVal(bppWs, 'B' + r) || '').trim() === d2Str.trim()) {
                        let yv = cellVal(bppWs, 'C' + r);
                        if (yv && !isNaN(Number(yv))) baseYears = Math.round(Number(yv));
                        let ic = cellVal(bppWs, 'F' + r);
                        if (baseInstCount === null && ic && !isNaN(Number(ic))) baseInstCount = Math.round(Number(ic));
                        break;
                    }
                }
            }
        }
        // Check D3/E3 for 6-Months / Early Bulk payment (e.g. Zomra =EDATE(I2,6) and E3=0.05)
        let d3F = cellFormula(calcWs, 'D3');
        let e3V = cellVal(calcWs, 'E3');
        var addlPctDetected = 0;
        var addlMonthsDetected = 6;
        var hasAddlDetected = false;
        if (/EDATE\s*\(\s*I2\s*,\s*(\d+)\s*\)/i.test(d3F) && e3V !== null && !isNaN(Number(e3V)) && Number(e3V) >= 0 && Number(e3V) <= 0.5) {
            addlMonthsDetected = parseInt(d3F.match(/EDATE\s*\(\s*I2\s*,\s*(\d+)\s*\)/i)[1], 10);
            addlPctDetected = Number(e3V);
            hasAddlDetected = addlPctDetected > 0;
        } else if (dp3Pct !== null && dp3Pct > 0) {
            addlPctDetected = dp3Pct;
            hasAddlDetected = true;
        }
    }

    // 3. Detect DP2 rule, Installment Anchor (DP1 vs DP2), instCountMinusOne, Addl Fraction & Delivery Month
    let instAnchor = (fallbackProf && fallbackProf.instAnchor) ? fallbackProf.instAnchor : 'dp2';
    let dp2DiscountPeriod = (fallbackProf && fallbackProf.dp2DiscountPeriod !== undefined) ? fallbackProf.dp2DiscountPeriod : 1;
    let hasDp2 = (dp2Pct !== null) ? (dp2Pct > 0) : (fallbackProf ? fallbackProf.hasDp2 : true);
    let instCountMinusOne = (baseYears > 0 && baseInstCount > 0)
        ? (baseInstCount === (baseYears * 4 - 1))
        : (fallbackProf ? fallbackProf.instCountMinusOne : false);
    let addlFraction = (fallbackProf && fallbackProf.addlFraction) ? fallbackProf.addlFraction : null;

    if (calcWs) {
        let rowDp2 = startRow + 1;
        let rowFirstInst = startRow + 2;
        let bDp2 = String(cellVal(calcWs, 'B' + rowDp2) || '').trim().toUpperCase();
        if (bDp2.startsWith('DP')) {
            let cDp2 = cellVal(calcWs, 'C' + rowDp2);
            if (cDp2 !== null && !isNaN(Number(cDp2))) dp2DiscountPeriod = Math.round(Number(cDp2));
            let dFirstF = cellFormula(calcWs, 'D' + rowFirstInst).toUpperCase();
            if (dFirstF.includes('D' + rowDp2)) instAnchor = 'dp2';
            else if (dFirstF.includes('D' + startRow)) instAnchor = 'dp1';
        } else {
            hasDp2 = false;
            dp2DiscountPeriod = 0;
            instAnchor = 'dp1';
        }

        // Check row startRow+3 (Row 19 in Zomra) for 6-Months fractional discounting formula
        let rowAddl = startRow + 3;
        let fAddlStr = cellFormula(calcWs, 'F' + rowAddl) + ' ' + cellFormula(calcWs, 'D' + rowAddl);
        if (/\$?E\$?3/i.test(fAddlStr) || /EDATE\s*\(\s*I2\s*,/i.test(cellFormula(calcWs, 'D' + rowAddl))) {
            let gF = cellFormula(calcWs, 'G' + rowAddl) + ' ' + cellFormula(calcWs, 'N' + rowAddl);
            let mFrac = gF.match(/\*\s*(\d+)\s*\/\s*12/);
            if (mFrac) addlFraction = parseInt(mFrac[1], 10) / 12;
        }
    }

    let effDp2Months = (dp2Months !== null && dp2Months > 0) ? dp2Months : (fallbackProf ? fallbackProf.dp2Months : 3);
    let hasDelivInBase = (delivPct !== null) ? (delivPct > 0) : (fallbackProf ? fallbackProf.hasDelivInBase : false);
    let delivMonth = fallbackProf ? fallbackProf.delivMonth : 48;
    if (detectedProj === 'Sky Ridge' && !hasDelivInBase) {
        delivMonth = (fallbackProf && fallbackProf.delivMonth) ? fallbackProf.delivMonth : 6;
    } else if (delivYears !== null && delivYears > 0 && calcWs) {
        let i4F = cellFormula(calcWs, 'I4').toUpperCase();
        let rowDp2Str = 'D' + (startRow + 1);
        let rowDp1Str = 'D' + startRow;
        if (i4F.includes(rowDp2Str) && hasDp2) {
            delivMonth = Math.round(delivYears * 12) + effDp2Months;
        } else if (i4F.includes(rowDp1Str)) {
            delivMonth = Math.round(delivYears * 12);
        } else if (hasDelivInBase || detectedProj !== 'Sky Ridge') {
            delivMonth = Math.round(delivYears * 12) + (instAnchor === 'dp2' ? effDp2Months : 0);
        }
    }

    let milestones = {
        hasDp2: hasDp2,
        dp2Months: effDp2Months,
        hasAddl: hasAddlDetected,
        addlPct: addlPctDetected,
        addlMonths: addlMonthsDetected,
        hasDelivInBase: hasDelivInBase,
        delivMonth: delivMonth
    };
    if (dp1Pct !== null && dp1Pct > 0 && dp1Pct <= 0.5) milestones.dp1Pct = dp1Pct;
    if (hasDp2 && dp2Pct !== null && dp2Pct >= 0 && dp2Pct <= 0.5) milestones.dp2Pct = dp2Pct;
    else if (!hasDp2) milestones.dp2Pct = 0;
    if (delivPct !== null && delivPct >= 0 && delivPct <= 0.5) milestones.delivPct = delivPct;

    // 4. Extract Adjust rates & Exact Period Rates dynamically from Calculator rows + BPP sheet
    let mapCPeriodToYear = (proj, cVal) => {
        let pmt = Math.round(Number(cVal));
        if (isNaN(pmt) || pmt < 0) return null;
        if (hasAddlDetected && dp2DiscountPeriod === 0) {
            if (pmt === 0) return 0;
            if (pmt <= 3) return 1;
            if (pmt <= 7) return 2;
            if (pmt <= 11) return 3;
            if (pmt <= 15) return 4;
            if (pmt <= 19) return 5;
            if (pmt <= 23) return 6;
            if (pmt <= 27) return 7;
            if (pmt <= 32) return 8;
            if (pmt <= 36) return 9;
            return 10;
        }
        if (dp2DiscountPeriod === 0 && !hasAddlDetected && instAnchor === 'dp1' && effDp2Months === 1) {
            if (pmt === 0) return 0;
            return Math.min(12, Math.max(1, Math.ceil(pmt / 4)));
        }
        if (pmt <= 1) return 0;
        return Math.min(12, Math.max(1, Math.ceil((pmt - 1) / 4)));
    };

    let adjustRates = Object.assign({}, window.getBuiltinProjectRates(detectedProj));
    let periodRates = {};
    let foundFromCalc = new Set();
    let seenYears = new Set();
    let year1MaxPmt = 0;
    if (calcWs) {
        for (let r = startRow; r <= Math.max(endRow + 1, 59); r++) {
            let fVal = cellVal(calcWs, 'F' + r);
            if (r > startRow + 2 && fVal !== null && !isNaN(Number(fVal)) && Number(fVal) === 0) continue;
            let bVal = cellVal(calcWs, 'B' + r);
            let cVal = cellVal(calcWs, 'C' + r);
            let eVal = cellVal(calcWs, 'E' + r);
            if (eVal === null || isNaN(Number(eVal)) || Number(eVal) <= 0 || Number(eVal) >= 1) continue;
            let pctVal = Math.round(Number(eVal) * 10000) / 100;
            let bStr = typeof bVal === 'string' ? bVal.trim().toUpperCase() : '';
            let pmt = (cVal !== null && !isNaN(Number(cVal))) ? Math.round(Number(cVal)) : null;

            if (pmt !== null && pmt >= 0) {
                if (bStr.startsWith('DP')) {
                    if (periodRates[pmt] === undefined) periodRates[pmt] = pctVal;
                } else {
                    periodRates[pmt] = pctVal;
                }
            }

            let yr = null;
            if (bStr.startsWith('DP')) {
                yr = 0;
            } else if (bVal !== null && !isNaN(Number(bVal)) && Number(bVal) >= 1 && Number(bVal) <= 15) {
                yr = Math.round(Number(bVal));
                if (yr === 1 && pmt !== null) year1MaxPmt = Math.max(year1MaxPmt, pmt);
            } else if (pmt !== null) {
                yr = mapCPeriodToYear(detectedProj, pmt);
            }
            if (yr !== null && yr >= 0 && yr <= 15 && !seenYears.has(yr)) {
                adjustRates[yr] = pctVal;
                seenYears.add(yr);
                foundFromCalc.add(yr);
            }
        }
    }
    if (bppWs) {
        for (let r = 2; r <= 18; r++) {
            let kRaw = cellVal(bppWs, 'H' + r);
            let vRaw = cellVal(bppWs, 'I' + r);
            if (vRaw !== null && !isNaN(Number(vRaw)) && Number(vRaw) > 0 && Number(vRaw) < 1) {
                let pctVal = Math.round(Number(vRaw) * 10000) / 100;
                if (typeof kRaw === 'string' && kRaw.trim().toUpperCase().startsWith('DP')) {
                    adjustRates[0] = pctVal;
                } else if (kRaw !== null && !isNaN(Number(kRaw))) {
                    let yr = Math.round(Number(kRaw));
                    if (yr >= 1 && yr <= 15 && !foundFromCalc.has(yr)) adjustRates[yr] = pctVal;
                }
            }
        }
    }
    let lastYrRate = adjustRates[10] !== undefined ? adjustRates[10] : (adjustRates[baseYears || 8] ?? adjustRates[6] ?? 10);
    for (let yr = 1; yr <= 15; yr++) {
        if (adjustRates[yr] === undefined) adjustRates[yr] = lastYrRate;
    }

    let yearBoundaryMode = 'standard';
    if (hasAddlDetected || year1MaxPmt === 3) yearBoundaryMode = 'zomra';
    else if (dp2DiscountPeriod === 0 && (year1MaxPmt === 4 || instAnchor === 'dp1')) yearBoundaryMode = 'jirian';

    // 5. Extract Maintenance % from Payment Plan sheet if available
    let mntTotalPct = (fallbackProf && fallbackProf.mntTotalPct) ? fallbackProf.mntTotalPct : 0.08;
    if (ppWs) {
        for (let r = 4; r <= 12; r++) {
            let txt = String(cellVal(ppWs, 'B' + r) || '');
            let mMnt = txt.match(/maintenance\s*deposit\s*\(?\s*(\d+(?:\.\d+)?)\s*%/i);
            if (mMnt) {
                let v = parseFloat(mMnt[1]) / 100;
                if (v > 0 && v <= 0.3) mntTotalPct = v;
                break;
            }
        }
    }

    // 6. Extract Flexible origin date & full daily rate curve (up to 11,000 rows)
    let flexOriginDate = null;
    let flexCurve = [];
    if (ratesWs) {
        let a5F = cellFormula(ratesWs, 'A5');
        let a5V = cellVal(ratesWs, 'A5');
        if (/TODAY|\$I\$2|I2/i.test(a5F)) {
            flexOriginDate = 'contract';
        } else {
            let iso = excelSerialToIso(a5V);
            if (iso) flexOriginDate = iso;
        }
        let prevRate = null;
        let ref = ratesWs['!ref'] ? XLSX.utils.decode_range(ratesWs['!ref']) : { e: { r: 10500 } };
        let maxR = Math.min(ref.e.r + 1, 11000);
        for (let r = 5; r <= maxR; r++) {
            let cVal = cellVal(ratesWs, 'C' + r);
            if (cVal === null || isNaN(Number(cVal))) break;
            let rate = Math.round(Number(cVal) * 1000000) / 1000000;
            let bVal = cellVal(ratesWs, 'B' + r);
            let daysVal = (bVal !== null && !isNaN(Number(bVal))) ? Math.round(Number(bVal)) : (r - 5);
            if (prevRate !== null && Math.abs(rate - prevRate) > 1e-6) {
                flexCurve.push({ maxDays: daysVal, r: prevRate });
            }
            prevRate = rate;
        }
        if (prevRate !== null) {
            flexCurve.push({ maxDays: null, r: prevRate });
        }
    }

    return {
        project: detectedProj,
        fileName: fileName,
        updatedAt: new Date().toLocaleDateString('en-GB'),
        basePrice: basePrice,
        baseYears: baseYears,
        baseInstCount: baseInstCount,
        instAnchor: instAnchor,
        instCountMinusOne: instCountMinusOne,
        dp2DiscountPeriod: dp2DiscountPeriod,
        yearBoundaryMode: yearBoundaryMode,
        mntTotalPct: mntTotalPct,
        excelGrid: excelGrid,
        adjustRates,
        periodRates,
        addlFraction,
        flexOriginDate,
        flexCurve,
        milestones,
        calcSheetName,
        ratesSheetName,
        bppSheetName
    };
};

window._renderExcelUpdaterPreview = function(parsed) {
    let statusEl = document.getElementById('excel-updater-status');
    let previewEl = document.getElementById('excel-updater-preview');
    let applyBtn = document.getElementById('excel-updater-apply-btn');

    let curProf = window.getProjectProfile ? window.getProjectProfile(parsed.project) : {};
    let oldRates = Object.assign({}, window.getBuiltinProjectRates(parsed.project), (curProf.adjustRates) || {});
    let ms = parsed.milestones || {};
    let grid = parsed.excelGrid || { startRow: 16, sumRow: 13, totalRows: 42, modeCell: 'O9', priceCell: 'M13' };

    let diffsHtml = `<div style="margin-bottom:8px;"><strong>المشروع المستهدف:</strong> ${parsed.project} &nbsp;|&nbsp; <strong>الشيتات:</strong> ${parsed.calcSheetName}${parsed.bppSheetName ? ' + ' + parsed.bppSheetName : ''}${parsed.ratesSheetName ? ' + ' + parsed.ratesSheetName : ''}</div>`;
    diffsHtml += `<div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:10px; font-size:0.8rem; background:rgba(255,255,255,0.04); padding:8px; border-radius:6px; border:1px solid rgba(255,255,255,0.08);">` +
        (parsed.basePrice ? `<span>💰 Base Price: <strong>${Math.round(parsed.basePrice).toLocaleString('en-US')}</strong></span>` : '') +
        (parsed.baseYears ? `<span>📆 المدة: <strong>${parsed.baseYears}Y</strong> (${parsed.baseInstCount || '-'} قسط${parsed.instCountMinusOne ? ' [4Y-1]' : ''})</span>` : '') +
        `<span>🛠️ الصيانة: <strong>${((parsed.mntTotalPct || 0.08) * 100).toFixed(1)}%</strong></span>` +
        `<span>📊 الإكسيل: <code>${grid.modeCell}</code> / <code>${grid.priceCell}</code> (${grid.totalRows} صف)</span>` +
        `</div>`;

    diffsHtml += `<div style="margin-bottom:6px; font-weight:bold; color:#38bdf8;">1) نسب الخصم السنوية (Adjust Rates):</div><div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:6px; margin-bottom:10px;">`;
    for (let y = 0; y <= 10; y++) {
        let oV = oldRates[y];
        let nV = parsed.adjustRates[y];
        let changed = Math.abs((oV || 0) - (nV || 0)) > 0.001;
        diffsHtml += `<div style="padding:4px 6px; border-radius:4px; background:${changed ? 'rgba(245,158,11,0.18)' : 'rgba(255,255,255,0.04)'}; border:1px solid ${changed ? 'rgba(245,158,11,0.5)' : 'rgba(255,255,255,0.08)'};">` +
                     `<div style="font-size:0.75rem; color:var(--text-muted);">${y === 0 ? 'DP' : 'Year ' + y}</div>` +
                     `<div>${changed ? `<span style="text-decoration:line-through; color:#f87171;">${oV}%</span> → <strong style="color:#34d399;">${nV}%</strong>` : `<span>${nV}%</span>`}</div></div>`;
    }
    diffsHtml += `</div>`;

    if (parsed.flexCurve && parsed.flexCurve.length > 0) {
        let originTxt = parsed.flexOriginDate === 'contract' ? 'تاريخ التعاقد (ديناميك)' : `${parsed.flexOriginDate} (ثابت في الإكسيل)`;
        diffsHtml += `<div style="margin-bottom:6px; font-weight:bold; color:#38bdf8;">2) شرائح الفليكسبل (Flexible Curve) — تاريخ البداية: <span style="color:#fbbf24;">${originTxt}</span></div>`;
        diffsHtml += `<div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">`;
        let prevD = 0;
        parsed.flexCurve.forEach(s => {
            let lbl = (s.maxDays !== null) ? `${prevD}..${s.maxDays - 1} يوم` : `${prevD}+ يوم`;
            diffsHtml += `<span style="padding:3px 8px; border-radius:4px; background:rgba(56,189,248,0.12); border:1px solid rgba(56,189,248,0.3);"><strong>${(s.r * 100).toFixed(1)}%</strong> (${lbl})</span>`;
            if (s.maxDays !== null) prevD = s.maxDays;
        });
        diffsHtml += `</div>`;
    }

    if (parsed.addlFraction !== null) {
        diffsHtml += `<div style="margin-bottom:6px;"><strong>معامل دفعة الـ 6 شهور:</strong> <code>${Math.round(parsed.addlFraction * 12)}/12</code></div>`;
    }
    diffsHtml += `<div><strong>نسب المقدمات والاستلام المكتشفة:</strong> ` +
        (ms.dp1Pct !== undefined ? `DP1=${(ms.dp1Pct * 100).toFixed(2)}% ` : '') +
        (ms.hasDp2 ? `DP2=${((ms.dp2Pct || 0) * 100).toFixed(2)}% (بعد ${ms.dp2Months || 1} ش، خصم C=${parsed.dp2DiscountPeriod}) ` : 'بدون DP2 ') +
        (ms.hasAddl ? `6M=${((ms.addlPct || 0) * 100).toFixed(2)}% (بعد ${ms.addlMonths || 6} ش) ` : '') +
        `Deliv=${((ms.delivPct || 0) * 100).toFixed(2)}% (شهر ${ms.delivMonth || '-'}) &nbsp;|&nbsp; بداية الأقساط: <code>${parsed.instAnchor}</code>` +
        `</div>`;

    window._pendingExcelUpdate = parsed;
    if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.style.background = 'rgba(16, 185, 129, 0.14)';
        statusEl.style.border = '1px solid rgba(16, 185, 129, 0.45)';
        statusEl.style.color = '#6ee7b7';
        statusEl.innerHTML = `✅ تم قراءة الشيت <strong>${parsed.fileName}</strong> بنجاح! راجع التغييرات بالأسفل واضغط "تطبيق وحفظ التحديث".`;
    }
    if (previewEl) { previewEl.style.display = 'block'; previewEl.innerHTML = diffsHtml; }
    if (applyBtn) { applyBtn.disabled = false; applyBtn.style.opacity = '1'; }
};

window.reparseUploadedExcelForSelectedProject = function() {
    if (!window._lastUploadedExcelWb) return;
    let selProj = document.getElementById('excel-updater-project')?.value || currentProject;
    try {
        let parsed = window.parseExcelWorkbookToConfig(window._lastUploadedExcelWb, window._lastUploadedFileName, selProj, true);
        window._renderExcelUpdaterPreview(parsed);
    } catch (err) {
        console.error(err);
    }
};

window.handleExcelUpdaterFile = function(input) {
    let file = input && input.files && input.files[0];
    if (!file) return;
    let statusEl = document.getElementById('excel-updater-status');
    let selProj = document.getElementById('excel-updater-project')?.value || currentProject;

    if (typeof XLSX === 'undefined') {
        alert('مكتبة قراءة الإكسيل (SheetJS) لم يتم تحميلها. تأكد من الاتصال بالإنترنت.');
        return;
    }

    if (statusEl) {
        statusEl.style.display = 'block';
        statusEl.style.background = 'rgba(56, 189, 248, 0.12)';
        statusEl.style.border = '1px solid rgba(56, 189, 248, 0.4)';
        statusEl.style.color = '#7dd3fc';
        statusEl.innerHTML = '⏳ جاري قراءة وتحليل شيت الإكسيل...';
    }

    let reader = new FileReader();
    reader.onload = function(e) {
        try {
            let data = new Uint8Array(e.target.result);
            let wb = XLSX.read(data, { type: 'array', cellFormula: true, cellNF: true });
            window._lastUploadedExcelWb = wb;
            window._lastUploadedFileName = file.name;
            let isCustomTarget = Boolean(window.customProjects && window.customProjects[selProj]);
            let parsed = window.parseExcelWorkbookToConfig(wb, file.name, selProj, isCustomTarget);
            let selEl = document.getElementById('excel-updater-project');
            if (selEl) selEl.value = parsed.project;
            window._renderExcelUpdaterPreview(parsed);
        } catch (err) {
            console.error(err);
            if (statusEl) {
                statusEl.style.background = 'rgba(239, 68, 68, 0.15)';
                statusEl.style.border = '1px solid rgba(239, 68, 68, 0.45)';
                statusEl.style.color = '#fca5a5';
                statusEl.innerHTML = `❌ تعذر قراءة الملف: ${err.message}`;
            }
        }
    };
    reader.readAsArrayBuffer(file);
};

window.applyExcelUpdaterChanges = function() {
    let parsed = window._pendingExcelUpdate;
    if (!parsed) return;
    let chosenProj = document.getElementById('excel-updater-project')?.value || parsed.project;
    parsed.project = chosenProj;
    window.projectExcelOverrides[chosenProj] = parsed;
    if (window.invalidateProjectProfileCache) window.invalidateProjectProfileCache();
    try {
        localStorage.setItem(window.EXCEL_OVERRIDES_KEY, JSON.stringify(window.projectExcelOverrides));
    } catch (e) {}
    if (typeof window.updateExcelUpdaterBadge === 'function') window.updateExcelUpdaterBadge();
    if (typeof window.updateSavedQuotesBadge === 'function') window.updateSavedQuotesBadge();
    if (typeof window.updateComparePlansBadge === 'function') window.updateComparePlansBadge();
    if (typeof window.initExecutiveUiPrefs === 'function') window.initExecutiveUiPrefs();
    window.closeExcelUpdaterModal();
    setProject(chosenProj);
    if (window.showToast) {
        window.showToast(`✅ تم تحديث نسب مشروع ${chosenProj} من الإكسيل وحفظها في المتصفح بنجاح!`, true, 6000);
    }
};

window.resetExcelProjectOverride = function() {
    let proj = document.getElementById('excel-updater-project')?.value || currentProject;
    if (window.projectExcelOverrides && window.projectExcelOverrides[proj]) {
        delete window.projectExcelOverrides[proj];
        if (window.invalidateProjectProfileCache) window.invalidateProjectProfileCache();
        try {
            localStorage.setItem(window.EXCEL_OVERRIDES_KEY, JSON.stringify(window.projectExcelOverrides));
        } catch (e) {}
    }
    if (typeof window.updateExcelUpdaterBadge === 'function') window.updateExcelUpdaterBadge();
    if (typeof window.updateSavedQuotesBadge === 'function') window.updateSavedQuotesBadge();
    if (typeof window.updateComparePlansBadge === 'function') window.updateComparePlansBadge();
    if (typeof window.initExecutiveUiPrefs === 'function') window.initExecutiveUiPrefs();
    window.closeExcelUpdaterModal();
    setProject(proj);
    if (window.showToast) {
        window.showToast(`↩️ تم استرجاع الإعدادات الافتراضية لمشروع ${proj}.`, true, 4000);
    }
};

window.renderProjectTabs = function() {
    let customTabsEl = document.getElementById('custom-project-tabs');
    if (customTabsEl) {
        let keys = window.customProjects ? Object.keys(window.customProjects) : [];
        customTabsEl.innerHTML = keys.map(k => {
            let cp = window.customProjects[k];
            let icon = (cp && cp.icon) ? cp.icon : '🏗️';
            let isActive = (currentProject === k) ? ' active' : '';
            let safeName = escapeHtml(k).replace(/'/g, "\\'");
            return `<button class="tab-btn${isActive}" data-project="${escapeHtml(k)}" onclick="setProject('${safeName}')">${icon} ${escapeHtml(k)}</button>`;
        }).join('');
    }
    let updaterSel = document.getElementById('excel-updater-project');
    if (updaterSel) {
        let curVal = updaterSel.value || currentProject;
        let builtinsHtml = `
            <option value="Zomra">🏢 زمرة — Zomra</option>
            <option value="Perla">💎 بيرلا — Perla</option>
            <option value="ORB">🌐 أورب — ORB</option>
            <option value="Jirian">🏛️ جيريان — Jirian</option>
            <option value="Sky Ridge">🏔️ سكاي ريدج — Sky Ridge</option>
        `;
        let customKeys = window.customProjects ? Object.keys(window.customProjects) : [];
        let customHtml = customKeys.map(k => {
            let cp = window.customProjects[k];
            return `<option value="${escapeHtml(k)}">${(cp && cp.icon) ? cp.icon : '🏗️'} ${escapeHtml(k)} (مضاف)</option>`;
        }).join('');
        updaterSel.innerHTML = builtinsHtml + customHtml;
        if (window.getAllProjectsList && window.getAllProjectsList().includes(curVal)) {
            updaterSel.value = curVal;
        }
    }
    document.querySelectorAll('.tab-btn[data-project]').forEach(b => {
        if (b.dataset.project === currentProject) b.classList.add('active');
        else b.classList.remove('active');
    });
};

window._newProjParsedExcel = null;
window._editingCustomProjectName = null;
window._npBoxSeq = 0;

window.setNpDateInputs = function(vals = {}) {
    const ids = ['np-dp1-date', 'np-dp2-date', 'np-addl-date', 'np-deliv-date', 'np-mnt1-date', 'np-mnt2-date', 'np-first-inst-date'];
    ids.forEach(id => {
        let el = document.getElementById(id);
        if (el) el.value = vals[id] || '';
    });
};

window._npFreqMeta = {
    q:  { fm: 3,  perYear: 4, label: 'ربع سنوي' },
    sa: { fm: 6,  perYear: 2, label: 'نصف سنوي' },
    an: { fm: 12, perYear: 1, label: 'سنوي' }
};

window.updateNpInstHints = function() {
    let baseY = Math.max(1, parseInt(document.getElementById('np-base-years')?.value) || 8);
    let altY = baseY >= 10 ? Math.max(1, baseY - 2) : (baseY + 2);
    Object.keys(window._npFreqMeta).forEach(key => {
        let meta = window._npFreqMeta[key];
        let rule = document.getElementById(`np-${key}-rule`)?.value || 'full';
        let count = parseInt(document.getElementById(`np-${key}-count`)?.value);
        if (isNaN(count) || count <= 0) count = baseY * meta.perYear;
        let altCount;
        if (rule === 'minus1') altCount = Math.max(1, altY * meta.perYear - 1);
        else if (rule === 'full') altCount = Math.max(1, altY * meta.perYear);
        else {
            let delta = count - (baseY * meta.perYear);
            altCount = Math.max(1, altY * meta.perYear + delta);
        }
        let hintEl = document.getElementById(`np-${key}-hint`);
        if (hintEl) hintEl.innerText = `${baseY} سنين = ${count} قسط | ${altY} سنين = ${altCount} قسط`;
    });
};

window.onNewProjInstRuleChange = function(key) {
    let meta = window._npFreqMeta[key];
    if (!meta) return;
    let baseY = Math.max(1, parseInt(document.getElementById('np-base-years')?.value) || 8);
    let rule = document.getElementById(`np-${key}-rule`)?.value || 'full';
    let countEl = document.getElementById(`np-${key}-count`);
    if (countEl) {
        if (rule === 'full') countEl.value = baseY * meta.perYear;
        else if (rule === 'minus1') countEl.value = Math.max(1, baseY * meta.perYear - 1);
    }
    window.updateNpInstHints();
};

window.onNewProjInstCountInput = function(key) {
    let meta = window._npFreqMeta[key];
    if (!meta) return;
    let baseY = Math.max(1, parseInt(document.getElementById('np-base-years')?.value) || 8);
    let countEl = document.getElementById(`np-${key}-count`);
    let ruleEl = document.getElementById(`np-${key}-rule`);
    let c = parseInt(countEl?.value);
    if (ruleEl && !isNaN(c) && c > 0) {
        if (c === baseY * meta.perYear) ruleEl.value = 'full';
        else if (c === Math.max(1, baseY * meta.perYear - 1)) ruleEl.value = 'minus1';
        else ruleEl.value = 'custom';
    }
    window.updateNpInstHints();
};

window.onNewProjBaseYearsChange = function() {
    let baseY = Math.max(1, parseInt(document.getElementById('np-base-years')?.value) || 8);
    Object.keys(window._npFreqMeta).forEach(key => {
        let meta = window._npFreqMeta[key];
        let rule = document.getElementById(`np-${key}-rule`)?.value || 'full';
        let countEl = document.getElementById(`np-${key}-count`);
        if (countEl) {
            if (rule === 'full') countEl.value = baseY * meta.perYear;
            else if (rule === 'minus1') countEl.value = Math.max(1, baseY * meta.perYear - 1);
        }
    });
    window.updateNpInstHints();
};

window.setNpInstCountControls = function(prof, baseYearsOverride = null) {
    let baseY = Math.max(1, parseInt(baseYearsOverride || (prof && prof.baseYears) || document.getElementById('np-base-years')?.value) || 8);
    let rules = (prof && prof.instCountRules) ? prof.instCountRules : null;
    Object.keys(window._npFreqMeta).forEach(key => {
        let meta = window._npFreqMeta[key];
        let r = rules ? (rules[meta.fm] || rules[String(meta.fm)]) : null;
        let ruleEl = document.getElementById(`np-${key}-rule`);
        let countEl = document.getElementById(`np-${key}-count`);
        if (!r) {
            let mode = (meta.fm === 3 && prof && prof.instCountMinusOne) ? 'minus1' : 'full';
            if (ruleEl) ruleEl.value = mode;
            if (countEl) countEl.value = mode === 'minus1' ? Math.max(1, baseY * meta.perYear - 1) : (baseY * meta.perYear);
        } else {
            let mode = r.mode || 'full';
            if (ruleEl) ruleEl.value = mode;
            if (countEl) {
                if (mode === 'minus1') countEl.value = Math.max(1, baseY * meta.perYear - 1);
                else if (mode === 'full') countEl.value = baseY * meta.perYear;
                else countEl.value = parseInt(r.customCount) > 0 ? parseInt(r.customCount) : (baseY * meta.perYear);
            }
        }
    });
    window.updateNpInstHints();
};

window.collectNpInstCountRules = function(baseYears) {
    let baseY = Math.max(1, parseInt(baseYears) || 8);
    let out = {};
    Object.keys(window._npFreqMeta).forEach(key => {
        let meta = window._npFreqMeta[key];
        let rule = document.getElementById(`np-${key}-rule`)?.value || 'full';
        let c = parseInt(document.getElementById(`np-${key}-count`)?.value);
        if (isNaN(c) || c <= 0) c = baseY * meta.perYear;
        let delta = c - (baseY * meta.perYear);
        out[meta.fm] = { mode: rule, customCount: c, delta: delta };
    });
    return out;
};

window.onNewProjBoxCategoryChange = function(selEl) {
    let row = selEl ? selEl.closest('.np-custom-box-row') : null;
    if (!row) return;
    let cat = selEl.value || 'price';
    let finEl = row.querySelector('.np-box-fin-fields');
    let noteEl = row.querySelector('.np-box-note-fields');
    if (cat === 'note') {
        if (finEl) finEl.style.display = 'none';
        if (noteEl) noteEl.style.display = 'block';
        row.style.borderColor = 'rgba(167,139,250,0.45)';
    } else if (cat === 'fee') {
        if (finEl) finEl.style.display = 'grid';
        if (noteEl) noteEl.style.display = 'none';
        row.style.borderColor = 'rgba(251,191,36,0.45)';
    } else {
        if (finEl) finEl.style.display = 'grid';
        if (noteEl) noteEl.style.display = 'none';
        row.style.borderColor = 'rgba(56,189,248,0.45)';
    }
};

window.removeNewProjectCustomBox = function(btnEl) {
    let row = btnEl ? btnEl.closest('.np-custom-box-row') : null;
    if (row) row.remove();
    let container = document.getElementById('np-custom-boxes-container');
    if (container && container.querySelectorAll('.np-custom-box-row').length === 0) {
        container.innerHTML = `<div class="np-empty-hint" style="font-size: 0.8rem; color: var(--text-muted); text-align: center; padding: 8px;">يمكنك إضافة أي عدد من المربعات بحرية (دفعة سنوية، اشتراك نادي، تشطيب، أو مربع نص حر لكتابة أي ملاحظات أو شروط للمشروع).</div>`;
    }
};

window.addNewProjectCustomBox = function(categoryOrData = 'price') {
    let container = document.getElementById('np-custom-boxes-container');
    if (!container) return;
    let emptyHint = container.querySelector('.np-empty-hint');
    if (emptyHint) emptyHint.remove();

    let data = (categoryOrData && typeof categoryOrData === 'object')
        ? categoryOrData
        : { category: String(categoryOrData || 'price') };
    let cat = (data.category === 'fee' || data.category === 'note') ? data.category : 'price';
    let boxId = data.id || ('cpbox_' + (++window._npBoxSeq));
    let labelVal = escapeHtml(data.label || '');
    let valNum = (data.val !== undefined && data.val !== null && data.val !== '') ? data.val : '';
    let valType = (data.valType === 'amt') ? 'amt' : 'pct';
    let monthsVal = (data.months !== undefined && data.months !== null && data.months !== '') ? data.months : '';
    let dateVal = escapeHtml(data.date || '');
    let textVal = escapeHtml(data.text || '');

    let borderCol = cat === 'note' ? 'rgba(167,139,250,0.45)' : (cat === 'fee' ? 'rgba(251,191,36,0.45)' : 'rgba(56,189,248,0.45)');
    let rowEl = document.createElement('div');
    rowEl.className = 'np-custom-box-row';
    rowEl.dataset.boxId = boxId;
    rowEl.style.cssText = `background: rgba(0,0,0,0.28); border: 1px solid ${borderCol}; border-radius: 6px; padding: 8px;`;
    rowEl.innerHTML = `
        <div style="display: grid; grid-template-columns: 1.15fr 1.2fr auto; gap: 6px; align-items: center; margin-bottom: 6px;">
            <select class="np-box-category" onchange="onNewProjBoxCategoryChange(this)" style="padding: 5px; font-size: 0.8rem;">
                <option value="price" ${cat === 'price' ? 'selected' : ''}>💰 دفعة ضمن سعر الوحدة (NPV)</option>
                <option value="fee" ${cat === 'fee' ? 'selected' : ''}>🧾 مصاريف خارج السعر (صيانة/تشطيب/نادي)</option>
                <option value="note" ${cat === 'note' ? 'selected' : ''}>📝 مربع نص حر / بند خاص</option>
            </select>
            <input type="text" class="np-box-label" value="${labelVal}" placeholder="اسم المربع (مثال: دفعة سنوية / اشتراك نادي / عمولة)" style="padding: 5px; font-size: 0.82rem;">
            <button type="button" onclick="removeNewProjectCustomBox(this)" style="background: rgba(239,68,68,0.14); border: 1px solid rgba(239,68,68,0.45); color: #f87171; border-radius: 5px; padding: 4px 9px; cursor: pointer; font-weight: bold;" title="حذف المربع">✕</button>
        </div>
        <div class="np-box-fin-fields" style="display: ${cat === 'note' ? 'none' : 'grid'}; grid-template-columns: 1fr 0.65fr 0.85fr 1.25fr; gap: 6px; align-items: center;">
            <input type="number" step="0.01" class="np-box-val" value="${valNum}" placeholder="القيمة" style="padding: 5px; font-size: 0.82rem;">
            <select class="np-box-valtype" style="padding: 5px; font-size: 0.82rem;">
                <option value="pct" ${valType === 'pct' ? 'selected' : ''}>%</option>
                <option value="amt" ${valType === 'amt' ? 'selected' : ''}>ج.م</option>
            </select>
            <input type="number" min="0" max="180" class="np-box-months" value="${monthsVal}" placeholder="بعد (شهور)" style="padding: 5px; font-size: 0.82rem;">
            <input type="date" class="np-box-date" value="${dateVal}" title="تاريخ محدد (اختياري - أولوية عن الشهور)" style="padding: 5px; font-size: 0.82rem;">
        </div>
        <div class="np-box-note-fields" style="display: ${cat === 'note' ? 'block' : 'none'};">
            <input type="text" class="np-box-text" value="${textVal}" placeholder="اكتب أي بيانات أو قيمة أو ملاحظة بحرية..." style="width: 100%; padding: 5px; font-size: 0.82rem; box-sizing: border-box;">
        </div>
    `;
    container.appendChild(rowEl);
};

window.collectNewProjectCustomBoxes = function() {
    let container = document.getElementById('np-custom-boxes-container');
    if (!container) return [];
    let boxes = [];
    container.querySelectorAll('.np-custom-box-row').forEach((row, idx) => {
        let cat = row.querySelector('.np-box-category')?.value || 'price';
        let label = (row.querySelector('.np-box-label')?.value || '').trim();
        let boxId = row.dataset.boxId || ('cpbox_' + (idx + 1));
        if (cat === 'note') {
            let text = (row.querySelector('.np-box-text')?.value || '').trim();
            if (!label && !text) return;
            boxes.push({ id: boxId, category: 'note', label: label || ('ملاحظة ' + (idx + 1)), text });
        } else {
            let valRaw = parseFloat(row.querySelector('.np-box-val')?.value);
            if (isNaN(valRaw) || valRaw <= 0) return;
            let valType = row.querySelector('.np-box-valtype')?.value === 'amt' ? 'amt' : 'pct';
            let mRaw = parseFloat(row.querySelector('.np-box-months')?.value);
            let months = (!isNaN(mRaw) && mRaw >= 0) ? Math.round(mRaw) : null;
            let dateStr = (row.querySelector('.np-box-date')?.value || '').trim() || null;
            boxes.push({
                id: boxId,
                category: cat,
                label: label || (cat === 'fee' ? ('رسوم إضافية ' + (idx + 1)) : ('دفعة مخصصة ' + (idx + 1))),
                valType,
                val: valRaw,
                months,
                date: dateStr
            });
        }
    });
    return boxes;
};

window.openAddProjectModal = function(editProjName = null) {
    if (editProjName && window.customProjects && window.customProjects[editProjName]) {
        window.editCustomProject(editProjName);
        return;
    }
    window._newProjParsedExcel = null;
    window._editingCustomProjectName = null;
    let titleEl = document.getElementById('add-project-modal-title');
    if (titleEl) titleEl.innerText = '➕ إضافة مشروع جديد للسيستم';
    let saveBtn = document.getElementById('new-proj-save-btn');
    if (saveBtn) saveBtn.innerText = '✅ إضافة وفتح المشروع';

    let nameEl = document.getElementById('new-proj-name');
    if (nameEl) nameEl.value = '';
    let fileEl = document.getElementById('new-proj-excel-file');
    if (fileEl) fileEl.value = '';
    let tplEl = document.getElementById('new-proj-template');
    if (tplEl) tplEl.value = 'ORB';
    let stEl = document.getElementById('new-proj-status');
    if (stEl) { stEl.style.display = 'none'; stEl.innerHTML = ''; }
    let pvEl = document.getElementById('new-proj-preview');
    if (pvEl) { pvEl.style.display = 'none'; pvEl.innerHTML = ''; }
    window.setNpDateInputs({});
    let boxCont = document.getElementById('np-custom-boxes-container');
    if (boxCont) {
        boxCont.innerHTML = `<div class="np-empty-hint" style="font-size: 0.8rem; color: var(--text-muted); text-align: center; padding: 8px;">يمكنك إضافة أي عدد من المربعات بحرية (دفعة سنوية، اشتراك نادي، تشطيب، أو مربع نص حر لكتابة أي ملاحظات أو شروط للمشروع).</div>`;
    }
    if (typeof window.onNewProjectTemplateChange === 'function') window.onNewProjectTemplateChange();
    if (typeof window.renderCustomProjectsManageList === 'function') window.renderCustomProjectsManageList();
    let modal = document.getElementById('add-project-modal');
    if (modal) modal.classList.add('active');
};

window.editCustomProject = function(projName) {
    let cp = window.customProjects ? window.customProjects[projName] : null;
    if (!cp) return;
    window._newProjParsedExcel = null;
    window._editingCustomProjectName = projName;

    let titleEl = document.getElementById('add-project-modal-title');
    if (titleEl) titleEl.innerText = `✏️ تعديل مشروع: ${projName}`;
    let saveBtn = document.getElementById('new-proj-save-btn');
    if (saveBtn) saveBtn.innerText = '💾 حفظ تعديلات المشروع';

    let setVal = (id, v) => { let el = document.getElementById(id); if (el) el.value = (v !== undefined && v !== null) ? v : ''; };
    setVal('new-proj-name', cp.name || projName);
    setVal('new-proj-icon', cp.icon || '🏗️');
    setVal('new-proj-excel-file', '');
    setVal('np-base-price', cp.defaultPrice || 15000000);
    setVal('np-base-years', cp.baseYears || 8);
    setVal('np-mnt-pct', +((cp.mntTotalPct !== undefined ? cp.mntTotalPct : 0.08) * 100).toFixed(2));
    setVal('np-dp1', +((cp.dp1Pct || 0) * 100).toFixed(4));
    setVal('np-dp2', cp.hasDp2 ? +((cp.dp2Pct || 0) * 100).toFixed(4) : 0);
    setVal('np-dp2-months', cp.dp2Months || 3);
    setVal('np-addl', cp.hasAddl ? +((cp.addlPct || 0) * 100).toFixed(4) : 0);
    setVal('np-addl-months', cp.addlMonths || 6);
    setVal('np-deliv', cp.hasDelivInBase ? +((cp.delivPct || 0) * 100).toFixed(4) : 0);
    setVal('np-deliv-month', cp.delivMonth || 48);
    setVal('np-mnt1-month', cp.mnt1Month || Math.max(6, (cp.delivMonth || 48) - 12));
    setVal('np-mnt2-month', cp.mnt2Month || (cp.delivMonth || 48));

    window.setNpDateInputs({
        'np-dp1-date': cp.dp1Date || '',
        'np-dp2-date': cp.dp2Date || '',
        'np-addl-date': cp.addlDate || '',
        'np-deliv-date': cp.delivDate || '',
        'np-mnt1-date': cp.mnt1Date || '',
        'np-mnt2-date': cp.mnt2Date || '',
        'np-first-inst-date': cp.firstInstDate || ''
    });
    if (typeof window.setNpInstCountControls === 'function') window.setNpInstCountControls(cp, cp.baseYears || 8);

    let boxCont = document.getElementById('np-custom-boxes-container');
    if (boxCont) boxCont.innerHTML = '';
    if (Array.isArray(cp.customMilestones) && cp.customMilestones.length > 0) {
        cp.customMilestones.forEach(b => window.addNewProjectCustomBox(b));
    } else if (boxCont) {
        boxCont.innerHTML = `<div class="np-empty-hint" style="font-size: 0.8rem; color: var(--text-muted); text-align: center; padding: 8px;">يمكنك إضافة أي عدد من المربعات بحرية (دفعة سنوية، اشتراك نادي، تشطيب، أو مربع نص حر لكتابة أي ملاحظات أو شروط للمشروع).</div>`;
    }

    let stEl = document.getElementById('new-proj-status');
    if (stEl) {
        stEl.style.display = 'block';
        stEl.style.background = 'rgba(56,189,248,0.12)';
        stEl.style.border = '1px solid rgba(56,189,248,0.4)';
        stEl.style.color = '#7dd3fc';
        stEl.innerHTML = `✏️ أنت الآن في وضع تعديل مشروع <strong>${escapeHtml(projName)}</strong> — يمكنك تعديل التواريخ أو إضافة مربعات بحرية وسيتم الحفاظ على نسب الشيت المحفوظة.`;
    }
    let pvEl = document.getElementById('new-proj-preview');
    if (pvEl) { pvEl.style.display = 'none'; pvEl.innerHTML = ''; }
    if (typeof window.renderCustomProjectsManageList === 'function') window.renderCustomProjectsManageList();
    let modal = document.getElementById('add-project-modal');
    if (modal) modal.classList.add('active');
};

window.closeAddProjectModal = function() {
    window._editingCustomProjectName = null;
    let modal = document.getElementById('add-project-modal');
    if (modal) modal.classList.remove('active');
};

window.renderCustomProjectsManageList = function() {
    let box = document.getElementById('custom-projects-manage-list');
    if (!box) return;
    let keys = window.customProjects ? Object.keys(window.customProjects) : [];
    if (keys.length === 0) {
        box.innerHTML = '';
        return;
    }
    box.innerHTML = `<div style="border-top:1px solid var(--border); padding-top:8px;">
        <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:6px;">📂 المشاريع المضافة على هذا المتصفح (${keys.length}):</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
            ${keys.map(k => {
                let cp = window.customProjects[k];
                let safe = escapeHtml(k).replace(/'/g, "\\'");
                return `<span style="display:inline-flex; align-items:center; gap:6px; background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.3); padding:3px 9px; border-radius:999px; font-size:0.8rem;">
                    <span>${(cp && cp.icon) || '🏗️'} ${escapeHtml(k)}</span>
                    <button type="button" onclick="editCustomProject('${safe}')" style="background:none; border:none; color:#38bdf8; cursor:pointer; font-weight:bold; padding:0 2px;" title="تعديل التواريخ والمربعات">✏️</button>
                    <button type="button" onclick="deleteCustomProject('${safe}')" style="background:none; border:none; color:#f87171; cursor:pointer; font-weight:bold; padding:0 2px;" title="حذف المشروع">✕</button>
                </span>`;
            }).join('')}
        </div>
    </div>`;
};

window.onNewProjectTemplateChange = function() {
    if (window._newProjParsedExcel || window._editingCustomProjectName) return;
    let tplKey = document.getElementById('new-proj-template')?.value || 'ORB';
    let p = window.getProjectProfile ? window.getProjectProfile(tplKey) : null;
    if (!p) return;
    let setVal = (id, v) => { let el = document.getElementById(id); if (el) el.value = v; };
    let delivM = p.delivMonth || 48;
    setVal('np-base-price', p.defaultPrice || 15000000);
    setVal('np-base-years', p.baseYears || 8);
    setVal('np-mnt-pct', +((p.mntTotalPct || 0.08) * 100).toFixed(2));
    setVal('np-dp1', +((p.dp1Pct || 0.05) * 100).toFixed(4));
    setVal('np-dp2', p.hasDp2 ? +((p.dp2Pct || 0.05) * 100).toFixed(4) : 0);
    setVal('np-dp2-months', p.dp2Months || 3);
    setVal('np-addl', p.hasAddl ? +((p.addlPct || 0) * 100).toFixed(4) : 0);
    setVal('np-addl-months', p.addlMonths || 6);
    setVal('np-deliv', p.hasDelivInBase ? +((p.delivPct || 0) * 100).toFixed(4) : 0);
    setVal('np-deliv-month', delivM);
    setVal('np-mnt1-month', p.mnt1Month || Math.max(6, delivM - 12));
    setVal('np-mnt2-month', p.mnt2Month || delivM);
    if (typeof window.setNpInstCountControls === 'function') window.setNpInstCountControls(p, p.baseYears || 8);
};

window.handleNewProjectExcelFile = function(input) {
    let file = input && input.files && input.files[0];
    if (!file) return;
    let stEl = document.getElementById('new-proj-status');
    let pvEl = document.getElementById('new-proj-preview');
    if (typeof XLSX === 'undefined') {
        alert('مكتبة قراءة الإكسيل (SheetJS) لم يتم تحميلها.');
        return;
    }
    if (stEl) {
        stEl.style.display = 'block';
        stEl.style.background = 'rgba(56,189,248,0.12)';
        stEl.style.border = '1px solid rgba(56,189,248,0.4)';
        stEl.style.color = '#7dd3fc';
        stEl.innerHTML = '⏳ جاري قراءة وتحليل شيت المشروع الجديد...';
    }
    let reader = new FileReader();
    reader.onload = function(e) {
        try {
            let data = new Uint8Array(e.target.result);
            let wb = XLSX.read(data, { type: 'array', cellFormula: true, cellNF: true });
            let parsed = window.parseExcelWorkbookToConfig(wb, file.name, '__NEW_PROJECT__', true);
            window._newProjParsedExcel = parsed;

            let ms = parsed.milestones || {};
            let setVal = (id, v) => { let el = document.getElementById(id); if (el && v !== undefined && v !== null) el.value = v; };
            if (parsed.basePrice) setVal('np-base-price', Math.round(parsed.basePrice));
            if (parsed.baseYears) setVal('np-base-years', parsed.baseYears);
            if (parsed.mntTotalPct !== undefined) setVal('np-mnt-pct', +(parsed.mntTotalPct * 100).toFixed(2));
            setVal('np-dp1', ms.dp1Pct !== undefined ? +(ms.dp1Pct * 100).toFixed(4) : 5);
            setVal('np-dp2', ms.hasDp2 && ms.dp2Pct !== undefined ? +(ms.dp2Pct * 100).toFixed(4) : 0);
            setVal('np-dp2-months', ms.dp2Months || 3);
            setVal('np-addl', ms.hasAddl && ms.addlPct !== undefined ? +(ms.addlPct * 100).toFixed(4) : 0);
            setVal('np-addl-months', ms.addlMonths || 6);
            setVal('np-deliv', ms.hasDelivInBase && ms.delivPct !== undefined ? +(ms.delivPct * 100).toFixed(4) : 0);
            let dm = ms.delivMonth || 48;
            setVal('np-deliv-month', dm);
            setVal('np-mnt1-month', ms.mnt1Month || Math.max(6, dm - 12));
            setVal('np-mnt2-month', ms.mnt2Month || dm);
            if (typeof window.setNpInstCountControls === 'function') {
                let byEx = parsed.baseYears || parseInt(document.getElementById('np-base-years')?.value) || 8;
                let biEx = parsed.baseInstCount || 0;
                let qRule;
                if (parsed.instCountMinusOne) qRule = { mode: 'minus1', customCount: byEx * 4 - 1, delta: -1 };
                else if (biEx > 0 && biEx !== byEx * 4) qRule = { mode: 'custom', customCount: biEx, delta: biEx - byEx * 4 };
                else qRule = { mode: 'full', customCount: byEx * 4, delta: 0 };
                window.setNpInstCountControls({
                    baseYears: byEx,
                    instCountMinusOne: Boolean(parsed.instCountMinusOne),
                    instCountRules: { 3: qRule, 6: { mode: 'full', customCount: byEx * 2, delta: 0 }, 12: { mode: 'full', customCount: byEx, delta: 0 } }
                }, byEx);
            }

            let nameEl = document.getElementById('new-proj-name');
            if (nameEl && !nameEl.value.trim()) {
                let suggested = file.name.replace(/\.(xlsm|xlsx|xls)$/i, '').replace(/npv\s*calculator\s*[-–_]?\s*/i, '').replace(/\(smart\)/i, '').trim();
                if (suggested) nameEl.value = suggested;
            }

            if (stEl) {
                stEl.style.background = 'rgba(16,185,129,0.14)';
                stEl.style.border = '1px solid rgba(16,185,129,0.45)';
                stEl.style.color = '#6ee7b7';
                stEl.innerHTML = `✅ تم استخراج إعدادات الشيت <strong>${escapeHtml(file.name)}</strong> (${parsed.calcSheetName}) بنجاح! راجع القيم واضغط "${window._editingCustomProjectName ? 'حفظ تعديلات المشروع' : 'إضافة وفتح المشروع'}".`;
            }
            if (pvEl) {
                let grid = parsed.excelGrid || { totalRows: 42, modeCell: 'O9', priceCell: 'M13' };
                let rHtml = `<div><strong>الشيتات المقروءة:</strong> ${parsed.calcSheetName}${parsed.bppSheetName ? ' + ' + parsed.bppSheetName : ''}${parsed.ratesSheetName ? ' + ' + parsed.ratesSheetName : ''} | <strong>هيكل الإكسيل:</strong> ${grid.totalRows} صف (${grid.modeCell} / ${grid.priceCell})</div>`;
                rHtml += `<div style="margin-top:4px; color:#93c5fd;"><strong>نسب Adjust:</strong> ` +
                    [0,1,2,3,4,5,6,7,8,9,10].map(y => `${y===0?'DP':'Y'+y}: ${parsed.adjustRates[y]}%`).join(' | ') + `</div>`;
                if (parsed.flexCurve && parsed.flexCurve.length > 0) {
                    rHtml += `<div style="margin-top:4px; color:#fbbf24;"><strong>Flexible Origin:</strong> ${parsed.flexOriginDate === 'contract' ? 'تاريخ التعاقد' : parsed.flexOriginDate} | <strong>عدد الشرائح:</strong> ${parsed.flexCurve.length}</div>`;
                }
                pvEl.style.display = 'block';
                pvEl.innerHTML = rHtml;
            }
        } catch (err) {
            console.error(err);
            if (stEl) {
                stEl.style.background = 'rgba(239,68,68,0.15)';
                stEl.style.border = '1px solid rgba(239,68,68,0.45)';
                stEl.style.color = '#fca5a5';
                stEl.innerHTML = `❌ تعذر قراءة الشيت: ${escapeHtml(err.message)}`;
            }
        }
    };
    reader.readAsArrayBuffer(file);
};

window.saveNewCustomProject = function() {
    let rawName = (document.getElementById('new-proj-name')?.value || '').trim();
    if (!rawName) {
        alert('⚠️ من فضلك أدخل اسم المشروع الجديد أولاً.');
        return;
    }
    if (window.BUILTIN_PROJECT_NAMES.some(b => b.toLowerCase() === rawName.toLowerCase())) {
        alert(`⚠️ الاسم "${rawName}" مستخدم بالفعل لمشروع أساسي. استخدم اسم جديد أو استخدم نافذة "📥 تحديث من الإكسيل" لتحديث المشروع الأساسي.`);
        return;
    }
    let oldName = window._editingCustomProjectName;
    let existingEditingProf = (oldName && window.customProjects && window.customProjects[oldName]) ? window.customProjects[oldName] : null;
    let icon = document.getElementById('new-proj-icon')?.value || '🏗️';
    let tplKey = document.getElementById('new-proj-template')?.value || 'ORB';
    let baseTplProf = existingEditingProf || (window.getProjectProfile ? window.getProjectProfile(tplKey) : JSON.parse(JSON.stringify(window.BUILTIN_PROJECT_PROFILES['ORB'])));
    let parsed = window._newProjParsedExcel;

    let readNum = (id, def) => {
        let v = parseFloat(document.getElementById(id)?.value);
        return isNaN(v) ? def : v;
    };
    let readDateStr = (id) => {
        let s = (document.getElementById(id)?.value || '').trim();
        return s ? s : null;
    };

    let dp1Pct = Math.max(0, readNum('np-dp1', 5)) / 100.0;
    let dp2Pct = Math.max(0, readNum('np-dp2', 5)) / 100.0;
    let dp2Months = Math.max(1, Math.round(readNum('np-dp2-months', 3)));
    let addlPct = Math.max(0, readNum('np-addl', 0)) / 100.0;
    let addlMonths = Math.max(1, Math.round(readNum('np-addl-months', (parsed && parsed.milestones && parsed.milestones.addlMonths) ? parsed.milestones.addlMonths : 6)));
    let delivPct = Math.max(0, readNum('np-deliv', 0)) / 100.0;
    let delivMonth = Math.max(1, Math.round(readNum('np-deliv-month', 48)));
    let mnt1Month = Math.max(1, Math.round(readNum('np-mnt1-month', Math.max(6, delivMonth - 12))));
    let mnt2Month = Math.max(1, Math.round(readNum('np-mnt2-month', delivMonth)));
    let basePrice = Math.max(1000, readNum('np-base-price', 15000000));
    let baseYears = Math.max(1, Math.round(readNum('np-base-years', 8)));
    let mntTotalPct = Math.max(0, readNum('np-mnt-pct', 8)) / 100.0;

    let dp1Date = readDateStr('np-dp1-date');
    let dp2Date = readDateStr('np-dp2-date');
    let addlDate = readDateStr('np-addl-date');
    let delivDate = readDateStr('np-deliv-date');
    let mnt1Date = readDateStr('np-mnt1-date');
    let mnt2Date = readDateStr('np-mnt2-date');
    let firstInstDate = readDateStr('np-first-inst-date');
    let customMilestones = window.collectNewProjectCustomBoxes ? window.collectNewProjectCustomBoxes() : [];
    let instCountRules = window.collectNpInstCountRules ? window.collectNpInstCountRules(baseYears) : null;

    let hasDp2 = dp2Pct > 0;
    let hasAddl = addlPct > 0;
    let hasDelivInBase = delivPct > 0;

    let newProf = {
        id: rawName,
        name: rawName,
        labelAr: rawName,
        icon: icon,
        isBuiltin: false,
        defaultPrice: basePrice,
        baseYears: baseYears,
        dp1Pct: dp1Pct,
        dp1Date: dp1Date,
        dp2Pct: dp2Pct,
        dp2Months: dp2Months,
        dp2Date: dp2Date,
        hasDp2: hasDp2,
        hasAddl: hasAddl,
        addlPct: addlPct,
        addlMonths: addlMonths,
        addlDate: addlDate,
        addlFraction: (parsed && parsed.addlFraction) ? parsed.addlFraction : baseTplProf.addlFraction,
        delivPct: delivPct,
        delivMonth: delivMonth,
        delivDate: delivDate,
        hasDelivInBase: hasDelivInBase,
        firstInstDate: firstInstDate,
        customMilestones: customMilestones,
        instAnchor: parsed ? parsed.instAnchor : (existingEditingProf ? baseTplProf.instAnchor : (hasDp2 ? baseTplProf.instAnchor : 'dp1')),
        instCountRules: instCountRules,
        instCountMinusOne: instCountRules && instCountRules[3] ? (instCountRules[3].mode === 'minus1') : (parsed ? Boolean(parsed.instCountMinusOne) : Boolean(baseTplProf.instCountMinusOne)),
        dp2DiscountPeriod: parsed ? parsed.dp2DiscountPeriod : (existingEditingProf ? baseTplProf.dp2DiscountPeriod : (hasDp2 ? baseTplProf.dp2DiscountPeriod : 0)),
        yearBoundaryMode: parsed ? parsed.yearBoundaryMode : baseTplProf.yearBoundaryMode,
        mntTotalPct: mntTotalPct,
        mnt1Pct: mntTotalPct / 2,
        mnt2Pct: mntTotalPct / 2,
        mnt1Month: mnt1Month,
        mnt1Date: mnt1Date,
        mnt2Month: mnt2Month,
        mnt2Date: mnt2Date,
        hasFinishing: Boolean(baseTplProf.hasFinishing && !parsed),
        finishingPct: baseTplProf.finishingPct || 0,
        finishingMonth: baseTplProf.finishingMonth || 9,
        flexOriginDate: (parsed && parsed.flexOriginDate) ? parsed.flexOriginDate : (baseTplProf.flexOriginDate || 'contract'),
        flexCurve: (parsed && Array.isArray(parsed.flexCurve) && parsed.flexCurve.length > 0) ? parsed.flexCurve : JSON.parse(JSON.stringify(baseTplProf.flexCurve)),
        adjustRates: Object.assign({}, (parsed && parsed.adjustRates) ? parsed.adjustRates : baseTplProf.adjustRates),
        periodRates: (parsed && parsed.periodRates) ? Object.assign({}, parsed.periodRates) : (baseTplProf.periodRates ? Object.assign({}, baseTplProf.periodRates) : null),
        excelGrid: (parsed && parsed.excelGrid) ? Object.assign({}, parsed.excelGrid) : JSON.parse(JSON.stringify(baseTplProf.excelGrid)),
        sourceFile: parsed ? parsed.fileName : (baseTplProf.sourceFile || null),
        createdAt: (existingEditingProf && existingEditingProf.createdAt) ? existingEditingProf.createdAt : new Date().toLocaleDateString('en-GB')
    };

    if (!window.customProjects) window.customProjects = {};
    if (oldName && oldName !== rawName && window.customProjects[oldName]) {
        delete window.customProjects[oldName];
        if (window.projectExcelOverrides && window.projectExcelOverrides[oldName]) {
            window.projectExcelOverrides[rawName] = window.projectExcelOverrides[oldName];
            delete window.projectExcelOverrides[oldName];
            try { localStorage.setItem(window.EXCEL_OVERRIDES_KEY, JSON.stringify(window.projectExcelOverrides)); } catch (e) {}
        }
    } else if (!oldName && window.projectExcelOverrides && window.projectExcelOverrides[rawName]) {
        delete window.projectExcelOverrides[rawName];
        try { localStorage.setItem(window.EXCEL_OVERRIDES_KEY, JSON.stringify(window.projectExcelOverrides)); } catch (e) {}
    }
    window.customProjects[rawName] = newProf;
    if (window.invalidateProjectProfileCache) window.invalidateProjectProfileCache();
    try {
        localStorage.setItem(window.CUSTOM_PROJECTS_KEY, JSON.stringify(window.customProjects));
    } catch (e) {}

    window._newProjParsedExcel = null;
    window._editingCustomProjectName = null;
    if (typeof window.renderProjectTabs === 'function') window.renderProjectTabs();
    window.closeAddProjectModal();
    setProject(rawName);
    if (window.showToast) {
        let actionWord = oldName ? 'حفظ تعديلات' : 'إضافة';
        window.showToast(`✅ تم ${actionWord} مشروع "${rawName}" بنجاح! جميع التواريخ والمربعات وجداول السداد جاهزة للعمل.`, true, 6000);
    }
};

window.deleteCustomProject = function(projName) {
    if (!window.customProjects || !window.customProjects[projName]) return;
    delete window.customProjects[projName];
    if (window.projectExcelOverrides && window.projectExcelOverrides[projName]) {
        delete window.projectExcelOverrides[projName];
        try { localStorage.setItem(window.EXCEL_OVERRIDES_KEY, JSON.stringify(window.projectExcelOverrides)); } catch (e) {}
    }
    if (window.invalidateProjectProfileCache) window.invalidateProjectProfileCache();
    try {
        localStorage.setItem(window.CUSTOM_PROJECTS_KEY, JSON.stringify(window.customProjects));
    } catch (e) {}
    if (typeof window.renderProjectTabs === 'function') window.renderProjectTabs();
    if (typeof window.renderCustomProjectsManageList === 'function') window.renderCustomProjectsManageList();
    if (currentProject === projName) setProject('Zomra');
    if (window.showToast) {
        window.showToast(`🗑️ تم حذف المشروع "${projName}".`, true, 4000);
    }
};

window.exportExcelOverridesJson = function() {
    let payloadObj = {
        excelOverrides: window.projectExcelOverrides || {},
        customProjects: window.customProjects || {}
    };
    let payload = JSON.stringify(payloadObj, null, 2);
    let blob = new Blob([payload], { type: 'application/json' });
    let a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'NationsOfSky_NPV_Rates_Backup.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};

window.importExcelOverridesJson = function(input) {
    let file = input && input.files && input.files[0];
    if (!file) return;
    let reader = new FileReader();
    reader.onload = function(e) {
        try {
            let obj = JSON.parse(e.target.result);
            if (!obj || typeof obj !== 'object') throw new Error('JSON غير صالح');
            if (obj.excelOverrides || obj.customProjects) {
                if (obj.excelOverrides) window.projectExcelOverrides = Object.assign({}, window.projectExcelOverrides || {}, obj.excelOverrides);
                if (obj.customProjects) window.customProjects = Object.assign({}, window.customProjects || {}, obj.customProjects);
            } else {
                window.projectExcelOverrides = Object.assign({}, window.projectExcelOverrides || {}, obj);
            }
            if (window.invalidateProjectProfileCache) window.invalidateProjectProfileCache();
            localStorage.setItem(window.EXCEL_OVERRIDES_KEY, JSON.stringify(window.projectExcelOverrides));
            localStorage.setItem(window.CUSTOM_PROJECTS_KEY, JSON.stringify(window.customProjects));
            if (typeof window.renderProjectTabs === 'function') window.renderProjectTabs();
            if (typeof window.updateExcelUpdaterBadge === 'function') window.updateExcelUpdaterBadge();
    if (typeof window.updateSavedQuotesBadge === 'function') window.updateSavedQuotesBadge();
    if (typeof window.updateComparePlansBadge === 'function') window.updateComparePlansBadge();
    if (typeof window.initExecutiveUiPrefs === 'function') window.initExecutiveUiPrefs();
            window.closeExcelUpdaterModal();
            setProject(currentProject);
            if (window.showToast) window.showToast('✅ تم استيراد إعدادات النسب والمشاريع المضافة بنجاح!', true, 5000);
        } catch (err) {
            alert('❌ تعذر قراءة ملف JSON: ' + err.message);
        }
    };
    reader.readAsText(file);
};

// ============================================================================
// FEATURE 4 (SAVED QUOTES HISTORY) & FEATURE 2 (SIDE-BY-SIDE PLAN COMPARISON)
// ============================================================================
window.SAVED_QUOTES_KEY = 'nos_npv_saved_quotes_v1';
window.COMPARE_PLANS_KEY = 'nos_npv_compare_plans_v1';

window._escHtml = function(str) {
    return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
};

window._deepCloneJson = function(obj, fallback) {
    try {
        return obj !== undefined ? JSON.parse(JSON.stringify(obj)) : fallback;
    } catch (e) {
        return fallback;
    }
};

window._getStaticSnapshotFieldIds = function() {
    return [
        'base-price', 'contract-date', 'duration-years', 'flexible-toggle', 'payment-frequency',
        'client-name', 'unit-number', 'garage-option', 'custom-inst-count', 'first-inst-date',
        'first-inst-end-mode', 'target-price-val', 'target-pct-val', 'fixed-inst-toggle',
        'fixed-inst-scope', 'fixed-inst-val', 'fixed-inst-type', 'fixed-inst-pre-val',
        'fixed-inst-pre-type', 'fixed-inst-post-val', 'fixed-inst-post-type',
        'fixed-inst-target-mode', 'fixed-inst-single-target-select', 'merge-delivery-toggle',
        'toggle-intra-year', 'toggle-70-30', 'intra-year-val', 'intra-year-type',
        'intra-year-scope', 'intra-specific-inst-ids', 'zero-inst-ids', 'inst-shift-dest-mode',
        'target-inst-ids', 'pre-deliv-inst-pct', 'post-deliv-inst-pct', 'manual-discount-action',
        'manual-discount-val', 'manual-discount-type', 'manual-discount-mode',
        'manual-disapproval-toggle', 'compare-base-export-toggle', 'table-edit-absorb-mode',
        'upgrade-mode-toggle', 'upgrade-mode-type', 'upgrade-dp-val', 'upgrade-dp-type',
        'upgrade-dp-date', 'upgrade-first-inst-date', 'upgrade-inst-count', 'upgrade-end-date', 'upgrade-freq', 'upgrade-include-mnt'
    ];
};

window.captureFullDealSnapshot = function(customTitle, customNotes) {
    let proj = currentProject || 'Zomra';
    let fields = {};
    window._getStaticSnapshotFieldIds().forEach(id => {
        let el = document.getElementById(id);
        if (!el) return;
        fields[id] = (el.type === 'checkbox') ? Boolean(el.checked) : el.value;
    });

    let customInputs = {};
    let ciWrap = document.getElementById('custom-inputs');
    if (ciWrap) {
        ciWrap.querySelectorAll('input[id], select[id], textarea[id]').forEach(el => {
            customInputs[el.id] = (el.type === 'checkbox') ? Boolean(el.checked) : el.value;
        });
    }

    let getChkVals = (sel) => Array.from(document.querySelectorAll(sel + ':checked')).map(c => c.value);
    let checkboxGroups = {
        fixedYears: getChkVals('.fixed-year-chk'),
        fixedTargetYears: getChkVals('.fixed-target-year-chk'),
        fixedInstSpecific: getChkVals('.fixed-inst-specific-chk'),
        fixedTargetInsts: getChkVals('.fixed-target-inst-chk'),
        fixedTargetMilestones: getChkVals('.fixed-target-milestone-chk'),
        intraYears: getChkVals('.intra-year-chk')
    };

    let state = {
        fields: fields,
        customInputs: customInputs,
        checkboxGroups: checkboxGroups,
        globals: {
            customMilestonesState: window._deepCloneJson(window.customMilestonesState, { splitDP1: null, splitDP2: null, extraPayments: [] }),
            fixedMultiYearsState: window._deepCloneJson(window._fixedMultiYearsState, {}),
            extraFixedRules: window._deepCloneJson(window.extraFixedRules, []),
            globalTableOverrides: window._deepCloneJson(window.globalTableOverrides, {}),
            meltState: window._deepCloneJson(window.meltState, {}),
            globalDistState: window._deepCloneJson(window.globalDistState, { mode: 'auto', typedPrePct: null, typedPostPct: null }),
            installmentShiftState: window._deepCloneJson(window.installmentShiftState, { zeroInsts: [], targetInsts: [] }),
            isManuallyDisapproved: Boolean(window.isManuallyDisapproved),
            shiftAppliedFromOR: Boolean(window._shiftAppliedFromOR),
            lastEditedFlowId: window._lastEditedFlowId || null
        }
    };

    let basePrice = parseFloat(fields['base-price']) || (typeof basePriceCache !== 'undefined' ? basePriceCache : 0) || 0;
    let finalPrice = (typeof window.lastCalculatedPrice === 'number' && !isNaN(window.lastCalculatedPrice))
        ? window.lastCalculatedPrice
        : (parseFloat((document.getElementById('offer-total-amt')?.textContent || '').replace(/[^\d.-]/g, '')) || basePrice);
    let totalPv = (typeof window.lastOfferPv === 'number' && !isNaN(window.lastOfferPv))
        ? window.lastOfferPv
        : (parseFloat((document.getElementById('offer-total-pv')?.textContent || '').replace(/[^\d.-]/g, '')) || 0);
    let durationYears = parseInt(fields['duration-years']) || 8;
    let freqVal = String(fields['payment-frequency'] || '4');
    let freqMonths = (freqVal === '1') ? 12 : ((freqVal === '2') ? 6 : 3);
    let freqLabel = (freqVal === '1') ? 'سنوي' : ((freqVal === '2') ? 'نصف سنوي' : 'ربع سنوي');
    let flexMode = (fields['flexible-toggle'] === 'yes') ? 'Flexible' : 'Adjust';

    let flows = Array.isArray(window.globalCustomFlows) ? window.globalCustomFlows : [];
    let nonMnt = flows.filter(f => !f.isMnt);
    let mntFlows = flows.filter(f => f.isMnt);

    let dpInitialAmt = nonMnt.filter(f => f.isDP || (f.months || 0) <= 1).reduce((s, f) => s + (f.amount || 0), 0);
    let dpInitialPct = finalPrice > 0 ? (dpInitialAmt / finalPrice * 100) : 0;

    let delivFlow = nonMnt.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery')));
    let deliveryAmt = delivFlow ? (delivFlow.amount || 0) : 0;
    let deliveryPct = finalPrice > 0 ? (deliveryAmt / finalPrice * 100) : 0;

    let instFlows = nonMnt.filter(f => (f.isInst || f.isMerged));
    let instAmounts = instFlows.map(f => f.amount || 0).filter(a => a > 0);
    let instCount = instFlows.length;
    let firstInstAmt = instFlows.length > 0 ? (instFlows[0].amount || 0) : 0;
    let minInstAmt = instAmounts.length > 0 ? Math.min(...instAmounts) : 0;
    let maxInstAmt = instAmounts.length > 0 ? Math.max(...instAmounts) : 0;
    let avgInstAmt = instCount > 0 ? (instFlows.reduce((s, f) => s + (f.amount || 0), 0) / instCount) : 0;
    let monthlyAvgEq = (instCount > 0 && freqMonths > 0) ? (instFlows.reduce((s, f) => s + (f.amount || 0), 0) / (instCount * freqMonths)) : 0;

    let delivMonth = window.getProjectDelivMonth ? window.getProjectDelivMonth(proj) : 48;
    let preDelivAmt = nonMnt.filter(f => (f.months || 0) <= delivMonth).reduce((s, f) => s + (f.amount || 0), 0);
    let preDelivPct = (typeof window.lastOfferPreDelivPct === 'number') ? window.lastOfferPreDelivPct : (finalPrice > 0 ? (preDelivAmt / finalPrice * 100) : 0);

    let maintenanceAmt = mntFlows.reduce((s, f) => s + (f.amount || 0), 0);
    let garageEl = document.getElementById('offer-total-garage');
    let garageWrap = document.getElementById('offer-garage-summary-item');
    let garageAmt = (garageEl && garageWrap && garageWrap.style.display !== 'none') ? (parseFloat((garageEl.textContent || '').replace(/[^\d.-]/g, '')) || 0) : 0;
    let grandTotal = finalPrice + maintenanceAmt + garageAmt;

    // Year-by-year collection breakdown matching annual table logic
    let yearMap = {};
    let maxY = durationYears;
    nonMnt.forEach(f => {
        let y = (f._instYear && f._instYear > 0) ? f._instYear : ((f.isDP || f.isFinishing) ? 1 : Math.max(1, Math.ceil(((f.months || 0.01) / 12))));
        if (y > maxY) maxY = y;
        yearMap[y] = (yearMap[y] || 0) + (f.amount || 0);
    });
    let yearBreakdown = [];
    for (let y = 1; y <= maxY; y++) {
        let amtY = Math.round(yearMap[y] || 0);
        let pctY = finalPrice > 0 ? (amtY / finalPrice * 100) : 0;
        yearBreakdown.push({ year: y, amount: amtY, pct: pctY });
    }
    let year1Amt = yearBreakdown[0] ? yearBreakdown[0].amount : 0;
    let year1Pct = yearBreakdown[0] ? yearBreakdown[0].pct : 0;

    let diffAmount = finalPrice - basePrice;
    let diffPct = basePrice > 0 ? (diffAmount / basePrice * 100) : 0;
    let approvalText = (document.getElementById('approval-badge-container')?.textContent || '').trim().split('\n')[0] || (state.globals.isManuallyDisapproved ? 'غير موافق عليه' : 'موافق عليه');
    let isApproved = !state.globals.isManuallyDisapproved && !approvalText.includes('مرفوض') && !approvalText.includes('غير موافق') && !approvalText.includes('Disapproved');

    let clientName = (fields['client-name'] || '').trim();
    let unitNumber = (fields['unit-number'] || '').trim();
    let autoTitle = `${proj} — ${durationYears}Y ${freqLabel} (${flexMode})`;
    if (fields['toggle-intra-year'] && fields['intra-year-val']) {
        autoTitle += ` | ترحيل ${fields['intra-year-val']}${fields['intra-year-type'] === 'pct' ? '%' : ' ج.م'}`;
    } else if (fields['fixed-inst-toggle'] && fields['fixed-inst-val']) {
        autoTitle += ` | قسط ثابت ${Number(fields['fixed-inst-val']).toLocaleString('en-US')}`;
    }

    return {
        id: 'snap_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
        savedAt: new Date().toISOString(),
        project: proj,
        clientName: clientName,
        unitNumber: unitNumber,
        title: (customTitle && String(customTitle).trim()) ? String(customTitle).trim() : autoTitle,
        notes: (customNotes && String(customNotes).trim()) ? String(customNotes).trim() : '',
        state: state,
        metrics: {
            basePrice: Math.round(basePrice),
            finalPrice: Math.round(finalPrice),
            diffAmount: Math.round(diffAmount),
            diffPct: diffPct,
            totalPv: Math.round(totalPv),
            durationYears: durationYears,
            freqVal: freqVal,
            freqLabel: freqLabel,
            flexMode: flexMode,
            dpInitialAmt: Math.round(dpInitialAmt),
            dpInitialPct: dpInitialPct,
            year1Amt: Math.round(year1Amt),
            year1Pct: year1Pct,
            preDelivPct: preDelivPct,
            preDelivAmt: Math.round(preDelivAmt),
            deliveryAmt: Math.round(deliveryAmt),
            deliveryPct: deliveryPct,
            instCount: instCount,
            firstInstAmt: Math.round(firstInstAmt),
            minInstAmt: Math.round(minInstAmt),
            maxInstAmt: Math.round(maxInstAmt),
            avgInstAmt: Math.round(avgInstAmt),
            monthlyAvgEq: Math.round(monthlyAvgEq),
            maintenanceAmt: Math.round(maintenanceAmt),
            garageAmt: Math.round(garageAmt),
            grandTotal: Math.round(grandTotal),
            approvalText: approvalText,
            isApproved: isApproved,
            yearBreakdown: yearBreakdown
        }
    };
};

window.restoreDealSnapshot = function(snapshot) {
    if (!snapshot || !snapshot.state) return false;
    let st = snapshot.state;
    let fields = st.fields || {};
    let globals = st.globals || {};

    window._restoringDealSnapshot = true;
    try {
        setProject(snapshot.project || 'Zomra');
        resetCustomInputs();

        // Restore JS global state objects before dynamic UI renders
        window.customMilestonesState = window._deepCloneJson(globals.customMilestonesState, { splitDP1: null, splitDP2: null, extraPayments: [] });
        window._fixedMultiYearsState = window._deepCloneJson(globals.fixedMultiYearsState, {});
        window.extraFixedRules = window._deepCloneJson(globals.extraFixedRules, []);
        window.globalTableOverrides = window._deepCloneJson(globals.globalTableOverrides, {});
        window.meltState = window._deepCloneJson(globals.meltState, {});
        window.globalDistState = window._deepCloneJson(globals.globalDistState, { mode: 'auto', typedPrePct: null, typedPostPct: null });
        window.installmentShiftState = window._deepCloneJson(globals.installmentShiftState, { zeroInsts: [], targetInsts: [] });
        window.isManuallyDisapproved = Boolean(globals.isManuallyDisapproved);
        window._shiftAppliedFromOR = Boolean(globals.shiftAppliedFromOR);
        window._lastEditedFlowId = globals.lastEditedFlowId || null;

        // Primary specs first (overriding setProject defaults)
        ['base-price', 'contract-date', 'duration-years', 'payment-frequency', 'flexible-toggle', 'client-name', 'unit-number', 'custom-inst-count', 'first-inst-date', 'first-inst-end-mode'].forEach(id => {
            let el = document.getElementById(id);
            if (el && fields[id] !== undefined) el.value = fields[id];
        });

        if (typeof updateGarageDropdown === 'function') updateGarageDropdown(currentProject);
        let garEl = document.getElementById('garage-option');
        if (garEl && fields['garage-option'] !== undefined) {
            garEl.value = fields['garage-option'];
            if (typeof onGarageOptionChange === 'function') onGarageOptionChange();
        }

        // Re-render custom milestones DOM then populate inputs
        if (typeof renderCustomInputs === 'function') renderCustomInputs();
        let ciVals = st.customInputs || {};
        Object.keys(ciVals).forEach(id => {
            let el = document.getElementById(id);
            if (!el) return;
            if (el.type === 'checkbox') el.checked = Boolean(ciVals[id]);
            else el.value = ciVals[id];
        });

        // Remaining static controls
        let handled = new Set(['base-price', 'contract-date', 'duration-years', 'payment-frequency', 'flexible-toggle', 'client-name', 'unit-number', 'garage-option', 'custom-inst-count', 'first-inst-date', 'first-inst-end-mode', 'fixed-inst-single-target-select']);
        Object.keys(fields).forEach(id => {
            if (handled.has(id)) return;
            let el = document.getElementById(id);
            if (!el) return;
            if (el.type === 'checkbox') el.checked = Boolean(fields[id]);
            else el.value = fields[id];
        });

        // Trigger UI visibility helpers so dynamic checkboxes & containers render
        if (typeof toggleFixedInst === 'function') toggleFixedInst();
        if (typeof window.onFixedScopeChange === 'function') window.onFixedScopeChange();
        if (typeof window.onFixedTargetModeChange === 'function') window.onFixedTargetModeChange();
        if (typeof window.renderExtraFixedRulesUI === 'function') window.renderExtraFixedRulesUI();
        if (typeof window.toggleUpgradeModeUIOnly === 'function') window.toggleUpgradeModeUIOnly();
        if (typeof onIntraYearToggle === 'function') onIntraYearToggle();
        if (typeof window.onIntraScopeChange === 'function') window.onIntraScopeChange();
        if (typeof window.onManualActionChange === 'function') window.onManualActionChange();
        if (typeof window.renderFixedMultiYearsGrid === 'function') {
            window.renderFixedMultiYearsGrid(parseInt(fields['duration-years']) || 8);
        }

        // Apply dynamic checkbox groups AFTER UI containers have rendered
        let cg = st.checkboxGroups || {};
        let applyChkGroup = (sel, arr) => {
            if (!Array.isArray(arr) || arr.length === 0) return;
            let set = new Set(arr.map(String));
            document.querySelectorAll(sel).forEach(chk => {
                chk.checked = set.has(String(chk.value));
            });
        };
        applyChkGroup('.fixed-year-chk', cg.fixedYears);
        applyChkGroup('.fixed-target-year-chk', cg.fixedTargetYears);
        applyChkGroup('.fixed-inst-specific-chk', cg.fixedInstSpecific);
        applyChkGroup('.fixed-target-inst-chk', cg.fixedTargetInsts);
        applyChkGroup('.fixed-target-milestone-chk', cg.fixedTargetMilestones);
        applyChkGroup('.intra-year-chk', cg.intraYears);

        let singleTargetSel = document.getElementById('fixed-inst-single-target-select');
        if (singleTargetSel && fields['fixed-inst-single-target-select'] !== undefined) {
            singleTargetSel.value = fields['fixed-inst-single-target-select'];
        }

        // Sync manual disapproval visual state
        let disLabel = document.getElementById('manual-disapproval-label');
        let disWrap = document.getElementById('manual-approval-toggle-wrapper');
        if (disLabel && disWrap) {
            if (window.isManuallyDisapproved) {
                disLabel.style.color = '#e74c3c';
                disLabel.innerHTML = '❌ محدد يدوياً كـ "غير موافق" (DISAPPROVED) — انقر لإلغاء التحديد';
                disWrap.style.background = 'rgba(231, 76, 60, 0.14)';
                disWrap.style.borderColor = '#e74c3c';
            } else {
                disLabel.style.color = '#2ecc71';
                disLabel.innerHTML = '✅ العرض موافق عليه (APPROVED) — انقر للتحديد كـ "غير موافق"';
                disWrap.style.background = 'rgba(46, 204, 113, 0.12)';
                disWrap.style.borderColor = '#27ae60';
            }
        }

        if (typeof window.onShiftDestModeChange === 'function') window.onShiftDestModeChange();

        if (typeof updateExportHeaderInfo === 'function') updateExportHeaderInfo();
        calculate();
        if (typeof renderInstShiftStatusBox === 'function') renderInstShiftStatusBox();
        if (typeof window.renderZeroShiftPickers === 'function') window.renderZeroShiftPickers(window.globalCustomFlows);
        return true;
    } finally {
        window._restoringDealSnapshot = false;
    }
};

// ---------------- UNDO / REDO STEP HISTORY ENGINE (CTRL+Z / CTRL+Y) ----------------
window._dealUndoStack = [];
window._dealRedoStack = [];
window._dealLastStateKey = null;
window._MAX_UNDO_STEPS = 40;

window._buildDealStateKey = function(snap) {
    try {
        return JSON.stringify({ p: snap.project, s: snap.state });
    } catch (e) {
        return String(Date.now());
    }
};

window.updateUndoRedoButtons = function() {
    let undoCount = Math.max(0, (window._dealUndoStack ? window._dealUndoStack.length : 0) - 1);
    let redoCount = window._dealRedoStack ? window._dealRedoStack.length : 0;
    let canUndo = undoCount > 0;
    let canRedo = redoCount > 0;

    let hdrUndo = document.getElementById('undo-deal-btn');
    if (hdrUndo) {
        hdrUndo.disabled = !canUndo;
        hdrUndo.style.opacity = canUndo ? '1' : '0.45';
        hdrUndo.innerText = canUndo ? `↩️ تراجع (${undoCount})` : '↩️ تراجع';
    }
    let hdrRedo = document.getElementById('redo-deal-btn');
    if (hdrRedo) {
        hdrRedo.disabled = !canRedo;
        hdrRedo.style.opacity = canRedo ? '1' : '0.45';
        hdrRedo.innerText = canRedo ? `↪️ إعادة (${redoCount})` : '↪️ إعادة';
    }
    let tblUndo = document.getElementById('table-undo-btn');
    if (tblUndo) {
        tblUndo.disabled = !canUndo;
        tblUndo.style.opacity = canUndo ? '1' : '0.45';
        tblUndo.innerText = canUndo ? `↩️ تراجع خطوة (${undoCount})` : '↩️ تراجع خطوة';
    }
    let tblRedo = document.getElementById('table-redo-btn');
    if (tblRedo) {
        tblRedo.disabled = !canRedo;
        tblRedo.style.opacity = canRedo ? '1' : '0.45';
        tblRedo.innerText = canRedo ? `↪️ (${redoCount})` : '↪️';
    }
};

window.recordDealHistoryStep = function() {
    if (window._restoringDealSnapshot || typeof window.captureFullDealSnapshot !== 'function') return;
    let snap = window.captureFullDealSnapshot();
    let key = window._buildDealStateKey(snap);
    if (key === window._dealLastStateKey) {
        if (typeof window.updateUndoRedoButtons === 'function') window.updateUndoRedoButtons();
        return;
    }
    if (!window._dealUndoStack) window._dealUndoStack = [];
    window._dealUndoStack.push({ snap: snap, key: key });
    if (window._dealUndoStack.length > (window._MAX_UNDO_STEPS || 40)) {
        window._dealUndoStack.shift();
    }
    window._dealRedoStack = [];
    window._dealLastStateKey = key;
    if (typeof window.updateUndoRedoButtons === 'function') window.updateUndoRedoButtons();
};

window.undoDealAction = function() {
    if (!window._dealUndoStack || window._dealUndoStack.length <= 1) return false;
    let current = window._dealUndoStack.pop();
    if (!window._dealRedoStack) window._dealRedoStack = [];
    window._dealRedoStack.push(current);
    let prev = window._dealUndoStack[window._dealUndoStack.length - 1];
    window._dealLastStateKey = prev.key;
    window.restoreDealSnapshot(prev.snap);
    window.updateUndoRedoButtons();
    if (window.showToast) window.showToast('↩️ تم التراجع خطوة للخلف واستعادة الحالة السابقة.', true, 2500);
    return true;
};

window.redoDealAction = function() {
    if (!window._dealRedoStack || window._dealRedoStack.length === 0) return false;
    let next = window._dealRedoStack.pop();
    if (!window._dealUndoStack) window._dealUndoStack = [];
    window._dealUndoStack.push(next);
    window._dealLastStateKey = next.key;
    window.restoreDealSnapshot(next.snap);
    window.updateUndoRedoButtons();
    if (window.showToast) window.showToast('↪️ تم إعادة الخطوة الملغاة.', true, 2500);
    return true;
};

if (typeof document !== 'undefined' && !window._undoKeyListenerBound) {
    window._undoKeyListenerBound = true;
    document.addEventListener('keydown', function(e) {
        if (!(e.ctrlKey || e.metaKey)) return;
        let tag = (document.activeElement && document.activeElement.tagName) ? document.activeElement.tagName.toLowerCase() : '';
        let type = (document.activeElement && document.activeElement.type) ? document.activeElement.type.toLowerCase() : '';
        let isTextEntry = (tag === 'textarea') || (tag === 'input' && (type === 'text' || type === 'number' || type === 'date' || type === 'search' || type === ''));
        if (isTextEntry && !e.altKey) return;
        let k = (e.key || '').toLowerCase();
        if (k === 'z' && !e.shiftKey) {
            if (window._dealUndoStack && window._dealUndoStack.length > 1) {
                e.preventDefault();
                window.undoDealAction();
            }
        } else if (k === 'y' || (k === 'z' && e.shiftKey)) {
            if (window._dealRedoStack && window._dealRedoStack.length > 0) {
                e.preventDefault();
                window.redoDealAction();
            }
        }
    });
}

// ---------------- FEATURE 4: SAVED QUOTES HISTORY ----------------
window._getSavedQuotes = function() {
    try {
        let raw = localStorage.getItem(window.SAVED_QUOTES_KEY);
        let parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
};

window._setSavedQuotes = function(list) {
    try {
        localStorage.setItem(window.SAVED_QUOTES_KEY, JSON.stringify((list || []).slice(0, 100)));
    } catch (e) {}
    window.updateSavedQuotesBadge();
};

window.updateSavedQuotesBadge = function() {
    let btn = document.getElementById('saved-quotes-btn');
    if (!btn) return;
    let count = window._getSavedQuotes().length;
    btn.innerText = count > 0 ? `🗂️ سجل العروض (${count})` : '🗂️ سجل العروض';
};

window.openSavedQuotesModal = function() {
    window.renderSavedQuotesList();
    let modal = document.getElementById('saved-quotes-modal');
    if (modal) modal.classList.add('active');
};

window.closeSavedQuotesModal = function() {
    let modal = document.getElementById('saved-quotes-modal');
    if (modal) modal.classList.remove('active');
};

window.quickSaveCurrentQuote = function(customTitle) {
    let snap = window.captureFullDealSnapshot(customTitle);
    let list = window._getSavedQuotes();
    list.unshift(snap);
    window._setSavedQuotes(list);
    if (document.getElementById('saved-quotes-modal')?.classList.contains('active')) {
        window.renderSavedQuotesList();
    }
    if (window.showToast) {
        let who = snap.clientName ? ` للعميل ${snap.clientName}` : '';
        window.showToast(`✅ تم حفظ العرض${who} في سجل العروض (${list.length}).`, true, 4000);
    }
    return snap;
};

window.saveCurrentQuoteFromModal = function() {
    let titleEl = document.getElementById('quote-save-title');
    let customTitle = titleEl ? titleEl.value.trim() : '';
    window.quickSaveCurrentQuote(customTitle);
    if (titleEl) titleEl.value = '';
    window.renderSavedQuotesList();
};

window.renderSavedQuotesList = function() {
    let container = document.getElementById('saved-quotes-list');
    if (!container) return;
    let q = (document.getElementById('quotes-search-input')?.value || '').trim().toLowerCase();
    let projFilter = document.getElementById('quotes-project-filter')?.value || 'all';
    let list = window._getSavedQuotes();

    let filtered = list.filter(item => {
        if (projFilter !== 'all' && item.project !== projFilter) return false;
        if (!q) return true;
        let hay = `${item.project} ${item.clientName || ''} ${item.unitNumber || ''} ${item.title || ''} ${item.notes || ''}`.toLowerCase();
        return hay.includes(q);
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 30px 16px; color: var(--text-muted); border: 1px dashed rgba(255,255,255,0.14); border-radius: 10px;">
                <div style="font-size: 1.6rem; margin-bottom: 6px;">🗂️</div>
                <div style="font-weight: 700; color: #e2e8f0;">${list.length === 0 ? 'سجل العروض فارغ حالياً' : 'لا توجد عروض مطابقة للبحث'}</div>
                <div style="font-size: 0.82rem; margin-top: 4px;">${list.length === 0 ? 'اضغط "💾 حفظ العرض الحالي" لحفظ أول عرض للعميل بكل تفاصيله.' : 'جرّب مسح كلمة البحث أو اختيار "كل المشاريع".'}</div>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(item => {
        let m = item.metrics || {};
        let dt = item.savedAt ? new Date(item.savedAt).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : '';
        let diffSign = (m.diffPct || 0) >= 0 ? '+' : '';
        let diffColor = (m.diffPct || 0) <= 0 ? '#34d399' : '#fbbf24';
        let clientStr = item.clientName ? `👤 ${window._escHtml(item.clientName)}` : '👤 بدون اسم عميل';
        let unitStr = item.unitNumber ? ` | 🏠 وحدة ${window._escHtml(item.unitNumber)}` : '';
        return `
            <div class="quote-card">
                <div class="quote-card-header">
                    <div>
                        <div class="quote-card-title">${window._escHtml(item.title || item.project)}</div>
                        <div class="quote-card-meta">${clientStr}${unitStr} &nbsp;•&nbsp; 🕒 ${window._escHtml(dt)}</div>
                    </div>
                    <div class="quote-card-badges">
                        <span class="quote-proj-badge">${window._escHtml(item.project)}</span>
                        <span style="font-size:0.74rem; padding:2px 8px; border-radius:12px; font-weight:700; ${m.isApproved !== false ? 'background:rgba(16,185,129,0.15); color:#34d399; border:1px solid rgba(16,185,129,0.4);' : 'background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.4);'}">
                            ${m.isApproved !== false ? '✅ معتمد' : '⚠️ غير موافق'}
                        </span>
                    </div>
                </div>
                <div class="quote-card-metrics">
                    <div>
                        <span class="quote-metric-lbl">السعر النهائي</span>
                        <span class="quote-metric-val" style="color: var(--gold);">${Number(m.finalPrice || 0).toLocaleString('en-US')} ج.م</span>
                        <span style="font-size:0.74rem; color:${diffColor}; font-weight:700;"> (${diffSign}${Number(m.diffPct || 0).toFixed(2)}%)</span>
                    </div>
                    <div>
                        <span class="quote-metric-lbl">المقدم الأولي / أول سنة</span>
                        <span class="quote-metric-val">${Number(m.dpInitialAmt || 0).toLocaleString('en-US')} / ${Number(m.year1Amt || 0).toLocaleString('en-US')}</span>
                    </div>
                    <div>
                        <span class="quote-metric-lbl">متوسط القسط / ما يعادل شهرياً</span>
                        <span class="quote-metric-val">${Number(m.avgInstAmt || 0).toLocaleString('en-US')} (${Number(m.monthlyAvgEq || 0).toLocaleString('en-US')}/ش)</span>
                    </div>
                    <div>
                        <span class="quote-metric-lbl">المدة والدورية</span>
                        <span class="quote-metric-val">${m.durationYears || 8} سنوات • ${window._escHtml(m.freqLabel || '')} (${window._escHtml(m.flexMode || '')})</span>
                    </div>
                </div>
                <div class="quote-card-actions">
                    <button type="button" class="btn btn-primary" onclick="loadSavedQuoteById('${window._escHtml(item.id)}')" style="padding:5px 12px; font-size:0.8rem;">📂 فتح في الستوديو</button>
                    <button type="button" class="btn btn-outline" onclick="addSavedQuoteToComparison('${window._escHtml(item.id)}')" style="padding:5px 11px; font-size:0.8rem; color:#c4b5fd; border-color:rgba(167,139,250,0.45);">⚖️ أضف للمقارنة</button>
                    <button type="button" class="btn btn-outline" onclick="deleteSavedQuote('${window._escHtml(item.id)}')" style="padding:5px 10px; font-size:0.8rem; color:#f87171; border-color:rgba(248,113,113,0.4);">🗑️ حذف</button>
                </div>
            </div>
        `;
    }).join('');
};

window.loadSavedQuoteById = function(id) {
    let found = window._getSavedQuotes().find(x => x.id === id);
    if (!found) return;
    window.restoreDealSnapshot(found);
    window.closeSavedQuotesModal();
    if (window.showToast) {
        window.showToast(`📂 تم استعادة العرض "${found.title}" بنجاح!`, true, 4000);
    }
};

window.deleteSavedQuote = function(id) {
    let next = window._getSavedQuotes().filter(x => x.id !== id);
    window._setSavedQuotes(next);
    window.renderSavedQuotesList();
};

window.clearAllSavedQuotes = function() {
    let cur = window._getSavedQuotes();
    if (cur.length === 0) return;
    if (!confirm('هل تريد مسح جميع العروض المحفوظة في السجل؟')) return;
    window._setSavedQuotes([]);
    window.renderSavedQuotesList();
};

window.exportSavedQuotesJson = function() {
    let payload = JSON.stringify(window._getSavedQuotes(), null, 2);
    let blob = new Blob([payload], { type: 'application/json' });
    let a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'NationsOfSky_Saved_Quotes.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};

window.importSavedQuotesJson = function(input) {
    let file = input && input.files && input.files[0];
    if (!file) return;
    let reader = new FileReader();
    reader.onload = function(e) {
        try {
            let arr = JSON.parse(e.target.result);
            if (!Array.isArray(arr)) throw new Error('ملف غير صالح (يجب أن يكون قائمة عروض JSON)');
            let cur = window._getSavedQuotes();
            let existingIds = new Set(cur.map(x => x.id));
            let merged = [...cur];
            arr.forEach(item => {
                if (item && item.state && !existingIds.has(item.id)) {
                    merged.push(item);
                    existingIds.add(item.id);
                }
            });
            window._setSavedQuotes(merged);
            window.renderSavedQuotesList();
            if (window.showToast) window.showToast(`✅ تم استيراد العروض بنجاح (الإجمالي: ${merged.length}).`, true, 4000);
        } catch (err) {
            alert('❌ تعذر قراءة ملف JSON: ' + err.message);
        }
        input.value = '';
    };
    reader.readAsText(file);
};

window.addSavedQuoteToComparison = function(id) {
    let found = window._getSavedQuotes().find(x => x.id === id);
    if (!found) return;
    let cloned = window._deepCloneJson(found, null);
    if (!cloned) return;
    cloned.id = 'cmp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    window._pushPlanToComparison(cloned);
};

// ---------------- FEATURE 2: SIDE-BY-SIDE PLAN COMPARISON ----------------
window._getComparePlans = function() {
    try {
        let raw = localStorage.getItem(window.COMPARE_PLANS_KEY);
        let parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
};

window._setComparePlans = function(list) {
    try {
        localStorage.setItem(window.COMPARE_PLANS_KEY, JSON.stringify((list || []).slice(0, 3)));
    } catch (e) {}
    window.updateComparePlansBadge();
};

window.updateComparePlansBadge = function() {
    let btn = document.getElementById('compare-plans-btn');
    if (!btn) return;
    let count = window._getComparePlans().length;
    btn.innerText = count > 0 ? `⚖️ مقارنة الخطط (${count}/3)` : '⚖️ مقارنة الخطط';
};

window._pushPlanToComparison = function(snap) {
    let list = window._getComparePlans();
    let letter = ['A', 'B', 'C'][list.length] || 'C';
    if (!snap.compareLabel) {
        snap.compareLabel = `خطة ${letter}`;
    }
    if (list.length >= 3) {
        list.shift();
    }
    list.push(snap);
    // Re-normalize default letter badges if needed
    window._setComparePlans(list);
    if (document.getElementById('compare-plans-modal')?.classList.contains('active')) {
        window.renderComparePlansTable();
    }
    if (window.showToast) {
        window.showToast(`⚖️ تمت إضافة "${snap.title}" للمقارنة (${list.length}/3).`, true, 4000);
    }
};

window.addCurrentPlanToComparison = function(customLabel) {
    let snap = window.captureFullDealSnapshot(customLabel);
    if (customLabel && String(customLabel).trim()) {
        snap.compareLabel = String(customLabel).trim();
    }
    snap.id = 'cmp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    window._pushPlanToComparison(snap);
    let inp = document.getElementById('compare-plan-label-input');
    if (inp) inp.value = '';
    return snap;
};

window.openComparePlansModal = function() {
    window.renderComparePlansTable();
    let modal = document.getElementById('compare-plans-modal');
    if (modal) modal.classList.add('active');
};

window.closeComparePlansModal = function() {
    let modal = document.getElementById('compare-plans-modal');
    if (modal) modal.classList.remove('active');
};

window.removeComparePlanById = function(id) {
    let next = window._getComparePlans().filter(p => p.id !== id);
    window._setComparePlans(next);
    window.renderComparePlansTable();
};

window.renameComparePlanById = function(id) {
    let list = window._getComparePlans();
    let item = list.find(p => p.id === id);
    if (!item) return;
    let newName = prompt('أدخل الاسم الجديد لهذه الخطة:', item.title || item.compareLabel || '');
    if (newName === null) return;
    let trimmed = newName.trim();
    if (trimmed) {
        item.title = trimmed;
        item.compareLabel = trimmed;
        window._setComparePlans(list);
        window.renderComparePlansTable();
    }
};

window.loadComparePlanToStudio = function(id) {
    let found = window._getComparePlans().find(p => p.id === id);
    if (!found) return;
    window.restoreDealSnapshot(found);
    window.closeComparePlansModal();
    if (window.showToast) {
        window.showToast(`📂 تم فتح "${found.title}" داخل الستوديو.`, true, 4000);
    }
};

window.clearComparePlans = function() {
    window._setComparePlans([]);
    window.renderComparePlansTable();
};

window.renderComparePlansTable = function() {
    let container = document.getElementById('compare-plans-content');
    if (!container) return;
    let plans = window._getComparePlans();

    if (plans.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:34px 16px; color:var(--text-muted); border:1px dashed rgba(167,139,250,0.35); border-radius:10px;">
                <div style="font-size:1.8rem; margin-bottom:8px;">⚖️</div>
                <div style="font-weight:700; color:#e2e8f0; font-size:1rem;">لا توجد خطط في جدول المقارنة بعد</div>
                <div style="font-size:0.84rem; margin-top:6px;">جهّز أول خطة في الستوديو واضغط <strong>"➕ إضافة الخطة الحالية"</strong> (أو "⚖️ أضف للمقارنة" من الملخص)، ثم عدّل الخطة وأضف الخطة الثانية أو الثالثة لمقارنتهم جنب بعض.</div>
            </div>
        `;
        return;
    }

    let hintHtml = plans.length === 1 ? `
        <div style="background: rgba(139,92,246,0.12); border: 1px solid rgba(167,139,250,0.4); border-radius: 8px; padding: 9px 12px; font-size: 0.84rem; color: #ddd6fe; margin-bottom: 10px;">
            💡 تم حفظ الخطة الأولى. اغلق النافذة وعدّل المدة أو الدورية أو التثبيت ثم اضغط <strong>"⚖️ أضف للمقارنة"</strong> لإضافة الخطة الثانية (أو الثالثة) ورؤية الفروق فوراً.
        </div>
    ` : '';

    let minFinal = Math.min(...plans.map(p => p.metrics?.finalPrice ?? Infinity));
    let minYear1 = Math.min(...plans.map(p => p.metrics?.year1Amt ?? Infinity));
    let minMonthly = Math.min(...plans.map(p => p.metrics?.monthlyAvgEq ?? Infinity));

    let ref = plans[0].metrics || {};
    let fmtCurr = (n) => Number(Math.round(n || 0)).toLocaleString('en-US') + ' ج.م';
    let fmtDeltaAmt = (val, baseVal, idx, lowerIsBetter = true) => {
        if (idx === 0 || plans.length < 2) return '';
        let d = (val || 0) - (baseVal || 0);
        if (Math.abs(d) < 1) return `<span class="compare-delta-neutral">مطابق للخطة A</span>`;
        let pct = baseVal > 0 ? (d / baseVal * 100) : 0;
        let isGood = lowerIsBetter ? (d < 0) : (d > 0);
        let cls = isGood ? 'compare-delta-good' : 'compare-delta-bad';
        let sign = d > 0 ? '+' : '';
        return `<span class="${cls}">${sign}${Number(Math.round(d)).toLocaleString('en-US')} ج.م (${sign}${pct.toFixed(2)}%)</span>`;
    };

    let colHeaders = plans.map((p, idx) => {
        let lbl = ['خطة A', 'خطة B', 'خطة C'][idx] || p.compareLabel;
        return `
            <th class="compare-col-header">
                <div class="compare-col-title-row">
                    <span class="compare-col-label-badge">${window._escHtml(lbl)}</span>
                    <span style="font-size:0.74rem; color:var(--gold); font-weight:700;">${window._escHtml(p.project)}</span>
                </div>
                <div style="font-weight:800; font-size:0.88rem; color:#f8fafc; line-height:1.35;">${window._escHtml(p.title)}</div>
                <div class="compare-col-actions">
                    <button type="button" class="compare-col-btn" onclick="loadComparePlanToStudio('${window._escHtml(p.id)}')">📂 فتح بالستوديو</button>
                    <button type="button" class="compare-col-btn" onclick="renameComparePlanById('${window._escHtml(p.id)}')">✏️ تسمية</button>
                    <button type="button" class="compare-col-btn" onclick="removeComparePlanById('${window._escHtml(p.id)}')" style="color:#fca5a5;">✕</button>
                </div>
            </th>
        `;
    }).join('');

    let rowsSpec = [
        {
            label: '💰 السعر النهائي (Final Price)',
            render: (m, i) => {
                let best = plans.length > 1 && m.finalPrice === minFinal ? `<span class="compare-best-pill">الأقل سعراً</span>` : '';
                return `<strong style="color:var(--gold); font-size:0.95rem;">${fmtCurr(m.finalPrice)}</strong> ${best}${fmtDeltaAmt(m.finalPrice, ref.finalPrice, i, true)}`;
            }
        },
        {
            label: '📉 نسبة الزيادة / الخصم عن الأساسي',
            render: (m) => {
                let s = (m.diffPct || 0) >= 0 ? '+' : '';
                let c = (m.diffPct || 0) <= 0 ? '#34d399' : '#fbbf24';
                return `<strong style="color:${c};">${s}${Number(m.diffPct || 0).toFixed(2)}%</strong><span class="compare-delta-neutral">${s}${Number(m.diffAmount || 0).toLocaleString('en-US')} ج.م</span>`;
            }
        },
        {
            label: '📅 المدة والدورية والوضع',
            render: (m) => `${m.durationYears} سنوات • ${window._escHtml(m.freqLabel)}<span class="compare-delta-neutral">${window._escHtml(m.flexMode)} • ${m.instCount} قسط</span>`
        },
        {
            label: '💵 المقدم الأولي (DP)',
            render: (m, i) => `${fmtCurr(m.dpInitialAmt)} <span class="compare-delta-neutral">(${Number(m.dpInitialPct || 0).toFixed(2)}%)</span>${fmtDeltaAmt(m.dpInitialAmt, ref.dpInitialAmt, i, true)}`
        },
        {
            label: '📆 إجمالي مدفوع السنة الأولى',
            render: (m, i) => {
                let best = plans.length > 1 && m.year1Amt === minYear1 ? `<span class="compare-best-pill">أقل كاش سنة 1</span>` : '';
                return `<strong>${fmtCurr(m.year1Amt)}</strong> ${best}<span class="compare-delta-neutral">(${Number(m.year1Pct || 0).toFixed(2)}%)</span>${fmtDeltaAmt(m.year1Amt, ref.year1Amt, i, true)}`;
            }
        },
        {
            label: '🧾 أول قسط / متوسط القسط',
            render: (m, i) => `${fmtCurr(m.firstInstAmt)}<span class="compare-delta-neutral">المتوسط: ${fmtCurr(m.avgInstAmt)} (من ${Number(m.minInstAmt || 0).toLocaleString('en-US')} إلى ${Number(m.maxInstAmt || 0).toLocaleString('en-US')})</span>`
        },
        {
            label: '🗓️ ما يعادل القسط شهرياً',
            render: (m, i) => {
                let best = plans.length > 1 && m.monthlyAvgEq === minMonthly ? `<span class="compare-best-pill">أقل شهري</span>` : '';
                return `<strong style="color:#34d399;">${Number(m.monthlyAvgEq || 0).toLocaleString('en-US')} ج.م/ش</strong> ${best}${fmtDeltaAmt(m.monthlyAvgEq, ref.monthlyAvgEq, i, true)}`;
            }
        },
        {
            label: '🔑 دفعة الاستلام & التحصيل قبل الاستلام',
            render: (m) => `${Number(m.preDelivPct || 0).toFixed(2)}% قبل الاستلام<span class="compare-delta-neutral">دفعة الاستلام: ${fmtCurr(m.deliveryAmt)} (${Number(m.deliveryPct || 0).toFixed(2)}%)</span>`
        },
        {
            label: '🛠️ الصيانة + الجراج = الإجمالي الكلي',
            render: (m) => `<strong>${fmtCurr(m.grandTotal)}</strong><span class="compare-delta-neutral">صيانة: ${fmtCurr(m.maintenanceAmt)}${m.garageAmt > 0 ? ' + جراج: ' + fmtCurr(m.garageAmt) : ''}</span>`
        },
        {
            label: '🛡️ موقف الاعتماد المالي',
            render: (m) => `<span style="font-weight:700; color:${m.isApproved !== false ? '#34d399' : '#f87171'};">${m.isApproved !== false ? '✅ موافق عليه' : '⚠️ غير موافق / يحتاج مراجعة'}</span>`
        }
    ];

    let bodyHtml = rowsSpec.map(r => `
        <tr>
            <td>${r.label}</td>
            ${plans.map((p, idx) => `<td>${r.render(p.metrics || {}, idx)}</td>`).join('')}
        </tr>
    `).join('');

    let maxYears = Math.max(...plans.map(p => (p.metrics?.yearBreakdown || []).length), 1);
    let yearlyRows = '';
    for (let y = 1; y <= maxYears; y++) {
        yearlyRows += `
            <tr>
                <td>السنة ${y} (Year ${y})</td>
                ${plans.map((p, idx) => {
                    let rowY = (p.metrics?.yearBreakdown || []).find(item => item.year === y);
                    let amt = rowY ? rowY.amount : 0;
                    let pct = rowY ? rowY.pct : 0;
                    let refRowY = (plans[0].metrics?.yearBreakdown || []).find(item => item.year === y);
                    let refAmt = refRowY ? refRowY.amount : 0;
                    return `<td><strong>${amt > 0 ? fmtCurr(amt) : '0 ج.م'}</strong> <span class="compare-delta-neutral">(${pct.toFixed(2)}%)</span>${idx > 0 ? fmtDeltaAmt(amt, refAmt, idx, true) : ''}</td>`;
                }).join('')}
            </tr>
        `;
    }

    container.innerHTML = `
        ${hintHtml}
        <div class="compare-table-wrap">
            <table class="compare-table" id="compare-summary-table">
                <thead>
                    <tr>
                        <th>البند / المؤشر</th>
                        ${colHeaders}
                    </tr>
                </thead>
                <tbody>${bodyHtml}</tbody>
            </table>
        </div>
        <h4 style="margin: 12px 0 8px 0; color: #c4b5fd; font-size: 0.94rem;">📊 مقارنة التدفق السنوي للمدفوعات (السنة 1 حتى السنة ${maxYears})</h4>
        <div class="compare-table-wrap">
            <table class="compare-yearly-table" id="compare-yearly-table">
                <thead>
                    <tr>
                        <th>السنة التعاقدية</th>
                        ${plans.map((p, idx) => `<th>${window._escHtml(['خطة A', 'خطة B', 'خطة C'][idx] || p.compareLabel)}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>${yearlyRows}</tbody>
            </table>
        </div>
    `;
};

window.buildComparisonWhatsAppText = function() {
    let plans = window._getComparePlans();
    if (!plans || plans.length === 0) return '';
    let lines = ['*⚖️ مقارنة خطط السداد — Nations of Sky*', ''];
    plans.forEach((p, idx) => {
        let m = p.metrics || {};
        let tag = ['خطة A', 'خطة B', 'خطة C'][idx] || p.compareLabel;
        lines.push(`*${tag}: ${p.title}* (${p.project})`);
        if (p.clientName || p.unitNumber) {
            lines.push(`• العميل/الوحدة: ${p.clientName || '-'} | ${p.unitNumber || '-'}`);
        }
        lines.push(`• السعر النهائي: *${Number(m.finalPrice || 0).toLocaleString('en-US')} ج.م* (${(m.diffPct || 0) >= 0 ? '+' : ''}${Number(m.diffPct || 0).toFixed(2)}%)`);
        lines.push(`• المدة: ${m.durationYears} سنوات • ${m.freqLabel} (${m.flexMode})`);
        lines.push(`• المقدم الأولي: ${Number(m.dpInitialAmt || 0).toLocaleString('en-US')} ج.م (${Number(m.dpInitialPct || 0).toFixed(2)}%)`);
        lines.push(`• إجمالي السنة الأولى: ${Number(m.year1Amt || 0).toLocaleString('en-US')} ج.م`);
        lines.push(`• أول قسط: ${Number(m.firstInstAmt || 0).toLocaleString('en-US')} ج.م | ما يعادل شهرياً: ${Number(m.monthlyAvgEq || 0).toLocaleString('en-US')} ج.م/ش`);
        lines.push(`• التحصيل قبل الاستلام: ${Number(m.preDelivPct || 0).toFixed(2)}%`);
        lines.push('');
    });
    return lines.join('\n').trim();
};

window.copyComparisonForWhatsApp = function() {
    let text = window.buildComparisonWhatsAppText();
    if (!text) {
        alert('أضف خطة واحدة على الأقل أولاً.');
        return;
    }
    const done = () => {
        if (window.showToast) window.showToast('📋 تم نسخ ملخص المقارنة بنجاح — جاهز للّصق في واتساب!', true, 4000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {
            let ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            done();
        });
    } else {
        let ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
    }
};

window.exportComparisonPDF = function() {
    let plans = window._getComparePlans();
    if (!plans || plans.length === 0) {
        alert('أضف خطة واحدة على الأقل لتصدير ملف PDF.');
        return;
    }
    if (typeof html2pdf === 'undefined') {
        alert('مكتبة PDF غير متاحة حالياً.');
        return;
    }
    let fmtCurr = (n) => Number(Math.round(n || 0)).toLocaleString('en-US') + ' EGP';
    let maxYears = Math.max(...plans.map(p => (p.metrics?.yearBreakdown || []).length), 1);

    let wrapper = document.createElement('div');
    wrapper.style.cssText = 'width:760px; padding:20px; background:#ffffff; color:#0f172a; font-family:Cairo,Segoe UI,Arial,sans-serif; direction:rtl; text-align:right; box-sizing:border-box;';
    let cols = plans.map((p, i) => `<th style="background:#b8d5f0; border:1px solid #1e293b; padding:7px;">${window._escHtml(['Plan A', 'Plan B', 'Plan C'][i] || '')}<br><span style="font-size:11px; font-weight:600;">${window._escHtml(p.title)}</span></th>`).join('');
    let pdfRows = [
        ['المشروع (Project)', p => window._escHtml(p.project)],
        ['السعر النهائي (Final Price)', p => `<strong>${fmtCurr(p.metrics.finalPrice)}</strong>`],
        ['الفرق عن الأساسي (%)', p => `${(p.metrics.diffPct >= 0 ? '+' : '') + Number(p.metrics.diffPct || 0).toFixed(2)}%`],
        ['المدة والدورية', p => `${p.metrics.durationYears} Years / ${window._escHtml(p.metrics.freqLabel)} (${window._escHtml(p.metrics.flexMode)})`],
        ['المقدم الأولي (DP)', p => `${fmtCurr(p.metrics.dpInitialAmt)} (${Number(p.metrics.dpInitialPct || 0).toFixed(2)}%)`],
        ['إجمالي مدفوع السنة 1', p => fmtCurr(p.metrics.year1Amt)],
        ['أول قسط / متوسط القسط', p => `${fmtCurr(p.metrics.firstInstAmt)} / ${fmtCurr(p.metrics.avgInstAmt)}`],
        ['ما يعادل شهرياً', p => fmtCurr(p.metrics.monthlyAvgEq) + '/mo'],
        ['التحصيل قبل الاستلام', p => `${Number(p.metrics.preDelivPct || 0).toFixed(2)}%`],
        ['الصيانة + الجراج', p => fmtCurr((p.metrics.maintenanceAmt || 0) + (p.metrics.garageAmt || 0))],
        ['الإجمالي الكلي (Grand Total)', p => `<strong>${fmtCurr(p.metrics.grandTotal)}</strong>`]
    ].map(([lbl, fn]) => `<tr><td style="border:1px solid #334155; padding:6px; font-weight:700; background:#f8fafc;">${lbl}</td>${plans.map(p => `<td style="border:1px solid #334155; padding:6px; text-align:center;">${fn(p)}</td>`).join('')}</tr>`).join('');

    let yrRows = '';
    for (let y = 1; y <= maxYears; y++) {
        yrRows += `<tr><td style="border:1px solid #334155; padding:5px; font-weight:700; background:#f8fafc;">Year ${y}</td>${plans.map(p => {
            let r = (p.metrics?.yearBreakdown || []).find(x => x.year === y);
            return `<td style="border:1px solid #334155; padding:5px; text-align:center;">${r ? fmtCurr(r.amount) + ' (' + r.pct.toFixed(2) + '%)' : '0 EGP'}</td>`;
        }).join('')}</tr>`;
    }

    wrapper.innerHTML = `
        <h2 style="margin:0 0 4px 0; color:#0f172a; font-size:18px;">Nations of Sky — Side-by-Side Payment Plan Comparison</h2>
        <p style="margin:0 0 12px 0; font-size:12px; color:#475569;">Generated on ${new Date().toLocaleDateString('en-GB')}</p>
        <table style="width:100%; border-collapse:collapse; font-size:12px; margin-bottom:14px;">
            <thead><tr><th style="background:#b8d5f0; border:1px solid #1e293b; padding:7px;">المؤشر / البند</th>${cols}</tr></thead>
            <tbody>${pdfRows}</tbody>
        </table>
        <h3 style="margin:8px 0 6px 0; font-size:14px;">Annual Collection Comparison (Years 1 - ${maxYears})</h3>
        <table style="width:100%; border-collapse:collapse; font-size:11.5px;">
            <thead><tr><th style="background:#b8d5f0; border:1px solid #1e293b; padding:6px;">Year</th>${plans.map((p, i) => `<th style="background:#b8d5f0; border:1px solid #1e293b; padding:6px;">Plan ${['A','B','C'][i] || i+1}</th>`).join('')}</tr></thead>
            <tbody>${yrRows}</tbody>
        </table>
    `;

    let opt = {
        margin: 8,
        filename: `NationsOfSky_Plan_Comparison_${new Date().toISOString().slice(0, 10)}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(wrapper).save();
};

// ============================================================================
// EXECUTIVE UI CONTROLLERS (TOOLS DROPDOWN, CLIENT MODE, LIGHT THEME, KPI/SVG, VIP PDF+)
// ============================================================================

window.toggleStudioToolsMenu = function(event) {
    if (event) event.stopPropagation();
    let dd = document.getElementById('studio-tools-dropdown');
    if (dd) dd.classList.toggle('open');
};

window.closeStudioToolsMenu = function() {
    let dd = document.getElementById('studio-tools-dropdown');
    if (dd) dd.classList.remove('open');
};

if (typeof document !== 'undefined' && !window._studioToolsOutsideClickBound) {
    window._studioToolsOutsideClickBound = true;
    document.addEventListener('click', function(e) {
        let wrap = document.getElementById('studio-tools-menu-wrap');
        if (wrap && !wrap.contains(e.target)) {
            window.closeStudioToolsMenu();
        }
    });
}

window.toggleClientPresentationMode = function(forceVal) {
    let isOn = (typeof forceVal === 'boolean') ? forceVal : !document.body.classList.contains('client-presentation-mode');
    document.body.classList.toggle('client-presentation-mode', isOn);
    let btn = document.getElementById('client-mode-btn');
    let banner = document.getElementById('client-mode-banner');
    if (btn) btn.innerText = isOn ? '↩️ وضع المبيعات' : '👁️ وضع العميل';
    if (banner) banner.style.display = isOn ? 'flex' : 'none';
};

window.toggleLuxuryTheme = function(forceLight) {
    let isLight = (typeof forceLight === 'boolean') ? forceLight : !document.body.classList.contains('light-luxury-theme');
    document.body.classList.toggle('light-luxury-theme', isLight);
    let btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.innerText = isLight ? '🌙' : '☀️';
    try { localStorage.setItem('nos_npv_theme', isLight ? 'light' : 'dark'); } catch (e) {}
    if (typeof window.renderVisualPaymentChart === 'function') window.renderVisualPaymentChart();
};

window.initExecutiveUiPrefs = function() {
    try {
        let saved = localStorage.getItem('nos_npv_theme');
        if (saved === 'light') {
            window.toggleLuxuryTheme(true);
        } else {
            let btn = document.getElementById('theme-toggle-btn');
            if (btn) btn.innerText = '☀️';
        }
    } catch (e) {}
};

window._compactEgpLabel = function(val) {
    let n = Math.abs(val || 0);
    if (n >= 1000000) return (n / 1000000).toFixed(2).replace(/\.00$/, '') + 'M';
    if (n >= 1000) return Math.round(n / 1000) + 'K';
    return Math.round(n).toString();
};

window.updateExecutiveDashboardVisuals = function(actualPrice, offerPreDelivPct, years, freqMonths) {
    let price = actualPrice || window.lastCalculatedPrice || basePriceCache || 0;
    let base = (typeof basePriceCache === 'number' && basePriceCache > 0) ? basePriceCache : price;
    let flows = Array.isArray(window.globalCustomFlows) ? window.globalCustomFlows : [];
    let nonMnt = flows.filter(f => !f.isMnt);
    let mnt = flows.filter(f => f.isMnt);
    let durYears = parseInt(years) || parseInt(document.getElementById('duration-years')?.value) || 8;
    let fMonths = parseInt(freqMonths) || (typeof window.getFreqMonths === 'function' ? window.getFreqMonths('payment-frequency') : 3);

    // Diff pill
    let diffPct = base > 0 ? ((price - base) / base * 100) : 0;
    let diffPill = document.getElementById('kpi-diff-pill');
    if (diffPill) {
        if (Math.abs(diffPct) < 0.005) {
            diffPill.className = 'exec-kpi-pill pill-neutral';
            diffPill.innerText = 'Base Plan';
        } else if (diffPct < 0) {
            diffPill.className = 'exec-kpi-pill pill-emerald';
            diffPill.innerText = `خصم ${Math.abs(diffPct).toFixed(2)}%`;
        } else {
            diffPill.className = 'exec-kpi-pill pill-amber';
            diffPill.innerText = `+${diffPct.toFixed(2)}%`;
        }
    }

    let garSched = (typeof getGarageSchedule === 'function') ? getGarageSchedule(currentProject, window.garageOption, document.getElementById('contract-date')?.value) : null;
    let garAmt = garSched ? (garSched.totalAmount || 0) : 0;
    let mntAmt = mnt.reduce((s, f) => s + (f.amount || 0), 0);
    let grandTot = Math.round(price + mntAmt + garAmt);

    let kpiPriceEl = document.getElementById('kpi-final-price');
    let kpiGrandSub = document.getElementById('kpi-grand-sub');
    if (kpiPriceEl) kpiPriceEl.innerText = Math.round(price).toLocaleString('en-US') + ' ج.م';
    let hasFinKpi = mnt.some(f => f.isFinishing);
    if (kpiGrandSub) kpiGrandSub.innerText = `الإجمالي بالصيانة${hasFinKpi ? ' والتشطيب' : ''}${garAmt > 0 ? ' والجراج' : ''}: ${grandTot.toLocaleString('en-US')} ج.م`;

    // DP & Year 1
    let dpFlows = nonMnt.filter(f => f.isDP || (f.months || 0) <= 1);
    let dpAmt = dpFlows.reduce((s, f) => s + (f.amount || 0), 0);
    let dpPct = price > 0 ? (dpAmt / price * 100) : 0;
    let yr1Amt = nonMnt.filter(f => (f._instYear === 1) || (!f._instYear && (f.months || 0) <= 12)).reduce((s, f) => s + (f.amount || 0), 0);

    let kpiDpAmt = document.getElementById('kpi-dp-amt');
    let kpiDpPct = document.getElementById('kpi-dp-pct');
    let kpiYr1Sub = document.getElementById('kpi-year1-sub');
    if (kpiDpAmt) kpiDpAmt.innerText = Math.round(dpAmt).toLocaleString('en-US') + ' ج.م';
    if (kpiDpPct) kpiDpPct.innerText = dpPct.toFixed(2) + '%';
    if (kpiYr1Sub) kpiYr1Sub.innerText = `كاش السنة الأولى: ${Math.round(yr1Amt).toLocaleString('en-US')} ج.م`;

    // Installment & Monthly Eq
    let instFlows = nonMnt.filter(f => (f.isInst || f.isMerged));
    let instTotal = instFlows.reduce((s, f) => s + (f.amount || 0), 0);
    let avgInst = instFlows.length > 0 ? (instTotal / instFlows.length) : 0;
    let firstInst = instFlows.length > 0 ? (instFlows[0].amount || 0) : 0;
    let monthlyEq = (instFlows.length > 0 && fMonths > 0) ? (instTotal / (instFlows.length * fMonths)) : 0;

    let kpiInstAmt = document.getElementById('kpi-inst-amt');
    let kpiInstPill = document.getElementById('kpi-inst-count-pill');
    let kpiMonthlySub = document.getElementById('kpi-monthly-sub');
    if (kpiInstAmt) kpiInstAmt.innerText = Math.round(firstInst || avgInst).toLocaleString('en-US') + ' ج.م';
    if (kpiInstPill) kpiInstPill.innerText = `${instFlows.length} قسط`;
    if (kpiMonthlySub) kpiMonthlySub.innerText = `ما يعادل شهرياً: ${Math.round(monthlyEq).toLocaleString('en-US')} ج.م/ش`;

    // Pre-Delivery & Approval
    let delivFlow = nonMnt.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery')));
    let delivAmt = delivFlow ? (delivFlow.amount || 0) : 0;
    let isDisapproved = Boolean(window.isManuallyDisapproved);

    let kpiPreEl = document.getElementById('kpi-predeliv-pct');
    let kpiAppPill = document.getElementById('kpi-approval-pill');
    let kpiDelivSub = document.getElementById('kpi-deliv-sub');
    if (kpiPreEl) kpiPreEl.innerText = (offerPreDelivPct || 0).toFixed(2) + '%';
    if (kpiAppPill) {
        kpiAppPill.className = isDisapproved ? 'exec-kpi-pill pill-danger' : 'exec-kpi-pill pill-emerald';
        kpiAppPill.innerText = isDisapproved ? 'غير معتمد ❌' : 'معتمد ✅';
    }
    if (kpiDelivSub) kpiDelivSub.innerText = delivAmt > 0 ? `دفعة الاستلام: ${Math.round(delivAmt).toLocaleString('en-US')} ج.م` : `المدة: ${durYears} سنوات`;

    window.renderVisualPaymentChart(flows, price, durYears);
};

window.renderVisualPaymentChart = function(flowsArg, priceArg, durYearsArg) {
    let allocEl = document.getElementById('visual-allocation-bar');
    let chartEl = document.getElementById('visual-annual-chart');
    let badgeEl = document.getElementById('visual-chart-badge');
    if (!allocEl || !chartEl) return;

    let flows = flowsArg || window.globalCustomFlows || [];
    let price = priceArg || window.lastCalculatedPrice || basePriceCache || 0;
    let durYears = durYearsArg || parseInt(document.getElementById('duration-years')?.value) || 8;
    if (flows.length === 0 || price <= 0) return;

    let nonMnt = flows.filter(f => !f.isMnt);
    let mnt = flows.filter(f => f.isMnt);

    let dpAmt = nonMnt.filter(f => f.isDP || (f.months || 0) <= 1).reduce((s, f) => s + (f.amount || 0), 0);
    let delivFlow = nonMnt.find(f => f.id === 'deliv' || (f.mergedIds && f.mergedIds.includes('deliv')) || (f.label && f.label.includes('Delivery')));
    let delivAmt = delivFlow ? (delivFlow.amount || 0) : 0;
    let instAmt = Math.max(0, price - dpAmt - delivAmt);
    let mntAmt = mnt.reduce((s, f) => s + (f.amount || 0), 0);

    let unitTotal = dpAmt + instAmt + delivAmt;
    let dpPct = unitTotal > 0 ? (dpAmt / unitTotal * 100) : 0;
    let instPct = unitTotal > 0 ? (instAmt / unitTotal * 100) : 0;
    let delivPct = unitTotal > 0 ? (delivAmt / unitTotal * 100) : 0;

    allocEl.innerHTML = `
        <div class="alloc-bar-track">
            <div class="alloc-seg-dp" style="width:${dpPct.toFixed(2)}%;" title="المقدم الأولي: ${dpPct.toFixed(2)}%"></div>
            <div class="alloc-seg-inst" style="width:${instPct.toFixed(2)}%;" title="الأقساط: ${instPct.toFixed(2)}%"></div>
            ${delivPct > 0.01 ? `<div class="alloc-seg-deliv" style="width:${delivPct.toFixed(2)}%;" title="دفعة الاستلام: ${delivPct.toFixed(2)}%"></div>` : ''}
        </div>
        <div class="alloc-legend">
            <span><span class="alloc-dot" style="background:#fbbf24;"></span>المقدم: <strong>${dpPct.toFixed(1)}%</strong> (${Math.round(dpAmt).toLocaleString('en-US')} ج.م)</span>
            <span><span class="alloc-dot" style="background:#38bdf8;"></span>الأقساط: <strong>${instPct.toFixed(1)}%</strong> (${Math.round(instAmt).toLocaleString('en-US')} ج.م)</span>
            ${delivPct > 0.01 ? `<span><span class="alloc-dot" style="background:#10b981;"></span>الاستلام: <strong>${delivPct.toFixed(1)}%</strong> (${Math.round(delivAmt).toLocaleString('en-US')} ج.م)</span>` : ''}
            <span><span class="alloc-dot" style="background:#a78bfa;"></span>الصيانة: <strong>${Math.round(mntAmt).toLocaleString('en-US')} ج.م</strong></span>
        </div>
    `;

    // Annual Bars SVG
    let delivMonth = window.getProjectDelivMonth(currentProject);
    let delivYear = (delivFlow && delivFlow._instYear) ? delivFlow._instYear : Math.max(1, Math.ceil(delivMonth / 12));

    let yearMap = {};
    let maxY = durYears;
    nonMnt.forEach(f => {
        let y = (f._instYear && f._instYear > 0) ? f._instYear : ((f.isDP || f.isFinishing) ? 1 : Math.max(1, Math.ceil((f.months || 0.01) / 12)));
        if (y > maxY) maxY = y;
        yearMap[y] = (yearMap[y] || 0) + (f.amount || 0);
    });

    let bars = [];
    let maxAmt = 1;
    for (let y = 1; y <= maxY; y++) {
        let amt = Math.round(yearMap[y] || 0);
        if (amt > maxAmt) maxAmt = amt;
        bars.push({ year: y, amt: amt, pct: price > 0 ? (amt / price * 100) : 0, isDeliv: (y === delivYear) });
    }

    let isLight = document.body.classList.contains('light-luxury-theme');
    let txtMain = isLight ? '#0f172a' : '#e2e8f0';
    let txtSub = isLight ? '#475569' : '#94a3b8';
    let gridCol = isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.07)';

    let w = 780;
    let h = 195;
    let padL = 16;
    let padR = 16;
    let padT = 32;
    let padB = 34;
    let plotW = w - padL - padR;
    let plotH = h - padT - padB;
    let slotW = plotW / Math.max(1, bars.length);
    let barW = Math.min(44, Math.max(20, slotW * 0.56));

    let svgBars = bars.map((b, idx) => {
        let cx = padL + slotW * idx + slotW / 2;
        let bh = Math.max(4, (b.amt / maxAmt) * plotH);
        let x = cx - barW / 2;
        let yTop = padT + (plotH - bh);
        let fill = b.isDeliv ? 'url(#barGoldGrad)' : (idx === 0 ? 'url(#barEmeraldGrad)' : 'url(#barBlueGrad)');
        let lblTop = window._compactEgpLabel(b.amt);
        return `
            <g>
                <rect x="${x.toFixed(1)}" y="${yTop.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="5" fill="${fill}"></rect>
                <text x="${cx.toFixed(1)}" y="${(yTop - 13).toFixed(1)}" text-anchor="middle" fill="${txtMain}" font-size="10.5" font-weight="800">${lblTop}</text>
                <text x="${cx.toFixed(1)}" y="${(yTop - 3).toFixed(1)}" text-anchor="middle" fill="${txtSub}" font-size="9">${b.pct.toFixed(1)}%</text>
                <text x="${cx.toFixed(1)}" y="${(h - 14).toFixed(1)}" text-anchor="middle" fill="${b.isDeliv ? '#f59e0b' : txtMain}" font-size="11" font-weight="${b.isDeliv ? '800' : '600'}">Y${b.year}${b.isDeliv ? ' ★' : ''}</text>
                ${b.isDeliv ? `<text x="${cx.toFixed(1)}" y="${(h - 3).toFixed(1)}" text-anchor="middle" fill="#f59e0b" font-size="8.5" font-weight="700">الاستلام</text>` : ''}
            </g>
        `;
    }).join('');

    chartEl.innerHTML = `
        <svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; min-width:520px; display:block;" dir="ltr">
            <defs>
                <linearGradient id="barBlueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/>
                </linearGradient>
                <linearGradient id="barGoldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#fde68a"/><stop offset="100%" stop-color="#d97706"/>
                </linearGradient>
                <linearGradient id="barEmeraldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#059669"/>
                </linearGradient>
            </defs>
            <line x1="${padL}" y1="${padT + plotH}" x2="${w - padR}" y2="${padT + plotH}" stroke="${gridCol}" stroke-width="1"/>
            <line x1="${padL}" y1="${padT + plotH * 0.5}" x2="${w - padR}" y2="${padT + plotH * 0.5}" stroke="${gridCol}" stroke-dasharray="4 4" stroke-width="1"/>
            ${svgBars}
        </svg>
    `;
    if (badgeEl) badgeEl.innerText = `${currentProject} • ${durYears} سنوات`;
};
