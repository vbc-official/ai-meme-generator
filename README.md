# AI Meme Generator

> **EN:** Create trending brand-safe memes and captions | **VI:** Tạo ảnh hài theo chủ đề đang thịnh hành
> **Target Users / Đối tượng:** Fanpage Admins / Quản trị viên fanpage | **Group:** Dễ lan truyền | **Categories:** `Trending, Marketing, Writing`

Create trending brand-safe memes and captions. Tạo ảnh hài theo chủ đề đang thịnh hành.

---

## When to Use / Khi nào sử dụng

- Cần lên ý tưởng và tạo nội dung meme bắt trend cho fanpage Facebook, Threads, Instagram hoặc TikTok (dạng ảnh đơn/carousel).
- Muốn "trendjacking" (lồng ghép sản phẩm/dịch vụ vào chủ đề hot) một cách tự nhiên, duyên dáng, không bị gượng ép quảng cáo.
- Cần thiết kế bố cục chữ trên ảnh meme (Top/Bottom Impact, khung thoại 2-panel, biểu đồ hài) sao cho người dùng lướt 1,5 giây là hiểu ngay punchline.
- Cần kiểm tra ranh giới an toàn nội dung (tránh đụng chạm vùng miền, ngoại hình, tôn giáo, chính trị hoặc bản quyền hình ảnh người thật).

## Workflow / Quy trình thực hiện

1. Bảng chọn Format Meme theo mục tiêu tương tác Fanpage
2. Nguyên tắc không làm (Guardrails)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-meme-generator/SKILL.md](./skills/ai-meme-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-meme-generator/references/templates.md](./skills/ai-meme-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-meme-generator.git
```

### Antigravity (Plugin)
Copy `ai-meme-generator/` into your plugins directory / Chép thư mục `ai-meme-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-meme-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-meme-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-meme-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-meme-generator/SKILL.md` and bilingual templates in `skills/ai-meme-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Cần lên ý tưởng và tạo nội dung meme bắt trend cho fanpage Facebook, Threads, Instagram hoặc TikTok (dạng ảnh đơn/carousel)"*
- *"Muốn "trendjacking" (lồng ghép sản phẩm/dịch vụ vào chủ đề hot) một cách tự nhiên, duyên dáng, không bị gượng ép quảng cáo"*
- *"Cần thiết kế bố cục chữ trên ảnh meme (Top/Bottom Impact, khung thoại 2-panel, biểu đồ hài) sao cho người dùng lướt 1,5 giây là hiểu ngay punchline"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
