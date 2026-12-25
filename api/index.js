import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

const items = [
  { id: 1, title: "อ่านบทความประวัติศาสตร์ บทที่ 2" },
  { id: 2, title: "ทำรายงานสังคมศึกษา 2 หน้า" },
  { id: 3, title: "ฝึกเขียนภาษาอังกฤษ 10 ประโยค" }
];

let nextId = items.length + 1;

app.get("/api/items", (req, res) => res.json(items));

app.post("/api/items", (req, res) => {
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (title === "") return res.status(400).json({ error: "title is required" });

  const item = { id: nextId++, title };
  items.push(item);
  res.status(201).json(item);
});

app.put("/api/items/:id", (req, res) => {
  const item = items.find((item) => item.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "not found" });

  if (req.body?.title !== undefined) {
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    if (title === "") return res.status(400).json({ error: "title is required" });
    item.title = title;
  }
  if (req.body?.done !== undefined) item.done = req.body.done;

  res.json(item);
});

app.delete("/api/items/:id", (req, res) => {
  const index = items.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "not found" });

  items.splice(index, 1);
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
