// toast.js
(function () {
    if (window.__sbToastLoaded) return;
    window.__sbToastLoaded = true;

    const css = `
.sb-toast-container{position:fixed;top:90px;right:20px;z-index:99999;display:flex;flex-direction:column;gap:12px;pointer-events:none;max-width:380px;}
body.rtl .sb-toast-container{right:auto;left:20px;}
@media(max-width:600px){.sb-toast-container{top:auto;bottom:90px;right:12px;left:12px;max-width:none;}body.rtl .sb-toast-container{left:12px;right:12px;}}
.sb-toast{pointer-events:auto;display:flex;align-items:flex-start;gap:12px;background:rgba(16,26,46,0.95);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.08);border-left:4px solid #38bdf8;border-radius:14px;padding:14px 16px;color:#e8edf7;font-family:'Inter','Vazirmatn',sans-serif;font-size:14px;font-weight:500;box-shadow:0 20px 40px -10px rgba(0,0,0,0.6),0 0 0 1px rgba(56,189,248,0.05);transform:translateX(120%);opacity:0;transition:transform 0.45s cubic-bezier(0.34,1.56,0.64,1),opacity 0.3s ease;position:relative;overflow:hidden;min-width:260px;max-width:100%;}
body.rtl .sb-toast{border-left:1px solid rgba(255,255,255,0.08);border-right:4px solid #38bdf8;}
.sb-toast.show{transform:translateX(0);opacity:1;}
.sb-toast.hide{transform:translateX(120%);opacity:0;}
body.rtl .sb-toast.hide{transform:translateX(-120%);}
.sb-toast .sb-toast-icon{flex-shrink:0;width:22px;height:22px;display:flex;align-items:center;justify-content:center;}
.sb-toast .sb-toast-icon svg{width:20px;height:20px;}
.sb-toast .sb-toast-body{flex:1;min-width:0;line-height:1.5;word-break:break-word;}
.sb-toast .sb-toast-title{font-weight:700;margin-bottom:2px;font-size:14px;}
.sb-toast .sb-toast-message{font-size:13px;opacity:0.92;}
.sb-toast .sb-toast-close{background:transparent;border:none;color:inherit;opacity:0.5;cursor:pointer;padding:2px;border-radius:6px;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:0.2s;}
.sb-toast .sb-toast-close:hover{opacity:1;background:rgba(255,255,255,0.1);}
.sb-toast.success{border-left-color:#4ade80;}
body.rtl .sb-toast.success{border-right-color:#4ade80;}
.sb-toast.success .sb-toast-icon{color:#4ade80;}
.sb-toast.error{border-left-color:#f87171;}
body.rtl .sb-toast.error{border-right-color:#f87171;}
.sb-toast.error .sb-toast-icon{color:#f87171;}
.sb-toast.warning{border-left-color:#fbbf24;}
body.rtl .sb-toast.warning{border-right-color:#fbbf24;}
.sb-toast.warning .sb-toast-icon{color:#fbbf24;}
.sb-toast.info{border-left-color:#38bdf8;}
body.rtl .sb-toast.info{border-right-color:#38bdf8;}
.sb-toast.info .sb-toast-icon{color:#38bdf8;}
.sb-toast .sb-toast-progress{position:absolute;bottom:0;left:0;height:3px;width:100%;opacity:0.7;transform-origin:left;animation:sbToastProgress linear forwards;}
body.rtl .sb-toast .sb-toast-progress{transform-origin:right;}
@keyframes sbToastProgress{from{transform:scaleX(1);}to{transform:scaleX(0);}}
.sb-toast.success .sb-toast-progress{background:#4ade80;}
.sb-toast.error .sb-toast-progress{background:#f87171;}
.sb-toast.warning .sb-toast-progress{background:#fbbf24;}
.sb-toast.info .sb-toast-progress{background:#38bdf8;}
body.light-mode .sb-toast{background:rgba(255,255,255,0.97);color:#0f172a;border-color:rgba(0,0,0,0.08);box-shadow:0 20px 40px -10px rgba(0,0,0,0.2),0 0 0 1px rgba(0,0,0,0.03);}
body.light-mode .sb-toast .sb-toast-close:hover{background:rgba(0,0,0,0.06);}

.sb-confirm-overlay{position:fixed;inset:0;background:rgba(3,7,18,0.6);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;z-index:100000;opacity:0;pointer-events:none;transition:opacity 0.25s ease;padding:20px;}
.sb-confirm-overlay.active{opacity:1;pointer-events:auto;}
.sb-confirm-box{background:linear-gradient(145deg,rgba(30,41,59,0.97),rgba(15,23,42,0.99));border:1px solid rgba(255,255,255,0.1);border-radius:20px;padding:28px;max-width:420px;width:100%;box-shadow:0 30px 60px -12px rgba(0,0,0,0.8);text-align:center;transform:scale(0.92);opacity:0;transition:transform 0.35s cubic-bezier(0.34,1.56,0.64,1),opacity 0.25s ease;font-family:'Inter','Vazirmatn',sans-serif;color:#e8edf7;}
.sb-confirm-overlay.active .sb-confirm-box{transform:scale(1);opacity:1;}
body.light-mode .sb-confirm-box{background:linear-gradient(145deg,rgba(255,255,255,0.98),rgba(241,245,249,0.99));color:#0f172a;border-color:rgba(0,0,0,0.08);}
.sb-confirm-icon{width:64px;height:64px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 18px auto;}
.sb-confirm-icon.danger{background:rgba(248,113,113,0.15);color:#f87171;}
.sb-confirm-icon.warning{background:rgba(251,191,36,0.15);color:#fbbf24;}
.sb-confirm-icon svg{width:30px;height:30px;}
.sb-confirm-title{font-size:20px;font-weight:700;margin-bottom:8px;font-family:'Outfit','Vazirmatn',sans-serif;}
.sb-confirm-message{font-size:14px;line-height:1.6;opacity:0.85;margin-bottom:24px;}
.sb-confirm-buttons{display:flex;gap:12px;}
.sb-confirm-buttons button{flex:1;padding:12px 20px;border-radius:12px;border:none;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;transition:0.25s cubic-bezier(0.34,1.56,0.64,1);}
.sb-confirm-cancel{background:rgba(255,255,255,0.06);color:inherit;border:1px solid rgba(255,255,255,0.1)!important;}
.sb-confirm-cancel:hover{background:rgba(255,255,255,0.12);transform:translateY(-2px);}
body.light-mode .sb-confirm-cancel{background:rgba(0,0,0,0.05);border-color:rgba(0,0,0,0.08)!important;}
.sb-confirm-ok{background:linear-gradient(135deg,#38bdf8,#0ea5e9);color:#fff;box-shadow:0 4px 15px rgba(56,189,248,0.4);}
.sb-confirm-ok.danger{background:linear-gradient(135deg,#f87171,#dc2626);box-shadow:0 4px 15px rgba(248,113,113,0.4);}
.sb-confirm-ok:hover{transform:translateY(-2px);filter:brightness(1.08);}
`;
    const styleEl = document.createElement('style');
    styleEl.id = 'sb-toast-styles';
    styleEl.textContent = css;
    document.head.appendChild(styleEl);

    function ensureContainer() {
        let c = document.getElementById('sb-toast-container');
        if (!c) {
            c = document.createElement('div');
            c.id = 'sb-toast-container';
            c.className = 'sb-toast-container';
            (document.body || document.documentElement).appendChild(c);
        }
        return c;
    }

    const ICONS = {
        success: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        error: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        warning: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        info: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };
    const TITLES = {
        success: { en: 'Success', fa: 'موفق' },
        error: { en: 'Error', fa: 'خطا' },
        warning: { en: 'Warning', fa: 'هشدار' },
        info: { en: 'Info', fa: 'اطلاع' }
    };

    function isFa() {
    if (document.body?.classList.contains('rtl')) return true;
    if (document.documentElement.dir === 'rtl') return true;
    return localStorage.getItem('studybox_lang') !== 'en';
}
    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    }

    window.showToast = function (message, type = 'success', options = {}) {
        if (!message) return;
        const container = ensureContainer();
        while (container.children.length >= 4) container.removeChild(container.firstChild);

        const t = type in ICONS ? type : 'info';
        const title = options.title !== undefined ? options.title : TITLES[t][isFa() ? 'fa' : 'en'];
        const duration = options.duration || 4200;

        const toast = document.createElement('div');
        toast.className = `sb-toast ${t}`;
        toast.innerHTML = `
            <div class="sb-toast-icon">${ICONS[t]}</div>
            <div class="sb-toast-body">
                ${title ? `<div class="sb-toast-title">${escapeHtml(title)}</div>` : ''}
                <div class="sb-toast-message" dir="auto">${escapeHtml(String(message))}</div>
            </div>
            <button class="sb-toast-close" aria-label="Close">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
            <div class="sb-toast-progress" style="animation-duration:${duration}ms;"></div>
        `;
        container.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));

        const remove = () => {
            toast.classList.remove('show');
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 400);
        };
        toast.querySelector('.sb-toast-close').onclick = remove;
        const progressEl = toast.querySelector('.sb-toast-progress');
        progressEl.addEventListener('animationend', remove);
        toast.addEventListener('mouseenter', () => progressEl.style.animationPlayState = 'paused');
        toast.addEventListener('mouseleave', () => progressEl.style.animationPlayState = 'running');
    };

    window.showConfirmDialog = function ({ title, message, okText, cancelText, danger }) {
        return new Promise((resolve) => {
            const fa = isFa();
            const overlay = document.createElement('div');
            overlay.className = 'sb-confirm-overlay';
            const iconSvg = danger
                ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
                : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
            overlay.innerHTML = `
                <div class="sb-confirm-box">
                    <div class="sb-confirm-icon ${danger ? 'danger' : 'warning'}">${iconSvg}</div>
                    <div class="sb-confirm-title">${escapeHtml(title || (fa ? 'تأیید' : 'Confirm'))}</div>
                    <div class="sb-confirm-message" dir="auto">${escapeHtml(message || '')}</div>
                    <div class="sb-confirm-buttons">
                        <button class="sb-confirm-cancel">${escapeHtml(cancelText || (fa ? 'لغو' : 'Cancel'))}</button>
                        <button class="sb-confirm-ok ${danger ? 'danger' : ''}">${escapeHtml(okText || (fa ? 'تأیید' : 'Confirm'))}</button>
                    </div>
                </div>`;
            document.body.appendChild(overlay);
            requestAnimationFrame(() => overlay.classList.add('active'));

            const close = (val) => {
                overlay.classList.remove('active');
                setTimeout(() => { overlay.remove(); resolve(val); }, 300);
            };
            overlay.querySelector('.sb-confirm-cancel').onclick = () => close(false);
            overlay.querySelector('.sb-confirm-ok').onclick = () => close(true);
            overlay.addEventListener('click', (e) => { if (e.target === overlay) close(false); });
            const onKey = (e) => {
                if (e.key === 'Escape') { document.removeEventListener('keydown', onKey); close(false); }
                if (e.key === 'Enter') { document.removeEventListener('keydown', onKey); close(true); }
            };
            document.addEventListener('keydown', onKey);
        });
    };

    // سازگاری با app.js (همون امضای قبلی: title, message, callback)
    window.showConfirm = function (title, message, callback) {
        const isDanger = /delete|حذف|reset|ریست|unlink|قطع|remove/i.test(String(title || ''));
        window.showConfirmDialog({
            title: title,
            message: message,
            danger: isDanger
        }).then(ok => { if (ok && typeof callback === 'function') callback(); });
    };
})();