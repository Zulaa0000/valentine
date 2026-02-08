# Valentine card — SMS reply example

This small project is an interactive Valentine card. You asked to make the sender receive a reply via SMS. The repo now includes a minimal Node.js server that uses Twilio to send SMS messages.

Quick start

1. Copy `.env.example` to `.env` and set your Twilio credentials and `TWILIO_FROM_NUMBER`.

2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm start
```

4. Open http://localhost:3000 in your browser. Use the "Send a reply (SMS)" button on the final screen to enter the recipient number and message.

Notes
- This example expects E.164 phone numbers (e.g. `+14155552671`).
- Twilio billing may apply when sending real SMS messages.
- If you prefer a serverless / 3rd-party integration instead (Formspree, Twilio Functions), tell me and I can adapt.
# Valentine mini invitation 💖

A single-page Valentine invitation: soft pastel pink, floating hearts, smooth transitions, and a sweet flow from “Hey…” to the mini date details.

## How to use

1. Open **index.html** in your browser (double-click or drag into Chrome/Edge/Firefox).
2. Optional: add a file named **music.mp3** in this folder for soft background music. Use the 🎵 button (top right) to toggle it.
3. Personalize: edit **"from someone who adores you"** in index.html to your name (e.g. "from Anu").

No build step or server required.
