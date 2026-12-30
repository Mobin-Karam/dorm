# مدیریت حضور و غیاب خوابگاه

This is a standalone Persian RTL attendance app. It uses browser local storage and does not require a server, database, package install, or build step.

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. In Vercel, select **Add New → Project** and import that repository.
3. Keep the framework preset as **Other**. Leave the build command and install command empty, and set the output directory to `.`.
4. Deploy. Vercel serves `index.html` from the project root at `/`.

For a redeploy, push changes to the connected branch or use **Redeploy** in the Vercel project.

## Data storage

Attendance, dormitory, and student changes are stored in the current browser on the current device. They are not synchronized between users or devices. Use **تنظیمات → دریافت فایل JSON** to save a backup and **بازیابی از JSON** to restore it. Clearing browser data can remove the locally stored records.

## Local preview

Open `index.html` in a browser, or serve this folder with any static file server. No dependencies or build step are required.
