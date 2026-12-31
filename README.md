# مدیریت حضور و غیاب خوابگاه

A standalone Persian RTL attendance app. It has no server, database, package install, or build step. `index.html` holds the markup, `styles.css` the interface styles, and `app.js` the app behavior. Attendance data stays in the browser's local storage on that device; it is not synced between people or devices.

## Deploy to Vercel

1. Push this folder to a Git repository.
2. In Vercel, import the repository as a new project.
3. Use the **Other** framework preset, leave the build and install commands empty, and set the output directory to `.`.
4. Deploy. Vercel serves the root `index.html` at `/`.

The PWA service worker and installation features require HTTPS; Vercel provides HTTPS for deployed projects. After the first visit, the app shell and local font are cached for offline use. Attendance edits remain in browser local storage, and the app asks the browser to keep that storage persistent when supported. Use **تنظیمات → دریافت فایل JSON** for backups and **بازیابی از JSON** to restore them. Browser storage can still be cleared by the user or device.

## Install and share

On supported browsers, use **نصب برنامه** when it appears or the browser's install option. On iPhone/iPad, use Safari's **Add to Home Screen** action.

The final list supports the device share sheet, Telegram, WhatsApp, Eitaa, and copy/download. Bale and Instagram do not provide a dependable web action for sending arbitrary text, so their options copy the selected list and open the app for pasting. SMS and email options are also available.

## Print an attendance sheet

Open **مدیریت → آماده‌سازی فرم چاپی**. The default sheet follows the two-page sample: six dorms on the first page and three on the second, with numbered names and seven blank marking boxes. Choose the dorms and whether to include all, selected, or unselected students. Optional controls add a title, date, responsible person, count, or note for another purpose. Select **پیش‌نمایش و چاپ**, then print or choose **Save as PDF** in the browser. Browser edits to the student list appear in the next printout.

The print setup also offers a **غذاخوری** sheet for 7 or 14 days. Each day has separate **نهار** and **شام** boxes for every student. Dining sheets use landscape pages with one continuous list. The **یک ستون پیوسته** layout shows only a running number beside each name, in dorm and student order; **دو ستون خوابگاه** remains available for attendance and selection sheets. The attendance sheet keeps the two-column sample layout by default.

Attendance, selection, and custom sheets can use 1–28 marking columns with an optional heading for each. Add an optional wide column (for example **فرد / زوج**) with a heading and repeatable cell text, plus free text above the table. Large column sets continue on separate landscape pages so names and marking boxes remain legible. The default seven blank columns preserve the sample format.

When a new PWA version has finished downloading, a bottom drawer offers **به‌روزرسانی برنامه** or **بعداً**. Updating reloads the app after the new service worker activates. The home and settings screens link to the شورای طلاب مدرسه Telegram bot at `@bastakschoolcontactbot`.

## School roster and study places

Open **مطالعه** to see every school student in one list. Existing dorm students appear automatically. Add a student to a dorm or to **بدون خوابگاه**, edit or delete a student, and move a student between dorms without creating a duplicate. Create, rename, and delete study places, then assign each student to one. Deleting a study place clears those assignments. Study places, assignments, and students without a dorm are included in JSON backups. Students without a dorm are available in the print setup as a separate group.

## Local preview

Open `index.html` in a browser. Service-worker caching and installation work when served over HTTPS or localhost; direct `file://` opening still runs the page but does not enable those browser features.
