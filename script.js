(() => {
  "use strict";

  const cities = ["Bengaluru", "Mumbai", "Delhi NCR", "Pune", "Hyderabad", "Chennai", "Udupi / Manipal"];
  const cityData = {
    "Bengaluru": [["Whitefield", 11800], ["Sarjapur Road", 9400], ["Indiranagar", 17200], ["Hebbal", 12300], ["Electronic City", 6900], ["Koramangala", 15900]],
    "Mumbai": [["Powai", 23500], ["Thane West", 13200], ["Andheri East", 21800], ["Chembur", 19500]],
    "Delhi NCR": [["Sector 62, Noida", 10200], ["Golf Course Road", 17800], ["Dwarka", 11200], ["Greater Noida", 7600]],
    "Pune": [["Hinjewadi", 8800], ["Baner", 13200], ["Wakad", 10500], ["Kharadi", 12100]],
    "Hyderabad": [["Gachibowli", 11800], ["Kondapur", 9700], ["Kukatpally", 8400], ["Miyapur", 7300]],
    "Chennai": [["OMR, Sholinganallur", 9200], ["Velachery", 11500], ["Porur", 8100], ["Anna Nagar", 16200]],
    "Udupi / Manipal": [["Manipal", 5400], ["Udupi", 4600], ["Parkala", 3900]]
  };
  const baseListings = [
    {id:"b1", city:"Bengaluru", locality:"Whitefield", title:"Sunlit 2 BHK in a gated community", type:"Flat", category:"Buy", bhk:2, area:1240, price:11800000, furnishing:"Semi-furnished", floor:"8th of 14", status:"Ready to Move", verified:true, owner:false, rera:"PRM/KA/RERA/1251/446/PR/171015/000321", facing:"East", age:"4 years", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:31, longitude:65, color:0},
    {id:"b2", city:"Bengaluru", locality:"Sarjapur Road", title:"Owner-listed 3 BHK with a garden view", type:"Flat", category:"Buy", bhk:3, area:1580, price:16400000, furnishing:"Semi-furnished", floor:"5th of 12", status:"Ready to Move", verified:true, owner:true, rera:"PRM/KA/RERA/1251/308/PR/190321/002410", facing:"North-East", age:"2 years", amenities:["Clubhouse","Gym","Covered Parking","24x7 Security","Lift","Swimming Pool"], latitude:54, longitude:42, color:1},
    {id:"b3", city:"Bengaluru", locality:"Indiranagar", title:"Quiet 2 BHK close to 100 Feet Road", type:"House/Villa", category:"Buy", bhk:2, area:1120, price:18900000, furnishing:"Furnished", floor:"2nd of 4", status:"Ready to Move", verified:true, owner:true, rera:"Verified title documents", facing:"West", age:"7 years", amenities:["Power Backup","Covered Parking","24x7 Security","Lift"], latitude:20, longitude:30, color:2},
    {id:"b4", city:"Bengaluru", locality:"Hebbal", title:"Spacious 3 BHK with a lake-facing balcony", type:"Flat", category:"Buy", bhk:3, area:1765, price:20500000, furnishing:"Unfurnished", floor:"11th of 18", status:"Under Construction", verified:true, owner:false, rera:"PRM/KA/RERA/1251/309/PR/220321/004875", facing:"North", age:"New launch", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:77, longitude:23, color:3},
    {id:"b5", city:"Bengaluru", locality:"Electronic City", title:"Bright 1 BHK, ideal first home", type:"Flat", category:"Buy", bhk:1, area:680, price:5400000, furnishing:"Semi-furnished", floor:"4th of 10", status:"Ready to Move", verified:false, owner:true, rera:"Owner documents available", facing:"South", age:"5 years", amenities:["Power Backup","Covered Parking","24x7 Security","Lift"], latitude:48, longitude:72, color:4},
    {id:"b6", city:"Bengaluru", locality:"Koramangala", title:"Modern 2 BHK near the green line", type:"Flat", category:"Rent", bhk:2, area:1080, price:42000, furnishing:"Furnished", floor:"3rd of 6", status:"Available Now", verified:true, owner:true, rera:"Owner verified", facing:"East", age:"3 years", amenities:["Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:36, longitude:53, color:5},
    {id:"b7", city:"Bengaluru", locality:"Whitefield", title:"Family-ready 3 BHK with clubhouse access", type:"Flat", category:"Rent", bhk:3, area:1490, price:52000, furnishing:"Furnished", floor:"7th of 15", status:"Available Now", verified:true, owner:false, rera:"PRM/KA/RERA/1251/446/PR/181015/001205", facing:"North-East", age:"2 years", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:68, longitude:33, color:0},
    {id:"b8", city:"Bengaluru", locality:"Indiranagar", title:"Cozy 1 BHK, walk to metro", type:"Flat", category:"Rent", bhk:1, area:660, price:28000, furnishing:"Furnished", floor:"1st of 3", status:"Available Now", verified:false, owner:true, rera:"Owner verified", facing:"North", age:"6 years", amenities:["Power Backup","24x7 Security"], latitude:25, longitude:35, color:1},
    {id:"m1", city:"Mumbai", locality:"Powai", title:"Lake-view 2 BHK in Hiranandani", type:"Flat", category:"Buy", bhk:2, area:1060, price:28500000, furnishing:"Semi-furnished", floor:"12th of 22", status:"Ready to Move", verified:true, owner:false, rera:"P51800004471", facing:"East", age:"5 years", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:57, longitude:38, color:2},
    {id:"m2", city:"Mumbai", locality:"Thane West", title:"Owner's 2 BHK near the new metro", type:"Flat", category:"Rent", bhk:2, area:970, price:38000, furnishing:"Furnished", floor:"6th of 16", status:"Available Now", verified:true, owner:true, rera:"P51700021109", facing:"West", age:"3 years", amenities:["Clubhouse","Power Backup","Covered Parking","24x7 Security","Lift"], latitude:32, longitude:61, color:3},
    {id:"m3", city:"Mumbai", locality:"Andheri East", title:"3 BHK with a wide city skyline", type:"Flat", category:"Buy", bhk:3, area:1375, price:34200000, furnishing:"Semi-furnished", floor:"14th of 25", status:"Under Construction", verified:true, owner:false, rera:"P51800032518", facing:"North", age:"New launch", amenities:["Clubhouse","Gym","Covered Parking","24x7 Security","Lift"], latitude:68, longitude:33, color:4},
    {id:"d1", city:"Delhi NCR", locality:"Sector 62, Noida", title:"Move-in ready 3 BHK near Metro", type:"Flat", category:"Buy", bhk:3, area:1540, price:13900000, furnishing:"Semi-furnished", floor:"9th of 18", status:"Ready to Move", verified:true, owner:false, rera:"UPRERAPRJ425429", facing:"East", age:"3 years", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:40, longitude:52, color:5},
    {id:"d2", city:"Delhi NCR", locality:"Golf Course Road", title:"Premium 3 BHK with private terrace", type:"Flat", category:"Rent", bhk:3, area:1810, price:68000, furnishing:"Furnished", floor:"11th of 20", status:"Available Now", verified:true, owner:true, rera:"HRERA-PKL-GGM-242-2018", facing:"North-East", age:"4 years", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:72, longitude:31, color:0},
    {id:"d3", city:"Delhi NCR", locality:"Dwarka", title:"Sunny 2 BHK, family-friendly society", type:"Flat", category:"Buy", bhk:2, area:1110, price:11200000, furnishing:"Unfurnished", floor:"5th of 10", status:"Ready to Move", verified:false, owner:true, rera:"Owner documents available", facing:"South", age:"8 years", amenities:["Power Backup","Covered Parking","24x7 Security","Lift"], latitude:30, longitude:66, color:1},
    {id:"p1", city:"Pune", locality:"Hinjewadi", title:"Smart 2 BHK near the IT park", type:"Flat", category:"Buy", bhk:2, area:1040, price:8900000, furnishing:"Semi-furnished", floor:"8th of 16", status:"Ready to Move", verified:true, owner:false, rera:"P52100023188", facing:"East", age:"2 years", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:28, longitude:42, color:2},
    {id:"p2", city:"Pune", locality:"Baner", title:"Owner-listed 3 BHK with hillside views", type:"Flat", category:"Rent", bhk:3, area:1470, price:43000, furnishing:"Furnished", floor:"4th of 12", status:"Available Now", verified:true, owner:true, rera:"P52100017324", facing:"North", age:"4 years", amenities:["Clubhouse","Gym","Covered Parking","24x7 Security","Lift"], latitude:68, longitude:26, color:3},
    {id:"p3", city:"Pune", locality:"Kharadi", title:"New 2 BHK, thoughtfully planned", type:"Flat", category:"Buy", bhk:2, area:1105, price:11200000, furnishing:"Unfurnished", floor:"10th of 20", status:"Under Construction", verified:true, owner:false, rera:"P52100049231", facing:"West", age:"New launch", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:53, longitude:55, color:4},
    {id:"h1", city:"Hyderabad", locality:"Gachibowli", title:"3 BHK with a generous work-from-home nook", type:"Flat", category:"Buy", bhk:3, area:1680, price:17600000, furnishing:"Semi-furnished", floor:"12th of 20", status:"Ready to Move", verified:true, owner:false, rera:"P02400002119", facing:"East", age:"3 years", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:62, longitude:43, color:5},
    {id:"h2", city:"Hyderabad", locality:"Kondapur", title:"Owner's 2 BHK near botanical garden", type:"Flat", category:"Rent", bhk:2, area:1180, price:32000, furnishing:"Furnished", floor:"5th of 14", status:"Available Now", verified:true, owner:true, rera:"P02400003862", facing:"North", age:"2 years", amenities:["Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:33, longitude:59, color:0},
    {id:"h3", city:"Hyderabad", locality:"Kukatpally", title:"Move-in ready 1 BHK near metro", type:"Flat", category:"Buy", bhk:1, area:720, price:6200000, furnishing:"Semi-furnished", floor:"3rd of 10", status:"Ready to Move", verified:false, owner:true, rera:"Owner verified", facing:"South-East", age:"6 years", amenities:["Power Backup","Covered Parking","24x7 Security","Lift"], latitude:44, longitude:25, color:1},
    {id:"c1", city:"Chennai", locality:"OMR, Sholinganallur", title:"Coastal-light 2 BHK in a secure community", type:"Flat", category:"Buy", bhk:2, area:1210, price:10800000, furnishing:"Semi-furnished", floor:"7th of 15", status:"Ready to Move", verified:true, owner:false, rera:"TN/29/Building/0134/2022", facing:"East", age:"3 years", amenities:["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"], latitude:55, longitude:34, color:2},
    {id:"c2", city:"Chennai", locality:"Velachery", title:"Bright 2 BHK, close to the MRTS", type:"Flat", category:"Rent", bhk:2, area:1050, price:26000, furnishing:"Furnished", floor:"2nd of 5", status:"Available Now", verified:true, owner:true, rera:"Owner verified", facing:"North", age:"5 years", amenities:["Power Backup","Covered Parking","24x7 Security","Lift"], latitude:26, longitude:56, color:3},
    {id:"u1", city:"Udupi / Manipal", locality:"Manipal", title:"Calm 2 BHK close to campus", type:"Flat", category:"Rent", bhk:2, area:1080, price:18000, furnishing:"Furnished", floor:"2nd of 4", status:"Available Now", verified:true, owner:true, rera:"Owner verified", facing:"East", age:"3 years", amenities:["Power Backup","Covered Parking","24x7 Security"], latitude:38, longitude:49, color:4},
    {id:"pg1", city:"Bengaluru", locality:"Whitefield", title:"Private room in a friendly co-living home", type:"PG", category:"PG", bhk:1, area:220, price:14500, furnishing:"Furnished", floor:"2nd of 4", status:"Available Now", verified:true, owner:false, rera:"Operator verified", facing:"East", age:"2 years", amenities:["Wi-Fi","Meals","Housekeeping","24x7 Security"], latitude:70, longitude:68, color:5},
    {id:"pg2", city:"Pune", locality:"Hinjewadi", title:"Premium twin-sharing near Phase 1", type:"PG", category:"PG", bhk:1, area:190, price:9800, furnishing:"Furnished", floor:"3rd of 5", status:"Available Now", verified:true, owner:true, rera:"Operator verified", facing:"North", age:"1 year", amenities:["Wi-Fi","Meals","Laundry","Housekeeping"], latitude:42, longitude:67, color:0},
    {id:"plot1", city:"Bengaluru", locality:"Sarjapur Road", title:"RERA-approved 1200 sq.ft residential plot", type:"Plot", category:"Plot", bhk:0, area:1200, price:7200000, furnishing:"—", floor:"Ground", status:"Ready to Build", verified:true, owner:true, rera:"PRM/KA/RERA/1251/308/PR/190321/004623", facing:"North-East", age:"—", amenities:["Gated Layout","Blacktop Roads","Water Connection"], latitude:61, longitude:19, color:1},
    {id:"plot2", city:"Hyderabad", locality:"Miyapur", title:"West-facing 1500 sq.ft corner plot", type:"Plot", category:"Plot", bhk:0, area:1500, price:9100000, furnishing:"—", floor:"Ground", status:"Ready to Build", verified:true, owner:false, rera:"P02400004315", facing:"West", age:"—", amenities:["Gated Layout","Parks","Underground Utilities"], latitude:24, longitude:41, color:2},
    {id:"com1", city:"Bengaluru", locality:"Koramangala", title:"Street-facing office with 20 workstations", type:"Office Space", category:"Commercial", bhk:0, area:2200, price:165000, furnishing:"Furnished", floor:"1st of 5", status:"Available Now", verified:true, owner:true, rera:"Commercial title verified", facing:"East", age:"4 years", amenities:["Power Backup","Covered Parking","24x7 Security","Lift"], latitude:43, longitude:31, color:3},
    {id:"com2", city:"Mumbai", locality:"Andheri East", title:"Bright 1400 sq.ft office near metro", type:"Office Space", category:"Commercial", bhk:0, area:1400, price:118000, furnishing:"Semi-furnished", floor:"6th of 12", status:"Available Now", verified:true, owner:false, rera:"P51800030712", facing:"North", age:"2 years", amenities:["Power Backup","Covered Parking","24x7 Security","Lift"], latitude:58, longitude:70, color:4},
    {id:"com3", city:"Delhi NCR", locality:"Sector 62, Noida", title:"Retail-ready commercial space, high footfall", type:"Office Space", category:"Commercial", bhk:0, area:950, price:92000, furnishing:"Unfurnished", floor:"Ground", status:"Available Now", verified:false, owner:true, rera:"Owner verified", facing:"South", age:"5 years", amenities:["Power Backup","24x7 Security","Lift"], latitude:17, longitude:46, color:5}
  ];
  const projectData = [
    {name:"The Grove at Whitefield", city:"Bengaluru", locality:"Whitefield", price:11200000, priceText:"₹1.12 Cr onwards", possession:"Dec 2027", rera:"PRM/KA/RERA/1251/446/PR/"},
    {name:"Aarohan Residences", city:"Pune", locality:"Baner", price:8900000, priceText:"₹89 Lac onwards", possession:"Jun 2027", rera:"P52100049231"},
    {name:"Oasis by the Lake", city:"Hyderabad", locality:"Gachibowli", price:13500000, priceText:"₹1.35 Cr onwards", possession:"Mar 2028", rera:"P02400004871"},
    {name:"The Courtyard", city:"Mumbai", locality:"Powai", price:19800000, priceText:"₹1.98 Cr onwards", possession:"Ready to move", rera:"P51800034015"}
  ];
  const localStorageKey = "magicbricks-portal-v1";
  const loadState = () => {
    try { return JSON.parse(localStorage.getItem(localStorageKey) || "{}"); }
    catch (error) { console.warn("Saved portal data could not be read.", error); return {}; }
  };
  const state = Object.assign({city:"Bengaluru", tab:"Buy", locality:"", type:"", furnishing:"", status:"", minArea:"", maxArea:"", budget:"", bhk:0, quick:"", view:"list", sort:"recommended", saved:[], contacted:[], visits:[], posted:[], compared:[], recentlyViewed:[], account:""}, loadState());
  state.saved = Array.isArray(state.saved) ? state.saved : [];
  state.contacted = Array.isArray(state.contacted) ? state.contacted : [];
  state.visits = Array.isArray(state.visits) ? state.visits : [];
  state.posted = Array.isArray(state.posted) ? state.posted : [];
  state.compared = Array.isArray(state.compared) ? state.compared : [];
  const allListings = baseListings.concat(state.posted);
  state.recentlyViewed = Array.isArray(state.recentlyViewed)
    ? [...new Set(state.recentlyViewed.filter(id => typeof id === "string" && allListings.some(item => item.id === id)))].slice(0, 6)
    : [];
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const persist = () => {
    try { localStorage.setItem(localStorageKey, JSON.stringify(state)); }
    catch (error) { console.warn("Portal changes could not be saved.", error); toast("Your browser couldn't save this change."); }
  };
  const money = (value, monthly=false) => {
    if (monthly) return "₹" + new Intl.NumberFormat("en-IN").format(value) + "/mo";
    if (value >= 10000000) return "₹" + (value / 10000000).toFixed(value % 10000000 === 0 ? 0 : 2).replace(/\.?0+$/,"") + " Cr";
    if (value >= 100000) return "₹" + (value / 100000).toFixed(value % 100000 === 0 ? 0 : 1).replace(/\.?0+$/,"") + " Lac";
    return "₹" + new Intl.NumberFormat("en-IN").format(value);
  };
  const moneyExact = value => "₹" + new Intl.NumberFormat("en-IN").format(Math.round(value));
  const isRent = item => ["Rent","PG","Commercial"].includes(item.category) && item.category !== "Plot" && item.price < 1000000;
  const listingById = id => allListings.find(item => item.id === id);
  function toast(message) {
    const node = $("#toast"); node.textContent = message; node.classList.add("show");
    clearTimeout(toast.timer); toast.timer = setTimeout(() => node.classList.remove("show"), 2600);
  }
  function art(item, large=false) {
    const colors = [["#d8e5e0","#7f9b8a","#4d685a"],["#e7ded2","#ad8970","#71594b"],["#dce4ec","#8295a9","#526678"],["#e8e1d7","#ac977d","#71604c"],["#dee5d6","#879774","#566448"],["#e8dfe1","#aa8690","#765a63"]];
    const c = colors[(item.color || 0) % colors.length];
    const w=large?700:360,h=large?250:180; const winW=large?46:27, winH=large?44:27;
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Illustration of ${esc(item.title)}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky${item.color||0}" x2="0" y2="1"><stop stop-color="#dce8ee"/><stop offset="1" stop-color="#f8f2e7"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#sky${item.color||0})"/><circle cx="${w*.82}" cy="${h*.2}" r="${h*.07}" fill="#f3d9a1" opacity=".8"/><path d="M0 ${h*.76} Q${w*.22} ${h*.66} ${w*.44} ${h*.76} T${w} ${h*.72} V${h} H0Z" fill="#b9cbb9"/><rect x="${w*.14}" y="${h*.28}" width="${w*.7}" height="${h*.62}" rx="3" fill="${c[1]}"/><path d="M${w*.1} ${h*.3} L${w*.5} ${h*.12} L${w*.88} ${h*.3}Z" fill="${c[2]}"/><rect x="${w*.18}" y="${h*.35}" width="${w*.62}" height="${h*.04}" fill="#f1e8d8" opacity=".72"/><g fill="#e1ede8"><rect x="${w*.23}" y="${h*.43}" width="${winW}" height="${winH}" rx="2"/><rect x="${w*.43}" y="${h*.43}" width="${winW}" height="${winH}" rx="2"/><rect x="${w*.63}" y="${h*.43}" width="${winW}" height="${winH}" rx="2"/><rect x="${w*.23}" y="${h*.68}" width="${winW}" height="${winH*.72}" rx="2"/><rect x="${w*.63}" y="${h*.68}" width="${winW}" height="${winH*.72}" rx="2"/></g><rect x="${w*.43}" y="${h*.68}" width="${winW}" height="${h*.32}" fill="#5b655b"/><path d="M0 ${h*.91} H${w} V${h}H0Z" fill="#737e68"/><circle cx="${w*.1}" cy="${h*.81}" r="${h*.12}" fill="#819777"/><circle cx="${w*.93}" cy="${h*.8}" r="${h*.15}" fill="#7b916f"/></svg>`;
  }
  function filteredListings() {
    return allListings.filter(item => {
      if (item.city !== state.city) return false;
      if (state.tab === "New Projects") return false;
      if (state.tab === "Buy" && item.category !== "Buy") return false;
      if (state.tab === "Rent" && item.category !== "Rent") return false;
      if (state.tab === "PG" && item.category !== "PG") return false;
      if (state.tab === "Plot" && item.category !== "Plot") return false;
      if (state.tab === "Commercial" && item.category !== "Commercial") return false;
      if (state.type && item.type !== state.type) return false;
      if (state.furnishing && item.furnishing !== state.furnishing) return false;
      if (state.status && item.status !== state.status) return false;
      if (state.minArea && item.area < Number(state.minArea)) return false;
      if (state.maxArea && item.area > Number(state.maxArea)) return false;
      const localityTerms=state.locality.split(",").map(term=>term.trim().toLowerCase()).filter(Boolean);
      if (localityTerms.length&&!localityTerms.some(term=>(item.locality+" "+item.title).toLowerCase().includes(term))) return false;
      if (state.bhk && (state.bhk === 4 ? item.bhk < 4 : item.bhk !== state.bhk)) return false;
      if (state.budget && item.price > Number(state.budget)) return false;
      if (state.quick === "Ready to Move" && item.status !== "Ready to Move") return false;
      if (state.quick === "Owner" && !item.owner) return false;
      if (state.quick === "Verified" && !item.verified) return false;
      if (state.quick === "Bachelor Friendly" && !(item.category === "Rent" || item.category === "PG" || item.furnishing === "Furnished")) return false;
      if (state.quick === "Furnished" && item.furnishing !== "Furnished") return false;
      if (state.quick === "Newly Launched" && item.status !== "Under Construction") return false;
      return true;
    }).sort((a,b) => state.sort === "price-low" ? a.price-b.price : state.sort === "price-high" ? b.price-a.price : state.sort === "area-high" ? b.area-a.area : state.sort === "unit-price-low" ? a.price/a.area-b.price/b.area : state.sort === "unit-price-high" ? b.price/b.area-a.price/a.area : 0);
  }
  function renderCards() {
    const items=filteredListings(), grid=$("#propertyGrid");
    $("#resultCount").textContent=`${items.length} propert${items.length===1?"y":"ies"}`;
    $("#resultSummary").textContent=`${state.tab==="New Projects"?"New projects":state.tab+" properties"} in ${state.city}${state.locality?", "+state.locality:""}`;
    $("#emptyState").classList.toggle("hidden",items.length>0);
    grid.classList.toggle("hidden",items.length===0);
    grid.innerHTML=items.map((item,index)=>{
      const rent=isRent(item), priceSq=rent?`${money(Math.round(item.price/item.area),true)}/sq.ft`:`${money(Math.round(item.price/item.area))}/sq.ft`;
      return `<article class="property-card" data-id="${esc(item.id)}" tabindex="0" aria-label="View ${esc(item.title)}"><div class="property-photo">${art(item)}<button class="photo-switch prev" aria-label="Previous photo">‹</button><button class="photo-switch next" aria-label="Next photo">›</button><span class="photo-count">▧ ${index%4+1}/4</span></div><div class="property-content"><div class="property-tag-row">${item.verified?'<span class="badge">✓ Verified</span>':""}${item.owner?'<span class="badge owner">Owner</span>':""}<button class="heart-button ${state.saved.includes(item.id)?"saved":""}" data-action="save" data-id="${esc(item.id)}" aria-label="${state.saved.includes(item.id)?"Remove from":"Add to"} shortlist">${state.saved.includes(item.id)?"♥":"♡"}</button></div><h3 class="property-title">${esc(item.title)}</h3><p class="property-locality">${esc(item.locality)}, ${esc(item.city)} · ${esc(item.type)}</p><div class="property-stats"><div><strong>${item.area.toLocaleString("en-IN")} sq.ft</strong><span>Super area</span></div><div><strong>${item.bhk?item.bhk+" BHK":"Commercial"}</strong><span>${esc(item.furnishing)}</span></div><div><strong>${esc(item.floor)}</strong><span>${esc(item.status)}</span></div></div><div class="property-bottom"><div class="price-block"><strong>${money(item.price,rent)}</strong><span>${priceSq} · ${esc(item.status)}</span></div><button class="card-contact" data-action="contact" data-id="${esc(item.id)}">Get phone</button><button class="card-visit" data-action="visit" data-id="${esc(item.id)}">Visit</button></div></div></article>`;
    }).join("");
    renderPins(items); renderRecentlyViewed(); renderActiveFilters(); $("#savedCount").textContent=String(state.saved.length); $("#compareCount").textContent=String(state.compared.length);
  }
  function renderActiveFilters() {
    const filters=[];
    if(state.locality)filters.push(["locality",state.locality]);
    if(state.type)filters.push(["type",state.type]);
    if(state.furnishing)filters.push(["furnishing",state.furnishing]);
    if(state.status)filters.push(["status",state.status]);
    if(state.minArea)filters.push(["minArea",`Min ${state.minArea} sq.ft`]);
    if(state.maxArea)filters.push(["maxArea",`Max ${state.maxArea} sq.ft`]);
    if(state.budget)filters.push(["budget",$("#budgetSelect").selectedOptions[0].textContent]);
    if(state.bhk)filters.push(["bhk",state.bhk===4?"4+ BHK":`${state.bhk} BHK`]);
    if(state.quick)filters.push(["quick",state.quick]);
    const container=$("#activeFilters");
    container.innerHTML=filters.map(([key,label])=>`<button type="button" class="active-filter-chip" data-remove-filter="${key}" aria-label="Remove ${esc(label)} filter">${esc(label)} <span aria-hidden="true">×</span></button>`).join("")+(filters.length?'<button type="button" class="text-button" data-clear-search-filters>Clear all</button>':"");
    container.classList.toggle("hidden",filters.length===0);
  }
  function renderRecentlyViewed() {
    const items=state.recentlyViewed.map(listingById).filter(Boolean);
    $("#clearRecentlyViewed").disabled=items.length===0;
    $("#recentlyViewedList").innerHTML=items.length?items.map(item=>`<article class="recent-card" data-id="${esc(item.id)}" tabindex="0" aria-label="Reopen ${esc(item.title)}"><div class="recent-photo">${art(item)}<span class="recent-badge">Recently viewed</span></div><div class="recent-card-info"><h3>${esc(item.title)}</h3><p>${esc(item.locality)}, ${esc(item.city)} · ${item.bhk?item.bhk+" BHK":esc(item.type)}</p><strong>${money(item.price,isRent(item))}</strong></div></article>`).join(""):'<div class="recently-empty"><span>◷</span><p>Properties you open will show up here.</p></div>';
  }
  function renderPins(items=filteredListings()) {
    $("#mapPins").innerHTML=items.slice(0,12).map(item=>`<button class="map-pin" data-id="${esc(item.id)}" style="left:${item.longitude}%;top:${item.latitude}%" aria-label="${money(item.price,isRent(item))}"><span>${money(item.price,isRent(item))}</span></button>`).join("");
  }
  function updateInputs() {
    $("#currentCity").textContent=state.city; $("#localityInput").value=state.locality; $("#typeSelect").value=state.type; $("#budgetSelect").value=state.budget;
    $("#furnishingFilter").value=state.furnishing;
    $("#statusFilter").value=state.status;
    $("#minAreaFilter").value=state.minArea;
    $("#maxAreaFilter").value=state.maxArea;
    $("#sortSelect").value=state.sort;
    $$(".search-tab").forEach(button=>{const active=button.dataset.tab===state.tab;button.classList.toggle("active",active);button.setAttribute("aria-selected",String(active));});
    $$(".quick-search button").forEach(button=>{const selected=button.dataset.quick===state.quick;button.classList.toggle("selected",selected);button.setAttribute("aria-pressed",String(selected));});
    $$("#bhkOptions button").forEach(button=>{const selected=Number(button.dataset.bhk)===state.bhk;button.classList.toggle("selected",selected);button.setAttribute("aria-pressed",String(selected));});
    $$(".view-button").forEach(button=>{const selected=button.dataset.view===state.view;button.classList.toggle("active",selected);button.setAttribute("aria-pressed",String(selected));});
    $(".explorer").classList.toggle("map-mode",state.view==="map");
  }
  function syncBudgetOptions() {
    const select=$("#budgetSelect"), current=state.budget;
    const rental=["Rent","PG","Commercial"].includes(state.tab);
    const options=rental?[[10000,"Under ₹10,000/month"],[25000,"Under ₹25,000/month"],[50000,"Under ₹50,000/month"],[100000,"Under ₹1 Lac/month"]]:[[5000000,"Under ₹50 Lac"],[10000000,"Under ₹1 Cr"],[20000000,"Under ₹2 Cr"],[50000000,"Under ₹5 Cr"]];
    select.innerHTML='<option value="">Any budget</option>'+options.map(([value,label])=>`<option value="${value}">${label}</option>`).join("");
    state.budget=options.some(([value])=>String(value)===current)?current:"";
  }
  function setAreaBound(bound,value) {
    const other=bound==="minArea"?"maxArea":"minArea", patch={[bound]:value};
    if(value&&state[other]&&(bound==="minArea"?Number(value)>Number(state[other]):Number(value)<Number(state[other]))) patch[other]="";
    setState(patch);
  }
  function setState(patch) { Object.assign(state,patch); syncBudgetOptions(); persist(); updateInputs(); renderCards(); }
  function modal(content) { $("#modalContent").innerHTML=content; $("#modalBackdrop").classList.remove("hidden"); document.body.classList.add("modal-open"); }
  function closeModal() { $("#modalBackdrop").classList.add("hidden"); document.body.classList.remove("modal-open"); }
  function openCity() {
    modal(`<span class="eyebrow">A PLACE THAT FEELS LIKE YOURS</span><h2 id="modalTitle">Choose your city</h2><p>Browse homes and local insights near you.</p><div class="city-grid">${cities.map(city=>`<button class="city-option ${city===state.city?"selected":""}" data-city="${esc(city)}">⌖ &nbsp;${esc(city)}</button>`).join("")}</div>`);
  }
  function openDetail(item) {
    state.recentlyViewed=[item.id,...state.recentlyViewed.filter(id=>id!==item.id)].slice(0,6);
    persist();
    renderRecentlyViewed();
    modal(`<span class="eyebrow">${item.verified?"✓ VERIFIED LISTING":"PROPERTY DETAILS"} · ${esc(item.city.toUpperCase())}</span><div class="detail-hero">${art(item,true)}</div><div class="detail-nav"><h2 id="modalTitle">${esc(item.title)}</h2><span class="detail-price">${money(item.price,isRent(item))}</span></div><p>${esc(item.locality)}, ${esc(item.city)} · ${esc(item.type)} · ${esc(item.status)}</p><div class="detail-meta"><span>AREA<b>${item.area.toLocaleString("en-IN")} sq.ft</b></span><span>CONFIGURATION<b>${item.bhk?item.bhk+" BHK":"Commercial"}</b></span><span>FURNISHING<b>${esc(item.furnishing)}</b></span><span>FLOOR<b>${esc(item.floor)}</b></span><span>FACING<b>${esc(item.facing)}</b></span><span>PROPERTY AGE<b>${esc(item.age)}</b></span><span>PRICE / SQ.FT<b>${money(Math.round(item.price/item.area),isRent(item))}</b></span><span>POSSESSION<b>${esc(item.status)}</b></span></div><div class="detail-section"><h3>Amenities you'll love</h3><div class="amenity-pills">${item.amenities.map(x=>`<span>✓ ${esc(x)}</span>`).join("")}</div></div><div class="detail-section"><h3>Good to know</h3><div class="verify-block">✓ ${item.verified?"RERA / listing verified":"Property details shared by owner"}<br>RERA / verification: ${esc(item.rera)}<br>Nearby: Metro 1.2 km · School 0.8 km · Hospital 1.5 km</div></div><div class="modal-actions"><button class="red-button" data-action="contact" data-id="${esc(item.id)}">Contact ${item.owner?"owner":"agent"}</button><button class="outline-button" data-action="visit" data-id="${esc(item.id)}">Book a site visit</button></div>`);
  }
  function openContact(item) {
    modal(`<span class="eyebrow">TAKE THE NEXT STEP</span><h2 id="modalTitle">Talk about this property</h2><p>${esc(item.title)} · ${esc(item.locality)}, ${esc(item.city)} · ${money(item.price,isRent(item))}</p><form class="modal-form" id="contactForm"><label>Your name<input name="name" required minlength="2" placeholder="How should we address you?"></label><label>Mobile number<input name="phone" type="tel" required pattern="[0-9]{10}" placeholder="10-digit mobile number"></label><label>Email address<input name="email" type="email" required placeholder="you@example.com"></label><label>Message<textarea name="message">Hi, I'm interested in this property. Please share more details.</textarea></label><button class="red-button" type="submit">Reveal contact details</button></form>`);
    $("#contactForm").addEventListener("submit",event=>{
      event.preventDefault(); if(!event.currentTarget.reportValidity()) return;
      const form=new FormData(event.currentTarget), lead={id:item.id,name:form.get("name"),phone:form.get("phone"),email:form.get("email"),date:new Date().toISOString()};
      state.contacted.unshift(lead); persist();
      const phone=`+91 98${String(item.id.length*173+421).padStart(8,"0").slice(-8)}`;
      const email=`${item.owner?"owner":"advisor"}.${item.id}@magicbricks.example`;
      $("#modalContent").innerHTML=`<div class="lead-confirm"><span class="checkmark">✓</span><h2 id="modalTitle">You're one step closer.</h2><p>We've logged your enquiry. The ${item.owner?"owner":"property advisor"} will be in touch soon.</p><div class="verify-block"><b>Demo contact details</b><br>☎ &nbsp;${phone}<br>✉ &nbsp;${email}</div><button class="red-button" style="margin-top:16px;padding:10px 24px" id="doneContact">Done</button></div>`;
      $("#doneContact").addEventListener("click",closeModal);
    });
  }
  function openVisit(item) {
    modal(`<span class="eyebrow">LET'S MAKE IT REAL</span><h2 id="modalTitle">Plan a property visit</h2><p>${esc(item.title)} · ${esc(item.locality)}, ${esc(item.city)}</p><form class="modal-form" id="visitForm"><label>Preferred date<input type="date" name="date" min="${new Date().toISOString().slice(0,10)}" required></label><div><label>Pick a time</label><div class="visit-slots">${["10:00 AM","12:00 PM","2:00 PM","4:00 PM","6:00 PM"].map((slot,i)=>`<button type="button" class="${i===1?"selected":""}" data-slot="${slot}">${slot}</button>`).join("")}</div></div><label>Tour type<select name="tour"><option>In-person visit</option><option>Video tour</option></select></label><label>Your mobile number<input name="phone" type="tel" pattern="[0-9]{10}" required placeholder="10-digit mobile number"></label><button class="red-button" type="submit">Confirm visit</button></form>`);
    let slot="12:00 PM"; $$(".visit-slots button").forEach(button=>button.addEventListener("click",()=>{$$(".visit-slots button").forEach(b=>b.classList.remove("selected"));button.classList.add("selected");slot=button.dataset.slot;}));
    $("#visitForm").addEventListener("submit",event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;const form=new FormData(event.currentTarget);state.visits.unshift({id:item.id,date:form.get("date"),slot,tour:form.get("tour"),phone:form.get("phone")});persist();modal(`<div class="lead-confirm"><span class="checkmark">✓</span><h2 id="modalTitle">It's on the calendar.</h2><p>${esc(item.title)}<br>${esc(form.get("date"))} · ${esc(slot)} · ${esc(form.get("tour"))}</p><button class="red-button" style="margin-top:12px;padding:10px 25px" id="doneVisit">Done</button></div>`);$("#doneVisit").addEventListener("click",closeModal);});
  }
  function openLogin() {
    modal(`<div class="auth-brand"><img src="assets/images/magicbricks-logo-horizontal.png" alt="MagicBricks - Property. Home. Real Estate." width="960" height="220" loading="lazy"></div><span class="eyebrow">WELCOME TO MAGICBRICKS</span><h2 id="modalTitle">${state.account?"Your account":"Good to have you here."}</h2><p>${state.account?"You're signed in on this device.":"Sign in to keep your favourite homes and visits together."}</p><form class="modal-form" id="loginForm"><label>Email or mobile number<input name="account" required placeholder="Enter your email or mobile"></label><button class="red-button" type="submit">${state.account?"Update account":"Continue"}</button></form>${state.account?'<button id="logoutButton" class="outline-button" style="margin-top:12px">Sign out</button>':""}`);
    $("#loginForm").addEventListener("submit",event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;state.account=new FormData(event.currentTarget).get("account");persist();$("#accountButton").textContent="My account";closeModal();toast("Welcome — your account is saved on this device.");});
    if(state.account)$("#logoutButton").addEventListener("click",()=>{state.account="";persist();$("#accountButton").textContent="Login";closeModal();});
  }
  function openSaved() {
    const items=state.saved.map(listingById).filter(Boolean);
    $("#savedItems").innerHTML=items.length?items.map(item=>`<div class="saved-row"><div class="saved-thumb">${art(item)}</div><div><h3>${esc(item.title)}</h3><p>${esc(item.locality)} · ${money(item.price,isRent(item))}</p></div><button data-action="save" data-id="${esc(item.id)}" aria-label="Remove ${esc(item.title)}">×</button></div>`).join(""):'<div class="empty-state"><span>♡</span><h3>Your shortlist is waiting</h3><p>Tap the heart on a home to save it here.</p></div>';
    $("#drawerBackdrop").classList.remove("hidden");
  }
  function openCompare() {
    const candidates=filteredListings();
    const selected=state.compared.map(listingById).filter(Boolean);
    const rows=[["Price",x=>money(x.price,isRent(x))],["Price / sq.ft",x=>money(Math.round(x.price/x.area),isRent(x))],["Area",x=>`${x.area.toLocaleString("en-IN")} sq.ft`],["Configuration",x=>x.bhk?`${x.bhk} BHK`:"Commercial"],["Furnishing",x=>x.furnishing],["Possession",x=>x.status],["Amenities",x=>x.amenities.slice(0,3).join(", ")]];
    modal(`<span class="eyebrow">A CLEARER WAY TO CHOOSE</span><h2 id="modalTitle">Compare your favourites</h2><p>Select up to three properties. Your selection stays saved on this device.</p><div class="compare-select-list">${candidates.slice(0,12).map(item=>`<label><input type="checkbox" data-compare="${esc(item.id)}" ${state.compared.includes(item.id)?"checked":""} ${!state.compared.includes(item.id)&&state.compared.length>=3?"disabled":""}>${esc(item.title)} · ${money(item.price,isRent(item))}</label>`).join("")}</div>${selected.length?`<table class="comparison-table"><thead><tr><th>Property</th>${selected.map(item=>`<th>${esc(item.locality)}</th>`).join("")}</tr></thead><tbody>${rows.map(([name,fn])=>`<tr><th>${name}</th>${selected.map(item=>`<td>${esc(fn(item))}</td>`).join("")}</tr>`).join("")}</tbody></table>`:""}`);
    $$("[data-compare]").forEach(box=>box.addEventListener("change",()=>{const id=box.dataset.compare;if(box.checked&&state.compared.length<3)state.compared.push(id);else state.compared=state.compared.filter(x=>x!==id);persist();openCompare();}));
  }
  let wizard={step:1};
  function openPost(step=1) {
    wizard.step=step;
    if(step===1)modal(`<span class="eyebrow">A FEW DETAILS TO GET STARTED</span><h2 id="modalTitle">Post your property free</h2><p>Connect with the right people looking for a place just like yours.</p><div class="wizard-progress"><span style="width:50%"></span></div><form class="modal-form" id="postStep1"><div class="wizard-step"><label>I'm looking to<select name="category"><option>Buy</option><option>Rent</option></select></label><label>Property category<select name="type"><option>Flat</option><option>House/Villa</option><option>Plot</option><option>Office Space</option><option>PG</option></select></label><label>City<select name="city">${cities.map(x=>`<option ${x===state.city?"selected":""}>${esc(x)}</option>`).join("")}</select></label><label>Locality<input name="locality" required placeholder="e.g. Whitefield"></label><label class="wide">Project / society name<input name="title" required placeholder="e.g. Greenview Residences"></label></div><button class="red-button" type="submit">Continue to property details →</button></form>`);
    else {
      const current=wizard.editing?listingById(wizard.editing):null;
      modal(`<span class="eyebrow">PROPERTY DETAILS · STEP 2 OF 2</span><h2 id="modalTitle">${current?"Update your property details":"Help people picture home."}</h2><div class="wizard-progress"><span style="width:100%"></span></div><form class="modal-form" id="postStep2"><div class="wizard-step"><label>BHK configuration<select name="bhk">${[1,2,3,4].map(n=>`<option ${current?.bhk===n?"selected":""}>${n}</option>`).join("")}</select></label><label>Carpet / super area (sq.ft)<input name="area" type="number" min="100" required value="${current?.area||1200}"></label><label>Expected price / monthly rent (₹)<input name="price" type="number" min="1000" required value="${current?.price||""}" placeholder="e.g. 8500000"></label><label>Furnishing<select name="furnishing">${["Unfurnished","Semi-furnished","Furnished"].map(x=>`<option ${current?.furnishing===x?"selected":""}>${x}</option>`).join("")}</select></label><label>Facing<select name="facing">${["East","West","North","South","North-East"].map(x=>`<option ${current?.facing===x?"selected":""}>${x}</option>`).join("")}</select></label><label>Possession<select name="status">${["Ready to Move","Under Construction","Available Now"].map(x=>`<option ${current?.status===x?"selected":""}>${x}</option>`).join("")}</select></label><div class="wide"><label>Amenities</label><div class="amenity-checks">${["Clubhouse","Power Backup","Gym","Covered Parking","24x7 Security","Lift"].map(x=>`<label><input type="checkbox" name="amenities" value="${x}" ${current?.amenities.includes(x)?"checked":""}>${x}</label>`).join("")}</div></div></div><div class="modal-actions"><button type="button" id="postBack" class="outline-button">← Back</button><button class="red-button" type="submit">${current?"Save changes":"Publish my listing"}</button></div></form>`);
    }
    if(step===1)$("#postStep1").addEventListener("submit",event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;wizard.details=Object.fromEntries(new FormData(event.currentTarget));openPost(2);});
    else {
      $("#postBack").addEventListener("click",()=>openPost(1));
      $("#postStep2").addEventListener("submit",event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;const form=new FormData(event.currentTarget),category=wizard.details.category,type=wizard.details.type,price=Number(form.get("price"));const item={id:wizard.editing||"user-"+Date.now(),city:wizard.details.city,locality:wizard.details.locality,title:wizard.details.title,type,category:category==="Rent"?"Rent":type==="Plot"?"Plot":type==="PG"?"PG":type==="Office Space"?"Commercial":"Buy",bhk:Number(form.get("bhk")),area:Number(form.get("area")),price,furnishing:form.get("furnishing"),floor:"Owner listing",status:form.get("status"),verified:false,owner:true,rera:"Owner-provided details",facing:form.get("facing"),age:"Owner listing",amenities:form.getAll("amenities"),latitude:50,longitude:50,color:Date.now()%6};if(wizard.editing){const index=state.posted.findIndex(x=>x.id===wizard.editing);if(index>=0)state.posted[index]=item;const listingIndex=allListings.findIndex(x=>x.id===wizard.editing);if(listingIndex>=0)allListings[listingIndex]=item;}else{state.posted.unshift(item);allListings.unshift(item);}persist();closeModal();if(state.city!==item.city||state.tab!==item.category)setState({city:item.city,tab:item.category,locality:"",type:"",budget:"",bhk:0,quick:""});else renderCards();toast(wizard.editing?"Your listing has been updated.":"Your property is live in the catalog.");});
    }
  }
  function openActivity() {
    const tabs=["Shortlisted Homes","Contacted Properties","Site Visits","My Posted Properties"];
    const renderTab=tab=>{
      let html="";
      if(tab==="Shortlisted Homes")html=state.saved.map(id=>listingById(id)).filter(Boolean).map(item=>`<div class="activity-item"><b>${esc(item.title)}</b><span>${money(item.price,isRent(item))} · ${esc(item.locality)}</span></div>`).join("");
      if(tab==="Contacted Properties")html=state.contacted.map(x=>`<div class="activity-item"><b>${esc(listingById(x.id)?.title||"Property")}</b><span>Contact requested · ${new Date(x.date).toLocaleDateString()}</span></div>`).join("");
      if(tab==="Site Visits")html=state.visits.map(x=>`<div class="activity-item"><b>${esc(listingById(x.id)?.title||"Property")}</b><span>${esc(x.date)} · ${esc(x.slot)} · ${esc(x.tour)}</span></div>`).join("");
      if(tab==="My Posted Properties")html=state.posted.map(x=>`<div class="activity-item"><b>${esc(x.title)}</b><span>${money(x.price,isRent(x))} · <button class="text-button" data-edit-post="${esc(x.id)}">Edit</button> <button class="text-button" data-delete-post="${esc(x.id)}">Delete</button></span></div>`).join("");
      return html||'<div class="empty-state"><span>⌂</span><h3>Nothing here yet</h3><p>Your activity will appear here as you explore.</p></div>';
    };
    const render=(tab=tabs[0])=>{modal(`<span class="eyebrow">YOUR MAGICBRICKS</span><h2 id="modalTitle">${state.account?esc(state.account):"Your activity"}</h2><div class="account-tabs">${tabs.map(x=>`<button class="${x===tab?"active":""}" data-account-tab="${esc(x)}">${esc(x)}</button>`).join("")}</div><div class="activity-list">${renderTab(tab)}</div>`);$$("[data-account-tab]").forEach(button=>button.addEventListener("click",()=>render(button.dataset.accountTab)));$$("[data-delete-post]").forEach(button=>button.addEventListener("click",()=>{state.posted=state.posted.filter(x=>x.id!==button.dataset.deletePost);const i=allListings.findIndex(x=>x.id===button.dataset.deletePost);if(i>=0)allListings.splice(i,1);persist();render(tab);renderCards();toast("Your listing has been removed.");}));$$("[data-edit-post]").forEach(button=>button.addEventListener("click",()=>{const item=listingById(button.dataset.editPost);closeModal();wizard={step:1,details:{category:item.category==="Rent"?"Rent":"Buy",type:item.type,city:item.city,locality:item.locality,title:item.title},editing:item.id};openPost(2);$("#modalTitle").textContent="Update your property details";}));};
    render();
  }
  const trends = [["Whitefield","Bengaluru",11800,8.2],["Powai","Mumbai",23500,6.8],["Golf Course Road","Delhi NCR",17800,9.1],["Baner","Pune",13200,7.4],["Gachibowli","Hyderabad",11800,8.7],["OMR, Sholinganallur","Chennai",9200,6.3],["Hinjewadi","Pune",8800,7.9],["Manipal","Udupi / Manipal",5400,5.6]];
  function renderTrends(){ $("#trendGrid").innerHTML=trends.map(([locality,city,rate,growth])=>`<article class="trend-card"><h3>${esc(locality)}</h3><p>${esc(city)} · Residential</p><div class="trend-value"><strong>₹${rate.toLocaleString("en-IN")}<small>/sq.ft</small></strong><span class="trend-growth">↗ ${growth}% YoY</span></div><div class="trend-bar"><i style="width:${Math.min(96,rate/250)}%"></i></div></article>`).join(""); }
  function renderProjects(){ $("#projectTrack").innerHTML=projectData.map((project,index)=>{const fake={title:project.name,color:index};return `<article class="project-card"><div class="project-visual">${art(fake)}<span class="project-rera">✓ RERA registered</span></div><div class="project-info"><h3>${esc(project.name)}</h3><p>${esc(project.locality)}, ${esc(project.city)}</p><div class="project-meta"><span>Possession · ${esc(project.possession)}</span><strong>${project.priceText}</strong></div><button data-project="${index}">View project & brochure →</button></div></article>`;}).join(""); }
  function renderFaq(){const items=[["What should I check before buying a property?","Verify the title and ownership chain, approved building plans, RERA registration for eligible projects, the occupancy certificate for completed homes, and all dues. Have a qualified local professional review documents before you pay."],["What does RERA registration mean?","RERA is India's real estate regulatory framework. For applicable projects, registration makes key project details and timelines publicly accessible. Check the relevant state RERA portal and confirm the exact project and phase."],["What is an Occupancy Certificate (OC)?","An OC is issued by the local authority after a building is assessed for compliance with approved plans and applicable rules. Ask for the OC for a completed property and verify it with the issuing authority."],["How is stamp duty calculated?","Stamp duty and registration charges depend on the state, property value, location, and buyer category. Confirm current rates with the state registration department before budgeting."],["What should I compare when choosing a home loan?","Compare the effective interest rate, processing and other charges, reset frequency, prepayment terms, and total repayment—not only the advertised EMI. Keep room in your budget for insurance, taxes, and maintenance."]];$("#faqList").innerHTML=items.map(([question,answer],i)=>`<div class="faq-item ${i===0?"open":""}"><button class="faq-question">${esc(question)}<span>+</span></button><div class="faq-answer">${esc(answer)}</div></div>`).join(""); }
  function updateEmi(){const principal=Number($("#loanAmount").value),rate=Number($("#interestRate").value)/1200,months=Number($("#loanTenure").value)*12,emi=principal*rate*Math.pow(1+rate,months)/(Math.pow(1+rate,months)-1),total=emi*months,interest=total-principal,pct=Math.round(principal/total*100);$("#loanAmountLabel").textContent=moneyExact(principal);$("#interestLabel").textContent=Number($("#interestRate").value).toFixed(1)+"%";$("#tenureLabel").textContent=$("#loanTenure").value+" years";$("#emiValue").textContent=moneyExact(emi);$("#principalPct").textContent=pct+"%";$("#emiDonut").style.background=`conic-gradient(var(--red) 0deg ${pct*3.6}deg,#f3d9d4 ${pct*3.6}deg 360deg)`; }
  function updateBreakeven(){const years=Number($("#compareYears").value),price=10000000,down=price*.2,principal=price-down,rate=.085/12,months=years*12,emi=principal*rate*Math.pow(1+rate,240)/(Math.pow(1+rate,240)-1),buy=down+emi*months+price*.012*years,rent=38000*12*((Math.pow(1.05,years)-1)/.05),buyValue=price*Math.pow(1.055,years),netBuy=buy-buyValue+price;$("#buyCost").textContent=money(netBuy);$("#rentCost").textContent=money(rent);const pct=Math.min(90,Math.max(10,netBuy/(netBuy+rent)*100));$("#breakEvenMeter").style.width=pct+"%";$("#breakEvenNote").textContent=netBuy<rent?"Buying may cost less over this period, including estimated appreciation.":"Renting may cost less over this period; consider your plans and local market."; }
  function updateMode(mode){const mapped=mode==="New Projects"?"New Projects":mode;setState({tab:mapped,quick:"",type:"",budget:"",bhk:0});$("#typeSelect").value="";$("#budgetSelect").value="";if(mode==="New Projects"){toast("Explore featured launches below.");$("#projects").scrollIntoView({behavior:"smooth"});}}
  function toggleSaved(id){if(state.saved.includes(id))state.saved=state.saved.filter(x=>x!==id);else state.saved.unshift(id);persist();renderCards();if(!$("#drawerBackdrop").classList.contains("hidden"))openSaved();toast(state.saved.includes(id)?"Added to your shortlist":"Removed from your shortlist");}

  $$(".search-tab").forEach(button=>button.addEventListener("click",()=>updateMode(button.dataset.tab)));
  $$(".main-nav [data-mode]").forEach(button=>button.addEventListener("click",()=>updateMode(button.dataset.mode)));
  $("#cityButton").addEventListener("click",openCity);
  $("#modalClose").addEventListener("click",closeModal);
  $("#modalBackdrop").addEventListener("click",event=>{if(event.target.id==="modalBackdrop")closeModal();});
  document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeModal();$("#drawerBackdrop").classList.add("hidden");}});
  $("#modalContent").addEventListener("click",event=>{const city=event.target.closest("[data-city]");if(city){setState({city:city.dataset.city,locality:""});closeModal();return;}const action=event.target.closest("[data-action]");if(action){const item=listingById(action.dataset.id);if(!item)return;if(action.dataset.action==="contact")openContact(item);if(action.dataset.action==="visit")openVisit(item);}});
  $("#accountButton").addEventListener("click",()=>state.account?openActivity():openLogin());
  $("#savedButton").addEventListener("click",openSaved);
  $("#clearRecentlyViewed").addEventListener("click",()=>{state.recentlyViewed=[];persist();renderRecentlyViewed();toast("Recently viewed history cleared.");});
  $("#recentlyViewedList").addEventListener("click",event=>{const card=event.target.closest(".recent-card");if(card){const item=listingById(card.dataset.id);if(item)openDetail(item);}});
  $("#recentlyViewedList").addEventListener("keydown",event=>{if((event.key==="Enter"||event.key===" ")&&event.target.matches(".recent-card")){event.preventDefault();const item=listingById(event.target.dataset.id);if(item)openDetail(item);}});
  $("#drawerClose").addEventListener("click",()=>$("#drawerBackdrop").classList.add("hidden"));
  $("#drawerBackdrop").addEventListener("click",event=>{if(event.target.id==="drawerBackdrop")$("#drawerBackdrop").classList.add("hidden");});
  $("#postButton").addEventListener("click",()=>openPost(1));$("#ctaPost").addEventListener("click",()=>openPost(1));
  $("#localityInput").addEventListener("input",event=>{state.locality=event.target.value.trim();persist();renderCards();const val=event.target.value.toLowerCase();const found=(cityData[state.city]||[]).filter(([locality])=>locality.toLowerCase().includes(val)).slice(0,5);$("#suggestions").innerHTML=val?found.map(([locality])=>`<button role="option" aria-selected="false" data-suggestion="${esc(locality)}">⌖ &nbsp;${esc(locality)}, ${esc(state.city)}</button>`).join(""):"";});
  $("#localityInput").addEventListener("change",event=>{const city=cities.find(value=>value.toLowerCase()===event.target.value.trim().toLowerCase());if(city)setState({city,locality:""});});
  $("#localityInput").addEventListener("keydown",event=>{if(event.key==="ArrowDown"&&$("#suggestions").firstElementChild){event.preventDefault();$("#suggestions").firstElementChild.focus();return;}if(event.key==="Escape"){$("#suggestions").innerHTML="";return;}if(event.key==="Enter"&&$("#suggestions").firstElementChild){event.preventDefault();$("#suggestions").firstElementChild.click();return;}if(event.key==="Enter"){event.preventDefault();$("#suggestions").innerHTML="";$("#localityInput").blur();$("#searchButton").click();}});
  $("#suggestions").addEventListener("keydown",event=>{if(event.key==="Escape"){event.preventDefault();$("#suggestions").innerHTML="";$("#localityInput").focus();return;}if(event.key!=="ArrowDown"&&event.key!=="ArrowUp")return;const options=$$("#suggestions [role=option]"),index=options.indexOf(document.activeElement),next=index+(event.key==="ArrowDown"?1:-1);event.preventDefault();if(next<0)$("#localityInput").focus();else options[next%options.length].focus();});
  $("#suggestions").addEventListener("click",event=>{const button=event.target.closest("[data-suggestion]");if(button){state.locality=button.dataset.suggestion;$("#localityInput").value=state.locality;$("#suggestions").innerHTML="";persist();renderCards();}});
  $("#clearLocality").addEventListener("click",()=>{setState({locality:""});$("#localityInput").focus();});
  $("#typeSelect").addEventListener("change",event=>setState({type:event.target.value}));
  $("#furnishingFilter").addEventListener("change",event=>setState({furnishing:event.target.value}));
  $("#statusFilter").addEventListener("change",event=>setState({status:event.target.value}));
  $("#minAreaFilter").addEventListener("input",event=>setAreaBound("minArea",event.target.value));
  $("#maxAreaFilter").addEventListener("input",event=>setAreaBound("maxArea",event.target.value));
  $("#activeFilters").addEventListener("click",event=>{if(event.target.closest("[data-clear-search-filters]")){$("#resetFilters").click();return;}const chip=event.target.closest("[data-remove-filter]");if(!chip)return;const key=chip.dataset.removeFilter;setState({[key]:key==="bhk"?0:""});});
  $("#budgetSelect").addEventListener("change",event=>setState({budget:event.target.value}));
  $$(".quick-search button").forEach(button=>button.addEventListener("click",()=>setState({quick:state.quick===button.dataset.quick?"":button.dataset.quick})));
  $$("#bhkOptions button").forEach(button=>button.addEventListener("click",()=>setState({bhk:state.bhk===Number(button.dataset.bhk)?0:Number(button.dataset.bhk)})));
  $$(".view-button").forEach(button=>button.addEventListener("click",()=>setState({view:button.dataset.view})));
  $("#filterToggle").addEventListener("click",()=>{const open=$("#filterPanel").classList.toggle("open");$("#filterToggle").setAttribute("aria-expanded",String(open));});
  $("#resetFilters").addEventListener("click",()=>setState({locality:"",type:"",furnishing:"",status:"",minArea:"",maxArea:"",budget:"",bhk:0,quick:"",sort:"recommended"}));
  $("#emptyReset").addEventListener("click",()=>setState({locality:"",type:"",furnishing:"",status:"",minArea:"",maxArea:"",budget:"",bhk:0,quick:"",sort:"recommended"}));
  $("#sortSelect").addEventListener("change",event=>{state.sort=event.target.value;persist();renderCards();});
  $("#searchButton").addEventListener("click",()=>{renderCards();$("#results").scrollIntoView({behavior:"smooth"});});
  $("#propertyGrid").addEventListener("click",event=>{
    if(event.target.closest(".photo-switch"))return;
    const action=event.target.closest("[data-action]");
    if(action){event.stopPropagation();const item=listingById(action.dataset.id);if(!item)return;if(action.dataset.action==="save")toggleSaved(item.id);if(action.dataset.action==="contact")openContact(item);if(action.dataset.action==="visit")openVisit(item);return;}
    const card=event.target.closest(".property-card");if(card){const item=listingById(card.dataset.id);if(item)openDetail(item);}
  });
  $("#propertyGrid").addEventListener("keydown",event=>{if((event.key==="Enter"||event.key===" ")&&event.target.matches(".property-card")){event.preventDefault();openDetail(listingById(event.target.dataset.id));}});
  $("#propertyGrid").addEventListener("click",event=>{const switcher=event.target.closest(".photo-switch");if(switcher){event.stopPropagation();const card=switcher.closest(".property-card"),count=card.querySelector(".photo-count");const parts=count.textContent.match(/(\d+)\/(\d+)/);const next=(Number(parts[1])%Number(parts[2]))+1;count.textContent=`▧ ${next}/${parts[2]}`;card.querySelector(".property-photo svg").style.filter=`hue-rotate(${next*9}deg)`;}});
  $("#savedItems").addEventListener("click",event=>{const action=event.target.closest("[data-action=save]");if(action)toggleSaved(action.dataset.id);});
  $("#mapPins").addEventListener("click",event=>{const pin=event.target.closest(".map-pin");if(!pin)return;$$(".map-pin").forEach(x=>x.classList.toggle("highlight",x===pin));const card=$(`.property-card[data-id="${CSS.escape(pin.dataset.id)}"]`);if(card){card.scrollIntoView({behavior:"smooth",block:"center"});card.classList.add("pin-highlight");setTimeout(()=>card.classList.remove("pin-highlight"),1500);}});
  $("#compareButton").addEventListener("click",openCompare);
  $("#loanApply").addEventListener("click",()=>{state.account?openActivity():openLogin();});
  ["loanAmount","interestRate","loanTenure"].forEach(id=>$("#"+id).addEventListener("input",updateEmi));
  $("#worthForm").addEventListener("submit",event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;const city=$("#worthCity").value,locality=$("#worthLocality").value.trim(),area=Number($("#worthArea").value),rate=(cityData[city]||[]).find(([name])=>name.toLowerCase().includes(locality.toLowerCase()))?.[1]||((cityData[city]||[])[0]?.[1]||9000),typeFactor=$("#worthType").value==="House/Villa"?1.24:$("#worthType").value==="Plot"?1.08:1,bhkFactor=Number($("#worthBhk").value[0])>3?1.12:1,estimate=area*rate*typeFactor*bhkFactor;$("#worthResult").innerHTML=`Your estimated market range<strong>${money(estimate*.92)} – ${money(estimate*1.08)}</strong>Indicative rental yield: ${(2.8+rate%17/10).toFixed(1)}% · ${esc(city)} market estimate`;$("#worthResult").classList.remove("hidden");});
  $("#compareYears").addEventListener("change",updateBreakeven);
  $("#projectPrev").addEventListener("click",()=>$("#projectTrack").scrollBy({left:-300,behavior:"smooth"}));$("#projectNext").addEventListener("click",()=>$("#projectTrack").scrollBy({left:300,behavior:"smooth"}));
  $("#projectTrack").addEventListener("click",event=>{const button=event.target.closest("[data-project]");if(!button)return;const p=projectData[Number(button.dataset.project)];modal(`<span class="eyebrow">FEATURED · RERA REGISTERED</span><h2 id="modalTitle">${esc(p.name)}</h2><p>${esc(p.locality)}, ${esc(p.city)} · Possession ${esc(p.possession)}</p><div class="project-detail-art">${art({title:p.name,color:Number(button.dataset.project)},true)}</div><div class="verify-block">✓ RERA registration: ${esc(p.rera)}<br>Starting at ${esc(p.priceText)}<br>Brochure preview: residences, amenities, floor plans and project timeline.</div><form class="modal-form" id="projectLead"><label>Get the project brochure<input name="email" type="email" required placeholder="Your email address"></label><button class="red-button" type="submit">Send me the brochure</button></form>`);$("#projectLead").addEventListener("submit",event=>{event.preventDefault();if(!event.currentTarget.reportValidity())return;closeModal();toast("Brochure request saved.");});});
  $("#faqList").addEventListener("click",event=>{const button=event.target.closest(".faq-question");if(button)button.parentElement.classList.toggle("open");});
  $("#mobileMenu").addEventListener("click",()=>$(".main-nav").classList.toggle("open"));
  $$(".main-nav a").forEach(link=>link.addEventListener("click",()=>$(".main-nav").classList.remove("open")));
  $(".map-zoom").addEventListener("click",event=>{if(!event.target.matches("button"))return;const map=$(".map-art"),scale=Number(map.dataset.scale||1)*(event.target.textContent==="+"?1.12:.9);map.dataset.scale=String(Math.max(.8,Math.min(1.5,scale)));$("#mapPins").style.transform=`scale(${map.dataset.scale})`;});

  syncBudgetOptions();updateInputs();renderCards();renderTrends();renderProjects();renderFaq();updateEmi();updateBreakeven();
  $("#accountButton").textContent=state.account?"My account":"Login";
  const localityParam=new URLSearchParams(location.search).get("locality");
  if(localityParam){state.locality=localityParam;updateInputs();renderCards();}
})();
