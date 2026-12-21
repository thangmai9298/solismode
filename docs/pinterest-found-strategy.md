# SolisMode Pinterest FOUND SEO Strategy

Áp dụng đúng framework **FOUND** (tối ưu tìm kiếm hình ảnh tự nhiên trên Pinterest — nơi ~97% truy vấn là không thương hiệu và pin sống ghép ~4+ tháng):

1. **F — Find real queries:** Nghiên cứu bằng **Pinterest Autocomplete + Guided Search bubbles + Pinterest Trends** (từ khóa đuôi dài ≥ 3 từ). *Tuyệt đối không bịa search volume.*
2. **O — Optimize pin words:**
   - **Title (≤ 100 ký tự):** `[Primary Keyword] | [Benefit] | [Context]`
   - **Description (100–200 ký tự):** Tự nhiên, giàu ngữ cảnh, **không `#hashtag`**, không nhồi từ khóa.
   - **On-pin overlay:** Khớp trực tiếp với title trên ảnh PNG **1000×1500 (`2:3`)**.
3. **U — Unify Pin → Board → Page:** Cả 3 lớp đều nhấn mạnh cùng 1 cụm từ khóa; bật **Rich Pins** (`pinterest-rich-pin="true"`) và xác minh tên miền bằng `NEXT_PUBLIC_PINTEREST_DOMAIN_VERIFY`.
4. **N — Nest keywords:** Profile (rộng) → **8 Boards** chuẩn chủ đề (2 board/silo) → **24 Fresh Pins** (`filename`, `altText`, `title`, `description`).
5. **D — Deploy fresh, seasonal 45–90 days ahead:**
   - **Tháng 2–5:** Linen capsule, wide-leg proportions, Belgian flax vs hemp GSM.
   - **Tháng 7–10:** Quiet luxury winter workwear, Sézane/Everlane/Quince knitwear sizing, cashmere vs merino.

## Lệnh vận hành pipeline

```bash
npm run pins:build        # Render 24 ảnh PNG raster 1000x1500 chuẩn 2:3 vào public/pins/
npm run audit:pinterest   # Kiểm tra FOUND rules (title <=100, desc 100-200, 0 hashtag, PNG 1000x1500)
npm run media:editorial   # Xác thực sổ cái media-provenance.json (Unsplash/Pexels)
```

## Phân tách công việc đăng bài (WoopSocial vs Native)
- **Tự động hóa được:** Title, Description, Target Board, Link đích, ảnh `1000×1500` PNG.
- **Native / thủ công trên Pinterest Business:** Xác minh domain (`p:domain_verify`), bật Rich Pins, tạo/mô tả 8 Boards, theo dõi Analytics (Saves & Long Clicks).
