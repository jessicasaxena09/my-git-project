(() => {
  "use strict";

  const STORE_KEY = "foodsave-community-data-v1";
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const dateOffset = days => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().slice(0, 10);
  };
  const daysUntil = date => Math.ceil((new Date(`${date}T00:00:00`) - new Date(`${todayISO()}T00:00:00`)) / 86400000);
  const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  const titleCase = value => value ? value[0].toUpperCase() + value.slice(1) : "";

  const ngoNames = [
    ["Green Plate Foundation","TN/NGO/2021/001","Chennai","Food relief"],
    ["Hope Harvest Network","KA/NGO/2020/014","Bengaluru","Community welfare"],
    ["Annapurna Seva Trust","MH/NGO/2019/027","Mumbai","Hunger relief"],
    ["Nayi Disha Collective","DL/NGO/2022/009","New Delhi","Community welfare"],
    ["Sahara Meals Initiative","TS/NGO/2018/032","Hyderabad","Food relief"],
    ["Udaan Community Kitchen","WB/NGO/2021/018","Kolkata","Community kitchen"],
    ["Seva Jyoti Foundation","GJ/NGO/2020/041","Ahmedabad","Hunger relief"],
    ["Aahar for All","KL/NGO/2019/006","Kochi","Food relief"],
    ["GoodEarth Outreach","RJ/NGO/2023/013","Jaipur","Community welfare"],
    ["Sankalp Food Circle","UP/NGO/2022/025","Lucknow","Food recovery"],
    ["HopeSpring Society","PB/NGO/2017/052","Amritsar","Community kitchen"],
    ["Jeevan Dhara Trust","OD/NGO/2020/011","Bhubaneswar","Hunger relief"],
    ["Neighbourhood Nourish","MP/NGO/2021/030","Indore","Food recovery"],
    ["Sakhi Support Network","AP/NGO/2018/044","Visakhapatnam","Community welfare"],
    ["Karuna Care Collective","BR/NGO/2022/019","Patna","Food relief"],
    ["Harvest Hands India","UP/NGO/2023/007","Varanasi","Community kitchen"]
  ];

  const sampleData = () => ({
    inventory: [
      { id:"inv-1", name:"Basmati rice", category:"Grains", quantity:24, unit:"kg", source:"Campus cafeteria", added:dateOffset(-2), expiry:dateOffset(110), storage:"Cool, dry place", allergens:"None", description:"Sealed surplus rice bags." },
      { id:"inv-2", name:"Whole milk", category:"Dairy", quantity:12, unit:"litres", source:"Sunrise Dairy Co-op", added:dateOffset(-1), expiry:dateOffset(2), storage:"Refrigerated (2–4°C)", allergens:"Milk", description:"Pasteurized, unopened cartons." },
      { id:"inv-3", name:"Apples", category:"Fruits", quantity:18, unit:"kg", source:"Green Valley Market", added:dateOffset(-3), expiry:dateOffset(6), storage:"Cool, ventilated area", allergens:"None", description:"Fresh seasonal apples." },
      { id:"inv-4", name:"Whole wheat bread", category:"Bakery", quantity:8, unit:"loaves", source:"Campus bakery", added:dateOffset(-2), expiry:dateOffset(-1), storage:"Room temperature, sealed", allergens:"Wheat, gluten", description:"Surplus loaves; check before redistribution." },
      { id:"inv-5", name:"Red lentils", category:"Grains", quantity:15, unit:"kg", source:"Community pantry", added:dateOffset(-5), expiry:dateOffset(180), storage:"Airtight container", allergens:"None", description:"Dry pantry stock." },
      { id:"inv-6", name:"Spinach", category:"Vegetables", quantity:6, unit:"kg", source:"Garden harvest", added:dateOffset(-1), expiry:dateOffset(4), storage:"Refrigerated", allergens:"None", description:"Washed local greens." }
    ],
    donations: [
      { id:"don-1", name:"Fresh apples", quantity:15, unit:"kg", category:"Fruits", donor:"Green Valley Market", phone:"9876501234", location:"12 Lake Road, Chennai", city:"Chennai", pickupDate:dateOffset(1), pickupTime:"10:30", expiry:dateOffset(6), condition:"Fresh", allergens:"None", description:"Crates ready for collection.", status:"Confirmed" },
      { id:"don-2", name:"Vegetable lunch boxes", quantity:40, unit:"meals", category:"Prepared meals", donor:"Campus Cafeteria", phone:"9876502345", location:"Food court, South Campus", city:"Chennai", pickupDate:dateOffset(0), pickupTime:"14:00", expiry:dateOffset(0), condition:"Prepared today", allergens:"May contain nuts", description:"Vegetarian meals, collect before closing.", status:"Requested" },
      { id:"don-3", name:"Basmati rice", quantity:20, unit:"kg", category:"Grains", donor:"Meera Community Kitchen", phone:"9876503456", location:"4 Market Street, Chennai", city:"Chennai", pickupDate:dateOffset(2), pickupTime:"09:00", expiry:dateOffset(100), condition:"Sealed, excellent", allergens:"None", description:"Sealed surplus pantry stock.", status:"Completed" }
    ],
    requests: [
      { id:"req-1", ngo:"Green Plate Foundation", contact:"Ananya Rao", phone:"9876511111", food:"Apples and seasonal fruit", quantity:"15 kg", beneficiaries:45, requiredDate:dateOffset(1), location:"8 Park Lane, Chennai", description:"Weekly community meal programme.", donationId:"don-1", status:"Approved" },
      { id:"req-2", ngo:"Udaan Community Kitchen", contact:"Ritwik Sen", phone:"9876522222", food:"Prepared vegetarian meals", quantity:"40 meals", beneficiaries:40, requiredDate:dateOffset(0), location:"21 Central Avenue, Chennai", description:"Meals for evening outreach.", donationId:"don-2", status:"Pending" }
    ],
    ngos: ngoNames.map((row,index) => ({
      id:`ngo-${index+1}`, name:row[0], registration:row[1], contact:["Asha Menon","Rahul Das","Priya Shah","Kavya Iyer"][index%4],
      phone:`98765${10000+index}`, email:`connect${index+1}@${row[0].toLowerCase().replace(/[^a-z]/g,"")}.org`,
      type:row[3], city:row[2], pin:String(600001+index*137), address:`${index+4} Community Lane, ${row[2]}`,
      serviceArea:`${[3,5,8,12][index%4]} neighbourhoods`, beneficiaries:150+index*35
    })),
    waste: [
      { id:"waste-1", item:"Overripe bananas", category:"Fruits", quantity:3, unit:"kg", date:dateOffset(-1), method:"Composting", reason:"Overripe", location:"Campus kitchen", description:"Used in compost bed." },
      { id:"waste-2", item:"Cooked rice", category:"Grains", quantity:2, unit:"kg", date:dateOffset(-3), method:"Biogas", reason:"Excess preparation", location:"North cafeteria", description:"Transferred to community biogas unit." },
      { id:"waste-3", item:"Mixed salad greens", category:"Vegetables", quantity:1.5, unit:"kg", date:dateOffset(-6), method:"Composting", reason:"Spoiled", location:"Storage room", description:"Cold-storage failure, safely composted." },
      { id:"waste-4", item:"Bread rolls", category:"Bakery", quantity:1, unit:"kg", date:dateOffset(-9), method:"Safe disposal", reason:"Stale", location:"Campus bakery", description:"Not suitable for donation." }
    ],
    activities: [
      { text:"<b>Green Valley Market</b> listed a fresh produce donation.", time:"Today" },
      { text:"<b>Green Plate Foundation</b> request was approved.", time:"Yesterday" },
      { text:"<b>Campus Cafeteria</b> added 40 surplus meal boxes.", time:"Yesterday" },
      { text:"<b>FoodSave team</b> logged a composting record.", time:"2 days ago" }
    ],
    isDemo: true
  });

  const loadData = () => {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (!saved) return sampleData();
      const parsed = JSON.parse(saved);
      ["inventory","donations","requests","ngos","waste","activities"].forEach(key => {
        if (!Array.isArray(parsed[key])) throw new Error(`Saved ${key} data is invalid.`);
      });
      return parsed;
    } catch (error) {
      console.error("Could not load FoodSave data:", error);
      toast("Saved data could not be read. Showing fresh demonstration data.", true);
      return sampleData();
    }
  };
  let data = loadData();
  let currentPage = "dashboard";
  let searchTerm = "";
  let activeFilter = "all";

  const pageNames = {
    dashboard:"Overview", inventory:"Food inventory", expiry:"Expiry management", donations:"Donations",
    requests:"Food requests", ngos:"NGO partners", waste:"Waste tracking", analytics:"Analytics & reports", awareness:"Awareness centre"
  };
  const schemas = {
    inventory: [
      ["name","Food name","text",true],["category","Food category","select",true,["Grains","Fruits","Vegetables","Dairy","Bakery","Prepared meals","Protein","Other"]],
      ["quantity","Quantity","number",true],["unit","Unit","select",true,["kg","g","litres","ml","items","loaves","meals","boxes"]],
      ["source","Food source","text",true],["added","Date added","date",true],["expiry","Expiry date","date",true],
      ["storage","Storage conditions","text",true],["allergens","Allergens","text",false],["description","Additional description","textarea",false]
    ],
    donations: [
      ["name","Food name","text",true],["quantity","Quantity","number",true],["unit","Unit","select",true,["kg","g","litres","ml","items","loaves","meals","boxes"]],["category","Food category","select",true,["Grains","Fruits","Vegetables","Dairy","Bakery","Prepared meals","Protein","Other"]],
      ["donor","Donor name","text",true],["phone","Phone number","tel",true],["location","Pickup location","text",true],["city","City","text",true],
      ["pickupDate","Pickup date","date",true],["pickupTime","Pickup time","time",true],["expiry","Expiry date","date",true],
      ["condition","Food condition","text",true],["allergens","Allergens","text",false],["description","Additional description","textarea",false]
    ],
    requests: [
      ["ngo","NGO name","text",true],["contact","Contact person","text",true],["phone","Phone number","tel",true],["food","Requested food","text",true],
      ["quantity","Quantity","text",true],["beneficiaries","Number of beneficiaries","number",true],["requiredDate","Required date","date",true],
      ["location","Delivery location","text",true],["donationId","Connect to available donation","select",false,"donations"],["description","Additional description","textarea",false]
    ],
    ngos: [
      ["name","NGO name","text",true],["registration","Registration number","text",true],["contact","Contact person","text",true],["phone","Phone number","tel",true],
      ["email","Email","email",true],["type","Organization type","select",true,["Food relief","Community welfare","Community kitchen","Hunger relief","Food recovery","Other"]],
      ["city","City","text",true],["pin","PIN code","text",true],["address","Full address","text",true],
      ["serviceArea","Service area / beneficiaries","text",true],["beneficiaries","Beneficiary count (optional)","number",false]
    ],
    waste: [
      ["item","Food item","text",true],["category","Food category","select",true,["Grains","Fruits","Vegetables","Dairy","Bakery","Prepared meals","Protein","Other"]],
      ["quantity","Quantity","number",true],["unit","Unit","select",true,["kg","g","litres","ml","items","loaves","meals","boxes"]],
      ["date","Date of disposal","date",true],["method","Disposal method","select",true,["Composting","Biogas","Recycling where appropriate","Safe disposal"]],
      ["reason","Reason for waste","select",true,["Expired","Spoiled","Overripe","Stale","Excess preparation","Storage damage","Other"]],
      ["location","Location","text",true],["description","Additional description","textarea",false]
    ]
  };

  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
    catch (error) { console.error("Could not save FoodSave data:", error); toast("Could not save changes in this browser.", true); }
  }
  function toast(message, error = false) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const item = document.createElement("div");
    item.className = `toast${error ? " error" : ""}`;
    item.textContent = message;
    root.appendChild(item);
    setTimeout(() => item.remove(), 3200);
  }
  function addActivity(text) {
    data.activities.unshift({ text:safe(text), time:"Just now" });
    data.activities = data.activities.slice(0, 12);
  }
  function amountKg(item) {
    const quantity = Number(item.quantity) || 0;
    const unit = String(item.unit || "").toLowerCase();
    if (unit === "kg") return quantity;
    if (unit === "g") return quantity / 1000;
    return 0;
  }
  function savedKg() {
    return data.donations.filter(item => item.status === "Completed").reduce((sum,item) => sum + amountKg(item),0);
  }
  function inventoryExpiry(item) {
    const days = daysUntil(item.expiry);
    if (days < 0) return { text:"Expired", kind:"expired", days };
    if (days <= 7) return { text:days === 0 ? "Expires today" : `${days} day${days === 1 ? "" : "s"}`, kind:"near", days };
    return { text:"Fresh", kind:"fresh", days };
  }
  function updateChrome() {
    document.getElementById("current-section").textContent = pageNames[currentPage];
    document.getElementById("sidebar-saved").textContent = `${savedKg().toLocaleString(undefined,{maximumFractionDigits:1})} kg`;
    document.getElementById("today-label").textContent = new Date().toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric",year:"numeric"});
    document.getElementById("alert-count").textContent = data.inventory.filter(item => daysUntil(item.expiry) <= 7).length;
    document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active",button.dataset.page === currentPage));
  }
  function pageHeading(kicker,title,subtitle,actions="") {
    return `<div class="page-heading"><div><div class="eyebrow">${safe(kicker)}</div><h1>${safe(title)}</h1><p>${safe(subtitle)}</p></div><div class="heading-actions">${actions}</div></div>`;
  }
  function actionButton(label,action,style="primary",icon="+") {
    return `<button class="button button-${style}" data-action="${action}"><span>${icon}</span>${label}</button>`;
  }
  function statCard(icon,value,label,change="Live from your records") {
    return `<div class="stat-card"><div class="stat-top"><span class="stat-icon">${icon}</span><span class="stat-change">● Live</span></div><div class="stat-number">${safe(value)}</div><div class="stat-label">${safe(label)}</div><span hidden>${safe(change)}</span></div>`;
  }
  function panel(title,subtitle,body,link="") {
    return `<section class="panel"><div class="panel-title"><div><h2>${title}</h2><p>${subtitle}</p></div>${link}</div>${body}</section>`;
  }
  function chartBars(months,first,second,secondClass="waste-bar") {
    const max = Math.max(1,...first,...(second || []));
    return `<div class="chart-area">${months.map((month,index) => `<div class="chart-bar-wrap">${second ? `<div class="chart-bar ${secondClass}" style="height:${Math.max(3,second[index]/max*100)}%"></div>`:""}<div class="chart-bar" style="height:${Math.max(3,first[index]/max*100)}%"></div><span class="chart-label">${safe(month)}</span></div>`).join("")}</div>`;
  }
  function lastMonths() {
    return Array.from({length:6},(_,index) => {
      const date = new Date(); date.setMonth(date.getMonth() - (5-index));
      return { key:`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}`, label:date.toLocaleDateString(undefined,{month:"short"}) };
    });
  }
  function monthValue(records,dateField,key) {
    return records.filter(item => String(item[dateField] || "").slice(0,7) === key).length;
  }
  function dashboard() {
    const months = lastMonths();
    const donationCounts = months.map(month => monthValue(data.donations,"pickupDate",month.key));
    const wasteCounts = months.map(month => monthValue(data.waste,"date",month.key));
    const near = data.inventory.filter(item => daysUntil(item.expiry) >= 0 && daysUntil(item.expiry) <= 7);
    const expiring = near.slice(0,4);
    const totalWaste = data.waste.reduce((sum,item) => sum + amountKg(item),0);
    return `${`<div class="hero"><div class="hero-copy"><div class="eyebrow">Together, we make it count</div><h1>Good food deserves a good home.</h1><p>Welcome back to your community food hub. Track surplus, connect with local NGOs and turn today's extra food into tomorrow's nourishment.</p>${actionButton("Add food to inventory","add-inventory","primary","＋")}</div><div class="hero-stat"><strong>${savedKg().toLocaleString(undefined,{maximumFractionDigits:1})} kg</strong><span>food rescued through completed donations</span></div></div>`}
      <div class="stat-grid">${statCard("▦",data.inventory.length,"Inventory records")}${statCard("♡",data.donations.length,"Donations created")}${statCard("⇄",data.requests.length,"Food requests")}${statCard("♧",data.ngos.length,"Registered NGOs")}${statCard("♻",`${totalWaste.toLocaleString(undefined,{maximumFractionDigits:1})} kg`,"Food waste recorded")}</div>
      <div class="dashboard-grid">
        ${panel("Community impact","Donations and waste records · last 6 months",`${chartBars(months.map(m=>m.label),donationCounts,wasteCounts)}<div class="legend"><span><i></i>Donations</span><span><i class="waste-dot"></i>Waste entries</span></div>`)}
        ${panel("Donation status","A live view of all donation records",statusBars(data.donations,"status",["Available","Requested","Confirmed","Completed","Cancelled"]))}
        ${panel("Recent activity","The latest updates from your community",activityList())}
        ${panel(`Expiring soon <span class="badge badge-near">${near.length} items</span>`,"Food that needs attention in the next 7 days",expiring.length ? `<div class="alert-list">${expiring.map(item=>`<div class="alert-row"><span class="alert-icon">◷</span><div class="alert-copy"><b>${safe(item.name)}</b><span>${safe(item.quantity)} ${safe(item.unit)} · ${safe(item.category)}</span></div><span class="alert-days">${daysUntil(item.expiry)===0?"Today":`${daysUntil(item.expiry)} days`}</span></div>`).join("")}</div>`:`<div class="empty-state"><strong>All clear!</strong>No food is expiring within 7 days.</div>`,"<button class='panel-link' data-page='expiry'>View all →</button>")}
        ${panel("Quick actions","A few good things start here",`<div class="quick-actions">${actionButton("Add inventory","add-inventory","secondary","＋")}${actionButton("Create donation","add-donations","secondary","♡")}${actionButton("Log food waste","add-waste","secondary","♻")}</div>`)}
        ${panel("Waste snapshot",`${data.waste.length} records · ${totalWaste.toLocaleString(undefined,{maximumFractionDigits:1})} kg total`,reasonBars())}
      </div>`;
  }
  function statusBars(records,field,labels) {
    const counts = labels.map(label => records.filter(item => item[field] === label).length);
    const max = Math.max(1,...counts);
    return `<div class="status-list">${labels.map((label,index)=>`<div class="status-row"><span>${safe(label)}</span><div class="status-track"><div class="status-fill" style="width:${counts[index]/max*100}%"></div></div><span class="status-value">${counts[index]}</span></div>`).join("")}</div>`;
  }
  function activityList() {
    if (!data.activities.length) return `<div class="empty-state">Your updates will appear here.</div>`;
    return `<div class="activity-list">${data.activities.slice(0,5).map(activity=>`<div class="activity-row"><span class="activity-dot"></span><div class="activity-copy">${activity.text}</div><span class="activity-time">${safe(activity.time)}</span></div>`).join("")}</div>`;
  }
  function reasonBars() {
    const reasons = [...new Set(data.waste.map(item=>item.reason))];
    if (!reasons.length) return `<div class="empty-state">Waste reasons will appear when records are added.</div>`;
    const counts = reasons.map(reason=>data.waste.filter(item=>item.reason===reason).length);
    const max = Math.max(1,...counts);
    return `<div class="status-list">${reasons.slice(0,5).map((reason,index)=>`<div class="status-row"><span>${safe(reason)}</span><div class="status-track"><div class="status-fill" style="width:${counts[index]/max*100}%"></div></div><span class="status-value">${counts[index]}</span></div>`).join("")}</div>`;
  }
  function tableToolbar(placeholder,filters=[]) {
    return `<div class="table-toolbar"><label class="search-box"><span>⌕</span><input id="table-search" type="search" placeholder="${safe(placeholder)}" value="${safe(searchTerm)}"></label>${filters.length?`<select id="table-filter" class="filter-select"><option value="all">All records</option>${filters.map(item=>`<option value="${safe(item)}" ${activeFilter===item?"selected":""}>${safe(item)}</option>`).join("")}</select>`:""}</div>`;
  }
  function emptyTable(colspan,message="No records found") {
    return `<tr><td colspan="${colspan}"><div class="empty-state"><strong>${message}</strong>Try changing your search or add your first record.</div></td></tr>`;
  }
  function tablePage(title,subtitle,collection,rows,headings,searchPlaceholder,filters=[],addLabel) {
    const search=searchTerm.toLowerCase();
    const records=data[collection].filter(record => {
      const matchesSearch=!search || Object.values(record).some(value=>String(value??"").toLowerCase().includes(search));
      const filterValue=collection==="inventory" ? inventoryExpiry(record).kind : collection==="donations" ? record.status : collection==="requests" ? record.status : collection==="waste" ? record.reason : "";
      return matchesSearch && (activeFilter==="all" || !filters.length || filterValue===activeFilter);
    });
    const action=`add-${collection}`;
    return `${pageHeading("Community records",title,subtitle,actionButton(addLabel||"Add record",action))}<section class="data-card" style="padding:17px">${tableToolbar(searchPlaceholder,filters)}<div class="table-wrap"><table><thead><tr>${headings.map(item=>`<th>${item}</th>`).join("")}<th>Actions</th></tr></thead><tbody>${records.length?records.map(rows).join(""):emptyTable(headings.length+1)}</tbody></table></div><div class="pagination-note">Showing ${records.length} of ${data[collection].length} records · changes save automatically</div></section>`;
  }
  function rowActions(collection,id) {
    return `<div class="actions-cell"><button class="table-action" data-edit="${collection}" data-id="${safe(id)}">Edit</button><button class="table-action delete" data-delete="${collection}" data-id="${safe(id)}">Delete</button></div>`;
  }
  function inventoryRow(item) {
    const expiry=inventoryExpiry(item);
    return `<tr><td><div class="item-name"><span class="item-thumb">▦</span><span>${safe(item.name)}</span></div></td><td>${safe(item.category)}</td><td>${safe(item.quantity)} ${safe(item.unit)}</td><td>${safe(item.source)}</td><td>${safe(item.expiry)}</td><td><span class="badge badge-${expiry.kind}">${safe(expiry.text)}</span></td><td>${rowActions("inventory",item.id)}</td></tr>`;
  }
  function donationsRow(item) {
    return `<tr><td><div class="item-name"><span class="item-thumb">♡</span>${safe(item.name)}</div></td><td>${safe(item.quantity)} ${safe(item.unit||"")}</td><td>${safe(item.donor)}</td><td>${safe(item.city)}</td><td>${safe(item.pickupDate)} · ${safe(item.pickupTime)}</td><td><span class="badge badge-${item.status.toLowerCase()}">${safe(item.status)}</span></td><td><button class="table-action" data-map="${safe(item.location)}">Map ↗</button></td><td>${rowActions("donations",item.id)}</td></tr>`;
  }
  function requestsRow(item) {
    const donation=item.donationId?data.donations.find(entry=>entry.id===item.donationId):null;
    return `<tr><td><div class="item-name"><span class="item-thumb">⇄</span>${safe(item.ngo)}</div></td><td>${safe(item.food)}</td><td>${safe(item.quantity)}</td><td>${safe(item.beneficiaries)}</td><td>${safe(item.requiredDate)}</td><td><span class="badge badge-${item.status.toLowerCase()}">${safe(item.status)}</span></td><td>${donation?safe(donation.name):"<span class='subtle'>Not linked</span>"}</td><td>${rowActions("requests",item.id)}</td></tr>`;
  }
  function ngoRow(item) {
    return `<tr><td><div class="item-name"><span class="item-thumb">♧</span>${safe(item.name)}</div></td><td>${safe(item.registration)}</td><td>${safe(item.contact)}</td><td>${safe(item.phone)}</td><td>${safe(item.email)}</td><td>${safe(item.city)}</td><td>${safe(item.serviceArea)}</td><td>${rowActions("ngos",item.id)}</td></tr>`;
  }
  function wasteRow(item) {
    return `<tr><td><div class="item-name"><span class="item-thumb">♻</span>${safe(item.item)}</div></td><td>${safe(item.category)}</td><td>${safe(item.quantity)} ${safe(item.unit)}</td><td>${safe(item.date)}</td><td>${safe(item.method)}</td><td>${safe(item.reason)}</td><td>${safe(item.location)}</td><td>${rowActions("waste",item.id)}</td></tr>`;
  }
  function expiryPage() {
    const expired=data.inventory.filter(item=>daysUntil(item.expiry)<0);
    const soon=data.inventory.filter(item=>daysUntil(item.expiry)>=0&&daysUntil(item.expiry)<=7);
    const fresh=data.inventory.filter(item=>daysUntil(item.expiry)>7);
    const rows=[...expired,...soon,...fresh];
    return `${pageHeading("Stock freshness","Expiry management","Prioritize food that needs to be used or redistributed soon.",actionButton("Add food","add-inventory"))}<div class="expiry-summary"><div class="expiry-tile urgent"><strong>${expired.length}</strong><span>Expired items</span></div><div class="expiry-tile soon"><strong>${soon.length}</strong><span>Expiring in 7 days</span></div><div class="expiry-tile fresh"><strong>${fresh.length}</strong><span>Fresh inventory</span></div></div><section class="data-card" style="padding:17px">${tableToolbar("Search food by name, category or source",["expired","near","fresh"])}<div class="table-wrap"><table><thead><tr><th>Food item</th><th>Category</th><th>Quantity</th><th>Expiry date</th><th>Remaining</th><th>Storage</th><th>Actions</th></tr></thead><tbody>${rows.length?rows.filter(item=>{const term=searchTerm.toLowerCase();const kind=inventoryExpiry(item).kind;return (!term||Object.values(item).some(value=>String(value??"").toLowerCase().includes(term)))&&(activeFilter==="all"||activeFilter===kind);}).map(item=>{const exp=inventoryExpiry(item);return `<tr><td><div class="item-name"><span class="item-thumb">◷</span>${safe(item.name)}</div></td><td>${safe(item.category)}</td><td>${safe(item.quantity)} ${safe(item.unit)}</td><td>${safe(item.expiry)}</td><td><span class="badge badge-${exp.kind}">${safe(exp.text)}</span></td><td>${safe(item.storage)}</td><td>${rowActions("inventory",item.id)}</td></tr>`;}).join("")||emptyTable(7):emptyTable(7)}</tbody></table></div></section>`;
  }
  function analyticsPage() {
    const months=lastMonths();
    const donationCounts=months.map(month=>monthValue(data.donations,"pickupDate",month.key));
    const wasteCounts=months.map(month=>monthValue(data.waste,"date",month.key));
    const totalWaste=data.waste.reduce((sum,item)=>sum+amountKg(item),0);
    const categories=[...new Set(data.inventory.map(item=>item.category))];
    const max=Math.max(1,...categories.map(category=>data.inventory.filter(item=>item.category===category).length));
    const donationStatus=["Available","Requested","Confirmed","Completed","Cancelled"];
    const reasons=[...new Set(data.waste.map(item=>item.reason))];
    const summary=`FoodSave has ${data.inventory.length} inventory records, ${data.donations.length} donations and ${data.requests.length} requests connected with ${data.ngos.length} NGO partners. ${savedKg().toLocaleString(undefined,{maximumFractionDigits:1})} kg of food is marked as rescued through completed donations. Recorded waste totals ${totalWaste.toLocaleString(undefined,{maximumFractionDigits:1})} kg across ${data.waste.length} entries.`;
    return `${pageHeading("Live insights","Analytics & reports","Every chart below is calculated from your saved FoodSave records.",`<button class="button button-secondary" data-action="export-csv">⇩ Export CSV</button>`)}
      <div class="stat-grid">${statCard("▦",data.inventory.length,"Inventory records")}${statCard("♡",data.donations.length,"Total donations")}${statCard("⇄",data.requests.length,"Total requests")}${statCard("♧",data.ngos.length,"Registered NGOs")}${statCard("♻",`${totalWaste.toLocaleString(undefined,{maximumFractionDigits:1})} kg`,"Food waste entries")}</div>
      <div class="dashboard-grid">
        ${panel("Donation status distribution","Current count by donation status",statusBars(data.donations,"status",donationStatus))}
        ${panel("Waste reasons","Number of recorded entries by reason",reasonBars())}
        ${panel("Food category distribution","Current inventory count by category",categories.length?`<div class="category-list">${categories.map(category=>{const count=data.inventory.filter(item=>item.category===category).length;return `<div class="category-row"><span>${safe(category)}</span><div class="status-track"><div class="status-fill" style="width:${count/max*100}%"></div></div><span class="status-value">${count}</span></div>`;}).join("")}</div>`:`<div class="empty-state">Add inventory to see category distribution.</div>`)}
        ${panel("Monthly activity","Scheduled pickups and recorded waste by month",`${chartBars(months.map(m=>m.label),donationCounts,wasteCounts)}<div class="legend"><span><i></i>Donation pickups</span><span><i class="waste-dot"></i>Waste entries</span></div>`)}
        <div style="grid-column:1/-1">${panel("Report summary","A snapshot based on your current saved records",`<div class="report-summary"><span>✦</span><span>${safe(summary)}</span></div>`)}</div>
      </div>`;
  }
  function awarenessPage() {
    const cards=[
      ["✦","Why food waste matters","Food is more than what is on a plate. When good food goes uneaten, the water, energy and care used to grow it are wasted too. Recovering safe surplus food supports neighbours and reduces pressure on local resources.",["Plan portions and menus ahead","Share safe surplus with community partners"]],
      ["❄","Smarter food storage","Small storage habits can extend freshness and make it easier to use food before it spoils.",["Keep your fridge at or below 4°C","Store ethylene-producing fruit away from leafy greens","Label leftovers with the date and rotate older food forward"]],
      ["◷","Understand expiry labels","Use-by dates relate to food safety; best-before dates are about quality. Always follow local food-safety rules and check packaging, storage history and the food itself.",["Never donate food past a safety-related use-by date","Keep chilled foods cold during collection and transport","When in doubt about safety, do not serve or donate"]],
      ["♡","Responsible food donation","Good donations are timely, clearly labelled and easy for a community organization to collect and distribute.",["Contact the receiving NGO before drop-off","Share quantities, allergens and storage details","Package food safely and agree on a pickup window"]],
      ["♻","Reduce waste at the source","Preventing waste is the best first step. For scraps that cannot be eaten, choose safe recovery options available in your community.",["Measure kitchen leftovers and adjust preparation","Use flexible menus for seasonal ingredients","Compost suitable food scraps or use approved biogas programmes"]],
      ["☀","Spread the word","A community effort gets stronger when everyone can take part. Share practical tips, celebrate local food-saving efforts and invite more neighbours to connect."]
    ];
    return `${pageHeading("Learn · Share · Act","Awareness centre","Practical, food-safe ways to make every meal and ingredient count.")}<div class="awareness-grid">${cards.map(card=>`<article class="awareness-card"><span class="awareness-icon">${card[0]}</span><h2>${safe(card[1])}</h2><p>${safe(card[2])}</p>${card[3]?`<ul>${card[3].map(item=>`<li>${safe(item)}</li>`).join("")}</ul>`:""}</article>`).join("")}<div class="quote-card"><span class="quote-mark">“</span><div><p>Good food belongs on plates, not in bins. Every thoughtful choice can nourish our community.</p><small>A message from the FoodSave community team</small></div></div></div>`;
  }
  function render() {
    updateChrome();
    const root=document.getElementById("page-content");
    switch(currentPage) {
      case "dashboard": root.innerHTML=dashboard(); break;
      case "inventory": root.innerHTML=tablePage("Food inventory","Keep track of donated, rescued and available food stocks.","inventory",inventoryRow,["Food item","Category","Quantity","Food source","Expiry date","Freshness"],"Search by food, category or source",["expired","near","fresh"],"Add food"); break;
      case "expiry": root.innerHTML=expiryPage(); break;
      case "donations": root.innerHTML=tablePage("Food donations","Coordinate safe pickups and share surplus with local communities.","donations",donationsRow,["Food donation","Quantity","Donor","City","Pickup schedule","Status","Location"],"Search donations, donors or city",["Available","Requested","Confirmed","Completed","Cancelled"],"Create donation"); break;
      case "requests": root.innerHTML=tablePage("Food requests","Review community needs and connect them with available donations.","requests",requestsRow,["NGO partner","Requested food","Quantity","Beneficiaries","Required date","Status","Linked donation"],"Search by NGO, food or status",["Pending","Approved","Rejected","Completed"],"Create request"); break;
      case "ngos": root.innerHTML=tablePage("NGO partners","Your local network of organizations working to reduce hunger.","ngos",ngoRow,["Organization","Registration","Contact","Phone","Email","City","Service area"],"Search NGOs by name, city or contact",[],"Register NGO"); break;
      case "waste": root.innerHTML=tablePage("Waste tracking","Record disposal responsibly and find ways to prevent repeat waste.","waste",wasteRow,["Food item","Category","Quantity","Date","Disposal method","Reason","Location"],"Search waste by item, reason or method",["Expired","Spoiled","Overripe","Stale","Excess preparation","Storage damage","Other"],"Log waste"); break;
      case "analytics": root.innerHTML=analyticsPage(); break;
      case "awareness": root.innerHTML=awarenessPage(); break;
      default: currentPage="dashboard"; root.innerHTML=dashboard();
    }
  }

  function formControl(field,record) {
    const [key,label,type,required,options]=field;
    const value=record[key] ?? (key==="added"||key==="date"?todayISO():"");
    const req=required?` <span class="required">*</span>`:"";
    let control="";
    if(type==="select") {
      let choices=options;
      if(options==="donations") choices=data.donations.filter(item=>item.status==="Available").map(item=>({value:item.id,label:`${item.name} · ${item.donor} (${item.status})`}));
      const selectOptions=choices==="donations"?"":choices.map(choice=>typeof choice==="string"?`<option value="${safe(choice)}" ${value===choice?"selected":""}>${safe(choice)}</option>`:`<option value="${safe(choice.value)}" ${value===choice.value?"selected":""}>${safe(choice.label)}</option>`).join("");
      control=`<select class="form-control" name="${key}" ${required?"required":""}><option value="">${options==="donations"?"No donation linked":"Choose an option"}</option>${selectOptions}</select>`;
    } else if(type==="textarea") {
      control=`<textarea class="form-control" name="${key}" placeholder="Add any useful details…">${safe(value)}</textarea>`;
    } else {
      const min=type!=="number"?"":key==="beneficiaries"?' min="1" step="1"':' min="0.01" step="any"';
      control=`<input class="form-control" type="${type}" name="${key}" value="${safe(value)}" ${required?"required":""}${min} placeholder="${type==="date"?"":`Enter ${label.toLowerCase()}`}">`;
    }
    return `<div class="form-field ${type==="textarea"?"full":""}"><label>${safe(label)}${req}</label>${control}</div>`;
  }
  function openForm(collection,id=null) {
    const record=id?data[collection].find(item=>item.id===id):{};
    if(id&&!record) { toast("That record could not be found.",true); return; }
    const title=`${id?"Edit":"Add"} ${({inventory:"food item",donations:"donation",requests:"food request",ngos:"NGO partner",waste:"waste record"})[collection]}`;
    const modal=document.getElementById("modal-root");
    modal.innerHTML=`<div class="modal-backdrop" data-close-modal><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-header"><div><h2 id="modal-title">${safe(title)}</h2><p>Fields marked <span class="required">*</span> are required. Changes save in this browser.</p></div><button class="modal-close" type="button" aria-label="Close dialog">×</button></header><form class="modal-form" id="record-form" data-collection="${collection}" data-id="${id?safe(id):""}"><div class="form-grid">${schemas[collection].map(field=>formControl(field,record||{})).join("")}${id&&collection==="donations"?`<div class="form-field"><label>Donation status <span class="required">*</span></label><select class="form-control" name="status" required>${["Available","Requested","Confirmed","Completed","Cancelled"].map(status=>`<option ${record.status===status?"selected":""}>${status}</option>`).join("")}</select></div>`:""}${id&&collection==="requests"?`<div class="form-field"><label>Request status <span class="required">*</span></label><select class="form-control" name="status" required>${["Pending","Approved","Rejected","Completed"].map(status=>`<option ${record.status===status?"selected":""}>${status}</option>`).join("")}</select></div>`:""}</div><div class="form-footer"><button class="button button-secondary" type="button" data-close-modal>Cancel</button><button class="button button-primary" type="submit">${id?"Save changes":"Save record"}</button></div></form></section></div>`;
    const first=modal.querySelector("input,select,textarea");
    if(first) first.focus();
  }
  function updateRelatedDonation(request,previousStatus) {
    if(!request.donationId) return;
    const donation=data.donations.find(item=>item.id===request.donationId);
    if(!donation) return;
    if(request.status==="Approved") donation.status="Confirmed";
    else if(request.status==="Completed") donation.status="Completed";
    else if(request.status==="Rejected"||request.status==="Pending") donation.status="Available";
    if(previousStatus!==request.status) {
      const old=data.requests.find(item=>item.id===request.id);
      if(old&&old.donationId&&old.donationId!==request.donationId) {
        const previous=data.donations.find(item=>item.id===old.donationId);
        if(previous&&["Requested","Confirmed"].includes(previous.status)) previous.status="Available";
      }
    }
  }
  function syncLinkedRequestStatuses(donation) {
    const requestStatus = {
      Available:"Pending",
      Requested:"Pending",
      Confirmed:"Approved",
      Completed:"Completed",
      Cancelled:"Rejected"
    }[donation.status];
    data.requests.forEach(request => {
      if(request.donationId===donation.id) request.status=requestStatus;
    });
  }
  function submitForm(form) {
    if(!form.reportValidity()) return;
    const collection=form.dataset.collection;
    const id=form.dataset.id;
    const fields=Object.fromEntries(new FormData(form).entries());
    if(fields.quantity!==undefined&&collection==="inventory") fields.quantity=Number(fields.quantity);
    if(fields.quantity!==undefined&&collection==="waste") fields.quantity=Number(fields.quantity);
    if(fields.beneficiaries!==undefined) fields.beneficiaries=Number(fields.beneficiaries)||0;
    const previous=id?data[collection].find(item=>item.id===id):null;
    const entry={...(previous||{}),...fields,id:id||uid()};
    if(collection==="requests") {
      if(entry.donationId) {
        const linked=data.donations.find(item=>item.id===entry.donationId);
        if(linked) {
          if(!id&&entry.status===undefined) entry.status="Pending";
          if(entry.status==="Pending"&&linked.status==="Available") linked.status="Requested";
        }
      }
      if(id) updateRelatedDonation(entry,previous.status);
      else entry.status="Pending";
    }
    if(collection==="donations"&&!id) entry.status="Available";
    if(collection==="donations"&&id&&previous.status!==entry.status) syncLinkedRequestStatuses(entry);
    if(id) data[collection]=data[collection].map(item=>item.id===id?entry:item);
    else data[collection].unshift(entry);
    const label=collection==="inventory"?entry.name:collection==="donations"?entry.name:collection==="requests"?entry.ngo:collection==="ngos"?entry.name:entry.item;
    addActivity(`${id?"Updated":"Added"} ${safe(label)} in ${collection}.`);
    persist();
    document.getElementById("modal-root").innerHTML="";
    render();
    toast(id?"Changes saved.":"Record added successfully.");
  }
  function deleteRecord(collection,id) {
    const record=data[collection].find(item=>item.id===id);
    if(!record) return;
    const label=collection==="inventory"?record.name:collection==="donations"?record.name:collection==="requests"?record.ngo:collection==="ngos"?record.name:record.item;
    if(!window.confirm(`Delete "${label}"? This cannot be undone.`)) return;
    if(collection==="donations") data.requests.forEach(request=>{if(request.donationId===id){request.donationId="";if(request.status==="Approved")request.status="Pending";}});
    if(collection==="requests"&&record.donationId) {
      const donation=data.donations.find(item=>item.id===record.donationId);
      if(donation&&["Requested","Confirmed"].includes(donation.status)) donation.status="Available";
    }
    data[collection]=data[collection].filter(item=>item.id!==id);
    addActivity(`Deleted ${safe(label)} from ${collection}.`);
    persist();
    render();
    toast("Record deleted.");
  }
  function exportCSV() {
    const sections=[["Inventory",data.inventory],["Donations",data.donations],["Requests",data.requests],["NGOs",data.ngos],["Waste",data.waste]];
    const rows=[["FoodSave report",new Date().toLocaleString()],[]];
    sections.forEach(([name,records])=>{
      rows.push([name]);
      if(!records.length) rows.push(["No records"]);
      else {
        const keys=[...new Set(records.flatMap(item=>Object.keys(item)))];
        rows.push(keys);
        records.forEach(record=>rows.push(keys.map(key=>record[key]??"")));
      }
      rows.push([]);
    });
    const csv=rows.map(row=>row.map(value=>`"${String(value).replace(/"/g,'""')}"`).join(",")).join("\r\n");
    const blob=new Blob(["\ufeff",csv],{type:"text/csv;charset=utf-8"});
    const url=URL.createObjectURL(blob);
    const link=document.createElement("a");
    link.href=url; link.download=`foodsave-report-${todayISO()}.csv`; link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    toast("CSV report downloaded.");
  }

  document.addEventListener("click",event=>{
    const pageButton=event.target.closest("[data-page]");
    if(pageButton) {
      currentPage=pageButton.dataset.page;
      searchTerm=""; activeFilter="all";
      render();
      document.getElementById("sidebar").classList.remove("open");
      return;
    }
    const actionButtonElement=event.target.closest("[data-action]");
    if(actionButtonElement) {
      const action=actionButtonElement.dataset.action;
      if(action==="export-csv") { exportCSV(); return; }
      if(action.startsWith("add-")) { openForm(action.slice(4)); return; }
    }
    const editButton=event.target.closest("[data-edit]");
    if(editButton) { openForm(editButton.dataset.edit,editButton.dataset.id); return; }
    const deleteButton=event.target.closest("[data-delete]");
    if(deleteButton) { deleteRecord(deleteButton.dataset.delete,deleteButton.dataset.id); return; }
    const mapButton=event.target.closest("[data-map]");
    if(mapButton) { window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapButton.dataset.map)}`,"_blank","noopener,noreferrer"); return; }
    if(event.target.id==="menu-toggle") { document.getElementById("sidebar").classList.toggle("open"); return; }
    if(event.target.closest(".modal-close")||event.target.matches("[data-close-modal]")) document.getElementById("modal-root").innerHTML="";
  });
  document.addEventListener("submit",event=>{
    if(event.target.id==="record-form") { event.preventDefault(); submitForm(event.target); }
  });
  document.addEventListener("input",event=>{
    if(event.target.id==="table-search") { searchTerm=event.target.value; render(); const field=document.getElementById("table-search"); field.focus(); field.setSelectionRange(field.value.length,field.value.length); }
  });
  document.addEventListener("change",event=>{
    if(event.target.id==="table-filter") { activeFilter=event.target.value; render(); }
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape") document.getElementById("modal-root").innerHTML="";
  });
  if(!localStorage.getItem(STORE_KEY)) {
    data.inventory.forEach(item=>{if(!item.id)item.id=uid();});
    persist();
  }
  render();
})();
