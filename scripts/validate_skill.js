#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-meme-generator",
  "title": "AI Meme Generator - Create trending brand-safe memes and captions | Tạo ảnh hài theo chủ đề đang thịnh hành",
  "description": "Create trending brand-safe memes and captions. Tạo ảnh hài theo chủ đề đang thịnh hành. Target: Fanpage Admins / Quản trị viên fanpage.",
  "prompts": [
    "Cần lên ý tưởng và tạo nội dung meme bắt trend cho fanpage Facebook, Threads, Instagram hoặc TikTok (dạng ảnh đơn/carousel)",
    "Muốn \"trendjacking\" (lồng ghép sản phẩm/dịch vụ vào chủ đề hot) một cách tự nhiên, duyên dáng, không bị gượng ép quảng cáo",
    "Cần thiết kế bố cục chữ trên ảnh meme (Top/Bottom Impact, khung thoại 2-panel, biểu đồ hài) sao cho người dùng lướt 1,5 giây là hiểu ngay punchline"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
