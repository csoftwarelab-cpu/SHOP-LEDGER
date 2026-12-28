/* ============================================================
   inammobilestudio.pk
   Pure browser app: data is saved in localStorage.
   ============================================================ */
(function () {
  'use strict';

  // ============================================================
  // 1. CONSTANTS
  // ============================================================
  const STORE_KEY = 'ims_ledger_v1';

  const ICONS = {
    dashboard: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    smartphone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    wallet: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    edit: '<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    coins: '<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>',
    trendingUp: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    trendingDown: '<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>',
    banknote: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h8M8 17h8M8 9h2"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    shoppingBag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    arrowDownLeft: '<path d="M17 7 7 17M17 17H7V7"/>',
    arrowUpRight: '<path d="M7 7h10v10M7 17 17 7"/>',
    wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4M12 16h4M8 11h.01M8 16h.01"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
    store: '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2c-.6 0-1.17-.24-1.6-.63a.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 16 12c-.6 0-1.17-.24-1.6-.63a.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 12 12c-.6 0-1.17-.24-1.6-.63a.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 8 12c-.6 0-1.17-.24-1.6-.63a.7.7 0 0 0-.8 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
    wa: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8.8 9.4c.3 2.6 2.2 4.5 4.8 4.8l.9-1.3-1.7-1-1 .7c-.9-.4-1.6-1.1-2-2l.7-1-1-1.7Z"/>'
  };

  const TABS = [
    { id: 'dashboard', label: 'Ledger', short: 'Ledger', icon: 'dashboard' },
    { id: 'total', label: 'Total', short: 'Total', icon: 'coins' },
    { id: 'sale', label: 'Mobile Sale', short: 'Sale', icon: 'smartphone' },
    { id: 'trade', label: 'Purchase & Sale', short: 'Buy/Sell', icon: 'arrowUpRight' },
    { id: 'software', label: 'Software', short: 'Software', icon: 'cpu' },
    { id: 'repair', label: 'Repairing', short: 'Repair', icon: 'wrench' },
    { id: 'booking', label: 'Booking', short: 'Booking', icon: 'calendar' },
    { id: 'udhar', label: 'Credit', short: 'Credit', icon: 'wallet' },
    { id: 'expense', label: 'Expenses', short: 'Expenses', icon: 'shoppingBag' },
    { id: 'workers', label: 'Staff / Technician', short: 'Staff', icon: 'users' },
    { id: 'shopkeeper', label: 'Store Keeper', short: 'Keeper', icon: 'store' },
    { id: 'icloud', label: 'iCloud ID', short: 'iCloud', icon: 'cloud' },
    { id: 'backup', label: 'Backup', short: 'Backup', icon: 'database' }
  ];

  const TYPES = {
    sale: {
      label: 'Mobile Sale', short: 'Sale', icon: 'smartphone', prefix: 'INV',
      title: 'Mobile Sale / Bill', eyebrow: 'MOBILE SALE',
      sub: 'Sold a new mobile or phone? Enter the full bill here with the customer, company, model, and payment details.',
      formTitle: 'Create New Bill', editTitle: 'Edit Bill', formIcon: '',
      specificLabel: 'IMEI Number', specificPlaceholder: 'IMEI (optional)', specificRequired: false, specificDatalist: '', docTitle: 'CASH MEMO / BILL'
    },
    software: {
      label: 'Software Accounts', short: 'Software', icon: 'cpu', prefix: 'SW',
      title: 'Mobile Software Accounts', eyebrow: 'SOFTWARE WORK',
      sub: 'FRP lock, MDM bypass, flashing, unlocking, software updates — keep a separate, clear record for every software job.',
      formTitle: 'Create Software Entry', editTitle: 'Edit Software Entry', formIcon: 'acc-violet',
      specificLabel: 'Software Work', specificPlaceholder: '', specificRequired: true, specificDatalist: 'dl-software', docTitle: 'SOFTWARE RECEIPT'
    },
    repair: {
      label: 'Repair Accounts', short: 'Repairing', icon: 'wrench', prefix: 'RP',
      title: 'Mobile Repair Accounts', eyebrow: 'REPAIRING WORK',
      sub: 'Screen, battery, charging port, or motherboard — record every repair charge and parts expense here.',
      formTitle: 'Create Repair Entry', editTitle: 'Edit Repair Entry', formIcon: 'acc-amber',
      specificLabel: 'Fault / Issue', specificPlaceholder: 'E.g., Screen / Battery (type or select)', specificRequired: true, specificDatalist: 'dl-faults', docTitle: 'REPAIRING RECEIPT'
    }
  };

  const TX_COLL = { sale: 'sales', software: 'software', repair: 'repairs' };
  const COMPANIES = ['Samsung', 'Apple / iPhone', 'Infinix', 'Tecno', 'Vivo', 'Oppo', 'Xiaomi / Redmi', 'Realme', 'Nokia', 'Itel', 'QMobile', 'Motorola', 'OnePlus', 'Google Pixel', 'Honor', 'Huawei', 'Sony', 'Other'];
  const SOFTWARE_WORKS = ['FRP Lock Remove', 'MDM Bypass', 'Pattern / Password Unlock', 'Flashing / Software', 'Software Update', 'IMEI Repair', 'Network / Signal Unlock', 'Virus / Hang Clean', 'Dead Boot Repair', 'Other'];
  const FAULTS = ['Screen / Display', 'Battery', 'Charging Port', 'Motherboard', 'Camera', 'Speaker / Mic', 'Water Damage', 'Software Problem', 'Body / Panel', 'On-Off Button', 'Other'];
  const EXPENSE_CATS = ['Stock / Inventory', 'Rent', 'Electricity / Utility', 'Shop Expenses', 'Staff Salary', 'Transport', 'Tea / Refreshments', 'Mobile Recharge', 'Other'];
  const PAY_KINDS = ['Salary', 'Advance', 'Bonus', 'Other'];
  const BOOKING_STATUSES = [
    { v: 'coming', l: 'Coming Soon' },
    { v: 'ready', l: 'Ready — Contact Customer' },
    { v: 'contacted', l: 'Contacted' },
    { v: 'done', l: 'Completed' },
    { v: 'cancelled', l: 'Cancel' }
  ];
  const BOOKING_SERVICES = ['iPhone Bypass', 'MDM Bypass', 'FRP Lock Remove', 'iCloud / Apple ID', 'Flashing / Software', 'Motherboard Repair', 'Screen / Display', 'Battery', 'PTA / Network Unlock', 'Parts Order', 'Other'];
  const PERIODS = [
    { v: 'all', l: 'All Time' }, { v: 'today', l: 'Today' }, { v: 'week', l: '7 Days' }, { v: 'month', l: 'This Month' }
  ];
  const STATUS_LABELS = { paid: 'Paid', partial: 'Partial', pending: 'Credit (Pending)' };
  const avatarClasses = ['', 'av-2', 'av-3', 'av-4', 'av-5'];
  const WA_DEFAULTS = {
    waReminder: 'Hello {name}! A friendly reminder from {shop}: your outstanding balance is {amount}. Please pay at your earliest convenience. Thank you! - {owner}',
    waPaid: 'Thank you {name}! We have received {paid} at {shop}. {status} - {owner}',
    waKeeper: 'Hello {name}! Account summary from {shop}: {status} - {owner}',
    waAutoPaid: true
  };
  const SHOP_ENTRY_KINDS = [
    { dir: 'charge', kind: 'Credit / Bill', l: 'Pending + Credit / Bill' },
    { dir: 'charge', kind: 'Stock / Inventory', l: 'Pending + Stock / Inventory' },
    { dir: 'charge', kind: 'Cash', l: 'Pending + Cash' },
    { dir: 'charge', kind: 'Other', l: 'Pending + Other' },
    { dir: 'pay', kind: 'Payment', l: 'Received − Payment' },
    { dir: 'pay', kind: 'Advance', l: 'Received − Advance' },
    { dir: 'pay', kind: 'Bonus', l: 'Received − Bonus' },
    { dir: 'pay', kind: 'Other', l: 'Received - Other' }
  ];
  const TRADE_STATUSES = [
    { v: 'pending', l: 'Pending' },
    { v: 'received', l: 'Received' }
  ];
  const TRADE_STATUS_LABELS = { pending: 'Pending', received: 'Received' };
  const SHOP_CONTACT = {
    phone: '0305-9906729',
    email: 'inammobilestudio@gmail.com',
    facebook: 'https://www.facebook.com/profile.php?id=61596505630258',
    instagram: 'https://www.instagram.com/inammobilestudio'
  };
  const TRADE_META = {
    purchase: {
      coll: 'devicePurchases', counter: 'purchase', prefix: 'PUR', label: 'Mobile Purchase', short: 'Purchase',
      docTitle: 'PURCHASE VOUCHER', party: 'Seller', icon: 'arrowDownLeft', cls: 't-purchase',
      listId: 'tradePurchaseListArea', filterKey: 'tradePurchase', formTitle: 'Mobile Purchase Entry', editTitle: 'Edit Purchase Record',
      emptyTitle: 'No mobile purchases yet', emptySub: 'Enter the seller ID card, phone, address, and device IMEI using the form above.'
    },
    sale: {
      coll: 'deviceSales', counter: 'tradeSale', prefix: 'MS', label: 'Mobile Sale / Bill', short: 'Sale',
      docTitle: 'MOBILE SALE INVOICE', party: 'Buyer', icon: 'arrowUpRight', cls: 't-tradesale',
      listId: 'tradeSaleListArea', filterKey: 'tradeSale', formTitle: 'Mobile Sale / Bill', editTitle: 'Edit Sale Record',
      emptyTitle: 'No mobile sales yet', emptySub: 'Enter the buyer, IMEI, and sale price using the form above - the bill will be saved separately and a WhatsApp message will be prepared.'
    }
  };

  // ============================================================
  // 2. SMALL HELPERS
  // ============================================================
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name, cls) {
    return '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.info) + '</svg>';
  }
  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }
  function toNum(v) {
    var n = parseFloat(v);
    return isFinite(n) ? n : 0;
  }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function addDaysISO(iso, days) {
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2] + days);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function fmtDate(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
    var p = iso.split('-').map(Number);
    return pad2(p[2]) + ' ' + MONTHS[p[1] - 1] + ' ' + p[0];
  }
  function fmtDateLong(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
    var p = iso.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2]);
    return DAYS[d.getDay()] + ', ' + pad2(p[2]) + ' ' + MONTHS[p[1] - 1] + ' ' + p[0];
  }
  function fmtTime(iso) {
    var d = iso ? new Date(iso) : new Date();
    if (isNaN(d.getTime())) return '';
    var h = d.getHours();
    var ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    if (!h) h = 12;
    return pad2(h) + ':' + pad2(d.getMinutes()) + ' ' + ap;
  }
  function money(n) {
    var v = round2(n);
    var sign = v < 0 ? '-' : '';
    var abs = Math.abs(v);
    var s = abs.toLocaleString('en-IN', { maximumFractionDigits: 2 });
    return sign + 'Rs ' + s;
  }
  function compactNum(n) {
    n = Math.abs(Number(n) || 0);
    if (n >= 10000000) return (n / 10000000).toFixed(1).replace(/\.0$/, '') + 'Cr';
    if (n >= 100000) return (n / 100000).toFixed(1).replace(/\.0$/, '') + 'L';
    if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'k';
    return String(Math.round(n));
  }
  function initials(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    return ((parts[0][0] || '') + (parts[1] ? parts[1][0] : '')).toUpperCase();
  }
  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }
  function normPhone(p) { return String(p || '').replace(/\D/g, ''); }
  function normName(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }
  function inPeriod(dateISO, period) {
    if (!period || period === 'all') return true;
    var today = todayISO();
    if (period === 'today') return dateISO === today;
    if (period === 'week') return dateISO >= addDaysISO(today, -6) && dateISO <= today;
    if (period === 'month') return dateISO.slice(0, 7) === today.slice(0, 7);
    return true;
  }

  // ============================================================
  // 3. STORE (localStorage)
  // ============================================================
  function defaultDB() {
    return {
      version: 1,
      settings: {
        shopName: 'inammobilestudio.pk', ownerName: 'Inam ur Rehman', phone: '', address: '',
        waReminder: WA_DEFAULTS.waReminder, waPaid: WA_DEFAULTS.waPaid, waKeeper: WA_DEFAULTS.waKeeper, waAutoPaid: true
      },
      counters: { sale: 1000, software: 1000, repair: 1000, booking: 1000, purchase: 1000, tradeSale: 1000 },
      sales: [], software: [], repairs: [], expenses: [], workers: [], workerPays: [], icloud: [],
      shopkeepers: [], shopkeeperPays: [], bookings: [], devicePurchases: [], deviceSales: [], waLog: []
    };
  }
  function normalizeDB(p) {
    var base = defaultDB();
    if (!p || typeof p !== 'object') return base;
    var out = base;
    if (p.settings && typeof p.settings === 'object') {
      var sn = String(p.settings.shopName || base.settings.shopName).trim();
      if (!sn || /^(inam\s*mobile\s*studio|shop\s*ledger|inammobilestudio\.pk)$/i.test(sn)) sn = 'inammobilestudio.pk';
      out.settings.shopName = sn;
      var on = String(p.settings.ownerName || '').trim();
      if (!on || /^store owner$/i.test(on)) on = base.settings.ownerName;
      out.settings.ownerName = on;
      out.settings.phone = String(p.settings.phone || '');
      out.settings.address = String(p.settings.address || '');
      out.settings.waReminder = String(p.settings.waReminder || base.settings.waReminder);
      out.settings.waPaid = String(p.settings.waPaid || base.settings.waPaid);
      out.settings.waKeeper = String(p.settings.waKeeper || base.settings.waKeeper);
      out.settings.waAutoPaid = p.settings.waAutoPaid == null ? true : !!p.settings.waAutoPaid;
    }
    if (p.counters && typeof p.counters === 'object') {
      ['sale', 'software', 'repair', 'booking', 'purchase', 'tradeSale'].forEach(function (k) {
        out.counters[k] = Math.max(1000, parseInt(p.counters[k], 10) || 1000);
      });
    }
    ['sales', 'software', 'repairs', 'expenses', 'workers', 'workerPays', 'icloud', 'shopkeepers', 'shopkeeperPays', 'bookings', 'devicePurchases', 'deviceSales', 'waLog'].forEach(function (k) {
      if (Array.isArray(p[k])) out[k] = p[k].filter(function (x) { return x && typeof x === 'object'; });
    });
    // Ensure tx types are correct and numeric fields are numbers
    ['sales', 'software', 'repairs'].forEach(function (k) {
      out[k].forEach(function (t) {
        t.type = k === 'sales' ? 'sale' : k === 'software' ? 'software' : 'repair';
        t.amount = round2(toNum(t.amount));
        t.paid = round2(toNum(t.paid));
        if (t.partsCost != null) t.partsCost = round2(toNum(t.partsCost));
        if (!Array.isArray(t.payments)) t.payments = [];
      });
    });
    out.expenses.forEach(function (e) { e.amount = round2(toNum(e.amount)); });
    out.workerPays.forEach(function (w) { w.amount = round2(toNum(w.amount)); });
    // Staff / Technician ki har payment (salary / advance / bonus) Expenses me bhi likhi jaye
    var linkedPays = {};
    out.expenses.forEach(function (e) { if (e.workerPayId) linkedPays[e.workerPayId] = true; });
    out.workerPays.forEach(function (p) {
      if (!p.id) p.id = uid();
      if (linkedPays[p.id]) return;
      linkedPays[p.id] = true;
      out.expenses.push({
        id: 'wpx_' + p.id,
        workerPayId: p.id,
        workerId: p.workerId || '',
        title: String(p.workerName || 'Staff / Technician') + ' — ' + String(p.kind || 'Salary'),
        category: 'Staff Salary',
        amount: round2(toNum(p.amount)),
        date: p.date || todayISO(),
        notes: String(p.notes || ''),
        createdAt: p.createdAt || (String(p.date || '') + 'T00:00:00.000Z')
      });
    });
    out.workers.forEach(function (w) { w.salary = round2(toNum(w.salary)); });
    out.icloud.forEach(function (r) {
      if (!r.id) r.id = uid();
      r.username = String(r.username || '');
      r.phone = String(r.phone || '');
      r.birthday = String(r.birthday || '');
      r.password = String(r.password || '');
      r.label = String(r.label || '');
      r.notes = String(r.notes || '');
    });
    out.shopkeepers.forEach(function (k) {
      if (!k.id) k.id = uid();
      k.name = String(k.name || 'Store Keeper');
      k.phone = String(k.phone || '');
      k.notes = String(k.notes || '');
      k.salary = round2(Math.max(0, toNum(k.salary)));
      k.openingBalance = round2(toNum(k.openingBalance));
    });
    out.shopkeeperPays.forEach(function (e) {
      if (!e.id) e.id = uid();
      e.amount = round2(Math.max(0, toNum(e.amount)));
      e.direction = e.direction === 'pay' ? 'pay' : 'charge';
      e.kind = String(e.kind || 'Other');
      e.keeperName = String(e.keeperName || '');
      e.notes = String(e.notes || '');
    });
    var maxBookingNo = 1000;
    out.bookings.forEach(function (b) {
      if (!b.id) b.id = uid();
      b.no = String(b.no || '');
      b.name = String(b.name || 'Customer');
      b.phone = String(b.phone || '');
      b.model = String(b.model || '');
      b.service = String(b.service || 'Other');
      b.status = BOOKING_STATUSES.some(function (s) { return s.v === b.status; }) ? b.status : 'coming';
      b.date = String(b.date || todayISO());
      b.readyDate = String(b.readyDate || '');
      b.notes = String(b.notes || '');
      b.createdAt = String(b.createdAt || new Date().toISOString());
      b.updatedAt = String(b.updatedAt || b.createdAt);
      var mb = b.no.match(/(\d+)\s*$/);
      if (mb) maxBookingNo = Math.max(maxBookingNo, parseInt(mb[1], 10) || 0);
    });
    out.counters.booking = Math.max(out.counters.booking, maxBookingNo);
    out.bookings.forEach(function (b) {
      if (!b.no) {
        out.counters.booking += 1;
        b.no = 'BK-' + out.counters.booking;
      }
    });
    function normalizeTradeList(key, prefix, counterKey) {
      var list = out[key];
      var maxNo = 1000;
      list.forEach(function (r) {
        if (!r.id) r.id = uid();
        r.no = String(r.no || '');
        r.name = String(r.name || (prefix === 'PUR' ? 'Seller' : 'Buyer'));
        r.phone = String(r.phone || '');
        r.cnic = String(r.cnic || '');
        r.address = String(r.address || '');
        r.company = String(r.company || '');
        r.model = String(r.model || '');
        r.imei = String(r.imei || '');
        r.amount = round2(Math.max(0, toNum(r.amount)));
        r.status = r.status === 'received' ? 'received' : 'pending';
        r.date = String(r.date || todayISO());
        r.notes = String(r.notes || '');
        r.createdAt = String(r.createdAt || new Date().toISOString());
        r.updatedAt = String(r.updatedAt || r.createdAt);
        var m = r.no.match(/(\d+)\s*$/);
        if (m) maxNo = Math.max(maxNo, parseInt(m[1], 10) || 0);
      });
      out.counters[counterKey] = Math.max(out.counters[counterKey], maxNo);
      list.forEach(function (r) {
        if (!r.no) {
          out.counters[counterKey] += 1;
          r.no = prefix + '-' + out.counters[counterKey];
        }
      });
    }
    normalizeTradeList('devicePurchases', 'PUR', 'purchase');
    normalizeTradeList('deviceSales', 'MS', 'tradeSale');
    out.waLog = out.waLog.filter(function (x) { return x && typeof x.at === 'string'; }).slice(-300);
    return out;
  }

  var db = (function loadDB() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultDB();
      return normalizeDB(JSON.parse(raw));
    } catch (e) {
      console.warn('Ledger load failed:', e);
      return defaultDB();
    }
  })();

  function saveDB() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(db));
      if (ONLINE.enabled && cloud.user && cloud.loaded) {
        cacheOwnerSet(cloud.user.id);
        queueCloudSave();
      }
      return true;
    } catch (e) {
      toast('Could not save data — browser storage is full or blocked', 'error');
      return false;
    }
  }

  // ============================================================
  // 3b. ONLINE MODE — Supabase Auth + Cloud Sync
  // ------------------------------------------------------------
  // js/online-config.js me Supabase URL + anon key bhare hon to app
  // shows a login gate, and each user's ledger is stored in the cloud (public.ledgers)
  // where it is stored securely. If the config is empty, the app works as before
  // sirf local (browser) runs in offline mode.
  // ============================================================
  const CACHE_OWNER_KEY = 'ims_ledger_owner_v1';
  const PENDING_KEY = 'ims_ledger_pending_v1';
  const MAX_PUSH_WAIT = 700;

  const ONLINE = (function () {
    var c = (typeof window !== 'undefined' && window.INAM_ONLINE) || {};
    var url = String(c.supabaseUrl || '').trim().replace(/\/+$/, '');
    var key = String(c.supabaseAnonKey || '').trim();
    var placeholder = /YOUR[_-]|xxxx|PASTE|CHANGE[_-]?ME/i;
    var ok = /^https?:\/\/[^\s/]+/i.test(url) && key.length > 20 && !/\s/.test(key) &&
      !placeholder.test(url) && !placeholder.test(key);
    var ownerEmail = String(c.ownerEmail || 'csoftwarelab@gmail.com').trim().toLowerCase();
    return { enabled: ok, url: url, key: key, ownerEmail: ownerEmail };
  })();
  function isOwnerEmail(email) {
    return !!email && String(email).trim().toLowerCase() === ONLINE.ownerEmail;
  }
  function isOwnerUser(user) {
    return !!(ONLINE.enabled && user && isOwnerEmail(user.email));
  }

  var cloud = {
    client: null, user: null, loaded: false, loading: false,
    status: 'off', dirty: false, pushing: false, again: false,
    timer: null, retryTimer: null, lastSyncAt: null,
    errorNotified: false, seq: 0, saveSeq: 0, deleting: false
  };
  var auth = { view: 'login', recovery: false, email: '', opts: {}, signingUp: false, userId: '', phase: 'idle', access: null };
  var accessState = { rows: [], loaded: false, loading: false, error: '', promise: null };
  function resetAccessState() {
    accessState.rows = [];
    accessState.loaded = false;
    accessState.loading = false;
    accessState.error = '';
    accessState.promise = null;
  }
  const APP_VERSION = '1.6.0';

  function stableStr(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(stableStr).join(',') + ']';
    var keys = Object.keys(v).sort();
    return '{' + keys.map(function (k) { return JSON.stringify(k) + ':' + stableStr(v[k]); }).join(',') + '}';
  }
  function hasLedgerShape(d) {
    if (!d || typeof d !== 'object') return false;
    return !!(d.settings || d.counters || Array.isArray(d.sales) || Array.isArray(d.software) || Array.isArray(d.repairs) ||
      Array.isArray(d.expenses) || Array.isArray(d.workers) || Array.isArray(d.bookings) || Array.isArray(d.icloud) ||
      Array.isArray(d.devicePurchases) || Array.isArray(d.deviceSales));
  }
  function dbHasContent(d) {
    if (!d) return false;
    return ['sales', 'software', 'repairs', 'expenses', 'workers', 'workerPays', 'icloud', 'shopkeepers', 'shopkeeperPays', 'bookings', 'devicePurchases', 'deviceSales']
      .some(function (k) { return Array.isArray(d[k]) && d[k].length > 0; });
  }
  function readLocalDB() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      return raw ? normalizeDB(JSON.parse(raw)) : null;
    } catch (e) { return null; }
  }
  function localGet(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function localSet(k, v) { try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} }
  function cacheOwnerSet(id) { localSet(CACHE_OWNER_KEY, id || ''); }
  function pendingSet(id) { localSet(PENDING_KEY, id || ''); }
  function writeLocalCache(d, ownerId) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(d)); } catch (e) {}
    if (ownerId) cacheOwnerSet(ownerId);
  }
  function siteUrl() { return location.origin + location.pathname; }
  function cleanRecoveryHash() {
    try {
      if (/access_token|type=recovery/.test(String(location.hash || ''))) history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {}
  }

  // ---------- Auth / cloud error messages (Roman Urdu) ----------
  function onlineErrMsg(err) {
    var raw = (err && (err.message || err.error_description || err.msg || err.error)) || err || '';
    var m = String(raw).toLowerCase();
    var code = String((err && (err.code || err.error_code)) || '').toLowerCase();
    if (code === 'invalid_credentials' || /invalid login credentials/.test(m)) return 'Email or password is incorrect.';
    if (code === 'email_not_confirmed' || /email not confirmed/.test(m)) return 'Confirm your email first — click the confirmation link in your inbox.';
    if (code === 'user_already_exists' || /already registered|already been registered/.test(m)) return 'This email is already registered — please log in directly.';
    if (/password should be at least|password.*at least 6|weak_password/.test(m + ' ' + code)) return 'Password must be at least 6 characters.';
    if (/rate limit|too many|over_email_send_rate_limit|over_request_rate_limit/.test(m + ' ' + code)) return 'Too many attempts — please try again later.';
    if (/unable to validate email|invalid email|email_address_invalid/.test(m + ' ' + code)) return 'Enter a valid email (such as you@example.com).';
    if (/auth session missing|session.*not found|session_not_found/.test(m + ' ' + code)) return 'Session expired — please log in again.';
    if (/redirect.*not allowed|invalid redirect/.test(m)) return 'Redirect URL is not allowed in Supabase — add your website URL under Authentication → URL Configuration.';
    if (/failed to fetch|networkerror|network request failed|load failed|fetch failed|err_name_not_resolved|timeout/.test(m)) return 'Check your internet connection — unable to connect to the server.';
    if (/invalid api key|no api key|jwt|apikey/.test(m + ' ' + code)) return 'Check the online configuration — copy the Supabase Project URL and anon public key again.';
    if (/does not exist|schema cache|relation/.test(m)) return 'Database setup is incomplete - run the updated schema.sql in the Supabase SQL Editor.';
    if (/row-level security|permission denied|42501/.test(m + ' ' + code)) return 'Database permission issue - run schema.sql again in the Supabase SQL Editor.';
    if (/email logins are disabled/.test(m)) return 'Email sign-in is disabled in Supabase — Authentication → Sign In / Enable Email under Providers.';
    if (/signups not allowed|signup is disabled/.test(m + ' ' + code)) return 'New accounts are currently closed - ask the owner to create your account.';
    var text = raw && typeof raw === 'string' ? raw : (err && err.message ? err.message : 'Attempt failed');
    return 'Error: ' + text;
  }

  // ---------- Sync status UI (header chip + account card) ----------
  function syncInfo() {
    if (cloud.status === 'saving') return { cls: 'saving', label: 'Saving…', pill: 'Saving to the cloud…', icon: 'refresh', spin: true };
    if (cloud.status === 'error') return { cls: 'error', label: 'Retry Sync', pill: 'Could not save — please try again', icon: 'alert', spin: false };
    return { cls: 'synced', label: 'Synced', pill: 'Cloud Synced', icon: 'cloud', spin: false };
  }
  function syncTimeLabel() {
    if (!cloud.lastSyncAt) return '—';
    try {
      var d = new Date(cloud.lastSyncAt);
      if (isNaN(d.getTime())) return '—';
      var iso = d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
      return fmtDate(iso) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    } catch (e) { return '—'; }
  }
  function updateSyncUi() {
    if (!ONLINE.enabled) return;
    var info = syncInfo();
    var chip = $('#syncChip');
    if (chip) {
      var show = !!(cloud.user && cloud.loaded);
      chip.classList.toggle('hidden', !show);
      chip.classList.remove('synced', 'saving', 'error');
      chip.classList.add(info.cls);
      var tip = info.cls === 'saving' ? 'Saving to the cloud…' :
        info.cls === 'error' ? 'Cloud save failed - click to retry' :
        'Everything is safely stored in the cloud — click to sync / refresh';
      chip.setAttribute('title', tip);
      chip.setAttribute('aria-label', tip);
      var chipHtml = icon(info.icon, info.spin ? 'spin' : '') + '<span class="sync-label">' + esc(info.label) + '</span>';
      if (chip.innerHTML !== chipHtml) chip.innerHTML = chipHtml;
    }
    $$('[data-sync-pill]').forEach(function (el) {
      el.className = 'sync-pill ' + info.cls;
      el.innerHTML = icon(info.icon, info.spin ? 'spin' : '') + '<span>' + esc(info.pill) + '</span>';
    });
    $$('[data-sync-status]').forEach(function (el) { el.textContent = info.pill; });
    $$('[data-sync-time]').forEach(function (el) { el.textContent = syncTimeLabel(); });
    var fn = $('#footNote');
    if (fn) fn.textContent = (ONLINE.enabled && cloud.user && cloud.loaded)
      ? 'Online — data is safely stored in the cloud'
      : 'Data is saved securely in your browser';
  }
  function setCloudStatus(st) {
    cloud.status = st;
    updateSyncUi();
  }

  // ---------- Cloud save (debounced upsert) ----------
  function queueCloudSave() {
    if (!ONLINE.enabled || !cloud.user || !cloud.loaded || cloud.deleting) return;
    cloud.dirty = true;
    cloud.saveSeq++;
    // Safety marker: if the tab is closed or the internet drops, these local changes will be sent to the cloud on the next sign-in
    pendingSet(cloud.user.id);
    setCloudStatus('saving');
    clearTimeout(cloud.timer);
    cloud.timer = setTimeout(function () { cloud.timer = null; pushCloud(); }, MAX_PUSH_WAIT);
  }
  function pushCloud() {
    if (!ONLINE.enabled || !cloud.user || !cloud.loaded || cloud.deleting) return;
    if (!cloud.client) { setCloudStatus('error'); return; }
    if (cloud.pushing) { cloud.again = true; return; }
    clearTimeout(cloud.timer); cloud.timer = null;
    cloud.pushing = true;
    cloud.dirty = true;
    var userId = cloud.user.id;
    var seq = cloud.saveSeq;
    var snapshot;
    try { snapshot = JSON.parse(JSON.stringify(db)); } catch (e) { snapshot = db; }
    setCloudStatus('saving');
    var req;
    try {
      req = cloud.client.from('ledgers').upsert({ id: userId, data: snapshot }, { onConflict: 'id' });
    } catch (err) { req = Promise.reject(err); }
    Promise.resolve(req).then(function (res) {
      if (res && res.error) throw res.error;
      cloud.pushing = false;
      cloud.errorNotified = false;
      clearTimeout(cloud.retryTimer);
      cloud.lastSyncAt = new Date().toISOString();
      if (cloud.user && cloud.user.id === userId && cloud.loaded) {
        if (cloud.saveSeq === seq && !cloud.again) {
          cloud.again = false;
          cloud.dirty = false;
          pendingSet('');
          setCloudStatus('ready');
        } else {
          cloud.again = false;
          cloud.dirty = true;
          pendingSet(userId);
          setCloudStatus('saving');
          cloud.timer = setTimeout(function () { cloud.timer = null; pushCloud(); }, 120);
        }
      }
    }).catch(function () {
      cloud.pushing = false;
      cloud.again = false;
      if (cloud.user && cloud.user.id === userId && cloud.loaded) {
        cloud.dirty = true;
        pendingSet(userId);
        setCloudStatus('error');
        if (!cloud.errorNotified) {
          cloud.errorNotified = true;
          toast('Could not save to the cloud — check your internet connection. Data is safe on this device and will sync once you are back online.', 'error');
        }
        clearTimeout(cloud.retryTimer);
        cloud.retryTimer = setTimeout(function () {
          if (cloud.user && cloud.loaded && cloud.dirty) pushCloud();
        }, 15000);
      }
    });
  }
  function syncNow() {
    if (!ONLINE.enabled || !cloud.user || !cloud.loaded) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      toast('No internet connection — data will sync automatically once you are back online', 'error');
      if (cloud.dirty) setCloudStatus('error');
      return;
    }
    if (cloud.pushing || cloud.dirty || cloud.status === 'error') {
      clearTimeout(cloud.retryTimer);
      pushCloud();
      toast('Saving to the cloud…', 'info');
      return;
    }
    // No unsaved changes — check for the latest data from the cloud (for changes made on another device)
    clearTimeout(cloud.timer); cloud.timer = null;
    var userId = cloud.user.id;
    var mySeq = cloud.saveSeq;
    setCloudStatus('saving');
    var req;
    try { req = cloud.client.from('ledgers').select('data, updated_at').eq('id', userId).maybeSingle(); }
    catch (err) { req = Promise.reject(err); }
    Promise.resolve(req).then(function (res) {
      if (res && res.error) throw res.error;
      if (!cloud.user || cloud.user.id !== userId || cloud.saveSeq !== mySeq || cloud.pushing) return;
      var row = res.data;
      if (row && hasLedgerShape(row.data)) {
        var remote = normalizeDB(row.data);
        var changed = stableStr(remote) !== stableStr(db);
        cloud.lastSyncAt = row.updated_at || new Date().toISOString();
        cloud.dirty = false;
        pendingSet('');
        setCloudStatus('ready');
        if (changed) {
          db = remote;
          icloudVisible = {};
          writeLocalCache(db, userId);
          applySettings();
          render();
          toast('Updated with new data from the cloud');
        } else {
          toast('Data is already synced');
        }
      } else {
        // Cloud row empty — upload local data
        cloud.lastSyncAt = new Date().toISOString();
        cloud.dirty = true;
        pushCloud();
        toast('Uploading local data to the cloud…', 'info');
      }
    }).catch(function () {
      if (!cloud.user || cloud.user.id !== userId || cloud.saveSeq !== mySeq) return;
      if (!cloud.dirty) setCloudStatus('ready');
      toast('Could not connect to the cloud — check your internet connection', 'error');
    });
  }

  // ---------- Auth gate UI ----------
  function authField(id, label, type, name, ac, placeholder, extra, optional) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label>' +
      '<input id="' + id + '" class="input" type="' + type + '" name="' + name + '" autocomplete="' + ac + '" placeholder="' + esc(placeholder) + '"' + (extra || '') + (optional ? '' : ' required') + '></div>';
  }
  function authShellHtml(inner) {
    return '<div class="auth-card card">' +
      '<div class="auth-brand"><img src="assets/logo.svg" alt="" class="auth-logo" width="54" height="54">' +
      '<div class="auth-brand-text"><div class="auth-shop">inammobilestudio.pk</div></div></div>' +
      inner + '</div>' +
      '<div class="auth-foot">' + icon('shield') + ' Your ledger is securely saved in the cloud · inammobilestudio.pk' +
      '<span class="auth-foot-links"><a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a><a href="terms.html" target="_blank" rel="noopener">Terms of Use</a><a href="support.html" target="_blank" rel="noopener">Support</a></span></div>';
  }
  function authMsgHtml() {
    return '<div class="auth-msg" data-auth-msg role="alert" hidden></div>';
  }
  function authGateHtml(view, opts) {
    opts = opts || {};
    if (view === 'loading') {
      return authShellHtml('<div class="auth-state"><div class="auth-badge">' + icon('refresh', 'spin') + '</div>' +
        '<h2 class="auth-title">Verifying Account…</h2>' +
        '<p class="auth-sub">Your access is being verified and data is loading from the cloud. Please keep your internet connection active.</p></div>');
    }
    if (view === 'login') {
      return authShellHtml('<h2 class="auth-title">Log In</h2>' +
        '<p class="auth-sub">Log in with your approved email and password. Each user (owner / staff) has their own separate ledger.</p>' +
        '<form class="auth-form" data-auth-form="login" novalidate>' +
          authField('auth-email', 'Email', 'email', 'email', 'username', 'you@example.com', ' inputmode="email" autocapitalize="none" spellcheck="false"') +
          authField('auth-pass', 'Password', 'password', 'password', 'current-password', 'Enter password') +
          authMsgHtml() +
          '<button type="submit" class="btn btn-primary btn-block auth-submit">' + icon('lock') + ' Log In</button>' +
        '</form>' +
        '<div class="auth-links">' +
          '<button type="button" class="auth-link" data-action="auth-view" data-view="forgot">Forgot Password?</button>' +
          '<button type="button" class="auth-link" data-action="auth-view" data-view="signup">New Account? Send request →</button>' +
        '</div>' +
        '<div class="auth-note">' + icon('shield') + '<span>Send a new account request — once the owner approves it, you will be able to log in.</span></div>');
    }
    if (view === 'signup') {
      return authShellHtml('<h2 class="auth-title">Request a New Account</h2>' +
        '<p class="auth-sub">Enter your details — the account will be created, but you can only log in once the owner approves it.</p>' +
        '<form class="auth-form" data-auth-form="signup" novalidate>' +
          authField('auth-su-name', 'Full Name', 'text', 'name', 'name', 'E.g., Ali Raza', ' maxlength="80" autocapitalize="words"') +
          authField('auth-su-phone', 'Phone Number (optional)', 'tel', 'phone', 'tel', '03xx-xxxxxxx', ' inputmode="tel" maxlength="30"', true) +
          authField('auth-su-email', 'Email', 'email', 'email', 'email', 'you@example.com', ' inputmode="email" autocapitalize="none" spellcheck="false"') +
          authField('auth-su-pass', 'Password', 'password', 'password', 'new-password', 'At least 6 characters', ' minlength="6"') +
          authMsgHtml() +
          '<button type="submit" class="btn btn-primary btn-block auth-submit">' + icon('users') + ' Send Request</button>' +
        '</form>' +
        '<div class="auth-links"><button type="button" class="auth-link" data-action="auth-view" data-view="login">← Back to Login</button></div>' +
        '<div class="auth-note">' + icon('info') + '<span>After submitting the request, you will see the status screen. As soon as the owner approves it, you can log in with this same email and password.</span></div>');
    }
    if (view === 'pending') {
      return authShellHtml('<div class="auth-state"><div class="auth-badge warn">' + icon('clock') + '</div>' +
        '<h2 class="auth-title">Awaiting Owner Approval</h2>' +
        '<p class="auth-sub">Your request <b>' + esc(opts.email || '') + '</b> has been sent to the owner for approval. The app will only open once the owner approves it.</p>' +
        '<div class="auth-actions">' +
          '<button type="button" class="btn btn-primary btn-block" data-action="access-recheck">' + icon('refresh') + ' Check Status Again</button>' +
          '<button type="button" class="btn btn-ghost btn-block" data-action="logout">' + icon('lock') + ' Log Out</button>' +
        '</div></div>' +
        '<div class="auth-note">' + icon('shield') + '<span>After the owner approves, click "Check Status Again". Until then, your cloud ledger will remain locked.</span></div>');
    }
    if (view === 'noaccess' || view === 'rejected') {
      var rejected = view === 'rejected';
      return authShellHtml('<div class="auth-state"><div class="auth-badge ' + (rejected ? 'err' : 'warn') + '">' + icon(rejected ? 'lock' : 'shield') + '</div>' +
        '<h2 class="auth-title">' + (rejected ? 'Access Is Disabled' : 'Access Not Allowed') + '</h2>' +
        '<p class="auth-sub">' + (rejected
          ? 'Access for <b>' + esc(opts.email || '') + '</b> has been disabled. If this was a mistake, resend the request or contact the owner.'
          : 'Your email <b>' + esc(opts.email || '') + '</b> is not on the approved list yet. Please ask the owner to grant access.') + '</p>' +
        (opts.message ? '<div class="auth-msg err" role="alert">' + icon('alert') + '<span>' + esc(opts.message) + '</span></div>' : '') +
        '<div class="auth-actions" style="margin-top:14px">' +
          '<button type="button" class="btn btn-primary btn-block" data-action="access-request-self">' + icon(rejected ? 'refresh' : 'users') + (rejected ? ' Resend Request' : ' Send Request to Owner') + '</button>' +
          '<button type="button" class="btn btn-ghost btn-block" data-action="logout">' + icon('lock') + ' Log Out</button>' +
        '</div></div>' +
        '<div class="auth-note">' + icon('info') + '<span>Only owner-approved accounts can access the app and cloud data.</span></div>');
    }
    if (view === 'forgot') {
      return authShellHtml('<h2 class="auth-title">Reset Password</h2>' +
        '<p class="auth-sub">Enter your email — we will send you a link to reset your password.</p>' +
        '<form class="auth-form" data-auth-form="forgot" novalidate>' +
          authField('auth-fg-email', 'Email', 'email', 'email', 'username', 'you@example.com', ' inputmode="email" autocapitalize="none" spellcheck="false"') +
          authMsgHtml() +
          '<button type="submit" class="btn btn-primary btn-block auth-submit">' + icon('upload') + ' Send Reset Link</button>' +
        '</form>' +
        '<div class="auth-links"><button type="button" class="auth-link" data-action="auth-view" data-view="login">← Back to Login</button></div>');
    }
    if (view === 'sent') {
      return authShellHtml('<div class="auth-state"><div class="auth-badge ok">' + icon('checkCircle') + '</div>' +
        '<h2 class="auth-title">Check Your Email</h2>' +
        '<p class="auth-sub">If an account exists for <b>' + esc(opts.email || '') + '</b>, a password reset link has been sent. Open the email, click the link, and set a new password.</p>' +
        '<button type="button" class="btn btn-ghost btn-block" data-action="auth-view" data-view="login">' + icon('lock') + ' Back to Login</button></div>');
    }
    if (view === 'confirm') {
      return authShellHtml('<div class="auth-state"><div class="auth-badge ok">' + icon('checkCircle') + '</div>' +
        '<h2 class="auth-title">Confirm Your Email</h2>' +
        '<p class="auth-sub">We have sent a confirmation link to <b>' + esc(opts.email || '') + '</b>. After clicking the link in your email, log in here - then send an access request to the owner.</p>' +
        '<button type="button" class="btn btn-primary btn-block" data-action="auth-view" data-view="login">' + icon('lock') + ' Go to Login</button></div>');
    }
    if (view === 'newpass') {
      return authShellHtml('<h2 class="auth-title">Set a New Password</h2>' +
        '<p class="auth-sub">' + (opts.email ? esc(opts.email) + ' for ' : '') + 'enter your new password (at least 6 characters).</p>' +
        '<form class="auth-form" data-auth-form="newpass" novalidate>' +
          authField('auth-np-pass', 'New Password', 'password', 'password', 'new-password', 'At least 6 characters') +
          authField('auth-np-pass2', 'Confirm New Password', 'password', 'password2', 'new-password', 'Re-enter the same password') +
          authMsgHtml() +
          '<button type="submit" class="btn btn-primary btn-block auth-submit">' + icon('check') + ' Save Password</button>' +
        '</form>' +
        '<div class="auth-links"><button type="button" class="auth-link" data-action="auth-cancel-recovery">Cancel — Back to Login</button></div>');
    }
    // error
    return authShellHtml('<div class="auth-state"><div class="auth-badge err">' + icon('alert') + '</div>' +
      '<h2 class="auth-title">Could Not Connect to Cloud</h2>' +
      '<p class="auth-sub">' + esc(opts.message || 'Check your internet connection.') + '</p></div>' +
      '<div class="auth-actions">' +
        '<button type="button" class="btn btn-primary btn-block" data-action="cloud-retry">' + icon('refresh') + ' Try Again</button>' +
        (cloud.client && (cloud.user || opts.canLogout) ? '<button type="button" class="btn btn-ghost btn-block" data-action="logout">' + icon('lock') + ' Log Out</button>' : '') +
      '</div>');
  }
  function showAuthGate(view, opts) {
    var gate = $('#authGate');
    if (!gate) return;
    auth.view = view;
    auth.opts = opts || {};
    document.body.classList.add('auth-locked');
    gate.innerHTML = authGateHtml(view, auth.opts);
    gate.hidden = false;
    if (!cloud.loaded) document.title = 'inammobilestudio.pk';
    if (view === 'login' || view === 'signup' || view === 'forgot' || view === 'newpass') {
      var first = gate.querySelector('input');
      if (first) { try { first.focus({ preventScroll: true }); } catch (e) {} }
    }
  }
  function setAuthMsg(form, msg, kind) {
    var box = form.querySelector('[data-auth-msg]');
    if (!box) return;
    if (!msg) { box.hidden = true; box.className = 'auth-msg'; box.innerHTML = ''; return; }
    box.hidden = false;
    box.className = 'auth-msg ' + (kind === 'ok' ? 'ok' : kind === 'info' ? 'info' : 'err');
    box.innerHTML = icon(kind === 'ok' ? 'checkCircle' : kind === 'info' ? 'info' : 'alert') + '<span>' + esc(msg) + '</span>';
  }
  function setAuthBusy(form, busy) {
    $$('input, button', form).forEach(function (el) { el.disabled = !!busy; });
    form.setAttribute('aria-busy', busy ? 'true' : 'false');
    var btn = form.querySelector('button[type="submit"]');
    if (btn) btn.classList.toggle('is-busy', !!busy);
  }
  function authFormVal(form, name) {
    var el = form.querySelector('[name="' + name + '"]');
    return el ? String(el.value || '') : '';
  }
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function authUserFromSession(session) {
    var u = session && session.user ? session.user : {};
    var meta = u.user_metadata || {};
    return {
      id: u.id,
      email: String(u.email || '').toLowerCase(),
      name: String(meta.full_name || meta.name || '').trim(),
      phone: String(meta.phone || '').trim()
    };
  }
  function isNetworkError(err) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return true;
    var m = String((err && (err.message || err.error_description || err.error)) || err || '').toLowerCase();
    return /failed to fetch|networkerror|network request failed|load failed|fetch failed|err_name_not_resolved|timeout|offline|network connection/.test(m);
  }
  function checkAccessStatus(user) {
    if (!user) return Promise.resolve('noaccess');
    if (isOwnerEmail(user.email)) return Promise.resolve('approved');
    if (!cloud.client) return Promise.reject(new Error('Online configuration is incorrect'));
    var req;
    try {
      req = cloud.client.from('access_requests').select('status').eq('email', String(user.email || '').toLowerCase()).maybeSingle();
    } catch (e) { return Promise.reject(e); }
    return Promise.resolve(req).then(function (res) {
      if (res && res.error) throw res.error;
      var row = res && res.data;
      if (!row) return 'noaccess';
      if (row.status === 'approved') return 'approved';
      if (row.status === 'rejected') return 'rejected';
      return 'pending';
    });
  }
  function requestAccess(name, phone) {
    if (!cloud.client) return Promise.reject(new Error('Online configuration is incorrect'));
    var req;
    try {
      req = cloud.client.rpc('request_access', { p_name: String(name || ''), p_phone: String(phone || '') });
    } catch (e) { return Promise.reject(e); }
    return Promise.resolve(req).then(function (res) {
      if (res && res.error) throw res.error;
      return res && res.data ? String(res.data) : 'pending';
    });
  }
  // Har login/owner approval is checked first during login; The cloud ledger opens only after approval.
  function beginSession(user, force) {
    if (!ONLINE.enabled || !cloud.client || !user) return;
    if (!force && auth.userId === user.id && auth.phase !== 'idle') return;
    auth.userId = user.id;
    auth.email = user.email || '';
    auth.phase = 'checking';
    auth.access = null;
    cloud.seq++;
    clearTimeout(cloud.timer); clearTimeout(cloud.retryTimer);
    cloud.timer = null; cloud.retryTimer = null;
    cloud.user = user;
    cloud.loading = false; cloud.loaded = false; cloud.dirty = false;
    cloud.pushing = false; cloud.again = false; cloud.status = 'off'; cloud.errorNotified = false;
    resetAccessState();
    var seq = cloud.seq;
    showAuthGate('loading');
    checkAccessStatus(user).then(function (status) {
      if (seq !== cloud.seq || !cloud.user || cloud.user.id !== user.id) return;
      if (status === 'approved') {
        auth.access = { status: 'approved', role: isOwnerEmail(user.email) ? 'owner' : 'staff' };
        loadCloudData(user);
        return;
      }
      // Access disabled (revoked) when this happens, also clear the cached ledger on this device
      if (status === 'rejected') clearDeviceCache();
      auth.phase = status;
      cloud.loading = false; cloud.loaded = false; cloud.status = 'off';
      updateSyncUi();
      showAuthGate(status === 'pending' ? 'pending' : status === 'rejected' ? 'rejected' : 'noaccess', { email: user.email });
    }).catch(function (err) {
      if (seq !== cloud.seq) return;
      auth.phase = 'error';
      cloud.loading = false; cloud.loaded = false; cloud.status = 'off';
      updateSyncUi();
      var msg = (err && err.message === 'Online configuration is incorrect') ? err.message : onlineErrMsg(err);
      showAuthGate('error', { message: msg, canLogout: true });
    });
  }

  function handleAuthSubmit(form) {
    if (!ONLINE.enabled || !cloud.client) { showAuthGate('login'); return; }
    var kind = form.dataset.authForm;
    var fieldErr = function (msg) { setAuthMsg(form, msg, 'err'); };
    if (kind === 'login') {
      var email = authFormVal(form, 'email').trim().toLowerCase();
      var pass = authFormVal(form, 'password');
      if (!EMAIL_RE.test(email)) { fieldErr('Enter a valid email (such as you@example.com)'); return; }
      if (!pass) { fieldErr('Enter password'); return; }
      setAuthMsg(form, ''); setAuthBusy(form, true);
      cloud.client.auth.signInWithPassword({ email: email, password: pass }).then(function (res) {
        if (res.error) throw res.error;
        var s = res.data && res.data.session;
        if (!s || !s.user) throw new Error('Login failed — please try again');
        var user = authUserFromSession(s);
        auth.email = user.email;
        beginSession(user);
      }).catch(function (err) {
        if (!document.body.contains(form)) return;
        setAuthBusy(form, false);
        setAuthMsg(form, onlineErrMsg(err), 'err');
        var p = form.querySelector('[name="password"]'); if (p) { try { p.focus(); } catch (e) {} }
      });
      return;
    }
    if (kind === 'signup') {
      var suName = authFormVal(form, 'name').trim();
      var suPhone = authFormVal(form, 'phone').trim();
      var suEmail = authFormVal(form, 'email').trim().toLowerCase();
      var suPass = authFormVal(form, 'password');
      if (suName.length < 2) { fieldErr('Enter your full name'); return; }
      if (!EMAIL_RE.test(suEmail)) { fieldErr('Enter a valid email (such as you@example.com)'); return; }
      if (suPass.length < 6) { fieldErr('Password must be at least 6 characters'); return; }
      setAuthMsg(form, ''); setAuthBusy(form, true);
      auth.signingUp = true;
      cloud.client.auth.signUp({
        email: suEmail,
        password: suPass,
        options: { emailRedirectTo: siteUrl(), data: { full_name: suName, phone: suPhone } }
      }).then(function (res) {
        if (res && res.error) throw res.error;
        var s = res && res.data ? res.data.session : null;
        if (!s || !s.user) {
          auth.signingUp = false;
          showAuthGate('confirm', { email: suEmail });
          return null;
        }
        var user = authUserFromSession(s);
        if (!user.email) user.email = suEmail;
        if (!user.name) user.name = suName;
        if (!user.phone) user.phone = suPhone;
        return requestAccess(suName, suPhone).then(function () {
          auth.signingUp = false;
          auth.userId = ''; auth.phase = 'idle';
          cloud.user = user;
          auth.email = user.email;
          beginSession(user, true);
        }, function (reqErr) {
          auth.signingUp = false;
          auth.userId = ''; auth.phase = 'idle';
          cloud.user = user;
          auth.email = user.email;
          showAuthGate('noaccess', { email: user.email, message: onlineErrMsg(reqErr) });
        });
      }).catch(function (err) {
        auth.signingUp = false;
        if (!document.body.contains(form)) return;
        setAuthBusy(form, false);
        setAuthMsg(form, onlineErrMsg(err), 'err');
      });
      return;
    }
    if (kind === 'forgot') {
      var fgEmail = authFormVal(form, 'email').trim().toLowerCase();
      if (!EMAIL_RE.test(fgEmail)) { fieldErr('Enter a valid email (such as you@example.com)'); return; }
      setAuthMsg(form, ''); setAuthBusy(form, true);
      cloud.client.auth.resetPasswordForEmail(fgEmail, { redirectTo: siteUrl() }).then(function (res) {
        if (res.error) throw res.error;
        showAuthGate('sent', { email: fgEmail });
      }).catch(function (err) {
        if (!document.body.contains(form)) return;
        setAuthBusy(form, false);
        setAuthMsg(form, onlineErrMsg(err), 'err');
      });
      return;
    }
    if (kind === 'newpass') {
      var np1 = authFormVal(form, 'password');
      var np2 = authFormVal(form, 'password2');
      if (np1.length < 6) { fieldErr('Password must be at least 6 characters'); return; }
      if (np1 !== np2) { fieldErr('Passwords do not match — please re-enter them'); return; }
      setAuthMsg(form, ''); setAuthBusy(form, true);
      cloud.client.auth.updateUser({ password: np1 }).then(function (res) {
        if (res.error) throw res.error;
        auth.recovery = false;
        cleanRecoveryHash();
        toast('Password changed successfully');
        return cloud.client.auth.getSession();
      }).then(function (sres) {
        var s = sres && sres.data ? sres.data.session : null;
        if (s && s.user) {
          var user = authUserFromSession(s);
          auth.recovery = false;
          auth.userId = ''; auth.phase = 'idle';
          auth.email = user.email || auth.email;
          beginSession(user, true);
        } else {
          auth.recovery = false;
          showAuthGate('login');
        }
      }).catch(function (err) {
        if (!document.body.contains(form)) return;
        setAuthBusy(form, false);
        setAuthMsg(form, onlineErrMsg(err), 'err');
      });
      return;
    }
  }

  // ---------- Session lifecycle ----------
  function enterApp() {
    var gate = $('#authGate');
    if (gate) { gate.hidden = true; gate.innerHTML = ''; }
    document.body.classList.remove('auth-locked');
    applySettings();
    state.view = currentView();
    render();
    updateSyncUi();
    if (isOwnerUser(cloud.user)) loadAccessRequests();
  }
  // Clear this device's cache so the next user cannot see the previous user's data
  function clearDeviceCache() {
    try {
      localStorage.removeItem(STORE_KEY);
      localStorage.removeItem(CACHE_OWNER_KEY);
      localStorage.removeItem(PENDING_KEY);
    } catch (e) {}
    db = defaultDB();
    icloudVisible = {};
  }
  function handleSignedOut() {
    auth.signingUp = false; auth.userId = ''; auth.phase = 'idle'; auth.access = null; auth.recovery = false;
    resetAccessState();
    cloud.seq++;
    clearTimeout(cloud.timer); clearTimeout(cloud.retryTimer);
    cloud.timer = null; cloud.retryTimer = null;
    cloud.user = null; cloud.loaded = false; cloud.loading = false;
    cloud.dirty = false; cloud.pushing = false; cloud.again = false;
    cloud.deleting = false;
    cloud.status = 'off'; cloud.errorNotified = false;
    clearDeviceCache();
    closeModal();
    document.body.classList.add('auth-locked');
    cleanRecoveryHash();
    showAuthGate('login');
    updateSyncUi();
  }
  function signOutNow() {
    handleSignedOut();
    if (cloud.client) {
      try {
        Promise.resolve(cloud.client.auth.signOut({ scope: 'local' })).catch(function () {});
      } catch (e) {}
    }
  }
  function logoutAction() {
    if (!ONLINE.enabled) return;
    if (cloud.dirty || cloud.status === 'error') {
      confirmDialog({
        title: 'Log Out?', icon: 'alert', danger: true, confirmText: 'Yes, Log Out',
        message: 'Some changes have not been saved to the cloud yet. Logging out will also remove them from this device.<br><br>First click <b>Sync</b> and wait for it to finish, or take a <b>backup</b>. Do you still want to log out?'
      }).then(function (ok) { if (ok) signOutNow(); });
    } else {
      signOutNow();
    }
  }
  function loadSupabaseLib() {
    return new Promise(function (resolve, reject) {
      if (window.supabase && typeof window.supabase.createClient === 'function') { resolve(); return; }
      var existing = document.getElementById('supabaseLib');
      if (existing) {
        existing.addEventListener('load', function () { resolve(); });
        existing.addEventListener('error', function () { reject(new Error('Online library failed to load')); });
        return;
      }
      var s = document.createElement('script');
      s.id = 'supabaseLib';
      s.src = 'js/vendor/supabase.min.js';
      s.async = true;
      s.onload = function () {
        if (window.supabase && typeof window.supabase.createClient === 'function') resolve();
        else { if (s.parentNode) s.parentNode.removeChild(s); reject(new Error('Online library failed to load')); }
      };
      s.onerror = function () {
        if (s.parentNode) s.parentNode.removeChild(s);
        reject(new Error('Online library failed to load'));
      };
      document.head.appendChild(s);
    });
  }
  function handleAuthEvent(event, session) {
    if (!ONLINE.enabled) return;
    if (event === 'PASSWORD_RECOVERY') {
      auth.recovery = true;
      auth.userId = ''; auth.phase = 'idle'; auth.signingUp = false; auth.access = null;
      resetAccessState();
      cloud.seq++;
      cloud.loading = false; cloud.loaded = false; cloud.user = null; cloud.status = 'off';
      showAuthGate('newpass', { email: session && session.user ? (session.user.email || '') : '' });
      return;
    }
    if (event === 'SIGNED_OUT') {
      if (auth.recovery) return;
      if (!cloud.user && auth.view === 'login') return; // already handled locally
      handleSignedOut();
      return;
    }
    if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
      if (auth.recovery || auth.signingUp) return;
      if (!session || !session.user) return;
      var user = authUserFromSession(session);
      beginSession(user);
    }
  }
  function loadCloudData(user) {
    if (!ONLINE.enabled || !cloud.client || !user) return;
    if (cloud.loading && cloud.user && cloud.user.id === user.id) return;
    var mySeq = ++cloud.seq;
    auth.phase = 'loading';
    cloud.loading = true;
    cloud.loaded = false;
    cloud.dirty = false;
    clearTimeout(cloud.timer); clearTimeout(cloud.retryTimer);
    cloud.timer = null; cloud.retryTimer = null;
    setCloudStatus('saving');
    showAuthGate('loading');
    var req;
    try { req = cloud.client.from('ledgers').select('data, updated_at').eq('id', user.id).maybeSingle(); }
    catch (err) { req = Promise.reject(err); }
    Promise.resolve(req).then(function (res) {
      if (mySeq !== cloud.seq) return;
      if (res && res.error) throw res.error;
      var row = res.data || null;
      var remote = row && hasLedgerShape(row.data) ? normalizeDB(row.data) : null;
      var local = readLocalDB();
      var owner = localGet(CACHE_OWNER_KEY);
      var localEligible = !!(local && dbHasContent(local) && (owner === user.id || owner === ''));
      var wasPending = localGet(PENDING_KEY) === user.id && localEligible;
      var uploaded = false, fromCloud = false;
      if (wasPending) {
        // This user has unsynced local changes — send them to the cloud
        db = local; uploaded = true;
      } else if (remote) {
        db = remote; fromCloud = true;
      } else if (localEligible) {
        // Pehli dafa online: upload old local data to this account's cloud
        db = local; uploaded = true;
      } else {
        db = defaultDB();
      }
      icloudVisible = {};
      writeLocalCache(db, user.id);
      cloud.loading = false;
      cloud.loaded = true;
      cloud.lastSyncAt = row && row.updated_at ? row.updated_at : new Date().toISOString();
      auth.phase = 'ready';
      auth.userId = user.id;
      enterApp();
      if (uploaded) {
        cloud.saveSeq++;
        cloud.dirty = true;
        pendingSet(user.id);
        setCloudStatus('saving');
        pushCloud();
        toast(wasPending ? 'Your unsynced changes are being sent to the cloud…' : 'Your local data is being uploaded to the cloud…', 'info');
      } else {
        cloud.dirty = false;
        pendingSet('');
        setCloudStatus('ready');
        if (fromCloud) toast('Data loaded from the cloud');
      }
    }).catch(function (err) {
      if (mySeq !== cloud.seq) return;
      // When offline, show this user's cached data offline — prevents data loss / blank screen na ho
      var local = readLocalDB();
      if (isNetworkError(err) && local && dbHasContent(local) && localGet(CACHE_OWNER_KEY) === user.id) {
        db = local;
        icloudVisible = {};
        cloud.loading = false;
        cloud.loaded = true;
        cloud.dirty = false;
        cloud.errorNotified = false;
        auth.phase = 'ready';
        auth.userId = user.id;
        cloud.user = user;
        enterApp();
        setCloudStatus('error');
        toast('No internet connection — showing data from the offline cache. It will sync once you are back online.', 'info');
        return;
      }
      cloud.loading = false;
      cloud.loaded = false;
      cloud.dirty = false;
      cloud.status = 'off';
      auth.phase = 'error';
      showAuthGate('error', { message: onlineErrMsg(err), canLogout: true });
    });
  }
  function onlineBoot() {
    showAuthGate('loading');
    loadSupabaseLib().then(function () {
      if (!cloud.client) {
        try {
          cloud.client = window.supabase.createClient(ONLINE.url, ONLINE.key, {
            auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
          });
        } catch (e) {
          var ce = new Error('config');
          ce.isConfig = true;
          throw ce;
        }
        cloud.client.auth.onAuthStateChange(function (event, session) {
          setTimeout(function () { handleAuthEvent(event, session); }, 0);
        });
      }
      return cloud.client.auth.getSession();
    }).then(function (res) {
      if (res && res.error) throw res.error;
      var session = res && res.data ? res.data.session : null;
      if (auth.recovery) {
        if (session && session.user) showAuthGate('newpass', { email: session.user.email || '' });
        else { auth.recovery = false; showAuthGate('login'); }
        return;
      }
      if (session && session.user) {
        var user = authUserFromSession(session);
        auth.email = user.email;
        beginSession(user);
      } else {
        cloud.user = null;
        showAuthGate('login');
      }
    }).catch(function (err) {
      cloud.loading = false;
      if (!cloud.client) {
        var libFail = !(err && err.isConfig);
        showAuthGate('error', {
          message: libFail
            ? 'Online library failed to load. Check your internet connection and click "Try Again".'
            : 'Online configuration is incorrect - check the Supabase Project URL and anon public key in js/online-config.js again.'
        });
      } else {
        cloud.user = null;
        showAuthGate('login');
      }
    });
  }

  // ============================================================
  // 4. DATA ACCESSORS
  // ============================================================
  function txList(type) { return db[TX_COLL[type]]; }
  function allTx() { return db.sales.concat(db.software, db.repairs); }
  function findTx(type, id) { return txList(type).find(function (t) { return t.id === id; }) || null; }
  function findAnyTx(id) {
    var all = allTx();
    return all.find(function (t) { return t.id === id; }) || null;
  }
  function txRemaining(tx) { return Math.max(0, round2((tx.amount || 0) - (tx.paid || 0))); }
  function txStatus(tx) {
    var due = round2((tx.amount || 0) - (tx.paid || 0));
    if (due <= 0.004) return 'paid';
    if ((tx.paid || 0) > 0.004) return 'partial';
    return 'pending';
  }
  function statusPill(tx) {
    var st = txStatus(tx);
    return '<span class="pill pill-' + st + '">' + STATUS_LABELS[st] + '</span>';
  }
  function getWorker(id) { return db.workers.find(function (w) { return w.id === id; }) || null; }
  function workerNameOf(id, fallback) {
    var w = getWorker(id);
    return w ? w.name : (fallback || '');
  }
  function getKeeper(id) { return db.shopkeepers.find(function (k) { return k.id === id; }) || null; }
  function keeperNameOf(id, fallback) {
    var k = getKeeper(id);
    return k ? k.name : (fallback || '');
  }
  function keeperPhoneOf(id) {
    var k = getKeeper(id);
    return k ? (k.phone || '') : '';
  }
  function keeperTotals(k) {
    var t = { paid: 0, charge: 0, count: 0 };
    db.shopkeeperPays.forEach(function (e) {
      if (e.keeperId !== k.id) return;
      t.count++;
      if (e.direction === 'pay') t.paid = round2(t.paid + e.amount);
      else t.charge = round2(t.charge + e.amount);
    });
    return t;
  }
  function keeperBalance(k) {
    var t = keeperTotals(k);
    return round2(toNum(k.openingBalance) + t.charge - t.paid);
  }
  function keeperSummary(k) {
    var t = keeperTotals(k);
    var open = toNum(k.openingBalance);
    var total = round2(Math.max(0, open) + t.charge);
    var received = round2(t.paid + Math.max(0, -open));
    var bal = round2(open + t.charge - t.paid);
    var pending = round2(Math.max(0, bal));
    var advance = round2(Math.max(0, -bal));
    return { total: total, received: received, pending: pending, advance: advance, balance: bal, paid: t.paid, charge: t.charge, count: t.count };
  }
  function findKeeperByName(name) {
    var n = normName(name);
    if (!n) return null;
    return db.shopkeepers.find(function (k) { return normName(k.name) === n; }) || null;
  }
  function keeperNameSuggestions() {
    var seen = {}, list = [];
    function add(n) {
      var t = String(n || '').trim();
      if (!t) return;
      var key = normName(t);
      if (!key || seen[key]) return;
      seen[key] = 1;
      list.push(t);
    }
    db.shopkeepers.forEach(function (k) { add(k.name); });
    db.shopkeeperPays.forEach(function (e) { add(e.keeperName); });
    return list.sort(function (a, b) { return a.localeCompare(b); });
  }
  function keeperDatalistHtml(id) {
    id = id || 'dl-keeper-names';
    return '<datalist id="' + id + '">' + keeperNameSuggestions().map(function (n) {
      return '<option value="' + esc(n) + '"></option>';
    }).join('') + '</datalist>';
  }
  function txDetailLabel(tx) {
    if (tx.type === 'software') return tx.work || 'Software Work';
    if (tx.type === 'repair') return tx.fault || 'Repairing';
    return tx.imei ? ('IMEI: ' + tx.imei) : 'Mobile Sale';
  }
  function txSpecific(tx) {
    if (tx.type === 'software') return tx.work || '';
    if (tx.type === 'repair') return tx.fault || '';
    return tx.imei || '';
  }

  function totals(txSource) {
    var list = txSource || allTx();
    var t = { bill: 0, paid: 0, pending: 0, sale: 0, software: 0, repair: 0, saleN: 0, softwareN: 0, repairN: 0, expense: 0, workerPay: 0, workerPayExtra: 0, net: 0, expenseN: 0, workerPayN: 0 };
    list.forEach(function (x) {
      var amt = round2(toNum(x.amount));
      var paid = round2(toNum(x.paid));
      t.bill = round2(t.bill + amt);
      t.paid = round2(t.paid + paid);
      t[x.type] = round2((t[x.type] || 0) + amt);
      t[x.type + 'N'] = (t[x.type + 'N'] || 0) + 1;
    });
    t.pending = round2(t.bill - t.paid);
    var linkedPay = {};
    (txSource ? [] : db.expenses).forEach(function (e) {
      t.expense = round2(t.expense + e.amount); t.expenseN++;
      if (e.workerPayId) linkedPay[e.workerPayId] = true;
    });
    (txSource ? [] : db.workerPays).forEach(function (p) {
      t.workerPay = round2(t.workerPay + p.amount); t.workerPayN++;
      // Jo payment pehle se Expenses me linked hai use dobara minus na karein
      if (!linkedPay[p.id]) t.workerPayExtra = round2(t.workerPayExtra + p.amount);
    });
    t.net = round2(t.paid - t.expense - t.workerPayExtra);
    return t;
  }
  function todayTotals() {
    var iso = todayISO();
    var tx = allTx().filter(function (x) { return x.date === iso; });
    var t = { bill: 0, paid: 0, pending: 0, expense: 0, workerPay: 0 };
    tx.forEach(function (x) { t.bill = round2(t.bill + x.amount); t.paid = round2(t.paid + x.paid); });
    t.pending = round2(t.bill - t.paid);
    db.expenses.forEach(function (e) { if (e.date === iso) t.expense = round2(t.expense + e.amount); });
    db.workerPays.forEach(function (p) { if (p.date === iso) t.workerPay = round2(t.workerPay + p.amount); });
    return t;
  }
  function pendingCount() { return allTx().filter(function (t) { return txRemaining(t) > 0; }).length; }

  // ============================================================
  // 5. UI STATE, TOASTS, MODALS
  // ============================================================
  var state = {
    view: 'dashboard',
    filters: {
      total: { q: '', status: 'all', period: 'all', type: 'all' },
      sale: { q: '', status: 'all', period: 'all', worker: 'all' },
      software: { q: '', status: 'all', period: 'all', worker: 'all' },
      repair: { q: '', status: 'all', period: 'all', worker: 'all' },
      udhar: { q: '' },
      expense: { q: '', category: 'all', period: 'all' },
      workers: { payWorker: 'all' },
      shopkeepers: { q: '', keeper: 'all' },
      icloud: { q: '' },
      booking: { q: '', status: 'all', custQ: '' },
      tradePurchase: { q: '', status: 'all', period: 'all' },
      tradeSale: { q: '', status: 'all', period: 'all' }
    },
    deferredPrompt: null
  };
  var icloudVisible = {};

  function toast(msg, type) {
    var root = $('#toastRoot');
    if (!root) return;
    var kind = type || 'success';
    var ic = kind === 'error' ? 'alert' : kind === 'info' ? 'info' : 'checkCircle';
    var el = document.createElement('div');
    el.className = 'toast toast-' + kind;
    el.innerHTML = icon(ic) + '<span>' + esc(msg) + '</span>';
    root.appendChild(el);
    setTimeout(function () {
      el.classList.add('out');
      setTimeout(function () { el.remove(); }, 280);
    }, 3400);
  }

  function openModal(html, opts) {
    opts = opts || {};
    closeSuggest();
    var root = $('#modalRoot');
    root.innerHTML = '<div class="modal-backdrop" data-modal-backdrop><div class="modal ' +
      (opts.size === 'lg' ? 'modal-lg' : '') + '" role="dialog" aria-modal="true" aria-label="' +
      esc(opts.label || 'Dialog') + '">' + html + '</div></div>';
    document.body.style.overflow = 'hidden';
    var first = root.querySelector('[autofocus], input:not([type=hidden]):not([disabled]):not([readonly]), select, textarea');
    if (first) { try { first.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closeModal() {
    closeSuggest();
    confirmResolver = null;
    var root = $('#modalRoot');
    if (root) root.innerHTML = '';
    document.body.style.overflow = '';
  }
  function modalHead(title, sub, iconName) {
    return '<div class="modal-head"><div><h3 class="modal-title">' + (iconName ? icon(iconName) : '') + esc(title) + '</h3>' +
      (sub ? '<p class="modal-sub">' + esc(sub) + '</p>' : '') +
      '</div><button type="button" class="modal-close" data-action="close-modal" aria-label="Close">' + icon('x') + '</button></div>';
  }

  var confirmResolver = null;
  function confirmDialog(opts) {
    return new Promise(function (resolve) {
      confirmResolver = resolve;
      openModal(
        modalHead(opts.title || 'Confirm', '', opts.icon || 'alert') +
        '<p style="margin:0;color:var(--muted);font-size:.92rem;line-height:1.65">' + (opts.message || '') + '</p>' +
        '<div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="confirm-no">' + esc(opts.cancelText || 'No, go back') + '</button>' +
        '<button type="button" class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" data-action="confirm-yes">' + esc(opts.confirmText || 'Yes, confirm') + '</button></div>',
        { label: opts.title || 'Confirm' }
      );
    });
  }
  function resolveConfirm(val) {
    var r = confirmResolver;
    confirmResolver = null;
    closeModal();
    if (r) r(val);
  }

  // ============================================================
  // 6. SHARED HTML BUILDERS
  // ============================================================
  function allKnownPhones() {
    var seen = {}, out = [];
    function add(p) {
      var s = String(p || '').trim();
      if (!s) return;
      var key = normPhone(s) || s.toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      out.push(s);
    }
    // Pehle add ho chuke tamam numbers: customers, bookings, iCloud, staff and shop keepers
    allTx().forEach(function (t) { add(t.phone); });
    db.bookings.forEach(function (b) { add(b.phone); });
    db.icloud.forEach(function (r) { add(r.phone); });
    db.workers.forEach(function (w) { add(w.phone); });
    db.shopkeepers.forEach(function (k) { add(k.phone); });
    return out;
  }
  function refreshPhoneDatalist() {
    if (!document.body) return;
    var dl = document.getElementById('dl-phones');
    if (!dl) {
      dl = document.createElement('datalist');
      dl.id = 'dl-phones';
      document.body.appendChild(dl);
    }
    dl.innerHTML = allKnownPhones().map(function (p) { return '<option value="' + esc(p) + '"></option>'; }).join('');
  }
  // Number type karte hi purane customer ka naam khud bhar jaye (tx, booking ya iCloud se)
  function fillCustomerFromPhone(form) {
    if (!form) return;
    var phoneEl = form.querySelector('[name="phone"]');
    var nameEl = form.querySelector('[name="customer"]') || form.querySelector('[name="name"]');
    if (!phoneEl || !nameEl) return;
    if (String(nameEl.value || '').trim()) return;
    var key = normPhone(phoneEl.value);
    if (key.length < 7) return;
    var all = allTx();
    for (var i = all.length - 1; i >= 0; i--) {
      if (normPhone(all[i].phone) === key && String(all[i].customer || '').trim()) {
        nameEl.value = all[i].customer;
        return;
      }
    }
    for (var j = db.bookings.length - 1; j >= 0; j--) {
      if (normPhone(db.bookings[j].phone) === key && String(db.bookings[j].name || '').trim()) {
        nameEl.value = db.bookings[j].name;
        return;
      }
    }
    for (var k = db.icloud.length - 1; k >= 0; k--) {
      var rec = db.icloud[k];
      var label = String(rec.label || rec.username || '').trim();
      if (normPhone(rec.phone) === key && label) {
        nameEl.value = label;
        return;
      }
    }
  }

  function datalistsHtml() {
    function dl(id, arr) {
      return '<datalist id="' + id + '">' + arr.map(function (v) { return '<option value="' + esc(v) + '"></option>'; }).join('') + '</datalist>';
    }
    return dl('dl-companies', COMPANIES) + dl('dl-faults', FAULTS) + dl('dl-software', SOFTWARE_WORKS) + dl('dl-booking-services', BOOKING_SERVICES) + dl('dl-customers', allKnownCustomers());
  }
  function allKnownCustomers() {
    var seen = {}, out = [];
    function add(n) {
      var s = String(n || '').trim();
      var k = normName(s);
      if (!s || seen[k]) return;
      seen[k] = true;
      out.push(s);
    }
    allTx().forEach(function (t) { add(t.customer); });
    db.bookings.forEach(function (b) { add(b.name); });
    return out;
  }
  function workerOptionsHtml(selectedId, emptyLabel) {
    return '<option value="">' + esc(emptyLabel || '- None -') + '</option>' + db.workers.map(function (w) {
      return '<option value="' + esc(w.id) + '"' + (w.id === selectedId ? ' selected' : '') + '>' + esc(w.name) + '</option>';
    }).join('');
  }
  function paySegHtml(method) {
    method = method || 'cash';
    return '<div class="seg" role="radiogroup" aria-label="Payment Method">' +
      [['cash', 'Cash'], ['udhar', 'Credit'], ['partial', 'Partial']].map(function (m) {
        return '<label><input type="radio" name="method" value="' + m[0] + '"' + (method === m[0] ? ' checked' : '') + ' data-pay-method><span>' + m[1] + '</span></label>';
      }).join('') + '</div>';
  }
  function fld(id, label, controlHtml, cls) {
    return '<div class="field ' + (cls || '') + '"><label for="' + id + '">' + label + '</label>' + controlHtml + '</div>';
  }
  function viewHead(eyebrow, title, sub, sideHtml) {
    return '<div class="view-head"><div><div class="view-eyebrow">' + icon('sparkles') + esc(eyebrow) + '</div><h2 class="view-title">' + esc(title) + '</h2>' +
      '<p class="view-sub">' + esc(sub) + '</p></div>' + (sideHtml ? '<div class="view-head-side">' + sideHtml + '</div>' : '') + '</div>';
  }
  function emptyState(iconName, title, sub) {
    return '<div class="empty"><div class="empty-ico">' + icon(iconName) + '</div><div class="empty-title">' + esc(title) + '</div><div class="empty-sub">' + esc(sub) + '</div></div>';
  }

  // ============================================================
  // 6.5 CUSTOMER BOOK + SMART SUGGESTIONS
  // (number / name / model / bill / pending — har jagah suggest)
  // ============================================================
  function customerBook() {
    var map = {}, out = [];
    function getRec(name, phone) {
      var n = String(name || '').trim();
      var p = String(phone || '').trim();
      var key = (normName(n) || '?') + '|' + (normPhone(p) || '');
      if (!map[key]) {
        map[key] = {
          key: key, name: n, phone: p, pending: 0, entries: 0, bookings: 0, icloud: 0,
          lastAmount: null, lastPaid: null, lastDate: '', lastType: '', lastTs: '',
          latestTs: '', models: [], services: []
        };
        out.push(map[key]);
      }
      var r = map[key];
      if (!r.name && n) r.name = n;
      if (!r.phone && p) r.phone = p;
      return r;
    }
    function pushUnique(arr, val) {
      val = String(val || '').trim();
      if (val && arr.indexOf(val) === -1 && arr.length < 8) arr.push(val);
    }
    allTx().forEach(function (t) {
      var name = String(t.customer || '').trim();
      var phone = String(t.phone || '').trim();
      if (!name && !phone) return;
      var r = getRec(name, phone);
      r.entries++;
      r.pending = round2(r.pending + txRemaining(t));
      var ts = String(t.createdAt || t.date || '');
      if (ts >= r.lastTs) {
        r.lastTs = ts;
        r.lastDate = t.date || r.lastDate;
        r.lastAmount = round2(toNum(t.amount));
        r.lastPaid = round2(toNum(t.paid));
        r.lastType = t.type;
      }
      if (ts > r.latestTs) r.latestTs = ts;
      pushUnique(r.models, [t.company, t.model].filter(Boolean).join(' '));
      pushUnique(r.services, txDetailLabel(t));
    });
    db.bookings.forEach(function (b) {
      var name = String(b.name || '').trim();
      var phone = String(b.phone || '').trim();
      if (!name && !phone) return;
      var r = getRec(name, phone);
      r.bookings++;
      var ts = String(b.createdAt || b.date || '');
      if (ts > r.latestTs) r.latestTs = ts;
      pushUnique(r.models, [b.model].filter(Boolean).join(' '));
      pushUnique(r.services, b.service);
    });
    db.icloud.forEach(function (c) {
      var name = String(c.label || c.username || '').trim();
      var phone = String(c.phone || '').trim();
      if (!name && !phone) return;
      var r = getRec(name, phone);
      r.icloud++;
      var ts = String(c.createdAt || '');
      if (ts > r.latestTs) r.latestTs = ts;
    });
    return out.sort(function (a, b) {
      return String(b.latestTs || '').localeCompare(String(a.latestTs || '')) || String(a.name || '').localeCompare(String(b.name || ''));
    });
  }

  function mergeProfiles(list) {
    if (!list || !list.length) return null;
    var out = {
      name: '', phone: '', pending: 0, entries: 0, bookings: 0, icloud: 0,
      lastAmount: null, lastPaid: null, lastDate: '', lastType: '', lastTs: '',
      models: [], services: []
    };
    list.forEach(function (r) {
      if (!out.name && r.name) out.name = r.name;
      if (!out.phone && r.phone) out.phone = r.phone;
      out.pending = round2(out.pending + (r.pending || 0));
      out.entries += r.entries || 0;
      out.bookings += r.bookings || 0;
      out.icloud += r.icloud || 0;
      if (r.lastAmount != null && (out.lastAmount == null || String(r.lastTs || '') > String(out.lastTs || ''))) {
        out.lastAmount = r.lastAmount;
        out.lastPaid = r.lastPaid;
        out.lastDate = r.lastDate;
        out.lastType = r.lastType;
        out.lastTs = r.lastTs;
      }
      (r.models || []).forEach(function (m) { if (m && out.models.indexOf(m) === -1 && out.models.length < 8) out.models.push(m); });
      (r.services || []).forEach(function (s) { if (s && out.services.indexOf(s) === -1 && out.services.length < 8) out.services.push(s); });
    });
    return out;
  }

  // Form me likhe phone / find an existing customer by name
  function profileFromForm(form) {
    if (!form) return null;
    var book = customerBook();
    var nameEl = form.querySelector('[name="customer"], [name="name"], [name="label"], [name="keeperName"]');
    var nm = nameEl ? normName(nameEl.value) : '';
    if (nm) {
      var byName = book.filter(function (r) { return normName(r.name) === nm; });
      if (byName.length) return mergeProfiles(byName);
    }
    var phoneEl = form.querySelector('[name="phone"]');
    var digits = phoneEl ? normPhone(phoneEl.value) : '';
    if (digits.length >= 7) {
      var byPhone = book.filter(function (r) { return normPhone(r.phone) === digits; });
      if (byPhone.length) return mergeProfiles(byPhone);
    }
    return null;
  }

  function updateCustomerHints(root) {
    $$('[data-cust-hint]', root || document).forEach(function (hint) {
      var form = hint.closest('form');
      var p = profileFromForm(form);
      if (!p) { hint.hidden = true; hint.innerHTML = ''; return; }
      var bits = [];
      bits.push('<b>' + esc(p.name || 'Customer') + '</b>');
      if (p.phone) bits.push('<span>' + esc(p.phone) + '</span>');
      if (p.entries) bits.push('<span>' + p.entries + ' entries</span>');
      if (p.bookings) bits.push('<span>' + p.bookings + ' booking</span>');
      if (p.pending > 0.004) bits.push('<span class="ch-due">' + icon('wallet') + 'Previous Outstanding: <b>' + esc(money(p.pending)) + '</b></span>');
      else if (p.entries || p.bookings || p.icloud) bits.push('<span class="ch-ok">' + icon('checkCircle') + 'No previous outstanding balance</span>');
      if (p.lastAmount != null) bits.push('<span>Pichla bill: <b>' + esc(money(p.lastAmount)) + '</b></span>');
      hint.innerHTML = '<span class="ch-lead">' + icon('info') + 'Existing record found:</span><span class="ch-bits">' + bits.join('') + '</span>';
      hint.hidden = false;
    });
  }

  var suggest = { input: null, items: [], index: -1, moved: false, suppressFocus: false };

  function suggestPopEl() {
    var pop = document.getElementById('suggestPop');
    if (!pop) {
      pop = document.createElement('div');
      pop.id = 'suggestPop';
      pop.className = 'suggest-pop';
      pop.setAttribute('role', 'listbox');
      pop.hidden = true;
      document.body.appendChild(pop);
    }
    return pop;
  }
  function closeSuggest() {
    if (suggest.input) {
      try { suggest.input.setAttribute('aria-expanded', 'false'); suggest.input.removeAttribute('aria-activedescendant'); } catch (e) {}
    }
    suggest.input = null; suggest.items = []; suggest.index = -1; suggest.moved = false;
    var pop = document.getElementById('suggestPop');
    if (pop) { pop.hidden = true; pop.innerHTML = ''; }
  }

  function buildSuggestions(input) {
    var kind = input.getAttribute('data-suggest') || '';
    var form = input.closest('form');
    var q = String(input.value || '').trim();
    var ql = q.toLowerCase();
    var qn = normName(q);
    var qd = normPhone(q);
    var out = [];
    var MAX = 8;
    function push(it) { if (out.length < MAX) out.push(it); }

    if (kind === 'phone' || kind === 'customer') {
      var book = customerBook();
      book.forEach(function (r) {
        if (!r.name && !r.phone) return;
        if (q) {
          var okName = qn && normName(r.name).indexOf(qn) !== -1;
          var okPhone = qd && normPhone(r.phone).indexOf(qd) !== -1;
          if (!okName && !okPhone) return;
        }
        var subBits = [];
        if (r.phone) subBits.push(r.phone);
        if (r.entries) subBits.push(r.entries + ' entries');
        if (r.bookings) subBits.push(r.bookings + ' booking');
        if (r.icloud) subBits.push(r.icloud + ' iCloud');
        if (r.lastAmount != null) subBits.push('Pichla bill ' + money(r.lastAmount));
        var isCustForm = !!(form && form.matches && form.matches('[data-tx-form], [data-booking-form], [data-booking-edit-form]'));
        var fill = { phone: r.phone || '' };
        if (kind === 'customer' || isCustForm) { fill.customer = r.name || ''; fill.name = r.name || ''; }
        push({
          main: r.name || r.phone,
          sub: subBits.join(' · '),
          badge: r.pending > 0.004 ? ('Outstanding ' + money(r.pending)) : '',
          badgeCls: r.pending > 0.004 ? 'due' : '',
          fill: fill
        });
      });
    } else if (kind === 'model') {
      var seenM = {};
      function addModel(model, company, subExtra) {
        var m = String(model || '').trim();
        if (!m) return;
        var k = normName(m);
        if (seenM[k]) return;
        if (ql && k.indexOf(ql) === -1) return;
        seenM[k] = 1;
        var fill = { model: m };
        if (company && form) {
          var cEl = form.querySelector('[name="company"]');
          if (cEl && !String(cEl.value || '').trim()) fill.company = company;
        }
        push({ main: m, sub: [company, subExtra].filter(Boolean).join(' · '), fill: fill });
      }
      allTx().slice().sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); }).forEach(function (t) {
        addModel(t.model, t.company, t.customer || '');
      });
      db.bookings.forEach(function (b) { addModel(b.model, '', [b.service, b.name].filter(Boolean).join(' · ')); });
      db.shopkeeperPays.forEach(function (e) { addModel(e.model, e.company, keeperNameOf(e.keeperId, e.keeperName)); });
    } else if (kind === 'company') {
      var seenC = {};
      function addCo(c, sub) {
        c = String(c || '').trim();
        if (!c) return;
        var k = normName(c);
        if (seenC[k]) return;
        if (ql && k.indexOf(ql) === -1) return;
        seenC[k] = 1;
        push({ main: c, sub: sub || '', fill: { company: c } });
      }
      COMPANIES.forEach(function (c) { addCo(c, ''); });
      allTx().forEach(function (t) { addCo(t.company, t.model ? ('Model ' + t.model) : ''); });
      db.shopkeeperPays.forEach(function (e) { addCo(e.company, e.model ? ('Model ' + e.model) : ''); });
    } else if (kind === 'service') {
      var seenS = {};
      function addSvc(s, sub) {
        s = String(s || '').trim();
        if (!s) return;
        var k = normName(s);
        if (seenS[k]) return;
        if (ql && k.indexOf(ql) === -1) return;
        seenS[k] = 1;
        push({ main: s, sub: sub || '', fill: { service: s } });
      }
      BOOKING_SERVICES.forEach(function (s) { addSvc(s, ''); });
      db.bookings.forEach(function (b) { addSvc(b.service, b.model || ''); });
    } else if (kind === 'imei') {
      var seenI = {};
      allTx().forEach(function (t) {
        var v = String(t.imei || '').trim();
        if (!v || seenI[v]) return;
        if (ql && v.toLowerCase().indexOf(ql) === -1) return;
        seenI[v] = 1;
        push({ main: v, sub: [t.customer, t.model].filter(Boolean).join(' · '), fill: { specific: v } });
      });
    } else if (kind === 'appleId') {
      var seenA = {};
      db.shopkeeperPays.forEach(function (e) {
        var v = String(e.appleId || '').trim();
        if (!v || seenA[v]) return;
        if (ql && v.toLowerCase().indexOf(ql) === -1) return;
        seenA[v] = 1;
        push({ main: v, sub: [keeperNameOf(e.keeperId, e.keeperName), e.model].filter(Boolean).join(' · '), fill: { appleId: v } });
      });
      db.icloud.forEach(function (r) {
        var v = String(r.username || '').trim();
        if (!v || seenA[v]) return;
        if (ql && v.toLowerCase().indexOf(ql) === -1) return;
        seenA[v] = 1;
        push({ main: v, sub: ['iCloud', r.label || ''].filter(Boolean).join(' · '), fill: { appleId: v } });
      });
    } else if (kind === 'expenseTitle') {
      var seenT = {};
      db.expenses.forEach(function (e) {
        var v = String(e.title || '').trim();
        if (!v) return;
        var k = normName(v);
        if (seenT[k] || (ql && k.indexOf(ql) === -1)) return;
        seenT[k] = 1;
        push({ main: v, sub: [e.category, money(e.amount)].filter(Boolean).join(' · '), fill: { title: v } });
      });
    } else if (kind === 'workerName') {
      db.workers.forEach(function (w) {
        if (ql && normName(w.name).indexOf(ql) === -1) return;
        push({ main: w.name, sub: [w.role, w.phone].filter(Boolean).join(' · '), fill: { name: w.name } });
      });
    } else if (kind === 'workerRole') {
      var seenR = {};
      ['Salesman', 'Technician', 'Helper'].concat(db.workers.map(function (w) { return w.role; })).forEach(function (r) {
        var v = String(r || '').trim();
        if (!v || seenR[normName(v)] || (ql && normName(v).indexOf(ql) === -1)) return;
        seenR[normName(v)] = 1;
        push({ main: v, sub: 'Work', fill: { role: v } });
      });
    } else if (kind === 'keeperName') {
      var seenK = {};
      function addK(name, sub, badge) {
        var v = String(name || '').trim();
        if (!v) return;
        var k = normName(v);
        if (seenK[k] || (ql && k.indexOf(ql) === -1)) return;
        seenK[k] = 1;
        var fill = {};
        if (form && form.querySelector('[name="keeperName"]')) fill.keeperName = v;
        else fill.name = v;
        push({ main: v, sub: sub || '', badge: badge || '', badgeCls: badge ? 'due' : '', fill: fill });
      }
      db.shopkeepers.forEach(function (k) {
        var s = keeperSummary(k);
        addK(k.name, [k.phone, s.count + ' entries'].filter(Boolean).join(' · '), s.pending > 0.004 ? ('Pending ' + money(s.pending)) : (s.advance > 0.004 ? ('Advance ' + money(s.advance)) : ''));
      });
      db.shopkeeperPays.forEach(function (e) { addK(e.keeperName, 'Previous Entry', ''); });
    } else if (kind === 'amount' || kind === 'paid' || kind === 'expenseAmount' || kind === 'salary' || kind === 'wpayAmount' || kind === 'payAmount' || kind === 'keeperAmount') {
      var cands = [];
      function addAmt(v, label) {
        v = round2(toNum(v));
        if (!(v > 0)) return;
        if (cands.some(function (c) { return c.v === v; })) return;
        if (q && String(v).indexOf(q.replace(/[^\d.]/g, '')) !== 0) return;
        cands.push({ v: v, label: label });
      }
      var prof = null;
      if (kind === 'payAmount') {
        var payTx = form && form.dataset.id ? findAnyTx(form.dataset.id) : null;
        if (payTx) {
          var rem = txRemaining(payTx);
          addAmt(rem, 'Full Outstanding Balance');
          addAmt(rem / 2, 'Partial Outstanding');
          (payTx.payments || []).slice(-3).reverse().forEach(function (pm) { addAmt(pm.amount, 'Pichli payment'); });
          if (!(payTx.payments || []).length) addAmt(payTx.paid, 'Previously received');
        }
        [500, 1000, 2000, 5000].forEach(function (v) { addAmt(v, 'Common Amount'); });
      } else if (kind === 'salary' || kind === 'wpayAmount') {
        db.workers.forEach(function (w) {
          if (w.salary > 0) {
            if (kind === 'wpayAmount') {
              var sel = form ? form.querySelector('[name="workerId"]') : null;
              if (sel && sel.value && sel.value !== w.id) return;
            }
            addAmt(w.salary, w.name + "'s salary");
          }
        });
        [500, 1000, 2000, 3000, 5000].forEach(function (v) { addAmt(v, 'Common Amount'); });
      } else if (kind === 'expenseAmount') {
        db.expenses.slice().sort(function (a, b) { return String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || '')); }).forEach(function (e) {
          addAmt(e.amount, e.title || e.category || 'Previous Expense');
        });
        [200, 500, 1000, 2000, 5000].forEach(function (v) { addAmt(v, 'Common Amount'); });
      } else if (kind === 'keeperAmount') {
        var kEl = form ? form.querySelector('[name="keeperName"]') : null;
        var kp = kEl ? findKeeperByName(kEl.value) : null;
        if (kp) {
          var ks = keeperSummary(kp);
          addAmt(ks.pending, 'Keeper pending');
          addAmt(ks.advance, 'Keeper advance');
          addAmt(ks.pending / 2, '50% Pending');
        }
        [500, 1000, 2000, 5000].forEach(function (v) { addAmt(v, 'Common Amount'); });
      } else {
        prof = profileFromForm(form);
        var amountEl = form ? form.querySelector('[name="amount"]') : null;
        var amount = amountEl ? round2(Math.max(0, toNum(amountEl.value))) : 0;
        if (kind === 'paid') {
          if (amount > 0) {
            addAmt(amount, 'Full Bill');
            addAmt(amount / 2, 'Half (50%)');
            addAmt(amount / 4, 'Chauthai (25%)');
          }
          if (prof && prof.pending > 0.004) addAmt(prof.pending, 'Previous Outstanding (pending)');
        } else {
          if (prof) {
            if (prof.pending > 0.004) addAmt(prof.pending, 'Previous Outstanding (pending)');
            if (prof.lastAmount != null) addAmt(prof.lastAmount, 'Pichla bill');
            if (prof.lastPaid != null && prof.lastPaid > 0 && prof.lastPaid !== prof.lastAmount) addAmt(prof.lastPaid, 'Previous Collection');
          }
          [500, 1000, 1500, 2000, 3000, 5000, 10000].forEach(function (v) { addAmt(v, 'Common Amount'); });
        }
      }
      cands.forEach(function (c) {
        var fill = {};
        if (kind === 'paid') fill.paid = c.v;
        else if (kind === 'salary') fill.salary = c.v;
        else fill.amount = c.v;
        push({ main: money(c.v), sub: c.label, fill: fill });
      });
    }
    return out;
  }

  function applySuggestFill(form, fill) {
    var kind = suggest.input ? (suggest.input.getAttribute('data-suggest') || '') : '';
    var pairPick = kind === 'phone' || kind === 'customer';
    Object.keys(fill || {}).forEach(function (k) {
      var v = fill[k];
      if (v == null) return;
      var el = form.querySelector('[name="' + k + '"]');
      if (!el && k === 'customer') el = form.querySelector('[name="name"]');
      if (!el && k === 'name') el = form.querySelector('[name="customer"]');
      if (!el) return;
      if (v === '' && !(pairPick && (k === 'phone' || k === 'customer' || k === 'name'))) return;
      // When you select a phone or name suggestion, the customer's name + both numbers are set.
      // Remaining fields only fill empty inputs so the user's entries are not overwritten.
      if (!pairPick && (k === 'customer' || k === 'name' || k === 'phone') && String(el.value || '').trim() && document.activeElement !== el && el !== suggest.input) return;
      el.value = String(v);
    });
    if (form.matches('[data-tx-form]')) syncTxForm(form);
    if (pairPick) fillCustomerFromPhone(form);
    updateCustomerHints(form);
  }

  function suggestPosition() {
    var input = suggest.input, pop = document.getElementById('suggestPop');
    if (!input || !pop || pop.hidden) return;
    if (!document.body.contains(input)) { closeSuggest(); return; }
    var r = input.getBoundingClientRect();
    var vw = window.innerWidth || document.documentElement.clientWidth;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var width = Math.min(Math.max(r.width, 250), vw - 16);
    var left = Math.max(8, Math.min(r.left, vw - width - 8));
    pop.style.width = width + 'px';
    pop.style.left = left + 'px';
    pop.style.maxHeight = 'none';
    var natural = Math.min(pop.scrollHeight || 200, 260);
    var spaceBelow = vh - r.bottom - 10;
    var spaceAbove = r.top - 10;
    var top, maxH;
    if (spaceBelow >= Math.min(natural, 130) || spaceBelow >= spaceAbove) {
      top = r.bottom + 5;
      maxH = Math.max(90, Math.min(natural, spaceBelow));
    } else {
      maxH = Math.max(90, Math.min(natural, spaceAbove));
      top = Math.max(8, r.top - 5 - maxH);
    }
    pop.style.top = Math.round(top) + 'px';
    pop.style.maxHeight = Math.round(maxH) + 'px';
  }

  function renderSuggest(input) {
    if (!input || !document.body.contains(input) || input.disabled) { closeSuggest(); return; }
    var pop = suggestPopEl();
    var items = buildSuggestions(input);
    if (!items.length) { closeSuggest(); return; }
    if (suggest.input && suggest.input !== input) {
      try { suggest.input.setAttribute('aria-expanded', 'false'); suggest.input.removeAttribute('aria-activedescendant'); } catch (e) {}
    }
    suggest.input = input;
    suggest.items = items;
    suggest.index = -1;
    suggest.moved = false;
    pop.innerHTML = items.map(function (it, i) {
      return '<div class="suggest-item" role="option" id="sg-opt-' + i + '" data-sg-idx="' + i + '">' +
        '<div class="sg-text"><div class="sg-main">' + esc(it.main) + '</div>' + (it.sub ? '<div class="sg-sub">' + esc(it.sub) + '</div>' : '') + '</div>' +
        (it.badge ? '<span class="sg-badge' + (it.badgeCls ? ' ' + it.badgeCls : '') + '">' + esc(it.badge) + '</span>' : '') +
        '</div>';
    }).join('');
    pop.hidden = false;
    try {
      input.setAttribute('aria-expanded', 'true');
      input.setAttribute('aria-controls', 'suggestPop');
      input.setAttribute('aria-autocomplete', 'list');
      input.removeAttribute('aria-activedescendant');
    } catch (e) {}
    suggestPosition();
  }

  function highlightSuggest(idx) {
    var pop = document.getElementById('suggestPop');
    if (!pop) return;
    suggest.index = idx;
    $$('.suggest-item', pop).forEach(function (el, i) { el.classList.toggle('active', i === idx); });
    var act = pop.querySelector('.suggest-item.active');
    if (act && act.scrollIntoView) { try { act.scrollIntoView({ block: 'nearest' }); } catch (e) {} }
    if (suggest.input) {
      try {
        if (act && act.id) suggest.input.setAttribute('aria-activedescendant', act.id);
        else suggest.input.removeAttribute('aria-activedescendant');
      } catch (e) {}
    }
  }

  function ensureSuggestOpen(input) {
    if (!input) return;
    if (suggest.input === input && !document.getElementById('suggestPop').hidden) { suggestPosition(); return; }
    renderSuggest(input);
  }

  function moveSuggest(delta) {
    if (!suggest.input || !suggest.items.length) return;
    var n = suggest.items.length;
    var next = suggest.moved ? suggest.index + delta : (delta > 0 ? 0 : n - 1);
    suggest.moved = true;
    highlightSuggest((next + n) % n);
  }

  function pickSuggest(idx) {
    var input = suggest.input, item = suggest.items[idx];
    if (!input || !item) return;
    var form = input.closest('form');
    if (item.fill && form) applySuggestFill(form, item.fill);
    else if (item.fill) {
      var keys = Object.keys(item.fill);
      if (keys.length) input.value = String(item.fill[keys[0]]);
    }
    closeSuggest();
    suggest.suppressFocus = true;
    try { input.focus({ preventScroll: true }); } catch (e) {}
    setTimeout(function () { suggest.suppressFocus = false; }, 60);
    if (input.type !== 'number') {
      try { var L = input.value.length; input.setSelectionRange(L, L); } catch (e) {}
    }
  }

  // Scroll / keep the popup attached to the input on resize
  window.addEventListener('scroll', function () { if (suggest.input) suggestPosition(); }, true);
  window.addEventListener('resize', function () { if (suggest.input) suggestPosition(); });

  function txFormInner(type, mode, tx, prefix) {
    var meta = TYPES[type];
    tx = tx || {};
    var method = 'cash';
    if (mode === 'edit') {
      var st = txStatus(tx);
      method = st === 'paid' ? 'cash' : st === 'pending' ? 'udhar' : 'partial';
    }
    var amountVal = mode === 'edit' ? String(tx.amount != null ? tx.amount : '') : '';
    var paidVal = 0;
    if (mode === 'edit') {
      paidVal = method === 'cash' ? tx.amount : method === 'udhar' ? 0 : tx.paid;
    }
    var specific;
    if (type === 'software') {
      specific = '<input id="' + prefix + '-specific" name="specific" class="input" list="dl-software" placeholder="Select or enter the work" value="' + esc(txSpecific(tx)) + '" required autocomplete="off">';
    } else if (type === 'repair') {
      specific = '<input id="' + prefix + '-specific" name="specific" class="input" list="dl-faults" placeholder="' + esc(meta.specificPlaceholder) + '" value="' + esc(txSpecific(tx)) + '" required autocomplete="off">';
    } else {
      specific = '<input id="' + prefix + '-specific" name="specific" class="input" placeholder="' + esc(meta.specificPlaceholder) + '" value="' + esc(txSpecific(tx)) + '" data-suggest="imei" autocomplete="off" inputmode="numeric">';
    }
    var workerId = tx.workerId || '';
    var html = '<div class="cust-hint span-4" data-cust-hint hidden></div>';
    html += fld(prefix + '-customer', 'Customer Name', '<input id="' + prefix + '-customer" name="customer" class="input" type="text" data-suggest="customer" placeholder="Customer\'s full name (will be suggested)" value="' + esc(tx.customer || '') + '" required autocomplete="off">', 'span-2');
    html += fld(prefix + '-phone', 'Customer Number', '<input id="' + prefix + '-phone" name="phone" class="input" type="tel" data-suggest="phone" placeholder="03xx-xxxxxxx (the previous number will be suggested)" value="' + esc(tx.phone || '') + '" autocomplete="off" inputmode="tel">');
    html += fld(prefix + '-date', 'Date', '<input id="' + prefix + '-date" name="date" class="input" type="date" value="' + esc(tx.date || todayISO()) + '" required>');
    html += fld(prefix + '-company', 'Mobile Company', '<input id="' + prefix + '-company" name="company" class="input" data-suggest="company" placeholder="E.g., Samsung" value="' + esc(tx.company || '') + '" required autocomplete="off">');
    html += fld(prefix + '-model', 'Model Number', '<input id="' + prefix + '-model" name="model" class="input" type="text" data-suggest="model" placeholder="E.g., A15 / iPhone 13" value="' + esc(tx.model || '') + '" required autocomplete="off">');
    html += fld(prefix + '-specific', meta.specificLabel, specific);
    html += fld(prefix + '-worker', 'Staff <small>optional</small>', '<select id="' + prefix + '-worker" name="workerId" class="input">' + workerOptionsHtml(workerId) + '</select>');
    html += fld(prefix + '-amount', (type === 'sale' ? 'Sale Price (Rs)' : type === 'software' ? 'Software Charges (Rs)' : 'Repair Charges (Rs)'), '<input id="' + prefix + '-amount" name="amount" class="input input-money" type="number" min="0" step="1" inputmode="decimal" placeholder="0" value="' + esc(amountVal) + '" data-suggest="amount" required>');
    if (type === 'repair') {
      html += fld(prefix + '-parts', 'Parts Expenses (Rs) <small>optional</small>', '<input id="' + prefix + '-parts" name="partsCost" class="input input-money" type="number" min="0" step="1" inputmode="decimal" placeholder="0" value="' + (tx.partsCost ? esc(tx.partsCost) : '') + '">');
    }
    html += fld(prefix + '-method', 'Payment', paySegHtml(method), 'span-2');
    html += fld(prefix + '-paid', 'Received (Paid Rs) <small>auto / edit</small>', '<input id="' + prefix + '-paid" name="paid" class="input input-money" type="number" min="0" step="1" inputmode="decimal" placeholder="0" value="' + esc(paidVal) + '" data-suggest="paid">');
    html += fld(prefix + '-notes', 'Notes <small>optional</small>', '<input id="' + prefix + '-notes" name="notes" class="input" type="text" placeholder="Any details or notes" value="' + esc(tx.notes || '') + '" autocomplete="off">', type === 'repair' ? 'span-3' : 'span-4');
    html += '<div class="span-4"><div class="pay-preview ok" data-pay-preview>' + icon('coins') + '<span>Total: <strong data-pv-total>Rs 0</strong></span><span>Received: <strong data-pv-paid>Rs 0</strong></span><span>Outstanding: <strong data-pv-due>Rs 0</strong></span></div></div>';
    return html;
  }

  function txFormActions(mode, type) {
    if (mode === 'edit') {
      return '<div class="form-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
        '<button type="submit" class="btn btn-primary">' + icon('check') + ' Update</button></div>';
    }
    return '<div class="form-actions"><span class="form-hint">' + icon('shield') + ' Data will be saved securely in your browser</span>' +
      '<button type="button" class="btn btn-ghost" data-action="reset-tx-form" data-form="txform-' + type + '">' + icon('refresh') + ' Clear</button>' +
      '<button type="submit" class="btn btn-primary">' + icon('check') + ' Save</button></div>';
  }

  function txEntryHtml(tx, opts) {
    opts = opts || {};
    var meta = TYPES[tx.type] || TYPES.sale;
    var st = txStatus(tx);
    var rem = txRemaining(tx);
    var worker = workerNameOf(tx.workerId, tx.workerName);
    var amountLine = st === 'paid'
      ? '<span class="ok">Paid in Full</span>'
      : 'Received ' + money(tx.paid) + ' · <span class="due">Outstanding ' + money(rem) + '</span>';
    var actions = [];
    if (rem > 0 && !opts.noPay) {
      actions.push('<button type="button" class="btn btn-success btn-xs" data-action="pay-tx" data-id="' + esc(tx.id) + '">' + icon('banknote') + ' Received</button>');
    }
    if (!opts.noPrint) {
      actions.push('<button type="button" class="icon-btn" title="Print Receipt" aria-label="Print Receipt" data-action="print-tx" data-id="' + esc(tx.id) + '">' + icon('printer') + '</button>');
    }
    if (!opts.noEdit) {
      actions.push('<button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-action="edit-tx" data-id="' + esc(tx.id) + '">' + icon('edit') + '</button>');
    }
    if (!opts.noDelete) {
      actions.push('<button type="button" class="icon-btn danger" title="Delete" aria-label="Delete" data-action="delete-tx" data-id="' + esc(tx.id) + '">' + icon('trash') + '</button>');
    }
    var device = [tx.company, tx.model].filter(Boolean).join(' ');
    var detail = txDetailLabel(tx);
    var metaParts = [statusPill(tx)];
    metaParts.push('<span class="chip">' + icon('receipt') + esc(tx.no || '') + '</span>');
    metaParts.push('<span class="chip">' + icon('calendar') + esc(fmtDate(tx.date)) + '</span>');
    if (worker) metaParts.push('<span class="chip">' + icon('user') + '<b>' + esc(worker) + '</b></span>');
    if (tx.type === 'repair' && tx.partsCost > 0) metaParts.push('<span class="chip">' + icon('wrench') + 'Parts ' + esc(money(tx.partsCost)) + '</span>');
    return '<article class="entry">' +
      '<div class="entry-ico t-' + tx.type + '">' + icon(meta.icon) + '</div>' +
      '<div class="entry-main">' +
        '<div class="entry-title"><span class="cust">' + esc(tx.customer || 'Customer') + '</span>' +
          (tx.phone ? '<span class="entry-phone">' + icon('phone') + esc(tx.phone) + '</span>' : '') + '</div>' +
        '<div class="entry-line"><b>' + esc(device || '—') + '</b> · ' + esc(detail) + '</div>' +
        '<div class="entry-meta">' + metaParts.join('') + '</div>' +
        (tx.notes ? '<div class="entry-note">Note: ' + esc(tx.notes) + '</div>' : '') +
      '</div>' +
      '<div class="entry-side">' +
        '<div class="entry-amounts"><div class="entry-amount">' + esc(money(tx.amount)) + '</div><div class="entry-sub">' + amountLine + '</div></div>' +
        '<div class="entry-actions">' + actions.join('') + '</div>' +
      '</div>' +
    '</article>';
  }

  function sortTxDesc(list) {
    return list.slice().sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }

  // ============================================================
  // 7. DASHBOARD VIEW
  // ============================================================
  function dashTilesHtml(t) {
    var pc = pendingCount();
    var bkReady = 0, bkComing = 0;
    db.bookings.forEach(function (b) { if (b.status === 'ready') bkReady++; else if (b.status === 'coming') bkComing++; });
    var keeperPending = 0;
    db.shopkeepers.forEach(function (k) { keeperPending = round2(keeperPending + keeperSummary(k).pending); });
    function tile(href, cls, ic, title, sub, badge) {
      return '<a class="quick-tile" href="' + href + '">' +
        '<span class="qt-ico entry-ico ' + cls + '">' + icon(ic) + '</span>' +
        '<span class="qt-text"><span class="qt-title">' + esc(title) + (badge ? ' <span class="qt-badge">' + esc(badge) + '</span>' : '') + '</span>' +
        '<span class="qt-sub">' + esc(sub) + '</span></span></a>';
    }
    var tiles = [
      tile('#total', 't-total', 'coins', 'Total Ledger', 'Combined total of all'),
      tile('#sale', 't-sale', 'smartphone', 'Mobile Sale', (t.saleN || 0) + ' entries · ' + money(t.sale)),
      tile('#trade', 't-purchase', 'arrowUpRight', 'Purchase & Sale', db.devicePurchases.length + (db.devicePurchases.length === 1 ? ' purchase' : ' purchases') + ' · ' + db.deviceSales.length + (db.deviceSales.length === 1 ? ' sale' : ' sales')),
      tile('#software', 't-software', 'cpu', 'Software', (t.softwareN || 0) + ' entries · ' + money(t.software)),
      tile('#repair', 't-repair', 'wrench', 'Repairing', (t.repairN || 0) + ' entries · ' + money(t.repair)),
      tile('#booking', 't-booking', 'calendar', 'Booking', db.bookings.length + ' bookings' + (bkReady ? ' · ' + bkReady + ' Ready' : bkComing ? ' · ' + bkComing + ' Coming' : '')),
      tile('#udhar', 't-udhar', 'wallet', 'Outstanding / Credit', money(t.pending), pc ? String(pc) : ''),
      tile('#expense', 't-expense', 'shoppingBag', 'Expenses', (t.expenseN || 0) + ' entries · ' + money(t.expense)),
      tile('#workers', 't-worker', 'users', 'Staff / Technician', db.workers.length + ' staff · ' + money(t.workerPay)),
      tile('#shopkeeper', 't-shopkeeper', 'store', 'Store Keeper', db.shopkeepers.length + ' keepers · Pending ' + money(keeperPending)),
      tile('#icloud', 't-icloud', 'cloud', 'iCloud ID', db.icloud.length + ' IDs saved'),
      tile('#backup', 't-total', 'database', 'Backup', 'Backup, restore and settings')
    ].join('');
    return '<div class="card card-pad dash-tiles-card">' +
      '<div class="card-head"><div><h3 class="card-title">' + icon('clipboard') + 'All Options — In One Place</h3>' +
      '<p class="card-sub">Open Total, Bookings, Credit, Expenses, and all other accounts instantly from here.</p></div>' +
      '<button type="button" class="btn btn-ghost btn-xs" data-action="quick-add">' + icon('plus') + ' New Entry</button></div>' +
      '<div class="quick-tiles">' + tiles + '</div>' +
    '</div>';
  }

  function renderDashboard() {
    var t = totals();
    var td = todayTotals();
    var all = sortTxDesc(allTx());
    var recent = all.slice(0, 4);
    var pendingTop = all.filter(function (x) { return txRemaining(x) > 0; })
      .sort(function (a, b) { return txRemaining(b) - txRemaining(a); }).slice(0, 4);
    var bkSorted = db.bookings.slice().sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
    var bkComing = 0, bkReady = 0;
    db.bookings.forEach(function (b) { if (b.status === 'coming') bkComing++; else if (b.status === 'ready') bkReady++; });
    var txCount = all.length;

    // Last 7 days chart (oldest -> today)
    var days = [];
    var maxDay = 1;
    for (var i = 6; i >= 0; i--) {
      var iso = addDaysISO(todayISO(), -i);
      var sum = 0;
      allTx().forEach(function (x) { if (x.date === iso) sum = round2(sum + x.amount); });
      if (sum > maxDay) maxDay = sum;
      var p = iso.split('-').map(Number);
      var dow = new Date(p[0], p[1] - 1, p[2]).getDay();
      days.push({ iso: iso, sum: sum, label: i === 0 ? 'Today' : DAYS[dow], today: i === 0 });
    }
    var chartHtml = days.map(function (d) {
      var h = d.sum > 0 ? Math.max(6, Math.round((d.sum / maxDay) * 100)) : 3;
      return '<div class="chart-col' + (d.today ? ' today' : '') + '" title="' + esc(fmtDate(d.iso) + ' — ' + money(d.sum)) + '">' +
        '<div class="chart-track"><div class="chart-bar" style="height:' + h + '%">' + (d.sum > 0 ? '<span class="chart-val">' + esc(compactNum(d.sum)) + '</span>' : '') + '</div></div>' +
        '<div class="chart-day">' + esc(d.label) + '</div></div>';
    }).join('');

    function breakRow(type) {
      var meta = TYPES[type];
      var amt = t[type] || 0;
      var pct = t.bill > 0 ? Math.max(2, Math.round((amt / t.bill) * 100)) : 0;
      var colors = { sale: '#22d3ee', software: '#a78bfa', repair: '#fbbf24' };
      return '<a class="break-row" href="#' + type + '">' +
        '<span class="break-ico entry-ico t-' + type + '">' + icon(meta.icon) + '</span>' +
        '<span class="break-info"><span class="break-name"><span>' + esc(meta.label) + '</span><em>' + (t[type + 'N'] || 0) + ' entries · ' + pct + '%</em></span>' +
        '<span class="break-bar"><i style="width:' + pct + '%;background:' + colors[type] + '"></i></span></span>' +
        '<span class="break-amt">' + esc(money(amt)) + '</span>' + icon('chevronRight', 'break-chev') + '</a>';
    }

    var statsHtml =
      statCard('cyan', 'receipt', 'Total Bill', money(t.bill), txCount + ' total entries') +
      statCard('green', 'banknote', 'Cash Received (Paid)', money(t.paid), 'Cash actually received') +
      statCard('amber', 'wallet', 'Outstanding (Pending)', money(t.pending), pendingCount() + ' outstanding on entries') +
      statCard('rose', 'shoppingBag', 'Total Expense', money(t.expense), t.expenseN + ' Record Expenses') +
      statCard('violet', 'users', 'Paid to Staff', money(t.workerPay), db.workers.length + ' Staff / Technician · ' + t.workerPayN + ' payments') +
      statCard('blue', 'trendingUp', 'Net Cash', money(t.net), 'Received - Expenses (including staff salaries)');

    var html = '<section class="view">' +
      viewHead('LEDGER OVERVIEW', 'Welcome',
        db.settings.shopName + ' — complete ledger at a glance: bills, received payments, outstanding credit, expenses, and staff accounts.',
        '<span class="chip" style="padding:8px 12px">' + icon('calendar') + '<b>' + esc(fmtDateLong(todayISO())) + '</b></span>' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="quick-add">' + icon('plus') + ' New Entry</button>') +
      '<div id="accessNoticeArea">' + accessNoticeHtml() + '</div>' +
      dashTilesHtml(t) +
      '<div class="stats-grid" style="margin-top:16px">' + statsHtml + '</div>' +
      '<div class="card today-card">' +
        '<span class="today-tag">' + icon('clock') + 'Today\'s Ledger</span>' +
        '<div class="today-items">' +
          '<div class="today-item t-bill"><span>Today\'s Bill</span><strong>' + esc(money(td.bill)) + '</strong></div>' +
          '<div class="today-item t-cash"><span>Cash Received</span><strong>' + esc(money(td.paid)) + '</strong></div>' +
          '<div class="today-item t-udhar"><span>New Credit</span><strong>' + esc(money(td.pending)) + '</strong></div>' +
          '<div class="today-item t-exp"><span>Today\'s Expense</span><strong>' + esc(money(td.expense)) + '</strong></div>' +
          '<div class="today-item t-exp"><span>Paid to Staff</span><strong>' + esc(money(td.workerPay)) + '</strong></div>' +
        '</div>' +
      '</div>' +
      '<div class="dash-grid">' +
        '<div class="dash-col">' +
          '<div class="card card-pad">' +
            '<div class="card-head"><div><h3 class="card-title">' + icon('trendingUp') + 'Last 7 Days Bills</h3><p class="card-sub">Daily total bills (Sales + Software + Repairs)</p></div>' +
            '<span class="chip">Max: <b>' + esc(money(maxDay === 1 && days.every(function (d) { return d.sum === 0; }) ? 0 : maxDay)) + '</b></span></div>' +
            '<div class="chart">' + chartHtml + '</div>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<div class="card-head"><div><h3 class="card-title">' + icon('clipboard') + 'Work Details</h3><p class="card-sub">Separate accounts for Mobile Sales, Software, and Repairs</p></div></div>' +
            '<div class="break-list">' + breakRow('sale') + breakRow('software') + breakRow('repair') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="dash-col">' +
          '<div class="card card-pad">' +
            '<div class="card-head"><div><h3 class="card-title">' + icon('clock') + 'Recent Entries</h3><p class="card-sub">Aakhri ' + recent.length + ' entries</p></div>' +
            '<button type="button" class="btn btn-ghost btn-xs" data-action="quick-add">' + icon('plus') + ' New</button></div>' +
            (recent.length
              ? '<div class="entry-list compact">' + recent.map(function (x) { return txEntryHtml(x, { noEdit: true, noDelete: true }); }).join('') + '</div>'
              : emptyState('receipt', 'There are no entries yet', 'Click "New Entry" to add your first bill or service.')) +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('wallet') + 'Outstanding Customers</h3><p class="card-sub">Customers with the highest outstanding balance — immediately upon receiving payment "Received" click</p></div>' +
        (pendingTop.length ? '<a class="btn btn-ghost btn-xs" href="#udhar">View All ' + icon('arrowRight') + '</a>' : '') + '</div>' +
        (pendingTop.length
          ? '<div class="entry-list compact">' + pendingTop.map(function (x) {
              return '<article class="entry"><div class="entry-ico t-' + x.type + '">' + icon(TYPES[x.type].icon) + '</div>' +
                '<div class="entry-main"><div class="entry-title"><span class="cust">' + esc(x.customer || 'Customer') + '</span>' +
                (x.phone ? '<span class="entry-phone">' + icon('phone') + esc(x.phone) + '</span>' : '') + '</div>' +
                '<div class="entry-line">' + esc([x.company, x.model].filter(Boolean).join(' ') + ' · ' + (x.no || '') + ' · ' + fmtDate(x.date)) + '</div>' +
                '<div class="entry-meta"><span class="pill pill-pending">Outstanding ' + esc(money(txRemaining(x))) + '</span><span class="chip">Total ' + esc(money(x.amount)) + '</span><span class="chip">Received ' + esc(money(x.paid)) + '</span></div></div>' +
                '<div class="entry-side"><div class="entry-amounts"><div class="entry-amount" style="color:#fde68a">' + esc(money(txRemaining(x))) + '</div><div class="entry-sub">Outstanding</div></div>' +
                '<div class="entry-actions"><button type="button" class="btn btn-success btn-xs" data-action="pay-tx" data-id="' + esc(x.id) + '">' + icon('banknote') + ' Received</button></div></div></article>';
            }).join('') + '</div>'
          : emptyState('shield', 'No outstanding credit', 'All customers have settled their payments.')) +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('calendar') + 'Customer Bookings</h3><p class="card-sub">' +
          (db.bookings.length
            ? bkComing + ' Coming Soon · ' + bkReady + ' Ready — notify the customer. All customer numbers are also available in one place in the Booking tab.'
            : 'Book services such as iPhone Bypass (Coming Soon) and all customer numbers in one place.') +
        '</p></div><a class="btn btn-ghost btn-xs" href="#booking">' + (db.bookings.length ? 'View Bookings' : 'Create Booking') + ' ' + icon('arrowRight') + '</a></div>' +
        (bkSorted.length
          ? '<div class="entry-list compact">' + bkSorted.slice(0, 3).map(function (b) {
              var st = bookingStatusMeta(b.status);
              return '<article class="entry"><div class="entry-ico t-booking">' + icon('calendar') + '</div>' +
                '<div class="entry-main"><div class="entry-title"><span class="cust">' + esc(b.name || 'Customer') + '</span><span class="pill ' + st.cls + '">' + esc(st.label) + '</span></div>' +
                '<div class="entry-line">' + esc([b.model, b.service].filter(Boolean).join(' · ') || 'Booking') + '</div>' +
                '<div class="entry-meta">' + (b.phone ? '<span class="chip">' + icon('phone') + esc(b.phone) + '</span>' : '') +
                  '<span class="chip">' + icon('calendar') + esc(fmtDate(b.date)) + '</span>' + (b.no ? '<span class="chip">' + icon('receipt') + '<b>' + esc(b.no) + '</b></span>' : '') + '</div></div>' +
                '<div class="entry-side"><div class="entry-actions"><button type="button" class="btn btn-wa btn-xs" data-action="booking-wa" data-id="' + esc(b.id) + '">' + icon('wa') + ' WhatsApp</button></div></div></article>';
            }).join('') + '</div>'
          : emptyState('calendar', 'No bookings yet', 'Open the Booking tab and enter the customer\'s name, number, model and service (such as iPhone Bypass) to record the booking.')) +
      '</div>' +
    '</section>';
    return html;
  }

  function statCard(accent, iconName, label, value, note) {
    return '<div class="stat-card acc-' + accent + '"><div class="stat-top"><span class="stat-label">' + esc(label) + '</span>' +
      '<span class="stat-ico">' + icon(iconName) + '</span></div>' +
      '<div class="stat-value">' + esc(value) + '</div><div class="stat-note">' + esc(note) + '</div></div>';
  }

  // ============================================================
  // 7.5 TOTAL VIEW — Sale + Software + Repairing + sab ka combined total
  // ============================================================
  function filteredTotalTx() {
    var f = state.filters.total;
    var q = String(f.q || '').trim().toLowerCase();
    var digits = q ? normPhone(q) : '';
    return sortTxDesc(allTx().filter(function (tx) {
      if (f.type !== 'all' && tx.type !== f.type) return false;
      if (f.status !== 'all' && txStatus(tx) !== f.status) return false;
      if (f.period !== 'all' && !inPeriod(tx.date, f.period)) return false;
      if (!q) return true;
      if (matchesTx(tx, q)) return true;
      if (digits && normPhone(tx.phone).indexOf(digits) !== -1) return true;
      return false;
    }));
  }
  function totalListAreaHtml() {
    var list = filteredTotalTx();
    var all = allTx();
    if (!all.length) {
      return emptyState('receipt', 'There are no entries yet', 'Mobile Sale, Add your first entry in Software or Repairing — the combined total of all will appear here together.');
    }
    var tot = 0, paid = 0, due = 0;
    list.forEach(function (t) { tot = round2(tot + t.amount); paid = round2(paid + t.paid); due = round2(due + txRemaining(t)); });
    var summary = '<div class="list-summary">' +
      '<span class="chip">Entries: <b>' + list.length + '</b></span>' +
      '<span class="chip">Total: <b>' + esc(money(tot)) + '</b></span>' +
      '<span class="chip">Received: <b style="color:#6ee7b7">' + esc(money(paid)) + '</b></span>' +
      '<span class="chip">Outstanding: <b style="color:#fda4af">' + esc(money(due)) + '</b></span>' +
      '</div>';
    if (!list.length) return summary + emptyState('search', 'No matching entry found', 'Search, type, Change the status or time filter and try again.');
    return summary + '<div class="entry-list">' + list.map(function (tx) { return txEntryHtml(tx); }).join('') + '</div>';
  }
  function renderTotalView() {
    var t = totals();
    var f = state.filters.total;
    var typeOpts = [{ v: 'all', l: 'All Types' }, { v: 'sale', l: 'Mobile Sale' }, { v: 'software', l: 'Software' }, { v: 'repair', l: 'Repairing' }];
    var statusOpts = [{ v: 'all', l: 'All Statuses' }, { v: 'paid', l: 'Paid' }, { v: 'partial', l: 'Partial' }, { v: 'pending', l: 'Credit (Pending)' }];
    var periodOpts = PERIODS.map(function (p) { return { v: p.v, l: p.l === 'All Time' ? 'All Times' : p.l }; });
    var bkReady = 0, bkComing = 0;
    db.bookings.forEach(function (b) { if (b.status === 'ready') bkReady++; else if (b.status === 'coming') bkComing++; });
    var keeperPending = 0;
    db.shopkeepers.forEach(function (k) { keeperPending = round2(keeperPending + keeperSummary(k).pending); });
    var salePaid = 0;
    db.sales.forEach(function (x) { salePaid = round2(salePaid + toNum(x.paid)); });

    function sumRow(href, cls, ic, label, val, note) {
      return '<a class="sum-row" href="' + href + '">' +
        '<span class="sum-ico entry-ico ' + cls + '">' + icon(ic) + '</span>' +
        '<span class="sum-main"><b>' + esc(label) + '</b><small>' + esc(note) + '</small></span>' +
        '<strong class="sum-val">' + esc(val) + '</strong>' + icon('chevronRight', 'sum-chev') + '</a>';
    }
    var sumRows =
      sumRow('#sale', 't-sale', 'smartphone', 'Mobile Sale', money(t.sale), (t.saleN || 0) + ' entries · ' + money(Math.max(0, t.sale - salePaid)) + ' outstanding') +
      sumRow('#software', 't-software', 'cpu', 'Software Accounts', money(t.software), (t.softwareN || 0) + ' entries') +
      sumRow('#repair', 't-repair', 'wrench', 'Repair Accounts', money(t.repair), (t.repairN || 0) + ' entries') +
      sumRow('#booking', 't-booking', 'calendar', 'Booking', String(db.bookings.length), bkComing + ' coming soon · ' + bkReady + ' ready') +
    sumRow('#udhar', 't-udhar', 'wallet', 'Outstanding / Credit', money(t.pending), pendingCount() + ' pending entries') +
      sumRow('#expense', 't-expense', 'shoppingBag', 'Expenses', money(t.expense), (t.expenseN || 0) + ' expenses') +
      sumRow('#workers', 't-worker', 'users', 'Staff / Technician', money(t.workerPay), db.workers.length + ' staff · ' + (t.workerPayN || 0) + ' payments') +
      sumRow('#shopkeeper', 't-shopkeeper', 'store', 'Store Keeper', money(keeperPending), db.shopkeepers.length + ' keepers · pending') +
      sumRow('#icloud', 't-icloud', 'cloud', 'iCloud ID', String(db.icloud.length), 'saved IDs');

    return '<section class="view">' +
      viewHead('TOTAL LEDGER', 'Total of All - At a Glance',
        'Mobile Sale, Software, Repair, Booking, Credit, Expenses, Staff / Technician, and Store Keeper - everything in one place. All entries are listed below.',
        '<button type="button" class="btn btn-ghost btn-sm" data-action="print-report">' + icon('printer') + ' Report Print</button>' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="quick-add">' + icon('plus') + ' New Entry</button>') +
      '<div class="stats-grid">' +
        statCard('cyan', 'receipt', 'Total Bill', money(t.bill), ((t.saleN || 0) + (t.softwareN || 0) + (t.repairN || 0)) + ' entries') +
        statCard('green', 'banknote', 'Received (Paid)', money(t.paid), 'Cash + partial received') +
        statCard('amber', 'wallet', 'Outstanding (Pending)', money(t.pending), pendingCount() + ' outstanding on entries') +
        statCard('rose', 'shoppingBag', 'Total Expenses', money(t.expense), (t.expenseN || 0) + ' expenses') +
        statCard('violet', 'users', 'Paid to Staff', money(t.workerPay), db.workers.length + ' staff') +
        statCard('blue', 'trendingUp', 'Net Cash', money(t.net), 'Received − Expenses') +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('coins') + 'Total of All Modules</h3><p class="card-sub">Total, entries, and pending for every account — click a row to open its page.</p></div></div>' +
        '<div class="sum-rows">' + sumRows + '</div>' +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('clipboard') + 'All Entries (Sale + Software + Repairing)</h3><p class="card-sub">Search, filter by type / status / time, and print receipts.</p></div></div>' +
        '<div class="list-toolbar">' +
          '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="Search: naam, number, model, bill no..." aria-label="Total search" data-filter-view="total" data-filter-key="q" value="' + esc(f.q) + '"></div>' +
          '<select class="input" aria-label="Type filter" data-filter-view="total" data-filter-key="type">' + optionsHtml(typeOpts, f.type) + '</select>' +
          '<select class="input" aria-label="Status filter" data-filter-view="total" data-filter-key="status">' + optionsHtml(statusOpts, f.status) + '</select>' +
          '<select class="input" aria-label="Period filter" data-filter-view="total" data-filter-key="period">' + optionsHtml(periodOpts, f.period) + '</select>' +
        '</div>' +
        '<div id="totalListArea">' + totalListAreaHtml() + '</div>' +
      '</div>' +
    '</section>';
  }

  // ============================================================
  // 8. TRANSACTION VIEWS (Mobile Sale / Software / Repairing)
  // ============================================================
  function matchesTx(tx, q) {
    if (!q) return true;
    var s = String(q).trim().toLowerCase();
    if (!s) return true;
    var digits = normPhone(q);
    var hay = [tx.customer, tx.phone, tx.company, tx.model, tx.no, tx.notes, tx.work, tx.fault, tx.imei, workerNameOf(tx.workerId, tx.workerName)].join(' ').toLowerCase();
    if (hay.indexOf(s) !== -1) return true;
    if (digits && normPhone(tx.phone).indexOf(digits) !== -1) return true;
    return false;
  }

  function filteredTx(type) {
    var f = state.filters[type];
    return sortTxDesc(txList(type).filter(function (tx) {
      if (!matchesTx(tx, f.q)) return false;
      if (f.status !== 'all' && txStatus(tx) !== f.status) return false;
      if (f.period !== 'all' && !inPeriod(tx.date, f.period)) return false;
      if (f.worker !== 'all') {
        if (f.worker === 'none') { if (tx.workerId) return false; }
        else if (tx.workerId !== f.worker) return false;
      }
      return true;
    }));
  }

  function optionsHtml(list, selected) {
    return list.map(function (o) {
      return '<option value="' + esc(o.v) + '"' + (String(o.v) === String(selected) ? ' selected' : '') + '>' + esc(o.l) + '</option>';
    }).join('');
  }

  function txListAreaHtml(type) {
    var meta = TYPES[type];
    var all = txList(type);
    var list = filteredTx(type);
    if (!all.length) {
      return emptyState(meta.icon, 'Currently no ' + meta.short + ' no entry', 'Add your first entry using the form above — data will be saved in the browser immediately.');
    }
    var tot = 0, paid = 0, due = 0;
    list.forEach(function (t) { tot = round2(tot + t.amount); paid = round2(paid + t.paid); due = round2(due + txRemaining(t)); });
    var summary = '<div class="list-summary">' +
      '<span class="chip">Entries: <b>' + list.length + '</b></span>' +
      '<span class="chip">Total: <b>' + esc(money(tot)) + '</b></span>' +
      '<span class="chip">Received: <b style="color:#6ee7b7">' + esc(money(paid)) + '</b></span>' +
      '<span class="chip">Outstanding: <b style="color:#fda4af">' + esc(money(due)) + '</b></span>' +
      '</div>';
    if (!list.length) {
      return summary + emptyState('search', 'No matching entry found', 'Change the search or filter and try again.');
    }
    return summary + '<div class="entry-list">' + list.map(function (tx) { return txEntryHtml(tx); }).join('') + '</div>';
  }

  function renderTxView(type) {
    var meta = TYPES[type];
    var f = state.filters[type];
    var statusOpts = [{ v: 'all', l: 'All Statuses' }, { v: 'paid', l: 'Paid' }, { v: 'partial', l: 'Partial' }, { v: 'pending', l: 'Credit (Pending)' }];
    var periodOpts = PERIODS.map(function (p) { return { v: p.v, l: p.l === 'All Time' ? 'All Times' : p.l }; });
    var workerOpts = [{ v: 'all', l: 'All Staff' }].concat(db.workers.map(function (w) { return { v: w.id, l: w.name }; }));
    if (allTx().some(function (t) { return !t.workerId; })) workerOpts.push({ v: 'none', l: 'Without Staff' });

    var addPrefix = type;
    var html = '<section class="view">' +
      datalistsHtml() +
      viewHead(meta.eyebrow, meta.title, meta.sub,
        '<span class="chip" style="padding:8px 12px">' + icon('lock') + 'Auto-saved in browser</span>') +
      '<div class="card card-pad">' +
        '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico ' + meta.formIcon + '">' + icon(meta.icon) + '</span>' +
        '<div><h3 class="card-title">' + esc(meta.formTitle) + '</h3><p class="card-sub">Fields marked with an asterisk (*) are required — the rest are optional.</p></div></div></div>' +
        '<form id="txform-' + type + '" data-tx-form data-type="' + type + '" data-mode="add" data-prefix="' + addPrefix + '" autocomplete="off">' +
          '<div class="form-grid">' + txFormInner(type, 'add', null, addPrefix) + '</div>' +
          txFormActions('add', type) +
        '</form>' +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('clipboard') + 'All ' + esc(meta.label) + ' Entries</h3>' +
        '<p class="card-sub">Search, apply filters, print receipts, or collect outstanding payments.</p></div></div>' +
        '<div class="list-toolbar">' +
          '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="Search: naam, number, model, bill no..." aria-label="Search" data-filter-view="' + type + '" data-filter-key="q" value="' + esc(f.q) + '"></div>' +
          '<select class="input" aria-label="Status filter" data-filter-view="' + type + '" data-filter-key="status">' + optionsHtml(statusOpts, f.status) + '</select>' +
          '<select class="input" aria-label="Period filter" data-filter-view="' + type + '" data-filter-key="period">' + optionsHtml(periodOpts, f.period) + '</select>' +
          '<select class="input" aria-label="Worker filter" data-filter-view="' + type + '" data-filter-key="worker">' + optionsHtml(workerOpts, f.worker) + '</select>' +
        '</div>' +
        '<div id="txListArea">' + txListAreaHtml(type) + '</div>' +
      '</div>' +
    '</section>';
    return html;
  }

  // ============================================================
  // 8.5 BOOKING VIEW (iPhone Bypass — Coming Soon waghera)
  // ============================================================
  function findBooking(id) { return db.bookings.find(function (b) { return b.id === id; }) || null; }
  function bookingStatusMeta(status) {
    var found = BOOKING_STATUSES.find(function (s) { return s.v === status; }) || BOOKING_STATUSES[0];
    var cls = { coming: 'pill-coming', ready: 'pill-ready', contacted: 'pill-info', done: 'pill-done', cancelled: 'pill-cancel' };
    return { v: found.v, label: found.l, cls: cls[found.v] || 'pill-coming' };
  }
  function nextBookingNo() {
    var n = Math.max(1000, parseInt(db.counters.booking, 10) || 1000) + 1;
    db.counters.booking = n;
    return 'BK-' + n;
  }
  function bookingFormInner(prefix, b) {
    b = b || {};
    var statusOpts = BOOKING_STATUSES.map(function (s) { return { v: s.v, l: s.l }; });
    return '<div class="cust-hint span-4" data-cust-hint hidden></div>' +
      fld(prefix + '-name', 'Customer Name', '<input id="' + prefix + '-name" name="name" class="input" type="text" data-suggest="customer" placeholder="Customer\'s full name (will be suggested)" value="' + esc(b.name || '') + '" autocomplete="off">', 'span-2') +
      fld(prefix + '-phone', 'Customer Number', '<input id="' + prefix + '-phone" name="phone" class="input" type="tel" data-suggest="phone" placeholder="03xx-xxxxxxx (the previous number will be suggested)" value="' + esc(b.phone || '') + '" inputmode="tel" autocomplete="off">', 'span-2') +
      fld(prefix + '-model', 'Mobile Model Number', '<input id="' + prefix + '-model" name="model" class="input" type="text" data-suggest="model" placeholder="E.g., iPhone 13 / A15 (will be suggested)" value="' + esc(b.model || '') + '" autocomplete="off">', 'span-2') +
      fld(prefix + '-service', 'Service', '<input id="' + prefix + '-service" name="service" class="input" type="text" data-suggest="service" placeholder="E.g., iPhone Bypass" value="' + esc(b.service || 'iPhone Bypass') + '" autocomplete="off">', 'span-2') +
      fld(prefix + '-status', 'Booking Status', '<select id="' + prefix + '-status" name="status" class="input">' + optionsHtml(statusOpts, b.status || 'coming') + '</select>') +
      fld(prefix + '-date', 'Booking Date', '<input id="' + prefix + '-date" name="date" class="input" type="date" value="' + esc(b.date || todayISO()) + '">') +
      fld(prefix + '-ready', 'Ready / Wapsi Date <small>optional</small>', '<input id="' + prefix + '-ready" name="readyDate" class="input" type="date" value="' + esc(b.readyDate || '') + '">', 'span-2') +
      fld(prefix + '-notes', 'Notes <small>optional</small>', '<input id="' + prefix + '-notes" name="notes" class="input" type="text" placeholder="E.g., waiting for parts / to call the customer" value="' + esc(b.notes || '') + '" autocomplete="off">', 'span-4');
  }
  function filteredBookings() {
    var f = state.filters.booking;
    var q = String(f.q || '').trim().toLowerCase();
    var digits = q ? normPhone(q) : '';
    return db.bookings.filter(function (b) {
      if (f.status !== 'all' && b.status !== f.status) return false;
      if (!q) return true;
      var hay = [b.name, b.phone, b.model, b.service, b.no, b.notes, bookingStatusMeta(b.status).label, fmtDate(b.date), b.readyDate ? fmtDate(b.readyDate) : ''].join(' ').toLowerCase();
      if (hay.indexOf(q) !== -1) return true;
      if (digits && normPhone(b.phone).indexOf(digits) !== -1) return true;
      return false;
    }).sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }
  function bookingEntryHtml(b) {
    var st = bookingStatusMeta(b.status);
    var actions = '';
    if (b.status === 'coming') {
      actions += '<button type="button" class="btn btn-success btn-xs" data-action="booking-ready" data-id="' + esc(b.id) + '" title="Work is ready - mark it Ready and open WhatsApp">' + icon('checkCircle') + ' Ready?</button>';
    }
    actions += '<button type="button" class="btn btn-wa btn-xs" data-action="booking-wa" data-id="' + esc(b.id) + '">' + icon('wa') + ' WhatsApp</button>';
    actions += '<button type="button" class="icon-btn" title="Edit Booking" aria-label="Edit" data-action="edit-booking" data-id="' + esc(b.id) + '">' + icon('edit') + '</button>';
    actions += '<button type="button" class="icon-btn danger" title="Delete Booking" aria-label="Delete" data-action="delete-booking" data-id="' + esc(b.id) + '">' + icon('trash') + '</button>';
    return '<article class="entry booking-entry" data-entry-id="' + esc(b.id) + '">' +
      '<div class="entry-ico t-booking">' + icon('calendar') + '</div>' +
      '<div class="entry-main">' +
        '<div class="entry-title"><span class="cust">' + esc(b.name || 'Customer') + '</span><span class="pill ' + st.cls + '">' + esc(st.label) + '</span></div>' +
        '<div class="entry-line"><b>' + esc(b.model || 'Model not entered') + '</b> · ' + esc(b.service || 'Other') + '</div>' +
        '<div class="entry-meta">' +
          (b.phone ? '<span class="chip">' + icon('phone') + esc(b.phone) + '</span>' : '<span class="chip">' + icon('phone') + 'No Number</span>') +
          (b.no ? '<span class="chip">' + icon('receipt') + '<b>' + esc(b.no) + '</b></span>' : '') +
          '<span class="chip">' + icon('calendar') + 'Booking: ' + esc(fmtDate(b.date)) + '</span>' +
          (b.readyDate ? '<span class="chip">' + icon('clock') + 'Ready: ' + esc(fmtDate(b.readyDate)) + '</span>' : '') +
        '</div>' +
        (b.notes ? '<div class="entry-note">Note: ' + esc(b.notes) + '</div>' : '') +
      '</div>' +
      '<div class="entry-side"><div class="entry-actions">' + actions + '</div></div>' +
    '</article>';
  }
  function bookingListAreaHtml() {
    if (!db.bookings.length) {
      return emptyState('calendar', 'There are no bookings yet', 'Enter the customer name, number, model, and service using the form above (such as iPhone Bypass) to record a booking - you can keep the status as "Coming Soon" until the work is ready.');
    }
    var list = filteredBookings();
    var coming = 0, ready = 0, done = 0;
    list.forEach(function (b) {
      if (b.status === 'coming') coming++;
      else if (b.status === 'ready') ready++;
      else if (b.status === 'done') done++;
    });
    var summary = '<div class="list-summary">' +
      '<span class="chip">Bookings: <b>' + list.length + '</b></span>' +
      '<span class="chip">Coming Soon: <b style="color:#fde68a">' + coming + '</b></span>' +
      '<span class="chip">Ready: <b style="color:#6ee7b7">' + ready + '</b></span>' +
      (done ? '<span class="chip">Completed: <b>' + done + '</b></span>' : '') +
      '</div>';
    if (!list.length) return summary + emptyState('search', 'No matching booking found', 'Change the search or status filter and try again.');
    return summary + '<div class="entry-list">' + list.map(bookingEntryHtml).join('') + '</div>';
  }

  // All customer numbers in one place (tx + bookings + iCloud) — WhatsApp / Call ke liye
  function customerDirectory(query) {
    var recs = [];
    allTx().forEach(function (t) {
      recs.push({
        name: t.customer || '', phone: t.phone || '', date: t.date || '', createdAt: t.createdAt || '', kind: 'tx',
        pending: txRemaining(t), service: t.work || t.fault || '', model: [t.company, t.model].filter(Boolean).join(' ')
      });
    });
    db.bookings.forEach(function (b) {
      recs.push({ name: b.name || '', phone: b.phone || '', date: b.date || '', createdAt: b.createdAt || '', kind: 'booking', pending: 0, service: b.service || '', model: b.model || '' });
    });
    db.icloud.forEach(function (r) {
      recs.push({
        name: r.label || r.username || 'iCloud Customer', phone: r.phone || '',
        date: r.createdAt ? String(r.createdAt).slice(0, 10) : '', createdAt: r.createdAt || '',
        kind: 'icloud', pending: 0, service: 'iCloud ID', model: ''
      });
    });
    recs.sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
    var map = {}, groups = [];
    recs.forEach(function (r) {
      var digits = normPhone(r.phone);
      var name = String(r.name || '').trim();
      if (!digits && !name) return;
      var key = digits ? ('p:' + digits) : ('n:' + normName(name));
      var g = map[key];
      if (!g) {
        g = map[key] = { key: key, name: '', phone: '', lastDate: '', txCount: 0, bookingCount: 0, icloudCount: 0, pending: 0, models: [], services: [] };
        groups.push(g);
      }
      if (!g.name && name) g.name = name;
      if (!g.phone && r.phone) g.phone = r.phone;
      if (!g.lastDate && r.date) g.lastDate = r.date;
      if (r.kind === 'booking') g.bookingCount++;
      else if (r.kind === 'icloud') g.icloudCount++;
      else { g.txCount++; g.pending = round2(g.pending + r.pending); }
      if (r.model && g.models.indexOf(r.model) === -1 && g.models.length < 4) g.models.push(r.model);
      if (r.service && g.services.indexOf(r.service) === -1 && g.services.length < 4) g.services.push(r.service);
    });
    groups.sort(function (a, b) {
      return String(b.lastDate || '').localeCompare(String(a.lastDate || '')) || String(a.name || '').localeCompare(String(b.name || ''));
    });
    var q = String(query == null ? '' : query).trim().toLowerCase();
    if (!q) return groups;
    var digitsQ = normPhone(query);
    return groups.filter(function (g) {
      var hay = [g.name, g.phone, g.models.join(' '), g.services.join(' ')].join(' ').toLowerCase();
      if (hay.indexOf(q) !== -1) return true;
      if (digitsQ && normPhone(g.phone).indexOf(digitsQ) !== -1) return true;
      return false;
    });
  }
  function customerDirectoryAreaHtml() {
    var f = state.filters.booking;
    var all = customerDirectory('');
    if (!all.length) {
      return emptyState('users', 'No customer number has been saved yet', 'Sale, Software, Repairing, Add a booking or iCloud ID — the customer\'s name and number will be saved here automatically.');
    }
    var list = customerDirectory(f.custQ);
    var withPhone = 0;
    list.forEach(function (g) { if (normPhone(g.phone)) withPhone++; });
    var summary = '<div class="list-summary">' +
      '<span class="chip">Total Customers: <b>' + all.length + '</b></span>' +
      (String(f.custQ || '').trim() ? '<span class="chip">Search Result: <b>' + list.length + '</b></span>' : '<span class="chip">Numbers Saved: <b>' + withPhone + '</b></span>') +
      '</div>';
    if (!list.length) return summary + emptyState('search', 'No matching customer number found', 'Naam, Enter any part of a number or model to search.');
    return summary + '<div class="entry-list">' + list.map(function (g) {
      var av = avatarClasses[hashStr(g.name || 'Customer') % avatarClasses.length];
      var tel = normPhone(g.phone);
      var bits = [];
      if (g.txCount) bits.push('<span class="chip">' + icon('receipt') + '<b>' + g.txCount + '</b> entries</span>');
      if (g.bookingCount) bits.push('<span class="chip">' + icon('calendar') + '<b>' + g.bookingCount + '</b> booking</span>');
      if (g.icloudCount) bits.push('<span class="chip">' + icon('cloud') + '<b>' + g.icloudCount + '</b> iCloud ID</span>');
      if (g.pending > 0.004) bits.push('<span class="chip" style="color:#fde68a">' + icon('wallet') + 'Outstanding: <b>' + esc(money(g.pending)) + '</b></span>');
      if (g.lastDate) bits.push('<span class="chip">' + icon('calendar') + esc(fmtDate(g.lastDate)) + '</span>');
      return '<article class="entry contact-entry" data-contact-key="' + esc(g.key) + '">' +
        '<div class="avatar ' + av + '" style="width:44px;height:44px;border-radius:14px;font-size:.92rem">' + esc(initials(g.name || 'Customer')) + '</div>' +
        '<div class="entry-main">' +
          '<div class="entry-title"><span class="cust">' + esc(g.name || 'Customer') + '</span></div>' +
          '<div class="entry-line">' + (g.phone ? '<b>' + esc(g.phone) + '</b>' : 'Number not entered') + (g.models.length ? ' · ' + esc(g.models.join(', ')) : '') + '</div>' +
          '<div class="entry-meta">' + bits.join('') + '</div>' +
          (g.services.length ? '<div class="entry-note">Service: ' + esc(g.services.join(', ')) + '</div>' : '') +
        '</div>' +
        '<div class="entry-side"><div class="entry-actions">' +
          (tel
            ? '<button type="button" class="btn btn-wa btn-xs" data-action="contact-wa" data-key="' + esc(g.key) + '">' + icon('wa') + ' WhatsApp</button>' +
              '<a class="btn btn-ghost btn-xs" href="tel:' + esc(tel) + '" aria-label="Call">' + icon('phone') + ' Call</a>' +
              '<button type="button" class="icon-btn" title="Copy Number" aria-label="Copy Number" data-action="contact-copy" data-key="' + esc(g.key) + '">' + icon('copy') + '</button>'
            : '<span class="chip">No Number</span>') +
        '</div></div>' +
      '</article>';
    }).join('') + '</div>';
  }

  function renderBookingView() {
    var f = state.filters.booking;
    var all = db.bookings;
    var counts = { coming: 0, ready: 0, contacted: 0, done: 0, cancelled: 0 };
    all.forEach(function (b) { if (counts[b.status] != null) counts[b.status]++; });
    var statusOpts = [{ v: 'all', l: 'All Statuses' }].concat(BOOKING_STATUSES.map(function (s) { return { v: s.v, l: s.l }; }));
    return '<section class="view">' +
      datalistsHtml() +
      viewHead('BOOKING', 'Customer Booking',
        'Enter the customer name, number, model, and service to record a booking - such as iPhone Bypass (Coming Soon). When the work is ready, click "Ready?" to mark it Ready and prepare a WhatsApp message. All customer numbers are also listed together below.',
        '<span class="chip" style="padding:8px 12px">' + icon('calendar') + 'Total Bookings: <b>' + all.length + '</b></span>') +
      '<div class="stats-grid">' +
        statCard('cyan', 'calendar', 'Total Bookings', String(all.length), 'All customer bookings') +
        statCard('amber', 'clock', 'Coming Soon', String(counts.coming), 'Work is not ready yet') +
        statCard('green', 'checkCircle', 'Ready — Contact Customer', String(counts.ready), 'Notify the Customer') +
        statCard('violet', 'receipt', 'Completed / Follow-up', String(counts.done), counts.contacted + ' contacted' + (counts.cancelled ? ' - ' + counts.cancelled + ' cancelled' : '')) +
      '</div>' +
      '<div class="card card-pad">' +
        '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico">' + icon('calendar') + '</span>' +
        '<div><h3 class="card-title">Create New Booking</h3><p class="card-sub">Enter the customer\'s name, number, model number, and service details — such as for an iPhone 13 <b>iPhone Bypass</b> (Coming Soon). Entering a phone number will suggest the existing customer\'s name.</p></div></div></div>' +
        '<form id="bookingForm" data-booking-form autocomplete="off"><div class="form-grid">' +
          bookingFormInner('bk', null) +
        '</div><div class="form-actions"><span class="form-hint">' + icon('shield') + ' Bookings are saved in this browser - contact the customer by WhatsApp or phone</span>' +
        '<button type="button" class="btn btn-ghost" data-action="reset-form" data-form="bookingForm">' + icon('refresh') + ' Clear</button>' +
        '<button type="submit" class="btn btn-primary">' + icon('check') + ' Save Booking</button></div></form>' +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('clipboard') + 'All Bookings</h3><p class="card-sub">Clicking "Ready?" marks a booking as Ready and prepares a WhatsApp message for the customer. Every booking can also be edited or deleted.</p></div></div>' +
        '<div class="list-toolbar">' +
          '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="Search: name, number, model, service, booking no..." aria-label="Booking search" data-filter-view="booking" data-filter-key="q" value="' + esc(f.q) + '"></div>' +
          '<select class="input" aria-label="Booking status filter" data-filter-view="booking" data-filter-key="status">' + optionsHtml(statusOpts, f.status) + '</select>' +
        '</div>' +
        '<div id="bookingListArea">' + bookingListAreaHtml() + '</div>' +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('users') + 'All Customer Numbers</h3><p class="card-sub">All customer numbers are collected here in one place — from Sales, Software, Repairs, Bookings, and iCloud IDs. <b>WhatsApp</b> or <b>Call</b> to contact them instantly; you can also copy the number.</p></div></div>' +
        '<div class="list-toolbar">' +
          '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="Search: customer name, number, model..." aria-label="Customer number search" data-filter-view="booking" data-filter-key="custQ" value="' + esc(f.custQ) + '"></div>' +
        '</div>' +
        '<div id="customerDirectoryArea">' + customerDirectoryAreaHtml() + '</div>' +
      '</div>' +
    '</section>';
  }

  // Booking actions
  function handleBookingSubmit(form) {
    var isEdit = form.hasAttribute('data-booking-edit-form');
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el ? String(el.value || '').trim() : '';
    };
    var name = get('name');
    var phone = get('phone');
    var model = get('model');
    var service = get('service');
    var status = get('status') || 'coming';
    if (!BOOKING_STATUSES.some(function (s) { return s.v === status; })) status = 'coming';
    var date = get('date') || todayISO();
    var readyDate = get('readyDate');
    var notes = get('notes');
    if (!name) { toast('Enter the customer\'s name', 'error'); return; }
    if (normPhone(phone).length < 7) { toast('Enter the customer\'s correct phone number (03xx-xxxxxxx)', 'error'); return; }
    if (!model) { toast('Enter the mobile model number', 'error'); return; }
    if (!service) { toast('Enter the service - such as iPhone Bypass', 'error'); return; }
    var savedId = '';
    if (isEdit) {
      var b = findBooking(form.dataset.id);
      if (!b) { closeModal(); return; }
      Object.assign(b, {
        name: name, phone: phone, model: model, service: service, status: status,
        date: date, readyDate: readyDate, notes: notes, updatedAt: new Date().toISOString()
      });
      if (!saveDB()) return;
      savedId = b.id;
      closeModal();
    } else {
      var entry = {
        id: uid(), no: nextBookingNo(), name: name, phone: phone, model: model, service: service,
        status: status, date: date, readyDate: readyDate, notes: notes,
        createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
      };
      db.bookings.push(entry);
      if (!saveDB()) { db.bookings.pop(); return; }
      savedId = entry.id;
    }
    // Reset filters so new / edited booking list me zaroor nazar aaye
    state.filters.booking.q = '';
    state.filters.booking.status = 'all';
    render();
    revealBooking(savedId);
    toast((isEdit ? 'Booking updated' : 'Booking saved') + ' — ' + service + ' (' + bookingStatusMeta(status).label + ')');
  }
  function revealBooking(id) {
    if (!id) return;
    var row = document.querySelector('#bookingListArea [data-entry-id="' + String(id).replace(/"/g, '\\"') + '"]');
    if (!row) return;
    row.classList.add('entry-focus');
    try { row.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { try { row.scrollIntoView(); } catch (e2) {} }
    setTimeout(function () { row.classList.remove('entry-focus'); }, 2600);
  }
  function openEditBookingModal(id) {
    var b = findBooking(id);
    if (!b) return;
    var html = modalHead('Edit Booking', (b.no ? b.no + ' · ' : '') + fmtDate(b.date), 'calendar') +
      '<form data-booking-edit-form data-id="' + esc(b.id) + '" autocomplete="off"><div class="form-grid">' +
        bookingFormInner('ebk', b) +
      '</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="submit" class="btn btn-primary">' + icon('check') + ' Update</button></div></form>';
    openModal(html, { size: 'lg', label: 'Edit Booking' });
  }
  function deleteBooking(id) {
    var b = findBooking(id);
    if (!b) return;
    confirmDialog({
      title: 'Delete Booking?', icon: 'trash', danger: true, confirmText: 'Yes, Delete',
      message: 'Delete booking for <b>' + esc(b.name || 'Customer') + '</b> (<b>' + esc([b.model, b.service].filter(Boolean).join(' · ')) + '</b>)?'
    }).then(function (ok) {
      if (!ok) return;
      var idx = db.bookings.findIndex(function (x) { return x.id === id; });
      if (idx !== -1) db.bookings.splice(idx, 1);
      if (!saveDB()) return;
      render();
      toast('Booking deleted', 'info');
    });
  }
  function bookingWaText(b) {
    var s = db.settings;
    var name = b.name || 'Customer';
    var model = b.model || '';
    var service = b.service || 'Service';
    var detail = [service, model].filter(Boolean).join(' - ');
    var sign = s.ownerName ? ' - ' + s.ownerName : '';
    if (b.status === 'ready') {
      return 'Hello ' + name + '! Good news: your ' + (model ? model + ' (' + service + ')' : service) + ' is ready. Please contact ' + s.shopName + ' or visit the shop to collect it.' + sign;
    }
    if (b.status === 'coming') {
      return 'Hello ' + name + '! Your booking with ' + s.shopName + ' is confirmed: ' + detail + '. The status is currently Coming Soon. We will contact you as soon as the work is ready.' + sign;
    }
    if (b.status === 'done') {
      return 'Hello ' + name + '! Your job (' + detail + ') has been completed. Thank you for choosing ' + s.shopName + '!' + sign;
    }
    if (b.status === 'cancelled') {
      return 'Hello ' + name + '! Your booking (' + detail + ') has been cancelled. For any questions, please contact ' + s.shopName + '.' + sign;
    }
    return 'Hello ' + name + '! Your booking (' + detail + ') status: ' + bookingStatusMeta(b.status).label + '. ' + s.shopName + sign;
  }
  function sendBookingWa(id) {
    var b = findBooking(id);
    if (!b) return;
    if (!normPhone(b.phone)) { toast('This customer\'s phone number is not saved', 'error'); return; }
    var msg = bookingWaText(b);
    if (!waOpen(b.phone, msg)) return;
    var logLen = db.waLog.length;
    waLogPush({ kind: 'booking-msg', refId: b.id, name: b.name, phone: b.phone || '', text: msg });
    if (!saveDB()) { db.waLog.length = logLen; return; }
    refreshList('booking');
    toast('Opening WhatsApp — tap Send to share the message');
  }
  function markBookingReady(id) {
    var b = findBooking(id);
    if (!b) return;
    if (b.status === 'ready') { sendBookingWa(id); return; }
    b.status = 'ready';
    if (!b.readyDate) b.readyDate = todayISO();
    b.updatedAt = new Date().toISOString();
    if (!saveDB()) return;
    state.filters.booking.q = '';
    state.filters.booking.status = 'all';
    var sent = false, logLen = db.waLog.length;
    if (normPhone(b.phone)) {
      if (waOpen(b.phone, bookingWaText(b))) {
        waLogPush({ kind: 'booking-msg', refId: b.id, name: b.name, phone: b.phone || '', text: bookingWaText(b) });
        if (saveDB()) sent = true; else db.waLog.length = logLen;
      }
    }
    render();
    toast(sent ? 'Booking is ready - WhatsApp message prepared, tap Send to send it' : 'Booking is ready - notify the customer now');
  }
  function sendCustomerContact(key) {
    var g = customerDirectory('').find(function (x) { return x.key === key; });
    if (!g) return;
    if (!normPhone(g.phone)) { toast('This customer\'s number is not saved', 'error'); return; }
    var name = g.name || 'Customer';
    var hasDue = g.pending > 0.004;
    var msg = hasDue
      ? fillWaTemplate(db.settings.waReminder, waVars({ name: name, amount: money(g.pending), remaining: money(g.pending), status: ('Outstanding ' + money(g.pending)) }))
      : ('Hello ' + name + '! ' + db.settings.shopName + ' - ' + db.settings.ownerName + '.');
    if (!waOpen(g.phone, msg)) return;
    var logLen = db.waLog.length;
    waLogPush({ kind: hasDue ? 'reminder' : 'contact', refId: '', name: name, phone: g.phone || '', amount: g.pending, remaining: g.pending, text: msg });
    if (!saveDB()) { db.waLog.length = logLen; return; }
    refreshList('booking');
    toast('Opening WhatsApp — tap Send to share the message');
  }
  function copyCustomerContact(key) {
    var g = customerDirectory('').find(function (x) { return x.key === key; });
    if (!g) return;
    if (!g.phone) { toast('This customer\'s number is not saved', 'error'); return; }
    copyTextValue(g.phone, (g.name || 'Customer') + '\'s number has been copied');
  }

  // ============================================================
  // 8.6 MOBILE PURCHASE & SALE (SEPARATE MODULE)
  // ------------------------------------------------------------
  // Saved in db.devicePurchases and db.deviceSales. These records are
  // never merged into allTx(), totals(), pendingCount(), or the customer
  // directory, so the main ledger stays exactly the same.
  // ============================================================
  function tradeList(kind) { return db[TRADE_META[kind].coll]; }
  function findTrade(kind, id) {
    var meta = TRADE_META[kind];
    if (!meta) return null;
    return tradeList(kind).find(function (r) { return r.id === id; }) || null;
  }
  function tradeRemaining(r) { return r.status === 'received' ? 0 : round2(Math.max(0, r.amount || 0)); }
  function tradePaid(r) { return r.status === 'received' ? round2(r.amount || 0) : 0; }
  function tradeStatusLabel(status) { return status === 'received' ? 'Received' : 'Pending'; }
  function tradeStatusPill(r) {
    var ok = r.status === 'received';
    return '<span class="pill ' + (ok ? 'pill-paid' : 'pill-pending') + '">' + (ok ? 'Received' : 'Pending') + '</span>';
  }
  function nextTradeNo(kind) {
    var meta = TRADE_META[kind];
    db.counters[meta.counter] = (parseInt(db.counters[meta.counter], 10) || 1000) + 1;
    return meta.prefix + '-' + db.counters[meta.counter];
  }
  function previewTradeNo(kind) {
    var meta = TRADE_META[kind];
    return meta.prefix + '-' + ((parseInt(db.counters[meta.counter], 10) || 1000) + 1);
  }
  function tradeStatusSegHtml(prefix, status) {
    var cur = status === 'received' ? 'received' : 'pending';
    return '<div class="seg" role="radiogroup" aria-label="Payment Status">' +
      TRADE_STATUSES.map(function (s) {
        return '<label><input type="radio" name="status" value="' + s.v + '"' + (s.v === 'pending' ? ' id="' + prefix + '-status"' : '') + (cur === s.v ? ' checked' : '') + '><span>' + esc(s.l) + '</span></label>';
      }).join('') + '</div>';
  }
  function tradeFormInner(kind, mode, rec, prefix) {
    var meta = TRADE_META[kind];
    rec = rec || {};
    var noVal = rec.no || previewTradeNo(kind);
    var dateVal = rec.date || todayISO();
    var statusVal = rec.status === 'received' ? 'received' : 'pending';
    var html = '';
    if (kind === 'purchase') {
      html += fld(prefix + '-no', 'Reference No <small>auto</small>', '<input id="' + prefix + '-no" class="input" type="text" value="' + esc(noVal) + '" readonly>', 'span-2');
      html += fld(prefix + '-name', 'Seller Name', '<input id="' + prefix + '-name" name="name" class="input" type="text" placeholder="Seller\'s full name" value="' + esc(rec.name || '') + '" required autocomplete="off">', 'span-2');
      html += fld(prefix + '-cnic', 'Seller ID Card / CNIC', '<input id="' + prefix + '-cnic" name="cnic" class="input" type="text" placeholder="e.g., 34101-1234567-1" value="' + esc(rec.cnic || '') + '" required autocomplete="off">', 'span-2');
      html += fld(prefix + '-phone', 'Seller Phone Number', '<input id="' + prefix + '-phone" name="phone" class="input" type="tel" placeholder="03xx-xxxxxxx" value="' + esc(rec.phone || '') + '" required inputmode="tel" autocomplete="off">', 'span-2');
      html += fld(prefix + '-address', 'Seller Address', '<input id="' + prefix + '-address" name="address" class="input" type="text" placeholder="House / street / area / city" value="' + esc(rec.address || '') + '" required autocomplete="off">', 'span-4');
    } else {
      html += fld(prefix + '-no', 'Bill No <small>auto</small>', '<input id="' + prefix + '-no" class="input" type="text" value="' + esc(noVal) + '" readonly>', 'span-2');
      html += fld(prefix + '-name', 'Buyer Name', '<input id="' + prefix + '-name" name="name" class="input" type="text" placeholder="Buyer\'s full name" value="' + esc(rec.name || '') + '" required autocomplete="off">', 'span-2');
      html += fld(prefix + '-phone', 'Buyer WhatsApp Number', '<input id="' + prefix + '-phone" name="phone" class="input" type="tel" placeholder="03xx-xxxxxxx (WhatsApp message will be prepared)" value="' + esc(rec.phone || '') + '" required inputmode="tel" autocomplete="off">', 'span-2');
      html += fld(prefix + '-date', 'Sale Date', '<input id="' + prefix + '-date" name="date" class="input" type="date" value="' + esc(dateVal) + '" required>', 'span-2');
    }
    html += fld(prefix + '-company', 'Mobile Company', '<input id="' + prefix + '-company" name="company" class="input" type="text" list="dl-companies" placeholder="E.g., Samsung" value="' + esc(rec.company || '') + '" required autocomplete="off">', 'span-2');
    html += fld(prefix + '-model', 'Model Number', '<input id="' + prefix + '-model" name="model" class="input" type="text" placeholder="E.g., Galaxy A15 / iPhone 13" value="' + esc(rec.model || '') + '" required autocomplete="off">', 'span-2');
    html += fld(prefix + '-imei', 'IMEI Number', '<input id="' + prefix + '-imei" name="imei" class="input" type="text" placeholder="15-digit IMEI number" value="' + esc(rec.imei || '') + '" required inputmode="numeric" autocomplete="off">', 'span-2');
    html += fld(prefix + '-amount', kind === 'purchase' ? 'Purchase Price (Rs)' : 'Sale Price (Rs)', '<input id="' + prefix + '-amount" name="amount" class="input input-money" type="number" min="0" step="1" inputmode="decimal" placeholder="0" value="' + (rec.amount ? esc(rec.amount) : '') + '" required>', 'span-2');
    if (kind === 'purchase') {
      html += fld(prefix + '-status', 'Payment Status', tradeStatusSegHtml(prefix, statusVal), 'span-2');
      html += fld(prefix + '-date', 'Purchase Date', '<input id="' + prefix + '-date" name="date" class="input" type="date" value="' + esc(dateVal) + '" required>', 'span-2');
      html += fld(prefix + '-notes', 'Notes <small>optional</small>', '<input id="' + prefix + '-notes" name="notes" class="input" type="text" placeholder="Warranty, device condition, or other details" value="' + esc(rec.notes || '') + '" autocomplete="off">', 'span-4');
    } else {
      html += fld(prefix + '-status', 'Payment Status', tradeStatusSegHtml(prefix, statusVal), 'span-2');
      html += fld(prefix + '-notes', 'Notes <small>optional</small>', '<input id="' + prefix + '-notes" name="notes" class="input" type="text" placeholder="Warranty, device condition, or other details" value="' + esc(rec.notes || '') + '" autocomplete="off">', 'span-2');
    }
    return html;
  }
  function tradeFormActions(kind, mode) {
    if (mode === 'edit') {
      return '<div class="form-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
        '<button type="submit" class="btn btn-primary">' + icon('check') + ' Update</button></div>';
    }
    var hint = kind === 'sale'
      ? 'Saved separately from the main ledger - the WhatsApp message shows Pending / Received only'
      : 'Saved separately from the main ledger';
    return '<div class="form-actions"><span class="form-hint">' + icon('shield') + hint + '</span>' +
      '<button type="button" class="btn btn-ghost" data-action="reset-form" data-form="tradeform-' + kind + '">' + icon('refresh') + ' Clear</button>' +
      '<button type="submit" class="btn btn-primary">' + icon('check') + (kind === 'sale' ? ' Save Sale &amp; WhatsApp' : ' Save Purchase') + '</button></div>';
  }
  function filteredTrade(kind) {
    var meta = TRADE_META[kind];
    var f = state.filters[meta.filterKey];
    var q = String(f.q || '').trim().toLowerCase();
    var digits = q ? normPhone(q) : '';
    return tradeList(kind).filter(function (r) {
      if (f.status !== 'all' && r.status !== f.status) return false;
      if (f.period !== 'all' && !inPeriod(r.date, f.period)) return false;
      if (!q) return true;
      var hay = [r.name, r.phone, r.cnic, r.address, r.company, r.model, r.imei, r.no, r.notes, tradeStatusLabel(r.status), fmtDate(r.date)].join(' ').toLowerCase();
      if (hay.indexOf(q) !== -1) return true;
      if (digits && normPhone([r.phone, r.imei, r.cnic].join(' ')).indexOf(digits) !== -1) return true;
      return false;
    }).sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }
  function tradeEntryHtml(kind, r) {
    var meta = TRADE_META[kind];
    var received = r.status === 'received';
    var device = [r.company, r.model].filter(Boolean).join(' ') || 'Mobile Device';
    var actions = [];
    if (!received) {
      actions.push('<button type="button" class="btn btn-success btn-xs" data-action="trade-received" data-kind="' + kind + '" data-id="' + esc(r.id) + '">' + icon('banknote') + ' Received</button>');
    }
    if (kind === 'sale') {
      actions.push('<button type="button" class="btn btn-wa btn-xs" data-action="trade-wa" data-id="' + esc(r.id) + '">' + icon('wa') + ' WhatsApp</button>');
    }
    actions.push('<button type="button" class="icon-btn" title="Print" aria-label="Print" data-action="print-trade" data-kind="' + kind + '" data-id="' + esc(r.id) + '">' + icon('printer') + '</button>');
    actions.push('<button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-action="edit-trade" data-kind="' + kind + '" data-id="' + esc(r.id) + '">' + icon('edit') + '</button>');
    actions.push('<button type="button" class="icon-btn danger" title="Delete" aria-label="Delete" data-action="delete-trade" data-kind="' + kind + '" data-id="' + esc(r.id) + '">' + icon('trash') + '</button>');
    var metaParts = [];
    metaParts.push('<span class="pill ' + (received ? 'pill-paid' : 'pill-pending') + '">' + (received ? 'Received' : 'Pending') + '</span>');
    metaParts.push('<span class="chip">' + icon('receipt') + '<b>' + esc(r.no || '') + '</b></span>');
    metaParts.push('<span class="chip">' + icon('calendar') + esc(fmtDate(r.date)) + '</span>');
    metaParts.push('<span class="chip">' + icon('smartphone') + 'IMEI: <b>' + esc(r.imei || '-') + '</b></span>');
    if (kind === 'purchase' && r.cnic) {
      metaParts.push('<span class="chip">' + icon('fileText') + 'ID Card: <b>' + esc(r.cnic) + '</b></span>');
    }
    return '<article class="entry" data-entry-id="' + esc(r.id) + '">' +
      '<div class="entry-ico ' + meta.cls + '">' + icon(meta.icon) + '</div>' +
      '<div class="entry-main">' +
        '<div class="entry-title"><span class="cust">' + esc(r.name || meta.party) + '</span>' +
          (r.phone ? '<span class="entry-phone">' + icon('phone') + esc(r.phone) + '</span>' : '') + '</div>' +
        '<div class="entry-line"><b>' + esc(device) + '</b></div>' +
        '<div class="entry-meta">' + metaParts.join('') + '</div>' +
        (kind === 'purchase' && r.address ? '<div class="entry-note">Address: ' + esc(r.address) + '</div>' : '') +
        (r.notes ? '<div class="entry-note">Note: ' + esc(r.notes) + '</div>' : '') +
      '</div>' +
      '<div class="entry-side">' +
        '<div class="entry-amounts"><div class="entry-amount">' + esc(money(r.amount)) + '</div><div class="entry-sub">' +
          (received ? '<span class="ok">Received</span>' : '<span class="due">Pending</span>') +
        '</div></div>' +
        '<div class="entry-actions">' + actions.join('') + '</div>' +
      '</div>' +
    '</article>';
  }
  function tradeListAreaHtml(kind) {
    var meta = TRADE_META[kind];
    var all = tradeList(kind);
    if (!all.length) {
      return emptyState(meta.icon, meta.emptyTitle, meta.emptySub);
    }
    var list = filteredTrade(kind);
    var tot = 0, recv = 0, pend = 0;
    list.forEach(function (r) {
      tot = round2(tot + (r.amount || 0));
      recv = round2(recv + tradePaid(r));
      pend = round2(pend + tradeRemaining(r));
    });
    var summary = '<div class="list-summary">' +
      '<span class="chip">Records: <b>' + list.length + '</b></span>' +
      '<span class="chip">Total: <b>' + esc(money(tot)) + '</b></span>' +
      '<span class="chip">Received: <b style="color:#047857">' + esc(money(recv)) + '</b></span>' +
      '<span class="chip">Pending: <b style="color:#b45309">' + esc(money(pend)) + '</b></span>' +
      '</div>';
    if (!list.length) {
      return summary + emptyState('search', 'No matching record found', 'Change the search or filter and try again.');
    }
    return summary + '<div class="entry-list">' + list.map(function (r) { return tradeEntryHtml(kind, r); }).join('') + '</div>';
  }
  function tradeListToolbarHtml(kind) {
    var meta = TRADE_META[kind];
    var f = state.filters[meta.filterKey];
    var statusOpts = [{ v: 'all', l: 'All Statuses' }].concat(TRADE_STATUSES);
    var periodOpts = PERIODS.map(function (p) { return { v: p.v, l: p.l === 'All Time' ? 'All Times' : p.l }; });
    var placeholder = kind === 'purchase'
      ? 'Search: seller, phone, CNIC, address, IMEI, ref no...'
      : 'Search: buyer, phone, IMEI, bill no, model...';
    return '<div class="list-toolbar">' +
      '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="' + esc(placeholder) + '" aria-label="' + esc(meta.label) + ' search" data-filter-view="' + meta.filterKey + '" data-filter-key="q" value="' + esc(f.q) + '"></div>' +
      '<select class="input" aria-label="Status filter" data-filter-view="' + meta.filterKey + '" data-filter-key="status">' + optionsHtml(statusOpts, f.status) + '</select>' +
      '<select class="input" aria-label="Period filter" data-filter-view="' + meta.filterKey + '" data-filter-key="period">' + optionsHtml(periodOpts, f.period) + '</select>' +
      '</div>';
  }
  function renderTradeView() {
    var purchases = db.devicePurchases, sales = db.deviceSales;
    var pTotal = 0, pRecv = 0, pPend = 0, pPendN = 0;
    purchases.forEach(function (r) {
      pTotal = round2(pTotal + (r.amount || 0));
      pRecv = round2(pRecv + tradePaid(r));
      pPend = round2(pPend + tradeRemaining(r));
      if (tradeRemaining(r) > 0) pPendN++;
    });
    var sTotal = 0, sRecv = 0, sPend = 0, sRecvN = 0, sPendN = 0;
    sales.forEach(function (r) {
      sTotal = round2(sTotal + (r.amount || 0));
      sRecv = round2(sRecv + tradePaid(r));
      sPend = round2(sPend + tradeRemaining(r));
      if (r.status === 'received') sRecvN++; else sPendN++;
    });
    var stats = statCard('green', 'arrowDownLeft', 'Mobile Purchases', String(purchases.length), money(pTotal) + ' total purchase price') +
      statCard('amber', 'coins', 'Purchase Pending', money(pPend), pPendN + ' pending payment' + (pPendN === 1 ? '' : 's')) +
      statCard('cyan', 'arrowUpRight', 'Mobile Sales', String(sales.length), money(sTotal) + ' total sale bills') +
      statCard('green', 'banknote', 'Sale Received', money(sRecv), sRecvN + ' received bill' + (sRecvN === 1 ? '' : 's')) +
      statCard('rose', 'wallet', 'Sale Pending', money(sPend), sPendN + ' pending bill' + (sPendN === 1 ? '' : 's'));

    var purchaseCard = '<div class="card card-pad mt" id="tradePurchaseCard">' +
      '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico acc-green">' + icon('arrowDownLeft') + '</span>' +
      '<div><h3 class="card-title">Mobile Purchase Entry</h3><p class="card-sub">Buying a mobile? Enter the seller ID card, phone, address, and device IMEI. Required fields must be filled; purchase records do not affect the main ledger.</p></div></div></div>' +
      '<form id="tradeform-purchase" data-trade-form data-trade-kind="purchase" data-mode="add" autocomplete="off"><div class="form-grid">' +
        tradeFormInner('purchase', 'add', null, 'tp') +
      '</div>' + tradeFormActions('purchase', 'add') + '</form>' +
      '</div>';
    var purchaseList = '<div class="card card-pad mt" id="tradePurchaseListCard">' +
      '<div class="card-head"><div><h3 class="card-title">' + icon('clipboard') + 'Mobile Purchase Records</h3>' +
      '<p class="card-sub">Search purchases, mark payment received, print the purchase voucher, edit, or delete a record.</p></div></div>' +
      tradeListToolbarHtml('purchase') +
      '<div id="tradePurchaseListArea">' + tradeListAreaHtml('purchase') + '</div>' +
      '</div>';
    var saleCard = '<div class="card card-pad mt" id="tradeSaleCard">' +
      '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico">' + icon('arrowUpRight') + '</span>' +
      '<div><h3 class="card-title">Mobile Sale / Bill</h3><p class="card-sub">Selling a mobile? Enter the buyer, IMEI, and sale price. On save, WhatsApp opens with a ready message for the buyer showing Pending or Received only - tap Send to deliver it.</p></div></div></div>' +
      '<form id="tradeform-sale" data-trade-form data-trade-kind="sale" data-mode="add" autocomplete="off"><div class="form-grid">' +
        tradeFormInner('sale', 'add', null, 'ts') +
      '</div>' + tradeFormActions('sale', 'add') + '</form>' +
      '</div>';
    var saleList = '<div class="card card-pad mt" id="tradeSaleListCard">' +
      '<div class="card-head"><div><h3 class="card-title">' + icon('clipboard') + 'Mobile Sale Records / Bills</h3>' +
      '<p class="card-sub">Search sale bills, send the WhatsApp message again, print the sale invoice, mark payment received, edit, or delete a record.</p></div></div>' +
      tradeListToolbarHtml('sale') +
      '<div id="tradeSaleListArea">' + tradeListAreaHtml('sale') + '</div>' +
      '</div>';

    return '<section class="view">' +
      datalistsHtml() +
      viewHead('MOBILE PURCHASE & SALE', 'Purchase & Sale',
        'A separate module to buy and sell mobiles. Purchase records keep the seller ID card, phone, address, and IMEI; sale records keep the IMEI, bill, and buyer details, and prepare a WhatsApp message to the buyer.',
        '<span class="chip" style="padding:8px 12px">' + icon('lock') + 'Separate from main ledger</span>') +
      '<div class="trade-note" style="margin-top:0">' + icon('info') +
        '<span><b>Separate records:</b> Mobile Purchase and Mobile Sale entries are saved separately and do not change your main ledger, Total, Credit, or Mobile Sale accounts. Payment status is kept as <b>Pending</b> or <b>Received</b> only.</span></div>' +
      '<div class="stats-grid" style="margin-top:16px">' + stats + '</div>' +
      purchaseCard + purchaseList + saleCard + saleList +
    '</section>';
  }
  function readTradeForm(form, kind) {
    var fd = new FormData(form);
    var get = function (k) {
      var v = fd.get(k);
      return typeof v === 'string' ? v.trim() : '';
    };
    var name = get('name');
    var phone = get('phone');
    var cnic = kind === 'purchase' ? get('cnic') : '';
    var address = kind === 'purchase' ? get('address') : '';
    var company = get('company');
    var model = get('model');
    var imei = get('imei');
    var amount = round2(Math.max(0, toNum(get('amount'))));
    var date = get('date') || todayISO();
    var notes = get('notes');
    var status = get('status') === 'received' ? 'received' : 'pending';
    var errors = [];
    if (!name) errors.push(kind === 'purchase' ? 'Enter the seller name' : 'Enter the buyer name');
    if (kind === 'purchase' && !cnic) errors.push('Enter the seller ID card / CNIC number');
    if (normPhone(phone).length < 7) errors.push(kind === 'purchase' ? 'Enter the seller phone number (03xx-xxxxxxx)' : 'Enter the buyer WhatsApp number (03xx-xxxxxxx)');
    if (kind === 'purchase' && !address) errors.push('Enter the seller address');
    if (!company) errors.push('Enter the mobile company');
    if (!model) errors.push('Enter the model number');
    if (!imei) errors.push('Enter the IMEI number');
    if (!(amount > 0)) errors.push(kind === 'purchase' ? 'Enter a purchase price greater than 0' : 'Enter a sale price greater than 0');
    if (errors.length) { toast(errors[0], 'error'); return null; }
    return { name: name, phone: phone, cnic: cnic, address: address, company: company, model: model, imei: imei, amount: amount, status: status, date: date, notes: notes };
  }
  function tradeSaleWaText(s) {
    var shop = db.settings.shopName || 'inammobilestudio.pk';
    var owner = db.settings.ownerName || '';
    var contactPhone = String(db.settings.phone || '').trim() || SHOP_CONTACT.phone;
    var device = [s.company, s.model].filter(Boolean).join(' ') || 'Mobile Phone';
    var statusLine = s.status === 'received' ? 'Received (full payment received)' : ('Pending (' + money(s.amount) + ' pending)');
    return [
      'Hello ' + (s.name || 'Customer') + '! Thank you for your purchase from ' + shop + '.',
      '',
      'Bill No: ' + (s.no || '-'),
      'Date: ' + fmtDate(s.date),
      'Time: ' + fmtTime(s.createdAt),
      'Device: ' + device,
      'IMEI: ' + (s.imei || '-'),
      'Total: ' + money(s.amount),
      'Status: ' + statusLine,
      '',
      'For any questions, contact us:',
      'Phone / WhatsApp: ' + contactPhone,
      'Email: ' + SHOP_CONTACT.email,
      'Facebook: ' + SHOP_CONTACT.facebook,
      'Instagram: ' + SHOP_CONTACT.instagram,
      '',
      'Best regards,',
      shop + (owner ? ' (' + owner + ')' : '')
    ].join('\n');
  }
  function handleTradeSubmit(form) {
    var kind = form.dataset.tradeKind;
    var meta = TRADE_META[kind];
    if (!meta) return;
    var isEdit = form.dataset.mode === 'edit';
    var data = readTradeForm(form, kind);
    if (!data) return;
    var f = state.filters[meta.filterKey];
    if (isEdit) {
      var rec = findTrade(kind, form.dataset.id || '');
      if (!rec) { toast('Record not found', 'error'); closeModal(); return; }
      var prev = Object.assign({}, rec);
      Object.assign(rec, data, { updatedAt: new Date().toISOString() });
      if (!saveDB()) { Object.assign(rec, prev); return; }
      closeModal();
      render();
      toast(meta.label + ' updated - ' + rec.no);
      return;
    }
    f.q = '';
    f.status = 'all';
    f.period = 'all';
    var prevCounter = db.counters[meta.counter];
    var now = new Date().toISOString();
    var entry = Object.assign({ id: uid(), no: nextTradeNo(kind), createdAt: now, updatedAt: now }, data);
    var list = tradeList(kind);
    list.push(entry);
    if (!saveDB()) {
      list.pop();
      db.counters[meta.counter] = prevCounter;
      return;
    }
    render();
    if (kind === 'sale') {
      var msg = tradeSaleWaText(entry);
      var logLen = db.waLog.length;
      if (normPhone(entry.phone).length >= 7 && waOpen(entry.phone, msg)) {
        waLogPush({ kind: 'trade-sale', refId: entry.id, name: entry.name, phone: entry.phone, amount: entry.amount, remaining: tradeRemaining(entry), text: msg });
        if (!saveDB()) db.waLog.length = logLen;
        toast('Sale saved (' + entry.no + ') - WhatsApp message is ready, tap Send');
      } else {
        toast('Sale saved (' + entry.no + ')');
      }
    } else {
      toast('Purchase saved (' + entry.no + ')');
    }
  }
  function sendTradeSaleWa(id) {
    var rec = findTrade('sale', id);
    if (!rec) return;
    if (normPhone(rec.phone).length < 7) { toast('Buyer WhatsApp number is not saved', 'error'); return; }
    var msg = tradeSaleWaText(rec);
    if (!waOpen(rec.phone, msg)) return;
    var logLen = db.waLog.length;
    waLogPush({ kind: 'trade-sale', refId: rec.id, name: rec.name, phone: rec.phone, amount: rec.amount, remaining: tradeRemaining(rec), text: msg });
    if (!saveDB()) { db.waLog.length = logLen; return; }
    toast('Opening WhatsApp - tap Send to share the bill with the buyer');
  }
  function setTradeStatus(kind, id, status) {
    var rec = findTrade(kind, id);
    if (!rec) return;
    var meta = TRADE_META[kind];
    var next = status === 'received' ? 'received' : 'pending';
    if (rec.status === next) return;
    var prevStatus = rec.status, prevUpdated = rec.updatedAt;
    rec.status = next;
    rec.updatedAt = new Date().toISOString();
    if (!saveDB()) { rec.status = prevStatus; rec.updatedAt = prevUpdated; return; }
    render();
    toast(meta.label + ' ' + rec.no + ' marked ' + tradeStatusLabel(next));
  }
  function openEditTradeModal(kind, id) {
    var rec = findTrade(kind, id);
    if (!rec) return;
    var meta = TRADE_META[kind];
    var prefix = kind === 'purchase' ? 'etp' : 'ets';
    var html = modalHead(meta.editTitle, meta.party + ' - ' + (rec.no || ''), meta.icon) +
      '<form id="tradeEditForm" data-trade-edit-form data-trade-kind="' + kind + '" data-mode="edit" data-id="' + esc(rec.id) + '" autocomplete="off"><div class="form-grid">' +
        tradeFormInner(kind, 'edit', rec, prefix) +
      '</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="submit" class="btn btn-primary">' + icon('check') + ' Update</button></div></form>';
    openModal(html, { size: 'lg', label: meta.editTitle });
  }
  function deleteTrade(kind, id) {
    var rec = findTrade(kind, id);
    if (!rec) return;
    var meta = TRADE_META[kind];
    confirmDialog({
      title: 'Delete ' + meta.short + ' Record?', icon: 'trash', danger: true, confirmText: 'Yes, Delete',
      message: 'Delete <b>' + esc(rec.name || meta.party) + '</b> record <b>' + esc(rec.no || '') + '</b> (' + esc(money(rec.amount)) + ')?<br><br>This record is separate from the main ledger and will be permanently deleted.'
    }).then(function (ok) {
      if (!ok) return;
      var list = tradeList(kind);
      var idx = list.findIndex(function (x) { return x.id === id; });
      if (idx === -1) return;
      var removed = list.splice(idx, 1)[0];
      if (!saveDB()) { list.splice(idx, 0, removed); return; }
      render();
      toast(meta.label + ' record deleted', 'info');
    });
  }
  function tradeReceiptHtml(kind, rec) {
    var meta = TRADE_META[kind];
    var received = rec.status === 'received';
    var device = [rec.company, rec.model].filter(Boolean).join(' ') || '-';
    var info;
    if (kind === 'purchase') {
      info = '<table><tbody>' +
        '<tr><th style="width:25%">Reference No</th><td style="width:25%">' + esc(rec.no || '') + '</td><th style="width:25%">Date</th><td>' + esc(fmtDate(rec.date)) + '</td></tr>' +
        '<tr><th>Seller</th><td>' + esc(rec.name || '') + '</td><th>Phone</th><td>' + esc(rec.phone || '-') + '</td></tr>' +
        '<tr><th>ID Card / CNIC</th><td>' + esc(rec.cnic || '-') + '</td><th>Address</th><td>' + esc(rec.address || '-') + '</td></tr>' +
        '<tr><th>Mobile</th><td colspan="3">' + esc(device) + '</td></tr>' +
        '<tr><th>IMEI</th><td colspan="3">' + esc(rec.imei || '-') + '</td></tr>' +
        '</tbody></table>';
    } else {
      info = '<table><tbody>' +
        '<tr><th style="width:25%">Bill No</th><td style="width:25%">' + esc(rec.no || '') + '</td><th style="width:25%">Date</th><td>' + esc(fmtDate(rec.date)) + '</td></tr>' +
        '<tr><th>Buyer</th><td>' + esc(rec.name || '') + '</td><th>Phone / WhatsApp</th><td>' + esc(rec.phone || '-') + '</td></tr>' +
        '<tr><th>Mobile</th><td>' + esc(device) + '</td><th>IMEI</th><td>' + esc(rec.imei || '-') + '</td></tr>' +
        '</tbody></table>';
    }
    var charges = '<table><thead><tr><th>Details</th><th class="r" style="width:30%">Amount</th></tr></thead><tbody>' +
      '<tr><td>' + esc(meta.label + ' - ' + device) + '</td><td class="r">' + esc(money(rec.amount)) + '</td></tr>' +
      '</tbody></table>';
    var totals = '<table class="receipt-totals"><tbody>' +
      '<tr><td>' + (kind === 'purchase' ? 'Purchase Price' : 'Total Bill') + '</td><td class="r">' + esc(money(rec.amount)) + '</td></tr>' +
      '<tr><td>Received</td><td class="r">' + esc(money(tradePaid(rec))) + '</td></tr>' +
      '<tr class="grand"><td>Pending</td><td class="r">' + esc(money(tradeRemaining(rec))) + '</td></tr>' +
      '</tbody></table>';
    var statusText = received ? 'RECEIVED - Payment complete' : 'PENDING - Payment is pending';
    return '<div class="receipt">' + receiptHeaderHtml() +
      '<div class="receipt-doc">' + esc(meta.docTitle) + '</div>' + info + charges + totals +
      '<div class="receipt-note"><b>Payment Status:</b> ' + esc(statusText) +
        (kind === 'purchase' ? '<br><b>Record Type:</b> Mobile Purchase (separate module)' : '') +
        (rec.notes ? '<br><b>Notes:</b> ' + esc(rec.notes) : '') + '</div>' +
      '<div class="receipt-foot"><div class="receipt-sign">' + (kind === 'purchase' ? 'Seller Signature' : 'Buyer Signature') + '</div>' +
        '<div class="receipt-sign">For ' + esc(db.settings.shopName) + '</div></div>' +
      '<div class="receipt-thanks">Thank you for your business. &mdash; ' + esc(db.settings.shopName) + ' (' + esc(db.settings.ownerName) + ')</div>' +
      '</div>';
  }
  function printTradeReceipt(kind, rec) {
    var area = $('#printArea');
    if (!area) return;
    area.innerHTML = tradeReceiptHtml(kind, rec);
    setTimeout(function () { window.print(); }, 90);
  }

  // ============================================================
  // 9. CREDIT VIEW
  // ============================================================
  function pendingGroups(q) {
    var map = {};
    var order = [];
    allTx().forEach(function (t) {
      var rem = txRemaining(t);
      if (rem <= 0) return;
      var key = normPhone(t.phone) ? ('p:' + normPhone(t.phone)) : ('n:' + normName(t.customer || 'unknown'));
      if (!map[key]) {
        map[key] = { key: key, name: t.customer || 'Unknown Customer', phone: t.phone || '', total: 0, items: [] };
        order.push(key);
      }
      var g = map[key];
      g.total = round2(g.total + rem);
      g.items.push(t);
      if (!g.phone && t.phone) g.phone = t.phone;
    });
    var groups = order.map(function (k) { return map[k]; });
    if (q && String(q).trim()) {
      var s = String(q).trim().toLowerCase();
      var digits = normPhone(q);
      groups = groups.filter(function (g) {
        if (g.name.toLowerCase().indexOf(s) !== -1) return true;
        if (g.phone && g.phone.toLowerCase().indexOf(s) !== -1) return true;
        if (digits && normPhone(g.phone).indexOf(digits) !== -1) return true;
        return g.items.some(function (t) { return matchesTx(t, q); });
      });
    }
    groups.forEach(function (g) {
      g.items.sort(function (a, b) {
        return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
      });
    });
    groups.sort(function (a, b) { return b.total - a.total; });
    return groups;
  }

  function udharListAreaHtml() {
    var q = state.filters.udhar.q;
    var groups = pendingGroups(q);
    if (!groups.length) {
      if (!pendingCount()) return emptyState('shield', 'No outstanding credit', 'All customers have completed their payments.');
      return emptyState('search', 'No customer with an outstanding balance matched', 'Enter any part of a name or number to search.');
    }
    var total = 0, items = 0;
    groups.forEach(function (g) { total = round2(total + g.total); items += g.items.length; });
    var html = '<div class="list-summary">' +
      '<span class="chip">Customers: <b>' + groups.length + '</b></span>' +
      '<span class="chip">Pending Entries: <b>' + items + '</b></span>' +
      '<span class="chip">Total Outstanding: <b style="color:#fde68a">' + esc(money(total)) + '</b></span>' +
      '</div><div class="udhar-groups">';
    groups.forEach(function (g) {
      var av = avatarClasses[hashStr(g.name) % avatarClasses.length];
      html += '<article class="udhar-group">' +
        '<div class="udhar-head">' +
          '<div class="avatar ' + av + '">' + esc(initials(g.name)) + '</div>' +
          '<div class="udhar-who"><div class="udhar-name">' + esc(g.name) + '</div>' +
            (g.phone ? '<div class="udhar-phone">' + icon('phone') + esc(g.phone) + '</div>' : '<div class="udhar-phone">Number not entered</div>') + '</div>' +
          '<div class="udhar-total"><span>Total Outstanding</span><strong>' + esc(money(g.total)) + '</strong></div>' +
        '</div>';
      var lastRem = lastWaEntry('reminder', g.name, g.phone);
      html += '<div class="wa-row">' +
        '<button type="button" class="btn btn-wa btn-xs" data-action="wa-remind" data-key="' + esc(g.key) + '">' + icon('wa') + ' WhatsApp Reminder</button>' +
        (lastRem ? '<span class="chip">' + icon('checkCircle') + 'Reminder: ' + esc(fmtDate(String(lastRem.at).slice(0, 10))) + '</span>' : '') +
        (g.phone ? '<span class="chip wa-hint">The message will be prepared automatically and WhatsApp will open</span>' : '<span class="chip">No Number - message will be copied</span>') +
      '</div>';
      g.items.forEach(function (x) {
        var meta = TYPES[x.type];
        html += '<div class="udhar-item">' +
          '<div class="entry-ico t-' + x.type + '" style="width:38px;height:38px;border-radius:12px">' + icon(meta.icon) + '</div>' +
          '<div class="udhar-item-info">' +
            '<div class="udhar-item-title">' + esc(meta.label) + ' · ' + esc(x.no || '') + (x.workerId ? ' · ' + esc(workerNameOf(x.workerId, x.workerName)) : '') + '</div>' +
            '<div class="udhar-item-sub">' + esc([x.company, x.model].filter(Boolean).join(' ') + ' · ' + fmtDate(x.date)) + '</div>' +
            '<div class="udhar-item-sub">Total ' + esc(money(x.amount)) + ' · Received ' + esc(money(x.paid)) + '</div>' +
          '</div>' +
          '<div class="udhar-item-amt"><strong>' + esc(money(txRemaining(x))) + '</strong><span>Outstanding</span></div>' +
          '<div class="udhar-item-actions">' +
            '<button type="button" class="btn btn-success btn-xs" data-action="pay-tx" data-id="' + esc(x.id) + '">' + icon('banknote') + ' Received</button>' +
            '<button type="button" class="icon-btn" title="Print Receipt" aria-label="Print Receipt" data-action="print-tx" data-id="' + esc(x.id) + '">' + icon('printer') + '</button>' +
          '</div>' +
        '</div>';
      });
      html += '</article>';
    });
    return html + '</div>';
  }

  function renderUdharView() {
    var q = state.filters.udhar.q;
    var t = totals();
    var groupsAll = pendingGroups('');
    var pendingEntries = allTx().filter(function (x) { return txRemaining(x) > 0; }).length;
    var html = '<section class="view">' +
      viewHead('CREDIT LEDGER', 'Outstanding / Credit Ledger',
        'Customers with an outstanding balance - customer-wise list. "WhatsApp Reminder" prepares the message and opens WhatsApp; once payment is received, click "Received" to clear the outstanding balance and prepare the confirmation message for WhatsApp.',
        '<button type="button" class="btn btn-success btn-sm" data-action="go-udhar-new">' + icon('plus') + ' New Credit Entry</button>') +
      '<div class="stats-grid">' +
        statCard('amber', 'wallet', 'Total Outstanding', money(t.pending), pendingEntries + ' pending entries') +
        statCard('rose', 'users', 'Outstanding Customers', String(groupsAll.length), 'Those who owe you money') +
        statCard('green', 'banknote', 'Received Shuda', money(t.paid), 'Total received so far') +
        statCard('cyan', 'receipt', 'Total Bill', money(t.bill), 'Sale + Software + Repairing') +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('users') + 'Customer-wise Credit</h3>' +
        '<p class="card-sub">Each customer\'s total outstanding balance and entries - when a payment is received, click "Received".</p></div></div>' +
        '<div class="list-toolbar">' +
          '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="Search: customer name or number..." aria-label="Search Credit Entries" data-filter-view="udhar" data-filter-key="q" value="' + esc(q) + '"></div>' +
        '</div>' +
        '<div id="udharListArea">' + udharListAreaHtml() + '</div>' +
      '</div>' +
    '</section>';
    return html;
  }

  // ============================================================
  // 10. EXPENSE (KHARCHA) VIEW
  // ============================================================
  function expenseFormInner(prefix, exp) {
    exp = exp || {};
    var catOpts = EXPENSE_CATS.map(function (c) { return { v: c, l: c }; });
    return '' +
      fld(prefix + '-title', 'Expense Name', '<input id="' + prefix + '-title" name="title" class="input" type="text" data-suggest="expenseTitle" placeholder="E.g., Shop rent (previous expenses will be suggested)" value="' + esc(exp.title || '') + '" autocomplete="off">', 'span-2') +
      fld(prefix + '-cat', 'Category', '<select id="' + prefix + '-cat" name="category" class="input">' + optionsHtml(catOpts, exp.category || EXPENSE_CATS[0]) + '</select>') +
      fld(prefix + '-date', 'Date', '<input id="' + prefix + '-date" name="date" class="input" type="date" value="' + esc(exp.date || todayISO()) + '">') +
      fld(prefix + '-amount', 'Amount (Rs)', '<input id="' + prefix + '-amount" name="amount" class="input input-money" type="number" min="0" step="any" inputmode="decimal" placeholder="0" value="' + (exp.amount != null ? esc(exp.amount) : '') + '" data-suggest="expenseAmount">') +
      fld(prefix + '-notes', 'Notes <small>optional</small>', '<input id="' + prefix + '-notes" name="notes" class="input" type="text" placeholder="Details (optional)" value="' + esc(exp.notes || '') + '" autocomplete="off">', 'span-3');
  }

  function filteredExpenses() {
    var f = state.filters.expense;
    return db.expenses.filter(function (e) {
      if (f.category !== 'all' && e.category !== f.category) return false;
      if (f.period !== 'all' && !inPeriod(e.date, f.period)) return false;
      if (f.q && String(f.q).trim()) {
        var s = String(f.q).trim().toLowerCase();
        var hay = [e.title, e.category, e.notes, fmtDate(e.date)].join(' ').toLowerCase();
        if (hay.indexOf(s) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }

  function expenseListAreaHtml() {
    var list = filteredExpenses();
    if (!db.expenses.length) {
      return emptyState('shoppingBag', 'No expenses recorded yet', 'Bijli, kiraya, add stock or tea and refreshments expenses using the form above.');
    }
    var total = 0;
    list.forEach(function (e) { total = round2(total + e.amount); });
    var summary = '<div class="list-summary"><span class="chip">Entries: <b>' + list.length + '</b></span>' +
      '<span class="chip">Total Expenses: <b style="color:#fecdd3">' + esc(money(total)) + '</b></span></div>';
    if (!list.length) return summary + emptyState('search', 'No matching expense found', 'Try changing the search or filter.');
    var rows = list.map(function (e) {
      var linkedPay = !!e.workerPayId;
      return '<article class="entry" data-entry-id="' + esc(e.id) + '">' +
        '<div class="entry-ico t-expense">' + icon(linkedPay ? 'users' : 'shoppingBag') + '</div>' +
        '<div class="entry-main">' +
          '<div class="entry-title"><span class="cust">' + esc(e.title || 'Expenses') + '</span>' + (linkedPay ? '<span class="pill pill-info">Staff / Technician</span>' : '') + '</div>' +
          '<div class="entry-line"><b>' + esc(e.category || 'Other') + '</b></div>' +
          '<div class="entry-meta"><span class="chip">' + icon('calendar') + esc(fmtDate(e.date)) + '</span><span class="chip">' + icon(linkedPay ? 'users' : 'shoppingBag') + esc(e.category || '') + '</span></div>' +
          (e.notes ? '<div class="entry-note">Note: ' + esc(e.notes) + '</div>' : '') +
        '</div>' +
        '<div class="entry-side">' +
          '<div class="entry-amounts"><div class="entry-amount" style="color:#fecdd3">-' + esc(money(e.amount)) + '</div><div class="entry-sub">Expenses</div></div>' +
          '<div class="entry-actions">' +
            (linkedPay
              ? '<button type="button" class="icon-btn" title="Edit Payment" aria-label="Edit Payment" data-action="edit-wpay" data-id="' + esc(e.workerPayId) + '">' + icon('edit') + '</button>' +
                '<button type="button" class="icon-btn danger" title="Delete Payment" aria-label="Delete Payment" data-action="delete-wpay" data-id="' + esc(e.workerPayId) + '">' + icon('trash') + '</button>'
              : '<button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-action="edit-expense" data-id="' + esc(e.id) + '">' + icon('edit') + '</button>' +
                '<button type="button" class="icon-btn danger" title="Delete" aria-label="Delete" data-action="delete-expense" data-id="' + esc(e.id) + '">' + icon('trash') + '</button>') +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    return summary + '<div class="entry-list">' + rows + '</div>';
  }

  function renderExpenseView() {
    var f = state.filters.expense;
    var t = totals();
    var catOpts = [{ v: 'all', l: 'All Categories' }].concat(EXPENSE_CATS.map(function (c) { return { v: c, l: c }; }));
    var periodOpts = PERIODS.map(function (p) { return { v: p.v, l: p.l === 'All Time' ? 'All Times' : p.l }; });
    return '<section class="view">' +
      viewHead('EXPENSES', 'Shop Expenses',
        'Electricity, rent, new stock, tea and refreshments - enter every shop expense here so your net account stays clear. Staff / Technician salaries are also added here automatically.',
        '<span class="chip" style="padding:8px 12px">' + icon('shoppingBag') + 'Total Expenses: <b>' + esc(money(t.expense)) + '</b></span>') +
      '<div class="card card-pad">' +
        '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico acc-rose">' + icon('shoppingBag') + '</span>' +
        '<div><h3 class="card-title">Add New Expense</h3><p class="card-sub">After entering the expense, click "Save Expense".</p></div></div></div>' +
        '<form id="expenseForm" data-expense-form data-mode="add" data-prefix="exp" autocomplete="off">' +
          '<div class="form-grid">' + expenseFormInner('exp', null) + '</div>' +
          '<div class="form-actions"><span class="form-hint">' + icon('shield') + ' Data will be saved securely in the browser</span>' +
          '<button type="button" class="btn btn-ghost" data-action="reset-form" data-form="expenseForm">' + icon('refresh') + ' Clear</button>' +
          '<button type="submit" class="btn btn-primary">' + icon('check') + ' Save Expense</button></div>' +
        '</form>' +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('receipt') + 'All Expenses</h3><p class="card-sub">Filter by category or time.</p></div></div>' +
        '<div class="list-toolbar">' +
          '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="Search: expense, category, note..." aria-label="Search Expenses" data-filter-view="expense" data-filter-key="q" value="' + esc(f.q) + '"></div>' +
          '<select class="input" aria-label="Category filter" data-filter-view="expense" data-filter-key="category">' + optionsHtml(catOpts, f.category) + '</select>' +
          '<select class="input" aria-label="Period filter" data-filter-view="expense" data-filter-key="period">' + optionsHtml(periodOpts, f.period) + '</select>' +
        '</div>' +
        '<div id="expenseListArea">' + expenseListAreaHtml() + '</div>' +
      '</div>' +
    '</section>';
  }

  // ============================================================
  // 11. WORKERS (LARKAY) VIEW
  // ============================================================
  function workerStats(w) {
    var jobs = 0, total = 0;
    allTx().forEach(function (t) {
      if (t.workerId === w.id) { jobs++; total = round2(total + t.amount); }
    });
    var paid = 0, payCount = 0;
    db.workerPays.forEach(function (p) {
      if (p.workerId === w.id) { paid = round2(paid + p.amount); payCount++; }
    });
    return { jobs: jobs, total: total, paid: paid, payCount: payCount };
  }

  function filteredWorkerPays() {
    var f = state.filters.workers;
    return db.workerPays.filter(function (p) {
      if (f.payWorker !== 'all' && p.workerId !== f.payWorker) return false;
      return true;
    }).sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }

  function workerPayEntryHtml(p) {
    var name = workerNameOf(p.workerId, p.workerName) || 'Worker';
    var av = avatarClasses[hashStr(name) % avatarClasses.length];
    return '<article class="entry">' +
      '<div class="avatar ' + av + '" style="width:44px;height:44px;border-radius:14px;font-size:.92rem">' + esc(initials(name)) + '</div>' +
      '<div class="entry-main">' +
        '<div class="entry-title"><span class="cust">' + esc(name) + '</span><span class="pill pill-info">' + esc(p.kind || 'Payment') + '</span></div>' +
        '<div class="entry-line">Payment made to staff</div>' +
        '<div class="entry-meta"><span class="chip">' + icon('calendar') + esc(fmtDate(p.date)) + '</span><span class="chip">' + icon('banknote') + esc(p.kind || 'Payment') + '</span></div>' +
        (p.notes ? '<div class="entry-note">Note: ' + esc(p.notes) + '</div>' : '') +
      '</div>' +
      '<div class="entry-side">' +
        '<div class="entry-amounts"><div class="entry-amount" style="color:#ddd6fe">-' + esc(money(p.amount)) + '</div><div class="entry-sub">Paid</div></div>' +
        '<div class="entry-actions">' +
          '<button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-action="edit-wpay" data-id="' + esc(p.id) + '">' + icon('edit') + '</button>' +
          '<button type="button" class="icon-btn danger" title="Delete" aria-label="Delete" data-action="delete-wpay" data-id="' + esc(p.id) + '">' + icon('trash') + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function workerPaysAreaHtml() {
    var list = filteredWorkerPays();
    var f = state.filters.workers;
    if (!db.workerPays.length) {
      return emptyState('coins', 'No payments made to staff yet', 'Click "Payment" on a Staff / Technician card to record a salary or advance here.');
    }
    var total = 0;
    list.forEach(function (p) { total = round2(total + p.amount); });
    var summary = '<div class="list-summary"><span class="chip">Payments: <b>' + list.length + '</b></span>' +
      '<span class="chip">Total Paid: <b style="color:#ddd6fe">' + esc(money(total)) + '</b></span></div>';
    if (!list.length) return summary + emptyState('search', 'No payments found for this staff member', 'Filter "All Staff" to view all payments.');
    return summary + '<div class="entry-list">' + list.map(workerPayEntryHtml).join('') + '</div>';
  }

  function workerCardsHtml() {
    if (!db.workers.length) {
      return '<div class="card card-pad">' + emptyState('users', 'No staff members added yet', 'Add staff names using the form above - then track each person\'s jobs and payments separately.') + '</div>';
    }
    return '<div class="workers-grid">' + db.workers.map(function (w, idx) {
      var st = workerStats(w);
      var av = avatarClasses[(hashStr(w.name) + idx) % avatarClasses.length];
      var sub = [w.role || 'Staff / Technician', w.phone || ''].filter(Boolean).join(' · ');
      return '<div class="worker-card">' +
        '<div class="worker-top"><div class="avatar ' + av + '">' + esc(initials(w.name)) + '</div>' +
          '<div class="worker-who"><div class="worker-name">' + esc(w.name) + '</div><div class="worker-role">' + esc(sub) + '</div></div>' +
        '</div>' +
        '<div class="worker-stats">' +
          '<div class="w-stat w-kaam"><span>Work Total</span><strong>' + esc(money(st.total)) + '</strong></div>' +
          '<div class="w-stat w-diya"><span>Total Paid</span><strong>' + esc(money(st.paid)) + '</strong></div>' +
        '</div>' +
        '<div class="worker-salary">' +
          '<span class="chip">' + icon('clipboard') + '<b>' + st.jobs + '</b> jobs</span>' +
          (w.salary > 0 ? '<span class="chip">' + icon('coins') + 'Salary: <b>' + esc(money(w.salary)) + '</b> / month</span>' : '') +
        '</div>' +
        '<div class="worker-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="pay-worker" data-id="' + esc(w.id) + '">' + icon('banknote') + ' Payment</button>' +
          '<button type="button" class="icon-btn" title="Edit Staff Details" aria-label="Edit" data-action="edit-worker" data-id="' + esc(w.id) + '">' + icon('edit') + '</button>' +
          '<button type="button" class="icon-btn danger" title="Delete Staff Member" aria-label="Delete" data-action="delete-worker" data-id="' + esc(w.id) + '">' + icon('trash') + '</button>' +
        '</div>' +
      '</div>';
    }).join('') + '</div>';
  }

  function renderWorkersView() {
    var totalPaid = 0;
    db.workerPays.forEach(function (p) { totalPaid = round2(totalPaid + p.amount); });
    var workerOpts = [{ v: 'all', l: 'All Staff' }].concat(db.workers.map(function (w) { return { v: w.id, l: w.name }; }));
    return '<section class="view">' +
      viewHead('STAFF', 'Staff Ledger',
        'Staff details, total work completed, salaries paid, and advance records.',
        '<span class="chip" style="padding:8px 12px">' + icon('banknote') + 'Total Paid: <b>' + esc(money(totalPaid)) + '</b></span>') +
      '<div class="card card-pad">' +
        '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico acc-violet">' + icon('userPlus') + '</span>' +
        '<div><h3 class="card-title">Add New Staff Member</h3><p class="card-sub">Name is required - phone, role, and salary are optional.</p></div></div></div>' +
        '<form id="workerForm" data-worker-form autocomplete="off"><div class="form-grid">' +
          fld('w-name', 'Technician Name', '<input id="w-name" name="name" class="input" type="text" data-suggest="workerName" placeholder="E.g., Ali Raza" required autocomplete="off">') +
          fld('w-phone', 'Phone Number <small>optional</small>', '<input id="w-phone" name="phone" class="input" type="tel" data-suggest="phone" placeholder="03xx-xxxxxxx" inputmode="tel" autocomplete="off">') +
          fld('w-role', 'Role <small>optional</small>', '<input id="w-role" name="role" class="input" type="text" data-suggest="workerRole" placeholder="Salesman / Technician" autocomplete="off">') +
          fld('w-salary', 'Salary (Rs) <small>optional</small>', '<input id="w-salary" name="salary" class="input input-money" type="number" min="0" step="1" inputmode="decimal" data-suggest="salary" placeholder="0">') +
        '</div><div class="form-actions"><span class="form-hint">' + icon('shield') + ' Staff records are saved in your browser</span>' +
        '<button type="submit" class="btn btn-primary">' + icon('userPlus') + ' Add Staff Member</button></div></form>' +
      '</div>' +
      '<div class="mt" id="workerCards">' + workerCardsHtml() + '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('coins') + 'Technician Payments</h3><p class="card-sub">Salary, advance, or bonus - every payment given is recorded here and also added to Expenses.</p></div></div>' +
        '<div class="list-toolbar">' +
          '<select class="input" aria-label="Staff Filter" data-filter-view="workers" data-filter-key="payWorker">' + optionsHtml(workerOpts, state.filters.workers.payWorker) + '</select>' +
        '</div>' +
        '<div id="workerPaysArea">' + workerPaysAreaHtml() + '</div>' +
      '</div>' +
    '</section>';
  }

  // ============================================================
  // 11.2 SHOP KEEPER VIEW
  // ============================================================
  function keeperEntryLabel(e) {
    return (e.direction === 'pay' ? 'Received − ' : 'Pending + ') + (e.kind || 'Other');
  }

  function filteredKeeperEntries() {
    var f = state.filters.shopkeepers;
    var list = db.shopkeeperPays.filter(function (e) {
      if (f.keeper !== 'all') {
        if (f.keeper === 'none') { if (getKeeper(e.keeperId)) return false; }
        else if (e.keeperId !== f.keeper) return false;
      }
      if (f.q && String(f.q).trim()) {
        var s = String(f.q).trim().toLowerCase();
        var digits = normPhone(f.q);
        var kn = keeperNameOf(e.keeperId, e.keeperName);
        var hay = [kn, e.kind, e.notes, e.company, e.model, e.appleId, fmtDate(e.date)].join(' ').toLowerCase();
        if (hay.indexOf(s) === -1 && !(digits && normPhone(keeperPhoneOf(e.keeperId)).indexOf(digits) !== -1)) return false;
      }
      return true;
    });
    return list.sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }

  function keeperEntryHtml(e, runningBal) {
    var name = keeperNameOf(e.keeperId, e.keeperName) || 'Store Keeper';
    var isPay = e.direction === 'pay';
    var av = avatarClasses[hashStr(name) % avatarClasses.length];
    var runHtml = '';
    if (runningBal != null) {
      var runLabel = runningBal < -0.004 ? ('Advance ' + money(-runningBal)) : ('Pending ' + money(Math.max(0, runningBal)));
      runHtml = '<span class="chip">' + icon('wallet') + 'Ledger: <b>' + esc(runLabel) + '</b></span>';
    }
    return '<article class="entry">' +
      '<div class="avatar ' + av + '" style="width:44px;height:44px;border-radius:14px;font-size:.92rem">' + esc(initials(name)) + '</div>' +
      '<div class="entry-main">' +
        '<div class="entry-title"><span class="cust">' + esc(name) + '</span><span class="pill ' + (isPay ? 'pill-paid' : 'pill-pending') + '">' + (isPay ? 'Received' : 'Pending') + '</span></div>' +
        '<div class="entry-line">' + esc(e.kind || 'Other') + (keeperPhoneOf(e.keeperId) ? ' · ' + esc(keeperPhoneOf(e.keeperId)) : '') + '</div>' +
        (function () {
          var dv = [e.company, e.model].filter(Boolean).join(' ');
          return (dv || e.appleId)
            ? '<div class="entry-device">' +
              (dv ? '<span class="chip">' + icon('smartphone') + esc(dv) + '</span>' : '') +
              (e.appleId ? '<span class="chip">' + icon('lock') + 'Apple ID: <b>' + esc(e.appleId) + '</b></span>' : '') +
              '</div>'
            : '';
        })() +
        '<div class="entry-meta"><span class="chip">' + icon('calendar') + esc(fmtDate(e.date)) + '</span><span class="chip">' + icon(isPay ? 'banknote' : 'receipt') + esc(keeperEntryLabel(e)) + '</span>' + runHtml + '</div>' +
        (e.notes ? '<div class="entry-note">Note: ' + esc(e.notes) + '</div>' : '') +
      '</div>' +
      '<div class="entry-side">' +
        '<div class="entry-amounts"><div class="entry-amount" style="color:' + (isPay ? '#a7f3d0' : '#fde68a') + '">' + (isPay ? '−' : '+') + esc(money(e.amount)) + '</div><div class="entry-sub">' + (isPay ? 'Received' : 'Pending barha') + '</div></div>' +
        '<div class="entry-actions">' +
          '<button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-action="edit-spay" data-id="' + esc(e.id) + '">' + icon('edit') + '</button>' +
          '<button type="button" class="icon-btn danger" title="Delete" aria-label="Delete" data-action="delete-spay" data-id="' + esc(e.id) + '">' + icon('trash') + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function keeperKhataHtml(f) {
    if (!f || f.keeper === 'all') return '';
    if (f.keeper === 'none') {
      var orphanCount = db.shopkeeperPays.filter(function (e) { return !getKeeper(e.keeperId); }).length;
      return '<div class="keeper-khata keeper-khata-orphan">' +
        '<div class="keeper-khata-head"><div class="keeper-khata-who"><div class="keeper-khata-title">Deleted Store Keeper\'s Ledger</div>' +
        '<div class="keeper-khata-sub">' + orphanCount + ' entries — their store keeper has been deleted from the list.</div></div>' +
        '<button type="button" class="btn btn-ghost btn-xs" data-action="keeper-khata-all">' + icon('users') + ' All Keepers</button></div></div>';
    }
    var k = getKeeper(f.keeper);
    if (!k) return '';
    var s = keeperSummary(k);
    var av = avatarClasses[hashStr(k.name) % avatarClasses.length];
    var pendColor = s.pending > 0.004 ? '#fde68a' : s.advance > 0.004 ? '#93c5fd' : '#6ee7b7';
    var pendLabel = s.advance > 0.004 && s.pending <= 0.004 ? 'Advance' : 'Pending';
    var pendVal = s.advance > 0.004 && s.pending <= 0.004 ? s.advance : s.pending;
    return '<div class="keeper-khata">' +
      '<div class="keeper-khata-head">' +
        '<div class="avatar ' + av + '" style="width:46px;height:46px;border-radius:15px">' + esc(initials(k.name)) + '</div>' +
        '<div class="keeper-khata-who">' +
          '<div class="keeper-khata-title">' + esc(k.name) + '\'s Ledger</div>' +
          '<div class="keeper-khata-sub">' + esc(['Store Keeper', k.phone || '', s.count + ' entries'].filter(Boolean).join(' · ')) + '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-ghost btn-xs" data-action="keeper-khata-all">' + icon('users') + ' All Keepers</button>' +
      '</div>' +
      '<div class="keeper-khata-grid">' +
        '<div class="kk-cell"><span>Total Payment</span><strong style="color:#a5f3fc">' + esc(money(s.total)) + '</strong></div>' +
        '<div class="kk-cell"><span>Received</span><strong style="color:#a7f3d0">' + esc(money(s.received)) + '</strong></div>' +
        '<div class="kk-cell kk-total"><span>' + pendLabel + '</span><strong style="color:' + pendColor + '">' + esc(money(pendVal)) + '</strong></div>' +
      '</div>' +
      '<div class="worker-actions keeper-khata-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="spay-add" data-id="' + esc(k.id) + '" data-dir="pay">' + icon('banknote') + ' Received</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="spay-add" data-id="' + esc(k.id) + '" data-dir="charge">' + icon('plus') + ' Pending</button>' +
        '<button type="button" class="btn btn-wa btn-sm" data-action="keeper-wa" data-id="' + esc(k.id) + '">' + icon('wa') + ' WhatsApp</button>' +
      '</div>' +
    '</div>';
  }

  function keeperEntriesAreaHtml() {
    var list = filteredKeeperEntries();
    var f = state.filters.shopkeepers;
    if (!db.shopkeeperPays.length) {
      return emptyState('coins', 'No ledger entries recorded for any store keeper yet', 'On a store keeper\'s card, click "Pending" or "Received" - every entry will be recorded here.');
    }
    var runningMap = {};
    if (f.keeper !== 'all' && f.keeper !== 'none') {
      var ak = getKeeper(f.keeper);
      if (ak) {
        var asc = db.shopkeeperPays.filter(function (e) { return e.keeperId === ak.id; }).slice().sort(function (a, b) {
          return String(a.date || '').localeCompare(String(b.date || '')) || String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
        });
        var run = toNum(ak.openingBalance);
        asc.forEach(function (e) {
          run = round2(run + (e.direction === 'pay' ? -e.amount : e.amount));
          runningMap[e.id] = run;
        });
      }
    }
    var paid = 0, charge = 0;
    list.forEach(function (e) { if (e.direction === 'pay') paid = round2(paid + e.amount); else charge = round2(charge + e.amount); });
    var filtered = (f.keeper !== 'all') || (f.q && String(f.q).trim());
    var summary = '<div class="list-summary"><span class="chip">Entries: <b>' + list.length + '</b></span>' +
      '<span class="chip">Pending barha: <b style="color:#fde68a">' + esc(money(charge)) + '</b></span>' +
      '<span class="chip">Received: <b style="color:#a7f3d0">' + esc(money(paid)) + '</b></span></div>';
    if (!list.length) return summary + emptyState('search', 'No matching entry found', filtered ? 'Try changing the search or filter.' : 'Add your first entry.');
    return summary + '<div class="entry-list">' + list.map(function (e) {
      return keeperEntryHtml(e, Object.prototype.hasOwnProperty.call(runningMap, e.id) ? runningMap[e.id] : null);
    }).join('') + '</div>';
  }

  function keeperCardsHtml() {
    if (!db.shopkeepers.length) {
      return '<div class="card card-pad">' + emptyState('store', 'No store keeper added yet', 'Enter the store keeper name, phone number, and previous outstanding balance in the form above - Total Payment and separate Received and Pending totals will be calculated automatically.') + '</div>';
    }
    return '<div class="workers-grid">' + db.shopkeepers.map(function (k, idx) {
      var s = keeperSummary(k);
      var av = avatarClasses[(hashStr(k.name) + idx) % avatarClasses.length];
      var sub = ['Store Keeper', k.phone || ''].filter(Boolean).join(' · ');
      var lastMsg = lastWaEntry('keeper-msg', k.name, k.phone);
      return '<div class="worker-card keeper-card">' +
        '<div class="worker-top"><div class="avatar ' + av + '">' + esc(initials(k.name)) + '</div>' +
          '<div class="worker-who"><div class="worker-name">' + esc(k.name) + '</div><div class="worker-role">' + esc(sub) + '</div></div>' +
        '</div>' +
        '<div class="keeper-totals">' +
          '<div class="kt-row"><span>Total Payment</span><strong style="color:#a5f3fc">' + esc(money(s.total)) + '</strong></div>' +
          '<div class="kt-row"><span>Received</span><strong style="color:#a7f3d0">' + esc(money(s.received)) + '</strong></div>' +
          '<div class="kt-row kt-pending"><span>Pending</span><strong style="color:' + (s.pending > 0.004 ? '#fde68a' : '#6ee7b7') + '">' + esc(money(s.pending)) + '</strong></div>' +
        '</div>' +
        '<div class="worker-salary">' +
          '<span class="chip">' + icon('clipboard') + '<b>' + s.count + '</b> entries</span>' +
          (s.charge > 0 ? '<span class="chip">' + icon('trendingUp') + 'New Pending: <b>' + esc(money(s.charge)) + '</b></span>' : '') +
          (s.advance > 0.004 ? '<span class="chip" style="color:#93c5fd">' + icon('coins') + 'Advance: <b>' + esc(money(s.advance)) + '</b></span>' : '') +
          (lastMsg ? '<span class="chip">' + icon('wa') + 'Msg: ' + esc(fmtDate(String(lastMsg.at).slice(0, 10))) + '</span>' : '') +
        '</div>' +
        (k.notes ? '<div class="keeper-note">' + icon('fileText') + '<span>' + esc(k.notes) + '</span></div>' : '') +
        '<div class="worker-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="spay-add" data-id="' + esc(k.id) + '" data-dir="pay">' + icon('banknote') + ' Received</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="spay-add" data-id="' + esc(k.id) + '" data-dir="charge">' + icon('plus') + ' Pending</button>' +
          '<button type="button" class="btn btn-ghost btn-sm keeper-khata-btn" data-action="keeper-khata" data-id="' + esc(k.id) + '">' + icon('fileText') + ' Open Ledger</button>' +
          '<button type="button" class="btn btn-wa btn-sm" data-action="keeper-wa" data-id="' + esc(k.id) + '">' + icon('wa') + ' WhatsApp</button>' +
          '<button type="button" class="icon-btn" title="Edit Store Keeper" aria-label="Edit" data-action="edit-keeper" data-id="' + esc(k.id) + '">' + icon('edit') + '</button>' +
          '<button type="button" class="icon-btn danger" title="Delete Store Keeper" aria-label="Delete" data-action="delete-keeper" data-id="' + esc(k.id) + '">' + icon('trash') + '</button>' +
        '</div>' +
      '</div>';
    }).join('') + '</div>';
  }

  function renderShopkeeperView() {
    var f = state.filters.shopkeepers;
    var totalAll = 0, recvAll = 0, pendAll = 0, advAll = 0;
    db.shopkeepers.forEach(function (k) {
      var s = keeperSummary(k);
      totalAll = round2(totalAll + s.total);
      recvAll = round2(recvAll + s.received);
      pendAll = round2(pendAll + s.pending);
      advAll = round2(advAll + s.advance);
    });
    var keeperOpts = [{ v: 'all', l: 'All Store Keepers' }].concat(db.shopkeepers.map(function (k) { return { v: k.id, l: k.name }; }));
    if (db.shopkeeperPays.some(function (e) { return !getKeeper(e.keeperId); })) keeperOpts.push({ v: 'none', l: 'Deleted Store Keeper' });
    return '<section class="view">' +
      viewHead('SHOP KEEPER LEDGER', 'Store Keeper \'s Ledger',
        'Every shop keeper in the market has a separate account — such as Capital Mobile. Each keeper\'s Total Payment, Received and Pending will appear separately; as you type a name, previous names will be suggested. On each card, click "Open Ledger".',
        '<span class="chip" style="padding:8px 12px">' + icon('store') + 'Store Keepers: <b>' + db.shopkeepers.length + '</b></span>') +
      '<div class="stats-grid">' +
        statCard('cyan', 'wallet', 'Total Payment', money(totalAll), 'Total ledger of all shop keepers') +
        statCard('green', 'banknote', 'Received', money(recvAll), 'Payments already received') +
        statCard('amber', 'coins', 'Pending', money(pendAll), advAll > 0.004 ? ('Advances as well: ' + money(advAll)) : 'Remaining payment') +
        statCard('blue', 'store', 'Store Keepers', String(db.shopkeepers.length), 'A separate ledger for each store keeper') +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico acc-blue">' + icon('store') + '</span>' +
        '<div><h3 class="card-title">Add New Store Keeper</h3><p class="card-sub">Name is required — such as Capital Mobile. Names added previously will be suggested as you type. Phone, previous outstanding balance and notes are optional.</p></div></div></div>' +
        '<form id="shopkeeperForm" data-skeeper-form autocomplete="off"><div class="form-grid">' +
          fld('sk-name', 'Store Keeper / Shop Name', '<input id="sk-name" name="name" class="input" type="text" data-suggest="keeperName" placeholder="E.g., Capital Mobile (previous names will be suggested)" required autocomplete="off">', 'span-2') +
          fld('sk-phone', 'Phone Number <small>optional</small>', '<input id="sk-phone" name="phone" class="input" type="tel" data-suggest="phone" placeholder="03xx-xxxxxxx" inputmode="tel" autocomplete="off">') +
          fld('sk-opening', 'Previous Outstanding (Rs) <small>optional</small>', '<input id="sk-opening" name="openingBalance" class="input input-money" type="number" step="1" inputmode="decimal" placeholder="0">') +
          fld('sk-notes', 'Notes <small>optional</small>', '<input id="sk-notes" name="notes" class="input" type="text" placeholder="CNIC, address, or other details" autocomplete="off">', 'span-4') +
        '</div><div class="form-actions"><span class="form-hint">' + icon('shield') + ' The shop keeper\'s ledger will be saved in the browser</span>' +
        '<button type="submit" class="btn btn-primary">' + icon('store') + ' Add Store Keeper</button></div></form>' +
      '</div>' +
      '<div class="mt" id="shopkeeperCards">' + keeperCardsHtml() + '</div>' +
      '<div class="card card-pad mt" id="keeperLedgerCard">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('fileText') + 'Store Keeper Ledger Entries</h3><p class="card-sub">"Pending" increases Total Payment and Pending (credit, stock, cash), while "Received" reduces Pending. To view any keeper\'s separate ledger, click <b>Open Ledger</b> on their card or select from the list below.</p></div>' +
          ((f.keeper !== 'all' || (f.q && String(f.q).trim())) ? '<button type="button" class="btn btn-ghost btn-sm" data-action="keeper-khata-all">' + icon('users') + ' Show All</button>' : '') +
        '</div>' +
        '<div id="keeperKhataArea">' + keeperKhataHtml(f) + '</div>' +
        '<div class="list-toolbar">' +
          '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="Search: store keeper, type, note..." aria-label="Shop keeper entry search" data-filter-view="shopkeepers" data-filter-key="q" value="' + esc(f.q) + '"></div>' +
          '<select class="input" aria-label="Shop keeper filter" data-filter-view="shopkeepers" data-filter-key="keeper">' + optionsHtml(keeperOpts, f.keeper) + '</select>' +
        '</div>' +
        '<div id="shopkeeperEntriesArea">' + keeperEntriesAreaHtml() + '</div>' +
      '</div>' +
      keeperDatalistHtml() +
    '</section>';
  }

  // ============================================================
  // 11.3 FULL-PAGE STORE KEEPER LEDGER (such as Jaguar Mobile)
  // ============================================================
  function currentKeeperId() {
    var m = String(location.hash || '').match(/^#\/?keeper\/([^?]+)/);
    if (!m) return '';
    try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
  }

  function keeperEntriesFor(id) {
    return db.shopkeeperPays.filter(function (e) { return e.keeperId === id; }).sort(function (a, b) {
      return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }

  function keeperRunningMap(k, list) {
    var map = {};
    var asc = list.slice().sort(function (a, b) {
      return String(a.date || '').localeCompare(String(b.date || '')) || String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
    });
    var run = toNum(k.openingBalance);
    asc.forEach(function (e) {
      run = round2(run + (e.direction === 'pay' ? -e.amount : e.amount));
      map[e.id] = run;
    });
    return map;
  }

  function keeperPageHistoryHtml(id) {
    var k = getKeeper(id);
    if (!k) return '';
    var f = state.filters.shopkeepers;
    var q = String(f.q || '').trim().toLowerCase();
    var all = keeperEntriesFor(id);
    var list = all.filter(function (e) {
      if (!q) return true;
      var hay = [e.kind, e.direction === 'pay' ? 'received pay' : 'pending charge', e.company, e.model, e.appleId, e.notes, fmtDate(e.date)].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    var runMap = keeperRunningMap(k, all);
    var paid = 0, charge = 0;
    all.forEach(function (e) { if (e.direction === 'pay') paid = round2(paid + e.amount); else charge = round2(charge + e.amount); });
    var summary = '<div class="list-summary">' +
      '<span class="chip">Total Entries: <b>' + all.length + '</b></span>' +
      '<span class="chip">Pending barha: <b style="color:#fde68a">' + esc(money(charge)) + '</b></span>' +
      '<span class="chip">Received: <b style="color:#a7f3d0">' + esc(money(paid)) + '</b></span>' +
      (q ? '<span class="chip">Search Result: <b>' + list.length + '</b></span>' : '') +
      '</div>';
    if (!all.length) return emptyState('receipt', 'There are no entries in this ledger yet', 'Click "Received" or "Pending" above - every entry is saved as history in this ledger.');
    if (!list.length) return summary + emptyState('search', 'No matching entry found', 'Change the search and try again.');
    return summary + '<div class="entry-list">' + list.map(function (e) {
      return keeperEntryHtml(e, Object.prototype.hasOwnProperty.call(runMap, e.id) ? runMap[e.id] : null);
    }).join('') + '</div>';
  }

  function renderKeeperKhataPage() {
    var id = currentKeeperId();
    var k = getKeeper(id);
    if (!k) {
      return '<section class="view">' +
        viewHead('SHOP KEEPER LEDGER', 'Ledger not found', 'This shop keeper does not exist — they may have been deleted. Go back to all keepers below.') +
        '<div class="card card-pad">' +
          emptyState('store', 'Shop keeper not found', 'Open the list of all shop keepers and select the account again.') +
          '<div class="worker-actions" style="justify-content:center"><a class="btn btn-primary btn-sm" href="#shopkeeper">' + icon('users') + ' All Store Keepers</a></div>' +
        '</div>' +
      '</section>';
    }
    var s = keeperSummary(k);
    var av = avatarClasses[hashStr(k.name) % avatarClasses.length];
    var pendLabel = s.advance > 0.004 && s.pending <= 0.004 ? 'Advance' : 'Pending';
    var pendVal = s.advance > 0.004 && s.pending <= 0.004 ? s.advance : s.pending;
    var open = round2(toNum(k.openingBalance));
    var f = state.filters.shopkeepers;
    return '<section class="view keeper-page">' +
      '<div class="keeper-page-nav">' +
        '<a class="btn btn-ghost btn-sm" href="#shopkeeper">' + icon('users') + ' All Store Keepers</a>' +
        '<span class="chip">' + icon('store') + 'Store Keeper \'s Ledger</span>' +
      '</div>' +
      '<div class="card card-pad keeper-hero">' +
        '<div class="keeper-hero-head">' +
          '<div class="avatar ' + av + '" style="width:58px;height:58px;border-radius:18px;font-size:1.1rem">' + esc(initials(k.name)) + '</div>' +
          '<div class="keeper-hero-who">' +
            '<div class="keeper-hero-name">' + esc(k.name) + '</div>' +
            '<div class="keeper-hero-sub">' + esc(['Store Keeper', k.phone || '', s.count + ' entries'].filter(Boolean).join(' · ')) + '</div>' +
            (k.notes ? '<div class="keeper-hero-note">' + icon('fileText') + '<span>' + esc(k.notes) + '</span></div>' : '') +
          '</div>' +
          '<div class="keeper-hero-edit">' +
            '<button type="button" class="btn btn-ghost btn-sm" data-action="edit-keeper" data-id="' + esc(k.id) + '">' + icon('edit') + ' Edit</button>' +
          '</div>' +
        '</div>' +
        '<div class="stats-grid keeper-hero-stats">' +
          statCard('cyan', 'wallet', 'Total Payment', money(s.total), 'Previous + new outstanding') +
          statCard('green', 'banknote', 'Received', money(s.received), 'Payments received so far') +
          statCard('amber', 'coins', pendLabel, money(pendVal), s.pending > 0.004 ? 'Still remaining' : 'No outstanding balance') +
          statCard('blue', 'fileText', 'Total Entries', String(s.count), open !== 0 ? ('Previous Balance: ' + money(open)) : 'All entries in this ledger') +
        '</div>' +
        '<div class="worker-actions keeper-hero-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="spay-add" data-id="' + esc(k.id) + '" data-dir="pay">' + icon('banknote') + ' Received</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="spay-add" data-id="' + esc(k.id) + '" data-dir="charge">' + icon('plus') + ' Pending</button>' +
          '<button type="button" class="btn btn-wa btn-sm" data-action="keeper-wa" data-id="' + esc(k.id) + '">' + icon('wa') + ' WhatsApp</button>' +
          '<button type="button" class="icon-btn danger" title="Delete Store Keeper" aria-label="Delete" data-action="delete-keeper" data-id="' + esc(k.id) + '">' + icon('trash') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('receipt') + esc(k.name) + '\'s Total History</h3><p class="card-sub">All entries of this ledger - newest first. Each entry also shows the running balance (Pending / Advance).</p></div></div>' +
        '<div class="list-toolbar">' +
          '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="Search: type, model, Apple ID, note..." aria-label="Search in this ledger" data-filter-view="shopkeepers" data-filter-key="q" value="' + esc(f.q) + '"></div>' +
        '</div>' +
        '<div id="keeperPageHistory">' + keeperPageHistoryHtml(id) + '</div>' +
      '</div>' +
    '</section>';
  }

  // ============================================================
  // 11.5 ICLOUD ID VIEW
  // ============================================================
  function icloudFormInner(prefix, rec) {
    rec = rec || {};
    return '<div class="cust-hint span-4" data-cust-hint hidden></div>' +
      fld(prefix + '-username', 'iCloud Username (Email)', '<input id="' + prefix + '-username" name="username" class="input" type="text" placeholder="e.g., ali.raza@icloud.com" value="' + esc(rec.username || '') + '" required autocomplete="off" autocapitalize="off" spellcheck="false">', 'span-2') +
      fld(prefix + '-password', 'Password <small>8+ characters</small>', '<div class="input-row"><input id="' + prefix + '-password" name="password" class="input input-pass" type="text" placeholder="Enter password" value="' + esc(rec.password || '') + '" required minlength="8" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="btn btn-ghost btn-sm" data-action="gen-pass" data-target="' + prefix + '-password" title="Generate a random strong password">' + icon('refresh') + ' Generate</button></div>', 'span-2') +
      fld(prefix + '-phone', 'Phone No', '<input id="' + prefix + '-phone" name="phone" class="input" type="tel" data-suggest="phone" placeholder="03xx-xxxxxxx" value="' + esc(rec.phone || '') + '" inputmode="tel" autocomplete="off">') +
      fld(prefix + '-birthday', 'Birthday Date', '<input id="' + prefix + '-birthday" name="birthday" class="input" type="date" value="' + esc(rec.birthday || '') + '">') +
      fld(prefix + '-label', 'Customer / Label <small>optional</small>', '<input id="' + prefix + '-label" name="label" class="input" type="text" placeholder="Whose ID is this? e.g., Ali Raza" value="' + esc(rec.label || '') + '" autocomplete="off">', 'span-2') +
      fld(prefix + '-notes', 'Notes <small>optional</small>', '<input id="' + prefix + '-notes" name="notes" class="input" type="text" placeholder="Recovery email, security question, or other details" value="' + esc(rec.notes || '') + '" autocomplete="off">', 'span-4');
  }

  function filteredIcloud() {
    var f = state.filters.icloud;
    var q = String(f.q || '').trim().toLowerCase();
    return db.icloud.filter(function (r) {
      if (!q) return true;
      var hay = [r.username, r.phone, r.label, fmtDate(r.birthday), r.birthday, r.notes].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    }).sort(function (a, b) {
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
  }

  function icloudListAreaHtml() {
    if (!db.icloud.length) {
      return emptyState('cloud', 'No iCloud ID saved yet', 'Enter the username, phone number, birthday, and password in the form above to save the first iCloud ID.');
    }
    var list = filteredIcloud();
    var summary = '<div class="list-summary"><span class="chip">Total iCloud IDs: <b>' + db.icloud.length + '</b></span>' +
      (list.length !== db.icloud.length ? '<span class="chip">Search Result: <b>' + list.length + '</b></span>' : '') + '</div>';
    if (!list.length) return summary + emptyState('search', 'No matching iCloud ID found', 'Change the search and try again.');
    var rows = list.map(function (r) {
      var shown = !!icloudVisible[r.id];
      var label = (r.label || '').trim();
      var saved = r.createdAt ? fmtDate(String(r.createdAt).slice(0, 10)) : '';
      var sub = [label, saved ? 'Saved ' + saved : ''].filter(Boolean).join(' · ');
      return '<article class="icloud-card">' +
        '<div class="icloud-head">' +
          '<div class="icloud-ico">' + icon('cloud') + '</div>' +
          '<div class="icloud-who">' +
            '<div class="icloud-user">' + esc(r.username || 'iCloud ID') + '</div>' +
            '<div class="icloud-sub">' + esc(sub || 'iCloud ID') + '</div>' +
          '</div>' +
          '<div class="entry-actions">' +
            '<button type="button" class="icon-btn" title="Edit" aria-label="Edit" data-action="edit-icloud" data-id="' + esc(r.id) + '">' + icon('edit') + '</button>' +
            '<button type="button" class="icon-btn danger" title="Delete" aria-label="Delete" data-action="delete-icloud" data-id="' + esc(r.id) + '">' + icon('trash') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="icloud-fields">' +
          '<div class="icl-field"><span class="icl-label">' + icon('user') + 'Username</span><div class="icl-val"><code class="icl-code">' + esc(r.username || '—') + '</code>' +
            (r.username ? '<button type="button" class="icon-btn icl-copy" title="Copy username" aria-label="Copy username" data-action="copy-icloud" data-id="' + esc(r.id) + '" data-field="username">' + icon('copy') + '</button>' : '') + '</div></div>' +
          '<div class="icl-field"><span class="icl-label">' + icon('phone') + 'Phone No</span><div class="icl-val"><span class="icl-text">' + esc(r.phone || '—') + '</span>' +
            (r.phone ? '<button type="button" class="icon-btn icl-copy" title="Copy phone number" aria-label="Copy phone number" data-action="copy-icloud" data-id="' + esc(r.id) + '" data-field="phone">' + icon('copy') + '</button>' : '') + '</div></div>' +
          '<div class="icl-field"><span class="icl-label">' + icon('calendar') + 'Birthday Date</span><div class="icl-val"><span class="icl-text">' + esc(r.birthday ? fmtDate(r.birthday) : '—') + '</span></div></div>' +
          '<div class="icl-field"><span class="icl-label">' + icon('lock') + 'Password</span><div class="icl-val"><code class="icl-code' + (shown ? '' : ' masked') + '">' + esc(shown ? (r.password || '') : '••••••••') + '</code>' +
            '<button type="button" class="icon-btn icl-copy" title="' + (shown ? 'Hide Password' : 'Show Password') + '" aria-label="' + (shown ? 'Hide Password' : 'Show Password') + '" data-action="toggle-icloud-pass" data-id="' + esc(r.id) + '">' + icon(shown ? 'eyeOff' : 'eye') + '</button>' +
            (r.password ? '<button type="button" class="icon-btn icl-copy" title="Copy password" aria-label="Copy password" data-action="copy-icloud" data-id="' + esc(r.id) + '" data-field="password">' + icon('copy') + '</button>' : '') + '</div></div>' +
        '</div>' +
        (r.notes ? '<div class="icloud-note">' + icon('fileText') + '<span>Note: ' + esc(r.notes) + '</span></div>' : '') +
      '</article>';
    }).join('');
    return summary + '<div class="icloud-list">' + rows + '</div>';
  }

  function renderIcloudView() {
    var f = state.filters.icloud;
    return '<section class="view">' +
      viewHead('ICLOUD ID', 'iCloud ID Banayein',
        'Apple / iCloud ID banane for Username, Phone No, Birthday date and password are saved here securely — copy or edit them whenever needed.',
        '<span class="chip" style="padding:8px 12px">' + icon('cloud') + 'Total IDs: <b>' + db.icloud.length + '</b></span>') +
      '<div class="card card-pad">' +
        '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico acc-cyan">' + icon('cloud') + '</span>' +
        '<div><h3 class="card-title">Save New iCloud ID</h3><p class="card-sub">Username and Password are required — Phone No, Birthday date and other details are optional.</p></div></div></div>' +
        '<form id="icloudForm" data-icloud-form data-mode="add" autocomplete="off">' +
          '<div class="form-grid">' + icloudFormInner('icl', null) + '</div>' +
          '<div class="form-actions"><span class="form-hint">' + icon('shield') + ' This information is saved only in your browser</span>' +
          '<button type="button" class="btn btn-ghost" data-action="reset-form" data-form="icloudForm">' + icon('refresh') + ' Clear</button>' +
          '<button type="submit" class="btn btn-primary">' + icon('check') + ' Save iCloud ID</button></div>' +
        '</form>' +
      '</div>' +
      '<div class="card card-pad mt">' +
        '<div class="card-head"><div><h3 class="card-title">' + icon('lock') + 'Saved iCloud IDs</h3><p class="card-sub">Passwords are hidden - click the eye button to view or the copy button to copy.</p></div></div>' +
        '<div class="list-toolbar">' +
          '<div class="search-box">' + icon('search') + '<input type="search" class="input" placeholder="Search: username, phone, label, note..." aria-label="iCloud ID search" data-filter-view="icloud" data-filter-key="q" value="' + esc(f.q) + '"></div>' +
        '</div>' +
        '<div id="icloudListArea">' + icloudListAreaHtml() + '</div>' +
      '</div>' +
    '</section>';
  }

  // ============================================================
  // 12. BACKUP / SETTINGS VIEW
  // ============================================================
  function dataSizeLabel() {
    try {
      var bytes = new Blob([JSON.stringify(db)]).size;
      if (bytes < 1024) return bytes + ' B';
      return (bytes / 1024).toFixed(1) + ' KB';
    } catch (e) { return '—'; }
  }

  // ---------- Owner: Staff Login Access (Allow / Block) ----------
  function pendingAccessCount() {
    return accessState.rows.filter(function (r) { return (r.status || 'pending') === 'pending'; }).length;
  }
  function loadAccessRequests() {
    if (!isOwnerUser(cloud.user) || !cloud.client) return Promise.resolve();
    if (accessState.loading && accessState.promise) return accessState.promise;
    accessState.loading = true;
    accessState.error = '';
    updateAccessAreas();
    var req;
    try {
      req = cloud.client.from('access_requests')
        .select('id,email,full_name,phone,status,created_at,reviewed_at')
        .order('created_at', { ascending: false });
    } catch (e) { req = Promise.reject(e); }
    accessState.promise = Promise.resolve(req).then(function (res) {
      if (res && res.error) throw res.error;
      accessState.rows = res && Array.isArray(res.data) ? res.data : [];
      accessState.loaded = true;
      accessState.loading = false;
      accessState.error = '';
    }).catch(function (err) {
      accessState.loading = false;
      accessState.error = onlineErrMsg(err);
    }).then(function () {
      accessState.promise = null;
      updateAccessAreas();
    });
    return accessState.promise;
  }
  function updateAccessAreas() {
    var list = $('#accessListArea');
    if (list) list.innerHTML = accessListAreaHtml();
    var notice = $('#accessNoticeArea');
    if (notice) notice.innerHTML = accessNoticeHtml();
    renderTabs();
  }
  function accessRowHtml(r) {
    var st = r.status || 'pending';
    var stLabel = st === 'approved' ? 'Allowed' : st === 'rejected' ? 'Blocked' : 'Pending';
    var name = String(r.full_name || '').trim() || String(r.email || '').split('@')[0];
    var email = String(r.email || '');
    var meta = [email, r.phone].filter(Boolean).join(' · ');
    var when = r.created_at ? fmtDate(String(r.created_at).slice(0, 10)) : '';
    var actions = '';
    if (st !== 'approved') {
      actions += '<button type="button" class="btn btn-success btn-xs" data-action="access-approve" data-email="' + esc(email) + '" aria-label="Allow ' + esc(email) + '">' + icon('check') + ' Allow</button>';
    }
    if (st !== 'rejected') {
      actions += '<button type="button" class="btn btn-ghost btn-xs access-revoke" data-action="access-reject" data-email="' + esc(email) + '" aria-label="' + (st === 'approved' ? 'Revoke access for ' : 'Block ') + esc(email) + '">' + icon('x') + ' ' + (st === 'approved' ? 'Revoke' : 'Block') + '</button>';
    }
    return '<div class="access-row">' +
      '<span class="access-avatar">' + esc(initials(name || email || '?')) + '</span>' +
      '<div class="access-info"><div class="access-name"><b>' + esc(name) + '</b><span class="access-pill ' + esc(st) + '">' + esc(stLabel) + '</span></div>' +
        '<div class="access-meta">' + esc(meta) + '</div>' +
        (when ? '<div class="access-when">' + icon('calendar') + ' Request: ' + esc(when) + '</div>' : '') +
      '</div>' +
      '<div class="access-row-actions">' + actions + '</div>' +
    '</div>';
  }
  function accessListAreaHtml() {
    if (accessState.error) {
      return '<div class="note-box access-error">' + icon('alert') + '<span><b>Staff access list failed to load:</b> ' + esc(accessState.error) +
        ' <button type="button" class="auth-link" data-action="access-refresh">Try Again</button></span></div>';
    }
    if (accessState.loading && !accessState.loaded) {
      return '<div class="access-empty">' + icon('refresh', 'spin') + '<span>Loading access requests…</span></div>';
    }
    if (!accessState.loaded) {
      return '<div class="access-empty">' + icon('shield') + '<span>Click Refresh to load the access list.</span></div>';
    }
    if (!accessState.rows.length) {
      return '<div class="access-empty">' + icon('shield') + '<span>No login requests yet. When a new staff member signs up, they will appear here and you can Allow or Block them.</span></div>';
    }
    function group(st, title) {
      var list = accessState.rows.filter(function (r) { return (r.status || 'pending') === st; });
      if (!list.length) return '';
      return '<div class="access-group"><div class="access-group-head"><span>' + esc(title) + '</span><span class="access-count">' + list.length + '</span></div>' +
        list.map(accessRowHtml).join('') + '</div>';
    }
    return group('pending', 'Awaiting Approval') +
      group('approved', 'Allowed Staff') +
      group('rejected', 'Blocked');
  }
  function accessNoticeHtml() {
    if (!isOwnerUser(cloud.user) || !accessState.loaded) return '';
    var pc = pendingAccessCount();
    if (!pc) return '';
    return '<div class="card card-pad access-notice">' +
      '<div class="access-notice-main"><span class="access-notice-ico">' + icon('userPlus') + '</span>' +
      '<div><b>' + pc + ' login request' + (pc > 1 ? 's' : '') + ' are awaiting your approval.</b>' +
      '<small>Staff can log in only after you allow them.</small></div></div>' +
      '<button type="button" class="btn btn-gold btn-sm" data-action="open-access">' + icon('shield') + ' Allow / Block</button>' +
    '</div>';
  }
  function staffAccessCardHtml() {
    if (!isOwnerUser(cloud.user)) return '';
    var pc = pendingAccessCount();
    return '<div class="card card-pad" id="staffAccessCard">' +
      '<div class="card-head"><div class="cloud-head"><span class="form-title-ico acc-blue">' + icon('shield') + '</span>' +
      '<div><h3 class="card-title">Staff Login Access' + (pc ? ' <span class="access-title-count">' + pc + '</span>' : '') + '</h3>' +
      '<p class="card-sub">New users can log in only after you allow them. Allow or block pending requests here.</p></div></div>' +
      '<button type="button" class="btn btn-ghost btn-xs" data-action="access-refresh">' + icon('refresh') + ' Refresh</button></div>' +
      '<div id="accessListArea">' + accessListAreaHtml() + '</div>' +
      '<form class="access-preapprove" data-access-preapprove autocomplete="off">' +
        '<div class="access-preapprove-title">' + icon('userPlus') + ' Allow Email First</div>' +
        '<div class="access-preapprove-fields">' +
          '<input type="email" name="email" class="input" placeholder="staff@example.com" aria-label="Staff email" required inputmode="email" autocapitalize="none" spellcheck="false">' +
          '<input type="text" name="name" class="input" placeholder="Name (optional)" aria-label="Staff name" maxlength="80">' +
          '<button type="submit" class="btn btn-ghost btn-sm">' + icon('check') + ' Allow Email</button>' +
        '</div>' +
        '<p class="access-preapprove-hint">' + icon('info') + '<span>The staff account must already exist in Supabase (or signup must be enabled). Once you allow the email, they will be able to sign in. Each user has their own separate ledger.</span></p>' +
      '</form>' +
    '</div>';
  }
  function setAccessStatus(email, status) {
    email = String(email || '').trim().toLowerCase();
    if (!email || !isOwnerUser(cloud.user) || !cloud.client) return;
    if (isOwnerEmail(email)) { toast('The owner\'s account is already approved', 'info'); return; }
    var payload = { status: status, reviewed_at: new Date().toISOString(), reviewed_by: cloud.user.email };
    Promise.resolve(cloud.client.from('access_requests').update(payload).eq('email', email)).then(function (res) {
      if (res && res.error) throw res.error;
      toast(status === 'approved' ? (email + ' has been approved') : (email + '\'s access has been disabled'), status === 'approved' ? 'success' : 'info');
      return loadAccessRequests();
    }).catch(function (err) {
      toast(onlineErrMsg(err), 'error');
    });
  }
  function handleAccessPreapprove(form) {
    if (!isOwnerUser(cloud.user) || !cloud.client) return;
    var emailEl = form.querySelector('[name="email"]');
    var nameEl = form.querySelector('[name="name"]');
    var email = String(emailEl ? emailEl.value : '').trim().toLowerCase();
    var name = String(nameEl ? nameEl.value : '').trim();
    if (!EMAIL_RE.test(email)) { toast('Enter a valid email (such as staff@example.com)', 'error'); return; }
    if (isOwnerEmail(email)) { toast('The owner\'s account is already approved', 'info'); return; }
    var payload = { status: 'approved', reviewed_at: new Date().toISOString(), reviewed_by: cloud.user.email };
    var chain = Promise.resolve(cloud.client.from('access_requests').select('id').eq('email', email).maybeSingle()).then(function (res) {
      if (res && res.error) throw res.error;
      if (res && res.data) return cloud.client.from('access_requests').update(payload).eq('email', email);
      return cloud.client.from('access_requests').insert({
        email: email, full_name: name || 'Staff', phone: '', status: 'approved',
        reviewed_at: payload.reviewed_at, reviewed_by: payload.reviewed_by
      });
    }).then(function (res) {
      if (res && res.error) throw res.error;
      form.reset();
      toast(email + ' has been approved — they can now sign in');
      return loadAccessRequests();
    }).catch(function (err) { toast(onlineErrMsg(err), 'error'); });
    return chain;
  }

  function cloudAccountCardHtml() {
    if (!cloud.user) return '';
    var email = cloud.user.email || '(email does not exist)';
    return '<div class="card card-pad cloud-card">' +
      '<div class="card-head"><div class="cloud-head"><span class="form-title-ico acc-blue">' + icon('cloud') + '</span>' +
      '<div><h3 class="card-title">Cloud Account</h3><p class="card-sub">Your ledger is securely saved in the cloud — sign in with this email on any device.</p></div></div>' +
      '<span class="sync-pill synced" data-sync-pill></span></div>' +
      '<div class="info-list">' +
        '<div class="info-row"><span>Login Email</span><strong class="cloud-email">' + esc(email) + '</strong></div>' +
        infoRow('Role', isOwnerEmail(email) ? 'Owner (Admin)' : 'Staff') +
        '<div class="info-row"><span>Cloud Status</span><strong data-sync-status></strong></div>' +
        '<div class="info-row"><span>Aakhri Sync</span><strong data-sync-time></strong></div>' +
      '</div>' +
      '<div class="cloud-actions">' +
        '<button type="button" class="btn btn-primary btn-sm" data-action="sync-now">' + icon('refresh') + ' Sync Now</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="logout">' + icon('lock') + ' Log Out</button>' +
        '<button type="button" class="btn btn-danger btn-sm" data-action="delete-account">' + icon('trash') + ' Delete Account</button>' +
      '</div>' +
      '<p class="cloud-hint">' + icon('info') + '<span><b>Sync Now:</b> first sends unsaved changes to the cloud; once everything is synced, new data from the cloud (changes from other devices) brings it here.</span></p>' +
      '<div class="cloud-legal">' +
        '<a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>' +
        '<a href="terms.html" target="_blank" rel="noopener">Terms of Use</a>' +
        '<a href="support.html" target="_blank" rel="noopener">Support &amp; Account Deletion</a>' +
      '</div>' +
    '</div>';
  }
  function isMissingDeleteRpc(err) {
    var m = String((err && (err.message || err.error_description || err.error)) || err || '') + ' ' + String((err && (err.code || err.error_code)) || '');
    return /pgrst202|pgrst203|could not find the function|function .*delete_my_account.*does not exist|delete_my_account.*schema cache/i.test(m);
  }
  function deleteAccountModalHtml(email) {
    return modalHead('Delete Account?', 'This permanently deletes your login account and cloud ledger.', 'alert') +
      '<ul class="del-list">' +
        '<li>All ledger records saved in the cloud (sales, purchases, repairs, bookings, expenses, staff, store keepers, iCloud IDs and WhatsApp log) will be deleted.</li>' +
        '<li>Your login account and access request history will be deleted.</li>' +
        '<li>Data cached on this device will be cleared and you will be logged out.</li>' +
      '</ul>' +
      '<p class="del-note"><b>This cannot be undone.</b> To keep a copy of your records, cancel and download a backup first from Data Backup &rarr; Download Backup.</p>' +
      '<form data-delete-account-form novalidate>' +
        '<div class="field"><label for="del-email">Account Email</label><input id="del-email" class="input" type="email" value="' + esc(email) + '" readonly></div>' +
        '<div class="field"><label for="del-pass">Current Password</label><input id="del-pass" class="input" type="password" name="password" autocomplete="current-password" placeholder="Enter your password" required></div>' +
        '<div class="field"><label for="del-confirm">Type DELETE to confirm</label><input id="del-confirm" class="input" type="text" name="confirm" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="DELETE" required></div>' +
        '<div class="auth-msg err" data-del-msg role="alert" hidden></div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
          '<button type="submit" class="btn btn-danger">' + icon('trash') + ' Delete Account Permanently</button>' +
        '</div>' +
      '</form>';
  }
  function handleDeleteAccountSubmit(form) {
    if (!ONLINE.enabled || !cloud.client || !cloud.user) return;
    var msgBox = form.querySelector('[data-del-msg]');
    function showErr(m) {
      if (!msgBox) return;
      msgBox.hidden = false; msgBox.className = 'auth-msg err';
      msgBox.innerHTML = icon('alert') + '<span>' + esc(m) + '</span>';
    }
    var passEl = form.querySelector('[name="password"]');
    var confEl = form.querySelector('[name="confirm"]');
    var pass = passEl ? String(passEl.value || '') : '';
    var confirmed = confEl ? String(confEl.value || '').trim() : '';
    if (!pass) { showErr('Enter your current password.'); if (passEl) { try { passEl.focus(); } catch (e) {} } return; }
    if (confirmed !== 'DELETE') { showErr('Type DELETE (in capital letters) to confirm.'); if (confEl) { try { confEl.focus(); } catch (e) {} } return; }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) { showErr('You need an internet connection to delete your account.'); return; }
    var email = cloud.user.email || '';
    var userId = cloud.user.id;
    function setBusy(b) {
      $$('input, button', form).forEach(function (el) { el.disabled = !!b; });
      form.setAttribute('aria-busy', b ? 'true' : 'false');
    }
    if (msgBox) msgBox.hidden = true;
    setBusy(true);
    // Stop any pending cloud save so deleted data cannot be re-uploaded.
    cloud.deleting = true;
    cloud.dirty = false;
    clearTimeout(cloud.timer); clearTimeout(cloud.retryTimer);
    cloud.timer = null; cloud.retryTimer = null;
    function whenIdle(tries) {
      if (!cloud.pushing || tries <= 0) return Promise.resolve();
      return new Promise(function (resolve) { setTimeout(resolve, 120); }).then(function () { return whenIdle(tries - 1); });
    }
    // 1) Re-verify the current password, then 2) delete the account and cloud ledger through the secure database function.
    cloud.client.auth.signInWithPassword({ email: email, password: pass }).then(function (res) {
      if (res && res.error) throw res.error;
      return whenIdle(25);
    }).then(function () {
      return cloud.client.rpc('delete_my_account');
    }).then(function (res) {
      if (res && res.error) throw res.error;
      cloud.deleting = false;
      cloud.seq++;
      cloud.saveSeq++;
      try { pendingSet(''); } catch (e) {}
      signOutNow();
      toast('Your account and cloud ledger data have been permanently deleted.');
    }).catch(function (err) {
      if (!document.body.contains(form)) { cloud.deleting = false; return; }
      if (isMissingDeleteRpc(err)) {
        // The account-deletion SQL function is not installed yet: delete the cloud ledger
        // (allowed by row-level security) and prepare an email request for the login account.
        cloud.client.from('ledgers').delete().eq('id', userId).then(function (dres) {
          if (dres && dres.error) throw dres.error;
          var body = 'Please delete my inammobilestudio.pk account and all associated data.\n\nAccount email: ' + email + '\nUser ID: ' + userId + '\n\nI understand this is permanent.';
          var mailto = 'mailto:inammobilestudio@gmail.com?subject=' + encodeURIComponent('Account Deletion Request') + '&body=' + encodeURIComponent(body);
          cloud.deleting = false;
          cloud.seq++; cloud.saveSeq++;
          try { pendingSet(''); } catch (e) {}
          signOutNow();
          openModal(
            modalHead('One More Step', '', 'alert') +
            '<p style="margin:0 0 10px;color:var(--muted);font-size:.9rem;line-height:1.65">Your <b>cloud ledger data has been deleted</b>. To finish deleting your login account, send the prepared email request from <b>' + esc(email) + '</b> to <b>inammobilestudio@gmail.com</b>. We complete email requests within 7 days.</p>' +
            '<div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Close</button>' +
            '<a class="btn btn-primary" href="' + esc(mailto) + '">Open Email App</a></div>',
            { label: 'Account Deletion Request' }
          );
        }).catch(function (derr) {
          cloud.deleting = false;
          setBusy(false);
          showErr(onlineErrMsg(derr));
        });
        return;
      }
      cloud.deleting = false;
      setBusy(false);
      showErr(onlineErrMsg(err));
    });
  }
  function backupNoteHtml() {
    if (ONLINE.enabled && cloud.user) {
      return '<div class="note-box"><b>Cloud + Backup:</b> Your data is <b>automatically saved to the cloud</b> and also cached in this browser.' +
        '<ul><li>Work continues even without internet — once back online (or on the next login) changes are automatically synced to the cloud.</li>' +
        '<li>On another phone or computer, log in with the same <b>email and password</b> - your full ledger will be there.</li>' +
        '<li>Each account (owner / staff) has a separate ledger. Do not share your password with anyone.</li>' +
        '<li>As a precaution, <b>download a backup</b> once a month.</li></ul></div>';
    }
    return '<div class="note-box"><b>Important Note:</b> Your data is saved only in <b>this browser and device</b>.' +
      '<ul><li>Clearing browser data or history may also erase the ledger - <b>download a backup</b> once a month.</li>' +
      '<li>If you switch to a new phone or computer, restore the old <b>backup file</b> to recover your entire ledger.</li>' +
      '<li>iCloud ID passwords are also saved in this browser - keep your <b>backup file</b> safe and do not share it with anyone.</li>' +
      '<li>Open the Chrome menu and select <b>"Install app" / "Add to Home screen"</b>.</li></ul></div>';
  }

  function renderBackupView() {
    var s = db.settings;
    var t = totals();
    var txCount = allTx().length;
    var installed = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
    var cloudAccount = (ONLINE.enabled && cloud.user) ? cloudAccountCardHtml() : '';
    return '<section class="view">' +
      viewHead('DATA BACKUP', 'Backup and Settings',
        'Keep your ledger safe — download a backup, restore it on the new device, Export CSV or edit shop details.',
        '<span class="chip" style="padding:8px 12px">' + icon(ONLINE.enabled && cloud.user ? 'cloud' : 'shield') + (ONLINE.enabled && cloud.user ? 'Cloud Online' : (installed ? 'App Mode' : 'Web / App Mode')) + '</span>') +
      '<div class="two-col">' +
        '<div class="dash-col">' +
          cloudAccount +
          staffAccessCardHtml() +
          '<div class="card card-pad mt">' +
            '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico">' + icon('shoppingBag') + '</span>' +
            '<div><h3 class="card-title">Shop Information</h3><p class="card-sub">These names appear in the header and on receipts.</p></div></div></div>' +
            '<form id="settingsForm" data-settings-form autocomplete="off"><div class="form-grid">' +
              fld('set-shop', 'Shop Name', '<input id="set-shop" name="shopName" class="input" type="text" value="' + esc(s.shopName) + '" required>', 'span-2') +
              fld('set-owner', 'Owner Name', '<input id="set-owner" name="ownerName" class="input" type="text" value="' + esc(s.ownerName) + '" required>', 'span-2') +
              fld('set-phone', 'Shop Phone <small>optional</small>', '<input id="set-phone" name="phone" class="input" type="tel" data-suggest="phone" value="' + esc(s.phone) + '" placeholder="03xx-xxxxxxx" inputmode="tel" autocomplete="off">', 'span-2') +
              fld('set-address', 'Shop Address <small>optional</small>', '<input id="set-address" name="address" class="input" type="text" value="' + esc(s.address) + '" placeholder="Shop address">', 'span-2') +
              '<div class="span-4 wa-set-head"><span class="form-title-ico acc-green">' + icon('wa') + '</span><div><b>WhatsApp Messages (auto-prepared)</b><small>You can type {name} {shop} {owner} {amount} {paid} {remaining} {status} {kind} in the message. It will open in WhatsApp - tap Send to send it.</small></div></div>' +
              fld('set-wa-reminder', 'Credit Reminder Message', '<textarea id="set-wa-reminder" name="waReminder" class="input" rows="2">' + esc(s.waReminder) + '</textarea>', 'span-2') +
              fld('set-wa-paid', 'Payment Confirmation Message', '<textarea id="set-wa-paid" name="waPaid" class="input" rows="2">' + esc(s.waPaid) + '</textarea>', 'span-2') +
              fld('set-wa-keeper', 'Store Keeper Message', '<textarea id="set-wa-keeper" name="waKeeper" class="input" rows="2">' + esc(s.waKeeper) + '</textarea>', 'span-4') +
              '<label class="check-row span-4"><input type="checkbox" name="waAutoPaid"' + (s.waAutoPaid ? ' checked' : '') + '><span><b>Automatically open WhatsApp confirmation when payment is received</b><small>If the customer or store keeper has a phone number, saving a payment will automatically open a WhatsApp chat with a confirmation message (you will tap Send).</small></span></label>' +
            '</div><div class="form-actions"><button type="submit" class="btn btn-primary">' + icon('check') + ' Save Settings</button></div></form>' +
          '</div>' +
          '<div class="card card-pad">' +
            '<div class="card-head"><div><h3 class="card-title">' + icon('database') + 'Data Information</h3><p class="card-sub">Summary of data saved in your browser</p></div></div>' +
            '<div class="info-list">' +
              infoRow('Total Bill', money(t.bill) + ' (' + txCount + ' entries)') +
              infoRow('Total Received / Outstanding', money(t.paid) + ' / ' + money(t.pending)) +
              infoRow('Expenses / Paid to Staff', money(t.expense) + ' / ' + money(t.workerPay)) +
              infoRow('Staff / Technician / Payments', db.workers.length + ' Staff / Technician · ' + db.workerPays.length + ' payments') +
              infoRow('Store Keeper / Entries', db.shopkeepers.length + ' keepers · ' + db.shopkeeperPays.length + ' entries') +
              infoRow('Mobile Purchases / Sales (Separate Module)', db.devicePurchases.length + ' purchases - ' + db.deviceSales.length + ' sales') +
              infoRow('Expense Entries', String(db.expenses.length)) +
              infoRow('iCloud IDs', String(db.icloud.length)) +
              infoRow('Bookings / Customer Numbers', db.bookings.length + ' bookings · ' + customerDirectory('').length + ' customers') +
              infoRow('WhatsApp Messages Log', String(db.waLog.length)) +
              infoRow(ONLINE.enabled && cloud.user ? 'Browser Cache Size' : 'Local Storage Size', dataSizeLabel()) +
              infoRow('App Version', 'inammobilestudio.pk v' + APP_VERSION) +
            '</div>' +
            '<div class="cloud-legal">' +
              '<a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>' +
              '<a href="terms.html" target="_blank" rel="noopener">Terms of Use</a>' +
              '<a href="support.html" target="_blank" rel="noopener">Support &amp; Account Deletion</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="dash-col">' +
          '<div class="card card-pad">' +
            '<div class="card-head"><div style="display:flex;align-items:center;gap:11px"><span class="form-title-ico acc-green">' + icon('database') + '</span>' +
            '<div><h3 class="card-title">Backup &amp; Restore</h3><p class="card-sub">Download a backup file with one click or restore a previous backup.</p></div></div></div>' +
            '<div class="tile-actions">' +
              actionTile('backup-json', 'download', 'acc-green', 'Download Backup (JSON)', 'All data in one file - send it via WhatsApp or save it to Google Drive') +
              actionTile('restore-json', 'upload', 'acc-amber', 'Restore Backup', 'Restore data from a previous backup file (.json)') +
              actionTile('export-csv', 'fileText', 'acc-cyan', 'Excel / CSV Export', 'Sale, Software, Repairing, Booking, Expenses, Store Keeper, iCloud IDs and Payments — open in Excel') +
              actionTile('export-contacts', 'phone', 'acc-blue', 'Customer Numbers CSV', 'All customer names and numbers in one Excel file — from the directory in the Booking tab') +
              actionTile('print-report', 'printer', 'acc-violet', 'Print Summary Report', 'Print the full ledger on one page or save as PDF') +
              actionTile('install', 'smartphone', 'acc-blue', 'Install App', 'Mobile / pin it to your laptop\'s home screen like an app') +
              actionTile('clear-all', 'trash', 'danger', 'Clear All Data', 'All entries, staff, store keepers, iCloud IDs, and settings will be deleted (take a backup first!)', true) +
            '</div>' +
            '<input type="file" id="restoreFile" class="hidden" accept=".json,application/json">' +
            backupNoteHtml() +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function infoRow(label, value) {
    return '<div class="info-row"><span>' + esc(label) + '</span><strong>' + esc(value) + '</strong></div>';
  }
  function actionTile(action, ic, accent, title, desc, danger) {
    return '<button type="button" class="action-tile ' + (danger ? 'danger' : 'acc-' + accent) + '" data-action="' + action + '">' +
      '<span class="t-ico">' + icon(ic) + '</span><span class="t-text"><span class="t-title">' + esc(title) + '</span><span class="t-desc">' + esc(desc) + '</span></span></button>';
  }

  // ============================================================
  // 13. FORM SYNC + TRANSACTION ACTIONS
  // ============================================================
  function syncTxForm(form) {
    if (!form) return;
    var amountEl = form.querySelector('[name="amount"]');
    var paidEl = form.querySelector('[name="paid"]');
    var methodEl = form.querySelector('input[name="method"]:checked');
    if (!amountEl || !paidEl || !methodEl) return;
    var method = methodEl.value;
    var amount = round2(Math.max(0, toNum(amountEl.value)));
    if (method === 'cash') {
      paidEl.value = amount > 0 ? amount : '';
      paidEl.disabled = true;
    } else if (method === 'udhar') {
      paidEl.value = 0;
      paidEl.disabled = true;
    } else {
      paidEl.disabled = false;
      if (amount > 0 && toNum(paidEl.value) > amount) paidEl.value = amount;
    }
    var paid = method === 'cash' ? amount : method === 'udhar' ? 0 : Math.max(0, round2(toNum(paidEl.value)));
    var due = Math.max(0, round2(amount - paid));
    var preview = form.querySelector('[data-pay-preview]');
    if (preview) {
      preview.classList.toggle('ok', due <= 0.004 && amount > 0);
      preview.classList.toggle('due', due > 0.004);
      var tEl = preview.querySelector('[data-pv-total]');
      var pEl = preview.querySelector('[data-pv-paid]');
      var dEl = preview.querySelector('[data-pv-due]');
      if (tEl) tEl.textContent = money(amount);
      if (pEl) pEl.textContent = money(paid);
      if (dEl) dEl.textContent = money(due);
    }
  }

  function readTxForm(form, type) {
    var fd = new FormData(form);
    var get = function (k) {
      var v = fd.get(k);
      return typeof v === 'string' ? v.trim() : '';
    };
    var customer = get('customer');
    var company = get('company');
    var model = get('model');
    var specific = get('specific');
    var date = get('date') || todayISO();
    var amount = round2(Math.max(0, toNum(get('amount'))));
    var method = get('method') || 'cash';
    var paidInput = round2(Math.max(0, toNum(get('paid'))));
    var paid = method === 'cash' ? amount : method === 'udhar' ? 0 : paidInput;
    var errors = [];
    if (!customer) errors.push('Enter the customer\'s name');
    if (!company) errors.push('Enter the mobile company');
    if (!model) errors.push('Enter the model number');
    if (TYPES[type].specificRequired && !specific) errors.push(TYPES[type].specificLabel + ' is required');
    if (!(amount > 0)) errors.push('Amount (amount) Must be greater than 0');
    if (method === 'partial' && (!(paidInput > 0) || paidInput >= amount)) {
      errors.push('Partial payment must be less than the total and greater than 0 — for a full payment, select "Cash"');
    }
    if (errors.length) { toast(errors[0], 'error'); return null; }
    if (paid > amount) paid = amount;
    var workerId = get('workerId');
    var w = workerId ? getWorker(workerId) : null;
    var data = {
      customer: customer, phone: get('phone'), company: company, model: model, date: date,
      amount: amount, paid: round2(paid), method: method,
      workerId: w ? w.id : '', workerName: w ? w.name : '', notes: get('notes'), partsCost: 0
    };
    if (type === 'sale') data.imei = specific;
    else if (type === 'software') data.work = specific;
    else { data.fault = specific; data.partsCost = round2(Math.max(0, toNum(get('partsCost')))); }
    return data;
  }

  function nextBillNo(type) {
    db.counters[type] = (db.counters[type] || 1000) + 1;
    return TYPES[type].prefix + '-' + db.counters[type];
  }

  function handleTxSubmit(form) {
    var type = form.dataset.type;
    var mode = form.dataset.mode;
    var data = readTxForm(form, type);
    if (!data) return;
    if (mode === 'edit') {
      var id = form.querySelector('[name="txId"]').value;
      var tx = findTx(type, id);
      if (!tx) { toast('Entry not found', 'error'); closeModal(); return; }
      Object.assign(tx, data);
      tx.updatedAt = new Date().toISOString();
      if (!saveDB()) return;
      closeModal();
      render();
      toast('Entry updated (' + tx.no + ')');
    } else {
      var prevCounter = db.counters[type];
      var newTx = Object.assign({
        id: uid(), type: type, no: nextBillNo(type), payments: [], createdAt: new Date().toISOString()
      }, data);
      txList(type).push(newTx);
      if (!saveDB()) {
        txList(type).pop();
        db.counters[type] = prevCounter;
        return;
      }
      render();
      toast(TYPES[type].short + ' entry saved — ' + newTx.no);
    }
  }

  function openEditTxModal(id) {
    var tx = findAnyTx(id);
    if (!tx) return;
    var meta = TYPES[tx.type];
    var formHtml = '<form id="txEditForm" data-tx-form data-type="' + tx.type + '" data-mode="edit" data-prefix="edit" autocomplete="off">' +
      '<input type="hidden" name="txId" value="' + esc(tx.id) + '">' +
      '<div class="form-grid">' + txFormInner(tx.type, 'edit', tx, 'edit') + '</div>' +
      txFormActions('edit', tx.type) + '</form>';
    openModal(modalHead(meta.editTitle, meta.label + ' · ' + (tx.no || ''), meta.icon) + formHtml, { size: 'lg', label: meta.editTitle });
    var form = $('#txEditForm');
    if (form) syncTxForm(form);
  }

  function openPayModal(id) {
    var tx = findAnyTx(id);
    if (!tx) return;
    var rem = txRemaining(tx);
    if (rem <= 0) { toast('This entry is already fully paid', 'info'); return; }
    var meta = TYPES[tx.type];
    var html = modalHead('Record Payment Received', (tx.customer || 'Customer') + ' · ' + (tx.no || ''), 'banknote') +
      '<div class="modal-summary">' +
        '<div class="ms-row"><span>Customer</span><strong>' + esc(tx.customer || '—') + (tx.phone ? ' · ' + esc(tx.phone) : '') + '</strong></div>' +
        '<div class="ms-row"><span>Device / Work</span><strong>' + esc([tx.company, tx.model].filter(Boolean).join(' ') + ' · ' + meta.short) + '</strong></div>' +
        '<div class="ms-row"><span>Total Bill</span><strong>' + esc(money(tx.amount)) + '</strong></div>' +
        '<div class="ms-row"><span>Received So Far</span><strong>' + esc(money(tx.paid)) + '</strong></div>' +
        '<div class="ms-row ms-total"><span>Outstanding (is required)</span><strong>' + esc(money(rem)) + '</strong></div>' +
      '</div>' +
      '<form id="payForm" data-pay-form data-id="' + esc(tx.id) + '" autocomplete="off"><div class="form-grid">' +
        fld('pay-amount', 'Amount Received (Rs)', '<input id="pay-amount" name="amount" class="input input-money" type="number" min="0" max="' + rem + '" step="1" inputmode="decimal" data-suggest="payAmount" value="' + esc(rem) + '" required>', 'span-2') +
        '<div class="field span-2"><span class="field-label">The full amount needs to be collected?</span><button type="button" class="btn btn-ghost btn-sm" data-action="fill-full-pay" data-max="' + rem + '" style="justify-content:flex-start">' + icon('check') + ' Use Full ' + esc(money(rem)) + '</button></div>' +
      '</div>' +
      '<div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="submit" class="btn btn-success">' + icon('check') + ' Record Payment Received</button></div></form>';
    openModal(html, { label: 'Receive Payment' });
  }

  function handlePaySubmit(form) {
    var id = form.dataset.id;
    var tx = findAnyTx(id);
    if (!tx) return;
    var rem = txRemaining(tx);
    var amt = round2(toNum(form.querySelector('[name="amount"]').value));
    if (!(amt > 0)) { toast('Enter an amount greater than 0', 'error'); return; }
    if (amt > rem) amt = rem;
    tx.paid = round2(tx.paid + amt);
    if (!Array.isArray(tx.payments)) tx.payments = [];
    tx.payments.push({ id: uid(), date: todayISO(), amount: amt, at: new Date().toISOString() });
    var logLen = db.waLog.length;
    var left = txRemaining(tx);
    var totalLeft = customerRemainingOf(tx);
    var waMsg = '';
    if (db.settings.waAutoPaid && normPhone(tx.phone)) {
      waMsg = fillWaTemplate(db.settings.waPaid, waVars({
        name: tx.customer || 'Customer', paid: money(amt), amount: money(totalLeft), remaining: money(totalLeft),
        status: totalLeft > 0.004 ? ('Current Outstanding ' + money(totalLeft) + '.') : 'Full payment received — the account is clear.'
      }));
      waLogPush({ kind: 'paid', refId: tx.id, name: tx.customer || '', phone: tx.phone || '', amount: amt, remaining: totalLeft, text: waMsg });
    }
    if (!saveDB()) { db.waLog.length = logLen; return; }
    closeModal();
    render();
    toast(money(amt) + ' received' + (left > 0 ? ' - Outstanding: ' + money(left) : ' - Full payment received!'));
    if (waMsg && waOpen(tx.phone, waMsg)) {
      toast('WhatsApp confirmation message is ready — tap Send', 'info');
    }
  }

  function deleteTx(id) {
    var tx = findAnyTx(id);
    if (!tx) return;
    confirmDialog({
      title: 'Delete Entry?', icon: 'trash', danger: true, confirmText: 'Yes, Delete',
      message: 'Are you waqai <b>' + esc(tx.customer || 'Customer') + '</b> entry for <b>' + esc(tx.no || '') + '</b> (' + esc(money(tx.amount)) + ')?<br><br>This entry will be permanently deleted.'
    }).then(function (ok) {
      if (!ok) return;
      var coll = db[TX_COLL[tx.type]];
      var idx = coll.findIndex(function (x) { return x.id === id; });
      if (idx !== -1) coll.splice(idx, 1);
      if (!saveDB()) return;
      render();
      toast('Entry deleted', 'info');
    });
  }

  // ============================================================
  // 14. EXPENSE ACTIONS
  // ============================================================
  function handleExpenseSubmit(form) {
    var isEdit = form.hasAttribute('data-expense-edit-form');
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el ? String(el.value || '').trim() : '';
    };
    var title = get('title');
    var amount = round2(Math.max(0, toNum(get('amount'))));
    var date = get('date') || todayISO();
    var category = get('category') || 'Other';
    var notes = get('notes');
    if (!title) { toast('Enter the expense name', 'error'); return; }
    if (!(amount > 0)) { toast('Enter an expense amount greater than 0', 'error'); return; }
    var savedId = '';
    if (isEdit) {
      var id = form.dataset.id;
      var exp = db.expenses.find(function (e) { return e.id === id; });
      if (!exp) { closeModal(); return; }
      Object.assign(exp, { title: title, amount: amount, date: date, category: category, notes: notes });
      if (!saveDB()) return;
      savedId = exp.id;
      closeModal();
    } else {
      var entry = { id: uid(), title: title, amount: amount, date: date, category: category, notes: notes, createdAt: new Date().toISOString() };
      db.expenses.push(entry);
      if (!saveDB()) { db.expenses.pop(); return; }
      savedId = entry.id;
    }
    // Filters (category / waqt / search) reset it so that any new or edited expense appears in the list
    state.filters.expense.q = '';
    state.filters.expense.category = 'all';
    state.filters.expense.period = 'all';
    render();
    revealExpense(savedId);
    toast(isEdit ? 'Expense updated - ' + money(amount) : 'Expense saved - ' + money(amount));
  }

  function revealExpense(id) {
    if (!id) return;
    var row = document.querySelector('#expenseListArea [data-entry-id="' + String(id).replace(/"/g, '\\"') + '"]');
    if (!row) return;
    row.classList.add('entry-focus');
    try { row.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { try { row.scrollIntoView(); } catch (e2) {} }
    setTimeout(function () { row.classList.remove('entry-focus'); }, 2600);
  }

  function openEditExpenseModal(id) {
    var exp = db.expenses.find(function (e) { return e.id === id; });
    if (!exp) return;
    var html = modalHead('Edit Expense', fmtDate(exp.date), 'shoppingBag') +
      '<form data-expense-edit-form data-id="' + esc(exp.id) + '" data-prefix="eexp" autocomplete="off"><div class="form-grid">' +
        expenseFormInner('eexp', exp) +
      '</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="submit" class="btn btn-primary">' + icon('check') + ' Update</button></div></form>';
    openModal(html, { label: 'Edit Expense' });
  }

  function deleteExpense(id) {
    var exp = db.expenses.find(function (e) { return e.id === id; });
    if (!exp) return;
    confirmDialog({
      title: 'Delete Expense?', icon: 'trash', danger: true, confirmText: 'Yes, Delete',
      message: 'Are you <b>' + esc(exp.title || 'Expenses') + '</b> (' + esc(money(exp.amount)) + ')?'
    }).then(function (ok) {
      if (!ok) return;
      var idx = db.expenses.findIndex(function (e) { return e.id === id; });
      if (idx !== -1) db.expenses.splice(idx, 1);
      if (!saveDB()) return;
      render();
      toast('Expense deleted', 'info');
    });
  }

  // ============================================================
  // 15. WORKER (LARKAY) ACTIONS
  // ============================================================
  function handleWorkerSubmit(form) {
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el ? String(el.value || '').trim() : '';
    };
    var name = get('name');
    if (!name) { toast('Enter the technician\'s name', 'error'); return; }
    if (db.workers.some(function (w) { return normName(w.name) === normName(name); })) {
      toast('A technician with this name already exists', 'error');
      return;
    }
    db.workers.push({ id: uid(), name: name, phone: get('phone'), role: get('role'), salary: round2(Math.max(0, toNum(get('salary')))), createdAt: new Date().toISOString() });
    if (!saveDB()) { db.workers.pop(); return; }
    render();
    toast(name + ' has been added');
  }

  function openEditWorkerModal(id) {
    var w = getWorker(id);
    if (!w) return;
    var html = modalHead('Edit Staff Details', 'Changing the name will also update all previous entries', 'user') +
      '<form data-worker-edit-form data-id="' + esc(w.id) + '" autocomplete="off"><div class="form-grid">' +
        fld('ew-name', 'Technician Name', '<input id="ew-name" name="name" class="input" type="text" data-suggest="workerName" value="' + esc(w.name) + '" required autocomplete="off">', 'span-2') +
        fld('ew-phone', 'Phone Number <small>optional</small>', '<input id="ew-phone" name="phone" class="input" type="tel" data-suggest="phone" value="' + esc(w.phone || '') + '" inputmode="tel" autocomplete="off">', 'span-2') +
        fld('ew-role', 'Role <small>optional</small>', '<input id="ew-role" name="role" class="input" type="text" data-suggest="workerRole" value="' + esc(w.role || '') + '" placeholder="Salesman / Technician" autocomplete="off">', 'span-2') +
        fld('ew-salary', 'Salary (Rs / month) <small>optional</small>', '<input id="ew-salary" name="salary" class="input input-money" type="number" min="0" step="1" inputmode="decimal" data-suggest="salary" value="' + (w.salary ? esc(w.salary) : '') + '">', 'span-2') +
      '</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="submit" class="btn btn-primary">' + icon('check') + ' Update</button></div></form>';
    openModal(html, { label: 'Edit Technician' });
  }

  function handleWorkerEditSubmit(form) {
    var id = form.dataset.id;
    var w = getWorker(id);
    if (!w) { closeModal(); return; }
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el ? String(el.value || '').trim() : '';
    };
    var name = get('name');
    if (!name) { toast('Enter the technician\'s name', 'error'); return; }
    if (db.workers.some(function (x) { return x.id !== id && normName(x.name) === normName(name); })) {
      toast('Another technician with this name already exists', 'error');
      return;
    }
    w.name = name;
    w.phone = get('phone');
    w.role = get('role');
    w.salary = round2(Math.max(0, toNum(get('salary'))));
    allTx().forEach(function (t) { if (t.workerId === id) t.workerName = name; });
    db.workerPays.forEach(function (p) { if (p.workerId === id) { p.workerName = name; syncWorkerPayExpense(p); } });
    if (!saveDB()) return;
    closeModal();
    render();
    toast('Technician details updated');
  }

  function deleteWorker(id) {
    var w = getWorker(id);
    if (!w) return;
    var st = workerStats(w);
    confirmDialog({
      title: 'Delete Technician?', icon: 'trash', danger: true, confirmText: 'Yes, Delete',
      message: 'Are you <b>' + esc(w.name) + '</b> you want to remove from the list?<br><br>for the work done by ' + st.jobs + ' jobs and ' + st.payCount + ' payment records will remain unchanged.'
    }).then(function (ok) {
      if (!ok) return;
      var idx = db.workers.findIndex(function (x) { return x.id === id; });
      if (idx !== -1) db.workers.splice(idx, 1);
      if (!saveDB()) return;
      if (state.filters.workers.payWorker === id) state.filters.workers.payWorker = 'all';
      render();
      toast(w.name + ' was removed from the list', 'info');
    });
  }

  function openWPayModal(mode, payId, workerId) {
    var pay = null, w = null;
    if (mode === 'edit') {
      pay = db.workerPays.find(function (p) { return p.id === payId; });
      if (!pay) return;
      w = getWorker(pay.workerId);
    } else {
      w = getWorker(workerId);
      if (!w) { toast('Add a technician first', 'error'); return; }
    }
    var selectedWorker = pay ? pay.workerId : w.id;
    var workerOpts = db.workers.map(function (x) {
      return '<option value="' + esc(x.id) + '"' + (x.id === selectedWorker ? ' selected' : '') + '>' + esc(x.name) + '</option>';
    }).join('');
    if (pay && !w) {
      workerOpts = '<option value="' + esc(pay.workerId || '') + '" selected>' + esc(pay.workerName || 'Worker') + '</option>' + workerOpts;
    }
    var curKind = pay ? pay.kind : 'Salary';
    var kindOpts = PAY_KINDS.map(function (k) {
      return '<option value="' + k + '"' + (curKind === k ? ' selected' : '') + '>' + k + '</option>';
    }).join('');
    var title = mode === 'edit' ? 'Edit Payment' : 'Technician Payment';
    var sub = w ? (w.name + ' — salary, advance, or bonus') : ((pay && pay.workerName) || 'Payment');
    var html = modalHead(title, sub, 'banknote') +
      '<form data-wpay-form data-mode="' + mode + '" data-id="' + esc(pay ? pay.id : '') + '" autocomplete="off"><div class="form-grid">' +
        fld('wp-worker', 'Staff / Technician', '<select id="wp-worker" name="workerId" class="input" required>' + workerOpts + '</select>', 'span-2') +
        fld('wp-kind', 'Payment Type', '<select id="wp-kind" name="kind" class="input">' + kindOpts + '</select>', 'span-2') +
        fld('wp-amount', 'Amount (Rs)', '<input id="wp-amount" name="amount" class="input input-money" type="number" min="0" step="any" inputmode="decimal" data-suggest="wpayAmount" placeholder="0" value="' + (pay ? esc(pay.amount) : '') + '">', 'span-2') +
        fld('wp-date', 'Date', '<input id="wp-date" name="date" class="input" type="date" value="' + esc(pay ? pay.date : todayISO()) + '">', 'span-2') +
        fld('wp-notes', 'Notes <small>optional</small>', '<input id="wp-notes" name="notes" class="input" type="text" placeholder="E.g., November salary" value="' + esc(pay ? (pay.notes || '') : '') + '" autocomplete="off">', 'span-2') +
      '</div><p class="form-hint" style="margin:0 0 12px">' + icon('info') + ' This payment will also be added automatically to Expenses as "Staff Salary".</p>' +
      '<div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="submit" class="btn btn-primary">' + icon('check') + (mode === 'edit' ? ' Update' : ' Save Payment') + '</button></div></form>';
    openModal(html, { label: title });
  }

  // Staff / Technician payment for ko Expenses (expenses) sync as a linked entry in
  function workerPayExpenseTitle(pay) {
    var nm = workerNameOf(pay.workerId, pay.workerName) || 'Staff / Technician';
    return nm + ' — ' + (pay.kind || 'Salary');
  }
  function findWorkerPayExpense(payId) {
    return db.expenses.find(function (e) { return e.workerPayId === payId; }) || null;
  }
  function syncWorkerPayExpense(pay) {
    var exp = findWorkerPayExpense(pay.id);
    var data = {
      workerPayId: pay.id,
      workerId: pay.workerId || '',
      title: workerPayExpenseTitle(pay),
      category: 'Staff Salary',
      amount: round2(toNum(pay.amount)),
      date: pay.date || todayISO(),
      notes: String(pay.notes || '')
    };
    if (exp) { Object.assign(exp, data); return exp; }
    exp = Object.assign({ id: 'wpx_' + pay.id, createdAt: pay.createdAt || new Date().toISOString() }, data);
    db.expenses.push(exp);
    return exp;
  }

  function handleWPaySubmit(form) {
    var mode = form.dataset.mode;
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el ? String(el.value || '').trim() : '';
    };
    var workerId = get('workerId');
    var w = getWorker(workerId);
    var amount = round2(Math.max(0, toNum(get('amount'))));
    var kind = get('kind') || 'Salary';
    var date = get('date') || todayISO();
    var notes = get('notes');
    if (!(amount > 0)) { toast('Enter an amount greater than 0', 'error'); return; }
    if (!w) { toast('Select a technician', 'error'); return; }
    var isEdit = mode === 'edit';
    if (isEdit) {
      var pay = db.workerPays.find(function (p) { return p.id === form.dataset.id; });
      if (!pay) { closeModal(); return; }
      Object.assign(pay, { workerId: w.id, workerName: w.name, amount: amount, kind: kind, date: date, notes: notes });
      syncWorkerPayExpense(pay);
      if (!saveDB()) return;
      closeModal();
      state.filters.expense.q = '';
      state.filters.expense.category = 'all';
      state.filters.expense.period = 'all';
      render();
      revealExpense(findWorkerPayExpense(pay.id) ? findWorkerPayExpense(pay.id).id : '');
      toast('Payment updated — expense record updated as well');
    } else {
      var payObj = { id: uid(), workerId: w.id, workerName: w.name, amount: amount, kind: kind, date: date, notes: notes, createdAt: new Date().toISOString() };
      db.workerPays.push(payObj);
      syncWorkerPayExpense(payObj);
      if (!saveDB()) {
        db.workerPays.pop();
        var badIdx = db.expenses.findIndex(function (e) { return e.workerPayId === payObj.id; });
        if (badIdx !== -1) db.expenses.splice(badIdx, 1);
        return;
      }
      closeModal();
      state.filters.expense.q = '';
      state.filters.expense.category = 'all';
      state.filters.expense.period = 'all';
      render();
      toast(w.name + ' - ' + money(amount) + ' (' + kind + ') - also saved to Expenses');
    }
  }

  function deleteWPay(id) {
    var pay = db.workerPays.find(function (p) { return p.id === id; });
    if (!pay) return;
    var name = workerNameOf(pay.workerId, pay.workerName) || 'Worker';
    confirmDialog({
      title: 'Delete Payment?', icon: 'trash', danger: true, confirmText: 'Yes, Delete',
      message: 'Are you <b>' + esc(name) + '</b> payment for <b>' + esc(money(pay.amount)) + '</b> (' + esc(pay.kind || '') + ', ' + esc(fmtDate(pay.date)) + ')?<br><br>Its corresponding Expense entry will also be deleted.'
    }).then(function (ok) {
      if (!ok) return;
      var idx = db.workerPays.findIndex(function (p) { return p.id === id; });
      if (idx !== -1) db.workerPays.splice(idx, 1);
      var eIdx = db.expenses.findIndex(function (e) { return e.workerPayId === id; });
      if (eIdx !== -1) db.expenses.splice(eIdx, 1);
      if (!saveDB()) return;
      render();
      toast('Payment and its expense entry deleted', 'info');
    });
  }

  // ============================================================
  // 15.4 SHOP KEEPER ACTIONS
  // ============================================================
  function handleKeeperSubmit(form) {
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el ? String(el.value || '').trim() : '';
    };
    var name = get('name');
    if (!name) { toast('Enter the store keeper\'s name', 'error'); return; }
    if (db.shopkeepers.some(function (k) { return normName(k.name) === normName(name); })) {
      toast('A store keeper with this name already exists — tap "Open Ledger" on their card', 'error');
      return;
    }
    var newK = {
      id: uid(), name: name, phone: get('phone'), salary: 0,
      openingBalance: round2(toNum(get('openingBalance'))), notes: get('notes'), createdAt: new Date().toISOString()
    };
    db.shopkeepers.push(newK);
    var relinked = [];
    db.shopkeeperPays.forEach(function (e) {
      if (!getKeeper(e.keeperId) && normName(e.keeperName) === normName(name)) {
        relinked.push({ e: e, oldId: e.keeperId, oldName: e.keeperName });
        e.keeperId = newK.id;
        e.keeperName = newK.name;
      }
    });
    if (!saveDB()) {
      db.shopkeepers.pop();
      relinked.forEach(function (r) { r.e.keeperId = r.oldId; r.e.keeperName = r.oldName; });
      return;
    }
    render();
    toast(name + "'s ledger has been created" + (relinked.length ? ' - previous ' + relinked.length + ' entries were also added to this ledger' : ''));
  }

  function openEditKeeperModal(id) {
    var k = getKeeper(id);
    if (!k) return;
    var html = modalHead('Edit Store Keeper', 'Changing the name will also update all previous entries', 'store') +
      '<form data-skeeper-edit-form data-id="' + esc(k.id) + '" autocomplete="off"><div class="form-grid">' +
        fld('esk-name', 'Store Keeper Name', '<input id="esk-name" name="name" class="input" type="text" data-suggest="keeperName" value="' + esc(k.name) + '" required autocomplete="off">', 'span-2') +
        fld('esk-phone', 'Phone Number <small>optional</small>', '<input id="esk-phone" name="phone" class="input" type="tel" data-suggest="phone" value="' + esc(k.phone || '') + '" inputmode="tel" autocomplete="off">', 'span-2') +
        fld('esk-opening', 'Previous Outstanding (Rs) <small>opening</small>', '<input id="esk-opening" name="openingBalance" class="input input-money" type="number" step="1" inputmode="decimal" value="' + (k.openingBalance ? esc(k.openingBalance) : '') + '">', 'span-2') +
        fld('esk-notes', 'Notes <small>optional</small>', '<input id="esk-notes" name="notes" class="input" type="text" value="' + esc(k.notes || '') + '" placeholder="CNIC, address, or other details" autocomplete="off">', 'span-2') +
      '</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="submit" class="btn btn-primary">' + icon('check') + ' Update</button></div></form>';
    openModal(html, { size: 'lg', label: 'Edit Store Keeper' });
  }

  function handleKeeperEditSubmit(form) {
    var id = form.dataset.id;
    var k = getKeeper(id);
    if (!k) { closeModal(); return; }
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el ? String(el.value || '').trim() : '';
    };
    var name = get('name');
    if (!name) { toast('Enter the store keeper\'s name', 'error'); return; }
    if (db.shopkeepers.some(function (x) { return x.id !== id && normName(x.name) === normName(name); })) {
      toast('Another store keeper with this name already exists', 'error');
      return;
    }
    k.name = name;
    k.phone = get('phone');
    k.openingBalance = round2(toNum(get('openingBalance')));
    k.notes = get('notes');
    db.shopkeeperPays.forEach(function (e) { if (e.keeperId === id) e.keeperName = name; });
    if (!saveDB()) return;
    closeModal();
    render();
    toast('Store keeper details updated');
  }

  function deleteKeeper(id) {
    var k = getKeeper(id);
    if (!k) return;
    var tot = keeperTotals(k);
    confirmDialog({
      title: 'Delete Store Keeper?', icon: 'trash', danger: true, confirmText: 'Yes, Delete',
      message: 'Remove <b>' + esc(k.name) + '</b> from the list?<br><br>Their ' + tot.count + ' ledger entries will remain unchanged.'
    }).then(function (ok) {
      if (!ok) return;
      var idx = db.shopkeepers.findIndex(function (x) { return x.id === id; });
      if (idx !== -1) db.shopkeepers.splice(idx, 1);
      if (!saveDB()) return;
      if (state.filters.shopkeepers.keeper === id) state.filters.shopkeepers.keeper = 'all';
      if (state.view === 'keeper' && currentKeeperId() === id) {
        state.filters.shopkeepers.q = '';
        location.hash = '#shopkeeper';
      } else {
        render();
      }
      toast(k.name + ' was removed from the list', 'info');
    });
  }

  function openKeeperEntryModal(mode, entryId, keeperId, dir) {
    var e = mode === 'edit' ? db.shopkeeperPays.find(function (x) { return x.id === entryId; }) : null;
    if (mode === 'edit' && !e) return;
    var k = e ? getKeeper(e.keeperId) : getKeeper(keeperId);
    if (!e && !k) { toast('Add a store keeper first', 'error'); return; }
    var curName = e ? (k ? k.name : (e.keeperName || 'Store Keeper')) : k.name;
    dir = e ? e.direction : (dir === 'charge' ? 'charge' : 'pay');
    var firstKind = SHOP_ENTRY_KINDS.filter(function (x) { return x.dir === dir; })[0];
    var curVal = e ? (e.direction + ':' + e.kind) : (dir + ':' + (firstKind ? firstKind.kind : 'Other'));
    var kindOpts = SHOP_ENTRY_KINDS.filter(function (x) { return x.dir === dir; }).map(function (x) {
      var v = x.dir + ':' + x.kind;
      return '<option value="' + esc(v) + '"' + (v === curVal ? ' selected' : '') + '>' + esc(x.l) + '</option>';
    }).join('');
    if (e && !SHOP_ENTRY_KINDS.some(function (x) { return (x.dir + ':' + x.kind) === curVal; })) {
      kindOpts = '<option value="' + esc(curVal) + '" selected>' + esc(keeperEntryLabel(e)) + '</option>' + kindOpts;
    }
    var bal = k ? keeperBalance(k) : 0;
    var sum = k ? keeperSummary(k) : null;
    var title = mode === 'edit' ? 'Edit Store Keeper Entry' : (dir === 'charge' ? 'Enter Pending Amount' : 'Enter Received Amount');
    var sub = sum ? (k.name + ' — Total Payment ' + money(sum.total) + ' · Received ' + money(sum.received) + ' · Pending ' + money(sum.pending) + (sum.advance > 0.004 ? ' · Advance ' + money(sum.advance) : '')) : ((e && e.keeperName) || 'Store Keeper');
    var defaultAmt = e ? e.amount : (dir === 'pay' && bal > 0 ? bal : '');
    var html = modalHead(title, sub, dir === 'charge' ? 'receipt' : 'banknote') +
      '<form data-sentry-form data-mode="' + (mode === 'edit' ? 'edit' : 'add') + '" data-id="' + esc(e ? e.id : '') + '" autocomplete="off"><div class="form-grid">' +
        '<div class="field span-2"><label for="se-keeper">Store Keeper <small>choose from the list or enter a new name</small></label>' +
          '<input id="se-keeper" name="keeperName" class="input" type="text" data-suggest="keeperName" value="' + esc(curName) + '" placeholder="E.g., Capital Mobile" required autocomplete="off"></div>' +
        keeperDatalistHtml('dl-keeper-modal') +
        fld('se-kind', 'Entry Type', '<select id="se-kind" name="kindKey" class="input">' + kindOpts + '</select>', 'span-2') +
        fld('se-company', 'Mobile Company <small>optional</small>', '<input id="se-company" name="company" class="input" type="text" data-suggest="company" placeholder="E.g., Apple / Samsung" value="' + esc(e ? (e.company || '') : '') + '" autocomplete="off">', 'span-2') +
        fld('se-model', 'Mobile Model <small>optional</small>', '<input id="se-model" name="model" class="input" type="text" data-suggest="model" placeholder="E.g., iPhone 13 Pro" value="' + esc(e ? (e.model || '') : '') + '" autocomplete="off">', 'span-2') +
        fld('se-appleid', 'Apple ID <small>optional</small>', '<input id="se-appleid" name="appleId" class="input" type="text" data-suggest="appleId" placeholder="E.g., user@icloud.com" value="' + esc(e ? (e.appleId || '') : '') + '" autocomplete="off">', 'span-2') +
        fld('se-amount', dir === 'charge' ? 'Pending Amount (Rs)' : 'Received Amount (Rs)', '<input id="se-amount" name="amount" class="input input-money" type="number" min="0" step="1" inputmode="decimal" data-suggest="keeperAmount" placeholder="0" value="' + (defaultAmt === '' ? '' : esc(defaultAmt)) + '" required>', 'span-2') +
        fld('se-date', 'Date', '<input id="se-date" name="date" class="input" type="date" value="' + esc(e ? e.date : todayISO()) + '" required>', 'span-2') +
        fld('se-notes', 'Notes <small>optional</small>', '<input id="se-notes" name="notes" class="input" type="text" placeholder="E.g., December account" value="' + esc(e ? (e.notes || '') : '') + '" autocomplete="off">', 'span-2') +
        '<div class="form-hint span-4 kk-hint">' + icon('store') + ' Entering a new name and saving will automatically add that shop keeper to the list and create a separate account for them. <b>Pending</b> increases the Total Payment, <b>Received</b> reduces the Outstanding balance. Mobile Company, Model, and Apple ID are optional — for details of the work handled by the shop.</div>' +
      '</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="submit" class="btn ' + (dir === 'charge' ? 'btn-primary' : 'btn-success') + '">' + icon('check') + (mode === 'edit' ? ' Update' : dir === 'charge' ? ' Save Pending Amount' : ' Save Received Amount') + '</button></div></form>';
    openModal(html, { size: 'lg', label: title });
  }

  function handleKeeperEntrySubmit(form) {
    var mode = form.dataset.mode;
    var entryId = form.dataset.id;
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el ? String(el.value || '').trim() : '';
    };
    var typedName = get('keeperName');
    var kindKey = get('kindKey');
    var parts = kindKey.split(':');
    var dir = parts[0] === 'charge' ? 'charge' : 'pay';
    var kind = parts.slice(1).join(':') || 'Other';
    var amount = round2(Math.max(0, toNum(get('amount'))));
    var date = get('date') || todayISO();
    var notes = get('notes');
    var company = get('company');
    var model = get('model');
    var appleId = get('appleId');
    if (!(amount > 0)) { toast('Enter an amount greater than 0', 'error'); return; }
    if (!typedName) { toast('Enter a store keeper\'s name or select from the list', 'error'); return; }
    var k = findKeeperByName(typedName);
    var newKeeper = k ? null : { id: uid(), name: typedName, phone: '', salary: 0, openingBalance: 0, notes: '', createdAt: new Date().toISOString() };
    if (mode === 'edit') {
      var e0 = db.shopkeeperPays.find(function (x) { return x.id === entryId; });
      if (!e0) { closeModal(); return; }
      if (!k) {
        if (!getKeeper(e0.keeperId) && normName(e0.keeperName) === normName(typedName)) {
          k = { id: e0.keeperId, name: e0.keeperName || typedName };
          newKeeper = null;
        } else {
          k = newKeeper;
          db.shopkeepers.push(k);
        }
      }
      var snap = { keeperId: e0.keeperId, keeperName: e0.keeperName, direction: e0.direction, kind: e0.kind, amount: e0.amount, date: e0.date, notes: e0.notes, company: e0.company, model: e0.model, appleId: e0.appleId };
      Object.assign(e0, { keeperId: k.id, keeperName: k.name, direction: dir, kind: kind, amount: amount, date: date, notes: notes, company: company, model: model, appleId: appleId });
      if (!saveDB()) {
        Object.assign(e0, snap);
        if (k === newKeeper) db.shopkeepers.pop();
        return;
      }
      closeModal();
      render();
      toast(k === newKeeper ? ('Entry updated — new store keeper "' + k.name + '" has been added') : 'Store keeper entry updated');
      return;
    }
    if (!k) {
      k = newKeeper;
      db.shopkeepers.push(k);
    }
    var logLen = db.waLog.length;
    db.shopkeeperPays.push({ id: uid(), keeperId: k.id, keeperName: k.name, direction: dir, kind: kind, amount: amount, date: date, notes: notes, company: company, model: model, appleId: appleId, createdAt: new Date().toISOString() });
    var bal = keeperBalance(k);
    var sum = keeperSummary(k);
    var waMsg = '';
    if (dir === 'pay' && db.settings.waAutoPaid && normPhone(k.phone)) {
      waMsg = fillWaTemplate(db.settings.waPaid, waVars({
        name: k.name, paid: money(amount), amount: money(sum.pending), remaining: money(sum.pending), kind: kind,
        status: keeperStatusText(k, bal) + '.'
      }));
      waLogPush({ kind: 'keeper-paid', refId: k.id, name: k.name, phone: k.phone || '', amount: amount, remaining: sum.pending, text: waMsg });
    }
    if (!saveDB()) { db.shopkeeperPays.pop(); if (k === newKeeper) db.shopkeepers.pop(); db.waLog.length = logLen; return; }
    closeModal();
    render();
    var addedNote = (k === newKeeper) ? (' — new store keeper "' + k.name + '" has been added') : '';
    var okMsg = dir === 'pay'
      ? (money(amount) + ' received — Pending ' + money(sum.pending) + (sum.advance > 0.004 ? ' (Advance ' + money(sum.advance) + ')' : ''))
      : ('Pending ' + money(amount) + ' recorded — Total Payment ' + money(sum.total) + ' · Pending ' + money(sum.pending));
    toast(okMsg + addedNote);
    if (waMsg && waOpen(k.phone, waMsg)) {
      toast('WhatsApp confirmation message is ready — tap Send', 'info');
    }
  }

  function deleteKeeperEntry(id) {
    var e = db.shopkeeperPays.find(function (x) { return x.id === id; });
    if (!e) return;
    var name = keeperNameOf(e.keeperId, e.keeperName) || 'Store Keeper';
    confirmDialog({
      title: 'Delete Entry?', icon: 'trash', danger: true, confirmText: 'Yes, Delete',
      message: 'Are you <b>' + esc(name) + '</b> entry for <b>' + esc(keeperEntryLabel(e)) + '</b> (' + esc(money(e.amount)) + ')?'
    }).then(function (ok) {
      if (!ok) return;
      var idx = db.shopkeeperPays.findIndex(function (x) { return x.id === id; });
      if (idx !== -1) db.shopkeeperPays.splice(idx, 1);
      if (!saveDB()) return;
      render();
      toast('Entry deleted', 'info');
    });
  }

  // ============================================================
  // 15.5 ICLOUD ID ACTIONS
  // ============================================================
  function randInt(n) {
    if (window.crypto && window.crypto.getRandomValues) {
      var a = new Uint32Array(1);
      window.crypto.getRandomValues(a);
      return a[0] % n;
    }
    return Math.floor(Math.random() * n);
  }
  function genPassword(len) {
    len = len || 12;
    var sets = ['ABCDEFGHJKLMNPQRSTUVWXYZ', 'abcdefghijkmnopqrstuvwxyz', '23456789', '@#!$%&?'];
    var all = sets.join('');
    var chars = sets.map(function (s) { return s[randInt(s.length)]; });
    while (chars.length < len) chars.push(all[randInt(all.length)]);
    for (var i = chars.length - 1; i > 0; i--) {
      var j = randInt(i + 1);
      var t = chars[i]; chars[i] = chars[j]; chars[j] = t;
    }
    return chars.join('');
  }

  function readIcloudForm(form) {
    var get = function (n) {
      var el = form.querySelector('[name="' + n + '"]');
      return el ? String(el.value || '').trim() : '';
    };
    var username = get('username');
    var password = get('password');
    if (!username) { toast('Enter iCloud username (email)', 'error'); return null; }
    if (password.length < 8) { toast('Password must be at least 8 characters (Apple requirement)', 'error'); return null; }
    return { username: username, password: password, phone: get('phone'), birthday: get('birthday'), label: get('label'), notes: get('notes') };
  }

  function handleIcloudSubmit(form) {
    var data = readIcloudForm(form);
    if (!data) return;
    var mode = form.dataset.mode;
    var selfId = mode === 'edit' ? form.dataset.id : '';
    var dup = db.icloud.some(function (r) { return r.id !== selfId && normName(r.username) === normName(data.username); });
    if (dup) { toast('This username is already saved', 'error'); return; }
    if (mode === 'edit') {
      var rec = db.icloud.find(function (r) { return r.id === selfId; });
      if (!rec) { closeModal(); return; }
      Object.assign(rec, data);
      rec.updatedAt = new Date().toISOString();
      if (!saveDB()) return;
      closeModal();
      render();
      toast('iCloud ID updated');
    } else {
      db.icloud.push(Object.assign({ id: uid(), createdAt: new Date().toISOString() }, data));
      if (!saveDB()) { db.icloud.pop(); return; }
      render();
      toast('iCloud ID saved — ' + data.username);
    }
  }

  function openEditIcloudModal(id) {
    var rec = db.icloud.find(function (r) { return r.id === id; });
    if (!rec) return;
    var html = modalHead('Edit iCloud ID', rec.username || 'iCloud ID', 'cloud') +
      '<form id="icloudEditForm" data-icloud-form data-mode="edit" data-id="' + esc(rec.id) + '" autocomplete="off"><div class="form-grid">' +
        icloudFormInner('icledit', rec) +
      '</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">Cancel</button>' +
      '<button type="submit" class="btn btn-primary">' + icon('check') + ' Update</button></div></form>';
    openModal(html, { size: 'lg', label: 'Edit iCloud ID' });
  }

  function deleteIcloud(id) {
    var rec = db.icloud.find(function (r) { return r.id === id; });
    if (!rec) return;
    confirmDialog({
      title: 'Delete iCloud ID?', icon: 'trash', danger: true, confirmText: 'Yes, Delete',
      message: 'Are you <b>' + esc(rec.username || 'iCloud ID') + '</b> you want to delete?<br><br>Its username, password, and all other details will be permanently deleted.'
    }).then(function (ok) {
      if (!ok) return;
      var idx = db.icloud.findIndex(function (r) { return r.id === id; });
      if (idx !== -1) db.icloud.splice(idx, 1);
      delete icloudVisible[id];
      if (!saveDB()) return;
      render();
      toast('iCloud ID deleted', 'info');
    });
  }

  function copyTextValue(text, okMsg) {
    text = String(text == null ? '' : text);
    var done = function () { toast(okMsg || 'Copied'); };
    var legacy = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.left = '-9999px'; ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) done(); else toast('Could not copy — select the text manually and copy it', 'error');
      } catch (e) { toast('Could not copy', 'error'); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(legacy);
    } else legacy();
  }

  function copyIcloudField(id, field) {
    var rec = db.icloud.find(function (r) { return r.id === id; });
    if (!rec) return;
    if (field === 'username') copyTextValue(rec.username, 'Username copied');
    else if (field === 'password') copyTextValue(rec.password, 'Password copied');
    else if (field === 'phone') copyTextValue(rec.phone, 'Phone number copied');
  }

  // ============================================================
  // 15.6 WHATSAPP MESSAGE HELPERS
  // ============================================================
  function waNumber(phone) {
    var d = normPhone(phone);
    if (!d) return '';
    if (d.indexOf('00') === 0) d = d.slice(2);
    if (d.indexOf('92') === 0 && d.length >= 12) return d;
    if (d.charAt(0) === '0') return '92' + d.slice(1);
    if (d.length === 10 && d.charAt(0) === '3') return '92' + d;
    return d;
  }
  function fillWaTemplate(tpl, vars) {
    return String(tpl == null ? '' : tpl).replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] != null ? String(vars[k]) : m;
    });
  }
  function waVars(extra) {
    var s = db.settings;
    return Object.assign({ shop: s.shopName, owner: s.ownerName, date: fmtDate(todayISO()) }, extra || {});
  }
  function waLogPush(entry) {
    db.waLog.push(Object.assign({ id: uid(), at: new Date().toISOString() }, entry));
    if (db.waLog.length > 300) db.waLog.splice(0, db.waLog.length - 300);
  }
  function lastWaEntry(kind, name, phone) {
    for (var i = db.waLog.length - 1; i >= 0; i--) {
      var e = db.waLog[i];
      if (e.kind !== kind) continue;
      if (normPhone(phone) && normPhone(e.phone) && normPhone(e.phone) === normPhone(phone)) return e;
      if (normName(e.name) && normName(e.name) === normName(name)) return e;
    }
    return null;
  }
  function waOpen(phone, text) {
    var num = waNumber(phone);
    if (!num) {
      copyTextValue(text, 'Phone number not found — message copied; please send it manually on WhatsApp');
      return false;
    }
    var url = 'https://wa.me/' + num + '?text=' + encodeURIComponent(String(text || ''));
    var win = null;
    try { win = window.open(url, '_blank'); } catch (e) {}
    if (!win) {
      try {
        var a = document.createElement('a');
        a.href = url; a.target = '_blank'; a.rel = 'noopener';
        document.body.appendChild(a); a.click(); a.remove();
      } catch (e2) {}
    }
    return true;
  }
  function customerKeyOf(tx) {
    return normPhone(tx.phone) ? ('p:' + normPhone(tx.phone)) : ('n:' + normName(tx.customer || ''));
  }
  function customerRemainingOf(tx) {
    var key = customerKeyOf(tx);
    var rem = 0;
    allTx().forEach(function (x) {
      if (customerKeyOf(x) === key) rem = round2(rem + txRemaining(x));
    });
    return rem;
  }
  function sendCustomerReminder(key) {
    var g = pendingGroups('').find(function (x) { return x.key === key; });
    if (!g) return;
    var msg = fillWaTemplate(db.settings.waReminder, waVars({
      name: g.name, amount: money(g.total), remaining: money(g.total), status: ('Outstanding ' + money(g.total))
    }));
    var logLen = db.waLog.length;
    if (!waOpen(g.phone, msg)) return;
    waLogPush({ kind: 'reminder', name: g.name, phone: g.phone || '', amount: g.total, remaining: g.total, text: msg });
    if (!saveDB()) { db.waLog.length = logLen; return; }
    refreshList('udhar');
    toast('Opening WhatsApp — tap Send to share the message');
  }
  function keeperStatusText(k, bal) {
    var s = keeperSummary(k);
    return 'Total Payment ' + money(s.total) + ', Received ' + money(s.received) + ', Pending ' + money(s.pending);
  }
  function sendKeeperWa(id) {
    var k = getKeeper(id);
    if (!k) return;
    var bal = keeperBalance(k);
    var s = keeperSummary(k);
    var msg = fillWaTemplate(db.settings.waKeeper, waVars({
      name: k.name, status: keeperStatusText(k, bal), detail: keeperStatusText(k, bal),
      amount: money(s.pending), remaining: money(s.pending), paid: money(s.received)
    }));
    var logLen = db.waLog.length;
    if (!waOpen(k.phone, msg)) return;
    waLogPush({ kind: 'keeper-msg', refId: k.id, name: k.name, phone: k.phone || '', amount: s.pending, remaining: s.pending, text: msg });
    if (!saveDB()) { db.waLog.length = logLen; return; }
    render();
    toast('Opening WhatsApp — tap Send to share the message');
  }

  // ============================================================
  // 16. QUICK ADD / SETTINGS / INSTALL
  // ============================================================
  function openQuickAdd() {
    var opts = [
      { view: 'sale', cls: 't-sale', icon: 'smartphone', title: 'Mobile Sale / Bill', desc: 'Create a bill for a new mobile sale' },
      { view: 'trade', cls: 't-purchase', icon: 'arrowUpRight', title: 'Mobile Purchase & Sale', desc: 'Buy or sell a mobile - IMEI, CNIC, bill, and buyer WhatsApp' },
      { view: 'software', cls: 't-software', icon: 'cpu', title: 'Software Accounts', desc: 'FRP, flashing, and unlocking services' },
      { view: 'repair', cls: 't-repair', icon: 'wrench', title: 'Repair Accounts', desc: 'Record mobile repair charges' },
      { view: 'booking', cls: 't-booking', icon: 'calendar', title: 'Customer Booking', desc: 'Book services such as iPhone Bypass (Coming Soon)' },
      { view: 'shopkeeper', cls: 't-shopkeeper', icon: 'store', title: 'Store Keeper Ledger', desc: 'Ledger of Total Payment, Received, and Pending' },
      { view: 'icloud', cls: 't-icloud', icon: 'cloud', title: 'iCloud ID', desc: 'Save usernames, phone numbers, birthdays, and passwords' },
      { view: 'expense', cls: 't-expense', icon: 'shoppingBag', title: 'Shop Expenses', desc: 'Electricity, rent, and stock expenses' }
    ];
    var html = modalHead('Add New Entry', 'What would you like to record? Select an option below.', 'plus') +
      '<div class="quick-grid">' + opts.map(function (o) {
        return '<button type="button" class="quick-opt" data-action="quick-go" data-view="' + o.view + '">' +
          '<span class="entry-ico ' + o.cls + '">' + icon(o.icon) + '</span>' +
          '<span><b>' + esc(o.title) + '</b><small>' + esc(o.desc) + '</small></span></button>';
      }).join('') + '</div>';
    openModal(html, { label: 'Add New Entry' });
  }

  function handleSettingsSubmit(form) {
    var get = function (n) { var el = form.querySelector('[name="' + n + '"]'); return el ? String(el.value || '').trim() : ''; };
    var shopName = get('shopName');
    var ownerName = get('ownerName');
    if (!shopName) { toast('Enter the shop name', 'error'); return; }
    if (!ownerName) { toast('Enter the owner\'s name', 'error'); return; }
    db.settings.shopName = shopName;
    db.settings.ownerName = ownerName;
    db.settings.phone = get('phone');
    db.settings.address = get('address');
    db.settings.waReminder = get('waReminder') || WA_DEFAULTS.waReminder;
    db.settings.waPaid = get('waPaid') || WA_DEFAULTS.waPaid;
    db.settings.waKeeper = get('waKeeper') || WA_DEFAULTS.waKeeper;
    var cb = form.querySelector('[name="waAutoPaid"]');
    if (cb) db.settings.waAutoPaid = !!cb.checked;
    if (!saveDB()) return;
    applySettings();
    render();
    toast('Shop settings saved');
  }

  function handleInstall() {
    if (state.deferredPrompt) {
      var promptEvent = state.deferredPrompt;
      state.deferredPrompt = null;
      promptEvent.prompt();
      if (promptEvent.userChoice && promptEvent.userChoice.then) {
        promptEvent.userChoice.then(function (res) {
          updateInstallButtons();
          if (res && res.outcome === 'accepted') toast('App is installing — check your home screen');
        }).catch(function () { updateInstallButtons(); });
      } else updateInstallButtons();
      return;
    }
    openModal(
      modalHead('How to Install the App?', 'Run it like an app from your home screen or desktop', 'smartphone') +
      '<div class="note-box" style="margin-top:0">' +
        '<b>Android (Chrome):</b><ul><li>Open the Chrome menu and select <b>"Install app"</b> or <b>"Add to Home screen"</b>.</li></ul>' +
        '<b>iPhone / iPad (Safari):</b><ul><li>Tap the Share button → <b>"Add to Home Screen"</b>.</li></ul>' +
        '<b>Laptop / PC (Chrome / Edge):</b><ul><li>Click the <b>Install icon</b> on the right side of the address bar, or open the menu and select <b>"Install app"</b>.</li></ul>' +
      '</div>' +
      '<div class="modal-actions"><button type="button" class="btn btn-primary" data-action="close-modal">is fine</button></div>',
      { label: 'Install App' }
    );
  }
  function updateInstallButtons() {
    var btn = $('#installBtn');
    if (btn) btn.hidden = !state.deferredPrompt;
  }

  // ============================================================
  // 17. BACKUP / RESTORE / CSV / PRINT / CLEAR
  // ============================================================
  function downloadBlob(filename, content, mime) {
    try {
      var blob = content instanceof Blob ? content : new Blob([content], { type: mime || 'application/octet-stream' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); if (a.parentNode) a.parentNode.removeChild(a); }, 1500);
    } catch (e) {
      toast('Could not download the file', 'error');
    }
  }

  function backupJson() {
    var payload = { app: 'inammobilestudio.pk', version: 1, exportedAt: new Date().toISOString(), data: db };
    downloadBlob('inammobilestudio.pk-backup-' + todayISO() + '.json', JSON.stringify(payload, null, 2), 'application/json');
    toast('Backup file downloaded');
  }

  function readFileText(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || '')); };
      reader.onerror = function () { reject(reader.error || new Error('read failed')); };
      reader.readAsText(file);
    });
  }

  function handleRestoreFile(input) {
    var file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    readFileText(file).then(function (text) {
      var parsed = JSON.parse(text);
      var data = parsed && parsed.data ? parsed.data : parsed;
      if (!data || typeof data !== 'object') throw new Error('invalid');
      var hasData = Array.isArray(data.sales) || Array.isArray(data.expenses) || Array.isArray(data.workers) || Array.isArray(data.software) || Array.isArray(data.repairs) || Array.isArray(data.icloud) || Array.isArray(data.shopkeepers) || Array.isArray(data.shopkeeperPays) || Array.isArray(data.bookings) || Array.isArray(data.devicePurchases) || Array.isArray(data.deviceSales);
      if (!hasData) throw new Error('invalid');
      return confirmDialog({
        title: 'Restore Backup?', icon: 'upload', confirmText: 'Yes, Restore',
        message: 'File <b>' + esc(file.name) + '</b> data will be restored from the selected file and existing accounts will be replaced.<br><br>Do you want to continue?'
      }).then(function (ok) {
        if (!ok) return;
        db = normalizeDB(data);
        if (!saveDB()) return;
        icloudVisible = {};
        applySettings();
        render();
        toast('Backup restored successfully');
      });
    }).catch(function () {
      toast('This is not a valid backup file', 'error');
    });
  }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    if (/[",\r\n]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportCsv() {
    var rows = [['Type', 'Bill No', 'Date', 'Customer', 'Phone', 'Company', 'Model', 'Detail', 'Amount', 'Paid', 'Outstanding', 'Status', 'Worker', 'Notes']];
    sortTxDesc(allTx()).forEach(function (t) {
      rows.push([TYPES[t.type].label, t.no || '', t.date || '', t.customer || '', t.phone || '', t.company || '', t.model || '', txDetailLabel(t),
        t.amount, t.paid, txRemaining(t), STATUS_LABELS[txStatus(t)], workerNameOf(t.workerId, t.workerName), t.notes || '']);
    });
    db.expenses.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).forEach(function (e) {
      rows.push(['Expenses', '', e.date || '', e.title || '', '', '', '', e.category || '', e.amount, '', '', '', '', e.notes || '']);
    });
    db.workerPays.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).forEach(function (p) {
      var wn = workerNameOf(p.workerId, p.workerName);
      rows.push(['Staff / Technician Payment', '', p.date || '', wn, '', '', '', p.kind || '', p.amount, '', '', '', wn, p.notes || '']);
    });
    db.icloud.slice().sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); }).forEach(function (r) {
      var det = [];
      if (r.birthday) det.push('Birthday: ' + fmtDate(r.birthday));
      if (r.password) det.push('Password: ' + r.password);
      rows.push(['iCloud ID', '', r.createdAt ? String(r.createdAt).slice(0, 10) : '', r.username || '', r.phone || '', '', '', det.join(' | '), '', '', '', '', r.label || '', r.notes || '']);
    });
    db.shopkeeperPays.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).forEach(function (e) {
      var kn = keeperNameOf(e.keeperId, e.keeperName) || 'Store Keeper';
      var kDet = keeperEntryLabel(e) + (e.appleId ? ' | Apple ID: ' + e.appleId : '');
      rows.push(['Store Keeper', '', e.date || '', kn, keeperPhoneOf(e.keeperId), e.company || '', e.model || '', kDet, e.amount, '', '', e.direction === 'pay' ? 'Received' : 'Pending', 'Store Keeper', e.notes || '']);
    });
    db.bookings.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).forEach(function (b) {
      rows.push(['Booking', b.no || '', b.date || '', b.name || '', b.phone || '', '', b.model || '', b.service || '', '', '', '', bookingStatusMeta(b.status).label, '', (b.readyDate ? 'Ready: ' + b.readyDate + ' | ' : '') + (b.notes || '')]);
    });
    db.devicePurchases.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).forEach(function (r) {
      var det = 'IMEI: ' + (r.imei || '') + ' | ID Card / CNIC: ' + (r.cnic || '') + ' | Address: ' + (r.address || '');
      rows.push(['Mobile Purchase', r.no || '', r.date || '', r.name || '', r.phone || '', r.company || '', r.model || '', det, r.amount, tradePaid(r), tradeRemaining(r), tradeStatusLabel(r.status), '', r.notes || '']);
    });
    db.deviceSales.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).forEach(function (r) {
      var det = 'IMEI: ' + (r.imei || '');
      rows.push(['Mobile Sale (Purchase & Sale)', r.no || '', r.date || '', r.name || '', r.phone || '', r.company || '', r.model || '', det, r.amount, tradePaid(r), tradeRemaining(r), tradeStatusLabel(r.status), '', r.notes || '']);
    });
    var csv = '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
    downloadBlob('inammobilestudio.pk-hisab-' + todayISO() + '.csv', csv, 'text/csv;charset=utf-8;');
    toast('CSV file downloaded — open it in Excel');
  }

  function exportContactsCsv() {
    var list = customerDirectory('');
    if (!list.length) { toast('No customer numbers saved yet', 'error'); return; }
    var rows = [['Customer Name', 'Phone Number', 'Entries', 'Bookings', 'iCloud IDs', 'Outstanding', 'Last Date', 'Models / Services']];
    list.forEach(function (g) {
      rows.push([g.name || '', g.phone || '', g.txCount, g.bookingCount, g.icloudCount, g.pending || 0, g.lastDate || '', g.models.concat(g.services).join(' | ')]);
    });
    var csv = '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
    downloadBlob('inammobilestudio.pk-customers-' + todayISO() + '.csv', csv, 'text/csv;charset=utf-8;');
    toast('Customer numbers CSV downloaded');
  }

  function receiptHeaderHtml() {
    var s = db.settings;
    return '<div class="receipt-head"><img src="assets/icon-192.png" alt=""><div>' +
      '<div class="receipt-shop">' + esc(s.shopName) + '</div>' +
      '<div class="receipt-tag">MOBILE SALE &bull; SOFTWARE &bull; REPAIRING &bull; CREDIT LEDGER</div>' +
      '<div class="receipt-owner">Owner: ' + esc(s.ownerName) +
        (s.phone ? ' &nbsp;|&nbsp; Ph: ' + esc(s.phone) : '') +
        (s.address ? ' &nbsp;|&nbsp; ' + esc(s.address) : '') + '</div>' +
    '</div></div>';
  }

  function receiptHtml(tx) {
    var meta = TYPES[tx.type];
    var st = txStatus(tx);
    var rem = txRemaining(tx);
    var worker = workerNameOf(tx.workerId, tx.workerName);
    var specLabel = tx.type === 'sale' ? 'IMEI' : tx.type === 'software' ? 'Software Work' : 'Fault / Issue';
    var info = '<table><tbody>' +
      '<tr><th style="width:25%">Bill No</th><td style="width:25%">' + esc(tx.no || '') + '</td><th style="width:25%">Date</th><td>' + esc(fmtDate(tx.date)) + '</td></tr>' +
      '<tr><th>Customer</th><td>' + esc(tx.customer || '') + '</td><th>Phone</th><td>' + esc(tx.phone || '—') + '</td></tr>' +
      '<tr><th>Mobile</th><td>' + esc([tx.company, tx.model].filter(Boolean).join(' ') || '—') + '</td><th>' + esc(specLabel) + '</th><td>' + esc(txSpecific(tx) || '—') + '</td></tr>' +
      (worker ? '<tr><th>Handled By</th><td colspan="3">' + esc(worker) + '</td></tr>' : '') +
      '</tbody></table>';
    var itemLabel = meta.label + ' — ' + ([tx.company, tx.model].filter(Boolean).join(' ') || txSpecific(tx) || '');
    var charges = '<table><thead><tr><th>Details</th><th class="r" style="width:30%">Amount</th></tr></thead><tbody>' +
      '<tr><td>' + esc(itemLabel) + '</td><td class="r">' + esc(money(tx.amount)) + '</td></tr>' +
      '</tbody></table>';
    var totals = '<table class="receipt-totals"><tbody>' +
      '<tr><td>Total Bill</td><td class="r">' + esc(money(tx.amount)) + '</td></tr>' +
      '<tr><td>Received (Paid)</td><td class="r">' + esc(money(tx.paid)) + '</td></tr>' +
      '<tr class="grand"><td>Outstanding (Pending)</td><td class="r">' + esc(money(rem)) + '</td></tr>' +
      '</tbody></table>';
    var payStatus = st === 'paid' ? 'PAID — Full payment received' : st === 'partial' ? 'PARTIAL — Partial payment is outstanding' : 'CREDIT — Full payment is outstanding';
    return '<div class="receipt">' + receiptHeaderHtml() +
      '<div class="receipt-doc">' + esc(meta.docTitle) + '</div>' +
      info + charges + totals +
      '<div class="receipt-note"><b>Payment Status:</b> ' + esc(payStatus) + (tx.notes ? '<br><b>Notes:</b> ' + esc(tx.notes) : '') + '</div>' +
      '<div class="receipt-foot"><div class="receipt-sign">Customer Signature</div><div class="receipt-sign">For ' + esc(db.settings.shopName) + '</div></div>' +
      '<div class="receipt-thanks">Thank you for your business. &mdash; ' + esc(db.settings.shopName) + ' (' + esc(db.settings.ownerName) + ')</div>' +
    '</div>';
  }

  function printReceipt(tx) {
    var area = $('#printArea');
    if (!area) return;
    area.innerHTML = receiptHtml(tx);
    setTimeout(function () { window.print(); }, 90);
  }

  function reportHtml() {
    var s = db.settings;
    var t = totals();
    var all = sortTxDesc(allTx());
    var now = new Date();
    var printed = fmtDate(todayISO()) + ' ' + pad2(now.getHours()) + ':' + pad2(now.getMinutes());
    function sec(title, inner) { return '<div class="report-section"><h3>' + esc(title) + '</h3>' + inner + '</div>'; }
    var keeperTotal = 0, keeperRecv = 0, keeperDue = 0;
    db.shopkeepers.forEach(function (k) {
      var s = keeperSummary(k);
      keeperTotal = round2(keeperTotal + s.total);
      keeperRecv = round2(keeperRecv + s.received);
      keeperDue = round2(keeperDue + s.pending);
    });
    var bkComing = 0, bkReady = 0;
    db.bookings.forEach(function (b) { if (b.status === 'coming') bkComing++; else if (b.status === 'ready') bkReady++; });

    var summary = '<table><tbody>' +
      '<tr><th>Total Bill (Sale + Software + Repairing)</th><td class="r">' + esc(money(t.bill)) + '</td></tr>' +
      '<tr><th>Cash Received (Paid)</th><td class="r">' + esc(money(t.paid)) + '</td></tr>' +
      '<tr><th>Outstanding (Pending)</th><td class="r">' + esc(money(t.pending)) + '</td></tr>' +
      '<tr><th>Total Expenses (including staff salary)</th><td class="r">' + esc(money(t.expense)) + '</td></tr>' +
      '<tr><th>Paid to Staff (included in Expenses)</th><td class="r">' + esc(money(t.workerPay)) + '</td></tr>' +
      '<tr><th>Store Keeper Total Payment</th><td class="r">' + esc(money(keeperTotal)) + '</td></tr>' +
      '<tr><th>Store Keeper Received</th><td class="r">' + esc(money(keeperRecv)) + '</td></tr>' +
      '<tr><th>Store Keeper Pending</th><td class="r">' + esc(money(keeperDue)) + '</td></tr>' +
      '<tr><th>Bookings (Coming Soon / Ready)</th><td class="r">' + db.bookings.length + ' (' + bkComing + ' / ' + bkReady + ')</td></tr>' +
      '<tr><th>iCloud IDs (Created)</th><td class="r">' + db.icloud.length + '</td></tr>' +
      '<tr><th><b>Net Cash (Received − Expenses)</b></th><td class="r"><b>' + esc(money(t.net)) + '</b></td></tr>' +
      '</tbody></table>';

    var breakdown = '<table><thead><tr><th>Services</th><th class="r">Entries</th><th class="r">Total Bill</th><th class="r">Received</th><th class="r">Outstanding</th></tr></thead><tbody>' +
      ['sale', 'software', 'repair'].map(function (type) {
        var list = txList(type);
        var tot = 0, pd = 0;
        list.forEach(function (x) { tot += x.amount; pd += x.paid; });
        return '<tr><td>' + esc(TYPES[type].label) + '</td><td class="r">' + list.length + '</td><td class="r">' + esc(money(tot)) + '</td><td class="r">' + esc(money(pd)) + '</td><td class="r">' + esc(money(tot - pd)) + '</td></tr>';
      }).join('') + '</tbody></table>';

    var pendingList = all.filter(function (x) { return txRemaining(x) > 0; }).sort(function (a, b) { return txRemaining(b) - txRemaining(a); });
    var pending = pendingList.length ? '<table><thead><tr><th>Customer</th><th>Phone</th><th>Bill No</th><th>Date</th><th class="r">Total</th><th class="r">Outstanding</th></tr></thead><tbody>' +
      pendingList.map(function (x) {
        return '<tr><td>' + esc(x.customer || '') + '</td><td>' + esc(x.phone || '—') + '</td><td>' + esc(x.no || '') + '</td><td>' + esc(fmtDate(x.date)) + '</td><td class="r">' + esc(money(x.amount)) + '</td><td class="r">' + esc(money(txRemaining(x))) + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p>No outstanding balance.</p>';

    var workersHtml = db.workers.length ? '<table><thead><tr><th>Staff / Technician</th><th>Services</th><th class="r">Work Total</th><th class="r">Payments Made</th></tr></thead><tbody>' +
      db.workers.map(function (w) {
        var st = workerStats(w);
        return '<tr><td>' + esc(w.name) + '</td><td>' + esc([w.role, w.phone].filter(Boolean).join(' · ') || '—') + '</td><td class="r">' + esc(money(st.total)) + '</td><td class="r">' + esc(money(st.paid)) + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p>No staff members have been added.</p>';

    var expensesHtml = db.expenses.length ? '<table><thead><tr><th>Date</th><th>Expenses</th><th>Category</th><th class="r">Amount</th></tr></thead><tbody>' +
      db.expenses.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).map(function (e) {
        return '<tr><td>' + esc(fmtDate(e.date)) + '</td><td>' + esc(e.title || '') + '</td><td>' + esc(e.category || '') + '</td><td class="r">' + esc(money(e.amount)) + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p>No expenses recorded.</p>';

    var paysHtml = db.workerPays.length ? '<table><thead><tr><th>Date</th><th>Staff / Technician</th><th>Type</th><th>Notes</th><th class="r">Amount</th></tr></thead><tbody>' +
      db.workerPays.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).map(function (p) {
        return '<tr><td>' + esc(fmtDate(p.date)) + '</td><td>' + esc(workerNameOf(p.workerId, p.workerName)) + '</td><td>' + esc(p.kind || '') + '</td><td>' + esc(p.notes || '—') + '</td><td class="r">' + esc(money(p.amount)) + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p>No payments.</p>';

    var entriesHtml = all.length ? '<table><thead><tr><th>Date</th><th>Bill No</th><th>Type</th><th>Customer</th><th>Device / Work</th><th class="r">Total</th><th class="r">Paid</th><th class="r">Outstanding</th></tr></thead><tbody>' +
      all.map(function (x) {
        return '<tr><td>' + esc(fmtDate(x.date)) + '</td><td>' + esc(x.no || '') + '</td><td>' + esc(TYPES[x.type].short) + '</td><td>' + esc(x.customer || '') + '</td><td>' + esc([x.company, x.model].filter(Boolean).join(' ') + ' — ' + txDetailLabel(x)) + '</td><td class="r">' + esc(money(x.amount)) + '</td><td class="r">' + esc(money(x.paid)) + '</td><td class="r">' + esc(money(txRemaining(x))) + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p>No entries yet.</p>';

    var icloudHtml = db.icloud.length ? '<table><thead><tr><th>Username</th><th>Phone No</th><th>Birthday Date</th><th>Password</th><th>Customer / Notes</th></tr></thead><tbody>' +
      db.icloud.slice().sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); }).map(function (r) {
        return '<tr><td>' + esc(r.username || '') + '</td><td>' + esc(r.phone || '—') + '</td><td>' + esc(r.birthday ? fmtDate(r.birthday) : '—') + '</td><td>' + esc(r.password || '—') + '</td><td>' + esc([r.label, r.notes].filter(Boolean).join(' — ') || '—') + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p>No iCloud IDs saved.</p>';

    var bookingsHtml = db.bookings.length ? '<table><thead><tr><th>Date</th><th>Booking No</th><th>Customer</th><th>Phone</th><th>Model</th><th>Service</th><th>Status</th><th>Ready Date</th><th>Notes</th></tr></thead><tbody>' +
      db.bookings.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')) || String(b.createdAt || '').localeCompare(String(a.createdAt || '')); }).map(function (b) {
        return '<tr><td>' + esc(fmtDate(b.date)) + '</td><td>' + esc(b.no || '') + '</td><td>' + esc(b.name || '') + '</td><td>' + esc(b.phone || '—') + '</td><td>' + esc(b.model || '—') + '</td><td>' + esc(b.service || '') + '</td><td>' + esc(bookingStatusMeta(b.status).label) + '</td><td>' + esc(b.readyDate ? fmtDate(b.readyDate) : '—') + '</td><td>' + esc(b.notes || '—') + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p>No bookings.</p>';

    var keepersHtml = db.shopkeepers.length ? '<table><thead><tr><th>Store Keeper</th><th>Phone</th><th class="r">Total Payment</th><th class="r">Received</th><th class="r">Pending</th></tr></thead><tbody>' +
      db.shopkeepers.map(function (k) {
        var s = keeperSummary(k);
        var pendText = s.advance > 0.004 ? (money(s.pending) + ' (Advance ' + money(s.advance) + ')') : money(s.pending);
        return '<tr><td>' + esc(k.name) + '</td><td>' + esc(k.phone || '—') + '</td><td class="r">' + esc(money(s.total)) + '</td><td class="r">' + esc(money(s.received)) + '</td><td class="r">' + esc(pendText) + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p>No shop keepers have been added.</p>';
    var keeperEntries = db.shopkeeperPays.length ? '<table><thead><tr><th>Date</th><th>Store Keeper</th><th>Type</th><th>Mobile / Apple ID</th><th>Notes</th><th class="r">Amount</th></tr></thead><tbody>' +
      db.shopkeeperPays.slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }).map(function (e) {
        var dev = [e.company, e.model].filter(Boolean).join(' ');
        var devText = [dev, e.appleId ? ('Apple ID: ' + e.appleId) : ''].filter(Boolean).join(' · ') || '—';
        return '<tr><td>' + esc(fmtDate(e.date)) + '</td><td>' + esc(keeperNameOf(e.keeperId, e.keeperName)) + '</td><td>' + esc(keeperEntryLabel(e)) + '</td><td>' + esc(devText) + '</td><td>' + esc(e.notes || '—') + '</td><td class="r">' + (e.direction === 'pay' ? '−' : '+') + esc(money(e.amount)) + '</td></tr>';
      }).join('') + '</tbody></table>' : '<p>No shop keeper entries.</p>';

    return '<div class="receipt">' + receiptHeaderHtml() +
      '<div class="receipt-doc">ACCOUNT SUMMARY REPORT</div>' +
      '<div class="receipt-meta"><span>Printed: ' + esc(printed) + '</span><span>Total Entries: ' + all.length + '</span></div>' +
      sec('1. Overall Summary', summary) +
      sec('2. Work Details', breakdown) +
      sec('3. Outstanding / Credit', pending) +
      sec('4. Staff Ledger', workersHtml) +
      sec('5. Expensesy', expensesHtml) +
      sec('6. Technician Payments', paysHtml) +
      sec('7. All Entries', entriesHtml) +
      sec('8. iCloud IDs', icloudHtml) +
      sec('9. Bookings', bookingsHtml) +
      sec('10. Store Keeper Ledger', keepersHtml + keeperEntries) +
      '<div class="receipt-thanks">' + esc(s.shopName) + ' - Owner: ' + esc(s.ownerName) + ' - Thank you!</div>' +
    '</div>';
  }

  function printReport() {
    var area = $('#printArea');
    if (!area) return;
    area.innerHTML = reportHtml();
    setTimeout(function () { window.print(); }, 90);
  }

  function clearAllData() {
    confirmDialog({
      title: 'Clear All Data?', icon: 'trash', danger: true, confirmText: 'Yes, Delete All',
      message: 'This will permanently delete <b>all entries, mobile purchase &amp; sale records, bookings, expenses, staff payments, store keeper records, iCloud IDs, WhatsApp log, and settings</b>.<br><br>Have you <b>downloaded a backup</b> first? If not, please cancel and take a backup.'
    }).then(function (ok) {
      if (!ok) return;
      db = defaultDB();
      if (!saveDB()) return;
      icloudVisible = {};
      Object.keys(state.filters).forEach(function (k) {
        Object.keys(state.filters[k]).forEach(function (f) { state.filters[k][f] = (f === 'status' || f === 'period' || f === 'worker' && k !== 'workers' || f === 'category' || f === 'payWorker' || f === 'keeper') ? 'all' : ''; });
      });
      applySettings();
      render();
      toast('All data has been cleared', 'info');
    });
  }

  // ============================================================
  // 18. RENDERING / ROUTING
  // ============================================================
  var VIEW_RENDERERS = {
    dashboard: renderDashboard,
    total: renderTotalView,
    sale: function () { return renderTxView('sale'); },
    trade: renderTradeView,
    software: function () { return renderTxView('software'); },
    repair: function () { return renderTxView('repair'); },
    booking: renderBookingView,
    udhar: renderUdharView,
    expense: renderExpenseView,
    workers: renderWorkersView,
    shopkeeper: renderShopkeeperView,
    keeper: renderKeeperKhataPage,
    icloud: renderIcloudView,
    backup: renderBackupView
  };

  function currentView() {
    var h = String(location.hash || '').replace(/^#\/?/, '').split('?')[0];
    if (/^keeper\/./.test(h)) return 'keeper';
    return VIEW_RENDERERS[h] ? h : 'dashboard';
  }

  function applySettings() {
    var s = db.settings;
    var bn = $('.brand-name');
    if (bn) bn.textContent = 'inammobilestudio.pk';
    var fs = $('#footShop');
    if (fs) fs.textContent = 'inammobilestudio.pk';
    document.title = 'inammobilestudio.pk';
  }

  function renderTabs() {
    var tabsEl = $('#tabs');
    if (!tabsEl) return;
    var pc = pendingCount();
    var apc = pendingAccessCount();
    tabsEl.innerHTML = TABS.map(function (t) {
      var active = t.id === state.view || (state.view === 'keeper' && t.id === 'shopkeeper');
      var badge = '';
      if (t.id === 'udhar' && pc > 0) badge = '<span class="tab-badge" title="' + pc + ' pending entries">' + pc + '</span>';
      else if (t.id === 'backup' && apc > 0) badge = '<span class="tab-badge" title="' + apc + ' login request' + (apc > 1 ? 's' : '') + '">' + apc + '</span>';
      return '<a class="tab' + (active ? ' active' : '') + '" href="#' + t.id + '"' + (active ? ' aria-current="page"' : '') + ' title="' + esc(t.label) + '">' +
        icon(t.icon) + '<span class="tab-label"><span class="tab-full">' + esc(t.label) + '</span><span class="tab-short">' + esc(t.short || t.label) + '</span></span>' +
        badge + '</a>';
    }).join('');
  }

  function hydrate(root) {
    $$('[data-tx-form]', root).forEach(function (form) { syncTxForm(form); });
    updateCustomerHints(root);
  }

  function render() {
    var main = $('#main');
    if (!main) return;
    closeSuggest();
    var fn = VIEW_RENDERERS[state.view] || renderDashboard;
    main.innerHTML = fn();
    hydrate(main);
    renderTabs();
    refreshPhoneDatalist();
    if (ONLINE.enabled) {
      updateSyncUi();
      if (isOwnerUser(cloud.user)) {
        if (state.view === 'backup') {
          if (!accessState.loading) loadAccessRequests();
          else updateAccessAreas();
        } else if (state.view === 'dashboard') {
          updateAccessAreas();
        }
      }
    }
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); }
  }

  function refreshList(view) {
    if (view === 'total') {
      var tl = $('#totalListArea');
      if (tl) tl.innerHTML = totalListAreaHtml();
    } else if (view === 'sale' || view === 'software' || view === 'repair') {
      var el = $('#txListArea');
      if (el) el.innerHTML = txListAreaHtml(view);
    } else if (view === 'tradePurchase' || view === 'tradeSale') {
      var tk = view === 'tradePurchase' ? 'purchase' : 'sale';
      var tla = $('#' + TRADE_META[tk].listId);
      if (tla) tla.innerHTML = tradeListAreaHtml(tk);
    } else if (view === 'udhar') {
      var u = $('#udharListArea');
      if (u) u.innerHTML = udharListAreaHtml();
    } else if (view === 'expense') {
      var ex = $('#expenseListArea');
      if (ex) ex.innerHTML = expenseListAreaHtml();
    } else if (view === 'workers') {
      var wp = $('#workerPaysArea');
      if (wp) wp.innerHTML = workerPaysAreaHtml();
    } else if (view === 'shopkeepers') {
      var kph = $('#keeperPageHistory');
      if (kph && state.view === 'keeper') {
        kph.innerHTML = keeperPageHistoryHtml(currentKeeperId());
        return;
      }
      var kk = $('#keeperKhataArea');
      if (kk) kk.innerHTML = keeperKhataHtml(state.filters.shopkeepers);
      var se = $('#shopkeeperEntriesArea');
      if (se) se.innerHTML = keeperEntriesAreaHtml();
    } else if (view === 'icloud') {
      var ic = $('#icloudListArea');
      if (ic) ic.innerHTML = icloudListAreaHtml();
    } else if (view === 'booking') {
      var bl = $('#bookingListArea');
      if (bl) bl.innerHTML = bookingListAreaHtml();
      var cd = $('#customerDirectoryArea');
      if (cd) cd.innerHTML = customerDirectoryAreaHtml();
    }
  }

  function navigate(view, focusForm) {
    if (!VIEW_RENDERERS[view]) view = 'dashboard';
    if (currentView() === view) {
      state.view = view;
      render();
    } else {
      location.hash = view;
    }
    if (focusForm) {
      setTimeout(function () {
        var f = document.getElementById(view === 'expense' ? 'expenseForm' : view === 'icloud' ? 'icloudForm' : view === 'shopkeeper' ? 'shopkeeperForm' : view === 'booking' ? 'bookingForm' : view === 'trade' ? 'tradeform-purchase' : 'txform-' + view);
        if (f) {
          try { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
          var first = f.querySelector('input:not([type=hidden]), select');
          if (first) { try { first.focus({ preventScroll: true }); } catch (e2) {} }
        }
      }, 130);
    }
  }

  function scrollToKeeperLedger() {
    setTimeout(function () {
      var el = document.getElementById('keeperLedgerCard');
      if (!el) return;
      try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { el.scrollIntoView(); }
    }, 60);
  }
  function openKeeperKhata(id) {
    if (!getKeeper(id)) return;
    state.filters.shopkeepers.q = '';
    var target = 'keeper/' + encodeURIComponent(id);
    if (String(location.hash || '').replace(/^#/, '') === target) {
      state.view = 'keeper';
      render();
    } else {
      location.hash = target;
    }
  }
  function showAllKeepers() {
    state.filters.shopkeepers.keeper = 'all';
    state.filters.shopkeepers.q = '';
    render();
    scrollToKeeperLedger();
  }

  // ============================================================
  // 19. EVENTS
  // ============================================================
  var CLICK_ACTIONS = {
    'quick-add': function () { openQuickAdd(); },
    'quick-go': function (el) { closeModal(); navigate(el.dataset.view, true); },
    'close-modal': function () { if (confirmResolver) resolveConfirm(false); else closeModal(); },
    'confirm-yes': function () { resolveConfirm(true); },
    'confirm-no': function () { resolveConfirm(false); },
    'install': function () { handleInstall(); },
    'reset-tx-form': function (el) {
      var f = document.getElementById(el.dataset.form);
      if (f) { f.reset(); syncTxForm(f); var c = f.querySelector('input, select'); if (c) c.focus(); }
    },
    'reset-form': function (el) {
      var f = document.getElementById(el.dataset.form);
      if (f) { f.reset(); }
    },
    'pay-tx': function (el) { openPayModal(el.dataset.id); },
    'fill-full-pay': function (el) {
      var fa = document.getElementById('pay-amount');
      if (fa) { fa.value = el.dataset.max; fa.focus(); }
    },
    'print-tx': function (el) { var tx = findAnyTx(el.dataset.id); if (tx) printReceipt(tx); },
    'edit-tx': function (el) { openEditTxModal(el.dataset.id); },
    'delete-tx': function (el) { deleteTx(el.dataset.id); },
    'edit-expense': function (el) { openEditExpenseModal(el.dataset.id); },
    'delete-expense': function (el) { deleteExpense(el.dataset.id); },
    'pay-worker': function (el) { openWPayModal('add', null, el.dataset.id); },
    'edit-worker': function (el) { openEditWorkerModal(el.dataset.id); },
    'delete-worker': function (el) { deleteWorker(el.dataset.id); },
    'edit-wpay': function (el) { openWPayModal('edit', el.dataset.id); },
    'delete-wpay': function (el) { deleteWPay(el.dataset.id); },
    'spay-add': function (el) { openKeeperEntryModal('add', null, el.dataset.id, el.dataset.dir); },
    'edit-spay': function (el) { openKeeperEntryModal('edit', el.dataset.id); },
    'delete-spay': function (el) { deleteKeeperEntry(el.dataset.id); },
    'edit-keeper': function (el) { openEditKeeperModal(el.dataset.id); },
    'delete-keeper': function (el) { deleteKeeper(el.dataset.id); },
    'keeper-khata': function (el) { openKeeperKhata(el.dataset.id); },
    'keeper-khata-all': function () { showAllKeepers(); },
    'keeper-wa': function (el) { sendKeeperWa(el.dataset.id); },
    'wa-remind': function (el) { sendCustomerReminder(el.dataset.key); },
    'edit-icloud': function (el) { openEditIcloudModal(el.dataset.id); },
    'delete-icloud': function (el) { deleteIcloud(el.dataset.id); },
    'booking-wa': function (el) { sendBookingWa(el.dataset.id); },
    'booking-ready': function (el) { markBookingReady(el.dataset.id); },
    'edit-booking': function (el) { openEditBookingModal(el.dataset.id); },
    'delete-booking': function (el) { deleteBooking(el.dataset.id); },
    'trade-received': function (el) { setTradeStatus(el.dataset.kind, el.dataset.id, 'received'); },
    'trade-wa': function (el) { sendTradeSaleWa(el.dataset.id); },
    'print-trade': function (el) { var rec = findTrade(el.dataset.kind, el.dataset.id); if (rec) printTradeReceipt(el.dataset.kind, rec); },
    'edit-trade': function (el) { openEditTradeModal(el.dataset.kind, el.dataset.id); },
    'delete-trade': function (el) { deleteTrade(el.dataset.kind, el.dataset.id); },
    'contact-wa': function (el) { sendCustomerContact(el.dataset.key); },
    'contact-copy': function (el) { copyCustomerContact(el.dataset.key); },
    'toggle-icloud-pass': function (el) {
      var id = el.dataset.id;
      icloudVisible[id] = !icloudVisible[id];
      refreshList('icloud');
    },
    'copy-icloud': function (el) { copyIcloudField(el.dataset.id, el.dataset.field); },
    'gen-pass': function (el) {
      var inp = document.getElementById(el.dataset.target);
      if (inp) {
        inp.value = genPassword(12);
        inp.focus();
        try { inp.select(); } catch (e) {}
        toast('A strong password has been generated — don\'t forget to save it', 'info');
      }
    },
    'backup-json': function () { backupJson(); },
    'restore-json': function () { var ri = $('#restoreFile'); if (ri) ri.click(); },
    'export-csv': function () { exportCsv(); },
    'export-contacts': function () { exportContactsCsv(); },
    'print-report': function () { printReport(); },
    'clear-all': function () { clearAllData(); },
    'go-udhar-new': function () { openQuickAdd(); },
    'sync-now': function () { syncNow(); },
    'logout': function () { logoutAction(); },
    'access-refresh': function () { loadAccessRequests(); },
    'access-approve': function (el) { setAccessStatus(el.dataset.email, 'approved'); },
    'access-reject': function (el) {
      var em = el.dataset.email || '';
      confirmDialog({
        title: 'Disable Access?', icon: 'alert', danger: true, confirmText: 'Yes, Disable',
      message: '<b>' + esc(em) + '</b>\'s login will be disabled. If currently logged in to the app, the user will be signed out on the next check and cloud data will no longer be accessible.<br><br>Do you want to block this user?'
      }).then(function (ok) { if (ok) setAccessStatus(em, 'rejected'); });
    },
    'access-recheck': function () {
      if (cloud.user) beginSession(cloud.user, true);
      else onlineBoot();
    },
    'access-request-self': function () {
      if (!cloud.user) { showAuthGate('login'); return; }
      var u = cloud.user;
      requestAccess(u.name || '', u.phone || '').then(function () {
        toast('The request has been sent to the owner', 'info');
        beginSession(u, true);
      }).catch(function (err) { toast(onlineErrMsg(err), 'error'); });
    },
    'open-access': function () {
      navigate('backup');
      setTimeout(function () {
        var el = document.getElementById('staffAccessCard');
        if (el) { try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {} }
      }, 240);
    },
    'auth-view': function (el) {
      var v = el.dataset.view;
      if (v === 'login' || v === 'forgot' || v === 'signup') {
        auth.recovery = false;
        showAuthGate(v);
      }
    },
    'auth-cancel-recovery': function () {
      auth.recovery = false;
      cleanRecoveryHash();
      signOutNow();
    },
    'cloud-retry': function () {
      if (!cloud.client) onlineBoot();
      else if (cloud.user) beginSession(cloud.user, true);
      else onlineBoot();
    },
    'delete-account': function () {
      if (!ONLINE.enabled || !cloud.user || !cloud.client) {
        toast('Log in with your cloud account to delete it', 'error');
        return;
      }
      openModal(deleteAccountModalHtml(cloud.user.email || ''), { label: 'Delete Account' });
    }
  };

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var backdrop = t.closest('[data-modal-backdrop]');
    if (backdrop && t === backdrop) {
      if (confirmResolver) resolveConfirm(false); else closeModal();
      return;
    }
    var el = t.closest('[data-action]');
    if (!el) return;
    var fn = CLICK_ACTIONS[el.dataset.action];
    if (fn) { fn(el); }
  });

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || !form.matches) return;
    if (form.matches('[data-auth-form]')) { e.preventDefault(); handleAuthSubmit(form); }
    else if (form.matches('[data-tx-form]')) { e.preventDefault(); handleTxSubmit(form); }
    else if (form.matches('[data-trade-form], [data-trade-edit-form]')) { e.preventDefault(); handleTradeSubmit(form); }
    else if (form.id === 'expenseForm' || form.matches('[data-expense-edit-form]')) { e.preventDefault(); handleExpenseSubmit(form); }
    else if (form.id === 'workerForm') { e.preventDefault(); handleWorkerSubmit(form); }
    else if (form.matches('[data-worker-edit-form]')) { e.preventDefault(); handleWorkerEditSubmit(form); }
    else if (form.matches('[data-pay-form]')) { e.preventDefault(); handlePaySubmit(form); }
    else if (form.matches('[data-wpay-form]')) { e.preventDefault(); handleWPaySubmit(form); }
    else if (form.id === 'shopkeeperForm') { e.preventDefault(); handleKeeperSubmit(form); }
    else if (form.matches('[data-skeeper-edit-form]')) { e.preventDefault(); handleKeeperEditSubmit(form); }
    else if (form.matches('[data-sentry-form]')) { e.preventDefault(); handleKeeperEntrySubmit(form); }
    else if (form.matches('[data-icloud-form]')) { e.preventDefault(); handleIcloudSubmit(form); }
    else if (form.matches('[data-booking-form]') || form.matches('[data-booking-edit-form]')) { e.preventDefault(); handleBookingSubmit(form); }
    else if (form.id === 'settingsForm') { e.preventDefault(); handleSettingsSubmit(form); }
    else if (form.matches('[data-delete-account-form]')) { e.preventDefault(); handleDeleteAccountSubmit(form); }
    else if (form.matches('[data-access-preapprove]')) { e.preventDefault(); handleAccessPreapprove(form); }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !t.matches) return;
    if (t.matches('[data-suggest]')) renderSuggest(t);
    if (t.matches('[data-tx-form] [name="phone"], [data-booking-form] [name="phone"], [data-booking-edit-form] [name="phone"]')) {
      var pf = t.closest('[data-tx-form], [data-booking-form], [data-booking-edit-form]');
      fillCustomerFromPhone(pf);
      updateCustomerHints(pf);
      return;
    }
    var hintForm = t.closest ? t.closest('form') : null;
    if (hintForm && hintForm.querySelector('[data-cust-hint]')) updateCustomerHints(hintForm);
    if (t.matches('[data-filter-view]') && t.tagName !== 'SELECT') {
      state.filters[t.dataset.filterView][t.dataset.filterKey] = t.value;
      refreshList(t.dataset.filterView);
      return;
    }
    if (t.matches('[data-tx-form] [name="amount"], [data-tx-form] [name="paid"]')) {
      var form = t.closest('[data-tx-form]');
      var checked = form && form.querySelector('input[name="method"]:checked');
      if (t.name === 'paid' && (!checked || checked.value !== 'partial')) return;
      syncTxForm(form);
    }
  });

  // Suggestions: the list opens on focus, filters as you type, arrow/Enter/click se pick ho
  document.addEventListener('focusin', function (e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches('[data-suggest]')) return;
    if (suggest.suppressFocus) { suggest.suppressFocus = false; return; }
    if (t.disabled || t.readOnly) return;
    renderSuggest(t);
  });

  document.addEventListener('focusout', function (e) {
    var t = e.target;
    if (!t || !t.matches || !t.matches('[data-suggest]')) return;
    try { t.setAttribute('aria-expanded', 'false'); t.removeAttribute('aria-activedescendant'); } catch (err) {}
    setTimeout(function () {
      if (!suggest.input) return;
      var pop = document.getElementById('suggestPop');
      var act = document.activeElement;
      if (pop && act && pop.contains(act)) return;
      if (act && act.matches && act === suggest.input) return;
      closeSuggest();
    }, 140);
  });

  document.addEventListener('mousedown', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var item = t.closest('#suggestPop .suggest-item');
    if (item) {
      e.preventDefault();
      var idx = parseInt(item.getAttribute('data-sg-idx'), 10);
      if (!isNaN(idx)) pickSuggest(idx);
      return;
    }
    if (!t.closest('#suggestPop') && !(t.matches && t.matches('[data-suggest]'))) closeSuggest();
  });

  document.addEventListener('mouseover', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var item = t.closest('#suggestPop .suggest-item');
    if (!item) return;
    var idx = parseInt(item.getAttribute('data-sg-idx'), 10);
    if (!isNaN(idx) && idx !== suggest.index) { suggest.moved = true; highlightSuggest(idx); }
  });

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || !t.matches) return;
    if (t.matches('[data-tx-form] [name="phone"], [data-booking-form] [name="phone"], [data-booking-edit-form] [name="phone"]')) {
      fillCustomerFromPhone(t.closest('[data-tx-form], [data-booking-form], [data-booking-edit-form]'));
      return;
    }
    if (t.matches('[data-pay-method]')) {
      var form = t.closest('[data-tx-form]');
      if (form) syncTxForm(form);
      return;
    }
    if (t.id === 'restoreFile') { handleRestoreFile(t); return; }
    if (t.matches('select[data-filter-view]')) {
      state.filters[t.dataset.filterView][t.dataset.filterKey] = t.value;
      refreshList(t.dataset.filterView);
    }
  });

  document.addEventListener('keydown', function (e) {
    var pop = document.getElementById('suggestPop');
    if (pop && !pop.hidden && suggest.input && suggest.items.length) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSuggest(1); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); moveSuggest(-1); return; }
      if (e.key === 'Enter' && suggest.moved && suggest.index >= 0) {
        e.preventDefault();
        pickSuggest(suggest.index);
        return;
      }
      if (e.key === 'Tab') { closeSuggest(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeSuggest(); return; }
    }
    if (e.key === 'Escape' && $('#modalRoot') && $('#modalRoot').innerHTML.trim()) {
      if (confirmResolver) resolveConfirm(false); else closeModal();
    }
  });

  window.addEventListener('hashchange', function () {
    var prev = state.view;
    state.view = currentView();
    if (ONLINE.enabled && document.body.classList.contains('auth-locked')) return;
    if (state.view === 'keeper') {
      state.filters.shopkeepers.q = '';
    } else if (prev === 'keeper') {
      state.filters.shopkeepers.q = '';
      state.filters.shopkeepers.keeper = 'all';
    }
    if ($('#modalRoot') && $('#modalRoot').innerHTML.trim()) closeModal();
    render();
  });

  // ============================================================
  // 20. INIT
  // ============================================================
  function init() {
    var y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
    $$('[data-icon]').forEach(function (el) { el.innerHTML = icon(el.dataset.icon); });
    state.view = currentView();
    if (ONLINE.enabled) {
      // Recovery link (password reset) URL me type=restores your data
      if (/(^|[#&?])type=recovery(&|$)/.test(String(location.hash || ''))) auth.recovery = true;
      document.body.classList.add('auth-locked');
      document.title = 'inammobilestudio.pk';
      updateSyncUi();
      onlineBoot();
    } else {
      // Local (browser-only) mode: no login gate — the app opens immediately
      var gate = $('#authGate');
      if (gate) { gate.hidden = true; gate.innerHTML = ''; }
      document.body.classList.remove('auth-locked');
      applySettings();
      render();
    }
    if (ONLINE.enabled) {
      window.addEventListener('online', function () {
        if (cloud.user && cloud.loaded) {
          clearTimeout(cloud.retryTimer);
          if (cloud.dirty) pushCloud();
          else if (cloud.status === 'error') syncNow();
        }
      });
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden && cloud.user && cloud.loaded && cloud.dirty && cloud.status === 'error') {
          clearTimeout(cloud.retryTimer);
          pushCloud();
        }
      });
    }

    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      var hadController = !!navigator.serviceWorker.controller;
      var swReloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!hadController || swReloaded) return;
        swReloaded = true;
        location.reload();
      });
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(function (reg) {
          try { reg.update(); } catch (e) {}
        }).catch(function (err) { console.warn('Service worker registration failed:', err); });
      });
    }
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      state.deferredPrompt = e;
      updateInstallButtons();
    });
    window.addEventListener('appinstalled', function () {
      state.deferredPrompt = null;
      updateInstallButtons();
      toast('App installed - open it from your home screen!');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
