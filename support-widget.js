// support-widget.js  (v3 — clean scale)
(function () {
    if (window.__sbSupportWidgetLoaded) return;
    window.__sbSupportWidgetLoaded = true;

    const ROLE_FA = { owner: 'مالک', admin: 'مدیر', counselor: 'مشاور', teacher: 'دبیر', student: 'دانش‌آموز' };
    const STATUS_FA = { open: 'باز', answered: 'پاسخ داده شده', closed: 'بسته شده' };
    const PRIORITY_FA = { low: 'کم', medium: 'متوسط', high: 'زیاد' };
    const CATEGORY_FA = { technical: 'مشکل فنی', account: 'حساب و اشتراک', study: 'سؤال درسی', feedback: 'پیشنهاد و انتقاد', other: 'سایر' };

    let aw = null, me = null, uid = null, isStaff = false;
    let tickets = [], currentTicketId = null, view = 'list', loading = false;
    let pollTimer = null, badgePollTimer = null, currentMessagesCount = 0;


    const P = {
        chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="9" y1="10" x2="15" y2="10"/><line x1="12" y1="7" x2="12" y2="13"/>',
        close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
        refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
        plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
        send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
        arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
        lifeBuoy: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>',
        lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        login: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
        user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
        message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
        tag: '<path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
        trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>'    };
    function ic(name, size) {
        const s = size || 14;
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[name] || ''}</svg>`;
    }

    function toFa(n) { return String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]); }
    function escapeHtml(s) {
        return String(s === null || s === undefined ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function faDateTime(iso) {
        try { return new Date(iso).toLocaleDateString('fa-IR', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }
        catch (e) { return '-'; }
    }
    function fullName(u) { return ((u.firstname || '') + ' ' + (u.lastname || '')).trim() || u.username || 'کاربر'; }
    function getUser() {
        const s = localStorage.getItem('studybox_current_user');
        if (!s) return null;
        try { return JSON.parse(s); } catch (e) { return null; }
    }
    async function waitForAppwrite(ms) {
        ms = ms || 4000;
        const start = Date.now();
        while (!window.appwrite && Date.now() - start < ms) await new Promise(r => setTimeout(r, 100));
        return window.appwrite;
    }

    const css = `
    #sbw-fab {
        position: fixed; bottom: 20px; left: 20px; z-index: 9500;
        width: 54px; height: 54px; border-radius: 50%; padding: 0;
        background: linear-gradient(135deg, #38bdf8 0%, #818cf8 50%, #c084fc 100%);
        background-size: 200% 200%; animation: sbwFabShift 7s ease-in-out infinite;
        color: #fff; border: none; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 10px 24px rgba(129,140,248,0.5);
        transition: transform .28s cubic-bezier(.34,1.56,.64,1), box-shadow .28s;
    }
    #sbw-fab::before {
        content: ''; position: absolute; inset: -4px; border-radius: 50%;
        border: 2px solid rgba(129,140,248,0.5);
        animation: sbwFabPulse 2.4s ease-out infinite; pointer-events: none;
    }
    #sbw-fab:hover { transform: translateY(-2px) scale(1.06); box-shadow: 0 14px 30px rgba(129,140,248,0.75); }
    #sbw-fab:active { transform: scale(.96); }
    #sbw-fab svg { width: 24px; height: 24px; position: relative; z-index: 2; }
    #sbw-fab.open { background: linear-gradient(135deg, #f87171, #dc2626); animation: none; box-shadow: 0 10px 24px rgba(248,113,113,0.5); }
    #sbw-fab.open::before { display: none; }
    @keyframes sbwFabPulse { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(1.55); opacity: 0; } }
    @keyframes sbwFabShift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

    .sbw-fab-badge {
        position: absolute; top: -2px; right: -2px; z-index: 3;
        min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px;
        background: #f43f5e; color: #fff; font-size: 10px; font-weight: 800;
        display: flex; align-items: center; justify-content: center;
        font-family: 'Vazirmatn', sans-serif; box-shadow: 0 0 0 2px #0b1220;
        animation: sbwBadgePulse 1.8s ease-in-out infinite;
    }
    @keyframes sbwBadgePulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); } }

    #sbw-panel {
        position: fixed; bottom: 82px; left: 20px; z-index: 9500;
        width: 372px; height: 540px; max-height: calc(100vh - 110px);
        background: linear-gradient(160deg, rgba(18,26,48,0.985), rgba(11,17,32,0.99));
        color: #e8edf7; border: 1px solid rgba(129,140,248,0.22);
        border-radius: 18px; overflow: hidden;
        display: none; flex-direction: column;
        box-shadow: 0 24px 60px rgba(0,0,0,0.6), 0 0 32px rgba(129,140,248,0.12);
        font-family: 'Vazirmatn', 'Inter', sans-serif; font-size: 13px;
    }
    #sbw-panel.open { display: flex; animation: sbwPanelIn .4s cubic-bezier(.34,1.56,.64,1); }
    body.light-mode #sbw-panel {
        background: linear-gradient(160deg, #fff, #f1f5f9);
        color: #0f172a; border-color: rgba(0,0,0,0.08);
        box-shadow: 0 24px 60px rgba(15,23,42,0.18);
    }
    @keyframes sbwPanelIn { 0% { opacity: 0; transform: translateY(24px) scale(.94); } 60% { transform: translateY(-3px) scale(1.005); } 100% { opacity: 1; transform: translateY(0) scale(1); } }

    .sbw-header { padding: 12px 14px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(129,140,248,0.15); }
    body.light-mode .sbw-header { border-bottom-color: rgba(0,0,0,0.08); }
    .sbw-title-wrap { display: flex; align-items: center; gap: 9px; min-width: 0; }
    .sbw-header-icon {
        width: 32px; height: 32px; border-radius: 10px; flex-shrink: 0;
        background: linear-gradient(135deg, #38bdf8, #818cf8 60%, #c084fc);
        display: flex; align-items: center; justify-content: center; color: #fff;
        box-shadow: 0 4px 12px rgba(129,140,248,0.45);
        animation: sbwIconFloat 4s ease-in-out infinite;
    }
    .sbw-header-icon svg { width: 16px; height: 16px; }
    @keyframes sbwIconFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
    .sbw-title-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
    .sbw-title { font-weight: 800; font-size: 14px; letter-spacing: -.1px; white-space: nowrap; }
    .sbw-subtitle { font-size: 10.5px; color: #8a9ab8; font-weight: 500; display: inline-flex; align-items: center; gap: 5px; }
    .sbw-subtitle .sbw-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 6px #4ade80; animation: sbwDotPulse 1.8s ease-in-out infinite; }
    @keyframes sbwDotPulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .5; transform: scale(1.35); } }
    .sbw-header-actions { display: flex; gap: 3px; flex-shrink: 0; }
    .sbw-icon-btn {
        background: transparent; border: none; color: #8a9ab8; cursor: pointer;
        width: 28px; height: 28px; border-radius: 8px;
        display: flex; align-items: center; justify-content: center;
        transition: background .2s, color .2s, transform .2s;
    }
    .sbw-icon-btn:hover { background: rgba(129,140,248,0.15); color: #c7d2fe; }
    body.light-mode .sbw-icon-btn:hover { background: rgba(0,0,0,0.06); color: #0f172a; }
    .sbw-icon-btn svg { width: 14px; height: 14px; }
    .sbw-icon-btn.spin svg { animation: sbwSpin .8s linear infinite; }
    @keyframes sbwSpin { to { transform: rotate(360deg); } }

    .sbw-body { flex: 1; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 8px; }
    .sbw-body::-webkit-scrollbar { width: 7px; }
    .sbw-body::-webkit-scrollbar-thumb { background: rgba(129,140,248,0.25); border-radius: 8px; }
    .sbw-footer { border-top: 1px solid rgba(129,140,248,0.15); padding: 10px 12px; }
    body.light-mode .sbw-footer { border-top-color: rgba(0,0,0,0.08); }

    .sbw-btn {
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
        padding: 9px 14px; border-radius: 10px; font-family: inherit; font-weight: 700;
        font-size: 12.5px; cursor: pointer; border: none; white-space: nowrap;
        transition: transform .2s cubic-bezier(.34,1.56,.64,1), box-shadow .2s, border-color .2s, color .2s, background .2s;
    }
    .sbw-btn svg { width: 14px; height: 14px; flex-shrink: 0; }
    .sbw-btn-primary {
        background: linear-gradient(135deg, #38bdf8 0%, #818cf8 55%, #c084fc 100%);
        color: #fff; box-shadow: 0 4px 14px rgba(129,140,248,0.4);
    }
    .sbw-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 20px rgba(129,140,248,0.6); }
    .sbw-btn-ghost { background: transparent; border: 1px solid rgba(129,140,248,0.3); color: inherit; }
    body.light-mode .sbw-btn-ghost { border-color: rgba(0,0,0,0.12); }
    .sbw-btn-ghost:hover { border-color: #818cf8; color: #818cf8; background: rgba(129,140,248,0.08); }
    .sbw-btn-block { width: 100%; }
    .sbw-actions { display: flex; gap: 8px; }
    .sbw-actions .sbw-btn-primary { flex: 1; }
    .sbw-actions .sbw-btn-ghost { flex: 0 0 auto; }

    .sbw-ticket {
        background: rgba(129,140,248,0.05); border: 1px solid rgba(129,140,248,0.15);
        border-radius: 12px; padding: 11px 12px; cursor: pointer;
        transition: transform .25s cubic-bezier(.34,1.56,.64,1), border-color .2s, background .2s, box-shadow .2s;
        animation: sbwCardIn .35s cubic-bezier(.34,1.56,.64,1) backwards;
    }
    .sbw-ticket:nth-child(2) { animation-delay: .05s; }
    .sbw-ticket:nth-child(3) { animation-delay: .1s; }
    .sbw-ticket:nth-child(n+4) { animation-delay: .14s; }
    body.light-mode .sbw-ticket { background: rgba(129,140,248,0.04); border-color: rgba(0,0,0,0.06); }
    .sbw-ticket:hover { transform: translateY(-2px); border-color: rgba(129,140,248,0.5); background: rgba(129,140,248,0.09); box-shadow: 0 8px 20px rgba(129,140,248,0.18); }
    @keyframes sbwCardIn { from { opacity: 0; transform: translateY(10px) scale(.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
    .sbw-ticket-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; }
    .sbw-ticket-subject { font-weight: 700; font-size: 13.5px; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .sbw-ticket-meta { font-size: 11px; color: #8a9ab8; display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
    .sbw-ticket-meta span { display: inline-flex; align-items: center; gap: 4px; }
    .sbw-ticket-meta svg { width: 12px; height: 12px; opacity: .8; }
    .sbw-del-btn {
        background: transparent; border: none; color: #8a9ab8; cursor: pointer;
        width: 26px; height: 26px; border-radius: 7px; display: inline-flex;
        align-items: center; justify-content: center; transition: 0.2s; flex-shrink: 0;
    }
    .sbw-del-btn:hover { color: #f87171; background: rgba(248,113,113,0.1); }
    .sbw-del-btn svg { width: 14px; height: 14px; }
    .sbw-badge { padding: 2px 8px; border-radius: 20px; font-size: 10.5px; font-weight: 700; white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
    .sbw-st-open { background: rgba(56,189,248,0.15); color: #38bdf8; }
    .sbw-st-open::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: #38bdf8; box-shadow: 0 0 5px #38bdf8; animation: sbwDotPulse 1.6s ease-in-out infinite; }
    .sbw-st-answered { background: rgba(74,222,128,0.15); color: #4ade80; }
    .sbw-st-closed { background: rgba(148,163,184,0.15); color: #94a3b8; }

    .sbw-empty { text-align: center; padding: 28px 14px; color: #8a9ab8; font-size: 12.5px; line-height: 1.8; }
    .sbw-empty-icon { display: inline-flex; margin-bottom: 10px; color: #818cf8; animation: sbwFloat 3.2s ease-in-out infinite; }
    .sbw-empty-icon svg { width: 40px; height: 40px; filter: drop-shadow(0 0 12px rgba(129,140,248,0.4)); }
    @keyframes sbwFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }

    .sbw-field { display: flex; flex-direction: column; gap: 5px; margin-bottom: 10px; }
    .sbw-field label { font-size: 11.5px; color: #8a9ab8; font-weight: 600; }
    .sbw-field input, .sbw-field select, .sbw-field textarea {
        background: rgba(129,140,248,0.06); border: 1px solid rgba(129,140,248,0.22);
        border-radius: 10px; color: inherit; padding: 9px 11px; font-family: inherit;
        font-size: 13px; outline: none; width: 100%;
        transition: border-color .2s, box-shadow .2s, background .2s;
    }
    body.light-mode .sbw-field input, body.light-mode .sbw-field select, body.light-mode .sbw-field textarea { background: rgba(0,0,0,0.03); border-color: rgba(0,0,0,0.1); }
    .sbw-field input:focus, .sbw-field select:focus, .sbw-field textarea:focus { border-color: #818cf8; box-shadow: 0 0 0 3px rgba(129,140,248,0.18); }
    .sbw-field textarea { resize: vertical; min-height: 84px; line-height: 1.7; }
        .sbw-field select option {
        background-color: #0d1526 !important;
        color: #e8edf7 !important;
        padding: 8px;
    }
    body.light-mode .sbw-field select option {
        background-color: #ffffff !important;
        color: #0f172a !important;
    }
    .sbw-row { display: flex; gap: 8px; }
    .sbw-row .sbw-field { flex: 1; min-width: 0; }

    .sbw-chat-head { display: flex; flex-direction: column; gap: 6px; padding-bottom: 8px; border-bottom: 1px dashed rgba(129,140,248,0.2); }
    body.light-mode .sbw-chat-head { border-bottom-color: rgba(0,0,0,0.1); }
    .sbw-chat-top { display: flex; align-items: center; gap: 7px; }
    .sbw-back-btn {
        background: rgba(129,140,248,0.12); border: 1px solid rgba(129,140,248,0.25);
        color: #c7d2fe; width: 26px; height: 26px; border-radius: 8px; cursor: pointer;
        display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: .2s;
    }
    .sbw-back-btn:hover { background: rgba(129,140,248,0.25); }
    .sbw-back-btn svg { width: 13px; height: 13px; }
    body.light-mode .sbw-back-btn { color: #0f172a; }
    .sbw-chat-subject { font-weight: 800; font-size: 14.5px; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .sbw-chat-meta { font-size: 11.5px; color: #8a9ab8; display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    .sbw-status-btns { display: flex; gap: 5px; margin-top: 3px; flex-wrap: wrap; }
    .sbw-status-btn {
        padding: 4px 9px; border-radius: 8px; border: 1px solid rgba(129,140,248,0.3);
        background: transparent; color: #8a9ab8; font-family: inherit; font-size: 11px;
        font-weight: 600; cursor: pointer; transition: .2s;
    }
    body.light-mode .sbw-status-btn { border-color: rgba(0,0,0,0.12); }
    .sbw-status-btn:hover { color: #c7d2fe; border-color: #818cf8; }
    .sbw-status-btn.active { background: rgba(129,140,248,0.18); border-color: #818cf8; color: #c7d2fe; }
    body.light-mode .sbw-status-btn.active { color: #4f46e5; }

    .sbw-msgs { display: flex; flex-direction: column; gap: 8px; }
    .sbw-msg {
        padding: 8px 10px; border-radius: 11px;
        background: rgba(129,140,248,0.06); border: 1px solid rgba(129,140,248,0.12);
        max-width: 92%; animation: sbwMsgIn .32s cubic-bezier(.34,1.56,.64,1) backwards;
    }
    body.light-mode .sbw-msg { background: rgba(0,0,0,0.03); border-color: rgba(0,0,0,0.06); }
    .sbw-msg:nth-child(2) { animation-delay: .05s; }
    .sbw-msg:nth-child(3) { animation-delay: .1s; }
    .sbw-msg:nth-child(n+4) { animation-delay: .14s; }
    .sbw-msg.mine { background: linear-gradient(135deg, rgba(56,189,248,0.15), rgba(129,140,248,0.16)); border-color: rgba(129,140,248,0.35); }
    @keyframes sbwMsgIn { from { opacity: 0; transform: translateY(9px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
    .sbw-msg-head { display: flex; gap: 6px; align-items: center; font-size: 10.5px; color: #8a9ab8; margin-bottom: 4px; flex-wrap: wrap; }
    .sbw-msg-name { font-weight: 700; color: inherit; font-size: 11.5px; }
    .sbw-msg-role { background: rgba(192,132,252,0.18); color: #c7a4ff; padding: 1px 6px; border-radius: 6px; font-size: 9.5px; font-weight: 700; }
    .sbw-msg-time { margin-right: auto; font-size: 10px; }
    .sbw-msg-text { font-size: 12.5px; line-height: 1.8; white-space: pre-wrap; word-break: break-word; }

    .sbw-reply { display: flex; gap: 8px; align-items: flex-end; }
    .sbw-reply textarea {
        flex: 1; min-width: 0; background: rgba(129,140,248,0.06); border: 1px solid rgba(129,140,248,0.22);
        border-radius: 10px; color: inherit; padding: 9px 10px; font-family: inherit;
        font-size: 12.5px; outline: none; resize: none; min-height: 40px; max-height: 96px;
        transition: border-color .2s, box-shadow .2s;
    }
    body.light-mode .sbw-reply textarea { background: rgba(0,0,0,0.03); border-color: rgba(0,0,0,0.1); }
    .sbw-reply textarea:focus { border-color: #818cf8; box-shadow: 0 0 0 3px rgba(129,140,248,0.18); }
    .sbw-reply .sbw-btn { padding: 9px 10px; flex-shrink: 0; }
    .sbw-closed-note { text-align: center; font-size: 12px; color: #8a9ab8; padding: 4px 0; }

    .sbw-loader { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 34px 16px; color: #8a9ab8; font-size: 12.5px; }
    .sbw-spinner { width: 24px; height: 24px; border-radius: 50%; border: 3px solid rgba(129,140,248,0.2); border-top-color: #818cf8; animation: sbwSpin .9s linear infinite; }

    @media (max-width: 640px) {
        #sbw-panel { left: 10px; right: 10px; width: auto; bottom: 74px; height: 72vh; max-height: calc(100vh - 96px); }
        #sbw-fab { bottom: 14px; left: 14px; width: 48px; height: 48px; }
        #sbw-fab svg { width: 22px; height: 22px; }
    }`;

    const styleEl = document.createElement('style');
    styleEl.id = 'sbw-styles';
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    function buildDOM() {
        if (document.getElementById('sbw-fab')) return;
        const fab = document.createElement('button');
        fab.id = 'sbw-fab'; fab.type = 'button'; fab.title = 'پشتیبانی StudyBox';
        fab.innerHTML = ic('chat', 24) + `<span class="sbw-fab-badge" id="sbw-fab-badge" style="display:none;">۰</span>`;
        document.body.appendChild(fab);

        const panel = document.createElement('div');
        panel.id = 'sbw-panel'; panel.dir = 'rtl';
        panel.innerHTML = `
            <div class="sbw-header">
                <div class="sbw-title-wrap">
                    <div class="sbw-header-icon">${ic('lifeBuoy', 16)}</div>
                    <div class="sbw-title-text">
                        <span class="sbw-title">پشتیبانی StudyBox</span>
                        <span class="sbw-subtitle"><span class="sbw-dot"></span> پاسخگو در سریع‌ترین زمان</span>
                    </div>
                </div>
                <div class="sbw-header-actions">
                    <button class="sbw-icon-btn" id="sbw-refresh" type="button" title="بروزرسانی">${ic('refresh', 14)}</button>
                    <button class="sbw-icon-btn" id="sbw-close" type="button" title="بستن">${ic('close', 14)}</button>
                </div>
            </div>
            <div class="sbw-body" id="sbw-body"></div>
            <div class="sbw-footer" id="sbw-footer"></div>`;
        document.body.appendChild(panel);

        fab.addEventListener('click', togglePanel);
        document.getElementById('sbw-close').addEventListener('click', closePanel);
        document.getElementById('sbw-refresh').addEventListener('click', async () => {
            if (!me) return;
            const btn = document.getElementById('sbw-refresh');
            btn.classList.add('spin');
            await reloadTickets();
            btn.classList.remove('spin');
            if (window.showToast) showToast('بروزرسانی شد', 'success', { duration: 1500 });
        });
    }

    function togglePanel() {
        const panel = document.getElementById('sbw-panel');
        if (!panel) return;
        if (panel.classList.contains('open')) closePanel(); else openPanel();
    }

    async function openPanel() {
        const panel = document.getElementById('sbw-panel');
        const fab = document.getElementById('sbw-fab');
        if (!panel) return;

        me = getUser();
        panel.classList.add('open');
        if (fab) { fab.classList.add('open'); fab.innerHTML = ic('close', 24); }

        if (!me) { renderLoginPrompt(); return; }
        uid = me.id || me.$id || me.user_id;
        isStaff = ['admin', 'owner', 'support_head', 'counselor', 'teacher', 'supporter'].includes(me.role);

        if (view === 'chat' && currentTicketId) renderChat();
        else if (view === 'new') renderNewForm();
        else { loading = true; renderList(); await reloadTickets(); }
        startPolling();
    }

    function closePanel() {
        const panel = document.getElementById('sbw-panel');
        const fab = document.getElementById('sbw-fab');
        if (panel) panel.classList.remove('open');
        if (fab) { fab.classList.remove('open'); fab.innerHTML = ic('chat', 24) + `<span class="sbw-fab-badge" id="sbw-fab-badge" style="display:none;">۰</span>`; updateBadge(); }
        stopPolling();
    }

    function renderLoginPrompt() {
        document.getElementById('sbw-body').innerHTML = `
            <div class="sbw-empty">
                <div class="sbw-empty-icon">${ic('lock', 40)}</div>
                <div>برای ثبت و پیگیری تیکت ابتدا وارد حساب خود شوید.</div>
            </div>`;
        document.getElementById('sbw-footer').innerHTML =
            `<button type="button" class="sbw-btn sbw-btn-primary sbw-btn-block" onclick="window.__sbwGoLogin()">${ic('login', 14)} <span>ورود / ثبت‌نام</span></button>`;
    }

    window.__sbwGoLogin = function () {
        if (typeof window.openAuthModal === 'function') {
            closePanel();
            window.openAuthModal();
        } else {
            window.location.href = 'landing.html';
        }
    };

    window.__sbwRefreshAuth = function () {
        me = getUser();
        if (me) {
            uid = me.id || me.$id || me.user_id;
            isStaff = ['admin', 'owner', 'support_head', 'counselor', 'teacher', 'supporter'].includes(me.role);
            const panel = document.getElementById('sbw-panel');
            if (panel && panel.classList.contains('open')) openPanel();
            reloadTickets().catch(() => {});
        } else {
            const panel = document.getElementById('sbw-panel');
            if (panel && panel.classList.contains('open')) renderLoginPrompt();
        }
    };

    async function ensureAw() {
        if (aw && aw.tablesDB) return aw;
        aw = await waitForAppwrite();
        return aw;
    }

    function getWidAllCategories(user) {
        if (['owner', 'support_head', 'admin'].includes(user.role)) return ['technical', 'account', 'study', 'feedback', 'other'];
        if (user.role === 'supporter') {
            if (user.supportType === 'technical') return ['technical', 'account', 'other'];
            if (user.supportType === 'study') return ['study'];
            return [];
        }
        if (['counselor', 'teacher'].includes(user.role)) return ['study'];
        return [];
    }

    async function reloadTickets(silent) {
        if (!me) { renderLoginPrompt(); return; }
        const awLocal = await ensureAw();
        if (!awLocal || !awLocal.tablesDB) {
            document.getElementById('sbw-body').innerHTML = `<div class="sbw-empty">Appwrite لود نشد. صفحه را رفرش کن.</div>`;
            return;
        }
        const prevSig = tickets.map(t => `${t.rowId}:${(t.messages || []).length}:${t.status || ''}:${t.updatedAt || ''}`).join('|');
        if (!silent) { loading = true; if (view === 'list') renderList(); }
        try {
            const queries = [awLocal.Query.equal('type', 'ticket'), awLocal.Query.limit(200)];
            if (!isStaff && uid) queries.push(awLocal.Query.equal('user_id', uid));
            const res = await awLocal.tablesDB.listRows({ databaseId: awLocal.DB_ID, tableId: awLocal.COL_ID, queries });
            const myCats = (typeof getWidAllCategories === 'function' && isStaff) ? getWidAllCategories(me) : null;
            tickets = (res.rows || []).map(r => {
                let p = {};
                try { p = JSON.parse(r.payload || '{}'); } catch (e) {}
                return Object.assign({ rowId: r.$id || r.id, rowUserId: r.user_id }, p);
            }).filter(t =>
                t && t.subject &&
                (!myCats || myCats.includes(t.category)) &&
                !(Array.isArray(t.deletedBy) && t.deletedBy.includes(uid))
            );
            tickets.sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0));
            updateBadge();
        } catch (e) {
            console.error('sbw reloadTickets:', e);
            tickets = [];
        }
        if (!silent) loading = false;
        if (view === 'list') {
            const newSig = tickets.map(t => `${t.rowId}:${(t.messages || []).length}:${t.status || ''}:${t.updatedAt || ''}`).join('|');
            if (!silent || newSig !== prevSig) renderList();
        }
        if (typeof autoCleanupOldTickets === 'function') autoCleanupOldTickets();
    }

    function updateBadge() {
        const badge = document.getElementById('sbw-fab-badge');
        if (!badge) return;
        let count = 0;
        if (me) {
            if (isStaff) count = tickets.filter(t => (t.status || 'open') === 'open').length;
            else count = tickets.filter(t => (t.status || 'open') === 'answered').length;
        }
        if (count > 0) { badge.style.display = 'flex'; badge.textContent = toFa(count); }
        else badge.style.display = 'none';
    }

    function renderList() {
        if (view !== 'list') return;
        const body = document.getElementById('sbw-body');
        const footer = document.getElementById('sbw-footer');
        if (!body || !footer) return;

        if (loading) {
            body.innerHTML = `<div class="sbw-loader"><div class="sbw-spinner"></div><div>در حال بارگذاری...</div></div>`;
            footer.innerHTML = '';
            return;
        }

        if (tickets.length === 0) {
            body.innerHTML = `
                <div class="sbw-empty">
                    <div class="sbw-empty-icon">${ic('lifeBuoy', 40)}</div>
                    <div>${isStaff ? 'هنوز هیچ تیکتی ثبت نشده است.' : 'هنوز تیکتی نداری.<br>اگر سؤال یا مشکلی داری، تیکت جدید بزن.'}</div>
                </div>`;
        } else {
            body.innerHTML = tickets.map(t => {
                const status = t.status || 'open';
                const count = (t.messages || []).length;
                const staffLine = isStaff ? `<span>${ic('user', 12)}${escapeHtml(fullName(t))}</span>` : '';
                return `
                    <div class="sbw-ticket" onclick="window.__sbwOpenTicket('${t.rowId}')">
                        <div class="sbw-ticket-top">
                            <span class="sbw-ticket-subject">${escapeHtml(t.subject)}</span>
                            <div style="display: flex; gap: 4px; align-items: center; flex-shrink: 0;">
                                <span class="sbw-badge sbw-st-${status}">${STATUS_FA[status] || status}</span>
                                <button class="sbw-del-btn" onclick="event.stopPropagation(); window.__sbwDeleteTicket('${t.rowId}')" title="حذف تیکت">${ic('trash', 14)}</button>
                            </div>
                        </div>
                        <div class="sbw-ticket-meta">
                            ${staffLine}
                            <span>${ic('tag', 12)}${CATEGORY_FA[t.category] || t.category || '-'}</span>
                            <span>${ic('message', 12)}${toFa(count)} پیام</span>
                            <span>${ic('clock', 12)}${faDateTime(t.updatedAt || t.createdAt)}</span>
                        </div>
                    </div>`;
            }).join('');
        }

        if (!isStaff) {
            footer.innerHTML = `<button type="button" class="sbw-btn sbw-btn-primary sbw-btn-block" onclick="window.__sbwNewTicket()">${ic('plus', 14)} <span>تیکت جدید</span></button>`;
        } else {
            footer.innerHTML = `<div style="font-size:11.5px;color:#8a9ab8;text-align:center;">برای مشاهده و پاسخ، روی تیکت کلیک کن</div>`;
        }
    }

    window.__sbwOpenTicket = function (rowId) { currentTicketId = rowId; view = 'chat'; renderChat(); };
    window.__sbwNewTicket = function () { view = 'new'; renderNewForm(); };
    window.__sbwBackList = function () { view = 'list'; currentTicketId = null; renderList(); reloadTickets(); };
    function hasActivePlan() {
        if (!me) return false;
        if (me.role !== 'student') return true;
        if (!me.plan || !me.planExpires) return false;
        if (!['demo', 'premium'].includes(me.plan)) return false;
        return new Date(me.planExpires).getTime() > Date.now();
    }
    function renderNewForm() {
        document.getElementById('sbw-body').innerHTML = `
            <div class="sbw-field">
                <label>موضوع <span style="color:#f87171;">*</span></label>
                <input type="text" id="sbw-nt-subject" maxlength="120" placeholder="مثلاً مشکل در ورود به حساب">
            </div>
            <div class="sbw-row">
                <div class="sbw-field">
                    <label>دسته‌بندی</label>
                    <select id="sbw-nt-category">
                        <option value="technical">مشکل فنی</option>
                        <option value="account">حساب و اشتراک</option>
                        ${hasActivePlan() ? '<option value="study">سؤال درسی</option>' : ''}
                        <option value="feedback">پیشنهاد و انتقاد</option>
                        <option value="other">سایر</option>
                    </select>
                </div>
                <div class="sbw-field">
                    <label>اولویت</label>
                    <select id="sbw-nt-priority">
                        <option value="low">کم</option>
                        <option value="medium" selected>متوسط</option>
                        <option value="high">زیاد</option>
                    </select>
                </div>
            </div>
            <div class="sbw-field" style="margin-bottom:0;">
                <label>پیام <span style="color:#f87171;">*</span></label>
                <textarea id="sbw-nt-message" placeholder="مشکل یا سؤالت را با جزئیات بنویس..."></textarea>
            </div>`;
        document.getElementById('sbw-footer').innerHTML = `
            <div class="sbw-actions">
                <button type="button" class="sbw-btn sbw-btn-ghost" onclick="window.__sbwBackList()">انصراف</button>
                <button type="button" class="sbw-btn sbw-btn-primary" onclick="window.__sbwCreateTicket()">${ic('send', 14)} <span>ارسال تیکت</span></button>
            </div>`;
        setTimeout(() => document.getElementById('sbw-nt-subject')?.focus(), 80);
    }

    window.__sbwCreateTicket = async function () {
        const subject = (document.getElementById('sbw-nt-subject')?.value || '').trim();
        const category = document.getElementById('sbw-nt-category')?.value || 'other';
        const priority = document.getElementById('sbw-nt-priority')?.value || 'medium';
        const message = (document.getElementById('sbw-nt-message')?.value || '').trim();
        if (!subject || !message) { if (window.showToast) showToast('موضوع و پیام الزامی است', 'error'); return; }
        const awLocal = await ensureAw();
        if (!awLocal || !awLocal.tablesDB) { if (window.showToast) showToast('Appwrite لود نشد', 'error'); return; }
        try {
            const now = new Date().toISOString();
            const rowId = 't_' + awLocal.ID.unique();
            const payload = {
                ticketId: rowId, userId: uid,
                username: me.username || '', firstname: me.firstname || '', lastname: me.lastname || '',
                role: me.role || 'student',
                subject, category, priority, status: 'open',
                createdAt: now, updatedAt: now,
                messages: [{ id: awLocal.ID.unique(), senderId: uid, senderName: fullName(me), senderRole: me.role || 'student', text: message, at: now }]
            };
            await awLocal.tablesDB.createRow({
                databaseId: awLocal.DB_ID, tableId: awLocal.COL_ID, rowId,
                data: { user_id: uid, type: 'ticket', payload: JSON.stringify(payload) }
            });
            if (window.showToast) showToast('تیکت با موفقیت ارسال شد ✅', 'success', { duration: 2500 });
            view = 'chat'; currentTicketId = rowId;
            await reloadTickets();
            renderChat();
        } catch (e) {
            console.error('sbw createTicket:', e);
            if (window.showToast) showToast('خطا در ساخت تیکت', 'error');
        }
    };

    function renderChat() {
        const body = document.getElementById('sbw-body');
        const footer = document.getElementById('sbw-footer');
        const t = tickets.find(x => x.rowId === currentTicketId);
        if (!t) { view = 'list'; renderList(); return; }
        const status = t.status || 'open';
        const msgs = t.messages || [];
        const staffView = isStaff ? `<span>${ic('user', 12)}${escapeHtml(fullName(t))}${t.username ? ' (@' + escapeHtml(t.username) + ')' : ''}</span>` : '';
        const statusBtns = isStaff ? `
            <div class="sbw-status-btns">
                ${['open', 'answered', 'closed'].map(s =>
                    `<button type="button" class="sbw-status-btn ${status === s ? 'active' : ''}" onclick="window.__sbwSetStatus('${s}')">${STATUS_FA[s]}</button>`
                ).join('')}
            </div>` : '';

        body.innerHTML = `
            <div class="sbw-chat-head">
                <div class="sbw-chat-top">
                    <button type="button" class="sbw-back-btn" onclick="window.__sbwBackList()" title="بازگشت">${ic('arrowRight', 13)}</button>
                    <span class="sbw-chat-subject" style="flex: 1;">${escapeHtml(t.subject)}</span>
                    <button type="button" class="sbw-del-btn" onclick="window.__sbwDeleteTicket('${t.rowId}')" title="حذف تیکت">${ic('trash', 14)}</button>
                </div>
                <div class="sbw-chat-meta">
                    ${staffView}
                    <span>${ic('tag', 12)}${CATEGORY_FA[t.category] || t.category || '-'}</span>
                    <span class="sbw-badge sbw-st-${status}">${STATUS_FA[status] || status}</span>
                    <span>اولویت: ${PRIORITY_FA[t.priority] || '-'}</span>
                </div>
                ${statusBtns}
            </div>
            <div class="sbw-msgs" id="sbw-msgs">
                ${msgs.length === 0
                    ? `<div style="text-align:center;color:#8a9ab8;font-size:12px;padding:12px;">پیامی وجود ندارد</div>`
                    : msgs.map(m => {
                        const mine = m.senderId === uid;
                        return `
                        <div class="sbw-msg ${mine ? 'mine' : ''}">
                            <div class="sbw-msg-head">
                                <span class="sbw-msg-name">${escapeHtml(mine ? 'شما' : (m.senderName || 'پشتیبانی'))}</span>
                                ${m.senderRole ? `<span class="sbw-msg-role">${ROLE_FA[m.senderRole] || m.senderRole}</span>` : ''}
                                <span class="sbw-msg-time">${faDateTime(m.at)}</span>
                            </div>
                            <div class="sbw-msg-text">${escapeHtml(m.text || '')}</div>
                        </div>`;
                    }).join('')}
            </div>`;

        if (status === 'closed' && !isStaff) {
            footer.innerHTML = `<div class="sbw-closed-note">این تیکت بسته شده است</div>`;
        } else {
            footer.innerHTML = `
                <div class="sbw-reply">
                    <textarea id="sbw-reply-text" placeholder="پیام خود را بنویس..."></textarea>
                    <button type="button" class="sbw-btn sbw-btn-primary" onclick="window.__sbwSendReply()">${ic('send', 14)}</button>
                </div>`;
        }
        currentMessagesCount = (t.messages || []).length;
        setTimeout(() => { const m = document.getElementById('sbw-msgs'); if (m) m.scrollIntoView({ block: 'end', behavior: 'smooth' }); }, 60);
    }

    window.__sbwSetStatus = async function (newStatus) {
        const t = tickets.find(x => x.rowId === currentTicketId);
        if (!t) return;
        if (!isStaff && newStatus !== 'closed') return;
        t.status = newStatus;
        t.updatedAt = new Date().toISOString();
        if (newStatus === 'closed') t.closedAt = t.updatedAt;
        else delete t.closedAt;
        const ok = await saveTicket(t);
        if (ok) {
            if (window.showToast) showToast('وضعیت تیکت به‌روزرسانی شد', 'success', { duration: 2000 });
            renderChat();
        }
    };

    async function saveTicket(t) {
        try {
            const payload = {};
            for (const k in t) { if (k === 'rowId' || k === 'rowUserId') continue; payload[k] = t[k]; }
            await aw.tablesDB.updateRow({
                databaseId: aw.DB_ID, tableId: aw.COL_ID, rowId: t.rowId,
                data: { user_id: t.userId || t.rowUserId || uid, type: 'ticket', payload: JSON.stringify(payload) }
            });
            return true;
        } catch (e) {
            console.error('sbw saveTicket:', e);
            if (window.showToast) showToast('خطا در ذخیره‌ی تیکت', 'error');
            return false;
        }
    }

    window.__sbwSendReply = async function () {
        const t = tickets.find(x => x.rowId === currentTicketId);
        if (!t) return;
        const ta = document.getElementById('sbw-reply-text');
        const text = (ta?.value || '').trim();
        if (!text) { if (window.showToast) showToast('پیام را وارد کن', 'error'); return; }
        const now = new Date().toISOString();
        if (!Array.isArray(t.messages)) t.messages = [];
        t.messages.push({ id: aw.ID.unique(), senderId: uid, senderName: fullName(me), senderRole: me.role || 'student', text, at: now });
        t.status = isStaff ? 'answered' : 'open';
        t.updatedAt = now;
        t.deletedBy = [];
        if (!(await saveTicket(t))) return;
        ta.value = '';
        renderChat();
        reloadTickets();
        if (window.showToast) showToast('پیام ارسال شد', 'success', { duration: 2000 });
    };
        const AUTO_DELETE_DAYS = 2;
    async function autoCleanupOldTickets() {
        const TWO_DAYS = AUTO_DELETE_DAYS * 24 * 60 * 60 * 1000;
        const now = Date.now();
        const toDelete = tickets.filter(t => {
            if ((t.status || 'open') !== 'closed') return false;
            const closedTs = t.closedAt || t.updatedAt || t.createdAt;
            return (now - new Date(closedTs).getTime()) > TWO_DAYS;
        });
        if (toDelete.length === 0) return;
        let deleted = 0;
        for (const t of toDelete) {
            try {
                await aw.tablesDB.deleteRow({
                    databaseId: aw.DB_ID, tableId: aw.COL_ID, rowId: t.rowId
                });
                tickets = tickets.filter(x => x.rowId !== t.rowId);
                deleted++;
            } catch (e) { console.error('auto-cleanup:', e); }
        }
        if (deleted > 0 && view === 'list') renderList();
    }

    window.__sbwDeleteTicket = async function (rowId) {
        const t = tickets.find(x => x.rowId === rowId);
        if (!t) return;
        window.showConfirm('حذف تیکت از لیست شما', 'این تیکت فقط از لیست شما حذف می‌شود؛ برای پشتیبانی باقی می‌ماند. ادامه؟', async () => {
            try {
                if (!Array.isArray(t.deletedBy)) t.deletedBy = [];
                if (!t.deletedBy.includes(uid)) t.deletedBy.push(uid);
                const ok = await saveTicket(t);
                if (!ok) return;
                tickets = tickets.filter(x => x.rowId !== rowId);
                if (currentTicketId === rowId) {
                    currentTicketId = null;
                    view = 'list';
                }
                renderList();
                if (window.showToast) showToast('از لیست شما حذف شد', 'success', { duration: 2000 });
            } catch (e) {
                console.error('sbwDeleteTicket:', e);
                if (window.showToast) showToast('خطا در حذف تیکت', 'error');
            }
        });
    };
    function startPolling() {
        stopPolling();
        pollTimer = setInterval(async () => {
            if (document.hidden || !me) return;
            if (view === 'chat' && currentTicketId) {
                await refreshCurrentTicket();
            } else if (view === 'list') {
                await reloadTickets(true);
            }
        }, 8000);
    }
    function stopPolling() {
        if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    }
    function startBadgePolling() {
        if (badgePollTimer) return;
        badgePollTimer = setInterval(async () => {
            if (document.hidden || !me) return;
            const panel = document.getElementById('sbw-panel');
            if (panel && panel.classList.contains('open')) return;
            await refreshBadgeOnly();
        }, 30000);
    }
    async function refreshCurrentTicket() {
        const awLocal = await ensureAw();
        if (!awLocal || !awLocal.tablesDB) return;
        try {
            const row = await awLocal.tablesDB.getRow({
                databaseId: awLocal.DB_ID, tableId: awLocal.COL_ID, rowId: currentTicketId
            });
            const fresh = JSON.parse(row.payload || '{}');
            fresh.rowId = row.$id || row.id;
            fresh.rowUserId = row.user_id;
            const idx = tickets.findIndex(x => x.rowId === currentTicketId);
            if (idx !== -1) tickets[idx] = Object.assign({}, tickets[idx], fresh);
            else tickets.push(fresh);
            const t = tickets[idx !== -1 ? idx : tickets.length - 1];
            const newCount = (t.messages || []).length;
            if (newCount !== currentMessagesCount) {
                currentMessagesCount = newCount;
                const ta = document.getElementById('sbw-reply-text');
                const taVal = ta ? ta.value : '';
                const focused = document.activeElement === ta;
                renderChat();
                const ta2 = document.getElementById('sbw-reply-text');
                if (ta2 && taVal) { ta2.value = taVal; if (focused) ta2.focus(); }
            }
        } catch (e) { /* ignore */ }
    }
    async function refreshBadgeOnly() {
        const awLocal = await ensureAw();
        if (!awLocal || !awLocal.tablesDB) return;
        try {
            const queries = [awLocal.Query.equal('type', 'ticket'), awLocal.Query.limit(200)];
            if (!isStaff && uid) queries.push(awLocal.Query.equal('user_id', uid));
            const res = await awLocal.tablesDB.listRows({ databaseId: awLocal.DB_ID, tableId: awLocal.COL_ID, queries });
            const myCats = (typeof getWidAllCategories === 'function' && isStaff) ? getWidAllCategories(me) : null;
            const list = (res.rows || []).map(r => {
                let p = {};
                try { p = JSON.parse(r.payload || '{}'); } catch (e) {}
                return Object.assign({ rowId: r.$id || r.id, rowUserId: r.user_id }, p);
            }).filter(t =>
                t && t.subject &&
                (!myCats || myCats.includes(t.category)) &&
                !(Array.isArray(t.deletedBy) && t.deletedBy.includes(uid))
            );
            let count = 0;
            if (isStaff) count = list.filter(t => (t.status || 'open') === 'open').length;
            else count = list.filter(t => (t.status || 'open') === 'answered').length;
            const badge = document.getElementById('sbw-fab-badge');
            if (badge) {
                if (count > 0) { badge.style.display = 'flex'; badge.textContent = toFa(count); }
                else badge.style.display = 'none';
            }
        } catch (e) { /* ignore */ }
    }
        function startPolling() {
        stopPolling();
        pollTimer = setInterval(async () => {
            if (document.hidden || !me) return;
            if (view === 'chat' && currentTicketId) await refreshCurrentTicket();
            else if (view === 'list') await reloadTickets(true);
        }, 8000);
    }
    function stopPolling() {
        if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    }
    async function refreshCurrentTicket() {
        const awLocal = await ensureAw();
        if (!awLocal || !awLocal.tablesDB) return;
        try {
            const row = await awLocal.tablesDB.getRow({
                databaseId: awLocal.DB_ID, tableId: awLocal.COL_ID, rowId: currentTicketId
            });
            const fresh = JSON.parse(row.payload || '{}');
            fresh.rowId = row.$id || row.id;
            fresh.rowUserId = row.user_id;
            const idx = tickets.findIndex(x => x.rowId === currentTicketId);
            if (idx !== -1) tickets[idx] = Object.assign({}, tickets[idx], fresh);
            else tickets.push(fresh);
            const t = tickets[idx !== -1 ? idx : tickets.length - 1];
            const newCount = (t.messages || []).length;
            if (newCount !== currentMessagesCount) {
                currentMessagesCount = newCount;
                const ta = document.getElementById('sbw-reply-text');
                const taVal = ta ? ta.value : '';
                const focused = document.activeElement === ta;
                renderChat();
                const ta2 = document.getElementById('sbw-reply-text');
                if (ta2 && taVal) { ta2.value = taVal; if (focused) ta2.focus(); }
            }
        } catch (e) { /* ignore */ }
    }
    function init() {
        buildDOM();
        me = getUser();
        if (me) {
            uid = me.id || me.$id || me.user_id;
            isStaff = ['admin', 'owner', 'support_head', 'counselor', 'teacher', 'supporter'].includes(me.role);
            reloadTickets().catch(() => {});
            startBadgePolling();
        }
    }

    document.addEventListener('visibilitychange', () => {
        if (document.hidden || !me) return;
        const panel = document.getElementById('sbw-panel');
        if (panel && panel.classList.contains('open')) {
            if (view === 'chat' && currentTicketId) refreshCurrentTicket();
            else if (view === 'list') reloadTickets(true);
        } else {
            refreshBadgeOnly();
        }
    });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();