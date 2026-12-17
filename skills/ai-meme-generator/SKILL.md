---
name: ai-meme-generator
description: "Tạo ảnh hài hước, bắt trend lan truyền cho quản trị viên fanpage: chọn format meme Việt Nam (Gen Z, dân văn phòng, trendjacking an toàn), tối ưu nhịp đọc caption trên/dưới, ghép visual gag và kiểm soát an toàn thương hiệu."
metadata:
  code: "AI-41"
  title: "AI Meme Generator"
  group: "Dễ lan truyền"
  priority: null
  target_users: "Quản trị viên fanpage"
  menu_categories: ["Trending", "Marketing", "Writing"]
  version: "1.0.0"
---

# AI Meme Generator - Sáng tạo ảnh hài bắt trend cho Fanpage

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill giúp quản trị viên fanpage (Admin) chuyển hóa chủ đề đang thịnh hành, insight khách hàng hoặc tình huống đời thường thành ảnh meme có tỷ lệ tương tác cao (share/tag bạn bè), vừa đúng nhịp hài hước của cộng đồng Việt Nam vừa đảm bảo **an toàn thương hiệu (brand safety)**.

## Khi nào kích hoạt (When to Use)

Kích hoạt skill này khi người dùng:
- Cần lên ý tưởng và tạo nội dung meme bắt trend cho fanpage Facebook, Threads, Instagram hoặc TikTok (dạng ảnh đơn/carousel).
- Muốn "trendjacking" (lồng ghép sản phẩm/dịch vụ vào chủ đề hot) một cách tự nhiên, duyên dáng, không bị gượng ép quảng cáo.
- Cần thiết kế bố cục chữ trên ảnh meme (Top/Bottom Impact, khung thoại 2-panel, biểu đồ hài) sao cho người dùng lướt 1,5 giây là hiểu ngay punchline.
- Cần kiểm tra ranh giới an toàn nội dung (tránh đụng chạm vùng miền, ngoại hình, tôn giáo, chính trị hoặc bản quyền hình ảnh người thật).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chỉ đưa 1 chủ đề chung chung (VD: "làm meme về deadline cuối tuần"), áp dụng **Smart Defaults**:

| Tham số | Mô tả | Smart Default |
|---|---|---|
| Tệp khán giả (Audience) | Gen Z (học sinh/sinh viên), Dân văn phòng, Mẹ bỉm, hay Cộng đồng ngành cụ thể | **Dân văn phòng & Gen Z đi làm** (20-32 tuổi, hay dùng mạng xã hội) |
| Phong cách hài (Tone) | Châm biếm nhẹ (relatable), tự trào (self-deprecating), hay vô tri (absurd) | **Relatable + Tự trào nhẹ** (ai đọc cũng thấy mình trong đó, dễ tag đồng nghiệp) |
| Định dạng khung (Format) | 1 ảnh Top/Bottom, 2-panel So sánh (Expectation vs Reality), hay 4-panel | **2-Panel So sánh** hoặc **1 ảnh Reaction biểu cảm mạnh** (`1:1` hoặc `4:5`) |
| Mức độ cài cắm Brand | Thuần giải trí (0% bán hàng), cài nhẹ (10-20%), hay CTA trực diện | **Cài nhẹ 15%** (chỉ nhắc tên/nỗi đau liên quan sản phẩm ở góc hoặc caption bài) |
| Ràng buộc an toàn | Không body-shaming, không nhạy cảm, không dùng ảnh nghệ sĩ chưa xin phép | **Bật Brand-Safe Guardrails** (dùng nhân vật minh họa/3D/động vật biểu cảm) |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

Thực hiện 5 bước để tạo ra một chiếc meme "chạm đúng điểm G" của tương tác:

1. **Bắt Insight & Chọn Trend (Trend & Insight Mining):**
   - Xác định "nỗi đau chung" hoặc tình huống ai cũng từng trải (VD: thứ Hai đầu tuần, lương chưa về, sếp nhắn tin lúc 9h tối, đặt đồ online vs nhận hàng).
   - Chọn góc nhìn *relatable* (đồng cảm) thay vì công kích cá nhân để khuyến khích hành vi **tag bạn bè / share về tường**.
   - Với trendjacking thương hiệu: chỉ bắt trend còn đang nóng (trong vòng 48-72 giờ) và có điểm nối tự nhiên với công dụng sản phẩm.
2. **Chọn Format & Visual Gag (Format & Visual Pairing):**
   - Ghép nội dung với cấu trúc meme phù hợp:
     - *Reaction Image:* 1 nhân vật/thú cưng biểu cảm cực đoan + 1 câu setup ngắn.
     - *Expectation vs. Reality (2-panel):* Trên là kỳ vọng lung linh, dưới là thực tế phũ phàng.
     - *Upgrade / Brain Expansion (3-4 tầng):* Độ "lầy" tăng dần theo từng bậc.
     - *Fake UI / Biểu đồ hài:* Ảnh chụp tin nhắn giả lập, biểu đồ hình tròn (Pie chart) chia phần vô lý một cách hài hước.
   - Ưu tiên hình ảnh tạo bằng AI (mèo/chó biểu cảm, nhân vật 3D clay, tranh minh họa retro) thay vì cắt ghép mặt người thật dễ dính bản quyền hoặc nhạy cảm.
3. **Viết Caption & Căn nhịp Punchline (Pacing & Copywriting):**
   - Áp dụng quy tắc **3-second read**: Tổng chữ trên ảnh không quá **15-22 từ**.
   - **Top text (Setup):** Dẫn tình huống ngắn gọn (1 dòng).
   - **Bottom text (Punchline):** Cú chốt bất ngờ hoặc từ lóng Gen Z đúng ngữ cảnh (VD: *“hết cứu”, “xịt keo cứng ngắc”, “flex nhẹ”, “tới công chuyện”*) - tránh nhồi nhét quá 2 từ slang trong một ảnh để không bị "cố tỏ ra trẻ".
   - Gợi ý thêm **Post Caption** (dòng trạng thái đăng kèm trên Facebook/Threads) dạng câu hỏi mở hoặc bình chọn A/B để kéo bình luận.
4. **Thiết kế Typography & Bố cục (Visual & Typography Specs):**
   - Font chữ dày, dễ đọc trên màn hình điện thoại nhỏ: **Impact, Montserrat ExtraBold, hoặc Anton** (chữ trắng viền đen `stroke 3-4px`, hoặc chữ đen trên thanh nền trắng phía trên ảnh).
   - Chừa vùng an toàn lề `8%` xung quanh để không bị giao diện Facebook/TikTok che mất chữ.
   - Kích thước chuẩn: `1080 × 1080 px` (1:1) cho Facebook/Instagram hoặc `1080 × 1350 px` (4:5) để chiếm diện tích hiển thị lớn hơn trên News Feed điện thoại.
5. **Kiểm duyệt An toàn Thương hiệu (Brand Safety & Anti-Offense Gate):**
   - Rà soát 4 vùng cấm: *Kỳ thị/Body-shaming*, *Nhạy cảm chính trị/tôn giáo/vùng miền*, *Tin giả/Y tế sai lệch*, và *Bản quyền hình ảnh người nổi tiếng*.
   - Nếu meme có cài cắm sản phẩm, đảm bảo không hạ thấp đối thủ trực tiếp hoặc gây phản cảm cho tệp khách hàng chính.

### Bảng chọn Format Meme theo mục tiêu tương tác Fanpage

| Mục tiêu bài đăng | Format khuyên dùng | Cấu trúc nội dung | Tỷ lệ khung chuẩn |
|---|---|---|---|
| Tăng lượt Tag bạn bè | Reaction Image (1 ảnh biểu cảm mạnh) | Setup tình huống quen thuộc + Punchline gọi tên "đứa bạn" | `1:1` (`1080 × 1080 px`) |
| Tăng lượt Share về tường | 2-Panel So sánh (Kỳ vọng vs Thực tế) | Trên lung linh / Dưới phũ phàng nhưng đúng sự thật 100% | `4:5` (`1080 × 1350 px`) |
| Tăng lượt Comment tranh luận | Biểu đồ hài / Chọn phe (Team A vs Team B) | Hai lựa chọn vô lý ngang nhau để người xem vào cãi vui | `1:1` (`1080 × 1080 px`) |
| Trendjacking bán hàng nhẹ | Meme 3-4 tầng hoặc Fake Chat | Nỗi đau ở các khung đầu, sản phẩm xuất hiện như "cứu tinh" ở cuối | `4:5` (`1080 × 1350 px`) |

### Nguyên tắc không làm (Guardrails)

- Không lấy ngoại hình, khuyết tật, giọng nói vùng miền hoặc hoàn cảnh cá nhân làm chất liệu gây cười.
- Không ghép mặt nghệ sĩ, KOL hoặc người bình thường từ video viral khi chưa có bản quyền sử dụng thương mại cho fanpage doanh nghiệp.
- Không nhồi nhét slogan bán hàng, số điện thoại hotline hay giá khuyến mãi to đùng vào ảnh meme - hãy để phần bán hàng nhẹ nhàng ở comment ghim hoặc dòng cuối caption.
- Không bắt trend đã nguội quá 5-7 ngày trừ khi biến tấu thành format kinh điển vượt thời gian.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi đề xuất meme gửi cho Admin fanpage phải có đủ 4 phần:
1. **3 Phương án Meme (Concept Matrix):** Tên format, góc hài (hook), chữ trên ảnh (Top/Bottom hoặc Panel 1/2), và lý do dễ viral.
2. **Visual Prompt tạo ảnh nền (AI Image Prompt):** Prompt tiếng Anh chi tiết mô tả biểu cảm nhân vật, ánh sáng, bố cục chừa khoảng trống (negative space) để đặt chữ - **không để AI tự viết chữ tiếng Việt lên ảnh** (tránh lỗi chính tả/dấu).
3. **Bộ Text Overlay & Post Caption:** Chữ đặt trên ảnh (tối ưu font, màu, vị trí) + 2 lựa chọn caption đăng bài kèm hashtag/CTA kéo comment.
4. **Đánh giá Brand Safety:** Xác nhận mức độ an toàn và lưu ý chỉnh sửa nếu cần chạy quảng cáo (Ads).
5. **Gợi ý khung giờ & A/B Test:** Đề xuất khung giờ đăng phù hợp tệp khán giả và cách thử nghiệm 2 phương án caption.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Kiểm tra các tiêu chí sau trước khi lên lịch đăng bài và xem mẫu chi tiết tại [references/templates.md](./references/templates.md):

- [ ] **Đọc hiểu trong 1,5 giây:** Chữ trên ảnh ngắn gọn (≤ 22 từ), tương phản cao, đọc rõ ngay cả khi xem thumbnail trên điện thoại.
- [ ] **Không lỗi dấu tiếng Việt:** Toàn bộ text tiếng Việt được chèn bằng công cụ thiết kế (Canva/Photoshop/Figma) vào vùng trống đã chừa sẵn, không để AI render chữ trực tiếp.
- [ ] **Đúng nhịp hài tự nhiên:** Punchline nằm ở cuối (Bottom/Panel cuối), không bị giải thích dài dòng làm "tụt mood".
- [ ] **An toàn thương hiệu 100%:** Không công kích cá nhân, không phân biệt vùng miền/ngoại hình, không dùng ảnh người thật chưa có quyền sử dụng.
- [ ] **Có cơ chế kéo tương tác:** Caption bài đăng đi kèm có lời kêu gọi tự nhiên (tag bạn thân, chọn phe A/B, thả cảm xúc).
- [ ] **Vùng an toàn hiển thị:** Chữ và biểu cảm chính không nằm sát mép ngoài `8%` để tránh bị giao diện Facebook/TikTok che khuất.
- [ ] **Phù hợp chạy quảng cáo (nếu cần):** Nếu dùng để boost post, tỷ lệ chữ trên ảnh giữ ở mức gọn gàng, không chứa từ ngữ vi phạm chính sách nền tảng.
