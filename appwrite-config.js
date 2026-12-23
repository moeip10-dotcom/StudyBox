// appwrite-config.js
import { Client, Account, Databases, TablesDB, Functions, Query, ID, Permission, Role } from 'https://cdn.jsdelivr.net/npm/appwrite@latest/+esm';

const APPWRITE_ENDPOINT = 'https://fra.cloud.appwrite.io/v1';
const APPWRITE_PROJECT_ID = '6b206a31002364eab1a0';
const APPWRITE_DB_ID = '6b258df0000e5027bd38';
const APPWRITE_COL_ID = 'items';

const client = new Client()
    .setEndpoint(APPWRITE_ENDPOINT)
    .setProject(APPWRITE_PROJECT_ID);

const account = new Account(client);
const databases = new Databases(client);
const tablesDB = new TablesDB(client);
const functions = new Functions(client); // ✅ اضافه شد

window.appwrite = {
    client,
    account,
    databases,
    tablesDB,
    functions, // ✅ اضافه شد
    Query,
    ID,
    Permission,
    Role,
    DB_ID: APPWRITE_DB_ID,
    COL_ID: APPWRITE_COL_ID
};

window.usernameToEmail = (username) => `${username.toLowerCase()}@studybox.app`;
// ==========================================
// PLAN GUARD HELPERS
// ==========================================
window.isPlanActive = function(user) {
    if (!user) return false;
    if (user.role !== 'student') return true;
    if (!user.plan || !user.planExpires) return false;
    if (!['demo', 'premium'].includes(user.plan)) return false;
    return new Date(user.planExpires).getTime() > Date.now();
};

window.guardStudentPage = function() {
    const userStr = localStorage.getItem('studybox_current_user');
    if (!userStr) {
        window.location.href = 'landing.html';
        return false;
    }
    let user;
    try { user = JSON.parse(userStr); } catch { window.location.href = 'landing.html'; return false; }

    if (user.role !== 'student') return true;
    if (window.isPlanActive(user)) return true;

    if (typeof showToast === 'function') {
        showToast('⛔ اشتراک شما تمام شده. برای ادامه یکی از پلن‌ها رو انتخاب کن.', 'warning', { duration: 4000 });
    }
    setTimeout(() => { window.location.href = 'pricing.html'; }, 1400);
    return false;
};
// ==========================================
// READ-ONLY MODE DETECTION
// ==========================================
window.isReadOnlyMode = function() {
    const uStr = localStorage.getItem('studybox_current_user');
    if (!uStr) return false;
    let u;
    try { u = JSON.parse(uStr); } catch { return false; }
    // فقط دانش‌آموز محدود می‌شه — مشاور، ادمین، مالک، معلم همیشه دسترسی کامل دارن
    if (u.role !== 'student') return false;
    if (!u.plan || !u.planExpires) return true;
    if (!['demo', 'premium'].includes(u.plan)) return true;
    return new Date(u.planExpires).getTime() <= Date.now();
};
// ==========================================
// REFRESH PROFILE FROM DB
// ==========================================
window.refreshProfileFromDB = async function(opts = {}) {
    const { redirectIfMissing = true } = opts;

    const uStr = localStorage.getItem('studybox_current_user');
    if (!uStr) return null;

    let localUser;
    try { localUser = JSON.parse(uStr); } catch { return null; }

    const uid = localUser.id || localUser.$id || localUser.user_id;
    if (!uid) return localUser;

    const aw = window.appwrite;
    if (!aw || !aw.tablesDB) return localUser;

    // ⚡ آفلاین → فقط از localStorage
    if (!navigator.onLine) {
        console.log('[refreshProfile] offline — using localStorage');
        return localUser;
    }

    try {
        const row = await aw.tablesDB.getRow({
            databaseId: aw.DB_ID,
            tableId: aw.COL_ID,
            rowId: `${uid}_profile`.slice(0, 36)
        });

        if (!row || !row.payload) throw new Error('NOT_FOUND');

        const profile = JSON.parse(row.payload);
        localStorage.setItem('studybox_current_user', JSON.stringify(profile));
        return profile;
    } catch (e) {
        const msg = String(e?.message || '');
        const code = e?.code || e?.status || 0;
        const isNotFound = msg === 'NOT_FOUND' || code === 404 || /not found/i.test(msg);

        // اگه واقعاً کاربر حذف شده، بندازش بیرون
        if (isNotFound && redirectIfMissing) {
            if (window.showToast) {
                window.showToast('حساب شما پیدا نشد. لطفاً دوباره وارد شوید.', 'error', { duration: 3500 });
            }
            localStorage.removeItem('studybox_current_user');
            setTimeout(() => { window.location.href = 'landing.html'; }, 1200);
            return null;
        }

        // خطای شبکه/موقت → local
        console.warn('[refreshProfile] network error, using local:', e);
        return localUser;
    }
};
// ==========================================
// OFFLINE / SYNC HELPERS
// ==========================================
window.isOnline = function() {
    return navigator.onLine !== false;
};

window.isSyncPending = function() {
    return localStorage.getItem('studybox_sync_pending') === '1';
};

let __offlineToastShown = false;

window.setSyncPending = function(v) {
    if (v) {
        localStorage.setItem('studybox_sync_pending', '1');
        if (!navigator.onLine && !__offlineToastShown) {
            __offlineToastShown = true;
            if (window.showToast) {
                window.showToast('آفلاین هستی — تغییرات ذخیره شد و وقتی آنلاین شدی خودکار همگام می‌شه', 'warning', { duration: 4000 });
            }
        }
    } else {
        localStorage.removeItem('studybox_sync_pending');
        __offlineToastShown = false;
    }
    window.updateSyncIndicator();
};

window.updateSyncIndicator = function() {
    // استایل‌های باکس (یه بار اضافه می‌شن)
    if (!document.getElementById('sync-indicator-styles')) {
        const st = document.createElement('style');
        st.id = 'sync-indicator-styles';
        st.textContent = `
            #sync-indicator {
                position: fixed;
                bottom: 24px;
                right: 24px;
                z-index: 9000;
                display: none;
                align-items: center;
                gap: 10px;
                padding: 12px 16px;
                border-radius: 14px;
                border: none;
                font-family: 'Vazirmatn', 'Inter', sans-serif;
                font-size: 13px;
                font-weight: 700;
                box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
                backdrop-filter: blur(10px);
                transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
                white-space: nowrap;
                cursor: default;
            }
            #sync-indicator.clickable {
                cursor: pointer;
            }
            #sync-indicator.clickable:hover {
                transform: translateY(-2px);
                box-shadow: 0 14px 34px rgba(0, 0, 0, 0.5);
                filter: brightness(1.08);
            }
            #sync-indicator.clickable:active {
                transform: translateY(0);
            }
            #sync-indicator .sync-dot {
                width: 10px;
                height: 10px;
                border-radius: 50%;
                flex-shrink: 0;
            }
            #sync-indicator .sync-action-badge {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                padding: 4px 10px;
                border-radius: 8px;
                font-size: 12px;
                font-weight: 800;
                white-space: nowrap;
            }
            #sync-indicator .sync-action-badge svg {
                width: 14px;
                height: 14px;
            }
            @media (max-width: 768px) {
                #sync-indicator {
                    bottom: 90px;
                    right: 12px;
                    font-size: 12px;
                    padding: 10px 14px;
                }
            }
        `;
        document.head.appendChild(st);
    }

    // ====== چراغ کوچیک بالای سایدبار (storage-indicator) ======
    const topDot = document.getElementById('storage-indicator');
    if (topDot) {
        topDot.style.animation = '';
        topDot.style.cursor = 'pointer';

        // انیمیشن پالس برای حالت pending
        if (!document.getElementById('sync-dot-pulse-style')) {
            const st = document.createElement('style');
            st.id = 'sync-dot-pulse-style';
            st.textContent = `
                @keyframes syncDotPulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.35); opacity: 0.6; }
                }
            `;
            document.head.appendChild(st);
        }

        if (!navigator.onLine) {
            topDot.className = 'storage-indicator indicator-disconnected';
            topDot.style.background = '#ffffff';
            topDot.style.boxShadow = '0 0 12px rgba(255, 255, 255, 0.8)';
            topDot.title = '⚪ آفلاین — تغییرات محلی ذخیره می‌شود';
            topDot.onclick = () => {
                if (window.showToast) window.showToast('آفلاین هستی. وقتی آنلاین شدی خودکار همگام می‌شه.', 'warning', { duration: 3000 });
            };
        } else if (window.isSyncPending && window.isSyncPending()) {
            topDot.className = 'storage-indicator indicator-disconnected';
            topDot.style.background = '#fbbf24';
            topDot.style.boxShadow = '0 0 12px rgba(251, 191, 36, 0.85)';
            topDot.title = '🟡 در انتظار همگام‌سازی — برای همگام‌سازی فوری کلیک کن';
            topDot.style.animation = 'syncDotPulse 1.5s ease-in-out infinite';
            topDot.onclick = async () => {
                if (window.showToast) window.showToast('در حال همگام‌سازی...', 'info', { duration: 2000 });
                if (typeof window.syncAllToAw === 'function') await window.syncAllToAw();
            };
        } else {
            topDot.className = 'storage-indicator indicator-file';
            topDot.style.background = '#4ade80';
            topDot.style.boxShadow = '0 0 12px rgba(74, 222, 128, 0.8)';
            topDot.title = '🟢 آنلاین و همگام';
            topDot.onclick = () => {
                if (window.showToast) window.showToast('همه‌چیز همگام شده است ✅', 'success', { duration: 2000 });
            };
        }
    }

    // ====== باکس پایین راست ======
    let el = document.getElementById('sync-indicator');
    if (!el) {
        el = document.createElement('button');
        el.id = 'sync-indicator';
        el.type = 'button';
        document.body.appendChild(el);
    }
    el.className = '';
    el.onclick = null;
    el.onmouseenter = null;
    el.onmouseleave = null;

    if (!navigator.onLine) {
        el.style.display = 'flex';
        el.style.background = 'linear-gradient(135deg, rgba(248, 113, 113, 0.95), rgba(220, 38, 38, 0.95))';
        el.style.color = '#fff';
        el.style.cursor = 'not-allowed';
        el.title = 'اتصال اینترنت قطع است. تغییرات محلی ذخیره شده و وقتی آنلاین شدی خودکار همگام می‌شوند.';
        el.innerHTML = `
            <span class="sync-dot" style="background:#fff; box-shadow: 0 0 8px #fff;"></span>
            <span>آفلاین — تغییرات محلی ذخیره شد</span>
        `;

    } else if (window.isSyncPending && window.isSyncPending()) {
        el.style.display = 'flex';
        el.style.background = 'linear-gradient(135deg, rgba(251, 191, 36, 0.95), rgba(245, 158, 11, 0.95))';
        el.style.color = '#0b1120';
        el.style.cursor = 'pointer';
        el.className = 'clickable';
        el.title = 'برای همگام‌سازی فوری اینجا کلیک کن';
        el.innerHTML = `
            <span class="sync-dot" style="background:#0b1120;"></span>
            <span>در انتظار همگام‌سازی</span>
            <span class="sync-action-badge" style="background: rgba(0,0,0,0.18); color:#0b1120;">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                کلیک کن
            </span>
        `;
        el.onclick = async () => {
            if (window.showToast) window.showToast('در حال همگام‌سازی...', 'info', { duration: 2000 });
            el.style.pointerEvents = 'none';
            el.style.opacity = '0.7';
            try {
                if (typeof window.syncAllToAw === 'function') {
                    await window.syncAllToAw();
                }
            } finally {
                el.style.pointerEvents = '';
                el.style.opacity = '1';
            }
        };

    } else {
        el.style.display = 'none';
    }
};