// ==========================================
// READ-ONLY GUARD (blocks all mutations when plan is expired)
// ==========================================
(function() {
    if (window.__readonlyGuardLoaded) return;
    window.__readonlyGuardLoaded = true;

    function showROToast() {
        if (window.showToast) {
            window.showToast('اشتراک شما منقضی شده. برای این کار باید اشتراک تهیه کنی.', 'warning', { duration: 3500 });
        } else {
            alert('اشتراک شما منقضی شده');
        }
    }

    function wrapMutations() {
        const mutationFns = [
            // Planner / Slots
            'saveSlot', 'deleteSlot', 'openModal',
            'saveClasses', 'loadClasses',

            // Sessions
            'saveClassLog', 'saveStudyLog', 'saveManualSession',
            'deleteSession', 'saveEditedSession',
            'openClassLogModal', 'openStudyLogModal',
            'openManualSessionModal', 'openEditSessionModal',

            // Goals
            'saveGoal', 'deleteGoal', 'openGoalModal',

            // Timer
            'startTimer', 'pauseTimer', 'resetTimer', 'setTimerPreset',
            'applyCustomTimer', 'openCustomTimerModal',
            'saveSessionWithExercises', 'finishStopwatch',

            // Data management / profile
            'resetApp', 'triggerImport', 'handleImportFile',
            'saveProfileSettings'
        ];

        mutationFns.forEach(fnName => {
            if (typeof window[fnName] === 'function' && !window[fnName].__roWrapped) {
                const orig = window[fnName];
                const wrapped = function(...args) {
                    if (window.isReadOnlyMode && window.isReadOnlyMode()) {
                        showROToast();
                        return false;
                    }
                    return orig.apply(this, args);
                };
                wrapped.__roWrapped = true;
                window[fnName] = wrapped;
            }
        });
    }

    function injectBanner() {
        if (!window.isReadOnlyMode || !window.isReadOnlyMode()) return;
        if (document.getElementById('readonly-banner')) return;

        const banner = document.createElement('div');
        banner.id = 'readonly-banner';
        banner.style.cssText = `
            position: fixed;
            top: 88px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 950;
            background: linear-gradient(135deg, rgba(248, 113, 113, 0.95), rgba(220, 38, 38, 0.95));
            color: #fff;
            padding: 10px 22px;
            border-radius: 14px;
            font-family: 'Vazirmatn', sans-serif;
            font-size: 13px;
            font-weight: 700;
            box-shadow: 0 10px 30px rgba(248, 113, 113, 0.45);
            display: flex;
            align-items: center;
            gap: 12px;
            backdrop-filter: blur(10px);
            animation: slideDownRO 0.4s ease;
            white-space: nowrap;
            max-width: 95vw;
        `;
        banner.innerHTML = `
            <span>⛔ اشتراک شما منقضی شده — حالت مشاهده فقط</span>
            <a href="pricing.html" style="color: #fff; text-decoration: underline; font-weight: 800; font-size: 13px;">خرید اشتراک</a>
        `;
        document.body.appendChild(banner);

        if (!document.getElementById('ro-banner-style')) {
            const st = document.createElement('style');
            st.id = 'ro-banner-style';
            st.textContent = `
                @keyframes slideDownRO {
                    from { opacity: 0; transform: translate(-50%, -20px); }
                    to { opacity: 1; transform: translate(-50%, 0); }
                }
                body.readonly-mode .btn-primary,
                body.readonly-mode .btn-ghost,
                body.readonly-mode .actions,
                body.readonly-mode .preset-pill,
                body.readonly-mode .goal-type-btn,
                body.readonly-mode .btn-danger {
                    opacity: 0.45;
                    filter: grayscale(0.4);
                }
            `;
            document.head.appendChild(st);
        }

        document.body.classList.add('readonly-mode');
    }

    window.addEventListener('DOMContentLoaded', () => {
        (async () => {
            let tries = 0;
            while (!window.isReadOnlyMode && tries < 50) {
                await new Promise(r => setTimeout(r, 100));
                tries++;
            }
            wrapMutations();
            await new Promise(r => setTimeout(r, 400));
            wrapMutations();
            injectBanner();
        })();
    });
})();