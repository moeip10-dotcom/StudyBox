// ============================================
// APPWRITE SYNC LAYER (v2 - supports ?student= view)
// ============================================
let __resolvedTargetUid = null;

async function resolveTargetUid() {
    if (__resolvedTargetUid) return __resolvedTargetUid;

    const urlParams = new URLSearchParams(window.location.search);
    const studentParam = urlParams.get('student');
    const u = JSON.parse(localStorage.getItem('studybox_current_user') || '{}');
    const aw = window.appwrite;

    if (studentParam && ['counselor', 'admin', 'owner'].includes(u.role) && aw?.tablesDB) {
        try {
            const res = await aw.tablesDB.listRows({
                databaseId: aw.DB_ID,
                tableId: aw.COL_ID,
                queries: [aw.Query.equal('type', 'profile')]
            });
            for (const r of (res.rows || [])) {
                try {
                    const p = JSON.parse(r.payload);
                    if (p.username === studentParam) {
                        __resolvedTargetUid = p.id || p.$id || r.user_id;
                        return __resolvedTargetUid;
                    }
                } catch {}
            }
        } catch (e) { console.warn('resolveTargetUid:', e); }
    }

    __resolvedTargetUid = u.id || u.$id || null;
    return __resolvedTargetUid;
}

function makeRowId(uid, type) {
    return `${uid}_${type}`.replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 36);
}

async function syncToAw(type, data) {
    const uid = await resolveTargetUid();
    const aw = window.appwrite;
    if (!uid || !aw || !aw.tablesDB) {
        if (window.setSyncPending) window.setSyncPending(true);
        return false;
    }

    // اگه آفلاین → pending
    if (!navigator.onLine) {
        console.log(`[sync] offline — will retry later: ${type}`);
        if (window.setSyncPending) window.setSyncPending(true);
        return false;
    }

    const rowId = makeRowId(uid, type);
    const payload = JSON.stringify(data);

    try {
        if (typeof aw.tablesDB.upsertRow === 'function') {
            await aw.tablesDB.upsertRow({
                databaseId: aw.DB_ID,
                tableId: aw.COL_ID,
                rowId,
                data: { user_id: uid, type, payload }
            });
        } else {
            try {
                await aw.tablesDB.updateRow({
                    databaseId: aw.DB_ID,
                    tableId: aw.COL_ID,
                    rowId,
                    data: { user_id: uid, type, payload }
                });
            } catch {
                await aw.tablesDB.createRow({
                    databaseId: aw.DB_ID,
                    tableId: aw.COL_ID,
                    rowId,
                    data: { user_id: uid, type, payload }
                });
            }
        }
        return true;
    } catch (err) {
        console.warn('[Appwrite sync error]', type, err);
        if (window.setSyncPending) window.setSyncPending(true);
        return false;
    }
}
let __syncAllInProgress = false;

window.syncAllToAw = async function() {
    if (__syncAllInProgress) return false;
    if (!navigator.onLine) {
        console.log('[syncAll] offline — skipping');
        return false;
    }

    if (typeof slots === 'undefined' && typeof sessions === 'undefined' && typeof goals === 'undefined') {
        console.log('[syncAll] globals not yet loaded');
        return false;
    }

    __syncAllInProgress = true;
    try {
        const tasks = [];
        if (typeof slots !== 'undefined') tasks.push(syncToAw('slots', slots));
        if (typeof sessions !== 'undefined') tasks.push(syncToAw('sessions', sessions));
        if (typeof goals !== 'undefined') tasks.push(syncToAw('goals', goals));

        const results = await Promise.all(tasks);
        const allOk = results.every(r => r === true);

        if (allOk) {
            if (window.setSyncPending) window.setSyncPending(false);
            if (window.showToast) {
                window.showToast('✅ همگام‌سازی با سرور کامل شد', 'success', { duration: 3000 });
            }
            return true;
        }
        return false;
    } catch (e) {
        console.warn('[syncAll] error:', e);
        return false;
    } finally {
        __syncAllInProgress = false;
    }
};

async function loadFromAw(type) {
    const uid = await resolveTargetUid();
    const aw = window.appwrite;
    if (!uid || !aw || !aw.tablesDB) return null;

    const rowId = makeRowId(uid, type);
    try {
        const row = await aw.tablesDB.getRow({
            databaseId: aw.DB_ID,
            tableId: aw.COL_ID,
            rowId
        });
        return row && row.payload ? JSON.parse(row.payload) : null;
    } catch {
        return null;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    if (typeof saveData === 'function') {
        const _orig = saveData;
        saveData = function() {
            _orig();
            if (typeof slots !== 'undefined') syncToAw('slots', slots);
        };
    }
    if (typeof saveSessions === 'function') {
        const _orig = saveSessions;
        saveSessions = function() {
            _orig();
            if (typeof sessions !== 'undefined') syncToAw('sessions', sessions);
        };
    }
    if (typeof saveGoals === 'function') {
        const _orig = saveGoals;
        saveGoals = function() {
            _orig();
            if (typeof goals !== 'undefined') syncToAw('goals', goals);
        };
    }

    (async () => {
        const uid = await resolveTargetUid();
        if (!uid || !window.appwrite) return;

        // ⚡ اگه pending هست و آنلاینیم → اول push کن
        if (window.isSyncPending && window.isSyncPending() && navigator.onLine) {
            console.log('[load] sync pending — pushing local first');
            await new Promise(r => setTimeout(r, 200));
            await window.syncAllToAw();
        }

        await new Promise(r => setTimeout(r, 150));

        const [awSlots, awSessions, awGoals] = await Promise.all([
            loadFromAw('slots'),
            loadFromAw('sessions'),
            loadFromAw('goals')
        ]);

        let changed = false;

        if (Array.isArray(awSlots)) {
            slots = awSlots;
            localStorage.setItem(`studybox_data_v3_${activeDataUser}`, JSON.stringify(slots));
            changed = true;
        } else if (Array.isArray(slots) && slots.length > 0) {
            syncToAw('slots', slots);
        }

        if (Array.isArray(awSessions)) {
            sessions = awSessions;
            localStorage.setItem(`studybox_sessions_${activeDataUser}`, JSON.stringify(sessions));
            changed = true;
        } else if (Array.isArray(sessions) && sessions.length > 0) {
            syncToAw('sessions', sessions);
        }

        if (Array.isArray(awGoals)) {
            goals = awGoals;
            localStorage.setItem(`studybox_goals_${activeDataUser}`, JSON.stringify(goals));
            changed = true;
        } else if (Array.isArray(goals) && goals.length > 0) {
            syncToAw('goals', goals);
        }

        if (changed) {
            if (typeof renderAll === 'function') renderAll();
            if (typeof renderSessions === 'function') renderSessions();
            if (typeof renderGoals === 'function') renderGoals();
            if (typeof updateGoalsProgress === 'function') updateGoalsProgress();
        }
    })();
});
// آنلاین شد → تلاش برای همگام‌سازی
window.addEventListener('online', () => {
    console.log('[sync] online event — checking pending...');
    if (window.isSyncPending && window.isSyncPending()) {
        setTimeout(() => window.syncAllToAw(), 600);
    }
});

// هر ۱۵ ثانیه تلاش کن اگه pending بود
setInterval(() => {
    if (window.isSyncPending && window.isSyncPending() && navigator.onLine) {
        window.syncAllToAw();
    }
}, 15000);