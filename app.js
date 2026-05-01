const GHL_WEBHOOK_URL = "";

const pricingRows = [
  ["Foyer Area","Console Table",12000,2,"Area based",0.8,0.8,0.6],
  ["Foyer Area","Wall Paper",5000,1,"Area based",0,0,0.7],
  ["Foyer Area","Designer mirror",9000,1,"Area based",0,0,0.4],
  ["Foyer Area","False ceiling",10000,2,"Area based",0,0,0.6],
  ["Foyer Area","Wall paneling",14000,2,"Area based",0.5,0.5,0.8],
  ["Foyer Area","Shoe Unit",20000,3,"Area based",1,1,0.3],
  ["Living Room","TV Unit",55000,4,"Area based",1,1,0.5],
  ["Living Room","Sofa wall panelling",32000,3,"Area based",0.6,0.6,0.9],
  ["Living Room","False ceiling",35000,3,"Area based",0,0,0.8],
  ["Living Room","Crockery unit",45000,4,"Area based",1,1,0.5],
  ["Living Room","Puja room",18000,2,"Area based",0.8,0.8,0.8],
  ["Kitchen","Base unit",80000,5,"Area based",1,1,0.3],
  ["Kitchen","Wall unit - overhead storage",65000,5,"Area based",1,1,0.3],
  ["Kitchen","Loft",40000,4,"Area based",1,1,0.2],
  ["Kitchen","Tall unit",28000,3,"Area based",1,1,0.3],
  ["Kitchen","Rolling shutter unit",18000,3,"Area based",0.8,0.8,0.5],
  ["Kitchen","Breakfast counter",18000,2,"Area based",0.6,0.6,0.7],
  ["Kitchen","Counter top",24000,3,"Area based",0.2,0.2,0.3],
  ["Kitchen","Granite slab / Quartz / Caesar stone",25000,3,"Area based",0,0,0.2],
  ["Kitchen","Tile work - Kitchen",8000,2,"Area based",0,0,0.3],
  ["Kitchen","Accessories",29000,4,"Area based",0,0.2,0.2],
  ["Master Bedroom","Dressing Unit",22000,3,"Master bedroom",1,1,0.4],
  ["Master Bedroom","Side table",8000,1,"Master bedroom",0.8,0.8,0.2],
  ["Master Bedroom","King Size Cot with storage",55000,4,"Master bedroom",0.6,0.8,0.5],
  ["Master Bedroom","Wardrobe - sliding or swing (Floor to ceiling additional)",75000,5,"Master bedroom",1,1,0.4],
  ["Master Bedroom","TV Unit",15000,2,"Master bedroom",1,1,0.3],
  ["Master Bedroom","Study unit",15000,2,"Master bedroom",1,1,0.4],
  ["Master Bedroom","Base unit",5000,1,"Master bedroom",1,1,0.3],
  ["Master Bedroom","Overhead storage",10000,2,"Master bedroom",1,1,0.3],
  ["Master Bedroom","Bed wall highlight",15000,3,"Master bedroom",0.5,0.5,0.9],
  ["Kids Bedroom","Dressing Unit",12000,2,"Per bedroom after master",1,1,0.3],
  ["Kids Bedroom","Side table",6000,1,"Per bedroom after master",0.8,0.8,0.2],
  ["Kids Bedroom","Queen size Cot / Bunker Bed",42000,3,"Per bedroom after master",0.6,0.8,0.5],
  ["Kids Bedroom","Wardrobe - sliding or swing (Floor to ceiling additional)",55000,4,"Per bedroom after master",1,1,0.35],
  ["Kids Bedroom","TV Unit",8000,1,"Per bedroom after master",1,1,0.3],
  ["Kids Bedroom","Study unit",22000,3,"Per bedroom after master",1,1,0.5],
  ["Kids Bedroom","Base unit",5000,1,"Per bedroom after master",1,1,0.3],
  ["Kids Bedroom","Overhead storage",12000,2,"Per bedroom after master",1,1,0.3],
  ["Kids Bedroom","Bed wall highlight",13000,2,"Per bedroom after master",0.5,0.5,0.8],
  ["Utility","Base unit",28000,3,"Area based",1,1,0.2],
  ["Utility","Wall unit / Overhead storage",32000,3,"Area based",1,1,0.2],
  ["Utility","Janitor unit",15000,2,"Area based",1,1,0.2],
  ["Bathroom","Vanity base unit",42000,3,"Bathroom count",1,1,0.4],
  ["Bathroom","Overhead storage",22000,2,"Bathroom count",1,1,0.3],
  ["Bathroom","Designer LED Mirror",22000,2,"Bathroom count",0,0,0.4],
  ["Bathroom","Fixed glass partition",22000,3,"Bathroom count",0,0,0.3],
  ["Bathroom","Glass partition with door",22000,3,"Bathroom count",0,0,0.3]
].map(([area, item, base, grade, driver, finish, material, design]) => ({ area, item, base, grade, driver, finish, material, design }));

const finishMultipliers = {
  "Laminate Finish - Basic": 1,
  "Membrane Finish - Moderate": 1.12,
  "Premium Acrylic finish 2 MM Thickness": 1.22,
  "Duco Paint / PU Finish - Premium": 1.32,
  "Veneer Finish - Premium": 1.38
};

const materialMultipliers = {
  "Basic - 5 year": 1,
  "Moderate - 10 year": 1.1,
  "Premium - 15 years": 1.22,
  "Luxury - Lifetime warranty": 1.4
};

const designStyles = {
  western: {
    "Mediterranean Modern": 0.08,
    "Mid-Century Modern": 0.07,
    "Minimalist Modern": 0.04,
    "Scandinavian": 0.05,
    "Wabi-Sabi": 0.06,
    "Biophilic Design": 0.09,
    "Modern Rustic": 0.08
  },
  indian: {
    "Modern Indian Fusion": 0.07,
    "Indian Traditional": 0.1,
    "Indian Bohemian": 0.08,
    "Wabi-Sabi - Indian": 0.07,
    "Grandmacore - Indian": 0.09
  },
  combo: 0.085
};

const propertyMultipliers = {
  "Apartment": 1,
  "Gated Community": 1.03,
  "Builder community": 1.01,
  "Independent house": 1.08
};

const paintingPackages = {
  "Basic ₹40K": 40000,
  "Moderate ₹50K": 50000,
  "Premium ₹60K": 60000
};

const rooms = [...new Set(pricingRows.map((row) => row.area))];
const state = {
  area: 1100,
  property: "Apartment",
  bhk: 2,
  activeRoom: "Foyer Area",
  bathrooms: 2,
  finish: "Laminate Finish - Basic",
  material: "Basic - 5 year",
  design: "",
  paintingTier: "Basic ₹40K",
  mep: { painting: true, electrical: true, plumbing: true },
  selected: {}
};

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const el = (id) => document.getElementById(id);

function init() {
  restoreSession();
  renderChoices("propertyType", Object.keys(propertyMultipliers), state.property, (value) => {
    state.property = value;
    persistAndUpdate();
  });
  renderChoices("bhkType", [1, 2, 3, 4, 5].map((n) => `${n} BHK`), `${state.bhk} BHK`, (value) => {
    state.bhk = Number.parseInt(value, 10);
    persistAndUpdate();
  });
  renderChoices("materialType", Object.keys(materialMultipliers), state.material, (value) => {
    state.material = value;
    persistAndUpdate();
  });
  renderChoices("paintingTier", Object.keys(paintingPackages), state.paintingTier, (value) => {
    state.paintingTier = value;
    persistAndUpdate();
  });
  renderFinishSelect();
  renderRoomTabs();
  renderProducts();
  renderStyles("westernStyles", designStyles.western);
  renderStyles("indianStyles", designStyles.indian);
  bindEvents();
  updateUI();
}

function renderChoices(targetId, values, activeValue, onClick) {
  el(targetId).innerHTML = values.map((value) => (
    `<button type="button" class="choice-btn ${value === activeValue ? "active" : ""}" data-value="${escapeHtml(value)}">${escapeHtml(value)}</button>`
  )).join("");
  el(targetId).querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      onClick(button.dataset.value);
      renderChoices(targetId, values, button.dataset.value, onClick);
    });
  });
}

function renderFinishSelect() {
  el("finishType").innerHTML = Object.keys(finishMultipliers).map((finish) => (
    `<option ${finish === state.finish ? "selected" : ""}>${escapeHtml(finish)}</option>`
  )).join("");
}

function renderRoomTabs() {
  el("roomTabs").innerHTML = rooms.map((room) => {
    const count = selectedInRoom(room).length;
    return `<button type="button" class="room-tab ${room === state.activeRoom ? "active" : ""}" data-room="${escapeHtml(room)}">
      <span>${roomIcon(room)} ${escapeHtml(room)}</span><span class="badge">${count}</span>
    </button>`;
  }).join("");
  el("roomTabs").querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeRoom = button.dataset.room;
      renderRoomTabs();
      renderProducts();
      updateUI();
    });
  });
}

function renderProducts() {
  const products = pricingRows.filter((row) => row.area === state.activeRoom);
  el("activeRoomName").textContent = state.activeRoom;
  el("bathroomCountWrap").classList.toggle("visible", state.activeRoom === "Bathroom");
  el("productGrid").innerHTML = products.map((row) => {
    const key = itemKey(row);
    const checked = Boolean(state.selected[key]);
    return `<label class="product-card">
      <input type="checkbox" data-key="${escapeHtml(key)}" ${checked ? "checked" : ""} />
      <div><strong>${escapeHtml(row.item)}</strong><span>${row.grade >= 4 ? "High impact" : row.grade >= 2 ? "Balanced scope" : "Light add-on"}</span></div>
    </label>`;
  }).join("");
  el("productGrid").querySelectorAll("input").forEach((input) => {
    input.addEventListener("change", () => {
      state.selected[input.dataset.key] = input.checked;
      if (!input.checked) delete state.selected[input.dataset.key];
      renderRoomTabs();
      persistAndUpdate();
    });
  });
  const allSelected = products.every((row) => state.selected[itemKey(row)]);
  el("toggleRoomItems").textContent = allSelected ? "Clear room" : "Add full room";
}

function renderStyles(targetId, styles) {
  el(targetId).innerHTML = Object.keys(styles).map((name) => (
    `<label class="style-pill"><input type="radio" name="designStyle" value="${escapeHtml(name)}" ${state.design === name ? "checked" : ""}/><span>${escapeHtml(name)}</span></label>`
  )).join("");
}

function bindEvents() {
  el("carpetArea").addEventListener("input", (event) => {
    state.area = Number(event.target.value);
    persistAndUpdate();
  });
  el("finishType").addEventListener("change", (event) => {
    state.finish = event.target.value;
    persistAndUpdate();
  });
  document.querySelectorAll("input[name='designStyle']").forEach((input) => {
    input.addEventListener("change", () => {
      state.design = input.value;
      persistAndUpdate();
    });
  });
  el("toggleRoomItems").addEventListener("click", () => {
    const products = pricingRows.filter((row) => row.area === state.activeRoom);
    const allSelected = products.every((row) => state.selected[itemKey(row)]);
    products.forEach((row) => {
      if (allSelected) delete state.selected[itemKey(row)];
      else state.selected[itemKey(row)] = true;
    });
    renderProducts();
    renderRoomTabs();
    persistAndUpdate();
  });
  el("bathroomCountWrap").querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.bathrooms = Math.max(1, Math.min(3, state.bathrooms + Number(button.dataset.count)));
      persistAndUpdate();
    });
  });
  [["mepPainting", "painting"], ["mepElectrical", "electrical"], ["mepPlumbing", "plumbing"]].forEach(([id, key]) => {
    el(id).addEventListener("change", (event) => {
      state.mep[key] = event.target.checked;
      persistAndUpdate();
    });
  });
  ["calculateBtn", "calculateBtnMobile"].forEach((id) => {
    el(id).addEventListener("click", startCalculation);
  });
  el("showLeadForm").addEventListener("click", () => {
    closeModal("resultModal");
    openModal("leadModal");
  });
  document.querySelectorAll("[data-close]").forEach((button) => {
    button.addEventListener("click", () => closeModal(button.dataset.close));
  });
  el("leadForm").addEventListener("submit", submitLead);
  document.addEventListener("mouseleave", (event) => {
    if (event.clientY <= 0) showExitPopup();
  });
  window.setTimeout(showExitPopup, 45000);
  el("closeExit").addEventListener("click", () => {
    el("exitPopup").hidden = true;
    sessionStorage.setItem("onnextExitClosed", "1");
  });
}

function persistAndUpdate() {
  sessionStorage.setItem("onnextCalculatorState", JSON.stringify(state));
  updateUI();
}

function restoreSession() {
  const saved = sessionStorage.getItem("onnextCalculatorState");
  if (!saved) return;
  try {
    Object.assign(state, JSON.parse(saved));
  } catch {
    sessionStorage.removeItem("onnextCalculatorState");
  }
}

function updateUI() {
  el("areaOutput").textContent = `${state.area} sq ft`;
  el("carpetArea").value = state.area;
  el("bathroomCount").textContent = state.bathrooms;
  el("mepPainting").checked = state.mep.painting;
  el("mepElectrical").checked = state.mep.electrical;
  el("mepPlumbing").checked = state.mep.plumbing;
  const combo = document.querySelector("input[value='Combination of both worlds']");
  if (combo) combo.checked = state.design === combo.value;
  const estimate = calculateEstimate();
  el("selectedCount").textContent = `${estimate.itemCount} item${estimate.itemCount === 1 ? "" : "s"}`;
  if (estimate.itemCount === 0) {
    el("liveAmount").textContent = "Select one area";
    el("estimateHelper").textContent = "Choose at least one main area/product to unlock your estimate.";
    el("miniBreakdown").innerHTML = "";
  } else {
    el("liveAmount").textContent = money.format(estimate.grandTotal);
    el("estimateHelper").textContent = `Likely range: ${money.format(estimate.low)} to ${money.format(estimate.high)}. GST is shown separately in the breakdown.`;
    el("miniBreakdown").innerHTML = [
      ["Interior scope", estimate.interior],
      ["MEP services", estimate.mep],
      ["GST estimate", estimate.gst]
    ].map(([label, value]) => `<div><span>${label}</span><strong>${money.format(value)}</strong></div>`).join("");
  }
}

function calculateEstimate() {
  const selectedRows = pricingRows.filter((row) => state.selected[itemKey(row)]);
  const areaFactor = Math.pow(state.area / 1100, 0.85);
  const roomFactor = Math.pow(state.area / 1100, 0.4);
  const finishMult = finishMultipliers[state.finish] || 1;
  const materialMult = materialMultipliers[state.material] || 1;
  const designUplift = Math.min(0.1, getDesignUplift());
  const propertyMult = propertyMultipliers[state.property] || 1;
  const lineItems = selectedRows.map((row) => {
    let qty = areaFactor;
    if (row.driver === "Master bedroom") qty = roomFactor;
    if (row.driver === "Per bedroom after master") qty = Math.max(0, state.bhk - 1) * roomFactor;
    if (row.driver === "Bathroom count") qty = state.bathrooms / 2;
    const cost = row.base * qty *
      (1 + (finishMult - 1) * row.finish) *
      (1 + (materialMult - 1) * row.material) *
      (1 + designUplift * row.design) *
      propertyMult;
    return { ...row, cost: Math.round(cost) };
  });
  const interior = lineItems.reduce((sum, row) => sum + row.cost, 0);
  const mep = calculateMep();
  const subtotal = interior + mep;
  const gst = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + gst;
  return {
    itemCount: selectedRows.length,
    lineItems,
    interior,
    mep,
    subtotal,
    gst,
    grandTotal,
    low: Math.round(subtotal * 0.92),
    high: Math.round(subtotal * 1.12),
    designUplift
  };
}

function calculateMep() {
  const areaScale = Math.pow(state.area / 1100, 0.85);
  let total = 0;
  if (state.mep.painting) total += (paintingPackages[state.paintingTier] || 40000) * areaScale;
  if (state.mep.electrical) total += state.area * 75;
  if (state.mep.plumbing) total += (state.bathrooms * 35000) + 20000;
  return Math.round(total);
}

function getDesignUplift() {
  if (!state.design) return 0;
  if (state.design === "Combination of both worlds") return designStyles.combo;
  return designStyles.western[state.design] || designStyles.indian[state.design] || 0;
}

function startCalculation() {
  const estimate = calculateEstimate();
  if (estimate.itemCount === 0) {
    state.activeRoom = "Kitchen";
    renderRoomTabs();
    renderProducts();
    el("calculator").scrollIntoView({ behavior: "smooth", block: "start" });
    el("estimateHelper").textContent = "Please add at least one room/product first. Kitchen, wardrobes or living room are good places to begin.";
    return;
  }
  sessionStorage.setItem("onnextEstimate", JSON.stringify(estimate));
  const messages = [
    "Collecting room-wise selections...",
    "Checking finish and material multipliers...",
    "Considering actual line-item cost drivers...",
    "Adding MEP services separately...",
    "Preparing your estimate range...",
    "Creating a clean cost story for your home..."
  ].sort(() => Math.random() - 0.5);
  let index = 0;
  el("loaderMessage").textContent = messages[index];
  openModal("loadingModal");
  const interval = window.setInterval(() => {
    index = (index + 1) % messages.length;
    el("loaderMessage").textContent = messages[index];
  }, 1400);
  const wait = 7000 + Math.floor(Math.random() * 5000);
  window.setTimeout(() => {
    window.clearInterval(interval);
    closeModal("loadingModal");
    showResult(estimate);
  }, wait);
}

function showResult(estimate) {
  el("resultRange").textContent = `${money.format(estimate.low)} - ${money.format(estimate.high)}`;
  el("resultCopy").textContent = `${estimate.itemCount} selected products across ${selectedAreas().length} area${selectedAreas().length === 1 ? "" : "s"}. Submit your details to unlock the item-wise breakdown and branded PDF.`;
  openModal("resultModal");
}

async function submitLead(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const contact = Object.fromEntries(form.entries());
  const estimate = calculateEstimate();
  const payload = {
    createdAt: new Date().toISOString(),
    contact,
    selections: {
      area: state.area,
      property: state.property,
      bhk: state.bhk,
      bathrooms: state.bathrooms,
      finish: state.finish,
      material: state.material,
      design: state.design || "No theme selected",
      paintingTier: state.paintingTier,
      mep: state.mep,
      selectedAreas: selectedAreas(),
      selectedItems: estimate.lineItems.map((item) => ({ area: item.area, item: item.item, cost: item.cost }))
    },
    estimate
  };
  const pdfBlob = createPdf(payload);
  const pdfUrl = URL.createObjectURL(pdfBlob);
  payload.pdfObjectUrl = pdfUrl;
  await saveLead(payload, pdfBlob);
  await sendWebhook(payload);
  el("downloadPdf").href = pdfUrl;
  el("downloadPdf").download = `onnext-interio-estimate-${contact.firstName || "home"}.pdf`;
  el("fullBreakdown").innerHTML = [
    ["Interior scope", estimate.interior],
    ["MEP services", estimate.mep],
    ["Subtotal", estimate.subtotal],
    ["GST @ 18%", estimate.gst],
    ["Indicative total", estimate.grandTotal]
  ].map(([label, value]) => `<div><span>${label}</span><strong>${money.format(value)}</strong></div>`).join("");
  el("downloadBox").hidden = false;
}

function createPdf(payload) {
  const estimate = payload.estimate;
  const lines = [
    "ON NEXT INTERIO",
    "Interior Design Cost Estimate",
    "",
    `Prepared for: ${payload.contact.firstName} ${payload.contact.lastName}`,
    `Phone: ${payload.contact.phone}`,
    `Email: ${payload.contact.email}`,
    `City: ${payload.contact.city}`,
    `Possession: ${payload.contact.possession}`,
    "",
    `Carpet area: ${state.area} sq ft`,
    `Property: ${state.property}`,
    `BHK: ${state.bhk} BHK`,
    `Finish: ${state.finish}`,
    `Material: ${state.material}`,
    `Design direction: ${state.design || "No theme selected"}`,
    "",
    "Estimate Summary",
    `Interior scope: ${money.format(estimate.interior)}`,
    `MEP services: ${money.format(estimate.mep)}`,
    `Subtotal: ${money.format(estimate.subtotal)}`,
    `GST @ 18%: ${money.format(estimate.gst)}`,
    `Indicative total: ${money.format(estimate.grandTotal)}`,
    `Likely range before GST variation/site changes: ${money.format(estimate.low)} - ${money.format(estimate.high)}`,
    "",
    "Selected Scope"
  ];
  estimate.lineItems.slice(0, 24).forEach((item) => {
    lines.push(`${item.area} - ${item.item}: ${money.format(item.cost)}`);
  });
  if (estimate.lineItems.length > 24) lines.push(`And ${estimate.lineItems.length - 24} more selected items.`);
  lines.push("", "Note: This is an indicative estimate. Final quotation depends on site measurements, design detailing, finish selection, hardware, taxes and project scope.");
  return makeSimplePdf(lines);
}

function makeSimplePdf(lines) {
  const pageWidth = 595;
  const pageHeight = 842;
  const escaped = lines.flatMap((line) => wrapText(line, 78)).slice(0, 58).map(escapePdfText);
  const textCommands = escaped.map((line, i) => `BT /F1 ${i < 2 ? 18 : 10} Tf 50 ${pageHeight - 60 - (i * 13)} Td (${line}) Tj ET`).join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${textCommands.length} >>\nstream\n${textCommands}\nendstream`
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function wrapText(text, max) {
  const words = String(text).split(" ");
  const lines = [];
  let line = "";
  words.forEach((word) => {
    if ((line + " " + word).trim().length > max) {
      lines.push(line);
      line = word;
    } else {
      line = `${line} ${word}`.trim();
    }
  });
  if (line) lines.push(line);
  return lines;
}

function escapePdfText(text) {
  return String(text).replace(/[₹]/g, "Rs.").replace(/[()\\]/g, "\\$&");
}

async function saveLead(payload, pdfBlob) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("OnNextInterioCalculator", 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("leads")) db.createObjectStore("leads", { keyPath: "id" });
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("leads", "readwrite");
      const store = tx.objectStore("leads");
      store.put({ id: crypto.randomUUID(), ...payload, pdfBlob });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    };
  });
}

async function sendWebhook(payload) {
  const webhookUrl = window.ONNEXT_GHL_WEBHOOK_URL || GHL_WEBHOOK_URL || localStorage.getItem("ONNEXT_GHL_WEBHOOK_URL");
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    console.warn("Webhook delivery failed", error);
  }
}

function openModal(id) {
  el(id).classList.add("visible");
  el(id).setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  el(id).classList.remove("visible");
  el(id).setAttribute("aria-hidden", "true");
}

function showExitPopup() {
  if (sessionStorage.getItem("onnextExitClosed") || sessionStorage.getItem("onnextEstimate")) return;
  if (calculateEstimate().itemCount > 0) return;
  el("exitPopup").hidden = false;
}

function itemKey(row) {
  return `${row.area}::${row.item}`;
}

function selectedInRoom(room) {
  return pricingRows.filter((row) => row.area === room && state.selected[itemKey(row)]);
}

function selectedAreas() {
  return rooms.filter((room) => selectedInRoom(room).length);
}

function roomIcon(room) {
  return {
    "Foyer Area": "⌂",
    "Living Room": "▣",
    "Kitchen": "▤",
    "Master Bedroom": "▥",
    "Kids Bedroom": "▧",
    "Utility": "▨",
    "Bathroom": "◫"
  }[room] || "□";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  }[char]));
}

init();
