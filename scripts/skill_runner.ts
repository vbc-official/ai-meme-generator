import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
