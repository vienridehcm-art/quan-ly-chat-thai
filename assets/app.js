/* ============================================================
   Quản lý chất thải rắn sinh hoạt — JS dùng chung
   Bộ file tĩnh triển khai lên lll.vn (site/assets/app.js)
   Tất cả dữ liệu là DỮ LIỆU MẪU theo phiên trình duyệt.
   ============================================================ */
(function(){
  "use strict";

  /* Menu mobile */
  var toggle = document.querySelector(".menu-toggle");
  var navList = document.querySelector(".mainnav ul");
  if(toggle && navList){
    toggle.addEventListener("click", function(){ navList.classList.toggle("open"); });
  }

  /* Đánh dấu mục menu của trang hiện tại */
  var page = (location.pathname.split("/").pop() || "index.html").split("?")[0].split("#")[0];
  if(!page) page = "index.html";
  document.querySelectorAll(".mainnav a").forEach(function(a){
    var href = a.getAttribute("href");
    if(href === page || (page === "index.html" && href === "index.html")) a.classList.add("current");
    else a.classList.remove("current");
  });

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
      document.querySelectorAll('[data-tab-group="'+group+'"]').forEach(function(b){ b.classList.remove("on"); });
      btn.classList.add("on");
      var target = btn.getAttribute("data-tab");
      document.querySelectorAll('[data-panel-group="'+group+'"]').forEach(function(p){
        p.hidden = (p.getAttribute("data-panel") !== target);
      });
    });
  });
})();
