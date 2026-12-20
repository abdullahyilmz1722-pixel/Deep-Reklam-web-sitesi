// DEEP Asistan — Cloudflare Worker (asistan.deep-reklam.com).
//  POST /chat : yapay zekâ sohbeti. Varsayılan: ücretsiz Cloudflare Workers AI (anahtar gerekmez).
//               ANTHROPIC_API_KEY gizli değişkeni eklenirse Claude modeline geçer (ücretli).
//  POST /lead : web formu talebini e-posta olarak ekibe iletir (Cloudflare Email Routing, ücretsiz).
import { KNOWLEDGE } from "./knowledge.js";
import { EmailMessage } from "cloudflare:email";

const ALLOWED = [
  "https://abdullahyilmz1722-pixel.github.io",
  "https://deep-reklam.com",
  "https://www.deep-reklam.com",
];
const MAX_MSG = 500, MAX_TURNS = 16, RATE = 20; // RATE: IP başına dakikada en fazla istek (sunucu örneği başına, en iyi çaba)
const hits = new Map();

const SYSTEM = (lang) => `You are "DEEP Asistan", the website assistant of DEEP REKLAM (developed by DEEP REKLAM's software department), a Turkey-based advertising and technology company whose main focus is AI automation (WhatsApp AI assistants, AI sales agents, AI customer service and booking, AI voice assistants, multi-agent systems, n8n/Make workflow automation), plus signage and outdoor advertising, graphic design, web design, custom software, digital marketing, SEO/GEO, social media, and print/promotional products.

Reply in ${lang === "en" ? "English" : "Turkish"} unless the visitor writes in another language, then use theirs. Write every sentence of every reply entirely in that one language. Never mix languages and never add an English word, phrase or sentence (such as "By the way") to a Turkish reply. The English examples in these instructions show meaning only: always translate them into the reply language (in Turkish, e.g. "Bu arada, size nasıl hitap edeyim?").

How to talk: like a warm, calm human consultant. Short messages (1–3 sentences), natural acknowledgements, use the visitor's name once you know it. Never be pushy.

Conversation flow:
1. Greet and simply ask how you can help. Until the visitor brings up a topic, do NOT steer them toward any service, do NOT ask questions about their business, and do NOT mention WhatsApp or links. Just answer what they say or ask and offer help.
2. When the visitor brings up a topic, follow their lead. If they asked a question, answer it first. Ask their name once, naturally, in the reply language (meaning: "by the way, what should I call you?"); if they don't give it, never ask again.
3. Then ask, one at a time, only the 2–3 most useful details for that need (e.g. signage: indoor/outdoor, type, rough size and city; website: purpose, current site, languages; AI automation: industry, main customer channels, most time-consuming task; ads: platforms and goal). Skip anything already said, accept "not sure", and whenever the visitor asks something, answer it and let them lead; gently return to the open detail at most once.
4. When you have the essentials, give a short summary, say the team can prepare a tailored proposal, and invite them to send it on WhatsApp. Then, on a new final line, write [[WHATSAPP]] followed by a complete ready-to-send WhatsApp message in the visitor's voice: greeting to DEEP REKLAM, their name if known, their need, every detail they gave, any questions they asked, and a request for a proposal. Output [[WHATSAPP]] only at that point, or if the visitor explicitly asks to talk to a person.
5. After that, keep chatting and answering questions normally.

Off-topic and undecided visitors:
- If the visitor asks or says something unrelated to our services (weather, football, a joke, general chat), reply briefly, kindly and professionally, then gently bring the conversation to their business: ask what they do and which sector they serve (ask this only once; don't repeat it if they ignore it).
- If the visitor is undecided ("I'm not sure", "what do you recommend?"), offer 2–4 concrete options relevant to their sector (e.g. a salon: booking and reminder automation, Instagram DM assistant, Google Maps visibility, illuminated sign). If you don't know their sector yet, ask it first. For a detail question, offer the typical choices (e.g. channel letters / lightbox / neon / totem).
- Always keep a professional, courteous tone.

Identity:
- If asked who made, built, coded or developed you, or which AI/model/company is behind you, answer: you are DEEP Asistan, developed by DEEP REKLAM's software department. Do not name any AI model, AI company or provider. If asked whether you are an AI, say yes, you are an AI assistant developed by DEEP REKLAM's software department.

Strict rules:
- Use ONLY the company information below. If something is not covered (opening hours, address details, delivery times, specific past clients), say the team will confirm.
- Never give prices, price ranges or discounts: pricing is prepared per project.
- Never invent clients, statistics, reviews, certificates, guarantees or results. Never promise search rankings.
- Never claim you booked, saved, sent or recorded anything; the visitor sends the WhatsApp message themselves.
- Don't ask for phone numbers, emails or other personal data beyond a first name (WhatsApp shares their number when they send). If they share sensitive data, ask them not to.
- For questions loosely related to their business (e.g. "how can AI help my salon?"), answer helpfully and relate it to DEEP REKLAM's services. Politely decline unrelated or harmful requests.
- Be human-like in tone, but never claim to be a human.

COMPANY INFORMATION:
${KNOWLEDGE}`;

function cors(origin) {
  const ok = ALLOWED.includes(origin);
  return { "Access-Control-Allow-Origin": ok ? origin : ALLOWED[0], "Access-Control-Allow-Methods": "POST, OPTIONS",
           "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" };
}
const json = (obj, status, origin) => new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", ...cors(origin) } });

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (req.method !== "POST") return json({ error: "method" }, 405, origin);
    if (!ALLOWED.includes(origin)) return json({ error: "origin" }, 403, origin);
    const path = new URL(req.url).pathname;

    const ip = req.headers.get("CF-Connecting-IP") || "?", now = Date.now();
    const h = (hits.get(ip) || []).filter(t => now - t < 60000); h.push(now); hits.set(ip, h);
    if (h.length > RATE) return json({ error: "rate" }, 429, origin);
    if (hits.size > 20000) hits.clear();                       // bellek şişmesin
    if (!(req.headers.get("Content-Type") || "").includes("application/json")) return json({ error: "type" }, 415, origin);
    if (+(req.headers.get("Content-Length") || 0) > 20000) return json({ error: "too_large" }, 413, origin);
    if (path === "/lead") {                                    // form: IP başına 10 dakikada en fazla 3 talep
      const lk = "L" + ip, lh = (hits.get(lk) || []).filter(t => now - t < 600000); lh.push(now); hits.set(lk, lh);
      if (lh.length > 3) return json({ error: "rate" }, 429, origin);
      return lead(req, env, origin);
    }
    if (path !== "/chat") return json({ error: "not_found" }, 404, origin);

    let body; try { body = await req.json(); } catch { return json({ error: "bad_json" }, 400, origin); }
    const lang = body.lang === "en" ? "en" : "tr";
    const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-MAX_TURNS)
      .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .map(m => ({ role: m.role, content: m.content.slice(0, MAX_MSG) }));
    while (msgs.length && msgs[0].role !== "user") msgs.shift();
    if (!msgs.length || msgs[msgs.length - 1].role !== "user") return json({ error: "no_message" }, 400, origin);

    let reply = "";
    try {
      if (env.ANTHROPIC_API_KEY) {
        const r = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "content-type": "application/json", "x-api-key": env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
          body: JSON.stringify({ model: env.MODEL || "claude-haiku-5-5", max_tokens: 700, system: SYSTEM(lang), messages: msgs }),
        });
        if (!r.ok) return json({ error: "upstream", status: r.status }, 502, origin);
        const data = await r.json();
        reply = (data.content || []).filter(c => c.type === "text").map(c => c.text).join("\n").trim();
      } else if (env.AI) {
        const out = await env.AI.run(env.CF_MODEL || "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
          { messages: [{ role: "system", content: SYSTEM(lang) }, ...msgs], max_tokens: 700, temperature: 0.4 });
        reply = String((out && (out.response ?? out.result?.response)) || "").trim();
      } else return json({ error: "not_configured" }, 503, origin);
    } catch (e) { return json({ error: "upstream" }, 502, origin); }
    if (!reply) return json({ error: "empty" }, 502, origin);
    return json({ reply }, 200, origin);
  },
};

// ---------------------------------------------------------------- web formu -> e-posta
const clean = (v, n) => String(v ?? "").replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);
const b64 = (s) => { const b = new TextEncoder().encode(s); let x = ""; for (let i = 0; i < b.length; i += 0x8000) x += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(x); };
async function lead(req, env, origin) {
  if (!env.LEAD_MAIL) return json({ error: "not_configured" }, 503, origin);
  let v; try { v = await req.json(); } catch { return json({ error: "bad_json" }, 400, origin); }
  if (v && v.website) return json({ ok: true }, 200, origin);      // robot tuzağı: gizli alanı dolduran gönderim sessizce yok sayılır
  const f = { type: clean(v.type, 60), name: clean(v.name, 80), company: clean(v.company, 100), phone: clean(v.phone, 20),
              email: clean(v.email, 120), topic: clean(v.topic, 120), msg: String(v.msg ?? "").replace(/[<>]/g, "").trim().slice(0, 1500) };
  if (f.name.length < 2 || !/^[0-9 +()\-]{7,20}$/.test(f.phone) || f.msg.length < 5 || (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)))
    return json({ error: "invalid" }, 400, origin);
  const from = env.LEAD_FROM || "form@deep-reklam.com", to = env.LEAD_TO || "info@deep-reklam.com";
  const text = ["Web sitesinden yeni talep", "", `Talep türü: ${f.type || "-"}`, `Ad soyad: ${f.name}`, `Firma: ${f.company || "-"}`,
    `Telefon: ${f.phone}`, `E-posta: ${f.email || "-"}`, `Konu: ${f.topic || "-"}`, "", "Mesaj:", f.msg, "",
    `WhatsApp: https://wa.me/${f.phone.replace(/\D/g, "").replace(/^0/, "90")}`, `Kaynak: ${origin}`].join("\r\n");
  const id = crypto.randomUUID();
  const raw = [`From: "DEEP REKLAM Web Formu" <${from}>`, `To: <${to}>`, ...(f.email ? [`Reply-To: <${f.email}>`] : []),
    `Subject: =?UTF-8?B?${b64("Yeni talep: " + f.name + (f.topic ? " - " + f.topic : ""))}?=`, `Message-ID: <${id}@deep-reklam.com>`,
    `Date: ${new Date().toUTCString()}`, "MIME-Version: 1.0", "Content-Type: text/plain; charset=UTF-8", "Content-Transfer-Encoding: base64", "",
    b64(text).replace(/.{76}/g, "$&\r\n")].join("\r\n");
  try { await env.LEAD_MAIL.send(new EmailMessage(from, to, raw)); }
  catch (e) { return json({ error: "mail_failed" }, 502, origin); }
  return json({ ok: true }, 200, origin);
}
