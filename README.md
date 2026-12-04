# Palm House booking page

A responsive Next.js App Router page for the Palm House rental listing.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm run start
```

Deploy to any Node.js hosting platform that supports Next.js, or import this
repository into Vercel. The Vercel configuration explicitly uses the Next.js
framework and `.next` build output, so it overrides an incorrect `public`
Output Directory setting.

Set `NEXT_PUBLIC_HOST_EMAIL` in the deployment environment to the host's
booking email address. The booking form validates the request and opens the
visitor's email app with the booking details; it does not send mail from a
server. The existing CRM capture script is also loaded in the browser.
