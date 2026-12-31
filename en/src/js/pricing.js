// Giá và tính năng là dữ liệu mẫu: sửa tại đây
const TAX = 0.1;
const PLANS = {
  personal: [
    {name:"Free", desc:"Chat on the web, Android, and PC", price:"0 $", btn:"Use Noho for free", alt:1,
     feats:["Chat on website and Android","Write code and analyze data.","Web search"]},
    {name:"Pro", desc:"Research, programming, and work organization.", price:"20 $", per:"/month", btn:"Register for Pro", hot:1, buy:1,
     feats:["All features of the Free package","Noho Code for your source code","Higher usage limits","Unlimited projects"]},
    {name:"Max", desc:"For frequent users", price:"Prices 100$", per:"/month", btn:"Register for Max",
     feats:["All features of the Pro package","Much higher usage levels","Get the new feature early!","Prioritize peak hours"]}
  ],
  team: [
    {name:"Team", desc:"For groups of 2–150 people", price:"20$", per:"/place/month", btn:"Sign up for the Team package",
     feats:["Centralized payment and administration","Noho Code for the whole group","Search within the organization"]},
    {name:"Enterprise", desc:"For organizations of 20 or more people.", price:"Contact", btn:"Contact Noho",
     feats:["All features of the Team package","Role-based delegation","Inspection log","Spending limits"]}
  ]
};
const app = document.getElementById("app");
const backLink = document.querySelector(".site-header a");
const money = n => n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}) + " US$";

function pricing(tab="personal"){
  backLink.onclick = null;
  app.innerHTML = `<h1>This package is designed to meet your growing needs.</h1>
  <div class="tabs">
    <button data-tab="personal" class="${tab=="personal"?"on":""}">Individual</button>
    <button data-tab="team" class="${tab=="team"?"on":""}">Team and Enterprise</button>
  </div>` + PLANS[tab].map(p=>`
  <section class="plan ${p.hot?"hot":""}">
    <h2>${p.name}</h2><p class="mut">${p.desc}</p>
    <p class="price">${p.price} <small>${p.per||""}</small></p>
    <button class="cta ${p.alt?"alt":""}" ${p.buy?"data-buy":"data-soon"}>${p.btn}</button>
    <ul>${p.feats.map(f=>`<li>${f}</li>`).join("")}</ul>
  </section>`).join("");
  app.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>pricing(b.dataset.tab));
  app.querySelector("[data-buy]")?.addEventListener("click",checkout);
  app.querySelectorAll("[data-soon]").forEach(b=>b.onclick=()=>b.textContent="Coming Soon!");
  scrollTo(0,0);
}

function checkout(){
  backLink.onclick = e => { e.preventDefault(); pricing(); };
  const opt=(v,t,c)=>`<label class="pick"><input type="radio" name="cycle" value="${v}" ${c}><span>${t}<br><span class="mut">${money(v)}</span></span></label>`;
  app.innerHTML = `<h2>Set up your plan</h2><br>
  ${opt(20,"Monthly Pro","checked")}${opt(200,"Annual Pro (save 17%)","")}
  <h3>Payment information</h3>
  <label>Full name<input></label>
  <label>Nation<select><option>Việt Nam</option><option>USA</option></select></label>
  <label>Address<input></label>
  <label>Business name<input placeholder="Company (optional)"></label>
  <label>Tax identification number<input placeholder="Options"></label>
  <h3>Payment methods</h3>
  <p class="mut">Noho has not been publicly released, so payment methods are locked.</p>
  <label>Card number<input disabled placeholder="1234 1234 1234 1234"></label>
  <div class="two"><label>Expiration date<input disabled placeholder="MM / YY"></label><label>Security code<input disabled placeholder="CVC"></label></div>
  <br><section class="plan"><h2>Confirm payment</h2><div id="sum"></div>
  <label class="check"><input type="checkbox" id="ok"><span>I agree to allow Noho to charge recurring fees until I cancel. I confirm I have read the privacy policy. </span></label>
  <button class="cta" id="pay" disabled>Confirm</button></section>`;
  const sum=()=>{
    const v=+app.querySelector("[name=cycle]:checked").value;
    app.querySelector("#sum")
    .innerHTML=[
      ["Estimate",v],
      ["Tax",v*TAX],
      ["Discount",0],
      ["Total payment",v*(1+TAX)]
    ]
      .map(([k,n])=>`<p class="row"><span>${k}</span><span>${money(n)}</span></p>`).join("");
  };
  app.querySelectorAll("[name=cycle]").forEach(r=>r.onchange=sum); sum();
  app.querySelector("#ok").onchange=e=>app.querySelector("#pay").disabled=!e.target.checked;
  app.querySelector("#pay").onclick=e=>e.target.textContent="Bản demo, chưa thu tiền";
  scrollTo(0,0);
}
pricing();
