# On Next Interio Cost Calculator

Open `index.html` directly or run a local server from this folder.

```sh
python3 -m http.server 5173
```

Then visit `http://localhost:5173`.

## GHL webhook

Add the GoHighLevel webhook URL in `config.js`:

```js
window.ONNEXT_GHL_WEBHOOK_URL = "https://your-ghl-webhook-url";
```

The app stores calculator choices in `sessionStorage`, saves submitted leads and PDF blobs in IndexedDB, and posts the full contact, selections and estimate payload to the configured webhook.
