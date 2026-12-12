/* ============================================================
   Quản lý chất thải rắn sinh hoạt — JS dùng chung
   Bộ file tĩnh triển khai GitHub Pages (site/assets/app.js)
   Tất cả dữ liệu là DỮ LIỆU MẪU theo phiên trình duyệt.
   ============================================================ */
(function(){
  "use strict";

  /* Đóng mọi submenu đang mở (trừ một mục được giữ lại, nếu có) */
  var closeSubmenus = function(except){
    document.querySelectorAll(".mainnav li.has-sub.open").forEach(function(li){
      if(li !== except){
        li.classList.remove("open");
        var pa = li.querySelector("a");
        if(pa) pa.setAttribute("aria-expanded", "false");
      }
    });
  };

  /* Menu mobile */
  var toggle = document.querySelector(".menu-toggle");
  var navList = document.querySelector(".mainnav ul");
  if(toggle && navList){
    toggle.addEventListener("click", function(){
      var willOpen = !navList.classList.contains("open");
      navList.classList.toggle("open", willOpen);
      toggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
      if(!willOpen) closeSubmenus(null);
    });
  }

  /* Bấm mục con trong submenu: điều hướng NGAY lần chạm đầu (không
     preventDefault ở đây) và đóng panel menu để trang mới không bị
     panel che. */
  document.querySelectorAll(".mainnav .submenu a").forEach(function(a){
    a.addEventListener("click", function(){
      if(navList) navList.classList.remove("open");
      if(toggle) toggle.setAttribute("aria-expanded", "false");
      closeSubmenus(null);
    });
  });

  /* Submenu kiểu Lead-Free: nhấp mục cha thì sổ ra/thu lại.
     - Mobile (≤760px): nhấp vào chữ mục cha chỉ mở/đóng submenu, KHÔNG chuyển trang.
     - Desktop: rê chuột mở dropdown (CSS :hover — đã bọc trong
       @media (hover:hover) and (pointer:fine) để cảm ứng không dính hover);
       nhấp vào dấu ▾ mở/đóng; nhấp vào chữ mục cha vẫn đi tới trang của
       mục cha (trừ mục "Dịch vụ" không có trang riêng — href="#" nên chỉ
       mở/đóng submenu).
     Nhấp ra ngoài vùng menu thì đóng mọi submenu đang mở. */
  var isMobileMenu = function(){
    return window.matchMedia ? window.matchMedia("(max-width:760px)").matches : false;
  };
  document.querySelectorAll(".mainnav li.has-sub > a").forEach(function(a){
    a.addEventListener("click", function(e){
      var li = a.parentElement;
      var onChev = e.target && e.target.closest ? !!e.target.closest(".chev") : false;
      var noPage = (a.getAttribute("href") === "#");
      if(isMobileMenu() || onChev || noPage){
        e.preventDefault();
        var willOpen = !li.classList.contains("open");
        closeSubmenus(li);
        li.classList.toggle("open", willOpen);
        a.setAttribute("aria-expanded", willOpen ? "true" : "false");
      } else {
        closeSubmenus(li);
      }
    });
  });
  document.addEventListener("click", function(e){
    if(!e.target.closest || !e.target.closest(".mainnav")) closeSubmenus(null);
  });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape"){
      closeSubmenus(null);
      if(navList && navList.classList.contains("open")){
        navList.classList.remove("open");
        if(toggle){ toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
      }
    }
  });

  /* Vùng bảng cuộn ngang: focus được bằng bàn phím */
  document.querySelectorAll(".table-wrap").forEach(function(w){
    if(!w.hasAttribute("tabindex")){
      w.setAttribute("tabindex", "0");
      w.setAttribute("role", "region");
      w.setAttribute("aria-label", "Bảng dữ liệu — cuộn ngang để xem thêm cột");
    }
  });

  /* Đánh dấu mục menu của trang hiện tại — địa chỉ sạch dạng /quanly/
     (trang con là thư mục thật chứa index.html, không còn đuôi .html).
     Lấy đoạn cuối của đường dẫn; đoạn đó chỉ là tên trang khi nằm trong
     danh sách slug — thư mục deploy (vd /quan-ly-chat-thai/) hay / đều
     tính là trang chủ. */
  var SLUGS = ["nguoidan","dangky","phi-lich","khieunai","nguyhai","nongthon","doanhnghiep","quanly","donvithugom","baocao","giaiphap"];
  /* Mục cha của từng trang con — để tô sáng cả mục cha khi đang xem mục con */
  var PARENT = {nguoidan:"nguoidan", dangky:"nguoidan", "phi-lich":"nguoidan", khieunai:"nguoidan",
    nguyhai:"dichvu", nongthon:"dichvu", doanhnghiep:"dichvu",
    quanly:"quanly", donvithugom:"quanly", baocao:"quanly"};
  var seg = location.pathname.split("/").filter(function(s){ return s; });
  var last = seg.length ? seg[seg.length-1] : "";
  var prev = seg.length > 1 ? seg[seg.length-2] : "";
  var page = "";
  if(SLUGS.indexOf(last) >= 0) page = last;
  else if(last === "index.html" && SLUGS.indexOf(prev) >= 0) page = prev;
  var normHref = function(a){
    var href = (a.getAttribute("href")||"").replace(/^(\.\.\/|\.\/)+/,"").replace(/\/$/,"").replace(/\.html$/,"");
    if(href === "index" || href === "") href = "";
    return href;
  };
  document.querySelectorAll(".mainnav a").forEach(function(a){
    var href = normHref(a);
    if(href === page){ a.classList.add("current"); a.setAttribute("aria-current", "page"); }
    else { a.classList.remove("current"); a.removeAttribute("aria-current"); }
    a.classList.remove("current-parent");
  });
  /* Tô sáng mục cha của trang đang xem (vd đang ở /quanly/ thì mục cha
     "Quản trị" cũng sáng; mục "Dịch vụ" không có trang riêng nên nhận
     biết bằng href="#"). */
  if(page && PARENT[page]){
    var parentKey = PARENT[page];
    document.querySelectorAll(".mainnav li.has-sub > a").forEach(function(a){
      var href = normHref(a);
      var isParent = (href === parentKey) || (parentKey === "dichvu" && href === "#");
      if(isParent && !a.classList.contains("current")) a.classList.add("current-parent");
    });
  }

  /* Toast */
  window.showToast = function(msg){
    var t = document.getElementById("toast");
    if(!t){
      t = document.createElement("div");
      t.id = "toast"; t.className = "toast"; t.setAttribute("role","status");
      document.body.appendChild(t);
    }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(function(){ t.classList.remove("show"); }, 3500);
  };

  /* Tải file CSV (chuỗi UTF-8 có BOM để Excel mở đúng tiếng Việt) */
  window.downloadCSV = function(filename, header, rows){
    var esc = function(v){
      v = (v === null || v === undefined) ? "" : String(v);
      return /[",\n]/.test(v) ? '"' + v.replace(/"/g,'""') + '"' : v;
    };
    var lines = [header.map(esc).join(",")];
    rows.forEach(function(r){ lines.push(r.map(esc).join(",")); });
    var blob = new Blob(["\ufeff" + lines.join("\r\n")], {type:"text/csv;charset=utf-8"});
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
    window.showToast("Đã xuất file " + filename);
  };

  /* Tải file JSON */
  window.downloadJSON = function(filename, obj){
    var blob = new Blob([JSON.stringify(obj, null, 2)], {type:"application/json;charset=utf-8"});
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
    window.showToast("Đã xuất file " + filename);
  };

  /* Định dạng tiền VNĐ */
  window.fmtVND = function(n){ return Number(n).toLocaleString("vi-VN") + " đ"; };

  /* Bỏ dấu tiếng Việt để tra cứu không dấu */
  window.normVN = function(s){
    return (s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
  };

  /* Mã QR hộ dân — dùng thư viện qrcode-generator 1.4.4 qua CDN;
     nếu CDN không tải được thì hiện mã hộ dạng chữ thay thế. */
  window.renderQR = function(el, text){
    if(!el) return;
    if(window.qrcode){
      try{
        var qr = qrcode(0, "M");
        qr.addData(text); qr.make();
        el.innerHTML = qr.createSvgTag({cellSize:4, margin:4, scalable:true});
        return;
      }catch(e){ /* rơi xuống dạng chữ */ }
    }
    el.innerHTML = '<div style="border:2px dashed #177245;border-radius:10px;padding:18px;text-align:center">' +
      '<b>Mã hộ</b><br><span class="mono" style="font-size:1.2em">' + text + '</span>' +
      '<br><span class="muted small">(QR sẽ hiện khi có mạng tải thư viện mã QR)</span></div>';
  };

  /* Tabs đơn giản: [data-tab] nút, [data-panel] nội dung */
  document.querySelectorAll("[data-tab]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var group = btn.getAttribute("data-tab-group") || "";
      document.querySelectorAll('[data-tab-group="'+group+'"]').forEach(function(b){
        b.classList.remove("on");
        if(b.getAttribute("role") === "tab") b.setAttribute("aria-selected", "false");
        else if(b.hasAttribute("aria-pressed")) b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("on");
      if(btn.getAttribute("role") === "tab") btn.setAttribute("aria-selected", "true");
      else if(btn.hasAttribute("aria-pressed")) btn.setAttribute("aria-pressed", "true");
      var target = btn.getAttribute("data-tab");
      document.querySelectorAll('[data-panel-group="'+group+'"]').forEach(function(p){
        p.hidden = (p.getAttribute("data-panel") !== target);
      });
    });
  });
})();
