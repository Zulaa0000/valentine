const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Serve static site from current folder (assumes index.html in same dir)
app.use(express.static(path.join(__dirname)));

const port = process.env.PORT || 3000;

const TWILIO_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_FROM = process.env.TWILIO_FROM_NUMBER;

let twilioClient = null;
if (TWILIO_SID && TWILIO_TOKEN) {
  const twilio = require('twilio');
  twilioClient = twilio(TWILIO_SID, TWILIO_TOKEN);
}

app.post('/api/send-sms', async (req, res) => {
  try {
    const { to, message } = req.body;
    if (!to || !message) return res.status(400).json({ error: 'Missing "to" or "message"' });
    if (!twilioClient) return res.status(500).json({ error: 'Twilio not configured. Set env vars.' });

    const msg = await twilioClient.messages.create({
      body: message,
      from: TWILIO_FROM,
      to
    });

    res.json({ success: true, sid: msg.sid });
  } catch (err) {
    console.error('SMS error:', err?.message || err);
    res.status(500).json({ error: err?.message || 'Failed to send SMS' });
  }
});

app.listen(port, () => console.log(`Server running: http://localhost:${port}`));
