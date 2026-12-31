      let installPrompt = null;
      window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        installPrompt = e;
        const b = document.getElementById("installApp");
        if (b) b.classList.remove("hide");
      });
      window.addEventListener("appinstalled", () => {
        installPrompt = null;
        const b = document.getElementById("installApp");
        if (b) b.classList.add("hide");
      });
      const INITIAL = [
        {
          id: "1",
          name: "خوابگاه 1",
          students: [
            { id: "1-1", name: "علی عبد الله شادان" },
            { id: "1-2", name: "معاذ احمدی" },
            { id: "1-3", name: "ایوبی فر" },
            { id: "1-4", name: "حامد مصلحی" },
            { id: "1-5", name: "محمد برزگر" },
            { id: "1-6", name: "ابوبکر نیکو زاده" },
            { id: "1-7", name: "جاسم دیده بر" },
            { id: "1-8", name: "ماجد مصلحی" },
            { id: "1-9", name: "میثم بازافکن" },
            { id: "1-10", name: "مسلم دو حرف" },
          ],
        },
        {
          id: "2",
          name: "خوابگاه 2",
          students: [
            { id: "2-1", name: "احسان صدیقی" },
            { id: "2-2", name: "سید حمدان حسینی" },
            { id: "2-3", name: "سعید قصابی" },
            { id: "2-4", name: "یونس چوبکی" },
            { id: "2-5", name: "روان سالار" },
            { id: "2-6", name: "بلال بازافکن" },
            { id: "2-7", name: "سعید شهداد زهی" },
            { id: "2-8", name: "امیر حسین یوسفی" },
            { id: "2-9", name: "مصطفی تنگریز" },
            { id: "2-10", name: "اسامه پناهنده" },
            { id: "2-11", name: "هشام محمدی" },
          ],
        },
        {
          id: "3",
          name: "خوابگاه 3",
          students: [
            { id: "3-1", name: "شیث همنگ پور" },
            { id: "3-2", name: "دریافتی" },
            { id: "3-3", name: "جاشویی" },
            { id: "3-4", name: "روز فراخ" },
            { id: "3-5", name: "جلفایی" },
            { id: "3-6", name: "امیر زاده" },
            { id: "3-7", name: "پاکنیان" },
            { id: "3-8", name: "عرفان واحد" },
            { id: "3-9", name: "عنایتی" },
            { id: "3-10", name: "عبدالله لمزانی" },
            { id: "3-11", name: "گوچی زاده" },
          ],
        },
        {
          id: "4",
          name: "خوابگاه 4",
          students: [
            { id: "4-1", name: "عبد الکریم پاز" },
            { id: "4-2", name: "عبدالرئوف بادروج" },
            { id: "4-3", name: "آهردادی" },
            { id: "4-4", name: "طاها عالی" },
            { id: "4-5", name: "مبین اطهریان" },
            { id: "4-6", name: "متین چاهنورد" },
            { id: "4-7", name: "شفیقی" },
            { id: "4-8", name: "حسام مال زهی" },
            { id: "4-9", name: "امیر محمد یوسفی" },
            { id: "4-10", name: "محمد رضا آذرگون" },
            { id: "4-11", name: "منعم سوختگاه" },
            { id: "4-12", name: "بنیامین پرنون" },
          ],
        },
        {
          id: "5",
          name: "خوابگاه 5",
          students: [
            { id: "5-1", name: "مبین کرم" },
            { id: "5-2", name: "پارسا بدویی" },
            { id: "5-3", name: "ماهر بدویی" },
            { id: "5-4", name: "حارث پسندیده پور" },
            { id: "5-5", name: "عبد الباسط موسوی" },
            { id: "5-6", name: "محمد آذر گون" },
            { id: "5-7", name: "مبین آب در دیده" },
            { id: "5-8", name: "بنیامین هواداران" },
            { id: "5-9", name: "یحیی خنیاگر" },
            { id: "5-10", name: "سعدی جهان آرا" },
            { id: "5-11", name: "محمود رزم پور" },
          ],
        },
        {
          id: "6",
          name: "خوابگاه 6",
          students: [
            { id: "6-1", name: "عبدالفتاح کهن کریمی" },
            { id: "6-2", name: "محمد سعید لنگان" },
            { id: "6-3", name: "محمد رحیمی" },
            { id: "6-4", name: "محمد زارعی" },
            { id: "6-5", name: "طارق لنگان" },
            { id: "6-6", name: "حسین بر" },
            { id: "6-7", name: "رستخیز" },
            { id: "6-8", name: "مصعب بهمن" },
            { id: "6-9", name: "معین آذرگون" },
            { id: "6-10", name: "سلمان صادقی" },
            { id: "6-11", name: "آلبیا" },
            { id: "6-12", name: "احمد تنگریز" },
          ],
        },
        {
          id: "7",
          name: "خوابگاه 7",
          students: [
            { id: "7-1", name: "سمیع الحق" },
            { id: "7-2", name: "مصیب مال زهی" },
            { id: "7-3", name: "عبدالکریم معینی" },
            { id: "7-4", name: "چاله حب" },
            { id: "7-5", name: "رامند" },
            { id: "7-6", name: "بی جاده" },
            { id: "7-7", name: "کریم بلوچی" },
            { id: "7-8", name: "حسن خاوری" },
            { id: "7-9", name: "انجام روز" },
            { id: "7-10", name: "منصور تنگریز" },
            { id: "7-11", name: "طاها محمد پور" },
            { id: "7-12", name: "احسان ملک زاده" },
          ],
        },
        {
          id: "13",
          name: "خوابگاه 13",
          students: [
            { id: "13-1", name: "رسوار" },
            { id: "13-2", name: "نجینی" },
            { id: "13-3", name: "مقدس" },
            { id: "13-4", name: "هنگ نژاد" },
            { id: "13-5", name: "رامشی" },
            { id: "13-6", name: "مظفری" },
            { id: "13-7", name: "تن زاده" },
            { id: "13-8", name: "سعید کهن کریمی" },
            { id: "13-9", name: "عبدالواحدی" },
            { id: "13-10", name: "ایهاب روانبد" },
            { id: "13-11", name: "خالد شهداد زهی" },
            { id: "13-12", name: "امانی" },
          ],
        },
        {
          id: "16",
          name: "خوابگاه 16",
          students: [
            { id: "16-1", name: "اکبری" },
            { id: "16-2", name: "سعدی صحرایی" },
            { id: "16-3", name: "بهامین" },
            { id: "16-4", name: "سلیمی نیا" },
            { id: "16-5", name: "بنا زاده" },
            { id: "16-6", name: "درواع" },
            { id: "16-7", name: "توشه گر" },
            { id: "16-8", name: "پرپور" },
            { id: "16-9", name: "دهبانی" },
          ],
        },
      ];
      const KEY = "dorm-app-persian-v1",
        SETTINGS = "dorm-app-settings-v2";
      const $ = (id) => document.getElementById(id);
      const safe = (s) =>
        String(s ?? "").replace(
          /[&<>"']/g,
          (c) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[c],
        );
      const clone = (x) => JSON.parse(JSON.stringify(x));
      const fresh = () => ({ dorms: clone(INITIAL), schoolStudents: [], selected: {}, done: {}, studyPlaces: [], studyAssignments: {} });
      let state;
      try {
        let v = JSON.parse(localStorage.getItem(KEY));
        state =
          v && Array.isArray(v.dorms) && v.selected && v.done ? v : fresh();
      } catch {
        state = fresh();
      }
      if (!Array.isArray(state.studyPlaces)) state.studyPlaces = [];
      if (!state.studyAssignments || typeof state.studyAssignments !== "object" || Array.isArray(state.studyAssignments)) state.studyAssignments = {};
      if (!Array.isArray(state.schoolStudents)) state.schoolStudents = [];
      let correctedNames = false;
      for (const [studentId, previous, corrected] of [
        ["4-8", "حسام ملا زهی", "حسام مال زهی"],
        ["7-2", "مصیب ملا زهی", "مصیب مال زهی"],
      ]) {
        const student = state.dorms
          .flatMap((d) => d.students)
          .find((s) => s.id === studentId);
        if (student?.name === previous) {
          student.name = corrected;
          correctedNames = true;
        }
      }
      if (correctedNames) {
        try {
          localStorage.setItem(KEY, JSON.stringify(state));
        } catch {}
      }
      let prefs = {};
      try {
        prefs = JSON.parse(localStorage.getItem(SETTINGS)) || {};
      } catch {}
      if (prefs.dark) document.documentElement.classList.add("dark");
      document.querySelector('meta[name="theme-color"]').content = prefs.dark ? "#101a2b" : "#f6f8fc";
      let page = "home",
        active = null,
        query = "",
        filter = "all",
        outputType = "attendance",
        undo = null,
        toastTimer,
        printScope = "all",
        printOnlyDorm = null,
        printPurpose = "attendance",
        printLayout = "two",
        printDiningDays = 7,
        printColumnCount = 7,
        printColumnTitles = Array(7).fill(""),
        printWideColumn = false,
        printWideTitle = "فرد / زوج",
        printWideText = "",
        studyFilter = "all";
      const dorm = () => state.dorms.find((d) => d.id === active);
      const all = () => [
        ...state.dorms.flatMap((d) => d.students.map((s) => ({ ...s, dormId: d.id, dormName: d.name }))),
        ...state.schoolStudents.map((s) => ({...s, dormId: "", dormName: "بدون خوابگاه"})),
      ];
      const chosen = () => all().filter((s) => state.selected[s.id]);
      const count = (d) =>
        d.students.filter((s) => state.selected[s.id]).length;
      const confirmed = () =>
        state.dorms.filter((d) => state.done[d.id]).length;
      const printableGroups = () => state.schoolStudents.length
        ? [...state.dorms, {id:"__school__", name:"بدون خوابگاه", students:state.schoolStudents}]
        : state.dorms;
      function save() {
        try {
          localStorage.setItem(KEY, JSON.stringify(state));
        } catch {
          notify("ذخیره نشد؛ از اطلاعات پشتیبان بگیرید");
        }
      }
      function notify(msg) {
        $("toast").textContent = msg;
        $("toast").classList.remove("hide");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => $("toast").classList.add("hide"), 2700);
      }
      const button = (text, action, cls = "", id = "") =>
        `<button class="btn ${cls}" data-action="${action}" ${id ? `data-id="${safe(id)}"` : ""}>${text}</button>`;
      function navigate(to, id) {
        page = to;
        if (id !== undefined) active = id;
        query = "";
        filter = "all";
        render();
        scrollTo({ top: 0, behavior: "instant" });
      }
      function footer(html) {
        $("bottom").classList.toggle("hide", !html);
        $("bottomContent").innerHTML = html || "";
      }
      function progress(n, total) {
        return `<div class="progress"><i style="width:${total ? (100 * n) / total : 0}%"></i></div>`;
      }
      function printColumnInputs() {
        return Array.from({ length: printColumnCount }, (_, index) => `<label class="print-field">ستون ${index + 1}<input class="search" data-print-column="${index}" value="${safe(printColumnTitles[index] || "")}" maxlength="32" placeholder="عنوان اختیاری"></label>`).join("");
      }
      function render() {
        let out = "",
          foot = "",
          n = chosen().length,
          total = all().length,
          dormTotal = state.dorms.reduce((sum, d) => sum + d.students.length, 0);
        document.documentElement.dataset.page = page;
        if (page === "home") {
          out = `<section class="home-intro"><div><h1>حضور و غیاب خوابگاه‌ها</h1><p>خوابگاه را باز کنید، دانش‌آموزان را علامت بزنید و فهرست را چاپ کنید.</p></div>${button("آماده‌سازی فرم چاپی", "printAll", "primary")}</section><div class="stats"><div class="stat"><b>${state.dorms.length}</b><span>خوابگاه</span></div><div class="stat"><b>${total}</b><span>دانش‌آموز</span></div><div class="stat"><b>${n}</b><span>انتخاب‌شده</span></div></div><div class="panel home-progress"><div class="grouphead"><strong>پیشرفت بررسی خوابگاه‌ها</strong><span class="muted">${confirmed()} از ${state.dorms.length} تأیید شده</span></div>${progress(confirmed(), state.dorms.length)}</div><div class="home-actions">${button(`فهرست نهایی (${n})`, "final", "primary")}${button("مدیریت اسامی", "manage")}${button("دانش‌آموزان مدرسه و محل مطالعه", "study")}</div><label class="print-field" for="search">جستجوی خوابگاه یا دانش‌آموز<input id="search" class="search" placeholder="نام را بنویسید..." value="${safe(query)}"></label><h2 class="section-heading">خوابگاه‌ها</h2><div class="grid">${
            state.dorms
              .filter((d) =>
                (
                  d.name +
                  " " +
                  d.students.map((s) => s.name).join(" ")
                ).includes(query),
              )
              .map(
                (d) =>
                  `<button class="dormcard" data-action="open" data-id="${safe(d.id)}"><div class="cardtop"><strong>${safe(d.name)}</strong><span class="chip ${state.done[d.id] ? "ok" : ""}">${state.done[d.id] ? "✓ تأیید شده" : "در انتظار"}</span></div><p class="muted">${d.students.length} دانش‌آموز · ${count(d)} انتخاب‌شده</p>${progress(count(d), d.students.length)}</button>`,
              )
              .join("") || '<div class="empty">موردی یافت نشد</div>'
          }</div><div class="panel" style="margin-top:16px"><strong>ارتباط با شورای طلاب مدرسه</strong><p class="muted">برای پیام به شورا، ربات تلگرام را باز کنید.</p><a class="btn contact-link" href="https://t.me/bastakschoolcontactbot" target="_blank" rel="noopener noreferrer">ارتباط با ربات تلگرام ↗</a></div>`;
          foot =
            button(`مشاهده فهرست نهایی (${n})`, "final", "primary") +
            button("مدیریت اسامی", "manage");
        } else if (page === "dorm") {
          let d = dorm();
          if (!d) {
            navigate("home");
            return;
          }
          let visible = d.students.filter(
            (s) =>
              s.name.includes(query) &&
              (filter === "all" ||
                (filter === "selected"
                  ? !!state.selected[s.id]
                  : !state.selected[s.id])),
          );
          out = `<div class="heading"><div><h1>${safe(d.name)}</h1><p>${count(d)} نفر از ${d.students.length} انتخاب‌شده ${state.done[d.id] ? "· تأیید شده" : ""}</p></div>${button("بازگشت", "home", "small")}</div><div class="panel">${progress(count(d), d.students.length)}<div class="toolbar">${button("ویرایش اسامی", "editDorm", "small")}${button("چاپ خوابگاه", "printDorm", "small")}</div><input id="search" class="search" placeholder="جستجوی نام دانش‌آموز..." value="${safe(query)}"><div class="toolbar"><select class="filter" id="filter"><option value="all" ${filter === "all" ? "selected" : ""}>همه دانش‌آموزان</option><option value="selected" ${filter === "selected" ? "selected" : ""}>فقط انتخاب‌شده‌ها</option><option value="unselected" ${filter === "unselected" ? "selected" : ""}>انتخاب‌نشده‌ها</option></select><span class="muted">برای انتخاب، روی نام بزنید.</span></div><div class="selection-toolbar" role="group" aria-label="انتخاب گروهی دانش‌آموزان">${button("انتخاب همه", "selectAll", "small")}${button("لغو همه", "clearAll", "small")}</div></div><div class="studentlist">${visible.map((s, i) => `<div class="student ${state.selected[s.id] ? "active" : ""}"><button class="pick" data-action="toggle" data-id="${safe(s.id)}" aria-pressed="${!!state.selected[s.id]}"><span class="check">✓</span><span class="name">${safe(s.name)}</span></button><span class="number">${d.students.indexOf(s) + 1}</span></div>`).join("") || '<div class="panel empty">دانش‌آموزی یافت نشد.</div>'}</div>`;
          foot =
            button("✓ ثبت و بازگشت", "confirm", "primary") +
            button(`فهرست نهایی (${n})`, "final");
        } else if (page === "final") {
          let unselectedTotal = dormTotal - n;
          const outputName =
            outputType === "attendance" ? "حضور و غیاب" : "انتخاب";
          const selectedPanels = state.dorms
            .map((d) => {
              let arr = d.students.filter((s) => state.selected[s.id]);
              return arr.length
                ? `<div class="panel"><div class="grouphead"><strong>${safe(d.name)}</strong><span class="chip">${arr.length} ${outputType === "attendance" ? "حاضر" : "انتخاب‌شده"}</span></div>${arr.map((s) => `<div class="listline"><span>${safe(s.name)}</span>${button("حذف", "removeSelected", "small danger", s.id)}</div>`).join("")}</div>`
                : "";
            })
            .join("");
          const unselectedPanels = state.dorms
            .map((d) => {
              let arr = d.students.filter((s) => !state.selected[s.id]);
              return arr.length
                ? `<div class="panel"><div class="grouphead"><strong>${safe(d.name)}</strong><span class="chip">${arr.length} ${outputType === "attendance" ? "غایب" : "انتخاب‌نشده"}</span></div>${arr.map((s, i) => `<div class="listline"><span>${safe(s.name)}</span><span class="tiny">${i + 1}</span></div>`).join("")}</div>`
                : "";
            })
            .join("");
          out = `<div class="heading"><div><h1>نتیجه نهایی ${outputName}</h1><p>${outputType === "attendance" ? `${n} حاضر · ${unselectedTotal} غایب · ${dormTotal} دانش‌آموز در مجموع` : `${n} دانش‌آموز انتخاب شده‌اند.`}</p></div>${button("بازگشت", "home", "small")}</div><section class="result-mode" role="group" aria-label="نوع متن خروجی"><strong class="result-mode-label">نوع خروجی</strong><div class="mode-options"><button type="button" class="mode-option" data-action="setOutputType" data-type="attendance" aria-pressed="${outputType === "attendance"}">حضور و غیاب</button><button type="button" class="mode-option" data-action="setOutputType" data-type="selection" aria-pressed="${outputType === "selection"}">انتخاب</button></div><p class="muted mode-description" aria-live="polite">${outputType === "attendance" ? "همه دانش‌آموزان همراه با وضعیت حاضر و غایب در خروجی می‌آیند." : "فقط دانش‌آموزان انتخاب‌شده در خروجی می‌آیند."}</p></section><section class="share-card" aria-label="اشتراک‌گذاری و دریافت خروجی"><div class="share-card-head"><span class="share-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg></span><div><strong>ارسال خروجی ${outputName}</strong><p class="muted">متن را با برنامه‌های گوشی یا پیام‌رسان‌ها به‌اشتراک بگذارید.</p></div></div><button type="button" class="btn primary share-main" data-action="share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.6 6.6-4.2M8.7 13.4l6.6 4.2"/></svg><span>اشتراک‌گذاری در برنامه‌ها</span></button><div class="share-platforms" role="group" aria-label="ارسال مستقیم">${button("تلگرام", "shareTelegram", "small")}${button("واتساپ", "shareWhatsApp", "small")}${button("ایتا", "shareEitaa", "small")}</div><div class="share-utilities">${button("کپی متن", "copy", "small")}${button("دریافت TXT", "txt", "small")}${button("آماده‌سازی فایل چاپی", "printSelected", "small")}<details class="share-more"><summary class="btn small">بیشتر</summary><div class="share-options">${button("بله · کپی و بازکردن", "shareBale", "small")}${button("اینستاگرام · کپی و بازکردن", "shareInstagram", "small")}${button("پیامک", "shareSMS", "small")}${button("ایمیل", "shareEmail", "small")}</div></details>${button("لغو انتخاب‌ها", "reset", "danger small")}</div><details class="output-preview"><summary>پیش‌نمایش متن ${outputName}</summary><pre class="preview" id="preview">${safe(numbered())}</pre></details></section><h2 class="sectiontitle">${outputType === "attendance" ? "حاضر" : "انتخاب‌شده‌ها"} (${n})</h2>${selectedPanels || '<div class="panel empty">هنوز دانش‌آموزی انتخاب نشده است.</div>'}<h2 class="sectiontitle">${outputType === "attendance" ? "غایب" : "انتخاب‌نشده‌ها"} (${unselectedTotal})</h2>${unselectedPanels || '<div class="panel empty">همه دانش‌آموزان انتخاب شده‌اند.</div>'}`;
          foot =
            button(`کپی ${outputName}`, "copy", "primary") +
            button("خوابگاه‌ها", "home");
        } else if (page === "study") {
          const roster = all().filter((student) => (student.name + " " + student.dormName).includes(query) && (studyFilter === "all" || (studyFilter === "unassigned" ? !state.studyAssignments[student.id] : state.studyAssignments[student.id] === studyFilter)));
          const placeOptions = (value) => `<option value="" ${!value ? "selected" : ""}>بدون محل مطالعه</option>${state.studyPlaces.map((place) => `<option value="${safe(place.id)}" ${value === place.id ? "selected" : ""}>${safe(place.name)}</option>`).join("")}`;
          const dormOptions = (value) => `<option value="" ${!value ? "selected" : ""}>بدون خوابگاه</option>${state.dorms.map((d) => `<option value="${safe(d.id)}" ${value === d.id ? "selected" : ""}>${safe(d.name)}</option>`).join("")}`;
          out = `<div class="heading"><div><h1>دانش‌آموزان مدرسه</h1><p>${all().length} دانش‌آموز در فهرست مدرسه · ${state.studyPlaces.length} محل مطالعه</p></div>${button("بازگشت", "home", "small")}</div><section class="panel"><h2 class="section-heading">محل‌های مطالعه</h2><div class="formrow"><input id="newStudyPlace" class="search" placeholder="نام محل مطالعه، مثلاً سالن مطالعه" aria-label="نام محل مطالعه جدید">${button("افزودن محل", "addStudyPlace", "primary")}</div><div class="study-places">${state.studyPlaces.map((place) => `<div class="study-place"><div><strong>${safe(place.name)}</strong><span class="muted">${Object.values(state.studyAssignments).filter((id) => id === place.id).length} دانش‌آموز</span></div><div class="actions">${button("ویرایش", "editStudyPlace", "small", place.id)}${button("حذف", "deleteStudyPlace", "small danger", place.id)}</div></div>`).join("") || '<p class="muted">هنوز محلی ثبت نشده است.</p>'}</div></section><section class="panel"><div class="grouphead"><div><h2 class="section-heading">فهرست همه دانش‌آموزان</h2><p class="muted">نام‌ها از خوابگاه‌ها و دانش‌آموزان بدون خوابگاه نمایش داده می‌شوند.</p></div><span class="chip">${roster.length} نفر</span></div><div class="study-add"><input id="newSchoolStudent" class="search" placeholder="نام دانش‌آموز جدید" aria-label="نام دانش‌آموز جدید"><select id="newSchoolDorm" class="search" aria-label="خوابگاه دانش‌آموز جدید">${dormOptions("")}</select>${button("افزودن دانش‌آموز", "addSchoolStudent", "primary")}</div><div class="study-filters"><input id="search" class="search" value="${safe(query)}" placeholder="جستجوی نام یا خوابگاه" aria-label="جستجوی دانش‌آموز"><select id="studyFilter" class="search" aria-label="فیلتر محل مطالعه"><option value="all" ${studyFilter === "all" ? "selected" : ""}>همه محل‌ها</option><option value="unassigned" ${studyFilter === "unassigned" ? "selected" : ""}>بدون محل مطالعه</option>${state.studyPlaces.map((place) => `<option value="${safe(place.id)}" ${studyFilter === place.id ? "selected" : ""}>${safe(place.name)}</option>`).join("")}</select></div><div class="school-roster">${roster.map((student, index) => `<div class="roster-row"><span class="roster-index">${index + 1}</span><div class="roster-name"><strong>${safe(student.name)}</strong><small>${safe(student.dormName)}</small></div><label class="roster-field">محل مطالعه<select class="search" data-study-assignment="${safe(student.id)}">${placeOptions(state.studyAssignments[student.id])}</select></label><label class="roster-field">خوابگاه<select class="search" data-school-dorm="${safe(student.id)}">${dormOptions(student.dormId)}</select></label><div class="actions">${button("ویرایش", "editSchoolStudent", "small", student.id)}${button("حذف", "deleteSchoolStudent", "small danger", student.id)}</div></div>`).join("") || '<div class="empty">دانش‌آموزی با این فیلتر پیدا نشد.</div>'}</div></section>`;
        } else if (page === "manage") {
          out = `<div class="heading"><div><h1>مدیریت خوابگاه‌ها</h1><p>نام خوابگاه‌ها و دانش‌آموزان را ویرایش کنید.</p></div>${button("بازگشت", "home", "small")}</div><div class="panel"><strong>افزودن خوابگاه</strong><div class="formrow" style="margin-top:12px"><input class="search" id="newDorm" placeholder="نام خوابگاه جدید">${button("افزودن", "addDorm", "primary")}</div><div class="toolbar">${button("آماده‌سازی فرم چاپی", "printAll", "primary")}</div><p class="print-note">فرم چاپی پیش‌فرض هفت ستون دارد؛ تعداد و عنوان ستون‌ها را می‌توانید تغییر دهید.</p></div><div class="panel management">${state.dorms.map((d) => `<div class="manageitem"><div><strong>${safe(d.name)}</strong><div class="muted">${d.students.length} دانش‌آموز</div></div><div class="actions">${button("ویرایش نام", "editDormName", "small", d.id)}${button("دانش‌آموزان", "editDormId", "small", d.id)}${button("حذف", "deleteDorm", "small danger", d.id)}</div></div>`).join("")}</div>`;
        } else if (page === "editDorm") {
          let d = dorm();
          if (!d) {
            navigate("manage");
            return;
          }
          out = `<div class="heading"><div><h1>ویرایش ${safe(d.name)}</h1><p>تغییرات به‌صورت خودکار ذخیره می‌شوند.</p></div>${button("بازگشت", "dorm", "small")}</div><div class="panel"><strong>نام خوابگاه</strong><div class="formrow" style="margin-top:12px"><input class="search" id="rename" value="${safe(d.name)}">${button("ذخیره", "rename", "primary")}</div><hr class="divider"><strong>افزودن دانش‌آموز</strong><div class="formrow" style="margin-top:12px"><textarea class="search" id="newStudent" rows="2" placeholder="نام و نام خانوادگی؛ برای افزودن چند نفر، هر نام را در یک خط بنویسید"></textarea>${button("افزودن", "addStudent", "primary")}</div><p class="tiny">می‌توانید چند نام را در چند خط وارد کنید.</p></div><div class="panel management">${d.students.map((s, i) => `<div class="manageitem"><div><span class="muted">${i + 1}. </span>${safe(s.name)}</div><div class="actions">${button("ویرایش", "editStudent", "small", s.id)}${button("حذف", "deleteStudent", "small danger", s.id)}</div></div>`).join("") || '<div class="empty">هنوز دانش‌آموزی وجود ندارد.</div>'}</div>`;
        } else if (page === "print") {
          const checked = printableGroups().map((d) =>
            `<label class="print-dorm-choice"><input type="checkbox" name="printDorm" value="${safe(d.id)}" ${!printOnlyDorm || d.id === printOnlyDorm ? "checked" : ""}><span>${safe(d.name)}</span><small>${d.students.length}</small></label>`,
          ).join("");
          const title = printPurpose === "dining" ? "فهرست غذای دانش‌آموزان" : printPurpose === "selection" ? "فهرست انتخاب دانش‌آموزان" : printPurpose === "custom" ? "فرم سفارشی خوابگاه" : "لیست حضور و غیاب خوابگاه";
          out = `<div class="heading"><div><h1>آماده‌سازی فایل چاپی</h1><p>نوع فرم، اسامی و چیدمان برگه را انتخاب کنید.</p></div>${button("بازگشت", "home", "small")}</div>
          <div class="print-workspace"><div class="print-main">
          <section class="panel print-step" aria-labelledby="printPurposeHeading"><h2 id="printPurposeHeading">۱. نوع فرم</h2><div class="print-choice-grid" role="group" aria-label="نوع فرم چاپی">
          <label class="print-choice"><input type="radio" name="printPurpose" value="attendance" ${printPurpose === "attendance" ? "checked" : ""}><span><strong>حضور و غیاب</strong><small>هفت خانه خالی، مانند فایل نمونه</small></span></label>
          <label class="print-choice"><input type="radio" name="printPurpose" value="dining" ${printPurpose === "dining" ? "checked" : ""}><span><strong>غذاخوری</strong><small>نهار و شام برای هر روز، حداقل یک هفته</small></span></label>
          <label class="print-choice"><input type="radio" name="printPurpose" value="selection" ${printPurpose === "selection" ? "checked" : ""}><span><strong>فهرست انتخاب</strong><small>اسامی انتخاب‌شده با خانه‌های خالی</small></span></label>
          <label class="print-choice"><input type="radio" name="printPurpose" value="custom" ${printPurpose === "custom" ? "checked" : ""}><span><strong>فرم سفارشی</strong><small>ستون‌ها، عنوان‌ها و متن‌های دلخواه</small></span></label>
          </div><label class="print-field print-dining-days ${printPurpose === "dining" ? "" : "hide"}" id="printDiningDaysWrap">مدت فرم غذاخوری<select id="printDiningDays" class="search"><option value="7" ${printDiningDays === 7 ? "selected" : ""}>۷ روز</option><option value="14" ${printDiningDays === 14 ? "selected" : ""}>۱۴ روز (دو دوره هفت‌روزه)</option></select></label></section>
          <section class="panel print-step" aria-labelledby="printPeopleHeading"><h2 id="printPeopleHeading">۲. اسامی داخل برگه</h2><div class="print-row"><label class="print-field">کدام دانش‌آموزان؟<select id="printScope" class="search"><option value="all" ${printScope === "all" ? "selected" : ""}>همه دانش‌آموزان</option><option value="selected" ${printScope === "selected" ? "selected" : ""}>فقط انتخاب‌شده‌ها</option><option value="unselected" ${printScope === "unselected" ? "selected" : ""}>فقط انتخاب‌نشده‌ها</option></select></label><div class="print-controls">${button("انتخاب همه گروه‌ها", "selectPrintDorms", "small")}${button("لغو همه", "clearPrintDorms", "small")}</div></div><div class="print-dorm-list" role="group" aria-label="گروه‌های داخل فایل">${checked}</div></section>
          <section class="panel print-step" aria-labelledby="printLayoutHeading"><h2 id="printLayoutHeading">۳. چیدمان برگه</h2><div class="print-choice-grid print-layout-grid" role="group" aria-label="چیدمان چاپ">
          <label class="print-choice"><input type="radio" name="printLayout" value="two" ${printLayout === "two" ? "checked" : ""} ${printPurpose === "dining" ? "disabled" : ""}><span><strong>دو ستون خوابگاه</strong><small>گروه‌بندی مانند فایل نمونه</small></span></label>
          <label class="print-choice"><input type="radio" name="printLayout" value="one" ${printLayout === "one" ? "checked" : ""}><span><strong>یک ستون پیوسته</strong><small>شماره کنار نام، از ابتدا تا انتها</small></span></label>
          </div></section>
          <section class="panel print-step ${printPurpose === "dining" ? "hide" : ""}" id="printColumnsStep" aria-labelledby="printColumnsHeading"><h2 id="printColumnsHeading">۴. ستون‌های فرم</h2><label class="print-field" for="printColumnCount">تعداد ستون‌های علامت‌گذاری<input id="printColumnCount" class="search" type="number" min="1" max="28" inputmode="numeric" value="${printColumnCount}"></label><p class="tiny">از ۱ تا ۲۸ ستون. ستون‌های بیشتر در چند برگه ادامه پیدا می‌کنند.</p><div class="print-column-tools"><div><strong>عنوان هر ستون</strong><p class="tiny">عنوان خالی، خانه بدون نوشته چاپ می‌کند.</p><div class="print-column-headings" id="printColumnHeadings">${printColumnInputs()}</div></div><div class="print-wide-options"><label class="print-check"><input id="printWideColumn" type="checkbox" ${printWideColumn ? "checked" : ""}> افزودن یک ستون پهن کنار نام‌ها</label><label class="print-field">عنوان ستون پهن<input id="printWideTitle" class="search" value="${safe(printWideTitle)}" maxlength="50" placeholder="مثلاً فرد / زوج"></label><label class="print-field">متن داخل هر خانه (اختیاری)<input id="printWideText" class="search" value="${safe(printWideText)}" maxlength="60" placeholder="خالی برای نوشتن با دست"></label></div></div></section>
          <section class="panel print-step" aria-labelledby="printTextHeading"><h2 id="printTextHeading">${printPurpose === "dining" ? "۴" : "۵"}. نوشته‌های روی برگه</h2><details class="print-extra"><summary>عنوان، تاریخ، مسئول و یادداشت</summary><div class="print-extra-fields">
          <div class="print-field print-field-wide"><label class="print-check"><input id="printShowTitle" type="checkbox" ${printPurpose === "attendance" ? "" : "checked"}> نمایش عنوان</label><input id="printTitle" class="search" aria-label="عنوان برگه" value="${safe(title)}" maxlength="100"></div>
          <div class="print-field"><label class="print-check"><input id="printShowDate" type="checkbox" ${printPurpose === "dining" ? "checked" : ""}> نمایش تاریخ شروع / نوبت</label><input id="printDate" class="search" aria-label="تاریخ شروع یا نوبت" placeholder="مثلاً ۱۴۰۵/۱۰/۱۰"></div>
          <div class="print-field"><label class="print-check"><input id="printShowOwner" type="checkbox"> نمایش مسئول</label><input id="printOwner" class="search" aria-label="نام مسئول" placeholder="نام مسئول"></div>
          <div class="print-field"><label class="print-check"><input id="printShowCount" type="checkbox"> نمایش تعداد</label></div>
          <div class="print-field print-field-wide"><label class="print-check"><input id="printShowNote" type="checkbox"> نمایش یادداشت</label><input id="printNote" class="search" aria-label="یادداشت کوتاه" placeholder="متن کوتاه" maxlength="160"></div>
          <label class="print-field print-field-wide">متن آزاد بالای جدول<textarea id="printTopText" class="search" rows="2" maxlength="300" placeholder="متن دلخواه برای بالای هر برگه"></textarea></label>
          </div></details></section>
          </div><aside class="panel print-summary" aria-label="خلاصه فایل چاپی"><h2>آماده چاپ <small class="print-summary-mobile" id="printSummaryMobile"></small></h2><div class="print-summary-lines" aria-live="polite"><div><span>فرم</span><b id="printSummaryPurpose"></b></div><div><span>دانش‌آموز</span><b id="printSummaryStudents"></b></div><div><span>گروه</span><b id="printSummaryDorms"></b></div><div><span>چیدمان</span><b id="printSummaryLayout"></b></div></div>${button("پیش‌نمایش و چاپ PDF", "generatePrint", "primary")}<span class="tiny">در پنجره چاپ می‌توانید چاپگر یا «ذخیره به‌صورت PDF» را انتخاب کنید.</span></aside></div>`;
        } else if (page === "settings") {
          out = `<div class="heading"><div><h1>تنظیمات</h1><p>چاپ، ظاهر، پشتیبان و راه ارتباطی</p></div>${button("بازگشت", "home", "small")}</div><div class="settings-grid"><section class="panel"><h2>ظاهر برنامه</h2><p>حالت فعلی: ${prefs.dark ? "تیره" : "روشن"}</p><div class="toolbar">${button(prefs.dark ? "فعال‌کردن حالت روشن" : "فعال‌کردن حالت تیره", "theme")}</div></section><section class="panel"><h2>فرم‌های چاپی</h2><p>حضور و غیاب، غذاخوری و فرم سفارشی با ستون‌ها و نوشته‌های دلخواه.</p><div class="toolbar">${button("تنظیم فرم چاپی", "printAll", "primary")}</div></section><section class="panel"><h2>پشتیبان اطلاعات</h2><p>برای جابه‌جایی اطلاعات بین دستگاه‌ها، فایل JSON ذخیره یا بازیابی کنید.</p><div class="toolbar">${button("دریافت پشتیبان", "backup", "primary")}${button("بازیابی از فایل", "import")}</div></section><section class="panel"><h2>شروع نوبت جدید</h2><p>انتخاب‌ها و تأییدها پاک می‌شوند؛ نام دانش‌آموزان باقی می‌ماند.</p><div class="toolbar">${button("پاک‌کردن انتخاب‌ها", "reset", "danger")}</div></section><section class="panel"><h2>شورای طلاب مدرسه</h2><p>برای ارتباط با شورا به ربات تلگرام پیام بدهید.</p><div class="toolbar"><a class="btn contact-link" href="https://t.me/bastakschoolcontactbot" target="_blank" rel="noopener noreferrer">بازکردن @bastakschoolcontactbot ↗</a></div></section><section class="panel"><h2>داده‌های این دستگاه</h2><p>اطلاعات در همین مرورگر ذخیره می‌شود. برای نگهداری یک نسخه جداگانه، پشتیبان بگیرید.</p></section></div>`;
        }
        $("app").innerHTML = out;
        footer(foot);
        if (page === "print") updatePrintUi();
        const currentNav =
          page === "final"
            ? "final"
            : page === "manage" || page === "editDorm"
              ? "manage"
              : page === "study"
                ? "study"
              : page === "settings"
                ? "settings"
                : "home";
        $("mobileNav")
          .querySelectorAll("[data-nav]")
          .forEach((item) => {
            if (item.dataset.nav === currentNav)
              item.setAttribute("aria-current", "page");
            else item.removeAttribute("aria-current");
          });
        const badge = $("mobileResultCount");
        badge.textContent = n;
        badge.classList.toggle("hide", !n);
      }
      function mark(d) {
        state.done[d.id] = false;
        save();
      }
      function numbered() {
        const totalStudents = state.dorms.reduce((sum, d) => sum + d.students.length, 0),
          selectedCount = chosen().length,
          unselectedCount = totalStudents - selectedCount;
        const groups = (isSelected) =>
          state.dorms
            .map((d) => {
              const names = d.students.filter(
                (s) => !!state.selected[s.id] === isSelected,
              );
              const label =
                outputType === "attendance"
                  ? isSelected
                    ? "حاضر"
                    : "غایب"
                  : isSelected
                    ? "انتخاب‌شده"
                    : "انتخاب‌نشده";
              return names.length
                ? `${d.name} — ${label} (${names.length} نفر)\n${names.map((s, i) => `${i + 1}. ${s.name}`).join("\n")}`
                : null;
            })
            .filter(Boolean)
            .join("\n\n");
        const selectedGroups = groups(true),
          unselectedGroups = outputType === "attendance" ? groups(false) : "";
        if (outputType === "selection")
          return (
            `فهرست انتخاب دانش‌آموزان\nتعداد انتخاب‌شده: ${selectedCount} نفر` +
            (selectedGroups
              ? `\n\n${selectedGroups}`
              : "\n\nهنوز دانش‌آموزی انتخاب نشده است.")
          );
        return (
          `فهرست حضور و غیاب خوابگاه\nکل دانش‌آموزان: ${totalStudents}\nحاضر: ${selectedCount}\nغایب: ${unselectedCount}` +
          (selectedGroups ? `\n\n${selectedGroups}` : "") +
          (unselectedGroups ? `\n\n${unselectedGroups}` : "")
        );
      }
      function download(filename, data, mime) {
        let url = URL.createObjectURL(new Blob([data], { type: mime })),
          a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      }
      async function copyText() {
        let value = numbered();
        if (!value) {
          notify("ابتدا نام‌ها را انتخاب کنید");
          return;
        }
        try {
          await navigator.clipboard.writeText(value);
          notify("نتیجه کامل کپی شد ✓");
        } catch {
          let t = document.createElement("textarea");
          t.value = value;
          document.body.appendChild(t);
          t.select();
          try {
            if (!document.execCommand("copy")) throw Error();
            notify("نتیجه کامل کپی شد ✓");
          } catch {
            prompt("متن را انتخاب و کپی کنید:", value);
          }
          t.remove();
        }
      }
      async function shareResult() {
        const value = numbered();
        if (!all().length) {
          notify("فهرستی برای اشتراک‌گذاری وجود ندارد");
          return;
        }
        try {
          if (navigator.share) {
            await navigator.share({
              title: `فهرست ${outputType === "attendance" ? "حضور و غیاب" : "انتخاب"} خوابگاه`,
              text: value,
            });
            return;
          }
          await copyText();
        } catch (e) {
          if (e.name !== "AbortError") notify("اشتراک‌گذاری انجام نشد");
        }
      }
      function shareDirect(platform) {
        const value = numbered();
        if (!all().length) {
          notify("فهرستی برای اشتراک‌گذاری وجود ندارد");
          return;
        }
        const text = encodeURIComponent(value);
        const urls = {
          telegram: `https://t.me/share/url?text=${text}`,
          whatsapp: `https://wa.me/?text=${text}`,
          eitaa: `https://eitaa.com/share/url?url=${encodeURIComponent(location.href)}&text=${text}`,
          sms: `sms:?body=${text}`,
          email: `mailto:?subject=${encodeURIComponent(`فهرست ${outputType === "attendance" ? "حضور و غیاب" : "انتخاب"} خوابگاه`)}&body=${text}`,
        };
        const url = urls[platform];
        if (url) window.open(url, "_blank", "noopener,noreferrer");
      }
      async function copyAndOpen(platform) {
        const value = numbered();
        if (!all().length) {
          notify("فهرستی برای اشتراک‌گذاری وجود ندارد");
          return;
        }
        const urls = {
          bale: "https://ble.ir",
          instagram: "https://www.instagram.com/",
        };
        const url = urls[platform];
        if (url) window.open(url, "_blank", "noopener,noreferrer");
        try {
          await navigator.clipboard.writeText(value);
          notify(
            platform === "instagram"
              ? "فهرست کپی شد؛ در اینستاگرام جای‌گذاری کنید"
              : "فهرست کپی شد؛ در بله جای‌گذاری کنید",
          );
        } catch {
          await copyText();
        }
      }
      function updatePrintUi() {
        if (page !== "print") return;
        const purpose = document.querySelector('input[name="printPurpose"]:checked')?.value || "attendance";
        const layout = purpose === "dining" ? "one" : document.querySelector('input[name="printLayout"]:checked')?.value || "two";
        const scope = $("printScope").value;
        const ids = new Set([...document.querySelectorAll('input[name="printDorm"]:checked')].map((input) => input.value));
        const dorms = printableGroups().filter((d) => ids.has(d.id));
        const students = dorms.reduce((sum, d) => sum + d.students.filter((student) =>
          scope === "all" || (scope === "selected" ? !!state.selected[student.id] : !state.selected[student.id]),
        ).length, 0);
        $("printSummaryPurpose").textContent = purpose === "dining" ? `غذاخوری · ${$("printDiningDays").value} روز` : purpose === "selection" ? "فهرست انتخاب" : purpose === "custom" ? "فرم سفارشی" : "حضور و غیاب";
        $("printSummaryStudents").textContent = `${students} نفر`;
        $("printSummaryDorms").textContent = `${dorms.length} گروه`;
        $("printSummaryLayout").textContent = `${layout === "one" ? "یک ستون" : "دو ستون"}${purpose === "dining" ? "" : ` · ${printColumnCount} خانه${$("printWideColumn").checked ? " + ستون پهن" : ""}`}`;
        $("printSummaryMobile").textContent = `${students} نفر · ${dorms.length} گروه`;
        document.querySelector('[data-action="generatePrint"]').disabled = !students;
      }
      function printSheet(mode) {
        printScope = mode === "selected" ? "selected" : "all";
        printOnlyDorm = mode === "dorm" ? active : null;
        printPurpose = mode === "selected" && outputType === "selection" ? "selection" : "attendance";
        printLayout = "two";
        printDiningDays = 7;
        page = "print";
        if (mode !== "dorm") active = null;
        render();
        scrollTo({ top: 0, behavior: "instant" });
      }
      function buildPrintDocument(config, dorms) {
        const { purpose, layout: requestedLayout, scope, diningDays, title, date, owner, note, showTitle, showDate, showOwner, showCount, showNote, columnCount, columnTitles, wideColumn, wideTitle, wideText, topText } = config;
        const layout = purpose === "dining" ? "one" : requestedLayout;
        const esc = safe;
        const total = dorms.reduce((sum, d) => sum + d.students.length, 0);
        const meta = [
          showDate ? `<span>${purpose === "dining" ? "شروع دوره" : "تاریخ / نوبت"}: ${date ? esc(date) : "........................"}</span>` : "",
          showCount ? `<span>تعداد: ${total} نفر</span>` : "",
          showOwner ? `<span>مسئول: ${owner ? esc(owner) : "........................"}</span>` : "",
        ].filter(Boolean).join("");
        const printedNote = showNote && note ? `<p class="note">${esc(note)}</p>` : "";
        const reference = purpose === "attendance" && layout === "two" && scope === "all" && dorms.length === 9 && !showTitle && !meta && !printedNote && !topText && !wideColumn && columnCount === 7 && columnTitles.every((label) => !label);
        const head = `<div class="sheethead">${showTitle && title ? `<h1>${esc(title)}</h1>` : ""}${meta ? `<div class="meta">${meta}</div>` : ""}${topText ? `<p class="top-text">${esc(topText)}</p>` : ""}</div>`;
        const sheets = [];
        if (layout === "one") {
          const rows = dorms.flatMap((d) => d.students);
          const dining = purpose === "dining";
          const columnsPerSheet = wideColumn ? 12 : 14;
          const columnSets = dining ? [Array.from({ length: 14 })] : Array.from({ length: Math.ceil(columnCount / columnsPerSheet) }, (_, set) => columnTitles.slice(set * columnsPerSheet, (set + 1) * columnsPerSheet));
          const weeks = dining ? diningDays / 7 : 1;
          for (let week = 0; week < weeks; week++) {
            for (let set = 0; set < columnSets.length; set++) {
              const columns = columnSets[set];
              const remaining = wideColumn && !dining ? 42 : dining ? 56 : 58;
              const colgroup = dining
                ? `<colgroup><col style="width:7%"><col style="width:37%">${'<col style="width:4%">'.repeat(14)}</colgroup>`
                : `<colgroup><col style="width:8%"><col style="width:${wideColumn ? 30 : 34}%">${wideColumn ? '<col style="width:20%">' : ""}${`<col style="width:${remaining / columns.length}%">`.repeat(columns.length)}</colgroup>`;
              const labels = dining
                ? `<tr><th rowspan="2">شماره</th><th rowspan="2">نام دانش‌آموز</th>${Array.from({ length: 7 }, (_, day) => `<th class="day" colspan="2">روز ${week * 7 + day + 1}</th>`).join("")}</tr><tr>${'<th class="meal-label">نهار</th><th class="meal-label">شام</th>'.repeat(7)}</tr>`
                : `<tr><th>شماره</th><th>نام دانش‌آموز</th>${wideColumn ? `<th class="wide-cell">${esc(wideTitle)}</th>` : ""}${columns.map((label) => `<th>${esc(label || "")}</th>`).join("")}</tr>`;
              const perPage = dining || columnCount > 7 || wideColumn ? 25 : 30;
              for (let start = 0; start < rows.length; start += perPage) {
                const body = rows.slice(start, start + perPage).map((student, index) =>
                  `<tr><td class="num">${start + index + 1}</td><td class="single-person">${esc(student.name)}</td>${wideColumn && !dining ? `<td class="wide-cell">${esc(wideText)}</td>` : ""}${dining ? '<td class="meal-box"></td>'.repeat(14) : '<td class="tick"></td>'.repeat(columns.length)}</tr>`,
                ).join("");
                sheets.push(`<div class="sheet single ${dining ? "dining" : ""}">${head}${dining && weeks > 1 ? `<p class="week-label">روزهای ${week * 7 + 1} تا ${(week + 1) * 7}</p>` : ""}${!dining && columnSets.length > 1 ? `<p class="week-label">ستون‌های ${set * columnsPerSheet + 1} تا ${set * columnsPerSheet + columns.length}</p>` : ""}<table class="single-table">${colgroup}<thead>${labels}</thead><tbody>${body}</tbody></table>${printedNote}</div>`);
              }
            }
          }
        } else {
          const columnsPerSheet = wideColumn ? 8 : 10;
          for (let set = 0; set < Math.ceil(columnCount / columnsPerSheet); set++) {
            const columns = columnTitles.slice(set * columnsPerSheet, (set + 1) * columnsPerSheet);
            const groups = dorms.flatMap((d) => {
              const parts = [];
              for (let start = 0; start < d.students.length; start += 12) {
                const students = d.students.slice(start, start + 12);
                const rowCount = d.students.length <= 12 ? 12 : students.length;
                const colgroup = reference
                  ? `<colgroup><col style="width:7%"><col style="width:38%">${'<col style="width:7.85%">'.repeat(7)}</colgroup>`
                  : `<colgroup><col style="width:7%"><col style="width:${wideColumn ? 29 : 35}%">${wideColumn ? '<col style="width:19%">' : ""}${`<col style="width:${(wideColumn ? 45 : 58) / columns.length}%">`.repeat(columns.length)}</colgroup>`;
                const rows = Array.from({ length: rowCount }, (_, index) =>
                  `<tr><td class="num">${start + index + 1}</td><td class="person">${students[index] ? esc(students[index].name) : "&nbsp;"}</td>${wideColumn ? `<td class="wide-cell">${students[index] ? esc(wideText) : ""}</td>` : ""}${'<td class="tick"></td>'.repeat(columns.length)}</tr>`,
                ).join("");
                const labels = !reference && (wideColumn || columns.some(Boolean)) ? `<tr class="column-labels"><th>شماره</th><th>نام</th>${wideColumn ? `<th>${esc(wideTitle)}</th>` : ""}${columns.map((label) => `<th>${esc(label || "")}</th>`).join("")}</tr>` : "";
                parts.push(`<section class="dorm"><table>${colgroup}<thead><tr><th class="dormtitle" colspan="${2 + columns.length + (wideColumn ? 1 : 0)}">${esc(d.name)}${start ? " (ادامه)" : ""}</th></tr>${labels}</thead><tbody>${rows}</tbody></table></section>`);
              }
              return parts;
            });
            const perPage = reference || columnCount <= 7 && !wideColumn ? 6 : 4;
            for (let start = 0; start < groups.length; start += perPage) {
              const block = groups.slice(start, start + perPage);
              const rightCount = Math.ceil(block.length / 2);
              const right = block.slice(0, rightCount).map((group) => group.replace('class="dorm"', 'class="dorm gray"')).join("");
              const left = block.slice(rightCount).map((group) => group.replace('class="dorm"', 'class="dorm blue"')).join("");
              sheets.push(`<div class="sheet ${reference ? "reference" : ""}">${head}${set && start === 0 ? `<p class="week-label">ستون‌های ${set * columnsPerSheet + 1} تا ${set * columnsPerSheet + columns.length}</p>` : ""}<div class="sheetcolumns"><div class="column">${right}</div><div class="column">${left}</div></div>${printedNote}</div>`);
            }
          }
        }
        const fontUrl = new URL("assets/fonts/vazirmatn-variable.woff2", location.href).href;
        return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>${esc(title || "فرم خوابگاه")}</title><style>
          @font-face{font-family:Vazirmatn;src:url("${fontUrl}") format("woff2")}
          @page{size:letter ${purpose === "dining" || columnCount > 7 || wideColumn ? "landscape" : "portrait"};margin:9mm}
          *{box-sizing:border-box}body{margin:0;color:#111;font:10px Vazirmatn,Tahoma,Arial,sans-serif}
          .sheet{break-before:page;page-break-before:always}.sheet:first-child{break-before:auto;page-break-before:auto}
          .sheethead{min-height:9mm}.reference:nth-child(2) .sheethead{min-height:31mm}.top-text{margin:0 0 2mm;white-space:pre-wrap;font-size:9px}
          h1{text-align:center;font-size:13px;margin:0 0 2mm}.meta{display:flex;justify-content:space-between;gap:4mm;font-size:9px;margin-bottom:2mm}
          .sheetcolumns{display:grid;grid-template-columns:1fr 1fr;direction:rtl;align-items:start}.column{min-width:0}
          .dorm{break-inside:avoid;page-break-inside:avoid}table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:11px;line-height:1.25}
          th,td{border:1px solid #222;text-align:center;padding:0 2px;height:5.7mm}.dormtitle{height:6mm;font-weight:700;font-size:11px}
          .gray .dormtitle{background:#b5b1b1}.blue .dormtitle{background:#95b3df}
          .num{font-weight:700}.person{font-weight:600;overflow-wrap:anywhere}.tick,.meal-box{height:5.7mm}.wide-cell{overflow-wrap:anywhere;font-size:9px}.column-labels th{height:6mm;background:#e4ebf6;font-size:8px;overflow-wrap:anywhere}
          .single-table th{height:7mm;background:#e5e5e5;font-size:10px}.single-table td{height:6.3mm}.dining .single-table th{height:5.5mm;font-size:9px}.dining .single-table .day{background:#c9d8ec}.dining .single-table .meal-label{font-size:8px}.dining .single-table td{height:6mm}.dining .single-table td:nth-child(2n+3){border-inline-start:2px solid #333}.week-label{text-align:center;margin:0 0 2mm;font-size:10px;font-weight:700}
          .single-person{text-align:right;padding-inline:3mm;font-weight:600}
          .note{font-size:9px;margin:3mm 0 0;white-space:pre-wrap}
          @media screen{body{background:#e5e7eb;padding:18px}.sheet{width:${purpose === "dining" || columnCount > 7 || wideColumn ? "279mm" : "216mm"};min-height:${purpose === "dining" || columnCount > 7 || wideColumn ? "216mm" : "279mm"};margin:0 auto 18px;padding:9mm;background:white;box-shadow:0 4px 18px #0002}}
          @media print{body{print-color-adjust:exact;-webkit-print-color-adjust:exact}.sheet{padding:0}}
          </style></head><body>${sheets.join("")}</body></html>`;
      }
      function generatePrint() {
        const ids = new Set([...document.querySelectorAll('input[name="printDorm"]:checked')].map((input) => input.value));
        if (!ids.size) { notify("دست‌کم یک خوابگاه را انتخاب کنید"); return; }
        const scope = $("printScope").value;
        const purpose = document.querySelector('input[name="printPurpose"]:checked')?.value || "attendance";
        const layout = purpose === "dining" ? "one" : document.querySelector('input[name="printLayout"]:checked')?.value || "two";
        printScope = scope;
        printPurpose = purpose;
        printLayout = layout;
        const dorms = printableGroups().filter((d) => ids.has(d.id)).map((d) => ({
          ...d,
          students: d.students.filter((student) => scope === "all" || (scope === "selected" ? !!state.selected[student.id] : !state.selected[student.id])),
        })).filter((d) => d.students.length);
        if (!dorms.length) { notify("در این محدوده دانش‌آموزی برای چاپ وجود ندارد"); return; }
        const config = {
          purpose, layout, scope, diningDays: Number($("printDiningDays").value) === 14 ? 14 : 7,
          columnCount: printColumnCount,
          columnTitles: Array.from({length:printColumnCount}, (_, index) => document.querySelector(`[data-print-column="${index}"]`)?.value.trim() || ""),
          wideColumn: $("printWideColumn").checked,
          wideTitle: $("printWideTitle").value.trim(), wideText: $("printWideText").value.trim(),
          topText: $("printTopText").value.trim(),
          title: $("printTitle").value.trim(), date: $("printDate").value.trim(),
          owner: $("printOwner").value.trim(), note: $("printNote").value.trim(),
          showTitle: $("printShowTitle").checked, showDate: $("printShowDate").checked,
          showOwner: $("printShowOwner").checked, showCount: $("printShowCount").checked,
          showNote: $("printShowNote").checked,
        };
        const html = buildPrintDocument(config, dorms);
        const w = window.open("", "_blank");
        if (!w) { notify("پنجره چاپ مسدود شده است؛ اجازه باز شدن پنجره‌ها را بدهید"); return; }
        w.document.open();
        w.document.write(html);
        w.document.close();
        w.focus();
        (w.document.fonts?.ready || Promise.resolve()).then(() => setTimeout(() => w.print(), 250));
      }
      function remember() {
        undo = clone(state);
      }
      function id() {
        return (
          "id-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9)
        );
      }
      document.addEventListener("input", (e) => {
        if (e.target.id === "search") {
          query = e.target.value;
          let pos = e.target.selectionStart;
          render();
          let el = $("search");
          el.focus();
          el.setSelectionRange(pos, pos);
        }
      });
      document.addEventListener("change", (e) => {
        if (e.target.id === "studyFilter") { studyFilter = e.target.value; render(); return; }
        if (e.target.matches("[data-study-assignment]")) {
          const studentId = e.target.dataset.studyAssignment;
          if (e.target.value && !state.studyPlaces.some((place) => place.id === e.target.value)) return;
          remember();
          if (e.target.value) state.studyAssignments[studentId] = e.target.value;
          else delete state.studyAssignments[studentId];
          save(); render(); return;
        }
        if (e.target.matches("[data-school-dorm]")) {
          const studentId = e.target.dataset.schoolDorm;
          const oldDorm = state.dorms.find((d) => d.students.some((student) => student.id === studentId));
          const target = state.dorms.find((d) => d.id === e.target.value);
          if (e.target.value && !target) return;
          const student = oldDorm?.students.find((s) => s.id === studentId) || state.schoolStudents.find((s) => s.id === studentId);
          if (!student || (oldDorm?.id || "") === e.target.value) return;
          remember();
          if (oldDorm) { oldDorm.students = oldDorm.students.filter((s) => s.id !== studentId); state.done[oldDorm.id] = false; }
          else state.schoolStudents = state.schoolStudents.filter((s) => s.id !== studentId);
          if (target) { target.students.push(student); state.done[target.id] = false; }
          else { state.schoolStudents.push(student); delete state.selected[studentId]; }
          save(); render(); return;
        }
        if (e.target.id === "filter") {
          filter = e.target.value;
          render();
        }
        if (e.target.name === "printPurpose") {
          printPurpose = e.target.value;
          $("printTitle").value = printPurpose === "dining" ? "فهرست غذای دانش‌آموزان" : printPurpose === "selection" ? "فهرست انتخاب دانش‌آموزان" : printPurpose === "custom" ? "فرم سفارشی خوابگاه" : "لیست حضور و غیاب خوابگاه";
          $("printShowTitle").checked = printPurpose !== "attendance";
          $("printShowDate").checked = printPurpose === "dining";
          printLayout = printPurpose === "dining" ? "one" : "two";
          document.querySelector(`input[name="printLayout"][value="${printLayout}"]`).checked = true;
          document.querySelector('input[name="printLayout"][value="two"]').disabled = printPurpose === "dining";
          $("printDiningDaysWrap").classList.toggle("hide", printPurpose !== "dining");
          $("printColumnsStep").classList.toggle("hide", printPurpose === "dining");
          $("printTextHeading").textContent = `${printPurpose === "dining" ? "۴" : "۵"}. نوشته‌های روی برگه`;
          if (printPurpose === "selection") $("printScope").value = "selected";
        }
        if (e.target.id === "printDiningDays") printDiningDays = Number(e.target.value);
        if (e.target.id === "printColumnCount") {
          const value = Number(e.target.value);
          if (Number.isInteger(value) && value >= 1 && value <= 28) {
            printColumnCount = value;
            printColumnTitles = Array.from({length:value}, (_, index) => printColumnTitles[index] || "");
            $("printColumnHeadings").innerHTML = printColumnInputs();
          } else {
            e.target.value = printColumnCount;
            notify("تعداد ستون‌ها باید بین ۱ تا ۲۸ باشد");
          }
        }
        if (e.target.id === "printWideColumn") printWideColumn = e.target.checked;
        if (e.target.id === "printWideTitle") printWideTitle = e.target.value;
        if (e.target.id === "printWideText") printWideText = e.target.value;
        if (e.target.matches("[data-print-column]")) printColumnTitles[Number(e.target.dataset.printColumn)] = e.target.value;
        if (page === "print") updatePrintUi();
      });
      document.addEventListener("click", async (e) => {
        let b = e.target.closest("[data-action]");
        if (!b) return;
        let action = b.dataset.action,
          sid = b.dataset.id,
          d = dorm();
        const shareDetails = b.closest(".share-more");
        if (shareDetails) shareDetails.open = false;
        switch (action) {
          case "home":
          case "final":
          case "manage":
          case "study":
          case "settings":
            navigate(action);
            break;
          case "setOutputType":
            if (
              b.dataset.type === "attendance" ||
              b.dataset.type === "selection"
            ) {
              outputType = b.dataset.type;
              render();
              document
                .querySelector(
                  '[data-action="setOutputType"][data-type="' +
                    outputType +
                    '"]',
                )
                ?.focus();
            }
            break;
          case "install":
            if (installPrompt) {
              const promptEvent = installPrompt;
              installPrompt = null;
              b.classList.add("hide");
              await promptEvent.prompt();
            } else notify("از منوی مرورگر، افزودن به صفحه اصلی را انتخاب کنید");
            break;
          case "open":
            navigate("dorm", sid);
            break;
          case "dorm":
            navigate("dorm");
            break;
          case "editDorm":
            navigate("editDorm");
            break;
          case "editDormId":
            navigate("editDorm", sid);
            break;
          case "toggle":
            remember();
            state.selected[sid] = !state.selected[sid];
            mark(d);
            render();
            break;
          case "selectAll": {
            const visible = d.students.filter(
              (s) =>
                s.name.includes(query) &&
                (filter === "all" ||
                  (filter === "selected"
                    ? !!state.selected[s.id]
                    : !state.selected[s.id])),
            );
            remember();
            visible.forEach((s) => (state.selected[s.id] = true));
            mark(d);
            render();
            notify("همه موارد نمایش‌داده‌شده انتخاب شدند");
            break;
          }
          case "clearAll": {
            const visible = d.students.filter(
              (s) =>
                s.name.includes(query) &&
                (filter === "all" ||
                  (filter === "selected"
                    ? !!state.selected[s.id]
                    : !state.selected[s.id])),
            );
            remember();
            visible.forEach((s) => delete state.selected[s.id]);
            mark(d);
            render();
            notify("انتخاب موارد نمایش‌داده‌شده لغو شد");
            break;
          }
          case "confirm":
            state.done[d.id] = true;
            save();
            navigate("home");
            notify("خوابگاه تأیید شد ✓");
            break;
          case "removeSelected":
            remember();
            delete state.selected[sid];
            {
              let owner = state.dorms.find((x) =>
                x.students.some((s) => s.id === sid),
              );
              if (owner) mark(owner);
            }
            render();
            break;
          case "printAll":
            printSheet("all");
            break;
          case "printSelected":
            printSheet("selected");
            break;
          case "printDorm":
            printSheet("dorm");
            break;
          case "generatePrint":
            generatePrint();
            break;
          case "selectPrintDorms":
            document
              .querySelectorAll('input[name="printDorm"]')
              .forEach((x) => (x.checked = true));
            updatePrintUi();
            break;
          case "clearPrintDorms":
            document
              .querySelectorAll('input[name="printDorm"]')
              .forEach((x) => (x.checked = false));
            updatePrintUi();
            break;
          case "copy":
            await copyText();
            break;
          case "share":
            await shareResult();
            break;
          case "shareTelegram":
            shareDirect("telegram");
            break;
          case "shareWhatsApp":
            shareDirect("whatsapp");
            break;
          case "shareEitaa":
            shareDirect("eitaa");
            break;
          case "shareBale":
            await copyAndOpen("bale");
            break;
          case "shareInstagram":
            await copyAndOpen("instagram");
            break;
          case "shareSMS":
            shareDirect("sms");
            break;
          case "shareEmail":
            shareDirect("email");
            break;
          case "txt":
            download(
              `فهرست-${outputType === "attendance" ? "حضور-و-غیاب" : "انتخاب"}.txt`,
              numbered(),
              "text/plain;charset=utf-8",
            );
            break;
          case "reset":
            if (
              confirm(
                "انتخاب‌های فعلی و تأییدها پاک شوند؟ اسامی دانش‌آموزان باقی می‌مانند.",
              )
            ) {
              remember();
              state.selected = {};
              state.done = {};
              save();
              navigate("home");
              notify("نوبت جدید آغاز شد");
            }
            break;
          case "addStudyPlace": {
            const name = $("newStudyPlace").value.trim();
            if (!name) { notify("نام محل مطالعه را وارد کنید"); break; }
            if (state.studyPlaces.some((place) => place.name === name)) { notify("این محل قبلاً ثبت شده است"); break; }
            remember(); state.studyPlaces.push({id:id(),name}); save(); render(); notify("محل مطالعه اضافه شد"); break;
          }
          case "editStudyPlace": {
            const place = state.studyPlaces.find((place) => place.id === sid);
            if (!place) break;
            const name = prompt("نام محل مطالعه:", place.name)?.trim();
            if (name === undefined) break;
            if (!name) { notify("نام محل نمی‌تواند خالی باشد"); break; }
            if (state.studyPlaces.some((other) => other.id !== sid && other.name === name)) { notify("این محل قبلاً ثبت شده است"); break; }
            remember(); place.name = name; save(); render(); break;
          }
          case "deleteStudyPlace": {
            const place = state.studyPlaces.find((place) => place.id === sid);
            if (!place || !confirm(`محل مطالعه «${place.name}» حذف شود؟ دانش‌آموزان آن بدون محل مطالعه می‌مانند.`)) break;
            remember(); state.studyPlaces = state.studyPlaces.filter((item) => item.id !== sid);
            Object.keys(state.studyAssignments).forEach((studentId) => { if (state.studyAssignments[studentId] === sid) delete state.studyAssignments[studentId]; });
            if (studyFilter === sid) studyFilter = "all";
            save(); render(); break;
          }
          case "addSchoolStudent": {
            const name = $("newSchoolStudent").value.trim();
            const selectedDorm = state.dorms.find((item) => item.id === $("newSchoolDorm").value);
            if (!name) { notify("نام دانش‌آموز را وارد کنید"); break; }
            remember(); const student = {id:id(), name};
            if (selectedDorm) { selectedDorm.students.push(student); state.done[selectedDorm.id] = false; }
            else state.schoolStudents.push(student);
            save(); render(); notify("دانش‌آموز اضافه شد"); break;
          }
          case "editSchoolStudent": {
            const record = all().find((student) => student.id === sid);
            if (!record) break;
            const name = prompt("نام دانش‌آموز:", record.name)?.trim();
            if (name === undefined) break;
            if (!name) { notify("نام نمی‌تواند خالی باشد"); break; }
            const student = record.dormId ? state.dorms.find((item) => item.id === record.dormId)?.students.find((item) => item.id === sid) : state.schoolStudents.find((item) => item.id === sid);
            if (!student) break;
            remember(); student.name = name; if (record.dormId) state.done[record.dormId] = false; save(); render(); break;
          }
          case "deleteSchoolStudent": {
            const record = all().find((student) => student.id === sid);
            if (!record || !confirm(`دانش‌آموز «${record.name}» از فهرست مدرسه حذف شود؟`)) break;
            remember();
            if (record.dormId) { const owner = state.dorms.find((item) => item.id === record.dormId); owner.students = owner.students.filter((item) => item.id !== sid); state.done[owner.id] = false; }
            else state.schoolStudents = state.schoolStudents.filter((item) => item.id !== sid);
            delete state.selected[sid]; delete state.studyAssignments[sid]; save(); render(); break;
          }
          case "addDorm": {
            let name = $("newDorm").value.trim();
            if (!name) {
              notify("نام خوابگاه را وارد کنید");
              break;
            }
            remember();
            state.dorms.push({ id: id(), name, students: [] });
            save();
            render();
            notify("خوابگاه اضافه شد");
            break;
          }
          case "deleteDorm": {
            let x = state.dorms.find((z) => z.id === sid);
            if (
              x &&
              confirm(`خوابگاه «${x.name}» و دانش‌آموزان آن حذف شوند؟`)
            ) {
              remember();
              x.students.forEach((s) => { delete state.selected[s.id]; delete state.studyAssignments[s.id]; });
              delete state.done[x.id];
              state.dorms = state.dorms.filter((z) => z.id !== sid);
              save();
              render();
            }
            break;
          }
          case "editDormName": {
            let x = state.dorms.find((z) => z.id === sid);
            if (!x) break;
            let name = prompt("نام خوابگاه:", x.name);
            if (name !== null) {
              name = name.trim();
              if (!name) {
                notify("نام نمی‌تواند خالی باشد");
                break;
              }
              remember();
              x.name = name;
              save();
              render();
              notify("نام خوابگاه ویرایش شد");
            }
            break;
          }
          case "rename": {
            let name = $("rename").value.trim();
            if (!name) {
              notify("نام نمی‌تواند خالی باشد");
              break;
            }
            remember();
            d.name = name;
            save();
            render();
            notify("نام ذخیره شد");
            break;
          }
          case "addStudent": {
            let names = $("newStudent")
              .value.split("\n")
              .map((x) => x.trim())
              .filter(Boolean);
            if (!names.length) {
              notify("نام دانش‌آموز را وارد کنید");
              break;
            }
            remember();
            names.forEach((name) => d.students.push({ id: id(), name }));
            mark(d);
            render();
            notify(`${names.length} دانش‌آموز اضافه شد`);
            break;
          }
          case "editStudent": {
            let s = d?.students.find((x) => x.id === sid);
            if (!s) break;
            let name = prompt("نام دانش‌آموز:", s.name);
            if (name !== null) {
              name = name.trim();
              if (!name) {
                notify("نام نمی‌تواند خالی باشد");
                break;
              }
              remember();
              s.name = name;
              mark(d);
              render();
            }
            break;
          }
          case "deleteStudent": {
            let s = d.students.find((x) => x.id === sid);
            if (s && confirm(`«${s.name}» حذف شود؟`)) {
              remember();
              d.students = d.students.filter((x) => x.id !== sid);
              delete state.selected[sid];
              delete state.studyAssignments[sid];
              mark(d);
              render();
            }
            break;
          }
          case "backup":
            download(
              "پشتیبان-خوابگاه.json",
              JSON.stringify(
                { version: 2, exportedAt: new Date().toISOString(), ...state },
                null,
                2,
              ),
              "application/json;charset=utf-8",
            );
            break;
          case "import":
            $("importFile").click();
            break;
          case "theme":
            prefs.dark = !prefs.dark;
            document.documentElement.classList.toggle("dark", prefs.dark);
            document.querySelector('meta[name="theme-color"]').content = prefs.dark ? "#101a2b" : "#f6f8fc";
            try {
              localStorage.setItem(SETTINGS, JSON.stringify(prefs));
            } catch {
              notify("تنظیم ظاهر ذخیره نشد");
            }
            render();
            break;
        }
      });
      $("importFile").addEventListener("change", async (e) => {
        let file = e.target.files[0];
        if (!file) return;
        try {
          let data = JSON.parse(await file.text());
          if (
            !Array.isArray(data.dorms) ||
            !data.dorms.every(
              (d) =>
                typeof d.name === "string" &&
                Array.isArray(d.students) &&
                d.students.every(
                  (s) => typeof s.id === "string" && typeof s.name === "string",
                ),
            ) ||
            !data.selected ||
            typeof data.selected !== "object" ||
            (data.schoolStudents !== undefined && (!Array.isArray(data.schoolStudents) || !data.schoolStudents.every((s) => typeof s.id === "string" && typeof s.name === "string"))) ||
            (data.studyPlaces !== undefined && (!Array.isArray(data.studyPlaces) || !data.studyPlaces.every((place) => typeof place.id === "string" && typeof place.name === "string"))) ||
            (data.studyAssignments !== undefined && (!data.studyAssignments || typeof data.studyAssignments !== "object" || Array.isArray(data.studyAssignments) || !Object.values(data.studyAssignments).every((value) => typeof value === "string")))
          )
            throw Error();
          if (confirm("اطلاعات فعلی با اطلاعات فایل جایگزین شود؟")) {
            remember();
            state = {
              dorms: data.dorms,
              schoolStudents: Array.isArray(data.schoolStudents) ? data.schoolStudents : [],
              selected: data.selected,
              done: data.done || {},
              studyPlaces: Array.isArray(data.studyPlaces) ? data.studyPlaces : [],
              studyAssignments: data.studyAssignments && typeof data.studyAssignments === "object" && !Array.isArray(data.studyAssignments) ? data.studyAssignments : {},
            };
            save();
            navigate("home");
            notify("اطلاعات بازیابی شد ✓");
          }
        } catch {
          notify("فایل پشتیبان معتبر نیست");
        }
        e.target.value = "";
      });
      if (navigator.storage && navigator.storage.persist)
        navigator.storage.persist().catch(() => {});
      let updateRegistration = null;
      let updateReturnFocus = null;
      let updateDismissed = false;
      function showUpdateDrawer(registration) {
        if (!navigator.serviceWorker.controller || !registration.waiting || updateDismissed) return;
        updateRegistration = registration;
        updateReturnFocus = document.activeElement;
        $("updateBackdrop").classList.remove("hide");
        $("applyUpdate").focus();
      }
      function closeUpdateDrawer() {
        $("updateBackdrop").classList.add("hide");
        updateReturnFocus?.focus?.();
      }
      $("dismissUpdate").addEventListener("click", () => { updateDismissed = true; closeUpdateDrawer(); });
      $("applyUpdate").addEventListener("click", () => {
        if (!updateRegistration?.waiting) return;
        $("applyUpdate").disabled = true;
        $("applyUpdate").textContent = "در حال به‌روزرسانی...";
        updateRegistration.waiting.postMessage({type:"SKIP_WAITING"});
      });
      $("updateBackdrop").addEventListener("keydown", (event) => {
        if (event.key === "Escape") { updateDismissed = true; closeUpdateDrawer(); }
        if (event.key === "Tab") {
          const actions = [$("applyUpdate"), $("dismissUpdate")];
          if (event.shiftKey && document.activeElement === actions[0]) { event.preventDefault(); actions[1].focus(); }
          else if (!event.shiftKey && document.activeElement === actions[1]) { event.preventDefault(); actions[0].focus(); }
        }
      });
      if ("serviceWorker" in navigator && location.protocol !== "file:") {
        let refreshing = false;
        navigator.serviceWorker.addEventListener("controllerchange", () => {
          if (!refreshing) { refreshing = true; location.reload(); }
        });
        window.addEventListener("load", async () => {
          try {
            const registration = await navigator.serviceWorker.register("/service-worker.js");
            const checkWaiting = () => showUpdateDrawer(registration);
            checkWaiting();
            registration.addEventListener("updatefound", () => {
              const installing = registration.installing;
              installing?.addEventListener("statechange", () => {
                if (installing.state === "installed") checkWaiting();
              });
            });
            document.addEventListener("visibilitychange", () => {
              if (document.visibilityState === "visible") registration.update().catch(() => {});
            });
          } catch {}
        });
      }
      render();
