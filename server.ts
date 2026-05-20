import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser
  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Nhà Việt Xanh API is running" });
  });

  // API route for lead form submission
  app.post("/api/leads", async (req, res) => {
    const { name, phone, area, service } = req.body;
    const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbwwMQRjm1lCqK8DfcaA4qcZWGn5nmYGgimWWq5D3bB35Xg_4PpyZ-XwC_oAZbhevjI/exec';
    
    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, area, service }),
        redirect: 'follow'
      });
      res.json({ success: true });
    } catch (e) {
      console.error("Google Sheet Sync Error:", e);
      res.status(500).json({ success: false });
    }
  });

  // API route for checking payment status (Polling)
  app.get("/api/check-payment-status", async (req, res) => {
    const { phone } = req.query;
    const GOOGLE_SHEET_URL = `https://script.google.com/macros/s/AKfycbwwMQRjm1lCqK8DfcaA4qcZWGn5nmYGgimWWq5D3bB35Xg_4PpyZ-XwC_oAZbhevjI/exec?phone=${phone}`;
    
    try {
      const response = await fetch(GOOGLE_SHEET_URL, { redirect: 'follow' });
      const data = await response.json();
      res.json(data); // Returns { status: "Đợi đặt cọc" } or { status: "Đã cọc thiết kế" }
    } catch (e) {
      res.status(500).json({ status: "error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
