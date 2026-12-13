# Mẫu trang — Bộ file tĩnh Quản lý chất thải rắn sinh hoạt (lll.vn)

Mọi trang trong `site/` dùng chung khung này. **Mỗi trang con là một thư
mục thật chứa `index.html`** — địa chỉ sạch dạng `/quanly/`,
`/donvithugom/`, không đuôi `.html`. Link nội bộ **chỉ dùng đường dẫn
tương đối** (`quanly/`, `../nguoidan/`, `../` về trang chủ), không dùng link
tuyệt đối `https://lll.vn/...` hay `https://muse.ai/...` trong
menu/breadcrumb/nội dung (trừ khi là liên kết ra ngoài thật sự). Dữ liệu là
**dữ liệu mẫu theo phiên**, ghi rõ ở chân trang.

## Hệ hình ảnh (theo Lead-Free Generation — áp dụng 11/12/2026)

- Màu: nền trắng `#ffffff`, xanh nhạt `#f2f6f1`, chữ `#14231c`, xanh lá
  `#0b4634`, xanh đậm `#073325`, xanh lá 2 `#146c50`, hổ phách `#b25e00`,
  nền hổ phách `#fdf2df`, vàng nhạt `#f3c98a`; theme-color `#14532d`.
- Chữ: Fraunces (serif, tiêu đề) + Public Sans (thân bài), cả hai đều có
  subset tiếng Việt, tải qua Google Fonts CDN kèm fallback hệ thống.
- Lead-Free thực chất là **MỘT trang dài duy nhất** (chỉ index.html, điều
  hướng bằng neo nội bộ) — ở đây chỉ mượn hệ hình ảnh, KHÔNG gộp 12 trang
  thành một trang. Kiến trúc 12 trang tách biệt thật giữ nguyên.
- Thành phần: thanh tiện ích xanh đậm; header trắng **dính** (logo tròn +
  tên hệ thống + menu nhóm 5 mục cha có submenu + nút cam dạng viên thuốc); hero toàn
  chiều rộng (ảnh tranh màu nước + phủ gradient xanh đậm, eyebrow chữ hoa,
  H1 với 1 cụm nhấn vàng nghiêng, 2 nút cam đặc + viền trắng); trang chủ có
  thêm dải 4 số liệu chồng lên hero; mục xen kẽ nền trắng / xanh nhạt
  (`.card.alt`) + dải xanh đậm (`.band-dark`); footer xanh đậm 4 cột + danh
  sách nguồn.
- Ảnh hero trong `assets/`: `hero-home.webp` (trang chủ, đăng ký, khiếu nại,
  quản trị, báo cáo, giải pháp), `hero-community.webp` (người dân, phí-lịch,
  nguy hại), `hero-rural.webp` (nông thôn), `hero-business.webp` (doanh
  nghiệp, đơn vị thu gom) — mỗi file < 300 KB. Ảnh hero là thẻ
  `<img class="hero-img">` thật ngay đầu `<section class="hero ...">`
  (xem quy tắc 26), KHÔNG dùng background-image.

## Khung HTML mỗi trang

```html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#14532d">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,600;1,9..144,700&family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<title>[Tên trang] | Quản lý chất thải rắn sinh hoạt</title>
<link rel="stylesheet" href="../assets/style.css?v=20261212a">
</head>
<body>
<div class="utilbar"><div class="wrap">
  <span>Hệ thống trình diễn<span class="util-long"> · Quản lý chất thải rắn sinh hoạt Việt Nam</span></span>
  <span>Đường dây hỗ trợ (mẫu): 1900&nbsp;0000 &nbsp; <span class="badge-demo">BẢN DEMO — DỮ LIỆU MẪU</span></span>
</div></div>
<header class="site-header"><div class="wrap">
  <div class="brand">
    <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#0b4634"/><path d="M22 10c-5 6-9 9-9 14a9 9 0 0 0 18 0c0-5-4-8-9-14z" fill="#fff"/></svg>
    <div><p class="brand-title">Quản lý chất thải rắn sinh hoạt</p>
    <p class="brand-sub">Mô hình hệ thống thông tin về thu gom, vận chuyển và xử lý rác sinh hoạt (bản trình diễn)</p></div>
  </div>
  <div class="header-actions">
    <button class="menu-toggle btn btn-ghost btn-sm" type="button">☰ Menu</button>
    <a class="btn btn-ghost" href="../nguoidan/#lich-thu-gom">Tra cứu theo địa chỉ</a>
    <a class="btn btn-primary" href="../dangky/"><span class="cta-full">Đăng ký dịch vụ</span><span class="cta-short">Đăng ký</span></a>
  </div>
</div>
<nav class="mainnav"><div class="wrap"><ul>
  <li><a href="../">Trang chủ</a></li>
  <li class="has-sub"><a href="../nguoidan/" aria-haspopup="true" aria-expanded="false">Người dân <span class="chev" aria-hidden="true">▾</span></a>
    <ul class="submenu">
      <li><a href="../nguoidan/">Người dân</a></li>
      <li><a href="../dangky/">Đăng ký một cửa</a></li>
      <li><a href="../phi-lich/">Phí &amp; lịch thu gom</a></li>
      <li><a href="../khieunai/">Khiếu nại &amp; phản ánh</a></li>
    </ul></li>
  <li class="has-sub"><a href="#" aria-haspopup="true" aria-expanded="false">Dịch vụ <span class="chev" aria-hidden="true">▾</span></a>
    <ul class="submenu">
      <li><a href="../nguyhai/">Chất thải nguy hại &amp; rác cồng kềnh</a></li>
      <li><a href="../nongthon/">Nông thôn</a></li>
      <li><a href="../doanhnghiep/">Doanh nghiệp</a></li>
    </ul></li>
  <li class="has-sub"><a href="../quanly/" aria-haspopup="true" aria-expanded="false">Quản trị <span class="chev" aria-hidden="true">▾</span></a>
    <ul class="submenu">
      <li><a href="../quanly/">Quản trị tỉnh/xã</a></li>
      <li><a href="../donvithugom/">Đơn vị thu gom</a></li>
      <li><a href="../baocao/">Trung tâm báo cáo</a></li>
    </ul></li>
  <li><a href="../giaiphap/">Giải pháp tổng thể</a></li>
</ul></div></nav></header>
<main>
  <section class="hero hero-sub hero-home">
    <img class="hero-img" src="../assets/hero-home.webp" alt="Đường phố buổi sáng với công nhân thu gom rác đội nón lá đẩy xe rác">
    <div class="wrap">
      <p class="hero-eyebrow">[Nhãn trang]</p>
      <h1 class="hero-title">[Tiêu đề trang với <em>cụm nhấn</em>]</h1>
      <p class="hero-lede">[1–2 câu mở đầu]</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="[CTA1]">[CTA1]</a>
        <a class="btn btn-outline" href="[CTA2]">[CTA2]</a>
      </div>
    </div>
  </section>
  <div class="wrap">
    <div class="crumb"><span><a href="../">Trang chủ</a> › [Tên trang]</span></div>
    <!-- NỘI DUNG TRANG (section .card xen kẽ .card.alt) -->
    <section class="band-dark">
      <p class="hero-eyebrow">Hỗ trợ người dân &amp; doanh nghiệp</p>
      <h2>Cần hỗ trợ về thu gom, phí hay đăng ký?</h2>
      <p>Gọi đường dây hỗ trợ (mẫu) 1900 0000 (07:30–17:00, thứ 2–thứ 6) hoặc gửi khiếu nại trực tuyến — phản ánh gửi qua hệ thống được cấp mã theo dõi và thời hạn xử lý công khai theo mô hình đề xuất.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="../dangky/">Đăng ký dịch vụ</a>
        <a class="btn btn-outline" href="../khieunai/">Gửi khiếu nại</a>
      </div>
    </section>
  </div>
</main>
<footer class="site-footer"><div class="wrap">
  <div class="cols">
    <div><h3>Quản lý chất thải rắn sinh hoạt</h3>
      <p>Mô hình hệ thống thông tin về thu gom, vận chuyển và xử lý rác sinh hoạt (bản trình diễn).</p>
      <p class="small">Số liệu 2025: Cục Môi trường — Bộ Nông nghiệp và Môi trường.</p></div>
    <div><h3>Đơn vị quản lý hệ thống</h3>
      <p>Cục Môi trường, Bộ Nông nghiệp và Môi trường (thông tin minh họa cho bản demo).<br>
      Địa chỉ (mẫu): Số 10 Tôn Thất Thuyết, Nam Từ Liêm, Hà Nội.</p></div>
    <div><h3>Liên hệ</h3>
      <p>Đường dây (mẫu): 1900 0000<br>Email: hotro@ctrsinhhoat.vn<br>07:30–17:00, thứ 2–thứ 6<br><a href="../khieunai/">Gửi khiếu nại trực tuyến →</a></p></div>
    <div><h3>Các trang con</h3>
      <p><a href="../nguoidan/">Người dân</a> · <a href="../dangky/">Đăng ký</a> · <a href="../phi-lich/">Phí &amp; lịch</a><br>
      <a href="../khieunai/">Khiếu nại</a> · <a href="../nguyhai/">Nguy hại</a> · <a href="../nongthon/">Nông thôn</a><br>
      <a href="../doanhnghiep/">Doanh nghiệp</a> · <a href="../quanly/">Quản lý</a> · <a href="../donvithugom/">Đơn vị thu gom</a><br>
      <a href="../baocao/">Báo cáo</a> · <a href="../giaiphap/">Giải pháp</a></p></div>
  </div>
  <p class="footer-sources">Nguồn số liệu: Cục Môi trường — Bộ Nông nghiệp và Môi trường (2025); Báo cáo giám sát của Quốc hội (2025); TGM Research (2025). Số liệu vận hành trong bản demo là dữ liệu mẫu.</p>
  <div class="bottom">
    © 2026 Hệ thống Quản lý chất thải rắn sinh hoạt — Bản demo giới thiệu cho khách hàng.
    Dữ liệu trên trang là dữ liệu mẫu, không nối API thật, không dùng cho quyết định hành chính.
    Sơ đồ đường dẫn đẹp lll.vn/... là đích khi đưa lên tên miền riêng.
  </div>
</div></footer>
<script src="../assets/app.js?v=20261212a"></script>
<!-- script riêng của trang (nếu có) đặt sau app.js; thư viện QR: -->
<!-- <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script> -->
</body>
</html>
```

Khung trên là cho **trang con** (`<slug>/index.html`, link tài nguyên
`../assets/...?v=...`, link trang `../<slug>/`, về trang chủ `../`). **Trang chủ**
(`index.html` ở gốc) dùng cùng khung nhưng link không có `../` (tài nguyên
`assets/...?v=...`, trang con `<slug>/`, về trang chủ `./`), hero lớn
(`class="hero hero-home"`, không `hero-sub`) + dải 4 số liệu `.stats-strip`
chồng lên hero ngay sau `</section>` hero. Link tự trỏ tới chính trang
đang xem dùng `./` (trang con) hoặc `./` (trang chủ); neo trong trang dùng
`./#id`. Chuỗi `?v=...` là phiên bản cache-bust (quy tắc 20) — đổi số này
mỗi lần sửa CSS/JS, đồng bộ cả 12 trang.

## Quy tắc bắt buộc khi viết trang

1. **Giữ nguyên toàn bộ tính năng + dữ liệu mẫu** của artifact gốc (lấy qua
   `artifact.inspect`): không mất tính năng nào, không bịa số mới, số mâu
   thuẫn/chưa kiểm chứng ghi rõ là dữ liệu mẫu như bản gốc.
2. **JS nội tuyến của trang** đặt trong `<script>` cuối body, sau `app.js`;
   dùng helper chung: `downloadCSV()`, `downloadJSON()`, `showToast()`,
   `fmtVND()`, `normVN()`, `renderQR()`. Không dùng `localStorage` để lưu
   trạng thái lâu dài — dữ liệu theo phiên (biến JS trong trang).
3. **Bảng trên mobile:** bảng nào có nút bấm trong hàng thì render thêm dạng
   thẻ `.mobile-cards` (xem `style.css`) để nút bấm thấy được mà không cần
   cuộn ngang ở ≤760px; bảng chỉ để xem thì bọc `.table-wrap` cho cuộn ngang.
4. **Mã nối tiếp:** mã mới = số lớn nhất hiện có + 1 (DK-1013, BR-210,
   CTNH-HGD-105, CK-211, DTT-111, YC-205, ĐKCN-308, PA-1043, MC-304...).
5. **Form bắt buộc họ tên + SĐT** ở cổng một cửa: thiếu thì hiện hộp lỗi đỏ,
   focus ô thiếu, không tạo bản ghi.
6. **Số liệu quốc gia** (trang chủ + giaiphap): 72.341 tấn/ngày (2025),
   97,58% thu gom đô thị, ~15% hộ phân loại — kèm nguồn Cục Môi trường/Bộ
   NN&MT; số mâu thuẫn (tỷ lệ chôn lấp 48,89% / ~60% / 59,32% / ~71%; rác
   nhựa 1,8 / 3,9 / 5,64 triệu tấn) ghi riêng từng nguồn, không gộp.
7. **Đà Nẵng + Cần Thơ ở /phi-lich:** chưa có mức giá và số QĐ giá — ghi rõ
   "Chưa có trong dữ liệu mẫu", không bịa số.
8. **/quanly (PHÁT HIỆN MỚI 10/12/2026, bấm thử live):** bộ lọc địa phương
   phải lọc CẢ "Bảng chỉ tiêu theo địa phương" (chỉ còn địa phương đã chọn;
   chọn tất cả thì đủ 5) VÀ bảng "Quản lý nghiệp vụ" (chỉ còn dòng của địa
   phương đó); nút "Xuất CSV tổng quan" xuất đúng bộ lọc đang chọn, có cột
   "Kỳ báo cáo", khớp đúng bảng đang hiển thị.
9. **/doanhnghiep (PHÁT HIỆN MỚI 10/12/2026, bấm thử live):** bảng sổ thuế
   13 cột — trên mobile render dạng thẻ `.mobile-cards` để nút "Ghi nhận
   nộp" thấy và bấm được mà KHÔNG cần cuộn ngang; chỉ thu gọn padding là
   chưa đủ. Nút đổi trạng thái Chưa nộp → Đã nộp khi bấm.
10. **CSV/JSON tải xuống:** giữ nguyên hàm xuất hiện có; nội dung file tải
    về chưa kiểm chứng được bằng bấm live (trình duyệt kiểm thử không nhận
    được file) — không khẳng định đã kiểm chứng file trong báo cáo.
11. Không dùng hash-routing (`#/ten-trang`) — mỗi trang con là một thư
    mục thật chứa `index.html` (địa chỉ sạch `/quanly/`, `/donvithugom/`),
    không đuôi `.html` trong bất kỳ link nội bộ nào. Trang chủ là cổng
    vào riêng ở `/`, không mang nội dung của trang con.
12. Tiếng Việt, có dấu đầy đủ; giữ nguyên mọi con số, mã, tên địa phương
    của bản gốc.
13. **Hệ hình ảnh Lead-Free (11/12/2026):** mỗi trang chỉ có đúng 1 `<h1>`
    là `.hero-title` trong hero; tên hệ thống ở header dùng
    `<p class="brand-title">`; menu nhóm 5 mục cha nằm trong `<header>` dính
    (Người dân / Dịch vụ / Quản trị có submenu, xem khung mẫu phía trên); link
    CTA trong hero chỉ trỏ tới neo `id` có thật trong trang hoặc thư mục
    trang con thật, không bịa neo; ảnh hero là thẻ `<img class="hero-img">`
    thật ngay đầu `<section class="hero ...">` (xem quy tắc 26) — KHÔNG
    dùng background-image cho hero nữa, KHÔNG dùng biến CSS `--hero-img`
    trong style nội tuyến nữa.
14. **Mobile 390px:** header gọn (logo + nút CTA ngắn + hamburger), nút hero
    xếp chồng full chiều rộng, grid 1 cột, bảng có nút bấm dùng
    `.mobile-cards`, không tràn ngang ngoài các bảng `.table-wrap` (cuộn
    ngang trong khung là chủ ý).
15. **Menu nhóm (11/12/2026, theo mẫu menu Lead-Free thầy gửi ảnh):**
    đúng 5 mục cha — Trang chủ | Người dân ▾ (Người dân, Đăng ký một cửa,
    Phí &amp; lịch thu gom, Khiếu nại &amp; phản ánh) | Dịch vụ ▾ (Chất thải
    nguy hại &amp; rác cồng kềnh, Nông thôn, Doanh nghiệp — mục cha "Dịch vụ"
    không có trang riêng nên dùng `href="#"`, nhấp chỉ mở/đóng submenu) |
    Quản trị ▾ (Quản trị tỉnh/xã, Đơn vị thu gom, Trung tâm báo cáo) |
    Giải pháp tổng thể (link thẳng, không submenu). Mobile ≤760px: panel
    nền xanh đậm, chữ trắng, mục ngăn cách bằng đường đứt nét, dấu ▾ ở mục
    cha; nhấp mục cha sổ/thu submenu, không chuyển trang. Desktop: dropdown
    panel trắng có bóng, mở khi rê chuột hoặc nhấp dấu ▾; nhấp chữ mục cha
    vẫn đi tới trang của mục cha. `app.js` tô sáng cả mục con đang xem lẫn
    mục cha của nó (`current` + `current-parent`).
16. **Trang chủ chỉ có 4 phần giới thiệu (11/12/2026):** hero + dải 4 số
    liệu, rồi theo thứ tự Tổng quan → Công nghệ (4 thẻ: sổ rác + QR, cân phí
    theo kg — ghi rõ mô hình đề xuất, xe lưu động, cảnh báo ngập) → Rác thải
    (3 nhóm theo luật + số liệu chính) → Đối tác (đơn vị thu gom, đối tác ve
    chai, doanh nghiệp EPR — chỉ dùng tên/số đã có trong web, ghi rõ dữ
    liệu mẫu) → footer. KHÔNG để ô tra cứu, mục theo vai trò, sơ đồ trách
    nhiệm, bảng liệt kê trang con, tin tức hay dải hỗ trợ trên trang chủ —
    các chức năng đó nằm ở trang con (tra cứu theo địa chỉ ở
    `/nguoidan/#lich-thu-gom`, sơ đồ trách nhiệm ở `/quanly/`); nút header
    "Tra cứu theo địa chỉ" trên mọi trang trỏ tới `nguoidan/#lich-thu-gom`.
    Câu mở đầu trang chủ KHÔNG viết "menu phía trên" (trên mobile menu là
    panel ☰, không phải "phía trên") — chỉ viết "trong menu".
17. **Nút ☰ mobile — KHÔNG dùng selector ẩn chung chung (11/12/2026, lỗi
    thật đã bắt được bằng kiểm thử trên điện thoại):** quy tắc cũ
    `.header-actions .btn-ghost{display:none}` (0,2,0) đã ẩn luôn nút toggle
    vì nút có class `menu-toggle btn btn-ghost btn-sm` — thắng quy tắc
    `.menu-toggle{display:inline-block}` (0,1,0), khiến mobile mất hẳn menu
    ở mọi trang. Cách đúng: ẩn CHỈ link tra cứu bằng selector có tên phần
    tử `.header-actions a.btn-ghost{display:none}` (0,2,1 — không khớp
    `<button>`); quy tắc toggle viết cả hai chiều cùng độ đặc hiệu (0,2,0):
    gốc `.site-header .menu-toggle{display:none}`, mobile
    `.site-header .menu-toggle{display:inline-block;margin-left:auto}` đặt
    SAU. Sau mỗi lần đổi CSS vùng này phải mô phỏng cascade (độ đặc hiệu +
    thứ tự) cho nút toggle ở 390px (phải ra inline-block) và desktop
    (phải ra none). Quy tắc gốc `.menu-toggle{display:none}` (0,1,0)
    KHÔNG đủ vì `.btn` (0,1,0) đứng sau trong file sẽ thắng và làm nút
    hiện cả trên desktop. Từ 11/12/2026 nút ☰ là con trực tiếp của
    `.site-header .wrap` (xem quy tắc 25), không còn nằm trong
    `.header-actions`.
18. **Tên hệ thống trên mobile (11/12/2026):** dòng mô tả dưới tên hệ
    thống phải mang class `brand-sub`; trên mobile chỉ ẩn
    `.brand .brand-sub`, KHÔNG bao giờ dùng `.brand p{display:none}` (nó
    ẩn luôn cả `<p class="brand-title">`).
19. **Thanh tiện ích trên mobile — đúng 2 hàng (11/12/2026):** span 1 =
    "Hệ thống trình diễn" + `<span class="util-long">` chứa phần dài
    (ẩn ở ≤760px) + `<span class="badge-demo">` (nhãn demo nằm cùng hàng
    1, thu nhỏ .78em ở mobile để vừa một dòng); span 2 = "Hỗ trợ (mẫu):
    1900&nbsp;0000" (rút gọn nhưng giữ nhãn "(mẫu)" — vòng 2, 12/12/2026).
    `.badge-demo` luôn `white-space:nowrap`; số điện thoại viết
    `1900&nbsp;0000` để không gãy lẻ "0000" một dòng. Kiểm: mobile đúng 2
    hàng, nhãn nguyên vẹn một dòng, không còn từ lẻ một mình một dòng.
20. **Cache-bust tài nguyên (11/12/2026):** mọi lần sửa `style.css` hay
    `app.js` đều đổi chuỗi truy vấn trên CẢ 12 trang
    (`style.css?v=...` / `app.js?v=...`, trang con thêm `../`), để trình
    duyệt điện thoại từng mở bản cũ phải tải file mới. KHÔNG đổi tên file
    thật, chỉ thêm `?v=`. Kiểm đủ 12/12 trang sau mỗi lần đổi. Phiên bản
    hiện tại: `?v=20261212a` (vòng rà soát 2, 12/12/2026).
21. **Mở submenu bằng :hover CHỈ trên thiết bị có chuột (11/12/2026,
    lỗi thật "bấm menu con bị lỗi" trên mobile):** quy tắc
    `.mainnav li:hover>.submenu` / `:focus-within` phải nằm TRONG
    `@media (hover:hover) and (pointer:fine)` — trên cảm ứng, chạm lần đầu
    chỉ kích hoạt hover mà không điều hướng (phải chạm lần 2), nên bấm mục
    con thấy "không chạy". Ngoài media đó chỉ còn
    `.mainnav li.open>.submenu{display:block}` — mobile chỉ mở/đóng bằng
    class `.open` qua JS. Handler bấm mục con (`.submenu a`) KHÔNG được
    `preventDefault`; sau khi bấm thì đóng panel (bỏ `.open` khỏi
    `.mainnav ul`, đóng submenu, `aria-expanded=false`).
22. **Panel menu mobile full-width (11/12/2026):** `.mainnav` nằm TRONG
    `<header>` nên `.mainnav .wrap` thừa hưởng `display:flex` từ
    `.site-header .wrap` — `<ul>` là flex item nên chỉ rộng bằng nội dung
    (panel chỉ ~nửa màn hình). Ở ≤760px phải ép
    `.mainnav .wrap{display:block}` + `.mainnav ul{width:100%}`.
23. **Brand là link về trang chủ (11/12/2026, thầy yêu cầu):** khối brand
    là `<a class="brand" href="./">` ở trang gốc, `href="../"` ở 11 trang
    con; thêm `a.brand{text-decoration:none}`. Bấm logo/tên là về trang
    chủ ngay, không cần mở menu.
24. **Nút "⌂ Trang chủ" trong header (11/12/2026, thầy yêu cầu):** nút
    `<a class="btn btn-ghost btn-sm btn-home" href="./">` (trang con
    `../`), là con đầu của `.header-actions`, HIỆN trên mobile, ẨN trên
    desktop (base `.btn-home{display:none}` vì nav đã có "Trang chủ").
    Vì nút cũng mang class `btn-ghost` nên quy tắc hiện mobile phải là
    `.header-actions a.btn-home{display:inline-block}` đặt SAU quy tắc ẩn
    `.header-actions a.btn-ghost{display:none}` (cùng độ đặc hiệu (0,2,1),
    sau thắng).
25. **Vị trí nút ☰ (11/12/2026):** nút ☰ là con TRỰC TIẾP của
    `.site-header .wrap` (đứng sau brand, trước `.header-actions`), KHÔNG
    nằm trong `.header-actions` — để hàng 1 trên mobile = brand + ☰ (đẩy
    phải bằng `margin-left:auto`), hàng 2 = các nút (Trang chủ, Đăng ký).
    Selector toggle dùng `.site-header .menu-toggle` (xem quy tắc 17).
    Header mobile gọn: logo 36px, tên 1em, `.site-header .wrap` padding
    10px 16px, gap 10px.
26. **Ảnh hero là thẻ `<img>` thật, KHÔNG background-image (11/12/2026,
    lỗi thật đã chẩn đoán bằng kiểm thử trên điện thoại):** file
    `hero-home.webp` mở trực tiếp trên điện thoại vẫn hiện đúng, CSS
    background-image đúng cấu trúc và đúng đường dẫn, nhưng trên trang chủ
    điện thoại nền hero vẫn xanh đặc (3 lần kiểm device) trong khi máy tính
    vẫn hiện rõ — background-image không vẽ ra được trên trình duyệt điện
    thoại đó. Cách đúng: `<img class="hero-img" src="assets/hero-X.webp"
    alt="...">` ngay đầu `<section class="hero ...">` (trang con dùng
    `../assets/...`), alt tiếng Việt mô tả ngắn nội dung tranh; lớp phủ
    gradient là `.hero::before`; `.hero{position:relative;overflow:hidden}`
    giữ `background-color` xanh đậm làm nền dự phòng. Thứ tự z-index
    BẮT BUỘC: ảnh `0`, phủ `1`, nội dung `.hero .wrap`
    `position:relative;z-index:2` (dải `.stats-strip` trang chủ giữ
    `z-index:5` để chồng lên đáy hero như cũ). Gradient phủ: desktop
    `.78 → .55 → .18`, mobile ≤760px `.72 → .55 → .18`. KHÔNG còn bất kỳ
    quy tắc `background-image` nào cho `.hero-*` trong CSS; class
    `.hero-home` / `.hero-rural` / `.hero-business` / `.hero-community`
    trên `<section>` chỉ còn là dấu hiệu nhận biết trang dùng ảnh nào,
    không gán ảnh nữa. Sau mỗi lần đổi hero phải kiểm: 12/12 trang có
    đúng 1 `img.hero-img`, src đúng file ảnh như class cũ, alt có chữ.

27. **Biến `--green-dark` phải được định nghĩa ở cả hai chế độ (11/12/2026, BLOCKER):** `:root` sáng `--green-dark:#0b4634`, `:root` trong `@media(prefers-color-scheme:dark)` `--green-dark:#7fd3ab`. Mọi chỗ dùng `var(--green-dark)` làm MÀU CHỮ đều dựa vào định nghĩa theo chế độ này (nền dưới chữ là `var(--green-soft)` hoặc `var(--card)`, cả hai đều đổi theo chế độ). Nền (background) dùng `var(--green-deep)` (xanh đậm cả hai chế độ, chữ trắng đọc được), KHÔNG dùng `--green-dark` làm nền. Chấm tròn số bước (`ol.steps li.now .dot`, nền trắng cả hai chế độ) dùng `var(--green)`.
28. **Khối `<head>` chuẩn cho SEO (11/12/2026):** mỗi trang có `meta description` (120–155 ký tự, riêng từng trang), `link rel="canonical"`, Open Graph (`og:type/title/description/url/image/locale vi_VN`), Twitter Card (`summary_large_image`). Canonical và og:url trỏ về địa chỉ GitHub Pages đang live (`https://vienridehcm-art.github.io/quan-ly-chat-thai/[slug]/`), KHÔNG trỏ lll.vn khi chưa live ở đó. og:image là ảnh hero webp của trang, đường dẫn tuyệt đối. Favicon: `assets/favicon.svg` (logo tròn xanh #0b4634, lá trắng), `<link rel="icon" type="image/svg+xml" href="...">` sau link stylesheet.
29. **Dark mode — không còn nền `#fff` cứng (11/12/2026):** mọi `background:#fff` trong `style.css` và `<style>` nội tuyến của trang đều đổi sang `background:var(--card)`; hộp thông báo thành công thêm `color:#0c4a2c` (chữ xanh đậm trên nền xanh nhạt). Link trong dark mode: `a{color:#6fc79f}`; `.brand-title` và `.tier b` `#7fd3ab`; `.eyebrow` `#6fc79f`. `.notice` (nền `var(--amber-bg)` không đổi theo chế độ) có quy tắc riêng trong dark block: `body .notice{background:#33270f;border-color:var(--border)}`. KHÔNG định nghĩa lại `--green`/`--green-2` toàn cục (sẽ làm chữ trắng trên nền xanh bị hỏng).
30. **CSV chỉ xuất hàng đang hiển thị (11/12/2026):** mọi nút xuất CSV trên trang có bộ lọc phải xuất đúng tập đã lọc (hàng ẩn `display:none` không xuất); tổng ở `tfoot` phải tính lại từ hàng đang hiển thị và nhãn tổng đổi theo trạng thái lọc. Bảng nào tham gia lọc phải có `data-unit` trên từng hàng và nằm trong `filterTargets`, kèm ghi chú rỗng `data-empty-for`.
31. **Không dùng `.htaccess` (11/12/2026):** file `.htaccess` cũ trỏ `$1.html` đã xóa — site chỉ có 12 `index.html` trong thư mục, không có file `.html` phẳng nên mọi rewrite `$1.html` đều 404. GitHub Pages không cần rewrite; phương án lll.vn dùng rewrite `$1/` (đã có trong README-DEPLOY.md phương án B).
32. **Nút ☰ và menu có thuộc tính truy cập (11/12/2026):** nút ☰ mang `aria-expanded="false" aria-controls="mainnav-list"`; `<ul>` chính của nav mang `id="mainnav-list"`. Link "Trang chủ" trong menu là `../` (trang con), KHÔNG `.././`. Email chân trang ghi rõ "Email (mẫu): hotro@ctrsinhhoat.vn". Bổ sung vòng 2 (12/12/2026): 3 mục cha menu mang `aria-controls` trỏ tới `id` của submenu (`submenu-nguoi-dan`/`submenu-dich-vu`/`submenu-quan-tri`); app.js đặt `aria-current="page"` cho mục trang hiện tại, phím Escape đóng panel/submenu và trả focus về nút ☰; nút lọc dùng `aria-pressed`, tab dùng `aria-selected` + `aria-controls`/`tabpanel`; `.table-wrap` được app.js gắn `tabindex="0" role="region"` để cuộn ngang bằng bàn phím.
33. **Schema + sitemap + robots (vòng 2, 12/12/2026):** cả 12 trang chèn JSON-LD `@graph` Organization + WebSite ngay sau dòng favicon, giống hệt từng ký tự (URL tuyệt đối GitHub Pages), mô tả ghi rõ bản trình diễn/dữ liệu mẫu, KHÔNG sameAs/địa chỉ/điện thoại bịa, `inLanguage` chỉ đặt ở WebSite. `site/sitemap.xml` đủ 12 URL sạch chỉ `<loc>` (không lastmod/changefreq/priority). `site/robots.txt` Allow + dòng Sitemap — lưu ý: crawler chỉ đọc robots.txt ở gốc domain nên trên project site github.io file này chưa có hiệu lực; muốn Google biết sitemap phải nộp qua Search Console; giữ file sẵn cho ngày chuyển tên miền riêng. Head còn có `og:image:alt/width/height` (hero-home 1600×685, 3 hero còn lại 1600×533) và hero `<img>` mang `fetchpriority="high"`.
34. **Chữ màu trong dark mode dùng biến theo chế độ (vòng 2, 12/12/2026, MAJOR):** chữ xanh dùng `var(--green-dark)`, chữ đỏ dùng `var(--red-text)` (sáng `#b3261e` / tối `#f0a49e`), chữ hổ phách dùng `var(--amber-text)` (sáng `#96500a` / tối `#e8b26a`) — KHÔNG dùng `--green/--red/--amber` làm màu chữ trên nền card (tương phản dark chỉ 1,6–3,6:1). Hộp nền sáng cứng phải kèm `color` tối cố định (mẫu `background:#dff2e3;color:#0c4a2c`). `:root{color-scheme:light dark}` để control gốc theo theme; selector form phủ cả `input[type=search]`/`[type=time]`. Có `:focus-visible` viền hổ phách và `prefers-reduced-motion` tắt smooth/transition; nút nhỏ trên mobile `min-height:44px`.
35. **Trung thực danh xưng + số khớp giữa các trang (vòng 2, 12/12/2026, BLOCKER):** không tự nhận "cổng thông tin quốc gia" ở thanh tiện ích/meta/hero — dùng "Hệ thống trình diễn"/"bản trình diễn (demo) của mô hình…", kể cả meta description (hiện trên kết quả tìm kiếm/chia sẻ). Placeholder không chứa tọa độ GPS dạng số thật. Cùng địa phương/cùng kỳ phải cùng số giữa các trang (bảng giá quanly khớp phi-lich; khối lượng tuần quanly khớp cơ sở mẫu baocao); tên đơn vị thu gom dùng danh sách 6 đơn vị chuẩn kèm "(mẫu)" hoặc ghi rõ "(mẫu)" từng tên; bộ lọc kỳ phải đổi số thật (hệ số kỳ), không chỉ đổi nhãn; số liệu quốc gia ghi nguồn cụ thể tại chỗ (Cục Môi trường 2025 / Báo cáo giám sát Quốc hội 2025), số mâu thuẫn trình bày riêng. Tên cơ quan/cấp hành chính theo hiện hành: Bộ Nông nghiệp và Môi trường — Cục Môi trường, tỉnh/xã (không còn quận/huyện, 34 tỉnh/thành). Không hứa hẹn tuyệt đối ("được xử lý đúng hạn", "chưa từng", "chấm dứt") — hạ giọng thành mô hình đề xuất/mục tiêu.
36. **Script sửa file idempotent + kiểm mốc neo (12/12/2026):** script sửa hàng loạt phải assert số lần xuất hiện của mốc neo trước khi thay và chạy lại lần 2 cho 0 thay đổi. Bẫy đã gặp: mốc neo là tiền tố của chuỗi mới (vd thêm biến vào cuối dòng `:root`) khiến chạy lại nhân đôi — hàm thay phải kiểm "chuỗi mới đã có thì bỏ qua" trước, và luôn chạy script 2 lần để chứng minh.
37. **Meta description mọi trang ghi rõ bản trình diễn + cấp hành chính hiện hành (13/12/2026):** meta/og/twitter description của cả 12 trang bắt đầu bằng "Bản trình diễn (dữ liệu mẫu)" (trang chủ giữ nguyên câu đã duyệt), dài 120–155 ký tự, 3 bản giống hệt nhau; dòng mô tả dưới tên hệ thống (brand-sub) và câu giới thiệu chân trang viết "Mô hình hệ thống thông tin… (bản trình diễn)", không tự nhận "hệ thống thông tin quốc gia". Nhãn/placeholder form dùng cấp phường/xã (không "quận/huyện phát sinh"); tên địa bàn trong dữ liệu mẫu cũ (Quận 1, TP. Thủ Đức, Tiền Giang…) giữ nguyên vì là dữ liệu mẫu gắn với quyết định giá/địa chỉ mẫu, không đổi hàng loạt. Không viết tính năng demo ở thì đang vận hành thật ("đang chạy trong hệ thống", "đã vận hành", "triển khai mã QR") — viết "trong mô hình trình diễn" / "được thiết kế" / "đề xuất".
38. **OG JPG + apple-touch-icon + hero srcset (13/12/2026):** og:image/twitter:image dùng bản JPG 1200×630 cắt giữa từ hero (`assets/hero-*-og.jpg`, kèm `og:image:type image/jpeg`, width/height 1200/630) vì một số nền tảng chia sẻ không hiển thị webp; hero `<img>` vẫn webp, thêm `srcset` bản 800w (`hero-*-800.webp`) + `sizes="100vw"` cho mobile; favicon SVG kèm `apple-touch-icon.png` 180×180 nền xanh đặc #0b4634 (không trong suốt). Title trang nguyhai rút còn 54 ký tự hiển thị (bỏ "rắn" ở hậu tố riêng trang này; title/og/twitter title giống hệt). Đổi ảnh hero thì xuất lại cả 3 bản (1600 webp, 800 webp, og jpg).
