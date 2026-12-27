// Giá và tính năng là dữ liệu mẫu: sửa tại đây
const TAX = 0.1;
const PLANS = {
  personal: [
    {name:"Free", desc:"Làm quen với Noho", price:"0 $", btn:"Dùng Noho miễn phí", alt:1,
     feats:["Trò chuyện trên web và điện thoại","Viết mã và phân tích dữ liệu","Tìm kiếm trên web"]},
    {name:"Pro", desc:"Nghiên cứu, lập trình và sắp xếp công việc", price:"20 $", per:"/tháng", btn:"Đăng ký gói Pro", hot:1, buy:1,
     feats:["Mọi tính năng của gói Free","Noho Code cho mã nguồn của bạn","Giới hạn sử dụng cao hơn","Dự án không giới hạn"]},
    {name:"Max", desc:"Dành cho người dùng nhiều", price:"Từ 100 $", per:"/tháng", btn:"Đăng ký gói Max",
     feats:["Mọi tính năng của gói Pro","Mức sử dụng cao hơn nhiều","Dùng sớm tính năng mới","Ưu tiên giờ cao điểm"]}
  ],
  team: [
    {name:"Team", desc:"Cho nhóm 2–150 người", price:"20 $", per:"/chỗ/tháng", btn:"Đăng ký gói Team",
     feats:["Thanh toán và quản trị tập trung","Noho Code cho cả nhóm","Tìm kiếm trong tổ chức"]},
    {name:"Enterprise", desc:"Cho tổ chức từ 20 người", price:"Liên hệ", btn:"Liên hệ Noho",
     feats:["Mọi tính năng của gói Team","Phân quyền theo vai trò","Nhật ký kiểm tra","Giới hạn chi tiêu"]}
  ]
};
const app = document.getElementById("app");
const backLink = document.querySelector(".site-header a");
const money = n => n.toLocaleString("vi-VN",{minimumFractionDigits:2,maximumFractionDigits:2}) + " US$";

function pricing(tab="personal"){
  backLink.onclick = null; // dùng href bình thường
  app.innerHTML = `<h1>Gói phù hợp với nhu cầu ngày càng tăng của bạn</h1>
  <div class="tabs">
    <button data-tab="personal" class="${tab=="personal"?"on":""}">Cá nhân</button>
    <button data-tab="team" class="${tab=="team"?"on":""}">Team và Enterprise</button>
  </div>` + PLANS[tab].map(p=>`
  <section class="plan ${p.hot?"hot":""}">
    <h2>${p.name}</h2><p class="mut">${p.desc}</p>
    <p class="price">${p.price} <small>${p.per||""}</small></p>
    <button class="cta ${p.alt?"alt":""}" ${p.buy?"data-buy":"data-soon"}>${p.btn}</button>
    <ul>${p.feats.map(f=>`<li>${f}</li>`).join("")}</ul>
  </section>`).join("");
  app.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>pricing(b.dataset.tab));
  app.querySelector("[data-buy]")?.addEventListener("click",checkout);
  app.querySelectorAll("[data-soon]").forEach(b=>b.onclick=()=>b.textContent="Sắp ra mắt");
  scrollTo(0,0);
}

function checkout(){
  backLink.onclick = e => { e.preventDefault(); pricing(); };
  const opt=(v,t,c)=>`<label class="pick"><input type="radio" name="cycle" value="${v}" ${c}><span>${t}<br><span class="mut">${money(v)}</span></span></label>`;
  app.innerHTML = `<h2>Thiết lập gói của bạn</h2><br>
  ${opt(20,"Pro hằng tháng","checked")}${opt(200,"Pro hằng năm (tiết kiệm 17%)","")}
  <h3>Thông tin thanh toán</h3>
  <label>Họ và tên<input></label>
  <label>Quốc gia<select><option>Việt Nam</option><option>USA</option></select></label>
  <label>Địa chỉ<input></label>
  <label>Tên doanh nghiệp<input placeholder="Công ty (tùy chọn)"></label>
  <label>Mã số thuế<input placeholder="Tùy chọn"></label>
  <h3>Phương thức thanh toán</h3>
  <p class="mut">Bản demo: ô thẻ bị khóa.</p>
  <label>Số thẻ<input disabled placeholder="1234 1234 1234 1234"></label>
  <div class="two"><label>Ngày hết hạn<input disabled placeholder="MM / YY"></label><label>Mã bảo mật<input disabled placeholder="CVC"></label></div>
  <br><section class="plan"><h2>Gói Pro</h2><div id="sum"></div>
  <label class="check"><input type="checkbox" id="ok"><span>Tôi đồng ý để Noho tính phí định kỳ cho đến khi tôi hủy.</span></label>
  <button class="cta" id="pay" disabled>Đăng ký</button></section>`;
  const sum=()=>{
    const v=+app.querySelector("[name=cycle]:checked").value;
    app.querySelector("#sum").innerHTML=[["Tạm tính",v],["Thuế",v*TAX],["Giảm giá",0],["Tổng thanh toán",v*(1+TAX)]]
      .map(([k,n])=>`<p class="row"><span>${k}</span><span>${money(n)}</span></p>`).join("");
  };
  app.querySelectorAll("[name=cycle]").forEach(r=>r.onchange=sum); sum();
  app.querySelector("#ok").onchange=e=>app.querySelector("#pay").disabled=!e.target.checked;
  app.querySelector("#pay").onclick=e=>e.target.textContent="Bản demo, chưa thu tiền";
  scrollTo(0,0);
}
pricing();
