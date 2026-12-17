# Templates & Worked Example - AI Meme Generator

Tài liệu gồm 2 mẫu chuẩn (copy-ready) cho quản trị viên fanpage và 1 ví dụ thực tế tiếng Việt.

---

## Template 1: Bảng Lên Ý Tưởng 3 Concept Meme (Fanpage Meme Brief)

```markdown
### MEME BRIEF CHO FANPAGE
- **Chủ đề / Trend:** [VD: Lương về đầu tháng vs cuối tháng]
- **Tệp người xem:** [VD: Dân văn phòng 22-32 tuổi]
- **Mức độ gắn thương hiệu:** [0% thuần giải trí / 15% cài nhẹ]

| Concept | Format | Top Text / Panel 1 | Bottom Text / Panel 2 | Mục tiêu tương tác |
|---|---|---|---|---|
| #1 | Reaction đơn | [Setup ngắn gọn] | [Punchline bất ngờ] | Tag đồng nghiệp |
| #2 | 2-Panel So sánh | [Kỳ vọng] | [Thực tế phũ phàng] | Share về tường |
| #3 | Tình huống tự trào | [Câu nói quen thuộc] | [Biểu cảm "xịt keo"] | Comment đồng cảm |

- **Post Caption gợi ý:** "[Câu hỏi mở 1-2 dòng] 👇 Tag ngay đứa bạn thân vào đây!"
```

---

## Template 2: Prompt Tạo Ảnh Nền Meme Sạch (Chừa Vùng Đặt Chữ)

```text
[MEME BASE IMAGE PROMPT]
A humorous expressive [subject: e.g., chubby tabby cat wearing a tiny office necktie / tired 3D clay-style office worker] sitting in front of a glowing laptop late at night, [expression: wide-eyed shocked stare, holding an iced milk coffee cup].
Composition: Medium close-up shot with generous clean negative space at the top and bottom 20% of the frame for meme text overlay.
Style: Crisp high-contrast photography / vibrant Pixar-like 3D render, natural dramatic lighting on the face, clean uncluttered background.
Aspect Ratio: 1:1 square (or 4:5 vertical). No text, no watermarks, no captions inside the image.

[NEGATIVE PROMPT]
text, letters, watermark, logo, blurry, distorted face, extra fingers, cluttered background, offensive gesture, realistic celebrity face.
```

---

## Ví Dụ Thực Tế (Worked Vietnamese Example)

**Tình huống:** Admin fanpage của một **thương hiệu cà phê sữa đóng chai** muốn làm meme bắt trend ngày thứ Hai đầu tuần cho tệp **dân văn phòng (22-30 tuổi)**, yêu cầu hài hước tự nhiên, không sặc mùi quảng cáo, đảm bảo an toàn thương hiệu.

### 1. Lựa chọn Concept & Text Overlay
- **Format:** 2-Panel Dọc (`4:5`, `1080 × 1350 px`) - *“Tâm trạng trước và sau ngụm cà phê sáng thứ Hai”*.
- **Panel Trên (Trạng thái "Sập nguồn"):**
  - *Hình ảnh:* Chú mèo mướp mặc áo sơ mi trắng, thắt cà vạt lệch, mắt thâm quầng nhìn trân trối vào màn hình máy tính, đầu gục xuống bàn.
  - *Text (Montserrat ExtraBold, trắng viền đen):* `"8:00 sáng thứ Hai khi chưa nạp caffein"`
- **Panel Dưới (Trạng thái "Bật chế độ chiến"):**
  - *Hình ảnh:* Vẫn chú mèo đó nhưng mắt sáng rực, ngồi thẳng lưng gõ phím thoăn thoắt, bên cạnh đặt một chai cà phê sữa mát lạnh (không cần lộ rõ logo quá lộ liễu).
  - *Text:* `"8:05 sau khi làm một ngụm cà phê sữa"`

### 2. AI Visual Prompt (Tạo ảnh sạch để ghép chữ trên Canva)
- **Panel 1:** `Funny chubby tabby cat wearing a crooked white shirt and office tie, dark circles under eyes, staring blankly like a zombie at a laptop in a bright office, clean top space for text, realistic comedy photo, no text.`
- **Panel 2:** `Same chubby tabby cat wearing white shirt and tie, eyes wide open full of energy, typing fast on laptop with an iced milk coffee bottle beside the keyboard, dramatic heroic morning sunlight, clean bottom space for text, no text.`

### 3. Post Caption & Kiểm duyệt Brand Safety
- **Post Caption:** `"Sáng thứ Hai của bạn đang ở ảnh trên hay ảnh dưới? 😵‍💫☕ Tag ngay đồng nghiệp hay ngáp vặt buổi sáng vào kiểm tra quân số!"`
- **Brand Safety Check:** Dùng nhân vật mèo văn phòng đáng yêu, không chê bai sếp hay công ty cụ thể, không dùng từ ngữ phản cảm, an toàn tuyệt đối để chạy boost post nếu cần.
