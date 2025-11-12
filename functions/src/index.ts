import * as functions from "firebase-functions";

import cors from "cors";
import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.post("/send-email", async (req, res) => {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.VITE_RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

export const api = functions.https.onRequest(app);
