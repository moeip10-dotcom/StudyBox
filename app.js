const SUBJECT_COLORS = [
    "#38bdf8", "#818cf8", "#c084fc", "#f472b6", "#fb7185", 
    "#fbbf24", "#a3e635", "#94a3b8", "#2dd4bf", "#f97316"
];

const DAYS = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const DAYS_FA = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
const DAYS_FINGLISH = ['Shanbeh', 'Yekshanbeh', 'Doshanbeh', 'Seshanbeh', 'Chaharshanbeh', 'Panjshanbeh', 'Jomeh'];

const FINGLISH_MAP = {
    "Biology": "Zist", "Physics": "Fizik", "Chemistry": "Shimi", "Math": "Riazi",
    "Geology": "Zaminshenasi", "Farsi": "Farsi", "Arabic": "Arabi",
    "Religious": "Dini", "English": "Zaban", "Hoviat": "Hoviat",
    "Salamat": "Salamat", "Counseling": "Moshvereh", "Break": "Esterahet"
};

const SUBJECTS_DATA = {
    "10th": {
        "science": [
            { en: "Farsi", fa: "فارسی" }, { en: "Arabic", fa: "عربی" }, { en: "Religious", fa: "دینی" }, { en: "English", fa: "زبان" },
            { en: "Biology", fa: "زیست‌شناسی" }, { en: "Physics", fa: "فیزیک" }, { en: "Chemistry", fa: "شیمی" }, { en: "Math", fa: "ریاضی" }
        ],
        "math": [
            { en: "Farsi", fa: "فارسی" }, { en: "Arabic", fa: "عربی" }, { en: "Religious", fa: "دینی" }, { en: "English", fa: "زبان" },
            { en: "Math", fa: "ریاضی" }, { en: "Physics", fa: "فیزیک" }, { en: "Chemistry", fa: "شیمی" }, { en: "Geometry", fa: "هندسه" }
        ],
        "humanities": [
            { en: "Farsi", fa: "فارسی" }, { en: "Arabic", fa: "عربی" }, { en: "Religious", fa: "دینی" }, { en: "English", fa: "زبان" },
            { en: "Literature", fa: "ادبیات" }, { en: "History", fa: "تاریخ" }, { en: "Geography", fa: "جغرافیا" }, { en: "Logic", fa: "منطق" }
        ]
    },
    "11th": {
        "science": [
            { en: "Farsi", fa: "فارسی" }, { en: "Arabic", fa: "عربی" }, { en: "Religious", fa: "دینی" }, { en: "English", fa: "زبان" },
            { en: "Biology", fa: "زیست‌شناسی" }, { en: "Physics", fa: "فیزیک" }, { en: "Chemistry", fa: "شیمی" }, { en: "Math", fa: "ریاضی" }, { en: "Geology", fa: "زمین‌شناسی" }
        ],
        "math": [
            { en: "Farsi", fa: "فارسی" }, { en: "Arabic", fa: "عربی" }, { en: "Religious", fa: "دینی" }, { en: "English", fa: "زبان" },
            { en: "Math", fa: "حسابان" }, { en: "Physics", fa: "فیزیک" }, { en: "Chemistry", fa: "شیمی" }, { en: "Geometry", fa: "هندسه" }, { en: "Statistics", fa: "آمار" }
        ],
        "humanities": [
            { en: "Farsi", fa: "فارسی" }, { en: "Arabic", fa: "عربی" }, { en: "Religious", fa: "دینی" }, { en: "English", fa: "زبان" },
            { en: "Literature", fa: "ادبیات" }, { en: "History", fa: "تاریخ" }, { en: "Geography", fa: "جغرافیا" }, { en: "Sociology", fa: "جامعه‌شناسی" }, { en: "Psychology", fa: "روان‌شناسی" }
        ]
    },
    "12th": {
        "science": {
            "General": [
                { en: "Farsi", fa: "فارسی" }, { en: "Arabic", fa: "عربی" }, { en: "Religious", fa: "دینی" }, { en: "English", fa: "زبان" }, 
                { en: "Hoviat", fa: "هویت" }, { en: "Salamat", fa: "سلامت" }, { en: "Counseling", fa: "مشاوره" }
            ],
            "Specialized": [
                { en: "Biology", fa: "زیست‌شناسی" }, { en: "Physics", fa: "فیزیک" }, { en: "Chemistry", fa: "شیمی" }, { en: "Math", fa: "ریاضی" }
            ]
        },
        "math": {
            "General": [
                { en: "Farsi", fa: "فارسی" }, { en: "Arabic", fa: "عربی" }, { en: "Religious", fa: "دینی" }, { en: "English", fa: "زبان" }, 
                { en: "Hoviat", fa: "هویت" }, { en: "Salamat", fa: "سلامت" }, { en: "Counseling", fa: "مشاوره" }
            ],
            "Specialized": [
                { en: "Math", fa: "حسابان" }, { en: "Physics", fa: "فیزیک" }, { en: "Chemistry", fa: "شیمی" }, { en: "Geometry", fa: "هندسه" }, { en: "Discrete", fa: "گسسته" }, { en: "Statistics", fa: "آمار" }
            ]
        },
        "humanities": {
            "General": [
                { en: "Farsi", fa: "فارسی" }, { en: "Arabic", fa: "عربی" }, { en: "Religious", fa: "دینی" }, { en: "English", fa: "زبان" }, 
                { en: "Hoviat", fa: "هویت" }, { en: "Salamat", fa: "سلامت" }, { en: "Counseling", fa: "مشاوره" }
            ],
            "Specialized": [
                { en: "Literature", fa: "ادبیات" }, { en: "History", fa: "تاریخ" }, { en: "Geography", fa: "جغرافیا" }, { en: "Sociology", fa: "جامعه‌شناسی" }, { en: "Economics", fa: "اقتصاد" }, { en: "Logic", fa: "فلسفه و منطق" }, { en: "Psychology", fa: "روان‌شناسی" }
            ]
        }
    }
};

// لیست رشته‌ها برای نمایش در منوها
const TRACKS_DATA = [
    { id: "science", en: "Experimental Sciences", fa: "علوم تجربی" },
    { id: "math", en: "Math & Physics", fa: "ریاضی و فیزیک" },
    { id: "humanities", en: "Humanities", fa: "علوم انسانی" }
];

const TRANSLATIONS = {
    en: {
        planner: "Planner", timer: "Timer", report: "Report", settings: "Settings", goals: "Goals",
        daily: "Daily", both: "Both", weekly: "Weekly",
        saveClasses: "Save Classes", loadClasses: "Load Classes", addSlot: "Add Slot",
        dailySchedule: "Daily Schedule", completedSessions: "Completed Sessions",
        start: "Start", pause: "Pause", reset: "Reset", custom: "Custom",
        focusSession: "Focus session", linkToSlot: "Link to schedule slot",
        todaysSessions: "Today's Sessions", pastSessions: "Past Sessions",
        subject: "Subject", startTime: "Start", endTime: "End", duration: "Duration", exercises: "Exercises",
        totalStudy: "Total Study", totalBreak: "Total Break", totalExercises: "Total Exercises",
        weeklyActivity: "Weekly Activity", studyHours: "Study Hours", previousReports: "Previous Reports",
        exportTXT: "Export TXT", exportDailyReport: "Daily Report", backToToday: "Back to Today",
        generalSettings: "General Settings", 
        theme: "Theme", themeDesc: "Choose between dark and light mode",
        dark: "Dark", light: "Light",
        language: "Language", languageDesc: "Choose your preferred language",
        username: "Username", usernameDesc: "Used in your PDF reports and file name",
        usernameSaved: "Username saved successfully!",
        grade: "Grade", grade10: "10th Grade (دهم)", grade11: "11th Grade (یازدهم)", grade12: "12th Grade (دوازدهم)",
        topic: "Topic", type: "Type", study: "Study", class: "Class", break: "Break",
        autoBreak: "Auto Break (mins)", colorTag: "Color Tag", cancel: "Cancel", save: "Save",
        customTimer: "Custom Timer", hours: "Hours", minutes: "Minutes", seconds: "Seconds", setTimer: "Set Timer",
        sessionComplete: "Session Complete! 🎉", exercisesPrompt: "How many exercises or tests did you solve?", skip: "Skip",
        deleteItem: "Delete Item", deleteConfirm: "Are you sure you want to delete this?", delete: "Delete",
        dayOfWeek: "Day of Week", saturday: "Saturday", sunday: "Sunday", monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday", thursday: "Thursday", friday: "Friday",
        timerActive: "Timer active", noSubject: "No subject",
        min25: "25 min", min45: "45 min", min60: "60 min",
        errorEmptySubject: "Please enter a subject name.", errorEmptyCustom: "Please type your custom subject.",
        errorTime: "End time must be after start time.",
        slotSaved: "Slot saved successfully!", slotDeleted: "Slot deleted.",
        sessionDeleted: "Session deleted.", classesLoaded: "Classes loaded successfully!",
        classesSaved: "classes saved successfully!", noClasses: "You have no classes scheduled to save.",
        noSavedClasses: "No saved classes found.", noSessionsExport: "No sessions to export for this day.",
        pdfGenerating: "Generating PDF... Please wait.", pdfDone: "PDF downloaded successfully!",
        txtDone: "Report exported as TXT!", confirmLoadClasses: "This will replace your current classes with the saved ones. Proceed?",
        appearance: "Appearance",        calendarSystem: "Calendar System", calendarDesc: "Choose between Shamsi and Gregorian", shamsi: "Shamsi", gregorian: "Gregorian", editSession: "Edit Session", sessionUpdated: "Session updated successfully!",
        addManualSession: "Add Session Manually", date: "Date",
        timerSettings: "Timer Settings", defaultTimer: "Default Duration", defaultTimerDesc: "Set the default focus timer duration",
        defaultBreak: "Default Auto Break", defaultBreakDesc: "Set the default break time in minutes",
        notifications: "Notifications", notificationsDesc: "Play sound when timer ends",
        plannerSettings: "Planner Settings", defaultView: "Default View", defaultViewDesc: "Which view to show when opening Planner",
        defaultGrade: "Default Grade", defaultGradeDesc: "Pre-selected grade for new slots",
        dataManagement: "Data Management", exportData: "Export Data", exportDataDesc: "Download a backup of all your data",
        importData: "Import Data", importDataDesc: "Restore data from a backup file",
        resetApp: "Reset App", resetAppDesc: "Delete all data and start fresh",
        backup: "Backup", restore: "Restore", reset: "Reset",
        settingsSaved: "Settings saved successfully!",
        backupDone: "Backup downloaded successfully!", backupError: "Backup failed.",
        restoreConfirm: "This will replace all current data with the backup. Continue?",
        restoreDone: "Data restored successfully! Reloading...", restoreError: "Invalid backup file.",
        resetConfirm: "This will PERMANENTLY delete ALL data. Are you sure?",
        resetConfirmFile: "This will delete ALL data from cache. The linked file must be deleted separately. Continue?",
        overlapError: "This slot overlaps with an existing one.",
        autoBreakSkipped: "Auto break was skipped (overlap with another slot).",
        timerFinishedAway: "Your timer finished while you were away.",
        breakSession: "Break", breakMessage: "Rest and recharge", breakStarted: "Break started! Next focus when you're ready.", breakFinished: "Break finished! Ready for the next session?",
        storage: "Storage", storageMode: "Storage Mode", currentFile: "Current File", linkFile: "Link File", reconnect: "Reconnect", unlinkFile: "Unlink File", unlinkConfirm: "Data will stay in browser cache. Continue?", saveNow: "Save Now",
        fileLinked: "File linked successfully!", fileAutoLoaded: "Loaded from file successfully!", fileSaveError: "Failed to save to file. Try re-linking.", fileSavedNow: "File saved!", fileUnlinked: "File unlinked. Back to cache mode.", fileNotSupported: "Your browser doesn't support file linking (Chrome/Edge only).", cacheMode: "Browser cache (default)", fileMode: "Auto-saving to file", fileDisconnected: "File disconnected",
        classLogTitle: "Log Class", classLogPrompt: "How many exercises or tests did you solve?", classesChecked: "Class logged successfully!",
        trackTargets: "Track your study targets and celebrate your progress.", activeGoals: "Active Goals", completed: "Completed",
        addGoal: "Add Goal", noGoalsYet: "No goals yet.", setFirstGoal: "Set your first goal and start making progress.",
        addNewGoal: "Add New Goal", setTarget: "Set a target and make progress.", goalTitle: "Goal Title", goalType: "Goal Type", targetAmount: "Target Amount", deadline: "Deadline (Optional)", allSubjects: "All Subjects", saveGoal: "Save Goal",
                start: "Start", end: "End", topSubject: "Top Subject",
        sessions: "Sessions", goalSaved: "Goal saved successfully!", goalDeleted: "Goal deleted.", goalTitleEmpty: "Please enter a goal title." ,league: "League", keepGoing: "Keep going! You're doing great!", achievements: "Achievements",
        currentStreak: "Current Streak",level: "Level",        thisWeek: "This Week",        archive: "Archive", browseHistory: "Browse your study history", thisMonth: "This Month", allTime: "All Time",
            congratulations: "Congratulations!", leveledUp: "You've leveled up!", newLevel: "New Level",        allGrades: "All Grades",        suggestedTime: "Suggested Study Time",
        hours: "Hours",
        minutes: "Minutes",
        suggestedEx: "Suggested Exercises",        startDate: "Start Date", endDate: "End Date", duration: "Duration",
        oneWeek: "1 Week", oneMonth: "1 Month", threeMonths: "3 Months", customDuration: "Custom",        leaderboard: "Leaderboard", dashboard: "Dashboard",
        leaderboard: "Leaderboard", dashboard: "Dashboard",
lbHeaderSubtitle: "StudyBox Champions", lbRefresh: "Refresh",
lbHeroSub: "Compete with the best of StudyBox, outpace others, and earn glory!",
lbTimeRange: "Time Range", lbMetric: "Metric",
lbToday: "Today", lbThisWeek: "This Week", lbThisMonth: "This Month", lbAllTime: "All Time",
lbXP: "XP", lbStudy: "Study", lbExercises: "Exercises",
lbRank: "Rank", lbUser: "User", lbLeague: "League", lbScore: "Score",
lbEmptyTitle: "No activity in this period yet",
lbEmptyDesc: "Be the first to start! 🚀",
lbGoPlanner: "Go to Planner", lbLoading: "Loading...",
lbErrorLoad: "Error loading", lbErrorCompute: "Error in calculation",
lbOnlyThree: "Only 3 users had activity in this period ✨",
lbYou: "You", lbLevel: "Level", lbRefreshed: "Leaderboard updated",
    },
        fa: {
        planner: "برنامه‌ریز", timer: "تایمر", report: "گزارش", settings: "تنظیمات", goals: "اهداف",
        daily: "روزانه", both: "هر دو", weekly: "هفتگی",
        saveClasses: "ذخیره کلاس‌ها", loadClasses: "بارگذاری کلاس‌ها", addSlot: "افزودن اسلات",
        dailySchedule: "برنامه روزانه", completedSessions: "جلسات تکمیل شده",
        start: "شروع", pause: "توقف", reset: "بازنشانی", custom: "دلخواه",
        focusSession: "جلسه تمرکز", linkToSlot: "اتصال به اسلات برنامه",
        todaysSessions: "جلسات امروز", pastSessions: "جلسات گذشته",
        subject: "درس", end: "پایان", startTime: "شروع", endTime: "پایان", duration: "مدت", exercises: "تمرینات",
        totalStudy: "مجموع مطالعه", totalBreak: "مجموع استراحت", totalExercises: "مجموع تمرینات",
        weeklyActivity: "فعالیت هفتگی", studyHours: "ساعت مطالعه", previousReports: "گزارش‌های قبلی",
        exportTXT: "خروجی متنی", exportDailyReport: "گزارش روزانه", backToToday: "بازگشت به امروز",
        generalSettings: "تنظیمات عمومی", 
        theme: "تم", themeDesc: "بین حالت تاریک و روشن انتخاب کنید",
        dark: "تاریک", light: "روشن",
        language: "زبان", languageDesc: "زبان مورد علاقه خود را انتخاب کنید",
        username: "نام کاربری", usernameDesc: "در گزارش‌های PDF و نام فایل استفاده می‌شود",
        usernameSaved: "نام کاربری با موفقیت ذخیره شد!",
        grade: "پایه", grade10: "پایه دهم", grade11: "پایه یازدهم", grade12: "پایه دوازدهم",
        topic: "مبحث", type: "نوع", study: "مطالعه", class: "کلاس", break: "استراحت",
        autoBreak: "استراحت خودکار (دقیقه)", colorTag: "رنگ برچسب", cancel: "لغو", save: "ذخیره",
        customTimer: "تایمر دلخواه", hours: "ساعت", minutes: "دقیقه", seconds: "ثانیه", setTimer: "تنظیم تایمر",
        sessionComplete: "جلسه کامل شد! 🎉", exercisesPrompt: "چند تمرین یا تست حل کردید؟", skip: "رد کردن",
        deleteItem: "حذف آیتم", deleteConfirm: "آیا مطمئن هستید که می‌خواهید این مورد را حذف کنید؟", delete: "حذف",
        dayOfWeek: "روز هفته", saturday: "شنبه", sunday: "یکشنبه", monday: "دوشنبه", tuesday: "سه‌شنبه", wednesday: "چهارشنبه", thursday: "پنجشنبه", friday: "جمعه",
        timerActive: "تایمر فعال", noSubject: "بدون درس",
        min25: "۲۵ دقیقه", min45: "۴۵ دقیقه", min60: "۶۰ دقیقه",
        errorEmptySubject: "لطفا نام درس را وارد کنید.", errorEmptyCustom: "لطفا نام درس دلخواه را تایپ کنید.",
        errorTime: "زمان پایان باید بعد از زمان شروع باشد.",
        slotSaved: "اسلات با موفقیت ذخیره شد!", slotDeleted: "اسلات حذف شد.",
        sessionDeleted: "جلسه حذف شد.", classesLoaded: "کلاس‌ها با موفقیت بارگذاری شدند!",
        classesSaved: "کلاس با موفقیت ذخیره شد!", noClasses: "شما هیچ کلاسی برای ذخیره ندارید.",
        noSavedClasses: "هیچ کلاس ذخیره‌شده‌ای یافت نشد.", noSessionsExport: "هیچ جلسه‌ای برای خروجی در این روز وجود ندارد.",
        pdfGenerating: "در حال ساخت PDF... لطفا صبر کنید.", pdfDone: "PDF با موفقیت دانلود شد!",
        txtDone: "گزارش به صورت متنی خارج شد!", confirmLoadClasses: "این کار کلاس‌های فعلی را با موارد ذخیره‌شده جایگزین می‌کند. ادامه می‌دهید؟",
        appearance: "ظاهر و زبان",        calendarSystem: "سیستم تاریخ", calendarDesc: "انتخاب بین تقویم شمسی و میلادی", shamsi: "شمسی", gregorian: "میلادی", editSession: "ویرایش جلسه", sessionUpdated: "جلسه با موفقیت ویرایش شد!",
        addManualSession: "افزودن جلسه دستی", date: "تاریخ",
        timerSettings: "تنظیمات تایمر", defaultTimer: "مدت زمان پیش‌فرض", defaultTimerDesc: "مدت زمان پیش‌فرض تایمر تمرکز را تنظیم کنید",
        defaultBreak: "استراحت خودکار پیش‌فرض", defaultBreakDesc: "زمان استراحت پیش‌فرض را به دقیقه تنظیم کنید",
        notifications: "اعلان‌ها", notificationsDesc: "پخش صدا هنگام پایان تایمر",
        plannerSettings: "تنظیمات برنامه‌ریز", defaultView: "نمای پیش‌فرض", defaultViewDesc: "کدام نما هنگام باز کردن برنامه‌ریز نشان داده شود",
        defaultGrade: "پایه پیش‌فرض", defaultGradeDesc: "پایه انتخاب شده برای اسلات‌های جدید",
        dataManagement: "مدیریت داده‌ها", exportData: "خروجی داده‌ها", exportDataDesc: "دانلود نسخه پشتیبان از تمام داده‌های شما",
        importData: "ورودی داده‌ها", importDataDesc: "بازیابی داده‌ها از یک فایل پشتیبان",
        resetApp: "بازنشانی برنامه", resetAppDesc: "حذف تمام داده‌ها و شروع دوباره",
        backup: "پشتیبان‌گیری", restore: "بازیابی", reset: "بازنشانی",
        settingsSaved: "تنظیمات با موفقیت ذخیره شد!",
        backupDone: "پشتیبان با موفقیت دانلود شد!", backupError: "خطا در تهیه پشتیبان.",
        restoreConfirm: "تمام داده‌های فعلی با فایل پشتیبان جایگزین می‌شوند. ادامه می‌دهید؟",
        restoreDone: "داده‌ها با موفقیت بازیابی شدند! در حال بارگذاری...", restoreError: "فایل پشتیبان نامعتبر است.",
        resetConfirm: "تمام داده‌ها برای همیشه حذف می‌شوند. مطمئن هستید؟",
        resetConfirmFile: "این کار تمام داده‌های کش را حذف می‌کند. فایل متصل باید جداگانه پاک شود. ادامه می‌دهید؟",
        overlapError: "این اسلات با اسلات دیگری تداخل دارد.",
        autoBreakSkipped: "استراحت خودکار به دلیل تداخل با اسلات دیگر اضافه نشد.",
        timerFinishedAway: "تایمر شما در حالی که دور بودید پایان یافت.",
        breakSession: "استراحت", breakMessage: "استراحت کن و انرژی بگیر", breakStarted: "استراحت شروع شد! هر وقت آماده بودی شروع کن.", breakFinished: "استراحت تموم شد! آماده‌ای برای جلسه بعدی؟",
        storage: "ذخیره‌سازی", storageMode: "حالت ذخیره‌سازی", currentFile: "فایل فعلی", linkFile: "اتصال فایل", reconnect: "اتصال مجدد", unlinkFile: "قطع اتصال فایل", unlinkConfirm: "داده‌ها در کش مرورگر باقی می‌مونن. ادامه می‌دهید؟", saveNow: "ذخیره فوری",
        createFile: "ساخت فایل جدید", openFile: "باز کردن فایل", // <--- این دوتا رو هم اضافه کردم
        fileLinked: "فایل با موفقیت وصل شد!", fileAutoLoaded: "با موفقیت از فایل بارگذاری شد!", fileSaveError: "ذخیره به فایل ناموفق. دوباره وصل کنید.", fileSavedNow: "فایل ذخیره شد!", fileUnlinked: "اتصال فایل قطع شد. به حالت کش برگشت.", fileNotSupported: "مرورگر شما از اتصال فایل پشتیبانی نمی‌کنه (فقط Chrome/Edge).", cacheMode: "کش مرورگر (پیش‌فرض)", fileMode: "ذخیره خودکار به فایل", fileDisconnected: "فایل قطع شده",
        classLogTitle: "ثبت کلاس", classLogPrompt: "چند تمرین یا تست در این کلاس حل کردی؟", classesChecked: "کلاس با موفقیت ثبت شد!",
        trackTargets: "اهداف مطالعه خود را دنبال کنید و پیشرفت خود را جشن بگیرید.", activeGoals: "اهداف فعال", completed: "تکمیل شده",
        addGoal: "افزودن هدف", noGoalsYet: "هنوز هدفی ندارید.", setFirstGoal: "اولین هدف خود را تعیین کنید و پیشرفت را شروع کنید.",
        addNewGoal: "افزودن هدف جدید", setTarget: "یک هدف تعیین کنید و پیشرفت کنید.", goalTitle: "عنوان هدف", goalType: "نوع هدف", targetAmount: "مقدار هدف", deadline: "مهلت (اختیاری)", allSubjects: "همه دروس", saveGoal: "ذخیره هدف",
        sessions: "جلسات", goalSaved: "هدف با موفقیت ذخیره شد!", goalDeleted: "هدف حذف شد.", goalTitleEmpty: "لطفا عنوان هدف را وارد کنید.",
        topSubject: "بهترین درس",league: "لیگ", keepGoing: "ادامه بده! داری عالی پیش میری!", achievements: "افتخارات",
        currentStreak: "روزهای متوالی",level: "سطح",        thisWeek: "این هفته",        archive: "آرشیو", browseHistory: "مرور تاریخچه مطالعه", thisMonth: "این ماه", allTime: "کل",        
                congratulations: "تبریک!", leveledUp: "تو لول آپ کردی!", newLevel: "لول جدید",        allGrades: "همه پایه‌ها",        suggestedTime: "زمان مطالعه پیشنهادی",
        hours: "ساعت",
        minutes: "دقیقه",
        suggestedEx: "تعداد تست پیشنهادی",        startDate: "تاریخ شروع", endDate: "تاریخ پایان", duration: "مدت زمان",
        oneWeek: "یک هفته", oneMonth: "یک ماه", threeMonths: "سه ماه", customDuration: "دلخواه",        leaderboard: "جدول قهرمانان", dashboard: "داشبورد",leaderboard: "جدول قهرمانان", dashboard: "داشبورد",
lbHeaderSubtitle: "قهرمانان StudyBox", lbRefresh: "بروزرسانی",
lbHeroSub: "با بهترین‌های StudyBox رقابت کن، از بقیه جلو بزن و افتخار کسب کن!",
lbTimeRange: "بازه زمانی", lbMetric: "معیار",
lbToday: "امروز", lbThisWeek: "این هفته", lbThisMonth: "این ماه", lbAllTime: "کل",
lbXP: "XP", lbStudy: "مطالعه", lbExercises: "تست",
lbRank: "رتبه", lbUser: "کاربر", lbLeague: "لیگ", lbScore: "امتیاز",
lbEmptyTitle: "هنوز هیچ فعالیتی در این بازه ثبت نشده",
lbEmptyDesc: "اولین نفری باش که شروع می‌کنه! 🚀",
lbGoPlanner: "برو به پلنر", lbLoading: "در حال بارگذاری...",
lbErrorLoad: "خطا در بارگذاری", lbErrorCompute: "خطا در محاسبه",
lbOnlyThree: "فقط ۳ نفر اول در این بازه فعالیت داشتن ✨",
lbYou: "شما", lbLevel: "سطح", lbRefreshed: "جدول قهرمانان بروزرسانی شد",
    }
};

let currentLang = 'fa';
let userGrade = '10th';
let userTrack = 'science';
let currentDayIndex = 0;
let selectedColor = SUBJECT_COLORS[0];
// تعیین اینکه اطلاعات چه کسی باید لود بشه
let activeDataUser = 'default'; 
let slots = [];
let sessions = []; 
let goals = [];
let isSessionsCollapsed = false;
let confirmCallback = null;
let pendingSession = null;
let activityChartInstance = null;
let currentReportDate = getLocalDateStr();
let currentTab = 'planner';
let currentGoalType = 'Study'; 

let defaultTimerMinutes = 45;
let defaultBreakMinutes = 5;
let isStopwatchMode = false; // برای تشخیص اینکه تایمر باید رو به جلو بشماره یا معکوس
let subjectColorMap = {};
try {
    const savedColors = localStorage.getItem('studybox_subject_colors');
    if (savedColors) {
        const parsed = JSON.parse(savedColors);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            subjectColorMap = parsed;
        }
    }
} catch (e) { subjectColorMap = {}; }

let timerInterval = null;
let timeLeft = 45 * 60;
let totalDuration = 45 * 60;
let isTimerRunning = false;
let linkedSubject = "";
let timerMode = "Focus";
let timerEndTime = null;
let previousFocusDuration = null;
let timerWallClockStart = null;

// =========================================
// UTILITIES
// =========================================
function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/[&<>"']/g, c => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
}

function toPersianDigits(str) {
    return String(str).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
}

function getFinglishSubject(subject) {
    return FINGLISH_MAP[subject] || subject;
}

// =========================================
// STORAGE LAYER
// =========================================
const FileStorage = {
    supported: typeof window.showSaveFilePicker === 'function',
    handle: null,
    fileName: '',
    isLinked: false,
    _saveTimer: null,
    _lastSavedData: null, 
    
    async initialize() {
        if (!this.supported) { this.updateUI(); return; }
        try {
            const storedHandle = await idbLoadHandle();
            if (!storedHandle) { this.updateUI(); return; }
            
            this.handle = storedHandle;
            this.fileName = storedHandle.name;
            const perm = await storedHandle.queryPermission({ mode: 'readwrite' });
            
            if (perm === 'granted') {
                const loaded = await this.loadAll();
                if (loaded) {
                    this.isLinked = true;
                    applyLoadedData();
                }
            }
            this.updateUI();
        } catch (err) {
            console.error('[FileStorage] init error:', err);
            this.updateUI();
        }
    },
    
    async pick() {
        if (!this.supported) {
            showToast(t('fileNotSupported'), 'error');
            return false;
        }
        try {
            const username = localStorage.getItem('studybox_username') || '';
            const suggestedName = username ? `studybox-${username}.studybox` : 'studybox.studybox';
            
            const handle = await window.showSaveFilePicker({
                suggestedName,
                types: [{ description: 'StudyBox Data', accept: { 'application/json': ['.studybox'] } }]
            });
            
            this.handle = handle;
            this.fileName = handle.name;
            this.isLinked = true;
            await idbSaveHandle(handle);
            
            const saved = await this.saveAll();
            if (saved) showToast(t('fileLinked'));
            else { showToast(t('fileSaveError'), 'error'); this.isLinked = false; }
            
            this.updateUI();
            return this.isLinked;
        } catch (err) {
            if (err.name === 'AbortError') return false;
            showToast(t('fileSaveError'), 'error');
            return false;
        }
    },
        async createNew() {
        if (!this.supported) {
            showToast(t('fileNotSupported'), 'error');
            return false;
        }
        try {
            const username = localStorage.getItem('studybox_username') || '';
            const suggestedName = username ? `studybox-${username}.studybox` : 'studybox.studybox';
            
            const handle = await window.showSaveFilePicker({
                suggestedName,
                types: [{ description: 'StudyBox Data', accept: { 'application/json': ['.studybox'] } }]
            });
            
            this.handle = handle;
            this.fileName = handle.name;
            this.isLinked = true;
            await idbSaveHandle(handle);
            
            const saved = await this.saveAll();
            if (saved) showToast(t('fileLinked'));
            else { showToast(t('fileSaveError'), 'error'); this.isLinked = false; }
            
            this.updateUI();
            return this.isLinked;
        } catch (err) {
            if (err.name === 'AbortError') return false;
            showToast(t('fileSaveError'), 'error');
            return false;
        }
    },

        async openExisting() {
        if (!this.supported) return false;
        try {
            const [handle] = await window.showOpenFilePicker({
                types: [{ description: 'StudyBox Data', accept: { 'application/json': ['.studybox', '.json'] } }]
            });
            
            if (!handle) return false;
            
            const oldHandle = this.handle;
            const oldLinked = this.isLinked;
            
            this.handle = handle;
            this.isLinked = false; // جلوگیری از ذخیره خودکار تا زمانی که فایل خوانده شود
            
            // خواندن اطلاعات از فایل
            const loaded = await this.loadAll();
            this.fileName = handle.name;
            
            if (loaded && !loaded.empty) {
                this.isLinked = true;
                await idbSaveHandle(handle);
                applyLoadedData();
                
                // آپدیت کردن تب‌ها بدون رفرش
                renderAll();
                renderGoals();
                renderReport(); 
                
                showToast(t('fileAutoLoaded'));
            } else if (loaded && loaded.empty) {
                this.isLinked = true;
                await idbSaveHandle(handle);
                await this.saveAll();
                showToast(t('fileLinked'));
            } else {
                // فایل نامعتبر بود
                this.handle = oldHandle;
                this.isLinked = oldLinked;
                showToast('فایل نامعتبر است!', 'error');
                return false;
            }
            
            this.updateUI();
            return true;
        } catch (err) {
            if (err.name === 'AbortError') return false;
            showToast(t('fileSaveError'), 'error');
            return false;
        }
    },

    async reconnect() {
        if (!this.supported) return false;
        try {
            if (!this.handle) {
                const stored = await idbLoadHandle();
                if (stored) this.handle = stored;
            }
            if (!this.handle) return await this.pick();
            
            let perm = await this.handle.queryPermission({ mode: 'readwrite' });
            if (perm !== 'granted') perm = await this.handle.requestPermission({ mode: 'readwrite' });
            if (perm !== 'granted') return false;
            
            const loaded = await this.loadAll();
            if (loaded) {
                this.isLinked = true;
                applyLoadedData();
                this.updateUI();
                hideReconnectBar();
                showToast(t('fileAutoLoaded'));
                return true;
            }
            return false;
        } catch (err) {
            showToast(t('fileSaveError'), 'error');
            return false;
        }
    },
    
        async loadAll() {
        if (!this.handle) return null;
        try {
            const file = await this.handle.getFile();
            if (file.size === 0) return { empty: true };
            const text = await file.text();
            if (!text.trim()) return { empty: true };
            
            const data = JSON.parse(text);
            
            // پشتیبانی از فرمت اصلی StudyBox
            if (data.app === 'StudyBox') {
                if (Array.isArray(data.slots)) localStorage.setItem('studybox_data_v3', JSON.stringify(data.slots));
                if (Array.isArray(data.sessions)) localStorage.setItem('studybox_sessions', JSON.stringify(data.sessions));
                if (Array.isArray(data.goals)) localStorage.setItem('studybox_goals', JSON.stringify(data.goals));
                if (data.subjectColors) localStorage.setItem('studybox_subject_colors', JSON.stringify(data.subjectColors));
                if (Array.isArray(data.savedClasses)) localStorage.setItem('studybox_saved_classes_v1', JSON.stringify(data.savedClasses));
                
                if (data.settings) {
                    const settingKeys = {
                        theme: 'studybox_theme', lang: 'studybox_lang', username: 'studybox_username',
                        notifications: 'studybox_notifications', default_duration: 'studybox_default_duration',
                        default_break: 'studybox_default_break', default_view: 'studybox_default_view',
                        default_grade: 'studybox_default_grade'
                    };
                    Object.entries(settingKeys).forEach(([fileKey, lsKey]) => {
                        if (data.settings[fileKey] !== undefined && data.settings[fileKey] !== null) {
                            localStorage.setItem(lsKey, String(data.settings[fileKey]));
                        }
                    });
                }
            } 
            // پشتیبانی از فایل‌های بکاپ (Export JSON)
            else if (data.studybox_sessions || data.studybox_data_v3) {
                Object.keys(data).forEach(key => {
                    if (key.startsWith('studybox_') && typeof data[key] === 'string') {
                        localStorage.setItem(key, data[key]);
                    }
                });
            } else {
                return null; // فرمت ناشناخته
            }
            
            this._lastSavedData = JSON.stringify(data, null, 2);
            return data;
        } catch (err) { return null; }
    },
    
    async saveAll() {
        if (!this.handle) return false;
        try {
            const data = {
                app: 'StudyBox', version: 1,
                slots: JSON.parse(localStorage.getItem('studybox_data_v3') || '[]'),
                sessions: JSON.parse(localStorage.getItem('studybox_sessions') || '[]'),
                goals: JSON.parse(localStorage.getItem('studybox_goals') || '[]'),
                subjectColors: JSON.parse(localStorage.getItem('studybox_subject_colors') || '{}'),
                savedClasses: JSON.parse(localStorage.getItem('studybox_saved_classes_v1') || '[]'),
                settings: {
                    theme: localStorage.getItem('studybox_theme') || 'dark',
                    lang: localStorage.getItem('studybox_lang') || 'en',
                    username: localStorage.getItem('studybox_username') || '',
                    notifications: localStorage.getItem('studybox_notifications') || '1',
                    default_duration: localStorage.getItem('studybox_default_duration') || '45',
                    default_break: localStorage.getItem('studybox_default_break') || '5',
                    default_view: localStorage.getItem('studybox_default_view') || 'daily',
                    default_grade: localStorage.getItem('studybox_default_grade') || '10th'
                }
            };
            
            const dataStr = JSON.stringify(data, null, 2);
            if (this._lastSavedData === dataStr) return true; 
            
            const writable = await this.handle.createWritable();
            await writable.write(dataStr);
            await writable.close();
            
            this._lastSavedData = dataStr;
            this.updateLastSaved();
            return true;
        } catch (err) {
            this.isLinked = false;
            this.updateUI();
            showToast(t('fileSaveError'), 'error');
            return false;
        }
    },
    
    scheduleSave() {
        if (!this.isLinked) return;
        clearTimeout(this._saveTimer);
        if (typeof currentTab !== 'undefined' && currentTab === 'settings') return; 
        this._saveTimer = setTimeout(() => this.saveAll(), 400);
    },
    
    async unlink() {
        this.handle = null;
        this.fileName = '';
        this.isLinked = false;
        this._lastSavedData = null;
        clearTimeout(this._saveTimer);
        try { await idbClearHandle(); } catch (e) {}
        this.updateUI();
    },
    
    updateLastSaved() {
        const el = document.getElementById('storage-file-info');
        if (el) {
            const time = new Date().toLocaleTimeString(currentLang === 'fa' ? 'fa-IR' : 'en-US', { hour: '2-digit', minute: '2-digit' });
            el.innerText = `📄 ${this.fileName}  ·  ${currentLang === 'fa' ? 'آخرین ذخیره' : 'Last saved'}: ${time}`;
        }
    },
    
    updateUI() { updateStorageUI(); }
    
};

function idbOpen() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open('studybox_db', 1);
        req.onupgradeneeded = () => {
            if (!req.result.objectStoreNames.contains('handles')) req.result.createObjectStore('handles');
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function idbSaveHandle(handle) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
        const tx = db.transaction('handles', 'readwrite');
        tx.objectStore('handles').put(handle, 'file');
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

async function idbLoadHandle() {
    try {
        const db = await idbOpen();
        return new Promise((resolve, reject) => {
            const tx = db.transaction('handles', 'readonly');
            const req = tx.objectStore('handles').get('file');
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    } catch (e) { return null; }
}

async function idbClearHandle() {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
        const tx = db.transaction('handles', 'readwrite');
        tx.objectStore('handles').delete('file');
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

function updateStorageUI() {
    const badge = document.getElementById('storage-badge');
    const desc = document.getElementById('storage-mode-desc');
    const info = document.getElementById('storage-file-info');
    const btnCreate = document.getElementById('btn-create-file');
    const btnOpen = document.getElementById('btn-open-file');
    const btnSaveNow = document.getElementById('btn-save-now');
    const btnUnlink = document.getElementById('btn-unlink');
    const warning = document.getElementById('storage-unsupported-warning');
    const indicator = document.getElementById('storage-indicator');
    const reconnectBar = document.getElementById('file-reconnect-bar');
    const reconnectName = document.getElementById('reconnect-file-name');
    
    if (!FileStorage.supported) {
        if (badge) { badge.innerText = 'Cache'; badge.className = 'storage-badge badge-cache'; }
        if (desc) desc.innerText = t('cacheMode');
        if (info) info.innerText = t('fileNotSupported');
        if (btnCreate) btnCreate.style.display = 'none';
        if (btnOpen) btnOpen.style.display = 'none';
        if (btnSaveNow) btnSaveNow.style.display = 'none';
        if (btnUnlink) btnUnlink.style.display = 'none';
        if (warning) warning.style.display = 'flex';
        if (indicator) indicator.className = 'storage-indicator indicator-cache';
        if (reconnectBar) reconnectBar.style.display = 'none';
        return;
    }
    
    if (warning) warning.style.display = 'none';
    
    if (FileStorage.isLinked) {
        if (badge) { badge.innerText = 'File'; badge.className = 'storage-badge badge-file'; }
        if (desc) desc.innerText = t('fileMode');
        if (btnCreate) btnCreate.style.display = 'none';
        if (btnOpen) btnOpen.style.display = 'none';
        if (btnSaveNow) btnSaveNow.style.display = 'flex';
        if (btnUnlink) btnUnlink.style.display = 'flex';
        if (indicator) indicator.className = 'storage-indicator indicator-file';
        if (reconnectBar) reconnectBar.style.display = 'none';
        FileStorage.updateLastSaved();
    } else if (FileStorage.handle) {
        if (badge) { badge.innerText = 'Disconnected'; badge.className = 'storage-badge badge-disconnected'; }
        if (desc) desc.innerText = t('fileDisconnected');
        if (btnCreate) btnCreate.style.display = 'none';
        if (btnOpen) { 
            btnOpen.style.display = 'flex'; 
            const s = btnOpen.querySelector('span'); 
            if (s) s.innerText = t('reconnect'); 
        }
        if (btnSaveNow) btnSaveNow.style.display = 'none';
        if (btnUnlink) btnUnlink.style.display = 'flex';
        if (info) info.innerText = `📄 ${FileStorage.fileName}`;
        if (indicator) indicator.className = 'storage-indicator indicator-disconnected';
        // انتقال نوار به انتهای بادی برای رفع تداخل لایه‌ها
        if (reconnectBar && reconnectBar.parentElement !== document.body) {
        document.body.appendChild(reconnectBar);
        }
        if (reconnectBar) {
            reconnectBar.style.display = 'flex';
            if (reconnectName) reconnectName.innerText = FileStorage.fileName;
        }
    } else {
        if (badge) { badge.innerText = 'Cache'; badge.className = 'storage-badge badge-cache'; }
        if (desc) desc.innerText = t('cacheMode');
        if (btnCreate) btnCreate.style.display = 'flex';
        if (btnOpen) { 
            btnOpen.style.display = 'flex'; 
            const s = btnOpen.querySelector('span'); 
            if (s) s.innerText = t('openFile'); // متن دکمه باز کردن فایل
        }
        if (btnSaveNow) btnSaveNow.style.display = 'none';
        if (btnUnlink) btnUnlink.style.display = 'none';
        if (info) info.innerText = '—';
        if (indicator) indicator.className = 'storage-indicator indicator-cache';
        if (reconnectBar) reconnectBar.style.display = 'none';
    }
    
    if (window.lucide) lucide.createIcons();
        if (window.updateSyncIndicator) window.updateSyncIndicator();
}

function applyLoadedData() {
    try {
        const savedSlots = localStorage.getItem('studybox_data_v3');
        if (savedSlots) { const p = JSON.parse(savedSlots); if (Array.isArray(p)) slots = p; }
        const savedSessions = localStorage.getItem('studybox_sessions');
        if (savedSessions) { const p = JSON.parse(savedSessions); if (Array.isArray(p)) sessions = p; }
        const savedGoals = localStorage.getItem('studybox_goals');
        if (savedGoals) { const p = JSON.parse(savedGoals); if (Array.isArray(p)) goals = p; }
        const savedColors = localStorage.getItem('studybox_subject_colors');
        if (savedColors) { const p = JSON.parse(savedColors); if (p && typeof p === 'object') subjectColorMap = p; }
        loadSettings();
    } catch (e) { console.error('applyLoadedData error:', e); }
}

function hideReconnectBar() {
    const bar = document.getElementById('file-reconnect-bar');
    if (bar) bar.style.display = 'none';
}

function handleCreateFile() { FileStorage.createNew(); }
function handleOpenFile() { FileStorage.openExisting(); }
async function handleReconnectClick() { await FileStorage.reconnect(); }
function dismissReconnectBar() { hideReconnectBar(); }
async function handleSaveNow() {
    if (!FileStorage.isLinked) return;
    const ok = await FileStorage.saveAll();
    if (ok) showToast(t('fileSavedNow'));
}
function showConfirmUnlink() {
    showConfirm(t('unlinkFile'), t('unlinkConfirm'), async () => {
        await FileStorage.unlink();
        showToast(t('fileUnlinked'));
    });
}

function t(key) {
    return TRANSLATIONS[currentLang][key] || key;
}

function getLocalDateStr(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function parseLocalDate(str) {
    if (!str) return new Date();
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
}

function formatTimeStr(date) {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
}

function showToast(message, type = "success") {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    const isError = type === "error";
    const color = isError ? "#f87171" : "#4ade80";
    const icon = isError ? "alert-circle" : "check-circle";
    
    toast.style.borderLeftColor = color;
    if (currentLang === 'fa') toast.style.borderRightColor = color;
    
    const iconEl = document.createElement('i');
    iconEl.setAttribute('data-lucide', icon);
    iconEl.style.cssText = `color: ${color}; width: 22px; height: 22px; flex-shrink:0;`;
    
    const spanEl = document.createElement('span');
    spanEl.setAttribute('dir', 'auto');
    spanEl.textContent = message;
    
    toast.appendChild(iconEl);
    toast.appendChild(spanEl);
    
    container.appendChild(toast);
    if (window.lucide) lucide.createIcons();
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function formatDuration(seconds) {
    // گرد کردن ثانیه‌ها به نزدیک‌ترین عدد صحیح
    seconds = Math.round(seconds); 
    
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    
    const fa = currentLang === 'fa';
    const num = n => fa ? toPersianDigits(n) : n;
    let parts = [];
    
    if (fa) {
        if (h > 0) parts.push(`${num(h)} ساعت`);
        if (m > 0) parts.push(`${num(m)} دقیقه`);
        if (s > 0 || parts.length === 0) parts.push(`${num(s)} ثانیه`);
    } else {
        if (h > 0) parts.push(`${h}h`);
        if (m > 0) parts.push(`${m}m`);
        if (s > 0 || parts.length === 0) parts.push(`${s}s`);
    }
    return parts.join(' ');
}

function showConfirm(title, message, callback) {
    document.getElementById('confirm-title').innerText = title;
    document.getElementById('confirm-message').innerText = message;
    confirmCallback = callback;
    document.getElementById('confirm-modal').classList.add('active');
    if (window.lucide) lucide.createIcons();
}

function closeConfirmModal() { document.getElementById('confirm-modal').classList.remove('active'); }

document.getElementById('confirm-btn')?.addEventListener('click', () => {
    const cb = confirmCallback;
    confirmCallback = null;
    closeConfirmModal();
    if (cb) cb();
});

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const target = e.target;
    if (!target || !target.tagName) return;
    const tag = target.tagName.toLowerCase();
    if (tag !== 'input' && tag !== 'select' && tag !== 'textarea') return;
    
    if (target.closest('#slot-modal')) { e.preventDefault(); saveSlot(); return; }
    if (target.closest('#custom-timer-modal')) { e.preventDefault(); applyCustomTimer(); return; }
    if (target.closest('#exercises-modal')) { e.preventDefault(); saveSessionWithExercises(); return; }
    if (target.closest('#manual-session-modal')) { e.preventDefault(); saveManualSession(); return; }
    if (target.closest('#edit-session-modal')) { e.preventDefault(); saveEditedSession(); return; }
    if (target.closest('#class-log-modal')) { e.preventDefault(); saveClassLog(); return; }
    if (target.closest('#goal-modal')) { e.preventDefault(); saveGoal(); return; }
    if (target.id === 'setting-default-break') { e.preventDefault(); saveTimerSettings(); target.blur(); return; }
});

function playTimerSound(short = false) {
    if (localStorage.getItem('studybox_notifications') === '0') return;
    try {
        const audio = new Audio('timer-end.mp3');
        audio.volume = 1.0;
        audio.play().catch(err => console.warn('[TimerSound] play failed:', err));
    } catch (e) {
        console.warn('[TimerSound] error:', e);
    }
}

function loadSettings() {
    const savedTheme = localStorage.getItem('studybox_theme') || 'dark';
    setTheme(savedTheme, false); 

    const savedUser = localStorage.getItem('studybox_username');
    if (savedUser) { const input = document.getElementById('settings-username'); if (input) input.value = savedUser; }

    const savedLang = localStorage.getItem('studybox_lang') || 'fa';
    const savedCal = localStorage.getItem('studybox_calendar') || 'shamsi';
    const calSelect = document.getElementById('setting-calendar');
    if (calSelect) calSelect.value = savedCal;
    currentLang = savedLang;
    
    if (savedLang === 'fa') {
        document.getElementById('btn-lang-fa').classList.add('active');
        document.getElementById('btn-lang-en').classList.remove('active');
    } else {
        document.getElementById('btn-lang-en').classList.add('active');
        document.getElementById('btn-lang-fa').classList.remove('active');
    }
    
    const savedDuration = localStorage.getItem('studybox_default_duration');
    if (savedDuration) defaultTimerMinutes = parseInt(savedDuration);
    const savedBreak = localStorage.getItem('studybox_default_break');
    if (savedBreak !== null) defaultBreakMinutes = parseInt(savedBreak);

    const durSelect = document.getElementById('setting-default-duration');
    if (durSelect) durSelect.value = defaultTimerMinutes;
    const brkInput = document.getElementById('setting-default-break');
    if (brkInput) brkInput.value = defaultBreakMinutes;

    // 👇 لود کردن مقادیر پایه و رشته در Settings
    const gradeSelect = document.getElementById('setting-user-grade');
    if (gradeSelect) gradeSelect.value = userGrade;
    const trackSelect = document.getElementById('setting-user-track');
    if (trackSelect) trackSelect.value = userTrack;

    const savedView = localStorage.getItem('studybox_default_view') || 'daily';
    const viewSelect = document.getElementById('setting-default-view');
    if (viewSelect) viewSelect.value = savedView;

    const notifEnabled = localStorage.getItem('studybox_notifications') !== '0';
    const notifToggle = document.getElementById('notif-toggle');
    if (notifToggle) notifToggle.checked = notifEnabled;

    applyLanguage(savedLang);
}
function saveProfileSettings() {
    const grade = document.getElementById('setting-user-grade').value;
    const track = document.getElementById('setting-user-track').value;
    
    // ذخیره در حافظه کاربر فعلی
    let currentUser = JSON.parse(localStorage.getItem('studybox_current_user') || '{}');
    currentUser.grade = grade;
    currentUser.track = track;
    localStorage.setItem('studybox_current_user', JSON.stringify(currentUser));

    // آپدیت دیتابیس کلی کاربران
    let allUsers = JSON.parse(localStorage.getItem('studybox_users') || '[]');
    const idx = allUsers.findIndex(u => u.username === currentUser.username);
    if (idx !== -1) {
        allUsers[idx].grade = grade;
        allUsers[idx].track = track;
        localStorage.setItem('studybox_users', JSON.stringify(allUsers));
    }

    userGrade = grade;
    userTrack = track;

    // رفرش کردن لیست دروس در همه جا
    updateSubjectsDropdown();
    updateManualSubjects();
    updateManualSessionSubjects();
    updateEditSessionSubjects();
    updateGoalSubjects();

    showToast(t('settingsSaved'));
    FileStorage.scheduleSave();
}

function setTheme(theme, save = true) {
    const mc = document.querySelector('.main-content');
    const scrollPos = mc ? mc.scrollTop : 0;

    if (theme === 'light') {
        document.body.classList.add('light-mode');
        if (save) localStorage.setItem('studybox_theme', 'light');
        document.getElementById('btn-theme-light')?.classList.add('active');
        document.getElementById('btn-theme-dark')?.classList.remove('active');
    } else {
        document.body.classList.remove('light-mode');
        if (save) localStorage.setItem('studybox_theme', 'dark');
        document.getElementById('btn-theme-dark')?.classList.add('active');
        document.getElementById('btn-theme-light')?.classList.remove('active');
    }
    if (save) {
        if (document.getElementById('report-page').style.display === 'flex') renderReport();
        FileStorage.scheduleSave();
        if (mc) setTimeout(() => { mc.scrollTop = scrollPos; }, 10);
    }
}

function saveTimerSettings() {
    const durSelect = document.getElementById('setting-default-duration');
    const brkInput = document.getElementById('setting-default-break');
    if (durSelect) defaultTimerMinutes = parseInt(durSelect.value);
    if (brkInput) defaultBreakMinutes = parseInt(brkInput.value) || 0;
    localStorage.setItem('studybox_default_duration', defaultTimerMinutes);
    localStorage.setItem('studybox_default_break', defaultBreakMinutes);
    if (!isTimerRunning && timerMode !== 'Break') {
        totalDuration = defaultTimerMinutes * 60; timeLeft = totalDuration; timerWallClockStart = null;
        updateActivePresetPill(); updateTimerDisplay(); saveTimerState();
    }
    showToast(t('settingsSaved'));
    FileStorage.scheduleSave();
}

function savePlannerSettings() {
    const view = document.getElementById('setting-default-view').value;
    const grade = document.getElementById('setting-default-grade').value;
    localStorage.setItem('studybox_default_view', view);
    localStorage.setItem('studybox_default_grade', grade);
    showToast(t('settingsSaved'));
    FileStorage.scheduleSave();
}

function saveNotificationSettings() {
    const enabled = document.getElementById('notif-toggle').checked;
    localStorage.setItem('studybox_notifications', enabled ? '1' : '0');
    showToast(t('settingsSaved'));
    FileStorage.scheduleSave();
}

function saveUsername() {
    const val = document.getElementById('settings-username').value.trim();
    localStorage.setItem('studybox_username', val);
    showToast(t('usernameSaved'));
    FileStorage.scheduleSave();
}

function handleUsernameKeyPress(event) {
    if (event.key === 'Enter') { saveUsername(); event.target.blur(); }
}

function changeLanguage(lang) {
    localStorage.setItem('studybox_lang', lang);
    currentLang = lang;
    if (lang === 'fa') {
        document.getElementById('btn-lang-fa').classList.add('active');
        document.getElementById('btn-lang-en').classList.remove('active');
    } else {
        document.getElementById('btn-lang-en').classList.add('active');
        document.getElementById('btn-lang-fa').classList.remove('active');
    }
    applyLanguage(lang);
    showToast(lang === 'fa' ? 'زبان به فارسی تغییر کرد' : 'Language changed to English');
    FileStorage.scheduleSave();
}

function applyLanguage(lang) {
    const mc = document.querySelector('.main-content');
    const scrollPos = mc ? mc.scrollTop : 0;

    if (lang === 'fa') document.body.classList.add('rtl');
    else document.body.classList.remove('rtl');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang][key]) el.innerText = TRANSLATIONS[lang][key];
    });

    const customSubjInput = document.getElementById('manual-subject-custom');
    if (customSubjInput) customSubjInput.placeholder = lang === 'fa' ? 'درس دلخواه...' : 'Type custom subject...';
    const slotCustomSubj = document.getElementById('slot-subject-custom');
    if (slotCustomSubj) slotCustomSubj.placeholder = lang === 'fa' ? 'درس دلخواه...' : 'Type custom subject...';
    const topicInput = document.getElementById('manual-topic');
    if (topicInput) topicInput.placeholder = lang === 'fa' ? 'مبحث (مثلا مشتق)' : 'Topic (e.g. Calculus)';
    const slotTopic = document.getElementById('slot-topic');
    if (slotTopic) slotTopic.placeholder = lang === 'fa' ? 'مبحث (مثلا مشتق)' : 'e.g. Calculus';
    const slotBreak = document.getElementById('slot-break');
    if (slotBreak) slotBreak.placeholder = lang === 'fa' ? 'مثلا ۱۵' : 'e.g. 15';
    const usernameInput = document.getElementById('settings-username');
    if (usernameInput) usernameInput.placeholder = lang === 'fa' ? 'مثلا علی' : 'e.g. Ali';
    
    const manSessionSubjCustom = document.getElementById('manual-session-subject-custom');
    if (manSessionSubjCustom) manSessionSubjCustom.placeholder = lang === 'fa' ? 'درس دلخواه...' : 'Type custom subject...';
    const editSessionSubjCustom = document.getElementById('edit-session-subject-custom');
    if (editSessionSubjCustom) editSessionSubjCustom.placeholder = lang === 'fa' ? 'درس دلخواه...' : 'Type custom subject...';
    
    const goalTitleInput = document.getElementById('goal-title');
    if (goalTitleInput) goalTitleInput.placeholder = lang === 'fa' ? 'مثلا ۲۰ ساعت مطالعه زیست' : 'e.g. Study 20 hours of Biology';

    updateManualSubjects();
    if (document.getElementById('slot-modal').classList.contains('active')) {
        updateSubjectsDropdown();
        const id = document.getElementById('slot-id').value;
        document.getElementById('modal-title').innerText = id ? (lang === 'fa' ? "ویرایش اسلات" : "Edit Slot") : t('addSlot');
    }
    renderAll();
    renderGoals();
    if (currentTab === 'leaderboard' && typeof renderLeaderboard === 'function') renderLeaderboard();
    if (document.getElementById('report-page').style.display === 'flex') renderReport();
    updateTimerDisplay();
    updateDate();
    updateMotivationQuote();
    if (window.lucide) lucide.createIcons();
    updateStorageUI();

    if (mc) setTimeout(() => { mc.scrollTop = scrollPos; }, 10);
}

function exportBackup() {
    try {
        const data = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('studybox_')) data[key] = localStorage.getItem(key);
        }
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `StudyBox_Backup_${getLocalDateStr()}.json`;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast(t('backupDone'));
    } catch (e) { showToast(t('backupError'), 'error'); }
}

function triggerImport() { document.getElementById('import-file-input').click(); }

function handleImportFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = '';
    
    showConfirm(t('importData'), "اطلاعات فایل بکاپ با اطلاعات فعلی ترکیب می‌شود (هیچ چیز پاک نمی‌شود). ادامه می‌دهید؟", () => {
        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (!data || typeof data !== 'object') throw new Error('Invalid data');

                Object.keys(data).forEach(key => {
                    if (key.startsWith('studybox_') && typeof data[key] === 'string' && 
                        !['studybox_data_v3', 'studybox_sessions', 'studybox_goals'].includes(key)) {
                        localStorage.setItem(key, data[key]);
                    }
                });

                if (data.studybox_data_v3) {
                    const existing = JSON.parse(localStorage.getItem('studybox_data_v3') || '[]');
                    const backup = JSON.parse(data.studybox_data_v3);
                    const merged = [...existing];
                    backup.forEach(b => { if (!merged.find(m => m.id === b.id)) merged.push(b); });
                    localStorage.setItem('studybox_data_v3', JSON.stringify(merged));
                }

                if (data.studybox_sessions) {
                    const existing = JSON.parse(localStorage.getItem('studybox_sessions') || '[]');
                    const backup = JSON.parse(data.studybox_sessions);
                    const merged = [...existing];
                    backup.forEach(b => { if (!merged.find(m => m.id === b.id)) merged.push(b); });
                    localStorage.setItem('studybox_sessions', JSON.stringify(merged));
                }

                if (data.studybox_goals) {
                    const existing = JSON.parse(localStorage.getItem('studybox_goals') || '[]');
                    const backup = JSON.parse(data.studybox_goals);
                    const merged = [...existing];
                    backup.forEach(b => { if (!merged.find(m => m.id === b.id)) merged.push(b); });
                    localStorage.setItem('studybox_goals', JSON.stringify(merged));
                }

                loadData();
                renderAll();
                renderGoals();
                if (document.getElementById('report-page').style.display === 'flex') renderReport();

                // نجات فایل و جلوگیری از پاک شدن
                if (FileStorage.isLinked) {
                    FileStorage._lastSavedData = null;
                    await FileStorage.saveAll();
                }
                showToast("اطلاعات با موفقیت بازیابی شد! (هیچ فایلی پاک نشد)");
            } catch (err) { 
                showToast('خطا در خواندن فایل بکاپ', 'error'); 
            }
        };
        reader.readAsText(file);
    });
}

// --- GOALS LOGIC (ENHANCED) ---

function getSubjectsForGrade(grade) {
    if (!grade) return [];
    const gd = SUBJECTS_DATA[grade];
    let allSubjects = [];
    
    // برای همه رشته‌ها درس‌ها رو جمع میکنیم (چون در اهداف معمولا نمیخوایم محدود به رشته باشیم)
    for (const track in gd) {
        if (Array.isArray(gd[track])) {
            allSubjects.push(...gd[track]);
        } else {
            allSubjects.push(...Object.values(gd[track]).flat());
        }
    }
    // حذف تکراری ها
    return allSubjects.filter((v, i, a) => a.findIndex(t => t.en === v.en) === i);
}

function updateGoalSubjects() {
    const select = document.getElementById('goal-subject');
    if (!select) return;
    const grade = document.getElementById('goal-grade')?.value || '10th';
    const currentVal = select.value;

    // همیشه گزینه "همه دروس" رو داشته باشه
    select.innerHTML = `<option value="All" data-i18n="allSubjects">${t('allSubjects')}</option>`;

    let allSubjects = [];
    
    // اگه پایه "همه" انتخاب شده بود، درس‌های همه پایه‌ها رو قاطی کن
    if (grade === 'All') {
        for (const g in SUBJECTS_DATA) {
            const list = Array.isArray(SUBJECTS_DATA[g]) ? SUBJECTS_DATA[g] : Object.values(SUBJECTS_DATA[g]).flat();
            allSubjects.push(...list);
        }
    } else {
        // در غیر این صورت فقط درس‌های همون پایه رو بیار
        allSubjects = getSubjectsForGrade(grade);
    }

    // حذف دروس تکراری با استفاده از متد فیلتر
    const uniqueSubjects = allSubjects.filter((v, i, a) => a.findIndex(t => (t.en === v.en)) === i);

    uniqueSubjects.forEach(sub => {
        const opt = document.createElement('option');
        opt.value = sub.en;
        opt.textContent = currentLang === 'fa' ? sub.fa : sub.en;
        select.appendChild(opt);
    });

    if (currentVal && select.querySelector(`option[value="${currentVal}"]`)) {
        select.value = currentVal;
    } else {
        select.value = 'All';
    }
}
function handleGoalDurationChange() {
    const dur = document.getElementById('goal-duration').value;
    const startVal = document.getElementById('goal-start-date').value;
    const endInput = document.getElementById('goal-end-date');
    
    if (dur === 'custom') {
        endInput.disabled = false;
        return;
    }
    endInput.disabled = true;
    if (!startVal) return;
    
    const startD = parseLocalDate(startVal);
    // مثلا اگر یک هفته انتخاب شده، ۷ روز از تاریخ شروع بهش اضافه میشه
    startD.setDate(startD.getDate() + parseInt(dur) - 1); 
    endInput.value = getLocalDateStr(startD);
}
function openGoalModal(id = null) {
    document.getElementById('goal-id').value = id || '';
    document.getElementById('goal-title').value = '';

    const defaultGrade = localStorage.getItem('studybox_default_grade') || '10th';
    const gradeEl = document.getElementById('goal-grade');
    if (gradeEl) gradeEl.value = defaultGrade;
    updateGoalSubjects();
    document.getElementById('goal-subject').value = 'All';

    // مقادیر پیش‌فرض تاریخ
    const today = getLocalDateStr();
    document.getElementById('goal-start-date').value = today;
    document.getElementById('goal-duration').value = '30';
    
    if (id) {
        const goal = goals.find(g => g.id === id);
        if (goal) {
            document.getElementById('goal-title').value = goal.title;
            document.getElementById('goal-target').value = goal.target;
            
            if (goal.startDate) document.getElementById('goal-start-date').value = goal.startDate;
            if (goal.endDate) document.getElementById('goal-end-date').value = goal.endDate;
            if (goal.duration) {
                document.getElementById('goal-duration').value = goal.duration;
            } else {
                document.getElementById('goal-duration').value = 'custom';
            }
            
            if (gradeEl) gradeEl.value = goal.grade || defaultGrade;
            updateGoalSubjects();
            document.getElementById('goal-subject').value = goal.subject || 'All';
            selectGoalType(goal.type, false);
            document.getElementById('goal-modal-title').innerText = currentLang === 'fa' ? "ویرایش هدف" : "Edit Goal";
        }
    } else {
        document.getElementById('goal-target').value = 20;
        selectGoalType('Study', true);
        document.getElementById('goal-modal-title').innerText = t('addNewGoal');
    }

    handleGoalDurationChange(); // برای تنظیم خودکار تاریخ پایان
    document.getElementById('goal-modal').classList.add('active');
    if (window.lucide) lucide.createIcons();
    setTimeout(() => document.getElementById('goal-title').focus(), 100);
}

function closeGoalModal() {
    document.getElementById('goal-modal').classList.remove('active');
}

function selectGoalType(type, setDefaultTarget = true) {
    currentGoalType = type;
    document.querySelectorAll('.goal-type-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-type') === type);
    });
    if (setDefaultTarget) {
        const target = document.getElementById('goal-target');
        if (type === 'Study')          { target.value = 20;  target.step = 1;  }
        else if (type === 'Exercises') { target.value = 100; target.step = 10; }
        else                            { target.value = 30;  target.step = 1;  }
    }
}

function saveGoal() {
    const id = document.getElementById('goal-id').value;
    const title = document.getElementById('goal-title').value.trim();
    const target = parseFloat(document.getElementById('goal-target').value);
    const startDate = document.getElementById('goal-start-date').value;
    const endDate = document.getElementById('goal-end-date').value;
    const duration = document.getElementById('goal-duration').value;
    const subject = document.getElementById('goal-subject').value;
    const grade = document.getElementById('goal-grade')?.value || '10th';

    if (!title) return showToast(t('goalTitleEmpty'), 'error');
    if (isNaN(target) || target <= 0) return showToast('Target must be greater than 0', 'error');
    if (!startDate || !endDate) return showToast('Please select dates', 'error');

    if (id) {
        const index = goals.findIndex(g => g.id === id);
        if (index !== -1) {
            Object.assign(goals[index], { title, type: currentGoalType, target, startDate, endDate, duration, subject, grade });
            const current = calculateGoalProgress(goals[index]);
            if (current < target && goals[index].completed) {
                goals[index].completed = false;
                goals[index].completedAt = null;
                sessionStorage.removeItem('celebrated_' + goals[index].id);
            }
        }
    } else {
        goals.push({
            id: Date.now().toString(), title, type: currentGoalType, target,
            startDate, endDate, duration, subject, grade, createdAt: getLocalDateStr(),
            completed: false, completedAt: null
        });
    }

    saveGoals();
    renderGoals();
    closeGoalModal();
    showToast(t('goalSaved'));
}

function deleteGoal(id) {
    showConfirm(t('deleteItem'), t('deleteConfirm'), () => {
        goals = goals.filter(g => g.id !== id);
        sessionStorage.removeItem('celebrated_' + id);
        saveGoals();
        renderGoals();
        showToast(t('goalDeleted'));
    });
}

function calculateGoalProgress(goal) {
    let filtered = sessions;
    
    // فیلتر زمانی (فقط داده‌های بین تاریخ شروع تا پایان)
    if (goal.startDate) {
        filtered = filtered.filter(s => s.date >= goal.startDate);
    }
    if (goal.endDate) {
        filtered = filtered.filter(s => s.date <= goal.endDate);
    }
    
    // فیلتر درس
    if (goal.subject && goal.subject !== 'All') {
        filtered = filtered.filter(s => s.subject === goal.subject);
    }
    
    // فیلتر پایه (اگر All بود، همه پایه‌ها حساب بشن)
    if (goal.grade && goal.grade !== 'All') {
        filtered = filtered.filter(s => (s.grade || '') === goal.grade);
    }

    if (goal.type === 'Study')     return filtered.reduce((s, x) => s + x.duration, 0) / 3600;
    if (goal.type === 'Exercises') return filtered.reduce((s, x) => s + (x.exerciseCount || 0), 0);
    if (goal.type === 'Sessions')  return filtered.length;
    return 0;
}

function getDeadlineInfo(deadlineStr) {
    if (!deadlineStr) return { text: '', cls: '', days: null };
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dl = parseLocalDate(deadlineStr); dl.setHours(0, 0, 0, 0);
    const days = Math.round((dl - today) / 86400000);
    const fa = currentLang === 'fa';
    if (days < 0)   return { text: fa ? `${Math.abs(days)} روز گذشته` : `${Math.abs(days)}d overdue`, cls: 'overdue', days };
    if (days === 0) return { text: fa ? 'امروز' : 'Due today', cls: 'urgent', days };
    if (days <= 3)  return { text: fa ? `${days} روز مانده` : `${days}d left`, cls: 'urgent', days };
    return { text: fa ? `${days} روز مانده` : `${days}d left`, cls: '', days };
}

function getGoalSubjectDisplay(goal) {
    if (!goal.subject || goal.subject === 'All') return t('allSubjects');
    for (const g in SUBJECTS_DATA) {
        const list = Array.isArray(SUBJECTS_DATA[g]) ? SUBJECTS_DATA[g] : Object.values(SUBJECTS_DATA[g]).flat();
        const found = list.find(x => x.en === goal.subject);
        if (found) return currentLang === 'fa' ? found.fa : found.en;
    }
    return goal.subject;
}

function processGoalCompletion() {
    let changed = false;
    goals.forEach(g => {
        const current = calculateGoalProgress(g);
        g.currentValue = current;
        const was = !!g.completed;
        const now = current >= g.target;
        if (!was && now) {
            g.completed = true;
            g.completedAt = new Date().toISOString();
            changed = true;
            if (!sessionStorage.getItem('celebrated_' + g.id)) {
                sessionStorage.setItem('celebrated_' + g.id, '1');
                celebrateGoal(g);
            }
        } else if (was && !now) {
            g.completed = false;
            g.completedAt = null;
            sessionStorage.removeItem('celebrated_' + g.id);
            changed = true;
        }
    });
    if (changed) saveGoals();
}

function renderGoals() {
    const grid = document.getElementById('goals-grid');
    const emptyState = document.getElementById('goals-empty-state');
    const statsText = document.getElementById('goals-stats-text');
    if (!grid || !emptyState || !statsText) return;

    processGoalCompletion();

    if (goals.length === 0) {
        grid.innerHTML = '';
        grid.style.display = 'none';
        emptyState.style.display = 'flex';
        statsText.innerText = `0 ${t('activeGoals')} · 0 ${t('completed')}`;
        return;
    }

    grid.style.display = 'grid';
    emptyState.style.display = 'none';
    grid.innerHTML = '';

    const sorted = [...goals].sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        if (a.deadline && b.deadline) return a.deadline.localeCompare(b.deadline);
        if (a.deadline) return -1;
        if (b.deadline) return 1;
        return 0;
    });

    let completedCount = 0;

    sorted.forEach(g => {
        const current = g.currentValue || 0;
        const percent = Math.min(100, Math.round((current / g.target) * 100));
        if (g.completed) completedCount++;

        const typeLabel = g.type === 'Study' ? t('studyHours')
                        : g.type === 'Exercises' ? t('exercises') : t('sessions');
        const typeIcon = g.type === 'Study' ? 'clock'
                       : g.type === 'Exercises' ? 'pencil' : 'calendar';
        const typeClass = g.type.toLowerCase();
                let currentStr = g.type === 'Study' ? current.toFixed(1) : Math.round(current);
        let targetStr = g.target;
        if (currentLang === 'fa') {
            currentStr = toPersianDigits(currentStr);
            targetStr = toPersianDigits(targetStr);
        }
        const subjectName = getGoalSubjectDisplay(g);
        const dlInfo = getDeadlineInfo(g.endDate || g.deadline);

        let unit = '';
        if (g.type === 'Study')          unit = currentLang === 'fa' ? 'ساعت' : 'hrs';
        else if (g.type === 'Exercises') unit = currentLang === 'fa' ? 'تمرین' : 'ex';
        else                              unit = currentLang === 'fa' ? 'جلسه' : 'sess';

        let statusBadge = '';
        if (g.completed) {
            statusBadge = `<div class="goal-status-badge completed"><i data-lucide="check"></i> ${t('completed')}</div>`;
        } else if (dlInfo.cls === 'overdue') {
            statusBadge = `<div class="goal-status-badge overdue"><i data-lucide="alert-triangle"></i> ${currentLang === 'fa' ? 'دیرکرد' : 'Overdue'}</div>`;
        }

        const card = document.createElement('div');
        card.className = `goal-card ${g.completed ? 'completed' : ''} ${dlInfo.cls === 'overdue' && !g.completed ? 'overdue' : ''}`;
        card.setAttribute('data-goal-id', g.id);

                   card.innerHTML = `
            <div class="goal-header">
                <div class="goal-icon-wrapper ${typeClass}">
                    <i data-lucide="${typeIcon}"></i>
                </div>
                <div class="goal-titles">
                    <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 4px;">
                        <div class="goal-title" style="margin-bottom: 0;">${escapeHTML(g.title)}</div>
                        ${statusBadge}
                    </div>
                    <div class="goal-meta">
                        <span class="goal-meta-badge">${typeLabel}</span>
                        <span class="goal-meta-badge">${escapeHTML(subjectName)}</span>
                    </div>
                </div>
                <div class="goal-actions">
                    ${!g.completed ? `
                        <button class="goal-action-btn" onclick="openGoalModal('${g.id}')" title="Edit">
                            <i data-lucide="pencil"></i>
                        </button>` : ''}
                    <button class="goal-action-btn delete" onclick="deleteGoal('${g.id}')" title="Delete">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            </div>
            <div class="goal-progress-section">
                <div class="goal-progress-header">
                    <span class="goal-progress-label">${currentLang === 'fa' ? 'پیشرفت' : 'Progress'}</span>
                    <span class="goal-progress-value">${percent}%</span>
                </div>
                <div class="goal-progress-bar">
                    <div class="goal-progress-fill" data-target-width="${percent}%" style="width: 0%;"></div>
                </div>
            </div>
            <div class="goal-stats-row">
                <div class="goal-stat">
                    <i data-lucide="trending-up"></i>
                      <span>${currentStr} / ${targetStr} ${unit}</span>
                </div>
                ${(g.startDate && g.endDate) ? `
                <div class="goal-stat deadline ${dlInfo.cls}" title="${formatDisplayDate(g.startDate, 'chip')} - ${formatDisplayDate(g.endDate, 'chip')}">
                    <i data-lucide="calendar"></i>
                    <span>${dlInfo.text}</span>
                </div>` : (g.deadline ? `
                <div class="goal-stat deadline ${dlInfo.cls}">
                    <i data-lucide="clock"></i>
                    <span>${dlInfo.text}</span>
                </div>` : '')}
            </div>
        `;
        grid.appendChild(card);
    });

    requestAnimationFrame(() => {
        grid.querySelectorAll('.goal-progress-fill').forEach(el => {
            const target = el.getAttribute('data-target-width');
            if (target) el.style.width = target;
        });
    });

    statsText.innerText = `${goals.length - completedCount} ${t('activeGoals')} · ${completedCount} ${t('completed')}`;
    if (window.lucide) lucide.createIcons();
}

function updateGoalsProgress() {
    processGoalCompletion();
    if (currentTab === 'goals') renderGoals();
}

function celebrateGoal(goal) {
    showToast(`🎯 ${goal.title} — ${t('completed')}!`);
    if (typeof showConfetti === 'function') {
        showConfetti();
    }
}
// --- EDIT SESSION LOGIC ---
function openEditSessionModal(id) {
    const session = sessions.find(s => s.id === id);
    if (!session) return;
    
    document.getElementById('edit-session-id').value = id;
    
    const gradeSelect = document.getElementById('edit-session-grade');
    if (gradeSelect) gradeSelect.value = session.grade || '10th';
    
    updateEditSessionSubjects(session.subject);
    document.getElementById('edit-session-topic').value = session.topic || '';
    
    document.getElementById('edit-session-modal').classList.add('active');
    if (window.lucide) lucide.createIcons();
}

function updateEditSessionSubjects(selectedValue = null) {
    const select = document.getElementById('edit-session-subject');
    if (!select) return;
    const grade = document.getElementById('edit-session-grade').value;
    const currentVal = selectedValue || select.value;
    
    select.innerHTML = '';
    if (grade === '12th') {
        const genGroup = document.createElement('optgroup'); genGroup.label = currentLang === 'fa' ? "عمومی" : "General";
        SUBJECTS_DATA["12th"]["General"].forEach(sub => { genGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; });
        select.appendChild(genGroup);
        const specGroup = document.createElement('optgroup'); specGroup.label = currentLang === 'fa' ? "اختصاصی" : "Specialized";
        SUBJECTS_DATA["12th"]["Specialized"].forEach(sub => { specGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; });
        select.appendChild(specGroup);
    } else {
        SUBJECTS_DATA[grade].forEach(sub => { select.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; });
    }
    select.innerHTML += `<option value="custom" style="color: var(--accent-blue); font-weight: bold;">+ ${currentLang === 'fa' ? 'درس دلخواه' : 'Custom Subject'}</option>`;
    
    if (currentVal && select.querySelector(`option[value="${currentVal}"]`)) {
        select.value = currentVal;
    } else {
        select.value = 'custom';
        const customInput = document.getElementById('edit-session-subject-custom');
        if (customInput) customInput.value = currentVal || '';
    }
    
    toggleEditSessionCustomSubject();
}

function toggleEditSessionCustomSubject() {
    const select = document.getElementById('edit-session-subject');
    const customInput = document.getElementById('edit-session-subject-custom');
    if (select && customInput) {
        if (select.value === 'custom') {
            customInput.style.display = 'block';
        } else {
            customInput.style.display = 'none';
        }
    }
}

function saveEditedSession() {
    const id = document.getElementById('edit-session-id').value;
    const session = sessions.find(s => s.id === id);
    if (!session) return;

    const grade = document.getElementById('edit-session-grade').value;
    let subject = document.getElementById('edit-session-subject').value;
    if (subject === 'custom') {
        subject = document.getElementById('edit-session-subject-custom').value.trim();
        if (!subject) return showToast(t('errorEmptyCustom'), 'error');
    }
    const topic = document.getElementById('edit-session-topic').value.trim();

    session.grade = grade;
    session.subject = subject;
    session.topic = topic;

    closeEditSessionModal(); // اول مودال رو میبندیم تا اتو سیو انجام بشه
    saveSessions();          
    renderSessions();
    updateGoalsProgress();
    
    if (document.getElementById('report-page').style.display === 'flex') {
        renderReport();
    }
    
    showToast(t('sessionUpdated'));
}

function closeEditSessionModal() {
    document.getElementById('edit-session-modal').classList.remove('active');
}

    // --- MANUAL SESSION LOGIC ---
function openManualSessionModal() {
    document.getElementById('manual-session-date').value = getLocalDateStr();
        // مخفی کردن پایه برای غیر دوازدهمی ها در ثبت دستی
    const msGradeSelect = document.getElementById('manual-session-grade');
    if (msGradeSelect) {
        if (userGrade === '12th') {
            msGradeSelect.parentElement.style.display = 'block';
            msGradeSelect.value = userGrade;
        } else {
            msGradeSelect.parentElement.style.display = 'none';
        }
    }
    document.getElementById('manual-session-grade').value = localStorage.getItem('studybox_default_grade') || '10th';
    document.getElementById('manual-session-topic').value = '';
    document.getElementById('manual-session-exercises').value = 0;
    
    const now = new Date();
    const start = new Date(now.getTime() - 45*60000); 
    document.getElementById('manual-session-start').value = start.toTimeString().slice(0,5);
    document.getElementById('manual-session-end').value = now.toTimeString().slice(0,5);
    
    updateManualSessionSubjects();
    document.getElementById('manual-session-modal').classList.add('active');
    if (window.lucide) lucide.createIcons();
}

function closeManualSessionModal() {
    document.getElementById('manual-session-modal').classList.remove('active');
}

function updateManualSessionSubjects() {
    const select = document.getElementById('manual-session-subject');
    if (!select) return;
    const grade = document.getElementById('manual-session-grade').value;
    const track = document.getElementById('manual-session-track') ? document.getElementById('manual-session-track').value : 'science';
    
    select.innerHTML = '';
    const trackData = SUBJECTS_DATA[grade][track];

    if (grade === '12th') {
        const genGroup = document.createElement('optgroup'); 
        genGroup.label = currentLang === 'fa' ? "عمومی" : "General";
        trackData["General"].forEach(sub => { 
            genGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
        select.appendChild(genGroup);
        
        const specGroup = document.createElement('optgroup'); 
        specGroup.label = currentLang === 'fa' ? "اختصاصی" : "Specialized";
        trackData["Specialized"].forEach(sub => { 
            specGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
        select.appendChild(specGroup);
    } else {
        trackData.forEach(sub => { 
            select.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
    }
    
    select.innerHTML += `<option value="custom" style="color: var(--accent-blue); font-weight: bold;">+ ${currentLang === 'fa' ? 'درس دلخواه' : 'Custom Subject'}</option>`;
    toggleManualSessionCustomSubject();
}

function toggleManualSessionCustomSubject() {
    const select = document.getElementById('manual-session-subject');
    const customInput = document.getElementById('manual-session-subject-custom');
    if (select.value === 'custom') { customInput.style.display = 'block'; customInput.focus(); }
    else { customInput.style.display = 'none'; customInput.value = ''; }
}

function saveManualSession() {
    const date = document.getElementById('manual-session-date').value;
    if (!date) return showToast('Please select a date', 'error');
    
    const grade = document.getElementById('manual-session-grade').value;
    let subject = document.getElementById('manual-session-subject').value;
    if (subject === 'custom') {
        subject = document.getElementById('manual-session-subject-custom').value.trim();
        if (!subject) return showToast(t('errorEmptyCustom'), 'error');
    }
    const topic = document.getElementById('manual-session-topic').value.trim();
    const start = document.getElementById('manual-session-start').value;
    const end = document.getElementById('manual-session-end').value;
    if (!start || !end) return showToast('Please enter start and end time', 'error');
    
    const startMins = timeToMins(start);
    const endMins = timeToMins(end);
    if (endMins <= startMins) return showToast(t('errorTime'), 'error');
    
    const duration = (endMins - startMins) * 60;
    const exerciseCount = parseInt(document.getElementById('manual-session-exercises').value) || 0;

    if (!subjectColorMap[subject]) {
        subjectColorMap[subject] = SUBJECT_COLORS[Math.floor(Math.random() * SUBJECT_COLORS.length)];
        localStorage.setItem('studybox_subject_colors', JSON.stringify(subjectColorMap));
    }

    const newSession = {
        id: Date.now().toString(),
        date: date,
        subject: subject,
        grade: grade,
        topic: topic,
        duration: duration,
        startTimeStr: start,
        endTimeStr: end,
        exerciseCount: exerciseCount
    };

    sessions.push(newSession);
    closeManualSessionModal(); // اول مودال رو می بندیم
    saveSessions();            // بعد سیو می کنیم تا اتو سیو اجرا بشه
    
    const list = document.getElementById('sessions-list');
    if (list) {
        const emptyMsg = list.querySelector('p');
        if (emptyMsg) emptyMsg.remove();
        list.prepend(createSessionCard(newSession));
        if (window.lucide) lucide.createIcons();
    }
    
    updateGoalsProgress();
    
    if (document.getElementById('report-page').style.display === 'flex') {
        if (currentReportDate !== date) currentReportDate = date;
        renderReport();
    }
    setTimeout(checkLevelUp, 800);
    showToast(t('sessionUpdated'));
}

// --- CLASS LOG LOGIC ---
function openClassLogModal(slotId) {
    const s = slots.find(x => x.id === slotId);
    if (!s) return;
    
    document.getElementById('class-log-id').value = slotId;
    document.getElementById('class-log-subject').innerText = s.subject;
    document.getElementById('class-log-time').innerText = `${s.start} - ${s.end} (${s.grade || ''})`;
    document.getElementById('class-log-exercises').value = 0;
    
    document.getElementById('class-log-modal').classList.add('active');
    document.getElementById('class-log-exercises').focus();
    if (window.lucide) lucide.createIcons();
}

function closeClassLogModal() {
    document.getElementById('class-log-modal').classList.remove('active');
}

function saveClassLog() {
    const slotId = document.getElementById('class-log-id').value;
    const s = slots.find(x => x.id === slotId);
    if (!s) return;
    
    const exerciseCount = parseInt(document.getElementById('class-log-exercises').value) || 0;
    const [startH, startM] = s.start.split(':').map(Number);
    const [endH, endM] = s.end.split(':').map(Number);
    const duration = ((endH * 60 + endM) - (startH * 60 + startM)) * 60;
    const todayStr = getLocalDateStr();

    const newSession = {
        id: Date.now().toString(),
        slotId: s.id,
        date: todayStr,
        subject: s.subject,
        grade: s.grade || '',
        topic: s.topic || '',
        duration: duration,
        startTimeStr: s.start,
        endTimeStr: s.end,
        exerciseCount: exerciseCount
    };

    sessions.push(newSession);
    closeClassLogModal(); // اول مودال رو ببند
    saveSessions();       // بعد سیو کن
    
    renderDaily(); 
    const list = document.getElementById('sessions-list');
    if (list) {
        const emptyMsg = list.querySelector('p');
        if (emptyMsg) emptyMsg.remove();
        list.prepend(createSessionCard(newSession));
        if (window.lucide) lucide.createIcons();
    }
    
    updateGoalsProgress(); 
    if (document.getElementById('report-page').style.display === 'flex') {
        currentReportDate = todayStr;
        renderReport();
    }
    setTimeout(checkLevelUp, 800)
    showToast(t('classesChecked'));
}

function updateEditSessionSubjects(selectedValue = null) {
    const select = document.getElementById('edit-session-subject');
    if (!select) return;
    const grade = document.getElementById('edit-session-grade').value;
    const track = document.getElementById('edit-session-track') ? document.getElementById('edit-session-track').value : 'science';
    const currentVal = selectedValue || select.value;
    
    select.innerHTML = '';
    const trackData = SUBJECTS_DATA[grade][track];

    if (grade === '12th') {
        const genGroup = document.createElement('optgroup'); 
        genGroup.label = currentLang === 'fa' ? "عمومی" : "General";
        trackData["General"].forEach(sub => { 
            genGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
        select.appendChild(genGroup);
        
        const specGroup = document.createElement('optgroup'); 
        specGroup.label = currentLang === 'fa' ? "اختصاصی" : "Specialized";
        trackData["Specialized"].forEach(sub => { 
            specGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
        select.appendChild(specGroup);
    } else {
        trackData.forEach(sub => { 
            select.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
    }
    
    select.innerHTML += `<option value="custom" style="color: var(--accent-blue); font-weight: bold;">+ ${currentLang === 'fa' ? 'درس دلخواه' : 'Custom Subject'}</option>`;
    
    if (currentVal && select.querySelector(`option[value="${currentVal}"]`)) {
        select.value = currentVal;
    } else {
        select.value = 'custom';
        document.getElementById('edit-session-subject-custom').value = currentVal || '';
    }
    toggleEditSessionCustomSubject();
}

function toggleEditSessionCustomSubject() {
    const select = document.getElementById('edit-session-subject');
    const customInput = document.getElementById('edit-session-subject-custom');
    if (select.value === 'custom') {
        customInput.style.display = 'block';
    } else {
        customInput.style.display = 'none';
    }
}

function saveEditedSession() {
    const id = document.getElementById('edit-session-id').value;
    const session = sessions.find(s => s.id === id);
    if (!session) return;

    const grade = document.getElementById('edit-session-grade').value;
    let subject = document.getElementById('edit-session-subject').value;
    if (subject === 'custom') {
        subject = document.getElementById('edit-session-subject-custom').value.trim();
        if (!subject) return showToast(t('errorEmptyCustom'), 'error');
    }
    const topic = document.getElementById('edit-session-topic').value.trim();

    session.grade = grade;
    session.subject = subject;
    session.topic = topic;

    closeEditSessionModal(); // مودال اول بسته میشه
    saveSessions();          // بعد سیو میشه تا اتو سیو فایل انجام بشه
    renderSessions();
    updateGoalsProgress();
    
    if (document.getElementById('report-page').style.display === 'flex') {
        renderReport();
    }
    
    showToast(t('sessionUpdated'));
}

function closeEditSessionModal() {
    document.getElementById('edit-session-modal').classList.remove('active');
}

// --- DYNAMIC SUBJECT DROPDOWN (TIMER) ---
function updateManualSubjects() {
    const select = document.getElementById('manual-subject');
    if (!select) return;
    
    const currentVal = select.value;
    // استفاده از متغیرهای سراسری که از تنظیمات خونده میشن
    let activeGrade = userGrade || '10th';
    let activeTrack = userTrack || 'science';
    
    select.innerHTML = '';
    let trackData = SUBJECTS_DATA[activeGrade] ? SUBJECTS_DATA[activeGrade][activeTrack] : null;

    // اگر رشته پیدا نشد، اولین رشته موجود رو انتخاب کن
    if (!trackData && SUBJECTS_DATA[activeGrade]) {
        const firstTrack = Object.keys(SUBJECTS_DATA[activeGrade])[0];
        trackData = SUBJECTS_DATA[activeGrade][firstTrack];
    }

    if (!trackData) {
        select.innerHTML = `<option value="custom">Custom Subject</option>`;
        return;
    }

    if (activeGrade === '12th') {
        const genGroup = document.createElement('optgroup'); 
        genGroup.label = currentLang === 'fa' ? "عمومی" : "General";
        trackData["General"].forEach(sub => { 
            genGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
        select.appendChild(genGroup);
        
        const specGroup = document.createElement('optgroup'); 
        specGroup.label = currentLang === 'fa' ? "اختصاصی" : "Specialized";
        trackData["Specialized"].forEach(sub => { 
            specGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
        select.appendChild(specGroup);
    } else {
        trackData.forEach(sub => { 
            select.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
    }
    
    select.innerHTML += `<option value="custom" style="color: var(--accent-blue); font-weight: bold;">+ ${currentLang === 'fa' ? 'درس دلخواه' : 'Custom Subject'}</option>`;
    
    if (currentVal && select.querySelector(`option[value="${currentVal}"]`)) {
        select.value = currentVal;
    } else {
        select.value = 'custom'; // یا اولین گزینه
    }
    
    toggleManualCustomSubject(); 
    if(typeof updateTimerDisplay === 'function') updateTimerDisplay();
}
function toggleManualCustomSubject() {
    const select = document.getElementById('manual-subject');
    const customInput = document.getElementById('manual-subject-custom');
    if (select.value === 'custom') { customInput.style.display = 'block'; customInput.focus(); }
    else { customInput.style.display = 'none'; customInput.value = ''; }
}

// --- PLANNER LOGIC ---
function populateTimeDropdowns() {
    const hoursHtml = Array.from({length: 24}, (_, i) => {
        const val = i.toString().padStart(2, '0');
        return `<div class="select-option" onclick="selectTimeVal('${val}', this)">${val}</div>`;
    }).join('');
    const minsHtml = Array.from({length: 60}, (_, i) => {
        const val = i.toString().padStart(2, '0');
        return `<div class="select-option" onclick="selectTimeVal('${val}', this)">${val}</div>`;
    }).join('');
    document.querySelectorAll('.select-options').forEach(el => {
        const parentId = el.parentElement.id;
        if (parentId.includes('-h-')) el.innerHTML = hoursHtml;
        if (parentId.includes('-m-')) el.innerHTML = minsHtml;
    });
}

function toggleDropdown(id, event) {
    event.stopPropagation();
    const el = document.getElementById(id);
    const isActive = el.querySelector('.select-options').classList.contains('active');
    document.querySelectorAll('.select-options').forEach(opt => opt.classList.remove('active'));
    if (!isActive) el.querySelector('.select-options').classList.add('active');
}

function selectTimeVal(val, element) {
    const dropdown = element.closest('.custom-select');
    dropdown.querySelector('.selected-text').innerText = val;
    dropdown.querySelector('.select-options').classList.remove('active');
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select')) document.querySelectorAll('.select-options').forEach(opt => opt.classList.remove('active'));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
        document.querySelectorAll('.select-options').forEach(o => o.classList.remove('active'));
    }
});

function loadData() {
    const urlParams = new URLSearchParams(window.location.search);
    const studentParam = urlParams.get('student');
    const currentUser = JSON.parse(localStorage.getItem('studybox_current_user') || '{}');
    const allUsers = JSON.parse(localStorage.getItem('studybox_users') || '[]');

    let targetProfile = currentUser;

    if (studentParam && (currentUser.role === 'counselor' || currentUser.role === 'admin')) {
        activeDataUser = studentParam;
        targetProfile = allUsers.find(u => u.username === studentParam) || currentUser;
    } else if (currentUser.username) {
        activeDataUser = currentUser.username;
    } else {
        activeDataUser = 'default';
    }

    // 👇 استخراج پایه و رشته از پروفایل کاربر هدف
    userGrade = targetProfile.grade || localStorage.getItem('studybox_default_grade') || '10th';
    userTrack = targetProfile.track || localStorage.getItem('studybox_default_track') || 'science';

    try {
        const savedSlots = localStorage.getItem(`studybox_data_v3_${activeDataUser}`);
        if (savedSlots) { const p = JSON.parse(savedSlots); if (Array.isArray(p)) slots = p; }
        const savedSessions = localStorage.getItem(`studybox_sessions_${activeDataUser}`);
        if (savedSessions) { const p = JSON.parse(savedSessions); if (Array.isArray(p)) sessions = p; }
        const savedGoals = localStorage.getItem(`studybox_goals_${activeDataUser}`);
        if (savedGoals) { const p = JSON.parse(savedGoals); if (Array.isArray(p)) goals = p; }
    } catch (e) { slots = []; sessions = []; goals = []; }
    
    try {
        const savedPending = localStorage.getItem('studybox_pending_session');
        if (savedPending) {
            const parsedPending = JSON.parse(savedPending);
            if (parsedPending && parsedPending.id) {
                pendingSession = parsedPending;
                const exercisesModal = document.getElementById('exercises-modal');
                const exerciseInput = document.getElementById('exercise-count-input');
                if (exercisesModal && exerciseInput) {
                    exercisesModal.classList.add('active');
                    exerciseInput.value = 0;
                    exerciseInput.focus();
                    if (window.lucide) lucide.createIcons();
                }
            }
        }
    } catch (e) { localStorage.removeItem('studybox_pending_session'); }
}

function saveData() { 
    localStorage.setItem(`studybox_data_v3_${activeDataUser}`, JSON.stringify(slots)); 
    FileStorage.scheduleSave();
}
function saveSessions() { 
    localStorage.setItem(`studybox_sessions_${activeDataUser}`, JSON.stringify(sessions)); 
    FileStorage.scheduleSave();
}
function saveGoals() {
    localStorage.setItem(`studybox_goals_${activeDataUser}`, JSON.stringify(goals));
    FileStorage.scheduleSave();
}

function timeToMins(timeStr) {
    if (!timeStr) return 0;
    const parts = timeStr.split(':');
    if (parts.length !== 2) return 0;
    const [h, m] = parts.map(Number);
    return h * 60 + m;
}

function addMinutes(timeStr, minsToAdd) {
    let mins = timeToMins(timeStr) + minsToAdd;
    let h = Math.floor(mins / 60) % 24;
    let m = mins % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

function hasOverlap(day, startMins, endMins, excludeId) {
    return slots.some(s => {
        if (s.day !== day) return false;
        if (s.id === excludeId) return false;
        if (excludeId && s.parentId === excludeId) return false;
        const sStart = timeToMins(s.start);
        const sEnd = timeToMins(s.end);
        return startMins < sEnd && endMins > sStart;
    });
}

function updateDate() {
    const now = new Date();
    const dateEl = document.getElementById('current-date');
    if (dateEl) dateEl.innerText = formatDisplayDate(now, 'header'); // 👈 تغییر کرد
    const map = { 6: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 };
    currentDayIndex = map[now.getDay()];
}

function switchTab(tabName, element) {
    const previousTab = currentTab;
    currentTab = tabName;
    localStorage.setItem('studybox_current_tab', currentTab);
    
    if (previousTab === 'settings' && tabName !== 'settings' && FileStorage.isLinked) {
        FileStorage.saveAll();
    }

    document.querySelectorAll('.nav-item, .settings').forEach(el => el.classList.remove('active'));
    if (element) element.classList.add('active');
    document.getElementById('planner-header').style.display = 'none';
    document.getElementById('timer-header').style.display = 'none';
    document.getElementById('report-header').style.display = 'none';
    document.getElementById('league-header').style.display = 'none';
        document.getElementById('leaderboard-header').style.display = 'none';
    document.getElementById('goals-header').style.display = 'none';
    document.getElementById('settings-header').style.display = 'none';
    document.getElementById('archive-header').style.display = 'none'; // 👈 این خط اضافه شود
    document.querySelectorAll('.page-container').forEach(el => el.style.display = 'none');

    if (tabName === 'planner') {
        document.getElementById('planner-header').style.display = 'flex';
        document.getElementById('planner-page').style.display = 'flex';
        renderAll();
    } else if (tabName === 'timer') {
        document.getElementById('timer-header').style.display = 'flex';
        document.getElementById('timer-page').style.display = 'flex';
        populateTimerLinkSelect();
        updateTimerDisplay();
    } else if (tabName === 'report') {
        document.getElementById('report-header').style.display = 'flex';
        document.getElementById('report-page').style.display = 'flex';
        renderReport();
    } else if (tabName === 'goals') {
        document.getElementById('goals-header').style.display = 'flex';
        document.getElementById('goals-page').style.display = 'flex';
        renderGoals();
        } else if (tabName === 'league') {
        document.getElementById('league-header').style.display = 'flex';
        document.getElementById('league-page').style.display = 'flex';
        renderLeague();
    } else if (tabName === 'leaderboard') {
        document.getElementById('leaderboard-header').style.display = 'flex';
        document.getElementById('leaderboard-page').style.display = 'flex';
        if (typeof renderLeaderboard === 'function') renderLeaderboard();
    } else if (tabName === 'archive') { // 👈 این بلاک کامل اضافه شود
        document.getElementById('archive-header').style.display = 'flex';
        document.getElementById('archive-page').style.display = 'flex';
        initArchive(); // مقداردهی اولیه تقویم
    } else if (tabName === 'settings') {
        document.getElementById('settings-header').style.display = 'flex';
        document.getElementById('settings-page').style.display = 'flex';
        updateStorageUI();
    }
    if (window.lucide) lucide.createIcons();
}

function toggleView(mode) {
    document.querySelectorAll('.toggle-btn').forEach(btn => btn.classList.remove('active'));
    const daily = document.getElementById('daily-view');
    const weekly = document.getElementById('weekly-view');
    const container = document.getElementById('views-container');
    
    container.classList.remove('view-both', 'view-single');

    if (mode === 'daily') {
        document.getElementById('btn-daily').classList.add('active');
        daily.style.display = 'flex'; 
        weekly.style.display = 'none'; 
        container.style.flexDirection = 'column';
        container.classList.add('view-single');
    } else if (mode === 'weekly') {
        document.getElementById('btn-weekly').classList.add('active');
        daily.style.display = 'none'; 
        weekly.style.display = 'flex'; 
        container.style.flexDirection = 'column';
        container.classList.add('view-single');
    } else if (mode === 'both') {
        document.getElementById('btn-both').classList.add('active');
        daily.style.display = 'flex'; 
        weekly.style.display = 'flex'; 
        container.style.flexDirection = 'row';
        container.classList.add('view-both');
    }
    if (window.lucide) lucide.createIcons();
}

function toggleCompletedSessions() {
    isSessionsCollapsed = !isSessionsCollapsed;
    localStorage.setItem('studybox_sessions_collapsed', isSessionsCollapsed ? '1' : '0');
    const header = document.querySelector('.collapsible-header');
    const list = document.getElementById('sessions-list');
    if (isSessionsCollapsed) { header.classList.add('collapsed'); list.style.display = 'none'; }
    else { header.classList.remove('collapsed'); list.style.display = 'flex'; }
}

function restoreSessionsCollapsed() {
    isSessionsCollapsed = localStorage.getItem('studybox_sessions_collapsed') === '1';
    const header = document.querySelector('.collapsible-header');
    const list = document.getElementById('sessions-list');
    if (!header || !list) return;
    if (isSessionsCollapsed) { header.classList.add('collapsed'); list.style.display = 'none'; }
    else { header.classList.remove('collapsed'); list.style.display = 'flex'; }
}

function renderColors() {
    const container = document.getElementById('color-palette');
    if (!container) return;
    container.innerHTML = '';
    SUBJECT_COLORS.forEach(color => {
        const el = document.createElement('div');
        el.className = `color-option ${color === selectedColor ? 'selected' : ''}`;
        el.style.backgroundColor = color;
        el.onclick = () => {
            selectedColor = color; renderColors();
            const select = document.getElementById('slot-subject-select');
            const customInput = document.getElementById('slot-subject-custom');
            let subjectName = select.value === 'custom' ? customInput.value.trim() : select.value;
            if (subjectName) { 
                subjectColorMap[subjectName] = color; 
                localStorage.setItem('studybox_subject_colors', JSON.stringify(subjectColorMap)); 
            }
        };
        container.appendChild(el);
    });
}
// =========================================
// MISSING SLOT FUNCTIONS (Fixing the errors)
// =========================================

function updateSubjectsDropdown() {
    const select = document.getElementById('slot-subject-select');
    if (!select) return;
    
    select.innerHTML = '';
    const gradeSelect = document.getElementById('slot-grade');
    
    let activeGrade = gradeSelect ? gradeSelect.value : (userGrade || '10th');
    let activeTrack = userTrack || 'science';

    let trackData = SUBJECTS_DATA[activeGrade] ? SUBJECTS_DATA[activeGrade][activeTrack] : null;

    if (!trackData && SUBJECTS_DATA[activeGrade]) {
        const firstTrack = Object.keys(SUBJECTS_DATA[activeGrade])[0];
        trackData = SUBJECTS_DATA[activeGrade][firstTrack];
    }

    if (!trackData) {
        select.innerHTML = `<option value="custom">Custom Subject</option>`;
        return;
    }

    if (activeGrade === '12th') {
        const genGroup = document.createElement('optgroup'); 
        genGroup.label = currentLang === 'fa' ? "عمومی" : "General";
        trackData["General"].forEach(sub => { 
            genGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
        select.appendChild(genGroup);
        
        const specGroup = document.createElement('optgroup'); 
        specGroup.label = currentLang === 'fa' ? "اختصاصی" : "Specialized";
        trackData["Specialized"].forEach(sub => { 
            specGroup.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
        select.appendChild(specGroup);
    } else {
        trackData.forEach(sub => { 
            select.innerHTML += `<option value="${sub.en}">${currentLang === 'fa' ? sub.fa : sub.en}</option>`; 
        });
    }
    
    select.innerHTML += `<option value="custom" style="color: var(--accent-blue); font-weight: bold;">+ ${currentLang === 'fa' ? 'درس دلخواه' : 'Custom Subject'}</option>`;
}
function onSubjectChange() {
    const select = document.getElementById('slot-subject-select');
    const customInput = document.getElementById('slot-subject-custom');
    
    if (select.value === 'custom') {
        customInput.style.display = 'block';
        customInput.focus();
    } else {
        customInput.style.display = 'none';
        customInput.value = '';
        updateColorFromSubject(); // رنگ رو آپدیت کن
    }
}

function updateColorFromSubject() {
    const select = document.getElementById('slot-subject-select');
    if (!select) return;
    
    let subjectName = select.value;
    if (subjectName === 'custom') {
        subjectName = document.getElementById('slot-subject-custom').value.trim();
    }
    
    // اگر این درس از قبل رنگ داشت، همون رنگ رو انتخاب کن
    if (subjectName && subjectColorMap[subjectName]) {
        selectedColor = subjectColorMap[subjectName];
        renderColors(); // دایره‌های رنگ رو دوباره رسم کن تا رنگ جدید انتخاب بشه
    }
}
function toggleTypeFields() {
    const typeElement = document.getElementById('slot-type');
    if (!typeElement) return;
    const type = typeElement.value;
    
    const timeGroup = document.getElementById('time-inputs-group');
    const breakGroup = document.getElementById('auto-break-group');
    const studyGroup = document.getElementById('study-target-group');

    if (type === 'Class') {
        if (timeGroup) timeGroup.style.display = 'flex';
        if (breakGroup) breakGroup.style.display = 'flex';
        if (studyGroup) studyGroup.style.display = 'none';
    } else {
        // حالت Study
        if (timeGroup) timeGroup.style.display = 'none';
        if (breakGroup) breakGroup.style.display = 'none';
        if (studyGroup) studyGroup.style.display = 'flex';
    }
}
function toggleTypeFields() {
    const typeElement = document.getElementById('slot-type');
    if (!typeElement) return;
    const type = typeElement.value;
    
    const timeGroup = document.getElementById('time-inputs-group');
    const breakGroup = document.getElementById('auto-break-group');
    const studyGroup = document.getElementById('study-target-group');

    if (type === 'Class') {
        if (timeGroup) timeGroup.style.display = 'flex';
        if (breakGroup) breakGroup.style.display = 'flex';
        if (studyGroup) studyGroup.style.display = 'none';
    } else {
        if (timeGroup) timeGroup.style.display = 'none';
        if (breakGroup) breakGroup.style.display = 'none';
        if (studyGroup) studyGroup.style.display = 'flex';
    }
}
function openModal(id = null) {
    document.getElementById('slot-modal').classList.add('active');
    document.getElementById('slot-id').value = id || '';
    
    const gradeTrackRow = document.getElementById('slot-grade-track-row');
    
    if (userGrade === '12th') {
        if (gradeTrackRow) gradeTrackRow.style.display = 'flex';
        document.getElementById('slot-grade').value = userGrade;
    } else {
        if (gradeTrackRow) gradeTrackRow.style.display = 'none';
    }

    if (id) {
        const s = slots.find(x => x.id === id);
        if (s) {
            document.getElementById('slot-day').value = s.day;
            if (userGrade === '12th' && s.grade) {
                document.getElementById('slot-grade').value = s.grade;
            }
            updateSubjectsDropdown(); 
            const select = document.getElementById('slot-subject-select');
            const customInput = document.getElementById('slot-subject-custom');
            let isFound = false;
            
            if (s.type === 'Break') {
                select.value = 'custom';
                customInput.style.display = 'none';
                customInput.value = '';
            } else {
                for (let i = 0; i < select.options.length; i++) {
                    if (select.options[i].value === s.subject) { select.value = s.subject; isFound = true; break; }
                }
                if (!isFound) { select.value = 'custom'; customInput.style.display = 'block'; customInput.value = s.subject; }
                else customInput.style.display = 'none';
            }
            
            if (s.type === 'Class') {
                const [startH, startM] = s.start.split(':'); const [endH, endM] = s.end.split(':');
                document.querySelector('#start-h-dropdown .selected-text').innerText = startH;
                document.querySelector('#start-m-dropdown .selected-text').innerText = startM;
                document.querySelector('#end-h-dropdown .selected-text').innerText = endH;
                document.querySelector('#end-m-dropdown .selected-text').innerText = endM;
            } else if (s.type === 'Study') {
                document.getElementById('slot-suggested-h').value = Math.floor((s.suggestedTime || 0) / 60);
                document.getElementById('slot-suggested-m').value = (s.suggestedTime || 0) % 60;
                document.getElementById('slot-suggested-ex').value = s.suggestedExercises || 0;
            }

            document.getElementById('slot-topic').value = s.topic || '';
            document.getElementById('slot-type').value = s.type;
            document.getElementById('slot-break').value = s.autoBreakMins || 0;
            selectedColor = s.color;
            document.getElementById('modal-title').innerText = currentLang === 'fa' ? "ویرایش اسلات" : "Edit Slot";
        }
    } else {
        document.getElementById('slot-day').value = currentDayIndex;
        document.querySelector('#start-h-dropdown .selected-text').innerText = "09";
        document.querySelector('#start-m-dropdown .selected-text').innerText = "00";
        document.querySelector('#end-h-dropdown .selected-text').innerText = "10";
        document.querySelector('#end-m-dropdown .selected-text').innerText = "00";
        
        updateSubjectsDropdown(); 

        document.getElementById('slot-topic').value = '';
        document.getElementById('slot-type').value = 'Study';
        document.getElementById('slot-break').value = defaultBreakMinutes;
        document.getElementById('slot-suggested-h').value = 1;
        document.getElementById('slot-suggested-m').value = 0;
        document.getElementById('slot-suggested-ex').value = 0;
        document.getElementById('modal-title').innerText = currentLang === 'fa' ? "افزودن اسلات" : "Add Slot";
    }
    
    renderColors(); // 👈 این خط پالت رنگ ها رو رسم میکنه
    toggleTypeFields(); 
    if (window.lucide) lucide.createIcons();
}


function closeModal() { document.getElementById('slot-modal').classList.remove('active'); }

function saveSlot() {
    try {
        let id = document.getElementById('slot-id').value;
        const day = parseInt(document.getElementById('slot-day').value);
        const type = document.getElementById('slot-type').value;
        
        let start = "", end = "", autoBreak = 0;
        let suggestedTime = 0, suggestedExercises = 0;
        
        // 👇 گرفتن پایه و رشته از منو (اگر باز بود) یا از پروفایل 👇
        const gradeSelect = document.getElementById('slot-grade');
        const trackSelect = document.getElementById('slot-track');
        let grade = gradeSelect ? gradeSelect.value : userGrade;
        let track = trackSelect ? trackSelect.value : userTrack;

        let subject = "", topic = "";

        subject = document.getElementById('slot-subject-select').value;
        if (subject === 'custom') {
            subject = document.getElementById('slot-subject-custom').value.trim();
            if (!subject) return showToast(t('errorEmptyCustom'), "error");
        }
        topic = document.getElementById('slot-topic').value.trim();

        // ... (بقیه کدهای مربوط به زمان و تداخل بدون تغییر) ...
        if (type === 'Class') {
            start = `${document.querySelector('#start-h-dropdown .selected-text').innerText.trim()}:${document.querySelector('#start-m-dropdown .selected-text').innerText.trim()}`;
            end = `${document.querySelector('#end-h-dropdown .selected-text').innerText.trim()}:${document.querySelector('#end-m-dropdown .selected-text').innerText.trim()}`;
            autoBreak = parseInt(document.getElementById('slot-break').value) || 0;

            const startMins = timeToMins(start);
            const endMins = timeToMins(end);
            if (endMins <= startMins) return showToast(t('errorTime'), "error");
            if (hasOverlap(day, startMins, endMins, id || null)) return showToast(t('overlapError'), "error");
        } else {
            const h = parseInt(document.getElementById('slot-suggested-h').value) || 0;
            const m = parseInt(document.getElementById('slot-suggested-m').value) || 0;
            suggestedTime = (h * 60) + m; 
            suggestedExercises = parseInt(document.getElementById('slot-suggested-ex').value) || 0;
            start = "00:00"; end = "00:00";
        }

        // 👇 ذخیره track در دیتابیس اسلات 👇
        const slotData = { 
            id: id || Date.now().toString(), 
            day, start, end, subject, grade, track, topic, type, 
            color: selectedColor, autoBreakMins: autoBreak,
            suggestedTime, suggestedExercises 
        };

        if (id) {
            const index = slots.findIndex(s => s.id === id);
            if (index !== -1) {
                slots[index] = slotData;
                slots = slots.filter(s => s.parentId !== id);
            }
        } else {
            slots.push(slotData);
        }
        
        closeModal(); 
        saveData(); 
        renderDaily(); 
        renderWeekly(); 
        showToast(t('slotSaved'));
    } catch (error) { 
        console.error(error); 
    }
}
function deleteSlot(id) {
    showConfirm(t('deleteItem'), t('deleteConfirm'), () => {
        slots = slots.filter(s => s.id !== id && s.parentId !== id);
        saveData(); 
        
        // فقط تقویم روزانه و هفتگی رو آپدیت کن
        renderDaily(); 
        renderWeekly(); 
        
        showToast(t('slotDeleted'));
    });
}

function deleteSession(id) {
    showConfirm(t('deleteItem'), t('deleteConfirm'), () => {
        sessions = sessions.filter(s => s.id !== id);
        saveSessions(); 
        
        // پیدا کردن همون کارت و حذف نرم اون
        const cardToRemove = document.querySelector(`.session-card[data-id="${id}"]`);
        if (cardToRemove) {
            cardToRemove.style.transition = 'all 0.3s ease';
            cardToRemove.style.opacity = '0';
            cardToRemove.style.transform = 'translateX(20px)'; // حرکت به سمت راست
            setTimeout(() => {
                cardToRemove.remove();
                // اگه لیست خالی شد، پیام "جلسه‌ای ثبت نشده" رو نشون بده
                if (sessions.filter(s => s.date === getLocalDateStr()).length === 0) {
                    renderSessions();
                }
            }, 300);
        } else {
            renderSessions(); // پشتیبان (اگه کارت پیدا نشد)
        }

        renderDaily(); 
        updateGoalsProgress(); 
        if (document.getElementById('report-page').style.display === 'flex') renderReport();
        showToast(t('sessionDeleted'));
    });
}

function renderAll() { renderDaily(); renderWeekly(); renderSessions(); if (window.lucide) lucide.createIcons(); }

function renderDaily() {
    const list = document.getElementById('daily-list'); 
    if (!list) return;
    list.innerHTML = '';
    
    // مرتب‌سازی: کلاس‌ها بر اساس ساعت، درس‌ها بر اساس ترتیب اضافه شدن
    const todaySlots = slots.filter(s => s.day === currentDayIndex).sort((a, b) => {
        if (a.start && b.start && a.start !== '00:00' && b.start !== '00:00') {
            return timeToMins(a.start) - timeToMins(b.start);
        }
        return 0; 
    });

    if (todaySlots.length === 0) {
        list.innerHTML = `
            <div class="empty-state-glass">
                <i data-lucide="coffee"></i>
                <h3>${currentLang === 'fa' ? 'وقت آزاد!' : 'Free Time!'}</h3>
                <p>${currentLang === 'fa' ? 'برنامه‌ای برای این روز نداری. وقت آزادت رو غنیمت بشمار یا یه برنامه جدید اضافه کن!' : 'No slots for this day. Enjoy your free time or add a new one!'}</p>
                <button class="btn-primary" onclick="openModal()" type="button" style="position: relative; z-index: 2;">
                    <i data-lucide="plus"></i> ${currentLang === 'fa' ? 'افزودن برنامه' : 'Add Slot'}
                </button>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }
    
    const todayStr = getLocalDateStr();

    todaySlots.forEach(s => {
        const div = document.createElement('div'); 
        div.className = 'slot-card';
        
        let checkIcon = '';
        let actionBtns = `<div class="actions">`;
        
        // منطق دکمه تیک
        if (s.type === 'Class') {
            const isLogged = sessions.some(sess => sess.slotId === s.id && sess.date === todayStr);
            if (isLogged) {
                checkIcon = `<i data-lucide="check-circle-2" style="color: var(--success-green); opacity: 1; cursor: default;" title="Logged"></i>`;
            } else {
                checkIcon = `<i data-lucide="circle" onclick="openClassLogModal('${escapeHTML(s.id)}')" style="color: var(--accent-blue);" title="Log Class"></i>`;
            }
        } else if (s.type === 'Study') {
            const isStudyLogged = sessions.some(sess => sess.slotId === s.id && sess.date === todayStr);
            if (isStudyLogged) {
                checkIcon = `<i data-lucide="check-circle-2" style="color: var(--success-green); opacity: 1; cursor: default;" title="Completed"></i>`;
            } else {
                // دکمه دایره برای تکمیل درس شخصی (که در مرحله بعد به مودال ثبت وصل میشه)
                checkIcon = `<i data-lucide="circle" onclick="openStudyLogModal('${escapeHTML(s.id)}')" style="color: var(--accent-blue);" title="Complete Task"></i>`;
            }
        }
        
        actionBtns += `${checkIcon}`;
        actionBtns += `<i data-lucide="pencil" onclick="openModal('${escapeHTML(s.id)}')"></i>`;
        actionBtns += `<i data-lucide="trash-2" onclick="deleteSlot('${escapeHTML(s.id)}')"></i></div>`;

        let metaText = []; 
        if (s.grade) metaText.push(s.grade); 
        if (s.topic) metaText.push(s.topic);
        const metaStr = metaText.join(' • ');
        
        let timeDisplay = "";
        let typeText = "";
        
        if (s.type === 'Study') {
            typeText = t('study');
            const h = Math.floor((s.suggestedTime || 0) / 60);
            const m = (s.suggestedTime || 0) % 60;
            let timeStr = h > 0 ? `${h}${currentLang === 'fa' ? ' ساعت' : 'h '}` : '';
            if (m > 0) timeStr += `${m}${currentLang === 'fa' ? ' دقیقه' : 'm'}`;
            if (h === 0 && m === 0) timeStr = currentLang === 'fa' ? "بدون زمان" : "No time";
            
            const exCount = currentLang === 'fa' ? toPersianDigits(s.suggestedExercises || 0) : (s.suggestedExercises || 0);
            
            // قرار دادن زمان و تست در دو خط با عرض ثابت (140px)
            timeDisplay = `
                <span class="time" style="width: 140px; display: flex; flex-direction: column; gap: 4px; font-family: 'Vazirmatn', sans-serif; font-size: 13px; line-height: 1.3;">
                    <span style="color: var(--text-main);">⏱️ ${timeStr}</span>
                    <span style="color: var(--accent-blue); font-size: 12px; font-weight: 600;">📝 ${exCount} ${t('exercises')}</span>
                </span>`;
        } else {
            typeText = t('class');
            // برای کلاس‌ها هم عرض رو دقیقا 140px گذاشتم تا با بقیه هم‌تراز بشه
            timeDisplay = `<span class="time" style="width: 140px;">${escapeHTML(s.start)} – ${escapeHTML(s.end)}</span>`;
        }

        div.innerHTML = `
            ${timeDisplay}
            <span class="dot" style="background: ${escapeHTML(s.color)}; color: ${escapeHTML(s.color)};"></span>
            <div class="subject-wrapper"><span class="subject">${escapeHTML(s.subject)}</span>${metaStr ? `<span class="meta">${escapeHTML(metaStr)}</span>` : ''}</div>
            <span class="type-badge type-${escapeHTML(s.type.toLowerCase())}">${typeText}</span>
            ${actionBtns}`;
            
        list.appendChild(div);
    });
    
    if (window.lucide) lucide.createIcons();
}
function openStudyLogModal(slotId) {
    const s = slots.find(x => x.id === slotId);
    if (!s) return;
    
    document.getElementById('study-log-id').value = slotId;
    document.getElementById('study-log-subject').innerText = s.subject;
    
    const h = Math.floor((s.suggestedTime || 0) / 60);
    const m = (s.suggestedTime || 0) % 60;
    let targetStr = h > 0 ? `${h}h ` : '';
    if (m > 0) targetStr += `${m}m`;
    if (h === 0 && m === 0) targetStr = "No target";
    
    document.getElementById('study-log-target').innerText = `Target: ${targetStr} | ${s.suggestedExercises || 0} exercises`;
    
    document.getElementById('study-log-h').value = h;
    document.getElementById('study-log-m').value = m;
    document.getElementById('study-log-ex').value = s.suggestedExercises || 0;
    
    document.getElementById('study-log-modal').classList.add('active');
    if (window.lucide) lucide.createIcons();
}

function closeStudyLogModal() {
    document.getElementById('study-log-modal').classList.remove('active');
}

function saveStudyLog() {
    try {
        const slotId = document.getElementById('study-log-id').value;
        const s = slots.find(x => x.id === slotId);
        if (!s) return;
        
        const h = parseInt(document.getElementById('study-log-h').value) || 0;
        const m = parseInt(document.getElementById('study-log-m').value) || 0;
        const actualDurationMins = (h * 60) + m;
        const actualExercises = parseInt(document.getElementById('study-log-ex').value) || 0;
        
        if (actualDurationMins === 0 && actualExercises === 0) {
            return showToast(currentLang === 'fa' ? 'زمان یا تست را وارد کنید' : 'Please enter time or exercises', 'error');
        }

        const now = new Date();
        const startTime = new Date(now.getTime() - (actualDurationMins * 60000));

        const newSession = {
            id: Date.now().toString(),
            slotId: s.id,
            date: getLocalDateStr(),
            subject: s.subject,
            grade: s.grade || '',
            topic: s.topic || '',
            duration: actualDurationMins * 60,
            startTimeStr: formatTimeStr(startTime),
            endTimeStr: formatTimeStr(now),
            exerciseCount: actualExercises,
            suggestedTime: s.suggestedTime || 0,
            suggestedExercises: s.suggestedExercises || 0
        };

        sessions.push(newSession);
        closeStudyLogModal(); 
        saveSessions();       
        
        renderDaily(); 
        renderSessions(); 
        updateGoalsProgress(); 
        
        if (document.getElementById('report-page').style.display === 'flex') {
            currentReportDate = getLocalDateStr();
            renderReport();
        }
        
        setTimeout(checkLevelUp, 800);
        showToast(t('sessionComplete') || 'Great job!');
        showConfetti();
    } catch (error) {
        console.error("خطا در ذخیره جلسه:", error);
    }
}
function createSessionCard(s) {
    const div = document.createElement('div'); 
    div.className = 'session-card';
    div.setAttribute('data-id', s.id);
    
    let metaText = []; 
    if (s.grade) metaText.push(s.grade); 
    if (s.topic) metaText.push(s.topic);
    const metaStr = metaText.length > 0 ? metaText.join(' • ') : '';
    
    // --- محاسبه زمان و فلش ---
    let durationArrow = '';
    if (s.suggestedTime && s.suggestedTime > 0) {
        const actualMins = s.duration / 60;
        if (actualMins > s.suggestedTime) {
            durationArrow = `<i data-lucide="arrow-up" style="color: var(--success-green); width: 14px; height: 14px;" title="More than target"></i>`;
        } else if (actualMins < s.suggestedTime) {
            durationArrow = `<i data-lucide="arrow-down" style="color: var(--danger-red); width: 14px; height: 14px;" title="Less than target"></i>`;
        } else {
            durationArrow = `<span style="color: var(--text-muted); font-size: 12px; font-weight: bold;">-</span>`;
        }
    }
    
    // --- محاسبه تست و فلش ---
    let exHtml = '';
    let exCount = s.exerciseCount || 0;
    let suggestedEx = s.suggestedExercises || 0;
    
    if (s.exerciseCount !== undefined || suggestedEx > 0) {
        let exArrow = '';
        if (suggestedEx > 0) {
            if (exCount > suggestedEx) {
                exArrow = `<i data-lucide="arrow-up" style="color: var(--success-green); width: 14px; height: 14px;" title="More than target"></i>`;
            } else if (exCount < suggestedEx) {
                exArrow = `<i data-lucide="arrow-down" style="color: var(--danger-red); width: 14px; height: 14px;" title="Less than target"></i>`;
            } else {
                exArrow = `<span style="color: var(--text-muted); font-size: 12px; font-weight: bold;">-</span>`;
            }
        }
        
        const exCountStr = currentLang === 'fa' ? toPersianDigits(exCount) : exCount;
        exHtml = `
            <div style="flex: 1; display: flex; justify-content: flex-start; align-items: center; gap: 4px; color: var(--accent-blue); font-weight: 700; font-family: 'JetBrains Mono', monospace;">
                <span>📝 ${exCountStr}T</span>
                <div style="width: 16px; display: flex; justify-content: center;">
                    ${exArrow}
                </div>
            </div>
        `;
    }
    
    div.innerHTML = `
        <div class="session-info">
            <span class="title">${escapeHTML(s.subject)}</span>
            <span class="time-range">${escapeHTML(s.startTimeStr)} - ${escapeHTML(s.endTimeStr)}</span>
            ${metaStr ? `<span class="meta">${escapeHTML(metaStr)}</span>` : ''}
        </div>
        
        <div style="display: flex; align-items: center; gap: 20px;">
            <div style="display: flex; align-items: center; width: 240px; height: 38px; background: rgba(0,0,0,0.15); border-radius: 10px; border: 1px solid var(--border-color); box-sizing: border-box; padding: 0 12px;">
                <div style="flex: 1; display: flex; justify-content: flex-end; align-items: center; gap: 6px; color: var(--success-green); font-weight: 700; font-family: 'JetBrains Mono', monospace;">
                    <span>+${formatDuration(s.duration)}</span>
                    <div style="width: 16px; display: flex; justify-content: center;">
                        ${durationArrow}
                    </div>
                </div>
                
                <div style="width: 1px; height: 18px; background: var(--border-color); margin: 0 12px;"></div>
                ${exHtml || '<div style="flex: 1;"></div>'}
            </div>
            
            <div class="session-actions" style="margin: 0;">
                <button type="button" onclick="openEditSessionModal('${s.id}')" style="background:none; border:none; padding:6px; cursor:pointer; display:flex; align-items:center; justify-content:center; color:var(--text-muted); transition:0.2s; border-radius:8px;" onmouseover="this.style.color='var(--accent-blue)'; this.style.background='rgba(56, 189, 248, 0.15)'" onmouseout="this.style.color='var(--text-muted)'; this.style.background='none'">
                    <i data-lucide="pencil" style="pointer-events: none;"></i>
                </button>
                <button type="button" onclick="deleteSession('${s.id}')" style="background:none; border:none; padding:6px; cursor:pointer; display:flex; align-items:center; justify-content:center; color:var(--text-muted); transition:0.2s; border-radius:8px;" onmouseover="this.style.color='var(--danger-red)'; this.style.background='rgba(248, 113, 113, 0.15)'" onmouseout="this.style.color='var(--text-muted)'; this.style.background='none'">
                    <i data-lucide="trash-2" style="pointer-events: none;"></i>
                </button>
            </div>
        </div>`;
    return div;
}
function renderSessions() {
    const list = document.getElementById('sessions-list'); 
    if (!list) return;
    list.innerHTML = '';
    
    const todayStr = getLocalDateStr();
    const todaySessions = sessions.filter(s => s.date === todayStr).sort((a, b) => timeToMins(b.endTimeStr) - timeToMins(a.endTimeStr));
    
    if (todaySessions.length === 0) {
        list.innerHTML = `
            <div class="empty-state-glass" style="padding: 30px 20px;">
                <i data-lucide="check-circle" style="width: 40px; height: 40px; color: var(--text-muted); filter: none;"></i>
                <p style="margin-bottom: 0;">${currentLang === 'fa' ? 'هنوز جلسه‌ای ثبت نکردی. با تایمر شروع کن!' : 'No sessions recorded yet today. Start with the timer!'}</p>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }
    
    todaySessions.forEach(s => {
        list.appendChild(createSessionCard(s));
    });
    if (window.lucide) lucide.createIcons();
}

function renderWeekly() {
    const grid = document.getElementById('weekly-grid'); grid.innerHTML = '';
    DAYS.forEach((dayName, index) => {
        const col = document.createElement('div');
        col.className = `day-column ${index === currentDayIndex ? 'active-day' : ''}`;
        
        col.onclick = () => {
            currentDayIndex = index;
            const container = document.getElementById('views-container');
            if (document.getElementById('weekly-view').style.display === 'flex' && document.getElementById('daily-view').style.display === 'none') {
                toggleView('both');
            }
            renderAll();
        };

        const daySlots = slots.filter(s => s.day === index && s.type !== 'Break').sort((a, b) => timeToMins(a.start) - timeToMins(b.start));
        let chips = '';
        daySlots.forEach(s => {
            const typeText = s.type === 'Study' ? t('study') : t('class');
            chips += `<div class="chip" style="border-left-color: ${escapeHTML(s.color)}; position: relative; cursor: pointer;" onclick="event.stopPropagation(); openModal('${escapeHTML(s.id)}')">
                        <span>${escapeHTML(s.start)}</span>
                        <div style="display:flex; justify-content:space-between; align-items:center; gap:4px;">
                            <span style="color:var(--text-main); font-size:13px; font-weight:600; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${escapeHTML(s.subject)}</span>
                            <div class="chip-actions" style="display:flex; align-items:center; gap:6px;">
                                <span class="type-badge type-${escapeHTML(s.type.toLowerCase())}" style="font-size:9px; padding:2px 4px; margin:0; border-radius:4px;">${typeText[0]}</span>
                                <i data-lucide="x" style="width:14px; height:14px; cursor:pointer; color:var(--text-muted); transition:0.2s;" onmouseover="this.style.color='#f87171'" onmouseout="this.style.color='var(--text-muted)'" onclick="event.stopPropagation(); deleteSlot('${escapeHTML(s.id)}')"></i>
                            </div>
                        </div>
                    </div>`;
        });
        const displayDay = currentLang === 'fa' ? DAYS_FA[index] : dayName;
        col.innerHTML = `<div class="day-header">${displayDay}</div>${chips}`;
        grid.appendChild(col);
    });
}

// =========================================
// REPORT LOGIC
// =========================================
function calculateStreak() {
    if (sessions.length === 0) return 0;
    const validDates = [...new Set(sessions.map(s => s.date))]
        .filter(d => d && typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d))
        .sort().reverse();
    if (validDates.length === 0) return 0;
    const today = getLocalDateStr();
    const yesterday = getLocalDateStr(new Date(Date.now() - 86400000));
    if (validDates[0] !== today && validDates[0] !== yesterday) return 0;
    const toUTC = (dStr) => {
        const [y, m, d] = dStr.split('-').map(Number);
        return Date.UTC(y, m - 1, d);
    };
    let streak = 1;
    let currentMs = toUTC(validDates[0]);
    for (let i = 1; i < validDates.length; i++) {
        const prevMs = toUTC(validDates[i]);
        const diffDays = Math.round((currentMs - prevMs) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) { streak++; currentMs = prevMs; }
        else break;
    }
    return streak;
}

function viewReport(dateStr) { currentReportDate = dateStr; renderReport(); }
function goToToday() { currentReportDate = getLocalDateStr(); renderReport(); }

function renderChart(mode = 'study') {
    const canvas = document.getElementById('activityChart');
    if (!canvas) return;
    
    requestAnimationFrame(() => {
        try {
            const ctx = canvas.getContext('2d');
            const labels = [];
            const dataPoints = [];
            const baseDate = parseLocalDate(currentReportDate);
            
            const dayOfWeek = baseDate.getDay();
            const diffToSat = (dayOfWeek + 1) % 7;
            const startDate = new Date(baseDate);
            startDate.setDate(baseDate.getDate() - diffToSat);

            // 👇 متغیرهای محاسبه میانگین (فقط برای روزهای گذشته) 👇
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            let totalSum = 0;
            let validDaysCount = 0;

            for (let i = 0; i < 7; i++) {
                const d = new Date(startDate);
                d.setDate(startDate.getDate() + i);
                d.setHours(0, 0, 0, 0); // صفر کردن ساعت برای مقایسه دقیق روزها
                const dateStr = getLocalDateStr(d);
                let label;
                if (currentLang === 'fa') label = d.toLocaleDateString('fa-IR', { weekday: 'short' });
                else label = d.toLocaleDateString('en-US', { weekday: 'short' });
                labels.push(label);
                
                const daySessions = sessions.filter(s => s.date === dateStr);
                let dayValue = 0;
                if (mode === 'study') {
                    const totalSecs = daySessions.reduce((sum, s) => sum + (s.duration || 0), 0);
                    dayValue = parseFloat((totalSecs / 3600).toFixed(1));
                } else {
                    dayValue = daySessions.reduce((sum, s) => sum + (s.exerciseCount || 0), 0);
                }
                dataPoints.push(dayValue);

                // فقط روزهایی رو حساب کن که از امروز نگذشتن (یعنی امروز یا قبلش)
                if (d <= today) {
                    totalSum += dayValue;
                    validDaysCount++;
                }
            }

            const averageValue = validDaysCount > 0 ? (totalSum / validDaysCount) : 0;

            // پاک کردن نمودار قبلی
            if (activityChartInstance) {
                activityChartInstance.destroy();
            }
            
            if (typeof Chart === 'undefined') return;
            
            const isLight = document.body.classList.contains('light-mode');
            const chartTextColor = isLight ? '#64748b' : '#8a9ab8';
            const gridColor = isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)';
            
            Chart.defaults.color = chartTextColor;
            Chart.defaults.font.family = currentLang === 'fa' ? "'Vazirmatn', sans-serif" : "'Inter', sans-serif";

            // 👇 ۱. پلاگین خط میانگین با طراحی جدید (باکس شیک) 👇
            const averageLinePlugin = {
                id: 'averageLine',
                afterDraw: (chart) => {
                    if (!chart.chartArea || validDaysCount === 0) return; // اگه روزی نگذشته بود خط نکش
                    const { ctx, chartArea: { top, bottom, left, right }, scales: { y } } = chart;

                    const yPos = y.getPixelForValue(averageValue);

                    ctx.save();
                    
                    // رسم خط نقطه‌چین
                    ctx.beginPath();
                    ctx.setLineDash([6, 6]);
                    ctx.moveTo(left, yPos);
                    ctx.lineTo(right, yPos);
                    ctx.lineWidth = 1.5;
                    ctx.strokeStyle = '#fbbf24'; 
                    ctx.stroke();

                    // آماده‌سازی متن
                    let valStr = averageValue.toFixed(1);
                    if (currentLang === 'fa') valStr = toPersianDigits(valStr);
                    const labelText = (currentLang === 'fa' ? 'میانگین: ' : 'Avg: ') + valStr;

                    // رسم باکس پشت متن (Pill)
                    ctx.font = 'bold 11px ' + (currentLang === 'fa' ? 'Vazirmatn, sans-serif' : 'Inter, sans-serif');
                    const textWidth = ctx.measureText(labelText).width;
                    const paddingX = 8;
                    const paddingY = 4;
                    const boxWidth = textWidth + (paddingX * 2);
                    const boxHeight = 20;
                    const boxX = right - boxWidth - 10; // فاصله از سمت راست
                    const boxY = yPos - (boxHeight / 2); // وسط چین کردن عمودی

                    // رنگ پس‌زمینه باکس بر اساس تم
                    ctx.fillStyle = isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.95)';
                    ctx.strokeStyle = '#fbbf24';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    if (ctx.roundRect) {
                        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 6); // گوشه‌های گرد
                    } else {
                        ctx.rect(boxX, boxY, boxWidth, boxHeight);
                    }
                    ctx.fill();
                    ctx.stroke();

                    // نوشتن متن داخل باکس
                    ctx.fillStyle = '#fbbf24';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(labelText, boxX + (boxWidth / 2), boxY + (boxHeight / 2) + 1);
                    
                    ctx.restore();
                }
            };

            // 👇 ۲. رسم نمودار و وصل کردن پلاگین 👇
            activityChartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: mode === 'study' ? t('studyHours') : t('exercises'),
                        data: dataPoints,
                        backgroundColor: function(context) {
                            const chart = context.chart;
                            const {ctx, chartArea} = chart;
                            if (!chartArea) return null;
                            const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                            if (mode === 'study') {
                                gradient.addColorStop(0, 'rgba(56, 189, 248, 1)');
                                gradient.addColorStop(1, 'rgba(56, 189, 248, 0.1)');
                            } else {
                                gradient.addColorStop(0, 'rgba(244, 114, 182, 1)');
                                gradient.addColorStop(1, 'rgba(244, 114, 182, 0.1)');
                            }
                            return gradient;
                        },
                        borderColor: mode === 'study' ? '#38bdf8' : '#f472b6',
                        borderWidth: 0,
                        borderRadius: { topLeft: 10, topRight: 10, bottomLeft: 4, bottomRight: 4 },
                        borderSkipped: false,
                        barPercentage: 0.5,
                        hoverBackgroundColor: mode === 'study' ? 'rgba(56, 189, 248, 1)' : 'rgba(244, 114, 182, 1)'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: { duration: 800, easing: 'easeOutQuart' },
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.9)',
                            titleColor: isLight ? '#0f172a' : '#fff',
                            bodyColor: isLight ? '#475569' : '#cbd5e1',
                            borderColor: isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)',
                            borderWidth: 1,
                            padding: 12,
                            cornerRadius: 12,
                            displayColors: false,
                            titleFont: { size: 14, family: 'Outfit', weight: 'bold' },
                            bodyFont: { size: 13, family: 'Inter, Vazirmatn' },
                            callbacks: {
                                label: function(context) {
                                    let label = context.dataset.label || '';
                                    if (label) label += ': ';
                                    const val = currentLang === 'fa' ? toPersianDigits(context.raw) : context.raw;
                                    if (mode === 'study') label += val + ' ' + (currentLang === 'fa' ? 'ساعت' : 'hours');
                                    else label += val + ' ' + (currentLang === 'fa' ? 'تمرین' : 'exercises');
                                    return label;
                                }
                            }
                        }
                    },
                    scales: {
                        y: { 
                            beginAtZero: true, 
                            border: { display: false },
                            grid: { color: gridColor, drawTicks: false, borderDash: [5, 5] }, 
                            ticks: { stepSize: mode === 'study' ? 1 : 5, padding: 10, callback: function(value) { return currentLang === 'fa' ? toPersianDigits(value) : value; } } 
                        },
                        x: { 
                            border: { display: false },
                            grid: { display: false },
                            ticks: { padding: 10 }
                        }
                    }
                },
                plugins: [averageLinePlugin]
            });
        } catch (error) {
            console.error("Chart Error:", error);
        }
    });
}
function updateChart(mode) {
    if (mode === 'study') {
        document.getElementById('btn-chart-study').classList.add('active');
        document.getElementById('btn-chart-exercises').classList.remove('active');
    } else {
        document.getElementById('btn-chart-exercises').classList.add('active');
        document.getElementById('btn-chart-study').classList.remove('active');
    }
    renderChart(mode);
}

function renderReport() {
    const todayStr = getLocalDateStr();
    const dateDisplay = document.getElementById('report-date-display');
    const backBtn = document.getElementById('btn-back-today');
    const tableTitle = document.getElementById('report-table-title');

    if (currentReportDate === todayStr) {
        dateDisplay.innerText = currentLang === 'fa' ? "امروز" : "Today";
        backBtn.style.display = 'none';
        tableTitle.innerText = t('todaysSessions');
    } else {
        const d = parseLocalDate(currentReportDate);
                dateDisplay.innerText = formatDisplayDate(d, 'full');
        backBtn.style.display = 'flex';
        tableTitle.innerText = t('pastSessions');
    }

        const currentSessions = sessions.filter(s => s.date === currentReportDate).sort((a, b) => timeToMins(a.startTimeStr) - timeToMins(b.startTimeStr));
    let totalStudySecs = 0;
    let totalExercises = 0;
    const tbody = document.getElementById('report-sessions-body');
    if (tbody) {
        tbody.innerHTML = '';
        if (currentSessions.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color: var(--text-muted); padding: 30px;">${currentLang === 'fa' ? 'هیچ جلسه‌ای برای این روز ثبت نشده.' : 'No sessions recorded for this day.'}</td></tr>`;
        } else {
            currentSessions.forEach(s => {
                totalStudySecs += s.duration;
                totalExercises += (s.exerciseCount || 0);
                const dotColor = subjectColorMap[s.subject] || '#38bdf8';
                                // پیدا کردن معنی فارسی درس برای جدول
                let displaySubject = s.subject;
                for (const grade in SUBJECTS_DATA) {
                    const list = Array.isArray(SUBJECTS_DATA[grade]) ? SUBJECTS_DATA[grade] : Object.values(SUBJECTS_DATA[grade]).flat();
                    const found = list.find(x => x.en === s.subject);
                    if (found) { displaySubject = currentLang === 'fa' ? found.fa : found.en; break; }
                }
                tbody.innerHTML += `
                    <tr>
                        <td>
    <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${escapeHTML(dotColor)}; margin-right:8px; box-shadow: 0 0 6px ${escapeHTML(dotColor)};"></span>
    <span style="cursor: pointer; border-bottom: 1px dashed var(--text-muted); transition: 0.2s;" 
          onmouseover="this.style.color='var(--accent-blue)'; this.style.borderColor='var(--accent-blue)'" 
          onmouseout="this.style.color='var(--text-main)'; this.style.borderColor='var(--text-muted)'" 
          onclick="openSessionDetailsModal('${s.id}')">
        ${escapeHTML(displaySubject)}
    </span>
</td>
                        <td>${escapeHTML(s.startTimeStr)}</td>
                        <td>${escapeHTML(s.endTimeStr)}</td>
                                                <td style="font-weight:600; color:#4ade80;">${formatDuration(s.duration)}</td>
                        <td style="font-weight:600;">${currentLang === 'fa' ? toPersianDigits(s.exerciseCount || 0) : (s.exerciseCount || 0)}</td>
                    </tr>`;
            });
        }
    }
    document.getElementById('stat-total-study').innerText = formatDuration(totalStudySecs);
    document.getElementById('stat-total-exercises').innerText = totalExercises;

    const d = parseLocalDate(currentReportDate);
    const map = { 6: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 };
    const reportDayIndex = map[d.getDay()];
    // محاسبه بهترین درس (بیشترین زمان مطالعه در این روز)
    let topSubject = '-';
    if (currentSessions.length > 0) {
        const subjectDurations = {};
        currentSessions.forEach(s => {
            subjectDurations[s.subject] = (subjectDurations[s.subject] || 0) + s.duration;
        });
        
        let maxDuration = 0;
        for (const [sub, dur] of Object.entries(subjectDurations)) {
            if (dur > maxDuration) {
                maxDuration = dur;
                topSubject = sub;
            }
        }
        
        // ترجمه اسم درس اگه فارسی بود
        for (const grade in SUBJECTS_DATA) {
            const list = Array.isArray(SUBJECTS_DATA[grade]) ? SUBJECTS_DATA[grade] : Object.values(SUBJECTS_DATA[grade]).flat();
            const found = list.find(x => x.en === topSubject);
            if (found) { topSubject = currentLang === 'fa' ? found.fa : found.en; break; }
        }
    }
    
    const topSubjectEl = document.getElementById('stat-top-subject');
    if (topSubjectEl) {
        topSubjectEl.innerText = topSubject;
        topSubjectEl.style.color = topSubject !== '-' ? 'var(--accent-amber)' : 'var(--text-main)';
    }
    document.getElementById('streak-count').innerText = calculateStreak();

    const isStudyActive = document.getElementById('btn-chart-study').classList.contains('active');
    renderChart(isStudyActive ? 'study' : 'exercises');

    const chipsContainer = document.getElementById('prev-reports-chips');
    if (chipsContainer) {
        chipsContainer.innerHTML = '';
        
        // 1. محاسبه تاریخ شنبه‌ی همین هفته
        const today = new Date();
        today.setHours(0,0,0,0);
        const dayOfWeek = today.getDay(); // 0 = یکشنبه, 6 = شنبه
        const diffToSat = (dayOfWeek + 1) % 7; // فاصله تا شنبه
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - diffToSat);
        startOfWeek.setHours(0,0,0,0);
        
        const startOfWeekStr = getLocalDateStr(startOfWeek);
        const todayStr = getLocalDateStr(today);

        // 2. فیلتر کردن جلسات فقط برای روزهای هفته‌ی جاری (از شنبه تا امروز)
        const thisWeekSessions = sessions.filter(s => s.date >= startOfWeekStr && s.date <= todayStr);
        
        // 3. درآوردن تاریخ‌های یکتا و مرتب‌سازی نزولی
        const uniqueDates = [...new Set(thisWeekSessions.map(s => s.date))].sort().reverse();
        if (uniqueDates.length === 0) {
            chipsContainer.innerHTML = `
                <div class="empty-state-glass" style="padding: 20px; flex-direction: row; gap: 15px; justify-content: flex-start; background: rgba(30, 41, 59, 0.2);">
                    <i data-lucide="calendar-x" style="width: 28px; height: 28px; margin-bottom: 0; filter: none; opacity: 0.7;"></i>
                    <p style="margin-bottom: 0;">${currentLang === 'fa' ? 'هنوز گزارش قبلی نداری.' : 'No previous reports yet.'}</p>
                </div>
            `;        } else {
            uniqueDates.forEach(date => {
                const chipDate = parseLocalDate(date);
                                const dateStr = formatDisplayDate(chipDate, 'chip');
                const isActive = date === currentReportDate ? 'active' : '';
                chipsContainer.innerHTML += `<div class="report-chip ${isActive}" onclick="viewReport('${escapeHTML(date)}')"><i data-lucide="calendar"></i> ${dateStr}</div>`;
            });
        }
    }
    if (window.lucide) lucide.createIcons();
}

function exportTXT() {
    const currentSessions = sessions.filter(s => s.date === currentReportDate).sort((a, b) => timeToMins(a.startTimeStr) - timeToMins(b.startTimeStr));
    if (currentSessions.length === 0) return showToast(t('noSessionsExport'), "error");

    const d = parseLocalDate(currentReportDate);
    const map = { 6: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 };
    const reportDayIndex = map[d.getDay()];
    
    let totalSecs = 0, totalExercises = 0;
    let firstStart = currentSessions[0].startTimeStr;
    let lastEnd = currentSessions[currentSessions.length - 1].endTimeStr;
    let totalBreakMins = 0;
    
    currentSessions.forEach(s => {
        totalSecs += s.duration; 
        totalExercises += (s.exerciseCount || 0);
    });
    
    slots.filter(s => s.day === reportDayIndex && s.type === 'Break').forEach(s => {
        totalBreakMins += timeToMins(s.end) - timeToMins(s.start);
    });

    const totalH = Math.floor(totalSecs / 3600);
    const totalM = Math.floor((totalSecs % 3600) / 60);
    const breakTimeStr = Math.floor(totalBreakMins / 60) + 'h ' + (totalBreakMins % 60) + 'm';

    let content = '';

    if (currentLang === 'fa') {
        const jalaliDate = d.toLocaleDateString('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '/');
        const dayFa = DAYS_FA[reportDayIndex];
        
        content += `╭─━━━━━━━ ✦ ━━━━━━━─╮\n`;
        content += `   📋 Gozaresh Motale'e Roozaneh\n`;
        content += `   📅  ${dayFa} | ${jalaliDate}\n`;
        content += `╰─━━━━━━━ ✦ ━━━━━━━─╯\n\n`;

        const grouped = {};
        currentSessions.forEach(s => {
            const sub = getFinglishSubject(s.subject);
            if (!grouped[sub]) grouped[sub] = { duration: 0, exercises: 0 };
            grouped[sub].duration += s.duration;
            grouped[sub].exercises += (s.exerciseCount || 0);
        });

        const icons = { "Zist": "🧬", "Fizik": "👨🏻‍🔬", "Shimi": "🧪", "Riazi": "🧮", "Arabi": "📖", "Farsi": "📚", "Dini": "🕌", "Zaban": "🇬🇧" };

        for (const [sub, data] of Object.entries(grouped)) {
            const h = Math.floor(data.duration / 3600);
            const m = Math.floor((data.duration % 3600) / 60);
            const durStr = h > 0 ? `${h} Saat` : `${m} Daghigheh`;
            content += `${icons[sub] || '📖'} ${sub}\n`;
            content += `└ ${durStr}${data.exercises > 0 ? ` va ${data.exercises} Test` : ''}\n\n`;
        }

        content += `━━━━━━━━━━━━━━━━\n`;
        content += `📊 Natije Rooz\n`;
        content += `⏱️ Saat Motale'e: ${totalH} Saat va ${totalM} Daghigheh\n`;
        content += `📝 Tedad Test va Tamrin: ${totalExercises}\n`;
        content += `☕ Zaman Esterahet: ${breakTimeStr}\n`;
        content += `🌅 Shorou Motale'e: ${firstStart}\n`;
        content += `🌙 Payan Motale'e: ${lastEnd}\n\n`;
        content += `━━━━━━━━━━━━━━━━\n`;
        const score = Math.min(10, ((totalH + totalExercises/50) * 1.5)).toFixed(1);
        content += `🏆 Arzyabi Rooz: ${score}/10\n`;

    } else {
        const jalaliDate = d.toLocaleDateString('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '/');
        const dayEn = DAYS_FINGLISH[reportDayIndex];

        content += `╔══════════════════════════════════════╗\n`;
        content += `║              DAILY LOG               ║\n`;
        content += `╚══════════════════════════════════════╝\n\n`;
        content += `Tarikh  : ${jalaliDate}\n`;
        content += `Rooz    : ${dayEn}\n\n`;
        content += `────────────────────────────────────────\n`;

        currentSessions.forEach((s, idx) => {
            const num = (idx + 1).toString().padStart(2, '0');
            const sub = getFinglishSubject(s.subject);
            const topic = s.topic ? ` ${s.topic}` : '';
            const h = Math.floor(s.duration / 3600);
            const m = Math.floor((s.duration % 3600) / 60);
            const dur = h > 0 ? `${h}:${m.toString().padStart(2,'0')}` : `${m}m`;
            
            content += `${num} │ Dars  : ${sub}${topic}\n`;
            content += `   │ Saat  : ${s.startTimeStr}  →  ${s.endTimeStr} (${dur})\n`;
            content += `   │ Test  : ${s.exerciseCount || 0}\n\n`;
        });

        content += `────────────────────────────────────────\n\n`;
        content += `\`\`\`\n                KHOLASE ROOZ\n\`\`\`\n\n`;
        content += `Jam'e Test       : ${totalExercises}\n`;
        content += `Jam'e Motale'e   : ${totalH}:${totalM.toString().padStart(2,'0')}\n\n`;
        content += `════════════════════════════════════════\n`;
    }

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); 
    a.href = url; 
    a.download = `StudyBox_Report_${currentReportDate}.txt`; 
    a.click(); 
    URL.revokeObjectURL(url);
    showToast(t('txtDone'));
}

function exportPDF() {
    try {
        const currentSessions = sessions.filter(s => s.date === currentReportDate).sort((a, b) => timeToMins(a.startTimeStr) - timeToMins(b.startTimeStr));
        if (currentSessions.length === 0) return showToast(t('noSessionsExport'), "error");
        
        const d = parseLocalDate(currentReportDate);
        const map = { 6: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 };
        const reportDayIndex = map[d.getDay()];
        
        let totalSecs = 0, totalEx = 0, totalBreakMins = 0;
        currentSessions.forEach(s => { totalSecs += s.duration; totalEx += (s.exerciseCount || 0); });
        slots.filter(s => s.day === reportDayIndex && s.type === 'Break').forEach(s => {
            totalBreakMins += timeToMins(s.end) - timeToMins(s.start);
        });

        const jalaliDate = d.toLocaleDateString('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' });
        const dayName = DAYS_FA[reportDayIndex];
        document.getElementById('pdf-date').innerText = `${dayName} | ${jalaliDate}`;
        
        const username = localStorage.getItem('studybox_username');
        document.getElementById('pdf-username').innerText = username || 'ناشناس';

        const h = Math.floor(totalSecs / 3600);
        const m = Math.floor((totalSecs % 3600) / 60);
        document.getElementById('pdf-stat-study').innerText = h > 0 ? `${h} ساعت و ${m} دقیقه` : `${m} دقیقه`;
        document.getElementById('pdf-stat-exercises').innerText = totalEx;
        
        const bh = Math.floor(totalBreakMins / 60);
        const bm = totalBreakMins % 60;
        document.getElementById('pdf-stat-breaks').innerText = bh > 0 ? `${bh} ساعت و ${bm} دقیقه` : `${bm} دقیقه`;

        const tbody = document.getElementById('pdf-table-body');
        tbody.innerHTML = '';
        currentSessions.forEach(s => {
            const color = subjectColorMap[s.subject] || '#38bdf8';
            const subName = SUBJECTS_DATA[s.grade]?.find(x => x.en === s.subject)?.fa || s.subject;
            const hs = Math.floor(s.duration / 3600);
            const ms = Math.floor((s.duration % 3600) / 60);
            const durStr = hs > 0 ? `${hs} ساعت و ${ms} دقیقه` : `${ms} دقیقه`;

            tbody.innerHTML += `
                <tr>
                    <td style="padding: 12px; text-align: right; border-bottom: 1px solid #e2e8f0;">
                        <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${color}; margin-left:8px;"></span>
                        <strong style="font-size: 14px;">${escapeHTML(subName)}</strong>
                        ${s.topic ? `<div style="font-size:12px; color:#94a3b8; margin-top:2px; margin-right:16px;">${escapeHTML(s.topic)}</div>` : ''}
                    </td>
                    <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e2e8f0; color: #64748b; font-family: monospace;">${escapeHTML(s.startTimeStr)}</td>
                    <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e2e8f0; color: #64748b; font-family: monospace;">${escapeHTML(s.endTimeStr)}</td>
                    <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e2e8f0; color: #0ea5e9; font-weight: 600;">${durStr}</td>
                    <td style="padding: 12px; text-align: center; border-bottom: 1px solid #e2e8f0; font-weight: 600;">${s.exerciseCount || 0}</td>
                </tr>`;
        });

        showToast(t('pdfGenerating'));
        
        const opt = {
            margin: 0.5, 
            filename: `StudyBox_Report_${currentReportDate}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true, scrollY: 0, scrollX: 0, windowWidth: 800 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        
        html2pdf().set(opt).from(document.getElementById('pdf-template')).save().then(() => { 
            showToast(t('pdfDone')); 
        }).catch(err => {
            showToast("Error generating PDF", 'error');
        });
    } catch (e) {}
}

// =========================================
// TIMER LOGIC
// =========================================
function formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    if (h > 0) return `${h}:${m}:${s}`; return `${m}:${s}`;
}

function updateActivePresetPill() {
    const pills = document.querySelectorAll('.preset-pill');
    if (pills.length < 4) return;
    pills.forEach(p => p.classList.remove('active'));
    if (timerMode === 'Break') { pills[3].classList.add('active'); return; }
    if (totalDuration === 25 * 60) pills[0].classList.add('active');
    else if (totalDuration === 45 * 60) pills[1].classList.add('active');
    else if (totalDuration === 60 * 60) pills[2].classList.add('active');
    else pills[3].classList.add('active');
}

function updateTimerDisplay() {
    const displayEl = document.getElementById('timer-display');
    displayEl.innerText = formatTime(timeLeft);
    displayEl.classList.toggle('break-mode', timerMode === 'Break');
    
    if (timerMode === 'Break') {
        document.getElementById('timer-subtitle').innerText = `${t('breakSession')} · ${t('breakMessage')}`;
        return;
    }
    let displaySubject;
    const linkChecked = document.getElementById('link-toggle')?.checked;
    if (linkChecked) displaySubject = linkedSubject || t('noSubject');
    else {
        let manualVal = document.getElementById('manual-subject')?.value || '';
        if (manualVal === 'custom') manualVal = document.getElementById('manual-subject-custom')?.value.trim() || '';
        displaySubject = manualVal || t('noSubject');
    }
    
    const modeText = isStopwatchMode ? (currentLang === 'fa' ? 'کرنومتر' : 'Stopwatch') : t('focusSession');
    document.getElementById('timer-subtitle').innerText = `${modeText} · ${displaySubject}`;
}

function toggleTimerButtons(running) {
    isTimerRunning = running;
    document.getElementById('btn-start').style.display = running ? 'none' : 'flex';
    document.getElementById('btn-pause').style.display = running ? 'flex' : 'none';
    document.getElementById('timer-status-badge').style.display = running ? 'flex' : 'none';
    
    const pauseBtn = document.getElementById('btn-pause');
    if (isStopwatchMode && running) {
        pauseBtn.innerHTML = `<i data-lucide="square"></i> ${currentLang === 'fa' ? 'پایان' : 'Finish'}`;
        pauseBtn.onclick = finishStopwatch;
    } else {
        pauseBtn.innerHTML = `<i data-lucide="pause"></i> ${currentLang === 'fa' ? 'توقف' : 'Pause'}`;
        pauseBtn.onclick = pauseTimer;
    }
    if (window.lucide) lucide.createIcons();
}
function finishStopwatch() {
    if (!isTimerRunning) return;
    clearInterval(timerInterval);
    timerInterval = null;
    isTimerRunning = false;
    
    totalDuration = timeLeft; 
    
    toggleTimerButtons(false);
    completeSession(new Date());
    saveTimerState();
}

function captureSessionSnapshot() {
    try {
        if (document.getElementById('link-toggle')?.checked) {
            const slotId = document.getElementById('timer-link-select')?.value;
            const slot = slots.find(s => s.id === slotId);
            if (slot) return { subject: slot.subject, grade: slot.grade || '', topic: slot.topic || '', slotId: slot.id, suggestedTime: slot.suggestedTime, suggestedExercises: slot.suggestedExercises };
            return { subject: linkedSubject || 'Linked Study', grade: '', topic: '' };
        }
        let subject = document.getElementById('manual-subject')?.value || '';
        if (subject === 'custom') subject = document.getElementById('manual-subject-custom')?.value.trim() || 'Unassigned Study';
        return {
            subject: subject || 'Unassigned Study',
            grade: document.getElementById('manual-grade')?.value || '',
            topic: document.getElementById('manual-topic')?.value.trim() || ''
        };
    } catch (e) { return { subject: 'Unassigned Study', grade: '', topic: '' }; }
}

function tickTimer() {
    if (!isTimerRunning) return;

    if (isStopwatchMode) {
        // حالت کرنومتر (شمارش رو به جلو)
        if (!timerWallClockStart) return;
        timeLeft = Math.floor((Date.now() - timerWallClockStart.getTime()) / 1000);
        updateTimerDisplay();
        saveTimerState();
    } else {
        // حالت تایمر عادی (شمارش معکوس)
        if (!timerEndTime) return;
        const remaining = Math.max(0, Math.ceil((timerEndTime - Date.now()) / 1000));
        if (remaining !== timeLeft) {
            timeLeft = remaining;
            updateTimerDisplay();
            saveTimerState();
        }
        if (remaining <= 0) {
            clearInterval(timerInterval); 
            timerInterval = null; 
            isTimerRunning = false; 
            
            // 👇 این دو خط خیلی مهمن! اول زمان پایان رو کپی میکنیم، بعد نال میکنیم
            const endTime = timerEndTime; 
            timerEndTime = null;
            
            toggleTimerButtons(false); 
            timeLeft = 0;
            updateTimerDisplay();
            
            // 👇 حالا زمان درست رو میفرستیم
            completeSession(new Date(endTime));
            saveTimerState();
        }
    }
}

function startTimer() {
    if (isTimerRunning) return;
    
    if (isStopwatchMode) {
        if (!timerWallClockStart) timerWallClockStart = new Date(); 
    } else {
        if (!timerEndTime || timerEndTime <= Date.now()) timerEndTime = Date.now() + timeLeft * 1000;
        if (!timerWallClockStart) timerWallClockStart = new Date();
    }
    
    isTimerRunning = true;
    toggleTimerButtons(true); saveTimerState();
    tickTimer();
    timerInterval = setInterval(tickTimer, 250);
}

function pauseTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null; timerEndTime = null;
    toggleTimerButtons(false); saveTimerState();
}

function resetTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null; timerEndTime = null;
    timerWallClockStart = null;
    toggleTimerButtons(false);
    
    if (isStopwatchMode) {
        timeLeft = 0;
        totalDuration = 0;
    } else {
        if (timerMode === 'Break') {
            timerMode = 'Focus';
            totalDuration = previousFocusDuration || (defaultTimerMinutes * 60);
            updateActivePresetPill();
        }
        timeLeft = totalDuration;
    }
    updateTimerDisplay(); saveTimerState();
}

function setTimerPreset(mins) {
    pauseTimer();
    timerMode = 'Focus';
    timerWallClockStart = null;
    totalDuration = mins * 60; timeLeft = totalDuration;
    updateActivePresetPill(); updateTimerDisplay(); saveTimerState();
}

function openCustomTimerModal() {
    pauseTimer();
    const h = Math.floor(totalDuration / 3600);
    const m = Math.floor((totalDuration % 3600) / 60);
    const s = totalDuration % 60;
    document.getElementById('custom-h').value = h;
    document.getElementById('custom-m').value = m;
    document.getElementById('custom-s').value = s;
    document.getElementById('custom-timer-modal').classList.add('active');
}

function closeCustomTimerModal() { document.getElementById('custom-timer-modal').classList.remove('active'); }

function applyCustomTimer() {
    const h = parseInt(document.getElementById('custom-h').value) || 0;
    const m = parseInt(document.getElementById('custom-m').value) || 0;
    const s = parseInt(document.getElementById('custom-s').value) || 0;
    const totalSecs = (h * 3600) + (m * 60) + s;
    if (totalSecs <= 0) return showToast(t('errorTime'), "error");
    timerMode = 'Focus';
    timerWallClockStart = null;
    totalDuration = totalSecs; timeLeft = totalDuration;
    updateActivePresetPill(); updateTimerDisplay(); saveTimerState();
    closeCustomTimerModal();
}

function toggleLink() {
    const isLinked = document.getElementById('link-toggle').checked;
    const selectEl = document.getElementById('timer-link-select');
    const manualContainer = document.getElementById('manual-inputs-container');
    const presets = document.querySelector('.timer-presets');
    
    if (isLinked) {
        selectEl.style.display = 'block'; 
        manualContainer.classList.add('disabled-section');
    } else {
        selectEl.style.display = 'none'; 
        manualContainer.classList.remove('disabled-section');
        linkedSubject = ""; 
        selectEl.value = ""; 
        isStopwatchMode = false;
        presets.style.display = 'flex';
        resetTimer();
    }
}

function populateTimerLinkSelect() {
    const select = document.getElementById('timer-link-select'); const currentVal = select.value;
    select.innerHTML = `<option value="">${currentLang === 'fa' ? '— انتخاب کنید —' : '— select —'}</option>`;
    const todaySlots = slots.filter(s => s.day === currentDayIndex && s.type !== 'Break');
    todaySlots.forEach(s => {
        let meta = []; if (s.grade) meta.push(s.grade); if (s.topic) meta.push(s.topic);
        const metaStr = meta.length > 0 ? ` (${meta.join(' - ')})` : '';
        const opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = `[${s.start}] ${s.subject}${metaStr}`;
        select.appendChild(opt);
    });
    select.value = currentVal;
}

function updateLinkedSubject() {
    const select = document.getElementById('timer-link-select');
    const slotId = select.value;
    if (!slotId) { 
        isStopwatchMode = false;
        linkedSubject = ""; 
        document.querySelector('.timer-presets').style.display = 'flex';
        updateTimerDisplay(); 
        return; 
    }
    const slot = slots.find(s => s.id === slotId);
    if (slot) {
        linkedSubject = slot.subject;
        timerWallClockStart = null;
        
        if (slot.type === 'Study') {
            isStopwatchMode = true;
            timeLeft = 0; 
            totalDuration = 0;
            document.querySelector('.timer-presets').style.display = 'none';
        } else {
            isStopwatchMode = false;
            document.querySelector('.timer-presets').style.display = 'flex';
            let diff = timeToMins(slot.end) - timeToMins(slot.start);
            if (diff > 0) {
                totalDuration = diff * 60; 
                timeLeft = totalDuration;
            }
        }
        updateActivePresetPill(); 
        updateTimerDisplay(); 
        saveTimerState();
    }
}

function startBreakTimer() {
    if (defaultBreakMinutes <= 0) {
        timerMode = 'Focus'; timeLeft = totalDuration; timerWallClockStart = null;
        updateActivePresetPill(); updateTimerDisplay(); saveTimerState();
        return;
    }
    timerMode = 'Break';
    totalDuration = defaultBreakMinutes * 60; timeLeft = totalDuration; timerEndTime = null;
    timerWallClockStart = null;
    updateActivePresetPill(); updateTimerDisplay();
    showToast(t('breakStarted'));
    startTimer();
}

function completeSession(endDate = new Date()) {
    try {
        if (timerMode === 'Break') {
            playTimerSound(true);
            showToast(t('breakFinished'));
            timerMode = 'Focus';
            totalDuration = previousFocusDuration || (defaultTimerMinutes * 60);
            timeLeft = totalDuration;
            timerWallClockStart = null;
            updateActivePresetPill(); 
            updateTimerDisplay(); 
            saveTimerState();
            return;
        }

        let finalSubject = "Unassigned Study", finalGrade = "", finalTopic = "";
        let finalSlotId = null, finalSuggestedTime = 0, finalSuggestedEx = 0;

        if (document.getElementById('link-toggle')?.checked) {
            const selectEl = document.getElementById('timer-link-select');
            const slotId = selectEl ? selectEl.value : null;
            const slot = slots.find(s => s.id === slotId);
            
            if (slot) { 
                finalSubject = slot.subject; 
                finalGrade = slot.grade || ""; 
                finalTopic = slot.topic || ""; 
                finalSlotId = slot.id;
                finalSuggestedTime = slot.suggestedTime || 0;
                finalSuggestedEx = slot.suggestedExercises || 0;
            } else {
                finalSubject = linkedSubject || "Linked Study";
            }
        } else {
            const subjEl = document.getElementById('manual-subject');
            finalSubject = subjEl ? subjEl.value : "Unassigned Study";
            if (finalSubject === 'custom') {
                const customEl = document.getElementById('manual-subject-custom');
                finalSubject = customEl ? customEl.value.trim() : "Unassigned Study";
            }
            const gradeEl = document.getElementById('manual-grade');
            finalGrade = gradeEl ? gradeEl.value : "";
            const topicEl = document.getElementById('manual-topic');
            finalTopic = topicEl ? topicEl.value.trim() : "";
        }

        const now = endDate;
        const startTime = new Date(now.getTime() - (totalDuration * 1000));
            
        pendingSession = {
            id: Date.now().toString(), 
            date: getLocalDateStr(now),
            subject: finalSubject, 
            grade: finalGrade, 
            topic: finalTopic,
            duration: totalDuration, 
            startTimeStr: formatTimeStr(startTime), 
            endTimeStr: formatTimeStr(now),
            exerciseCount: 0,
            slotId: finalSlotId,
            suggestedTime: finalSuggestedTime,
            suggestedExercises: finalSuggestedEx
        };
        
        timerWallClockStart = null;
        isStopwatchMode = false;
        
        localStorage.setItem('studybox_pending_session', JSON.stringify(pendingSession));
        playTimerSound(false);
        
        // باز کردن مودال ثبت تست
        document.getElementById('exercise-count-input').value = 0;
        document.getElementById('exercises-modal').classList.add('active');
        document.getElementById('exercise-count-input').focus();
        if (window.lucide) lucide.createIcons();
        
    } catch (error) {
        console.error("خطا در completeSession:", error);
    }
}

function saveSessionWithExercises(count = null) {
    try {
        if (!pendingSession) {
            try {
                const saved = localStorage.getItem('studybox_pending_session');
                if (saved) pendingSession = JSON.parse(saved);
            } catch (e) {}
        }
        
        if (!pendingSession) return;
        
        let finalCount = count;
        if (finalCount === null) finalCount = parseInt(document.getElementById('exercise-count-input').value) || 0;
        pendingSession.exerciseCount = finalCount;
        sessions.push(pendingSession);
        
        localStorage.removeItem('studybox_pending_session');
        document.getElementById('exercises-modal').classList.remove('active'); 
        
        // ذخیره در حافظه
        saveSessions(); 
        
        const completedFocusDuration = pendingSession.duration;
        previousFocusDuration = completedFocusDuration;
        
        if (document.getElementById('link-toggle')) {
            document.getElementById('link-toggle').checked = false; 
            toggleLink();
        }
        
        // آپدیت کردن لیست‌ها
        renderSessions(); 
        updateGoalsProgress(); 
        
        if (document.getElementById('report-page').style.display === 'flex') {
            currentReportDate = getLocalDateStr();
            renderReport();
        }
        
        showToast(`${currentLang === 'fa' ? 'آفرین!' : 'Great job!'} ${formatDuration(pendingSession.duration)} ${currentLang === 'fa' ? 'برای' : 'of'} ${pendingSession.subject}`);
        showConfetti();
        
        setTimeout(checkLevelUp, 800);
        pendingSession = null;
        startBreakTimer();
        
    } catch (error) {
        console.error("خطا در saveSessionWithExercises:", error);
    }
}
document.getElementById('manual-subject-custom')?.addEventListener('input', updateTimerDisplay);
document.getElementById('manual-topic')?.addEventListener('input', saveTimerState);
document.getElementById('manual-subject')?.addEventListener('change', saveTimerState);
document.getElementById('manual-grade')?.addEventListener('change', saveTimerState);

document.getElementById('exercise-count-input')?.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') saveSessionWithExercises();
});

// =========================================
// TEHRAN CLOCK LOGIC
// =========================================
function updateTehranClock() {
    const clockEl = document.getElementById('tehran-clock');
    if (!clockEl) return;
    const now = new Date();
    const options = { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    const timeString = new Intl.DateTimeFormat('en-US', options).format(now);
    
    let span = clockEl.querySelector('span');
    if (!span) {
        clockEl.innerHTML = `<i data-lucide="clock"></i><span>${timeString}</span>`;
        if (window.lucide) lucide.createIcons();
    } else {
        span.textContent = timeString;
    }
}

// --- PERSISTENCE ---
function saveTimerState() {
    const snapshot = captureSessionSnapshot();
    const state = {
        timeLeft, totalDuration, isTimerRunning, linkedSubject, timerMode, timerEndTime,
        sessionSnapshot: snapshot, previousFocusDuration,
        timerWallClockStart: timerWallClockStart ? timerWallClockStart.toISOString() : null,
        isStopwatchMode: isStopwatchMode 
    };
    localStorage.setItem('studybox_timer_state', JSON.stringify(state));
}

function handleExpiredWhileAway(state) {
    if (state.timerMode === 'Break') {
        previousFocusDuration = state.previousFocusDuration || null;
        timerMode = 'Focus';
        totalDuration = previousFocusDuration || (defaultTimerMinutes * 60);
        timeLeft = totalDuration;
        timerWallClockStart = null;
        updateActivePresetPill();
        toggleTimerButtons(false);
        updateTimerDisplay(); saveTimerState();
        showToast(t('breakFinished'));
        return;
    }
    if (state.sessionSnapshot) {
        if (pendingSession) {
            pendingSession.exerciseCount = pendingSession.exerciseCount || 0;
            sessions.push(pendingSession);
            saveSessions();
            localStorage.removeItem('studybox_pending_session');
            pendingSession = null;
        }
        const endTime = new Date(state.timerEndTime || Date.now());
        const startTime = state.timerWallClockStart 
            ? new Date(state.timerWallClockStart) 
            : new Date(endTime.getTime() - (state.totalDuration * 1000));
        pendingSession = {
            id: Date.now().toString(), date: getLocalDateStr(endTime),
            subject: state.sessionSnapshot.subject || 'Unassigned Study',
            grade: state.sessionSnapshot.grade || '',
            topic: state.sessionSnapshot.topic || '',
            duration: state.totalDuration,
            startTimeStr: formatTimeStr(startTime),
            endTimeStr: formatTimeStr(endTime),
            exerciseCount: 0
        };
        localStorage.setItem('studybox_pending_session', JSON.stringify(pendingSession));
        const exercisesModal = document.getElementById('exercises-modal');
        const exerciseInput = document.getElementById('exercise-count-input');
        if (exercisesModal && exerciseInput) {
            exerciseInput.value = 0;
            exercisesModal.classList.add('active');
            exerciseInput.focus();
            if (window.lucide) lucide.createIcons();
        }
    }
    timeLeft = 0;
    timerWallClockStart = null;
    toggleTimerButtons(false);
    updateTimerDisplay();
    showToast(t('timerFinishedAway'));
}

function loadTimerState() {
    try {
        const saved = localStorage.getItem('studybox_timer_state');
        if (saved) {
            const state = JSON.parse(saved);
            timeLeft = state.timeLeft !== undefined ? state.timeLeft : 45 * 60;
            totalDuration = state.totalDuration || 45 * 60;
            linkedSubject = state.linkedSubject || "";
            timerEndTime = state.timerEndTime || null;
            timerMode = state.timerMode || 'Focus';
            previousFocusDuration = state.previousFocusDuration || null;
            timerWallClockStart = state.timerWallClockStart ? new Date(state.timerWallClockStart) : null;
            isStopwatchMode = state.isStopwatchMode || false; 
            
            if (isStopwatchMode) document.querySelector('.timer-presets').style.display = 'none';
            
            updateActivePresetPill();
            if (state.isTimerRunning) {
                if (isStopwatchMode) {
                    startTimer();
                } else if (state.timerEndTime) {
                    const remaining = Math.ceil((state.timerEndTime - Date.now()) / 1000);
                    if (remaining > 0) { timeLeft = remaining; startTimer(); }
                    else handleExpiredWhileAway(state);
                } else startTimer();
            }
            updateTimerDisplay();
        } else {
            totalDuration = defaultTimerMinutes * 60;
            timeLeft = totalDuration;
            updateTimerDisplay();
        }
    } catch (e) { console.error("Timer state load error", e); }
}

// =========================================
// SOUL: Quotes, Confetti
// =========================================

const QUOTES_EN = [
    "Small steps every day lead to big results.",
    "Focus is a muscle — the more you train it, the stronger it gets.",
    "You don't have to be great to start, but you have to start to be great.",
    "Progress, not perfection.",
    "The secret of getting ahead is getting started.",
    "One session at a time. One page at a time.",
    "Your future self is watching you right now. Make them proud."
];
const QUOTES_FA = [
    "قدم‌های کوچک هر روز، نتایج بزرگ می‌سازند.",
    "تمرکز یک ماهیچه است؛ هرچه بیشتر تمرینش کنی، قوی‌تر می‌شود.",
    "لازم نیست عالی باشی تا شروع کنی؛ باید شروع کنی تا عالی بشوی.",
    "پیشرفت، نه کمال.",
    "راز پیشی‌گرفتن، شروع‌کردن است.",
    "هر بار یک جلسه، هر بار یک صفحه.",
    "خودِ آینده‌ات همین الان دارد نگاهت می‌کند. افتخارش کن."
];

function updateMotivationQuote() {
    const el = document.getElementById('motivation-quote');
    if (!el) return;
    const quotes = currentLang === 'fa' ? QUOTES_FA : QUOTES_EN;
    const dayIdx = Math.floor(Date.now() / 86400000);
    const quote = quotes[dayIdx % quotes.length];
    el.innerHTML = `<i data-lucide="sparkles"></i><span>${escapeHTML(quote)}</span>`;
    if (window.lucide) lucide.createIcons();
}

function showConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.add('active');
    const ctx = canvas.getContext('2d');
    const colors = ['#38bdf8', '#c084fc', '#f472b6', '#fbbf24', '#4ade80', '#fb7185'];
    const particles = [];
    for (let i = 0; i < 120; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: -20 - Math.random() * 200,
            vx: (Math.random() - 0.5) * 4,
            vy: 2 + Math.random() * 4,
            size: 6 + Math.random() * 6,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: Math.random() * Math.PI * 2,
            vr: (Math.random() - 0.5) * 0.3,
            shape: Math.random() > 0.5 ? 'rect' : 'circle'
        });
    }
    let start = performance.now();
    const duration = 3200;
    function frame(now) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const elapsed = now - start;
        const fade = Math.max(0, 1 - elapsed / duration);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.08;
            p.rotation += p.vr;
            ctx.save();
            ctx.globalAlpha = fade;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation);
            ctx.fillStyle = p.color;
            if (p.shape === 'rect') {
                ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size * 0.6);
            } else {
                ctx.beginPath();
                ctx.arc(0, 0, p.size/2, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        });
        if (elapsed < duration) {
            requestAnimationFrame(frame);
        } else {
            canvas.classList.remove('active');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    requestAnimationFrame(frame);
}

// =========================================
// USER AUTH & PROFILE LOGIC
// =========================================
function loadUserProfile() {
    const userStr = localStorage.getItem('studybox_current_user');
    if (!userStr) {
        window.location.href = 'landing.html';
        return;
    }
    const user = JSON.parse(userStr);
    
    const urlParams = new URLSearchParams(window.location.search);
    const studentParam = urlParams.get('student');
    
    const widget = document.getElementById('user-profile-widget');
    if (widget) {
        widget.style.display = 'flex';
        document.getElementById('profile-name').innerText = `${user.firstname} ${user.lastname}`;
        document.getElementById('profile-role').innerText = user.role;
        document.getElementById('profile-avatar').innerText = user.firstname.charAt(0);
        if (window.lucide) lucide.createIcons();
    }

    // 👇 بنر جدید: قرارگیری در بالای محتوا (نه شناور) 👇
    if (studentParam && (user.role === 'counselor' || user.role === 'admin')) {
        const allUsers = JSON.parse(localStorage.getItem('studybox_users') || '[]');
        const student = allUsers.find(u => u.username === studentParam);
        const studentName = student ? `${student.firstname} ${student.lastname}` : studentParam;

        const mainContent = document.querySelector('.main-content');
        
        if (mainContent) {
            const banner = document.createElement('div');
            banner.id = 'counselor-view-banner';
            
            const isFa = currentLang === 'fa';
            const textPrefix = isFa ? 'در حال مشاهده پنل:' : 'Viewing panel:';
            const btnText = isFa ? 'بازگشت به پنل مشاور' : 'Back to Counselor Panel';
            
            banner.style.cssText = `
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: linear-gradient(135deg, rgba(192, 132, 252, 0.15), rgba(56, 189, 248, 0.15));
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                border: 1px solid rgba(192, 132, 252, 0.3);
                border-radius: 16px;
                padding: 14px 24px;
                margin-bottom: 20px;
                font-family: 'Vazirmatn', sans-serif;
                animation: slideDownBanner 0.4s ease-out;
                flex-wrap: wrap;
                gap: 10px;
            `;
            
            // تم روشن
            if (document.body.classList.contains('light-mode')) {
                banner.style.background = 'linear-gradient(135deg, rgba(233, 213, 255, 0.4), rgba(186, 230, 253, 0.4))';
                banner.style.border = '1px solid rgba(192, 132, 252, 0.4)';
            }

            banner.innerHTML = `
                <div style="display: flex; align-items: center; gap: 12px; font-weight: 500;">
                    <div style="background: rgba(192, 132, 252, 0.2); padding: 8px; border-radius: 10px; display: flex;">
                        <i data-lucide="eye" style="color: var(--accent-purple); width: 20px; height: 20px;"></i>
                    </div>
                    <span style="color: var(--text-main);">${textPrefix}</span>
                    <strong style="color: var(--accent-purple); font-size: 16px;">${studentName}</strong>
                </div>
                <a href="counselor.html" style="
                    background: var(--gradient-purple); 
                    color: #fff; 
                    padding: 8px 18px; 
                    border-radius: 10px; 
                    text-decoration: none; 
                    font-size: 13px; 
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    transition: 0.3s;
                    box-shadow: 0 4px 15px rgba(192, 132, 252, 0.4);
                " onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(192, 132, 252, 0.6)'" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 15px rgba(192, 132, 252, 0.4)'">
                    <i data-lucide="arrow-${isFa ? 'right' : 'left'}" style="width: 16px;"></i> ${btnText}
                </a>
                <style>
                    @keyframes slideDownBanner {
                        from { opacity: 0; transform: translateY(-15px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    body.rtl #counselor-view-banner { flex-direction: row-reverse; }
                </style>
            `;

            // قرار دادن بنر در بالاترین نقطه محتوا (قبل از هدرها)
            mainContent.insertBefore(banner, mainContent.firstChild);
            if (window.lucide) lucide.createIcons();
        }
    }
        // قفل کردن رشته برای دانش‌آموزان
    const trackSelectSettings = document.getElementById('setting-user-track');
    if (trackSelectSettings) {
        if (user.role === 'student' && !studentParam) {
            trackSelectSettings.disabled = true;
            trackSelectSettings.style.opacity = '0.6';
            trackSelectSettings.style.cursor = 'not-allowed';
        } else {
            trackSelectSettings.disabled = false;
            trackSelectSettings.style.opacity = '1';
            trackSelectSettings.style.cursor = 'pointer';
        }
    }
}

function logoutUser() {
    showConfirm(
        currentLang === 'fa' ? 'خروج از حساب' : 'Logout',
        currentLang === 'fa' ? 'آیا مطمئنید که می‌خواهید خارج شوید؟' : 'Are you sure you want to logout?',
        () => {
            localStorage.removeItem('studybox_current_user');
            window.location.href = 'landing.html';
        }
    );
}

// --- INIT ---
document.addEventListener('DOMContentLoaded', async () => {
        // A3: رفرش پروفایل از دیتابیس برای اعمال آخرین وضعیت پلن
    {
        const __waitStart = Date.now();
        while ((!window.appwrite || !window.refreshProfileFromDB) && Date.now() - __waitStart < 4000) {
            await new Promise(r => setTimeout(r, 100));
        }
        if (window.refreshProfileFromDB) {
            const __refreshed = await window.refreshProfileFromDB();
            if (!__refreshed) return;
        }
    }
    loadUserProfile(); 
    loadData(); // 👈 این خط اومد بالا تا اول پایه و رشته لود بشه
        // نمایش منوی پایه در تایمر برای دوازدهمی ها
    const manualGradeSelect = document.getElementById('manual-grade');
    if (manualGradeSelect) {
        if (userGrade === '12th') {
            manualGradeSelect.parentElement.style.display = 'block';
            manualGradeSelect.value = userGrade;
        } else {
            manualGradeSelect.parentElement.style.display = 'none';
        }
    }
    loadSettings();
    populateTimeDropdowns();
    updateManualSubjects();
    updateDate();
    renderAll();
    renderGoals();
    restoreSessionsCollapsed();
    updateMotivationQuote();
    
    const savedView = localStorage.getItem('studybox_default_view') || 'daily';
    toggleView(savedView);
    loadTimerState();
    updateTehranClock();
    setInterval(updateTehranClock, 1000);
    
    const savedTab = localStorage.getItem('studybox_current_tab') || 'planner';
    const tabElement = document.getElementById('nav-' + savedTab);
    if (tabElement) {
        switchTab(savedTab, tabElement);
    } else {
        switchTab('planner', document.getElementById('nav-planner'));
    }

    if (window.lucide) lucide.createIcons();
    await FileStorage.initialize();
});
// =========================================
// VISIBILITY CHANGE (Save & Timer Sync)
// =========================================
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        // 1. اگر تایمر روشن بود، فوراً زمان رو چک کن (رفع باگ Sleep)
        if (isTimerRunning && timerEndTime) {
            tickTimer();
        }
        // 2. ذخیره فوری اطلاعات در حافظه مرورگر (نجات اطلاعات قبل از قطعی فایل)
        localStorage.setItem('studybox_data_v3', JSON.stringify(slots));
        localStorage.setItem('studybox_sessions', JSON.stringify(sessions));
        localStorage.setItem('studybox_goals', JSON.stringify(goals));
    }
});
// =========================================
// GOAL DEADLINE WARNER
// =========================================
function checkGoalDeadlines() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let hasWarning = false;
    
    goals.forEach(g => {
        if (g.completed || !g.deadline) return;
        
        const dl = parseLocalDate(g.deadline);
        dl.setHours(0, 0, 0, 0);
        const diffDays = Math.round((dl - today) / 86400000);
        
        if (diffDays === 1) {
            // فقط یکبار در روز این هشدار رو نشون بده
            const warnKey = `deadline_warned_${g.id}_${getLocalDateStr()}`;
            if (!localStorage.getItem(warnKey)) {
                setTimeout(() => {
                    showToast(currentLang === 'fa' ? `⏳ فقط ۱ روز تا مهلت هدف "${g.title}" باقی مانده!` : `⏳ Only 1 day left for goal "${g.title}"!`, 'error');
                }, 3000);
                localStorage.setItem(warnKey, 'true');
                hasWarning = true;
            }
        }
    });
}

// اجرای چک کردن هشدارها موقع باز شدن سایت
document.addEventListener('DOMContentLoaded', async () => {
    setTimeout(checkGoalDeadlines, 2000); // ۲ ثانیه بعد از لود، چک میکنه
});
function exportFormattedText() {
    // پیدا کردن جلسات امروز
    const currentSessions = sessions.filter(s => s.date === currentReportDate).sort((a, b) => timeToMins(a.startTimeStr) - timeToMins(b.startTimeStr));
    
    // اگه جلسه‌ای نبود، پیام بده
    if (currentSessions.length === 0) {
        return showToast(t('noSessionsExport') || "هیچ جلسه‌ای برای این روز ثبت نشده!", "error");
    }

    const d = parseLocalDate(currentReportDate);
    const map = { 6: 0, 0: 1, 1: 2, 2: 3, 3: 4, 4: 5, 5: 6 };
    const reportDayIndex = map[d.getDay()];
    const dayFa = DAYS_FA[reportDayIndex];
    const jalaliDate = d.toLocaleDateString('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '/');

    let totalSecs = 0, totalExercises = 0;
    let firstStart = currentSessions[0].startTimeStr;
    let lastEnd = currentSessions[currentSessions.length - 1].endTimeStr;

    const grouped = {};
    const icons = { 
        "زیست‌شناسی": "🧬", "زیست": "🧬", "Biology": "🧬",
        "فیزیک": "👨🏻‍🔬", "Physics": "👨🏻‍🔬",
        "شیمی": "🧪", "Chemistry": "🧪",
        "ریاضی": "🧮", "Math": "🧮",
        "عربی": "📖", "Arabic": "📖",
        "فارسی": "📚", "Farsi": "📚",
        "دینی": "🕌", "Religious": "🕌",
        "زبان": "🇬🇧", "English": "🇬🇧"
    };

    currentSessions.forEach(s => {
        totalSecs += s.duration;
        totalExercises += (s.exerciseCount || 0);
        
        let displaySub = s.subject;
        for (const grade in SUBJECTS_DATA) {
            const list = Array.isArray(SUBJECTS_DATA[grade]) ? SUBJECTS_DATA[grade] : Object.values(SUBJECTS_DATA[grade]).flat();
            const found = list.find(x => x.en === s.subject);
            if (found) { displaySub = found.fa; break; }
        }
        
        if (!grouped[displaySub]) grouped[displaySub] = { duration: 0, exercises: 0 };
        grouped[displaySub].duration += s.duration;
        grouped[displaySub].exercises += (s.exerciseCount || 0);
    });

    const totalH = Math.floor(totalSecs / 3600);
    const totalM = Math.floor((totalSecs % 3600) / 60);
    
    const score = Math.min(10, ((totalH + totalExercises / 50) * 1.5)).toFixed(1);

    let content = `╭─━━━━━━━ ✦ ━━━━━━━─╮\n`;
    content += `  📋 گزارش مطالعه روزانه\n`;
    content += `  📅  ${dayFa} | ${jalaliDate}\n`;
    content += `╰─━━━━━━━ ✦ ━━━━━━━─╯\n\n`;

    for (const [sub, data] of Object.entries(grouped)) {
        const h = Math.floor(data.duration / 3600);
        const m = Math.floor((data.duration % 3600) / 60);
        
        let durStr = "";
        if (h > 0 && m > 0) durStr = `${h} ساعت و ${m} دقیقه`;
        else if (h > 0) durStr = `${h} ساعت`;
        else durStr = `${m} دقیقه`;
        
        content += `${icons[sub] || '📖'} ${sub}\n`;
        content += `└ ${durStr}${data.exercises > 0 ? ` و ${data.exercises} تست` : ''}\n\n`;
    }

    content += `━━━━━━━━━━━━━━━━\n`;
    content += `📊 برآیند روز\n`;
    content += `⏱️ ساعت مطالعه: ${totalH} ساعت و ${totalM} دقیقه\n`;
    content += `📝 تعداد تست و تمرین: ${totalExercises}\n`;
    content += `📱 فضای مجازی: \n`; 
    content += `🌅 شروع مطالعه: ${firstStart}\n`;
    content += `🌙 پایان مطالعه: ${lastEnd}\n\n`;
    content += `━━━━━━━━━━━━━━━━\n`;
    content += `🏆 ارزیابی روز: ${score}/10`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); 
    a.href = url; 
    a.download = `StudyBox_Report_${currentReportDate}.txt`; 
    a.click(); 
    URL.revokeObjectURL(url);
    
    showToast(t('txtDone') || "گزارش با موفقیت دانلود شد!");
}
// =========================================
// SESSION DETAILS MODAL
// =========================================
function openSessionDetailsModal(id) {
    const s = sessions.find(x => x.id === id);
    if (!s) return;

    // پیدا کردن اسم درس (برای نمایش فارسی)
    let displaySub = s.subject;
    for (const grade in SUBJECTS_DATA) {
        const list = Array.isArray(SUBJECTS_DATA[grade]) ? SUBJECTS_DATA[grade] : Object.values(SUBJECTS_DATA[grade]).flat();
        const found = list.find(x => x.en === s.subject);
        if (found) { displaySub = currentLang === 'fa' ? found.fa : found.en; break; }
    }

    document.getElementById('details-subject-title').innerText = displaySub;
    
    const labelEl = document.getElementById('details-topic-label');
    const valueEl = document.getElementById('details-topic');

    // تشخیص اینکه آیا این جلسه یک کلاس بوده یا یک مطالعه آزاد
    // (اگر slotId داشته باشه، یعنی از طریق برنامه کلاسی ثبت شده)
    if (s.slotId) {
        labelEl.setAttribute('data-i18n', 'class');
        labelEl.innerText = currentLang === 'fa' ? 'کلاس' : 'Class';
        
        // نمایش پایه تحصیلی به جای مبحث
        if (s.grade) {
            let gradeText = s.grade;
            if (currentLang === 'fa') {
                if (s.grade === '10th') gradeText = 'پایه دهم';
                else if (s.grade === '11th') gradeText = 'پایه یازدهم';
                else if (s.grade === '12th') gradeText = 'پایه دوازدهم';
            }
            valueEl.innerText = gradeText;
        } else {
            valueEl.innerText = currentLang === 'fa' ? 'کلاس' : 'Class';
        }
    } else {
        // اگر جلسه از نوع مطالعه (Study) یا ثبت دستی بود، مبحث رو نشون بده
        labelEl.setAttribute('data-i18n', 'topic');
        labelEl.innerText = currentLang === 'fa' ? 'مبحث' : 'Topic';
        valueEl.innerText = s.topic ? s.topic : (currentLang === 'fa' ? 'مبحثی ثبت نشده' : 'No topic recorded');
    }
    // آپدیت کردن پایه تحصیلی
    const gradeEl = document.getElementById('details-grade');
    if (gradeEl) {
        let gradeStr = s.grade || '-';
        if (s.grade === '10th') gradeStr = currentLang === 'fa' ? 'دهم' : '10th';
        else if (s.grade === '11th') gradeStr = currentLang === 'fa' ? 'یازدهم' : '11th';
        else if (s.grade === '12th') gradeStr = currentLang === 'fa' ? 'دوازدهم' : '12th';
        gradeEl.innerText = gradeStr;
    }
    document.getElementById('details-duration').innerText = formatDuration(s.duration);
    document.getElementById('details-exercises').innerText = s.exerciseCount || 0;

    // باز کردن مودال
    document.getElementById('session-details-modal').classList.add('active');
    if (window.lucide) lucide.createIcons();
        if (window.updateSyncIndicator) window.updateSyncIndicator();
}

function closeSessionDetailsModal() {
    document.getElementById('session-details-modal').classList.remove('active');
}

function closeSessionDetailsModal() {
    document.getElementById('session-details-modal').classList.remove('active');
}
// =========================================
// LEAGUE & GAMIFICATION LOGIC (TIERED BADGES)
// =========================================

// =========================================
// LEAGUE & GAMIFICATION LOGIC (FIXED & CLEAN)
// =========================================

const BADGES_DATA = [
    { 
        id: 'b1', 
        title: { en: 'Study Master', fa: 'استاد مطالعه' }, 
        desc: { en: 'Study {target} hours this month.', fa: 'در این ماه {target} ساعت مطالعه کن.' }, 
        icon: 'book-open', type: 'monthly_hours',
        tiers: [{ level: 1, target: 10, color: 'b-blue' }, { level: 2, target: 30, color: 'b-purple' }, { level: 3, target: 60, color: 'b-gold' }, { level: 4, target: 120, color: 'b-pink' }]
    },
    { 
        id: 'b2', 
        title: { en: 'Exercise Pro', fa: 'حل‌کننده حرفه‌ای' }, 
        desc: { en: 'Solve {target} exercises this month.', fa: 'در این ماه {target} تمرین حل کن.' }, 
        icon: 'pencil', type: 'monthly_exercises',
        tiers: [{ level: 1, target: 100, color: 'b-purple' }, { level: 2, target: 500, color: 'b-gold' }, { level: 3, target: 1000, color: 'b-pink' }, { level: 4, target: 3000, color: 'b-blue' }]
    },
    { 
        id: 'b3', 
        title: { en: 'Consistency King', fa: 'پادشاه استمرار' }, 
        desc: { en: 'Maintain a {target}-day streak.', fa: '{target} روز متوالی مطالعه کن.' }, 
        icon: 'crown', type: 'streak',
        tiers: [{ level: 1, target: 3, color: 'b-gold' }, { level: 2, target: 7, color: 'b-pink' }, { level: 3, target: 15, color: 'b-purple' }, { level: 4, target: 30, color: 'b-blue' }]
    },
    { 
        id: 'b4', 
        title: { en: 'Goal Achiever', fa: 'هدف‌مند' }, 
        desc: { en: 'Complete {target} goals this month.', fa: 'در این ماه {target} هدف را تکمیل کن.' }, 
        icon: 'target', type: 'monthly_goals',
        tiers: [{ level: 1, target: 1, color: 'b-blue' }, { level: 2, target: 3, color: 'b-gold' }, { level: 3, target: 8, color: 'b-purple' }, { level: 4, target: 20, color: 'b-pink' }]
    },
    { 
        id: 'b5', 
        title: { en: 'XP Hunter', fa: 'شکارچی امتیاز' }, 
        desc: { en: 'Earn {target} XP this month.', fa: 'در این ماه {target} امتیاز کسب کن.' }, 
        icon: 'zap', type: 'monthly_xp',
        tiers: [{ level: 1, target: 5000, color: 'b-gold' }, { level: 2, target: 15000, color: 'b-pink' }, { level: 3, target: 30000, color: 'b-purple' }, { level: 4, target: 80000, color: 'b-blue' }]
    },
    { 
        id: 'b6', 
        title: { en: 'Night Owl', fa: 'جغد شب' }, 
        desc: { en: 'Study after 11 PM {target} times.', fa: '{target} بار بعد از ساعت ۱۱ شب مطالعه کن.' }, 
        icon: 'moon', type: 'monthly_night',
        tiers: [{ level: 1, target: 2, color: 'b-purple' }, { level: 2, target: 8, color: 'b-blue' }, { level: 3, target: 15, color: 'b-gold' }, { level: 4, target: 30, color: 'b-pink' }]
    },
    { 
        id: 'b7', 
        title: { en: 'Early Bird', fa: 'سحرخیز' }, 
        desc: { en: 'Study before 7 AM {target} times.', fa: '{target} بار قبل از ساعت ۷ صبح مطالعه کن.' }, 
        icon: 'sunrise', type: 'monthly_morning',
        tiers: [{ level: 1, target: 2, color: 'b-gold' }, { level: 2, target: 8, color: 'b-pink' }, { level: 3, target: 15, color: 'b-blue' }, { level: 4, target: 30, color: 'b-purple' }]
    },
    { 
        id: 'b8', 
        title: { en: 'Diamond Learner', fa: 'یادگیرنده الماسی' }, 
        desc: { en: 'Reach Level {target}.', fa: 'به سطح {target} برس.' }, 
        icon: 'gem', type: 'level',
        tiers: [{ level: 1, target: 5, color: 'b-blue' }, { level: 2, target: 10, color: 'b-purple' }, { level: 3, target: 20, color: 'b-gold' }, { level: 4, target: 35, color: 'b-pink' }]
    }
];

function calculateLeagueStats() {
    let totalMinutes = 0, totalExercises = 0;

    sessions.forEach(s => {
        totalMinutes += (s.duration / 60);
        totalExercises += (s.exerciseCount || 0);
    });
    
    const totalHours = totalMinutes / 60;
    const streak = calculateStreak();
    const totalXP = Math.floor((totalMinutes * 10) + (totalExercises * 5) + (sessions.length * 20));
    
    // آمار ماهانه
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    let monthlyHours = 0, monthlyExercises = 0, monthlyXP = 0;
    let monthlyNight = 0, monthlyMorning = 0;

    sessions.forEach(s => {
        if (!s.date) return;
        const d = parseLocalDate(s.date);
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
            monthlyHours += (s.duration / 3600); 
            monthlyExercises += (s.exerciseCount || 0);
            monthlyXP += ((s.duration / 60) * 10) + ((s.exerciseCount || 0) * 5) + 20;
            
            if (s.startTimeStr) {
                const hour = parseInt(s.startTimeStr.split(':')[0]);
                if (hour >= 23 || hour < 3) monthlyNight++;
                if (hour >= 4 && hour < 7) monthlyMorning++;
            }
        }
    });

    let monthlyGoals = 0;
    goals.forEach(g => {
        if (g.completed && g.completedAt) {
            const d = new Date(g.completedAt);
            if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) monthlyGoals++;
        }
    });

    // محاسبه لول
    let level = 1;
    let xpNeededForNextLevel = 1000;
    let currentLevelXP = totalXP;

    while (currentLevelXP >= xpNeededForNextLevel) {
        currentLevelXP -= xpNeededForNextLevel;
        level++;
        xpNeededForNextLevel += (level * 1000);
    }

    let leagueName = "Bronze League";
    let leagueColor = "#cd7f32";
    if (level >= 31) { leagueName = "Legend League"; leagueColor = "#f472b6"; }
    else if (level >= 21) { leagueName = "Diamond League"; leagueColor = "#38bdf8"; }
    else if (level >= 11) { leagueName = "Gold League"; leagueColor = "#fbbf24"; }
    else if (level >= 6) { leagueName = "Silver League"; leagueColor = "#94a3b8"; }

    return {
        totalHours, totalExercises, streak, level,
        currentLevelXP, xpForNext: xpNeededForNextLevel, 
        progressPercent: Math.min(100, (currentLevelXP / xpNeededForNextLevel) * 100),
        leagueName, leagueColor, totalXP, 
        completedGoals: goals.filter(g => g.completed).length,
        monthlyHours, monthlyExercises, monthlyXP, monthlyGoals, monthlyNight, monthlyMorning
    };
}

function getBadgeTierInfo(badge, stats) {
    let currentStat = 0;
    
    if (badge.type === 'monthly_hours') currentStat = stats.monthlyHours;
    else if (badge.type === 'monthly_exercises') currentStat = stats.monthlyExercises;
    else if (badge.type === 'monthly_goals') currentStat = stats.monthlyGoals;
    else if (badge.type === 'monthly_xp') currentStat = stats.monthlyXP;
    else if (badge.type === 'monthly_night') currentStat = stats.monthlyNight;
    else if (badge.type === 'monthly_morning') currentStat = stats.monthlyMorning;
    else if (badge.type === 'streak') currentStat = stats.streak;
    else if (badge.type === 'level') currentStat = stats.level;

    let currentTier = 0;
    let currentTarget = 0;
    let nextTarget = badge.tiers[0].target;
    let colorClass = 'locked';

    for (let i = 0; i < badge.tiers.length; i++) {
        if (currentStat >= badge.tiers[i].target) {
            currentTier = badge.tiers[i].level;
            colorClass = badge.tiers[i].color;
            currentTarget = badge.tiers[i].target;
            nextTarget = (i + 1 < badge.tiers.length) ? badge.tiers[i+1].target : badge.tiers[i].target;
        } else {
            break;
        }
    }

    if (currentTier === badge.tiers.length) {
       return { 
            currentTier, currentStat, colorClass, progressPercent: 100, progressText: 'Max Level', 
            descText: badge.desc[currentLang].replace('{target}', currentLang === 'fa' ? toPersianDigits(currentTarget) : currentTarget), 
            remainingText: currentLang === 'fa' ? 'به بالاترین سطح رسیدی! 🎉' : 'Max Level Reached! 🎉' 
        };
    }

    const progressPercent = Math.min(100, (currentStat / nextTarget) * 100);
    
    let formattedStat = Math.floor(currentStat);
    if (badge.type === 'monthly_xp') formattedStat = Math.floor(currentStat).toLocaleString();

    const remaining = Math.ceil(nextTarget - currentStat);
    let remainingText = '';

    if (currentLang === 'fa') {
        remainingText = `${toPersianDigits(remaining)} تا دیگه مونده!`;
    } else {
        remainingText = `${remaining} more to go!`;
    }

    return { 
        currentTier, currentStat, colorClass, progressPercent, 
        progressText: `${formattedStat} / ${nextTarget}`,
        descText: badge.desc[currentLang].replace('{target}', currentLang === 'fa' ? toPersianDigits(nextTarget) : nextTarget),
        remainingText: remainingText
    };
}

function renderLeague() {
    const stats = calculateLeagueStats();
    const arenaEl = document.getElementById('league-arena');
    
    // ۱. اعمال رنگ به کل کادر لیگ
    if (arenaEl) {
        arenaEl.style.setProperty('--league-color', stats.leagueColor);
    }
    
    // ۲. آپدیت اسم لیگ
    const nameEl = document.getElementById('league-name');
    if (nameEl) {
        nameEl.innerText = currentLang === 'fa' ? stats.leagueName.replace('League', 'لیگ').replace('Bronze', 'برنز').replace('Silver', 'نقره‌ای').replace('Gold', 'طلایی').replace('Diamond', 'الماس').replace('Legend', 'افسانه‌ای') : stats.leagueName;
    }
    
    // ۳. آپدیت لِوِل
    const levelEl = document.getElementById('league-level');
    if (levelEl) levelEl.innerText = currentLang === 'fa' ? toPersianDigits(stats.level) : stats.level;
    
    // ۴. آپدیت نوار XP
    const xpFillEl = document.getElementById('league-xp-fill');
    if (xpFillEl) xpFillEl.style.width = `${stats.progressPercent}%`;
    
    const xpTextEl = document.getElementById('league-xp-text');
    if (xpTextEl) {
        // اضافه کردن کاما قبل از فارسی کردن اعداد
        const curStr = stats.currentLevelXP.toLocaleString('en-US');
        const nextStr = stats.xpForNext.toLocaleString('en-US');
        
        const cur = currentLang === 'fa' ? toPersianDigits(curStr) : curStr;
        const next = currentLang === 'fa' ? toPersianDigits(nextStr) : nextStr;
xpTextEl.innerHTML = `<span class="ltr-text">${cur} / ${next} XP</span>`;
    }

    // ۵. آپدیت کارت‌های آماری (Total Study, etc)
    const totalStudyEl = document.getElementById('league-total-study');
    if (totalStudyEl) totalStudyEl.innerText = formatDuration(stats.totalHours * 3600);
    
    const totalExEl = document.getElementById('league-total-exercises');
    if (totalExEl) totalExEl.innerText = currentLang === 'fa' ? toPersianDigits(stats.totalExercises) : stats.totalExercises;
    
    const streakEl = document.getElementById('league-streak');
    if (streakEl) {
        const streakVal = currentLang === 'fa' ? toPersianDigits(stats.streak) : stats.streak;
        const dayText = currentLang === 'fa' ? 'روز' : 'Days';
        streakEl.innerHTML = `${streakVal} <span style="font-size: 14px; font-weight: normal;">${dayText}</span>`;
    }

    // ۶. رندر کردن بج‌ها (Badges)
    const grid = document.getElementById('badges-grid');
    if (!grid) return;
    grid.innerHTML = '';

    BADGES_DATA.forEach(badge => {
        const tierInfo = getBadgeTierInfo(badge, stats);
        
        const card = document.createElement('div');
        card.className = `badge-card ${tierInfo.currentTier > 0 ? 'unlocked' : 'locked'} ${tierInfo.colorClass}`;
        card.onclick = () => openBadgeDetails(badge.id);
        
                card.innerHTML = `
            <div class="badge-icon-wrapper">
                <div class="badge-hexagon">
                    <i data-lucide="${badge.icon}"></i>
                </div>
                ${tierInfo.currentTier === 0 ? `<div class="badge-lock-icon"><i data-lucide="lock"></i></div>` : ''}
            </div>
            <div class="badge-level-tag">${currentLang === 'fa' ? 'سطح' : 'Level'} ${tierInfo.currentTier > 0 ? toPersianDigits(tierInfo.currentTier) : '0'}</div>
            <div class="badge-title">${badge.title[currentLang]}</div>
            <div class="badge-desc">${tierInfo.descText}</div>
            <div class="badge-remaining" style="font-size: 11px; color: var(--accent-blue); font-weight: 700; margin-top: 5px;">${tierInfo.remainingText}</div>
        `;
        grid.appendChild(card);
    });

    if (window.lucide) lucide.createIcons();
        // ===== محاسبه‌ی درصدهای واقعی (این هفته vs هفته‌ی قبل) =====
    try {
        const now = new Date();
        const dayOfWeek = now.getDay();
        const diffToSat = (dayOfWeek + 1) % 7;
        const thisWeekStart = new Date(now);
        thisWeekStart.setDate(now.getDate() - diffToSat);
        thisWeekStart.setHours(0, 0, 0, 0);
        const lastWeekStart = new Date(thisWeekStart);
        lastWeekStart.setDate(thisWeekStart.getDate() - 7);

        const thisWeekStr = getLocalDateStr(thisWeekStart);
        const lastWeekStr = getLocalDateStr(lastWeekStart);
        const todayStr = getLocalDateStr(now);

        let thisMin = 0, lastMin = 0, thisEx = 0, lastEx = 0;
        sessions.forEach(s => {
            if (!s.date) return;
            const mins = (s.duration || 0) / 60;
            const ex = s.exerciseCount || 0;
            if (s.date >= thisWeekStr && s.date <= todayStr) { thisMin += mins; thisEx += ex; }
            else if (s.date >= lastWeekStr && s.date < thisWeekStr) { lastMin += mins; lastEx += ex; }
        });

        const studyPct = lastMin > 0 ? Math.round(((thisMin - lastMin) / lastMin) * 100) : (thisMin > 0 ? 100 : 0);
        const exPct = lastEx > 0 ? Math.round(((thisEx - lastEx) / lastEx) * 100) : (thisEx > 0 ? 100 : 0);

        const updateTrend = (cardClass, pct) => {
            const card = document.querySelector(`.league-stat-card.${cardClass}`);
            if (!card) return;
            const el = card.querySelector('.stat-trend');
            if (!el) return;
            const pos = pct >= 0;
            el.className = 'stat-trend ' + (pos ? 'positive' : 'negative');
            el.style.color = pos ? 'var(--success-green)' : 'var(--danger-red)';
            el.style.background = pos ? 'rgba(74, 222, 128, 0.15)' : 'rgba(248, 113, 113, 0.15)';
            el.innerHTML = `<i data-lucide="${pos ? 'arrow-up-right' : 'arrow-down-right'}"></i> <span class="ltr-text">${pos ? '+' : ''}${pct}%</span>`;
        };
        updateTrend('stat-blue', studyPct);
        updateTrend('stat-purple', exPct);

        const streakTrendEl = document.querySelector('.league-stat-card.stat-orange .stat-trend');
        if (streakTrendEl) streakTrendEl.style.display = 'none';

        if (window.lucide) lucide.createIcons();
    } catch (e) { console.warn('league pct:', e); }
}

function openBadgeDetails(badgeId) {
    const badge = BADGES_DATA.find(b => b.id === badgeId);
    if (!badge) return;
    
    const stats = calculateLeagueStats();
    const tierInfo = getBadgeTierInfo(badge, stats);

    document.getElementById('badge-modal-title').innerText = badge.title[currentLang];
    document.getElementById('badge-modal-desc').innerText = tierInfo.descText;
        const actionEl = document.getElementById('badge-modal-action');
    if (actionEl) {
        actionEl.innerText = currentLang === 'fa' 
            ? `برای لول آپ بعدی: ${tierInfo.remainingText}` 
            : `To level up: ${tierInfo.remainingText}`;
    }
    
    const iconWrapper = document.getElementById('badge-modal-icon-wrapper');
    iconWrapper.className = `badge-hexagon ${tierInfo.colorClass}`;
    iconWrapper.style.width = '100px';
    iconWrapper.style.height = '110px';
    
    document.getElementById('badge-modal-icon').setAttribute('data-lucide', badge.icon);

    document.getElementById('badge-modal-tier').innerText = tierInfo.currentTier > 0 
        ? (currentLang === 'fa' ? `سطح ${toPersianDigits(tierInfo.currentTier)}` : `Level ${tierInfo.currentTier}`)
        : (currentLang === 'fa' ? 'قفل' : 'Locked');
        
    document.getElementById('badge-modal-tier').style.color = tierInfo.currentTier > 0 ? 'var(--text-main)' : 'var(--text-muted)';

    document.getElementById('badge-modal-progress').style.width = `${tierInfo.progressPercent}%`;
    document.getElementById('badge-modal-stats').innerText = tierInfo.progressText;

    document.getElementById('badge-details-modal').classList.add('active');
    if (window.lucide) lucide.createIcons();
}

function closeBadgeDetails() {
    document.getElementById('badge-details-modal').classList.remove('active');
}
// =========================================
// MAGIC HOVER GLOW TRACKER
// =========================================
document.addEventListener('mousemove', (e) => {
    // پیدا کردن نزدیک‌ترین کارتی که موس روی اون هست
    const card = e.target.closest('.slot-card, .session-card, .stat-card, .goal-card, .league-stat-card, .report-chip');
    
    if (card) {
        const rect = card.getBoundingClientRect();
        // محاسبه موقعیت موس نسبت به کارت
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // ست کردن مختصات روی متغیرهای CSS
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    }
});
// =========================================
// RIPPLE EFFECT LOGIC (موج کلیک روی دکمه‌ها)
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    // پیدا کردن تمام دکمه‌ها و عناصر کلیک‌شدنی
    const buttons = document.querySelectorAll(
        '.btn-primary, .btn-ghost, .btn-danger, .nav-item, .settings, .preset-pill, .toggle-btn, .lang-btn, .chart-toggle, .goal-type-btn, .report-chip, .reconnect-btn'
    );

    buttons.forEach(btn => {
        // اضافه کردن کلاس برای آماده‌سازی دکمه
        btn.classList.add('ripple-btn');

        btn.addEventListener('pointerdown', function (e) {
            // پیدا کردن مختصات کلیک
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // پیدا کردن بزرگترین ضلع دکمه برای اینکه موج کاملاً بپوشونه
            const size = Math.max(rect.width, rect.height);

            // ساخت المان موج
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x - size / 2}px`;
            ripple.style.top = `${y - size / 2}px`;

            // اضافه کردن به دکمه
            this.appendChild(ripple);

            // پاک کردن موج بعد از تموم شدن انیمیشن
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});
// =========================================
// 3D TILT LOGIC (DELEGATION - APPLIES TO ALL DYNAMIC CARDS)
// =========================================
document.addEventListener('mousemove', (e) => {
    // پیدا کردن نزدیک‌ترین کارتی که موس روی اون هست (شامل همه کارت‌ها حتی کارت لیگ)
const card = e.target.closest('.stat-card, .goal-card, .league-stat-card, .badge-card, .league-arena, .arch-stat-card, .card:not(.chart-card)');    
    if (!card) return;

    // اضافه کردن کلاس در صورت نیاز
    if (!card.classList.contains('tilt-card')) {
        card.classList.add('tilt-card');
    }

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // محاسبه زاویه چرخش (۱۰ درجه)
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    // اعمال چرخش
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    // حرکت دادن نور
    card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);
});

// برگردوندن کارت به حالت عادی وقتی موس ازش خارج میشه
document.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.slot-card, .session-card, .stat-card, .goal-card, .league-stat-card, .badge-card, .league-arena, .card, .chart-card');
    
    // چک میکنیم آیا واقعا از کارت خارج شدیم یا فقط بین اجزای داخلی کارت جابه‌جا شدیم
    if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    }
});

// DATE FORMATTER SYSTEM (SHAMSI / GREGORIAN)
// =========================================

function saveCalendarSettings() {
    const cal = document.getElementById('setting-calendar').value;
    localStorage.setItem('studybox_calendar', cal);
    
    updateDate(); // آپدیت هدر
    if (document.getElementById('report-page').style.display === 'flex') renderReport(); // آپدیت ریپورت
    showToast(t('settingsSaved'));
    FileStorage.scheduleSave();
}

function formatDisplayDate(dateInput, mode = 'full') {
    if (!dateInput) return '';
    const d = typeof dateInput === 'string' ? parseLocalDate(dateInput) : dateInput;
    const cal = localStorage.getItem('studybox_calendar') || 'shamsi';
    
    if (cal === 'shamsi') {
        if (currentLang === 'fa') {
            const options = mode === 'header' ? { month: 'long', day: 'numeric' } : { year: 'numeric', month: 'long', day: 'numeric' };
            return d.toLocaleDateString('fa-IR', options);
        } else {
            const persianMonths = ['Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar', 'Mehr', 'Aban', 'Azar', 'Dey', 'Bahman', 'Esfand'];
            const formatter = new Intl.DateTimeFormat('en-US-u-ca-persian', { day: 'numeric', month: 'numeric', year: 'numeric' });
            const parts = formatter.formatToParts(d);
            const day = parts.find(p => p.type === 'day').value;
            const monthIndex = parseInt(parts.find(p => p.type === 'month').value) - 1;
            const year = parts.find(p => p.type === 'year').value;
            
            if (mode === 'header') return `${day} ${persianMonths[monthIndex]}`;
            if (mode === 'chip') return `${persianMonths[monthIndex]} ${day}`;
            return `${day} ${persianMonths[monthIndex]} ${year}`;
        }
    } else {
        if (currentLang === 'en') {
            if (mode === 'header') return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
            if (mode === 'chip') return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); // 👈 حذف سال
            return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        } else {
            const faGregMonths = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];
            const day = toPersianDigits(d.getDate());
            const month = faGregMonths[d.getMonth()];
            const year = toPersianDigits(d.getFullYear());
            
            if (mode === 'header') return `${day} ${month}`;
            if (mode === 'chip') return `${month} ${day}`; // (اینجا از قبل درست بود)
            return `${day} ${month} ${year}`;
        }
    }
}// =========================================
// ARCHIVE LOGIC (NEW TAB)
// =========================================
let archCurrentDate = new Date();
let archSelectedDate = new Date();

function initArchive() {
    archCurrentDate = new Date();
    archSelectedDate = new Date();
    renderArchive();
}

function renderArchive() {
    renderArchiveCalendar();
    renderArchiveSummaries();
    renderArchiveDayDetails();
}

function getDaysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
}

function renderArchiveCalendar() {
    const grid = document.getElementById('archive-days-grid');
    const weekdaysRow = document.getElementById('archive-weekdays');
    const monthDisplay = document.getElementById('archive-month-display');
    if (!grid) return;

    const isShamsi = (localStorage.getItem('studybox_calendar') || 'shamsi') === 'shamsi';

    const weekdays = currentLang === 'fa' ? DAYS_FA : DAYS;
    weekdaysRow.innerHTML = weekdays.map(d => `<span>${d.substring(0, 3)}</span>`).join('');

    let displayYear, displayMonth, firstDayGregorian, daysInMonth;

    if (isShamsi) {
        // پیدا کردن سال و ماه شمسی
        const fmt = new Intl.DateTimeFormat('en-US-u-ca-persian', { year: 'numeric', month: 'numeric' });
        const parts = fmt.formatToParts(archCurrentDate);
        displayYear = parseInt(parts.find(p => p.type === 'year').value);
        displayMonth = parseInt(parts.find(p => p.type === 'month').value) - 1;

        // پیدا کردن اولین روز ماه شمسی (به تاریخ میلادی)
        let tempDate = new Date(archCurrentDate);
        let pDay;
        do {
            const pParts = new Intl.DateTimeFormat('en-US-u-ca-persian', { day: 'numeric' }).formatToParts(tempDate);
            pDay = parseInt(pParts.find(p => p.type === 'day').value);
            if (pDay !== 1) tempDate.setDate(tempDate.getDate() - 1);
        } while (pDay !== 1);
        
        firstDayGregorian = new Date(tempDate);
        firstDayGregorian.setHours(0,0,0,0);

        // محاسبه دقیق تعداد روزهای این ماه شمسی
        daysInMonth = 0;
        let iterDate = new Date(firstDayGregorian);
        let currentPm = displayMonth + 1;
        while (true) {
            const pParts = new Intl.DateTimeFormat('en-US-u-ca-persian', { month: 'numeric' }).formatToParts(iterDate);
            const pm = parseInt(pParts.find(p => p.type === 'month').value);
            if (pm !== currentPm) break;
            daysInMonth++;
            iterDate.setDate(iterDate.getDate() + 1);
        }
    } else {
        // محاسبات میلادی
        displayYear = archCurrentDate.getFullYear();
        displayMonth = archCurrentDate.getMonth();
        firstDayGregorian = new Date(archCurrentDate.getFullYear(), archCurrentDate.getMonth(), 1);
        daysInMonth = getDaysInMonth(displayYear, displayMonth);
    }

    // پر کردن منوی انتخاب سال
    const yearSelect = document.getElementById('archive-year-select');
    if (yearSelect) {
        let options = '';
        for (let y = displayYear - 5; y <= displayYear + 5; y++) {
            const isSelected = y === displayYear ? 'selected' : '';
            options += `<option value="${y}" ${isSelected}>${currentLang === 'fa' ? toPersianDigits(y) : y}</option>`;
        }
        yearSelect.innerHTML = options;
    }

    // نمایش نام ماه
    if (isShamsi) {
        const persianMonths = ['Farvardin', 'Ordibehesht', 'Khordad', 'Tir', 'Mordad', 'Shahrivar', 'Mehr', 'Aban', 'Azar', 'Dey', 'Bahman', 'Esfand'];
        const persianMonthsFa = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
        monthDisplay.innerText = currentLang === 'fa' ? persianMonthsFa[displayMonth] : persianMonths[displayMonth];
    } else {
        monthDisplay.innerText = archCurrentDate.toLocaleDateString(currentLang === 'fa' ? 'fa-IR' : 'en-US', { month: 'long' });
    }

    // پیدا کردن روز اول هفته (شنبه = 0)
    let startDayOfWeek = firstDayGregorian.getDay(); // 0 = Sunday
    startDayOfWeek = (startDayOfWeek + 1) % 7; 

    grid.innerHTML = '';
    
    // خانه‌های خالی اول ماه
    for (let i = 0; i < startDayOfWeek; i++) {
        grid.innerHTML += `<div class="calendar-day empty"></div>`;
    }

    const today = new Date();
    today.setHours(0,0,0,0);

    // رسم روزهای ماه
    for (let d = 1; d <= daysInMonth; d++) {
        const cellDate = new Date(firstDayGregorian);
        cellDate.setDate(cellDate.getDate() + d - 1); // تاریخ واقعی میلادی این روز
        
        const dateStr = getLocalDateStr(cellDate);
        const hasData = sessions.some(s => s.date === dateStr);
        const isSelected = getLocalDateStr(archSelectedDate) === dateStr;
        const isFuture = cellDate > today;
        const isToday = cellDate.getTime() === today.getTime();

        let classes = 'calendar-day';
        if (hasData) classes += ' has-data';
        if (isSelected) classes += ' selected';
        if (isFuture) classes += ' future';
        if (isToday) classes += ' today';

        const displayDayNum = currentLang === 'fa' ? toPersianDigits(d) : d;
        
        // اینجا تاریخ میلادی (dateStr) رو پاس میدیم تا موقع کلیک، درست فیلتر کنه
        grid.innerHTML += `<div class="${classes}" onclick="selectArchiveDay('${dateStr}')">${displayDayNum}</div>`;
    }
    
    if (window.lucide) lucide.createIcons();
}

// این تابع رو هم کامل جایگزین کنید
function selectArchiveDay(dateStr) {
    const newDate = parseLocalDate(dateStr);
    const today = new Date();
    today.setHours(0,0,0,0);
    newDate.setHours(0,0,0,0);
    
    if (newDate > today) return; // روزهای آینده غیرفعال هستند
    
    archSelectedDate = newDate;
    renderArchive();
}

function prevArchiveMonth() {
    archCurrentDate.setMonth(archCurrentDate.getMonth() - 1);
    renderArchive();
}

function nextArchiveMonth() {
    archCurrentDate.setMonth(archCurrentDate.getMonth() + 1);
    renderArchive();
}

function goToTodayArchive() {
    archCurrentDate = new Date();
    archSelectedDate = new Date();
    renderArchive();
}

function renderArchiveSummaries() {
    // آمار این ماه
    const mYear = archCurrentDate.getFullYear();
    const mMonth = archCurrentDate.getMonth();
    const monthSessions = sessions.filter(s => {
        const d = parseLocalDate(s.date);
        return d.getFullYear() === mYear && d.getMonth() === mMonth;
    });

    const mStudySecs = monthSessions.reduce((sum, s) => sum + s.duration, 0);
    const mExercises = monthSessions.reduce((sum, s) => sum + (s.exerciseCount || 0), 0);
    
    document.getElementById('arch-month-study').innerText = formatDuration(mStudySecs);
    document.getElementById('arch-month-exercises').innerText = currentLang === 'fa' ? toPersianDigits(mExercises) : mExercises;
    document.getElementById('arch-month-top').innerText = getTopSubject(monthSessions);

    // آمار کل
    const allStudySecs = sessions.reduce((sum, s) => sum + s.duration, 0);
    const allExercises = sessions.reduce((sum, s) => sum + (s.exerciseCount || 0), 0);
    
    document.getElementById('arch-all-study').innerText = formatDuration(allStudySecs);
    document.getElementById('arch-all-exercises').innerText = currentLang === 'fa' ? toPersianDigits(allExercises) : allExercises;
    document.getElementById('arch-all-top').innerText = getTopSubject(sessions);
}

function getTopSubject(sessArray) {
    if (sessArray.length === 0) return '-';
    const subjMap = {};
    sessArray.forEach(s => {
        subjMap[s.subject] = (subjMap[s.subject] || 0) + s.duration;
    });
    let top = '-', max = 0;
    for (const [sub, dur] of Object.entries(subjMap)) {
        if (dur > max) { max = dur; top = sub; }
    }
    // ترجمه اسم درس
    for (const grade in SUBJECTS_DATA) {
        const list = Array.isArray(SUBJECTS_DATA[grade]) ? SUBJECTS_DATA[grade] : Object.values(SUBJECTS_DATA[grade]).flat();
        const found = list.find(x => x.en === top);
        if (found) { top = currentLang === 'fa' ? found.fa : found.en; break; }
    }
    return top;
}

function renderArchiveDayDetails() {
    const statsContainer = document.getElementById('archive-day-stats-container');
    const reportContainer = document.getElementById('archive-report-container');
    const reportTitle = document.getElementById('archive-report-title');
    const tbody = document.getElementById('archive-report-tbody');
    
    if (!statsContainer) return;

    const dateStr = getLocalDateStr(archSelectedDate);
    const today = new Date(); today.setHours(0,0,0,0);
    const selected = new Date(archSelectedDate); selected.setHours(0,0,0,0);
    
    // بررسی اینکه آیا روز آینده است
    if (selected > today) {
        statsContainer.innerHTML = `
            <div class="arch-empty-state">
                <i data-lucide="clock"></i>
                <span>${currentLang === 'fa' ? 'هنوز به این روز نرسیدیم.' : 'This day hasn\'t arrived yet.'}</span>
            </div>`;
        reportContainer.style.display = 'none';
        if (window.lucide) lucide.createIcons();
        return;
    }

    const daySessions = sessions.filter(s => s.date === dateStr);
    
    if (daySessions.length === 0) {
        statsContainer.innerHTML = `
            <div class="arch-empty-state">
                <i data-lucide="calendar-x"></i>
                <span>${currentLang === 'fa' ? 'هیچ مطالعه‌ای در این روز ثبت نشده.' : 'No study recorded on this day.'}</span>
            </div>`;
        reportContainer.style.display = 'none';
        if (window.lucide) lucide.createIcons();
        return;
    }

    // نمایش آمار روز
    const totalSecs = daySessions.reduce((sum, s) => sum + s.duration, 0);
    const totalEx = daySessions.reduce((sum, s) => sum + (s.exerciseCount || 0), 0);
    const topSub = getTopSubject(daySessions);

    statsContainer.innerHTML = `
        <div class="arch-stat-card">
            <div class="arch-stat-icon blue"><i data-lucide="clock"></i></div>
            <div class="arch-stat-info">
                <span class="arch-stat-val">${formatDuration(totalSecs)}</span>
                <span class="arch-stat-lbl">${currentLang === 'fa' ? 'مدت مطالعه' : 'Study Time'}</span>
            </div>
        </div>
        <div class="arch-stat-card">
            <div class="arch-stat-icon purple"><i data-lucide="pencil"></i></div>
            <div class="arch-stat-info">
                <span class="arch-stat-val">${currentLang === 'fa' ? toPersianDigits(totalEx) : totalEx}</span>
                <span class="arch-stat-lbl">${currentLang === 'fa' ? 'تمرینات' : 'Exercises'}</span>
            </div>
        </div>
        <div class="arch-stat-card">
            <div class="arch-stat-icon amber"><i data-lucide="star"></i></div>
            <div class="arch-stat-info">
                <span class="arch-stat-val" style="font-size: 16px;">${topSub}</span>
                <span class="arch-stat-lbl">${currentLang === 'fa' ? 'درس تاپ' : 'Top Subject'}</span>
            </div>
        </div>
    `;

    // بررسی شرط دو هفته اخیر برای نمایش گزارش کامل
    const diffTime = Math.abs(today - selected);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 14) {
        reportContainer.style.display = 'block';
        reportTitle.innerText = currentLang === 'fa' ? 'گزارش کامل فقط برای دو هفته اخیر در دسترس است.' : 'Full report available only for the last 14 days.';
        document.getElementById('archive-report-table').style.display = 'none';
    } else {
        reportContainer.style.display = 'block';
        document.getElementById('archive-report-table').style.display = 'table';
        
        const d = parseLocalDate(dateStr);
        const dateFormatted = formatDisplayDate(d, 'full');
        reportTitle.innerText = `${currentLang === 'fa' ? 'گزارش کامل' : 'Full Day Report'} - ${dateFormatted}`;
        tbody.innerHTML = '';
        daySessions.sort((a, b) => timeToMins(a.startTimeStr) - timeToMins(b.startTimeStr)).forEach(s => {
            let displaySubject = s.subject;
            for (const grade in SUBJECTS_DATA) {
                const list = Array.isArray(SUBJECTS_DATA[grade]) ? SUBJECTS_DATA[grade] : Object.values(SUBJECTS_DATA[grade]).flat();
                const found = list.find(x => x.en === s.subject);
                if (found) { displaySubject = currentLang === 'fa' ? found.fa : found.en; break; }
            }
            const dotColor = subjectColorMap[s.subject] || '#38bdf8';
            
            tbody.innerHTML += `
                <tr>
                    <td>
                        <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${dotColor}; margin-right:6px;"></span>
                        <span style="cursor: pointer; border-bottom: 1px dashed var(--text-muted);" onclick="openSessionDetailsModal('${s.id}')">${escapeHTML(displaySubject)}</span>
                    </td>
                    <td>${escapeHTML(s.startTimeStr)}</td>
                    <td>${escapeHTML(s.endTimeStr)}</td>
                    <td style="font-weight:600; color:var(--success-green);">${formatDuration(s.duration)}</td>
                    <td style="font-weight:600;">${currentLang === 'fa' ? toPersianDigits(s.exerciseCount || 0) : (s.exerciseCount || 0)}</td>
                </tr>
            `;
        });
    }
    
    if (window.lucide) lucide.createIcons();
}
function changeArchiveYear(newYear) {
    const isShamsi = (localStorage.getItem('studybox_calendar') || 'shamsi') === 'shamsi';
    const currentDisplayYear = isShamsi 
        ? parseInt(new Intl.DateTimeFormat('en-US-u-ca-persian', { year: 'numeric' }).format(archCurrentDate)) 
        : archCurrentDate.getFullYear();
    
    const diff = parseInt(newYear) - currentDisplayYear;
    archCurrentDate.setFullYear(archCurrentDate.getFullYear() + diff);
    
    // تنظیم روز به 1 تا اگر مثلا 31 ماه بود و رفتیم به ماه 30 روزه خطا نده
    archCurrentDate.setDate(1); 
    
    renderArchive();
}
// =========================================
// LEVEL UP DETECTOR & MODAL
// =========================================
function checkLevelUp() {
    const stats = calculateLeagueStats();
    const lastLevel = parseInt(localStorage.getItem('studybox_last_level') || '0');
    
    // پرینت کردن مقادیر توی کنسول برای تست
    console.log("Current Level:", stats.level, "| Last Saved Level:", lastLevel);

    if (lastLevel === 0) {
        localStorage.setItem('studybox_last_level', stats.level);
        return;
    }

    if (stats.level > lastLevel) {
        console.log("🚀 LEVEL UP TRIGGERED!");
        showLevelUpModal(stats.level, stats.leagueName, stats.leagueColor);
        localStorage.setItem('studybox_last_level', stats.level);
        localStorage.setItem('studybox_last_league', stats.leagueName);
    }
}

function showLevelUpModal(level, leagueName, leagueColor) {
    // تنظیم مقادیر روی مودال
    document.getElementById('level-up-number').innerText = currentLang === 'fa' ? toPersianDigits(level) : level;
    document.getElementById('level-up-league-name').innerText = currentLang === 'fa' 
        ? leagueName.replace('League', 'لیگ').replace('Bronze', 'برنز').replace('Silver', 'نقره‌ای').replace('Gold', 'طلایی').replace('Diamond', 'الماس').replace('Legend', 'افسانه‌ای') 
        : leagueName;
    
    // تغییر رنگ درخشش و آیکون بر اساس لیگ جدید
    const glowEl = document.getElementById('level-up-glow');
    if (glowEl) glowEl.style.background = leagueColor;
    
    const iconEl = document.getElementById('level-up-icon');
    if (iconEl) {
        iconEl.style.color = leagueColor;
        iconEl.style.filter = `drop-shadow(0 0 20px ${leagueColor})`;
    }

    // باز کردن مودال و پخش کانفتی
    document.getElementById('level-up-modal').classList.add('active');
    if (window.lucide) lucide.createIcons();
    showConfetti();
}

function closeLevelUpModal() {
    document.getElementById('level-up-modal').classList.remove('active');
}
// =========================================
// SAVE & LOAD CLASSES LOGIC
// =========================================

function saveClasses() {
    if (slots.length === 0) {
        return showToast(t('noClasses'), 'error');
    }
    try {
        // ذخیره کل اسلات‌ها در یک کلید جداگانه در حافظه مرورگر
        localStorage.setItem('studybox_saved_classes_v1', JSON.stringify(slots));
        showToast(t('classesSaved'));
        
        // ذخیره در فایل متصل (در صورت وجود)
        if (typeof FileStorage !== 'undefined') {
            FileStorage.scheduleSave();
        }
    } catch (e) {
        console.error(e);
        showToast('Error saving classes', 'error');
    }
}

function loadClasses() {
    const saved = localStorage.getItem('studybox_saved_classes_v1');
    if (!saved) {
        return showToast(t('noSavedClasses'), 'error');
    }
    
    showConfirm(t('loadClasses'), t('confirmLoadClasses'), () => {
        try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
                // جایگزینی کلاس‌های فعلی با کلاس‌های ذخیره شده
                slots = parsed;
                saveData();
                renderAll();
                
                if (typeof updateGoalsProgress === 'function') updateGoalsProgress();
                if (document.getElementById('report-page').style.display === 'flex') renderReport();
                
                showToast(t('classesLoaded'));
            }
        } catch (e) {
            console.error(e);
            showToast('Error loading classes', 'error');
        }
    });
}
// =========================================
// LEADERBOARD SYSTEM v2 (Standalone Tab)
// =========================================
let lbCurrentPeriod = 'daily';
let lbCurrentMetric = 'xp';
let lbDataCache = null;
let lbCacheTime = 0;
const LB_CACHE_DURATION = 30000;

function injectLeaderboardStyles() {
    if (document.getElementById('lb-styles')) return;
    const style = document.createElement('style');
    style.id = 'lb-styles';
    style.textContent = `
        /* ============ LEADERBOARD HERO ============ */
        .lb-hero {
            position: relative;
            padding: 36px 24px;
            border-radius: 24px;
            background: linear-gradient(135deg, rgba(56, 189, 248, 0.15), rgba(192, 132, 252, 0.15), rgba(251, 191, 36, 0.1));
            border: 1px solid rgba(192, 132, 252, 0.35);
            overflow: hidden;
            margin-bottom: 24px;
            animation: lbHeroIn 0.6s ease-out;
        }
        @keyframes lbHeroIn {
            from { opacity: 0; transform: translateY(-15px); }
            to { opacity: 1; transform: translateY(0); }
        }
        body.light-mode .lb-hero {
            background: linear-gradient(135deg, rgba(186, 230, 253, 0.6), rgba(233, 213, 255, 0.5), rgba(254, 243, 199, 0.5));
            border-color: rgba(147, 51, 234, 0.3);
        }
        .lb-hero-orbs { position: absolute; inset: 0; pointer-events: none; }
        .lb-hero-orb {
            position: absolute; border-radius: 50%; filter: blur(50px);
            animation: lbOrbFloat 10s ease-in-out infinite;
        }
        .lb-hero-orb.orb-a { width: 180px; height: 180px; background: #38bdf8; top: -40px; right: -30px; opacity: 0.5; }
        .lb-hero-orb.orb-b { width: 160px; height: 160px; background: #c084fc; bottom: -50px; left: -20px; opacity: 0.45; animation-delay: -3s; }
        .lb-hero-orb.orb-c { width: 120px; height: 120px; background: #fbbf24; top: 40%; left: 45%; opacity: 0.3; animation-delay: -6s; }
        @keyframes lbOrbFloat {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(20px, -30px) scale(1.1); }
        }
        .lb-hero-content { position: relative; z-index: 2; text-align: center; }
        .lb-hero-icon {
            display: inline-flex; align-items: center; justify-content: center;
            width: 78px; height: 78px; border-radius: 22px;
            background: linear-gradient(135deg, #fbbf24, #f59e0b);
            color: #fff; margin-bottom: 16px;
            box-shadow: 0 12px 30px rgba(251, 191, 36, 0.5), 0 0 40px rgba(251, 191, 36, 0.3);
            animation: lbCrownFloat 3s ease-in-out infinite;
        }
        .lb-hero-icon svg { width: 40px; height: 40px; }
        @keyframes lbCrownFloat {
            0%, 100% { transform: translateY(0) rotate(-3deg); }
            50% { transform: translateY(-8px) rotate(3deg); }
        }
        .lb-hero-title {
            font-family: 'Outfit', 'Vazirmatn', sans-serif;
            font-size: 30px; font-weight: 800;
            background: linear-gradient(135deg, #fbbf24, #c084fc, #38bdf8);
            background-size: 200% auto;
            -webkit-background-clip: text; -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: lbTitleShine 4s linear infinite;
            margin-bottom: 8px;
        }
        @keyframes lbTitleShine {
            to { background-position: 200% center; }
        }
        .lb-hero-sub {
            color: var(--text-muted, #8a9ab8);
            font-size: 14px; line-height: 1.7; max-width: 480px; margin: 0 auto;
        }

        /* ============ CONTROLS ============ */
        .lb-controls {
            display: flex; gap: 16px; flex-wrap: wrap;
            margin-bottom: 28px;
            animation: lbControlsIn 0.5s ease-out 0.1s backwards;
        }
        @keyframes lbControlsIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .lb-control-group { flex: 1 1 240px; min-width: 0; }
        .lb-control-label {
            display: flex; align-items: center; gap: 6px;
            font-size: 12px; font-weight: 700;
            color: var(--text-muted, #8a9ab8);
            text-transform: uppercase; letter-spacing: 0.5px;
            margin-bottom: 8px;
        }
        .lb-control-label svg { width: 14px; height: 14px; }
        .lb-period-tabs, .lb-metric-tabs {
            display: flex; gap: 4px;
            background: rgba(0, 0, 0, 0.2);
            border: 1px solid var(--border-color, rgba(255,255,255,0.08));
            border-radius: 14px; padding: 4px;
        }
        body.light-mode .lb-period-tabs, body.light-mode .lb-metric-tabs {
            background: rgba(0, 0, 0, 0.04);
        }
        .lb-period-tab, .lb-metric-tab {
            flex: 1;
            background: transparent; border: none;
            color: var(--text-muted, #8a9ab8);
            padding: 9px 14px; border-radius: 10px;
            font-family: 'Vazirmatn', sans-serif;
            font-size: 13px; font-weight: 600;
            cursor: pointer; transition: 0.22s;
            white-space: nowrap;
            display: inline-flex; align-items: center; justify-content: center; gap: 5px;
        }
        .lb-metric-tab svg { width: 14px; height: 14px; }
        .lb-period-tab:hover, .lb-metric-tab:hover { color: var(--text-main, #fff); }
        .lb-period-tab.active {
            background: linear-gradient(135deg, #38bdf8, #0ea5e9);
            color: #fff;
            box-shadow: 0 4px 12px rgba(56, 189, 248, 0.4);
        }
        .lb-metric-tab.active {
            background: linear-gradient(135deg, #c084fc, #a855f7);
            color: #fff;
            box-shadow: 0 4px 12px rgba(192, 132, 252, 0.4);
        }

        /* ============ PODIUM (Top 3) ============ */
        .lb-podium-wrap {
            position: relative;
            padding: 20px 0 10px;
            margin-bottom: 28px;
            animation: lbPodiumWrapIn 0.6s ease-out 0.2s backwards;
        }
        @keyframes lbPodiumWrapIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .lb-podium {
            display: flex; justify-content: center; align-items: flex-end;
            gap: 14px; min-height: 300px;
        }
        .lb-podium-spot {
            flex: 0 1 190px;
            display: flex; flex-direction: column; align-items: center;
            padding: 18px 12px 22px;
            border-radius: 20px;
            background: var(--card-bg, rgba(16, 26, 46, 0.55));
            border: 1px solid var(--border-color, rgba(255,255,255,0.08));
            backdrop-filter: blur(14px);
            position: relative;
            animation: lbPodiumSpotIn 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
            overflow: hidden;
            transition: transform 0.3s;
        }
        .lb-podium-spot.rank-1 { animation-delay: 0.15s; order: 2; }
        .lb-podium-spot.rank-2 { animation-delay: 0.3s; order: 1; }
        .lb-podium-spot.rank-3 { animation-delay: 0.45s; order: 3; }
        @keyframes lbPodiumSpotIn {
            from { opacity: 0; transform: translateY(40px) scale(0.85); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .lb-podium-spot::before {
            content: ''; position: absolute; inset: 0;
            opacity: 0; transition: opacity 0.3s; pointer-events: none;
        }
        .lb-podium-spot.rank-1::before {
            background: radial-gradient(circle at 50% 0%, rgba(251, 191, 36, 0.35), transparent 65%);
            opacity: 1;
        }
        .lb-podium-spot.rank-2::before {
            background: radial-gradient(circle at 50% 0%, rgba(148, 163, 184, 0.25), transparent 65%);
            opacity: 1;
        }
        .lb-podium-spot.rank-3::before {
            background: radial-gradient(circle at 50% 0%, rgba(205, 127, 50, 0.25), transparent 65%);
            opacity: 1;
        }
        .lb-podium-spot > * { position: relative; z-index: 1; }
        .lb-podium-spot:hover { transform: translateY(-4px); }
        .lb-podium-spot.rank-1 {
            flex: 0 1 210px;
            padding-top: 24px;
            padding-bottom: 32px;
            border-color: rgba(251, 191, 36, 0.55);
            box-shadow: 0 0 50px rgba(251, 191, 36, 0.35), 0 20px 50px rgba(0, 0, 0, 0.3);
        }
        .lb-podium-spot.rank-2 {
            border-color: rgba(148, 163, 184, 0.5);
            box-shadow: 0 0 30px rgba(148, 163, 184, 0.2), 0 15px 40px rgba(0, 0, 0, 0.25);
        }
        .lb-podium-spot.rank-3 {
            border-color: rgba(205, 127, 50, 0.5);
            box-shadow: 0 0 30px rgba(205, 127, 50, 0.2), 0 15px 40px rgba(0, 0, 0, 0.25);
        }
        .lb-podium-spot.is-current {
            border-color: var(--accent-blue, #38bdf8);
            box-shadow: 0 0 40px rgba(56, 189, 248, 0.5), inset 0 0 20px rgba(56, 189, 248, 0.1);
        }

        .lb-podium-medal {
            font-size: 34px; line-height: 1;
            margin-bottom: 8px;
            filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.4));
            animation: lbMedalBounce 2s ease-in-out infinite;
        }
        @keyframes lbMedalBounce {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-4px) scale(1.08); }
        }
        .lb-podium-avatar-wrap {
            position: relative;
            width: 76px; height: 76px;
            margin-bottom: 12px;
        }
        .lb-podium-spot.rank-1 .lb-podium-avatar-wrap { width: 88px; height: 88px; }
        .lb-podium-avatar-wrap::after {
            content: ''; position: absolute; inset: -8px;
            border-radius: 50%;
            border: 2px dashed rgba(251, 191, 36, 0.6);
            animation: lbAvatarSpin 12s linear infinite;
        }
        .lb-podium-spot.rank-2 .lb-podium-avatar-wrap::after {
            border-color: rgba(148, 163, 184, 0.6);
        }
        .lb-podium-spot.rank-3 .lb-podium-avatar-wrap::after {
            border-color: rgba(205, 127, 50, 0.6);
        }
        @keyframes lbAvatarSpin { to { transform: rotate(360deg); } }
        .lb-podium-avatar {
            width: 100%; height: 100%;
            border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            color: #fff; font-family: 'Outfit', sans-serif;
            font-size: 30px; font-weight: 800;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4), inset 0 2px 0 rgba(255, 255, 255, 0.2);
            position: relative; z-index: 1;
        }
        .lb-podium-spot.rank-1 .lb-podium-avatar { font-size: 36px; }
        .lb-podium-crown {
            position: absolute; top: -18px; left: 50%; transform: translateX(-50%);
            font-size: 30px; z-index: 3;
            animation: lbCrownSwing 2.4s ease-in-out infinite;
        }
        @keyframes lbCrownSwing {
            0%, 100% { transform: translateX(-50%) rotate(-8deg); }
            50% { transform: translateX(-50%) rotate(8deg); }
        }
        .lb-podium-name {
            font-family: 'Vazirmatn', sans-serif;
            font-size: 14px; font-weight: 800;
            color: var(--text-main, #fff);
            text-align: center;
            margin-bottom: 4px;
            white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            max-width: 100%;
            line-height: 1.3;
        }
        .lb-podium-spot.rank-1 .lb-podium-name { font-size: 15.5px; }
        .lb-podium-you {
            color: var(--accent-blue, #38bdf8);
            font-size: 11px; font-weight: 700;
        }
        .lb-podium-league {
            display: inline-flex; align-items: center; gap: 5px;
            padding: 4px 10px; border-radius: 20px;
            font-family: 'Vazirmatn', sans-serif;
            font-size: 11px; font-weight: 700;
            margin-bottom: 10px;
            background: rgba(0, 0, 0, 0.2);
        }
        .lb-podium-value {
            font-family: 'Outfit', 'JetBrains Mono', monospace;
            font-size: 18px; font-weight: 800;
            color: var(--accent-blue, #38bdf8);
            text-shadow: 0 0 20px rgba(56, 189, 248, 0.4);
            text-align: center;
        }
        .lb-podium-spot.rank-1 .lb-podium-value { color: #fbbf24; font-size: 20px; text-shadow: 0 0 20px rgba(251, 191, 36, 0.5); }
        .lb-podium-spot.rank-2 .lb-podium-value { color: #cbd5e1; }
        .lb-podium-spot.rank-3 .lb-podium-value { color: #d97706; }

        /* ============ REST LIST (Rank 4+) ============ */
        .lb-rest-section {
            background: var(--card-bg, rgba(16, 26, 46, 0.55));
            border: 1px solid var(--border-color, rgba(255,255,255,0.08));
            border-radius: 20px;
            padding: 20px;
            backdrop-filter: blur(14px);
            animation: lbRestIn 0.6s ease-out 0.35s backwards;
            position: relative;
            overflow: hidden;
        }
        .lb-rest-section::before {
            content: ''; position: absolute; top: 0; left: 10%; right: 10%; height: 1px;
            background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.4), transparent);
        }
        @keyframes lbRestIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .lb-rest-header {
            display: grid;
            grid-template-columns: 60px 1fr 140px 130px;
            gap: 12px;
            padding: 0 12px 12px;
            border-bottom: 1px solid var(--border-color, rgba(255,255,255,0.08));
            margin-bottom: 12px;
            font-size: 11px; font-weight: 700;
            color: var(--text-muted, #8a9ab8);
            text-transform: uppercase; letter-spacing: 0.5px;
        }
        .lb-rest-list { display: flex; flex-direction: column; gap: 8px; }
        .lb-rest-row {
            display: grid;
            grid-template-columns: 60px 1fr 140px 130px;
            gap: 12px;
            align-items: center;
            padding: 12px 14px;
            background: rgba(0, 0, 0, 0.15);
            border: 1px solid var(--border-color, rgba(255,255,255,0.08));
            border-radius: 14px;
            transition: all 0.25s;
            animation: lbRestRowIn 0.4s ease-out backwards;
        }
        body.light-mode .lb-rest-row { background: rgba(0, 0, 0, 0.03); }
        @keyframes lbRestRowIn {
            from { opacity: 0; transform: translateX(-15px); }
            to { opacity: 1; transform: translateX(0); }
        }
        .lb-rest-row:hover {
            border-color: rgba(56, 189, 248, 0.4);
            background: rgba(56, 189, 248, 0.06);
            transform: translateX(-4px);
            box-shadow: 0 6px 20px rgba(56, 189, 248, 0.15);
        }
        .lb-rest-row.is-current {
            border-color: var(--accent-blue, #38bdf8);
            background: linear-gradient(135deg, rgba(56, 189, 248, 0.12), rgba(192, 132, 252, 0.08));
            box-shadow: 0 0 25px rgba(56, 189, 248, 0.25), inset 0 0 15px rgba(56, 189, 248, 0.08);
        }
        .lb-rest-row.no-activity { opacity: 0.55; }
        .lb-rest-rank {
            text-align: center;
            font-family: 'Outfit', sans-serif;
            font-size: 15px; font-weight: 800;
            color: var(--text-muted, #8a9ab8);
        }
        .lb-rest-user {
            display: flex; align-items: center; gap: 12px;
            min-width: 0;
        }
        .lb-rest-avatar {
            width: 40px; height: 40px; border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            color: #fff; font-family: 'Outfit', sans-serif;
            font-size: 15px; font-weight: 800;
            flex-shrink: 0;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3);
        }
        .lb-rest-info {
            min-width: 0; flex: 1;
        }
        .lb-rest-name {
            font-family: 'Vazirmatn', sans-serif;
            font-size: 14px; font-weight: 700;
            color: var(--text-main, #fff);
            white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            margin-bottom: 2px;
        }
        .lb-rest-you {
            color: var(--accent-blue, #38bdf8);
            font-size: 11px; font-weight: 700;
        }
        .lb-rest-level {
            font-family: 'Vazirmatn', sans-serif;
            font-size: 11px; font-weight: 600;
            color: var(--text-muted, #8a9ab8);
        }
        .lb-rest-league {
            display: inline-flex; align-items: center; gap: 5px;
            padding: 4px 10px; border-radius: 20px;
            font-family: 'Vazirmatn', sans-serif;
            font-size: 11.5px; font-weight: 700;
            background: rgba(0, 0, 0, 0.15);
            white-space: nowrap;
            justify-self: start;
        }
        .lb-rest-value {
            font-family: 'Outfit', 'JetBrains Mono', monospace;
            font-size: 14px; font-weight: 800;
            color: var(--accent-blue, #38bdf8);
            text-align: left;
            white-space: nowrap;
        }

        /* ============ CURRENT USER PIN ============ */
        .lb-current-pin {
            margin-top: 18px;
            padding: 4px;
            background: linear-gradient(135deg, rgba(56, 189, 248, 0.4), rgba(192, 132, 252, 0.4));
            border-radius: 18px;
            animation: lbPinIn 0.5s ease-out 0.5s backwards;
        }
        @keyframes lbPinIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .lb-current-pin-inner {
            background: var(--bg-color, #03050f);
            border-radius: 15px;
            padding: 12px 14px;
            display: grid;
            grid-template-columns: 60px 1fr 140px 130px;
            gap: 12px;
            align-items: center;
        }
        body.light-mode .lb-current-pin-inner { background: #fff; }

        /* ============ STATES ============ */
        .lb-empty-state, .lb-loader-state {
            text-align: center; padding: 50px 20px;
            color: var(--text-muted, #8a9ab8);
            font-family: 'Vazirmatn', sans-serif;
            font-size: 14px; line-height: 1.8;
        }
        .lb-empty-icon {
            display: inline-flex; margin-bottom: 14px;
            color: var(--accent-blue, #38bdf8);
            animation: lbFloat 3s ease-in-out infinite;
        }
        .lb-empty-icon svg { width: 56px; height: 56px; opacity: 0.8; }
        @keyframes lbFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
        }
        .lb-empty-icon-sm { width: 40px; height: 40px; opacity: 0.5; margin-bottom: 10px; }
        .lb-spinner {
            display: inline-block;
            width: 34px; height: 34px;
            border-radius: 50%;
            border: 3px solid rgba(56, 189, 248, 0.15);
            border-top-color: var(--accent-blue, #38bdf8);
            animation: lbSpin 0.9s linear infinite;
            margin-bottom: 14px;
        }
        @keyframes lbSpin { to { transform: rotate(360deg); } }

        /* ============ RESPONSIVE ============ */
        @media (max-width: 900px) {
            .lb-podium { gap: 8px; min-height: 260px; }
            .lb-podium-spot { flex: 0 1 150px; padding: 14px 8px 18px; }
            .lb-podium-spot.rank-1 { flex: 0 1 170px; }
            .lb-podium-avatar-wrap { width: 60px; height: 60px; }
            .lb-podium-spot.rank-1 .lb-podium-avatar-wrap { width: 70px; height: 70px; }
            .lb-podium-avatar { font-size: 24px; }
            .lb-podium-spot.rank-1 .lb-podium-avatar { font-size: 28px; }
            .lb-podium-name { font-size: 12px; }
            .lb-podium-spot.rank-1 .lb-podium-name { font-size: 13px; }
            .lb-podium-value { font-size: 15px; }
            .lb-podium-spot.rank-1 .lb-podium-value { font-size: 17px; }
            .lb-rest-header, .lb-rest-row, .lb-current-pin-inner {
                grid-template-columns: 40px 1fr 90px 100px;
            }
            .lb-rest-header { font-size: 10px; padding: 0 8px 10px; }
            .lb-rest-row { padding: 10px 10px; gap: 8px; }
            .lb-rest-avatar { width: 34px; height: 34px; font-size: 13px; }
            .lb-rest-name { font-size: 12.5px; }
            .lb-rest-value { font-size: 12.5px; }
            .lb-rest-league { font-size: 10px; padding: 3px 7px; }
        }
        @media (max-width: 640px) {
            .lb-hero { padding: 24px 16px; }
            .lb-hero-icon { width: 60px; height: 60px; }
            .lb-hero-icon svg { width: 30px; height: 30px; }
            .lb-hero-title { font-size: 22px; }
            .lb-hero-sub { font-size: 12.5px; }
            .lb-controls { flex-direction: column; gap: 12px; }
            .lb-period-tab, .lb-metric-tab { padding: 8px 10px; font-size: 12px; }
            .lb-podium { gap: 4px; min-height: 220px; }
            .lb-podium-spot { flex: 0 1 100px; padding: 12px 6px 16px; border-radius: 14px; }
            .lb-podium-spot.rank-1 { flex: 0 1 115px; padding-top: 18px; padding-bottom: 22px; }
            .lb-podium-medal { font-size: 26px; }
            .lb-podium-avatar-wrap { width: 48px; height: 48px; margin-bottom: 8px; }
            .lb-podium-spot.rank-1 .lb-podium-avatar-wrap { width: 56px; height: 56px; }
            .lb-podium-avatar { font-size: 20px; }
            .lb-podium-spot.rank-1 .lb-podium-avatar { font-size: 24px; }
            .lb-podium-name { font-size: 11px; }
            .lb-podium-spot.rank-1 .lb-podium-name { font-size: 12px; }
            .lb-podium-value { font-size: 13px; }
            .lb-podium-spot.rank-1 .lb-podium-value { font-size: 15px; }
            .lb-podium-league { font-size: 9.5px; padding: 3px 7px; }
            .lb-podium-crown { font-size: 22px; top: -12px; }
            .lb-rest-section { padding: 14px 10px; }
            .lb-rest-header { display: none; }
            .lb-rest-row {
                grid-template-columns: 32px 1fr auto;
                grid-template-rows: auto auto;
                gap: 8px;
                padding: 10px 12px;
            }
            .lb-rest-rank { grid-column: 1; grid-row: 1 / 3; align-self: center; }
            .lb-rest-user { grid-column: 2; grid-row: 1; }
            .lb-rest-league { grid-column: 2; grid-row: 2; }
            .lb-rest-value { grid-column: 3; grid-row: 1 / 3; align-self: center; font-size: 13px; }
            .lb-current-pin-inner {
                grid-template-columns: 32px 1fr auto;
                grid-template-rows: auto auto;
                gap: 8px;
            }
        }
    `;
    document.head.appendChild(style);
}

async function loadLeaderboardData() {
    const aw = window.appwrite;
    if (!aw || !aw.tablesDB) return null;

    try {
        const [profRes, sessRes] = await Promise.all([
            aw.tablesDB.listRows({
                databaseId: aw.DB_ID,
                tableId: aw.COL_ID,
                queries: [aw.Query.equal('type', 'profile'), aw.Query.limit(500)]
            }),
            aw.tablesDB.listRows({
                databaseId: aw.DB_ID,
                tableId: aw.COL_ID,
                queries: [aw.Query.equal('type', 'sessions'), aw.Query.limit(500)]
            })
        ]);

        const profiles = {};
        (profRes.rows || []).forEach(r => {
            try {
                const p = JSON.parse(r.payload || '{}');
                if (p.role === 'student') {
                    const uid = p.id || p.$id || r.user_id;
                    if (uid) profiles[uid] = p;
                }
            } catch (e) {}
        });

        const sessionsByUser = {};
        (sessRes.rows || []).forEach(r => {
            const uid = r.user_id;
            if (!profiles[uid]) return;
            try {
                const arr = JSON.parse(r.payload || '[]');
                if (Array.isArray(arr)) {
                    if (!sessionsByUser[uid]) sessionsByUser[uid] = [];
                    sessionsByUser[uid].push(...arr);
                }
            } catch (e) {}
        });

        return { profiles, sessionsByUser };
    } catch (e) {
        console.error('lb load:', e);
        return null;
    }
}

function computeLeaderboard(data, period, metric) {
    if (!data) return [];

    const now = new Date();
    const todayStr = getLocalDateStr(now);

    const dayOfWeek = now.getDay();
    const diffToSat = (dayOfWeek + 1) % 7;
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - diffToSat);
    const startOfWeekStr = getLocalDateStr(startOfWeek);

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfMonthStr = getLocalDateStr(startOfMonth);

    let currentUid = null;
    try {
        const cu = JSON.parse(localStorage.getItem('studybox_current_user') || '{}');
        currentUid = cu.id || cu.$id || cu.user_id || null;
    } catch (e) {}

    const entries = [];

    Object.entries(data.profiles).forEach(([uid, profile]) => {
        const allSessions = data.sessionsByUser[uid] || [];

        let filtered = allSessions;
        if (period === 'daily') filtered = allSessions.filter(s => s.date === todayStr);
        else if (period === 'weekly') filtered = allSessions.filter(s => s.date && s.date >= startOfWeekStr && s.date <= todayStr);
        else if (period === 'monthly') filtered = allSessions.filter(s => s.date && s.date >= startOfMonthStr && s.date <= todayStr);

        let periodSecs = 0, periodEx = 0;
        filtered.forEach(s => {
            periodSecs += s.duration || 0;
            periodEx += s.exerciseCount || 0;
        });
        const periodMinutes = Math.floor(periodSecs / 60);
        const periodXP = Math.floor((periodSecs / 60 * 10) + (periodEx * 5) + (filtered.length * 20));

        let allSecs = 0, allEx = 0;
        allSessions.forEach(s => {
            allSecs += s.duration || 0;
            allEx += s.exerciseCount || 0;
        });
        const allXP = Math.floor((allSecs / 60 * 10) + (allEx * 5) + (allSessions.length * 20));

        let level = 1, needed = 1000, current = allXP;
        while (current >= needed) {
            current -= needed;
            level++;
            needed += (level * 1000);
        }
const fa = currentLang === 'fa';
let leagueName, leagueColor;
if (level >= 31) { leagueName = fa ? 'افسانه‌ای' : 'Legend'; leagueColor = '#f472b6'; }
else if (level >= 21) { leagueName = fa ? 'الماس' : 'Diamond'; leagueColor = '#38bdf8'; }
else if (level >= 11) { leagueName = fa ? 'طلایی' : 'Gold'; leagueColor = '#fbbf24'; }
else if (level >= 6) { leagueName = fa ? 'نقره‌ای' : 'Silver'; leagueColor = '#94a3b8'; }
else { leagueName = fa ? 'برنز' : 'Bronze'; leagueColor = '#cd7f32'; }
        entries.push({
            uid, username: profile.username || '',
            firstname: profile.firstname || '',
            lastname: profile.lastname || '',
            minutes: periodMinutes, exercises: periodEx, xp: periodXP,
            level, leagueName, leagueColor,
            isCurrent: uid === currentUid
        });
    });

    if (metric === 'xp') entries.sort((a, b) => b.xp - a.xp);
    else if (metric === 'study') entries.sort((a, b) => b.minutes - a.minutes);
    else if (metric === 'exercises') entries.sort((a, b) => b.exercises - a.exercises);

    let currentRank = 0;
    entries.forEach(e => {
        const has = metric === 'xp' ? e.xp > 0 : metric === 'study' ? e.minutes > 0 : e.exercises > 0;
        if (has) { currentRank++; e.rank = currentRank; }
        else { e.rank = null; }
    });

    return entries;
}

function lbFormatValue(entry) {
    const fa = currentLang === 'fa';
    if (lbCurrentMetric === 'study') {
        const h = Math.floor(entry.minutes / 60);
        const m = entry.minutes % 60;
        if (fa) return h > 0 ? `${toPersianDigits(h)} ساعت ${toPersianDigits(m)} دقیقه` : `${toPersianDigits(m)} دقیقه`;
        return h > 0 ? `${h}h ${m}m` : `${m}m`;
    }
    if (lbCurrentMetric === 'exercises') {
        return fa ? `${toPersianDigits(entry.exercises)} تست` : `${entry.exercises} exercises`;
    }
    return fa ? `${toPersianDigits(entry.xp)} XP` : `${entry.xp} XP`;
}

function lbPodiumSpotHTML(entry, rank) {
    const fa = currentLang === 'fa';
    const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : '🥉';
    const name = `${entry.firstname} ${entry.lastname}`.trim() || entry.username || (fa ? 'کاربر' : 'User');
    const avatar = (entry.firstname || entry.username || '?').charAt(0).toUpperCase();
    return `
        <div class="lb-podium-spot rank-${rank} ${entry.isCurrent ? 'is-current' : ''}">
            <div class="lb-podium-medal">${medal}</div>
            <div class="lb-podium-avatar-wrap">
                ${rank === 1 ? '<div class="lb-podium-crown">👑</div>' : ''}
                <div class="lb-podium-avatar" style="background: linear-gradient(135deg, ${entry.leagueColor}, ${entry.leagueColor}dd);">${escapeHTML(avatar)}</div>
            </div>
            <div class="lb-podium-name">${escapeHTML(name)}${entry.isCurrent ? ` <span class="lb-podium-you">(${fa ? 'شما' : 'You'})</span>` : ''}</div>
            <div class="lb-podium-league" style="color: ${entry.leagueColor};">🏆 ${fa ? 'لیگ' : 'League'} ${entry.leagueName} · ${fa ? 'سطح' : 'Level'} ${fa ? toPersianDigits(entry.level) : entry.level}</div>
            <div class="lb-podium-value">${lbFormatValue(entry)}</div>
        </div>
    `;
}

function lbRestRowHTML(entry) {
    const fa = currentLang === 'fa';
    const rank = entry.rank;
    const has = rank !== null;
    const name = `${entry.firstname} ${entry.lastname}`.trim() || entry.username || (fa ? 'کاربر' : 'User');
    const avatar = (entry.firstname || entry.username || '?').charAt(0).toUpperCase();
    return `
        <div class="lb-rest-row ${entry.isCurrent ? 'is-current' : ''} ${!has ? 'no-activity' : ''}">
            <div class="lb-rest-rank">${has ? (fa ? toPersianDigits(rank) : rank) : '—'}</div>
            <div class="lb-rest-user">
                <div class="lb-rest-avatar" style="background: linear-gradient(135deg, ${entry.leagueColor}, ${entry.leagueColor}dd);">${escapeHTML(avatar)}</div>
                <div class="lb-rest-info">
                    <div class="lb-rest-name">${escapeHTML(name)}${entry.isCurrent ? ` <span class="lb-rest-you">(${fa ? 'شما' : 'You'})</span>` : ''}</div>
                    <div class="lb-rest-level">${fa ? 'سطح' : 'Level'} ${fa ? toPersianDigits(entry.level) : entry.level}</div>
                </div>
            </div>
            <div class="lb-rest-league" style="color: ${entry.leagueColor};">🏆 ${entry.leagueName}</div>
            <div class="lb-rest-value">${has ? lbFormatValue(entry) : '—'}</div>
        </div>
    `;
}

async function renderLeaderboard() {
    const podiumEl = document.getElementById('lb-podium');
    const restEl = document.getElementById('lb-rest-list');
    const pinEl = document.getElementById('lb-current-pin');
    if (!podiumEl || !restEl || !pinEl) return;

    injectLeaderboardStyles();

    const now = Date.now();
    if (!lbDataCache || (now - lbCacheTime) > LB_CACHE_DURATION) {
        podiumEl.innerHTML = `<div class="lb-loader-state" style="grid-column: 1/-1;"><div class="lb-spinner"></div><div>${t('lbLoading')}</div></div>`;
        restEl.innerHTML = '';
        pinEl.style.display = 'none';
        lbDataCache = await loadLeaderboardData();
        lbCacheTime = Date.now();
    }

    if (!lbDataCache) {
        podiumEl.innerHTML = `<div class="lb-empty-state" style="grid-column: 1/-1;">${t('lbErrorLoad')}</div>`;
        return;
    }

    let entries;
    try { entries = computeLeaderboard(lbDataCache, lbCurrentPeriod, lbCurrentMetric); }
    catch (e) {
        podiumEl.innerHTML = `<div class="lb-empty-state" style="grid-column: 1/-1;">${t('lbErrorCompute')}</div>`;
        return;
    }

    const withRank = entries.filter(e => e.rank !== null);
    const withoutRank = entries.filter(e => e.rank === null);

    if (withRank.length === 0) {
        podiumEl.classList.add('is-empty');
        podiumEl.innerHTML = `
            <div class="lb-empty-state">
                <div class="lb-empty-icon"><i data-lucide="trophy"></i></div>
                <div class="lb-empty-title">${t('lbEmptyTitle')}</div>
                <div class="lb-empty-desc">${t('lbEmptyDesc')}</div>
                <button class="btn-primary" onclick="switchTab('planner', document.getElementById('nav-planner'))" style="padding: 12px 26px; font-size: 13.5px; gap: 7px; display: inline-flex; margin-top: 12px;">
                    <i data-lucide="plus"></i> ${t('lbGoPlanner')}
                </button>
            </div>
        `;
        restEl.innerHTML = '';
        const restSection = document.querySelector('.lb-rest-section');
        if (restSection) restSection.style.display = 'none';
        pinEl.style.display = 'none';
        if (window.lucide) lucide.createIcons();
        return;
    }

    podiumEl.classList.remove('is-empty');
    const restSectionShow = document.querySelector('.lb-rest-section');
    if (restSectionShow) restSectionShow.style.display = '';

    const top3 = withRank.slice(0, 3);
    const rest = withRank.slice(3, 10);
    const allRest = rest;

    podiumEl.innerHTML = top3.map((e, i) => lbPodiumSpotHTML(e, i + 1)).join('');

    const restSection = document.querySelector('.lb-rest-section');
    if (allRest.length > 0) {
        if (restSection) restSection.style.display = '';
        restEl.innerHTML = allRest.map(e => lbRestRowHTML(e)).join('');
    } else {
        if (restSection) restSection.style.display = 'none';
    }
    const currentEntry = withRank.find(e => e.isCurrent);
    const currentInTop3 = top3.some(e => e.isCurrent);
    const currentInRest = rest.some(e => e.isCurrent);

    if (currentEntry && !currentInTop3 && !currentInRest) {
        pinEl.style.display = 'block';
        pinEl.innerHTML = `<div class="lb-current-pin-inner">${lbRestRowHTML(currentEntry)}</div>`;
    } else {
        pinEl.style.display = 'none';
    }

    if (window.lucide) lucide.createIcons();
}

function setLbPeriod(period) {
    lbCurrentPeriod = period;
    document.querySelectorAll('.lb-period-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.period === period);
    });
    renderLeaderboard();
}

function setLbMetric(metric) {
    lbCurrentMetric = metric;
    document.querySelectorAll('.lb-metric-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.metric === metric);
    });
    renderLeaderboard();
}

async function refreshLeaderboard() {
    lbDataCache = null;
    lbCacheTime = 0;
    await renderLeaderboard();
    if (typeof showToast === 'function') {
showToast(t('lbRefreshed'), 'success', { duration: 2000 });
    }
}

window.setLbPeriod = setLbPeriod;
window.setLbMetric = setLbMetric;
window.refreshLeaderboard = refreshLeaderboard;

document.addEventListener('DOMContentLoaded', () => {
    injectLeaderboardStyles();
});
// =========================================
// RESET APP
// =========================================
async function resetApp() {
    showConfirm(
        'بازنشانی برنامه',
        'تمام داده‌های شما (اسلات‌ها، جلسات، اهداف) از Appwrite و حافظه‌ی مرورگر پاک می‌شود. ادامه؟',
        async () => {
            try {
                const aw = window.appwrite;
                const u = JSON.parse(localStorage.getItem('studybox_current_user') || '{}');
                const uid = u.id || u.$id || u.user_id;

                if (aw && aw.tablesDB && uid) {
                    for (const type of ['slots', 'sessions', 'goals']) {
                        try {
                            await aw.tablesDB.deleteRow({
                                databaseId: aw.DB_ID,
                                tableId: aw.COL_ID,
                                rowId: `${uid}_${type}`.slice(0, 36)
                            });
                        } catch (e) { /* ignore if not exists */ }
                    }
                }

                Object.keys(localStorage).forEach(k => {
                    if (k.startsWith('studybox_data_v3') || k.startsWith('studybox_sessions') || k.startsWith('studybox_goals')) {
                        localStorage.removeItem(k);
                    }
                });

                slots = [];
                sessions = [];
                goals = [];

                renderAll();
                if (typeof renderGoals === 'function') renderGoals();
                if (typeof renderReport === 'function') renderReport();

                showToast('✅ همه‌چیز پاک شد', 'success', { duration: 3500 });
            } catch (e) {
                console.error(e);
                showToast('خطا: ' + (e.message || e), 'error');
            }
        }
    );
}
// =========================================
// RESET APP
// =========================================
async function resetApp() {
    showConfirm(
        'بازنشانی برنامه',
        'تمام داده‌ها (اسلات‌ها، جلسات، اهداف) از سرور و مرورگر پاک می‌شود. ادامه؟',
        async () => {
            try {
                const aw = window.appwrite;
                const u = JSON.parse(localStorage.getItem('studybox_current_user') || '{}');
                const uid = u.id || u.$id || u.user_id;

                if (aw && aw.tablesDB) {
                    // حذف از Appwrite
                    for (const type of ['slots', 'sessions', 'goals']) {
                        if (uid) {
                            try {
                                await aw.tablesDB.deleteRow({
                                    databaseId: aw.DB_ID, tableId: aw.COL_ID,
                                    rowId: `${uid}_${type}`.slice(0, 36)
                                });
                            } catch (e) {}
                        }
                        // برای مشاور: پاک کردن همه‌ی ردیف‌های دانش‌آموز فعلی
                    }
                }

                // پاک کردن localStorage
                Object.keys(localStorage).forEach(k => {
                    if (/^studybox_(data_v3|sessions|goals)/.test(k)) {
                        localStorage.removeItem(k);
                    }
                });

                slots = []; sessions = []; goals = [];
                renderAll();
                if (typeof renderGoals === 'function') renderGoals();
                if (typeof renderReport === 'function') renderReport();

                showToast('✅ همه‌چیز پاک شد', 'success', { duration: 3500 });
            } catch (e) {
                console.error(e);
                showToast('خطا: ' + (e.message || e), 'error');
            }
        }
    );
}
// =========================================
// AUTO-FIX: Ensure all headers/pages are direct children of main
// =========================================
(function() {
    function ensureCorrectPositions() {
        const main = document.querySelector('.main-content');
        if (!main) {
            console.warn('[lb-fix] main not found');
            return;
        }

        const allHeaders = document.querySelectorAll('.top-header');
        const allPages = document.querySelectorAll('.page-container');

        let movedHeaders = 0, movedPages = 0;

        allHeaders.forEach(h => {
            if (h.parentElement !== main) {
                main.appendChild(h);
                movedHeaders++;
            }
        });

        allPages.forEach(p => {
            if (p.parentElement !== main) {
                main.appendChild(p);
                movedPages++;
            }
        });

        if (movedHeaders + movedPages > 0) {
            console.log(`[lb-fix] ✅ moved ${movedHeaders} headers + ${movedPages} pages to main`);
        }

        // چک کردن اینکه همه هستن
        const expected = ['planner', 'timer', 'report', 'goals', 'league', 'leaderboard', 'settings', 'archive'];
        const missing = [];
        expected.forEach(name => {
            if (!document.getElementById(`${name}-page`)) missing.push(`${name}-page`);
            if (!document.getElementById(`${name}-header`)) missing.push(`${name}-header`);
        });

        if (missing.length > 0) {
            console.warn('[lb-fix] ⚠️ Missing elements:', missing);
        } else {
            console.log('[lb-fix] ✅ All pages present');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ensureCorrectPositions);
    } else {
        ensureCorrectPositions();
    }
})();