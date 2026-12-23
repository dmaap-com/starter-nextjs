# Next.js starter for Dmaap

A small [Next.js](https://nextjs.org) app with the App Router, rendered on the server: a page, a JSON route and a health check. The start of a full-stack website, ready to run on [Dmaap](https://dmaap.com).

[![Deploy on Dmaap](https://app.dmaap.com/button.svg)](https://app.dmaap.com/new?repo=https://github.com/dmaap-com/starter-nextjs)

## Deploy it

**With the button above.** It deploys this repository into your own Dmaap account. Sign in (or sign up) with your e-mail address, check what will be created, and click *Deploy*. Your app gets an address like `https://web-starter-nextjs.dmaap.app`.

**From your AI coding tool.** Clone this repository, open the folder in Claude Code, Codex, Cursor or VS Code, and paste:

```text
Read https://app.dmaap.com/docs/deploy-with-ai.md and deploy this project on dmaap.com
```

It asks for your e-mail address and the code Dmaap mails you, and puts the app online without leaving the chat. Nothing to install.

**As your own copy.** Click *Use this template* on GitHub to make a repository of your own, change it, and deploy that. Or deploy the folder with the `dmaap` command:

```sh
curl -fsSL https://app.dmaap.com/install.sh | sh     # Windows: powershell -c "irm https://app.dmaap.com/install.ps1 | iex"
dmaap login
dmaap up -p mysite -s web
```

## Run it on your computer

Needs Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## What is in it

| File | What it does |
|---|---|
| `app/page.js` | The home page, rendered on the server for every request |
| `app/api/hello/route.js` | A JSON route at `/api/hello` |
| `app/health/route.js` | `/health`, which Dmaap checks before it sends visitors to a new version |
| `app/layout.js`, `app/globals.css` | The page frame and styles |
| `platform.json` | Tells Dmaap to use `/health` as the health check |
| `package.json` | `npm run build` builds the app; `npm start` runs `next start -H 0.0.0.0` |

Dmaap finds `package.json`, installs the packages from `package-lock.json`, runs `npm run build` and starts the app with `npm start`. `next start` takes its port from the `PORT` variable that Dmaap sets.

## Next steps

- **A database:** create Postgres with `dmaap db create -p mysite --kind postgres db` (or *New database* in the dashboard), attach it with `dmaap db attach -p mysite db -s web`, and read `DATABASE_URL` in your code. See [Databases](https://app.dmaap.com/docs/databases).
- **Your own domain:** [Custom domains](https://app.dmaap.com/docs/custom-domains).
- **Deploy on every push:** connect your repository, see [Deploy from GitHub](https://app.dmaap.com/docs/deploy-github).
- The full guide: [Deploy a Next.js app on Dmaap](https://dmaap.com/guides/deploy-nextjs/).

## License

MIT. Next.js and React are under their own licenses.
