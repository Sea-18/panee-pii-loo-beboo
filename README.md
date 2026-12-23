# Paani Time, Beebooo

## Run in VS Code
Open this folder, install the "Live Server" extension, right-click index.html > Open with Live Server.
(Jar and timer work locally. Background reminders need the deployed site.)

## Deploy
1. In the VS Code terminal: `npm install`
2. `npx web-push generate-vapid-keys` (keep both keys)
3. `npx vercel` (log in, accept the defaults)
4. Vercel dashboard > project > Settings > Environment Variables, add:
   VAPID_PUBLIC, VAPID_PRIVATE, SECRET (any long password you make up)
5. `npx vercel --prod`

## Her phone
1. Open the site (Android: Chrome > Install app. iPhone: Safari > Share > Add to Home Screen, then open from that icon).
2. Tap "turn on reminders", allow, and send you the copied text.

## Background reminders (cron-job.org, free)
Create a cron job:
- URL: https://YOUR-SITE.vercel.app/api/remind
- Schedule: hourly, for example 9am to 9pm (set timezone to Asia/Kolkata)
- Advanced > Request method: POST
- Headers: `x-secret: <your SECRET>` and `Content-Type: application/json`
- Body: the text she sent you
Press "Test run": her phone should buzz.
