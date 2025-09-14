import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import eventAnalytics from "./event-analytics.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Mount event analytics routes
app.route('/', eventAnalytics);

// Health check endpoint
app.get("/make-server-74900d2e/health", (c) => {
  return c.json({ status: "ok" });
});

// Basic API endpoint
app.get("/make-server-74900d2e/", (c) => {
  return c.json({ message: "Event Management Server API" });
});

// Sample data endpoints for demo
app.get("/make-server-74900d2e/sample-events", (c) => {
  return c.json({
    events: [
      {
        id: 1,
        title: "AI Innovation Hackathon 2025",
        registrations: 1240,
        capacity: 2000,
        carbonFootprint: 450,
        sponsorROI: 340
      },
      {
        id: 2,
        title: "Global Tech Conference 2025",
        registrations: 3500,
        capacity: 5000,
        carbonFootprint: 1200,
        sponsorROI: 285
      }
    ]
  });
});

app.get("/make-server-74900d2e/ai-insights", (c) => {
  return c.json({
    insights: [
      {
        type: "attendance",
        message: "Peak registration time detected: Tuesday afternoons show 67% higher conversion",
        confidence: 89,
        actionable: true
      },
      {
        type: "engagement", 
        message: "Technical workshops have 40% higher satisfaction rates than lectures",
        confidence: 94,
        actionable: true
      },
      {
        type: "sustainability",
        message: "Virtual hybrid events reduce carbon footprint by 58% on average",
        confidence: 92,
        actionable: true
      }
    ]
  });
});

Deno.serve(app.fetch);