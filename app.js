/* APEX IRON GYM — GREATER NOIDA | INTERACTIVE APPLICATION LOGIC */

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const toggleBtn = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  }

  // Indian BMI & Calorie/Protein Calculator (index.html)
  const calcForm = document.getElementById("fitnessCalcForm");
  if (calcForm) {
    calcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const weight = parseFloat(document.getElementById("calcWeight").value);
      const heightCm = parseFloat(document.getElementById("calcHeight").value);
      const age = parseInt(document.getElementById("calcAge").value, 10);
      const goal = document.getElementById("calcGoal").value;
      if (!weight || !heightCm || !age) return;

      const heightM = heightCm / 100;
      const bmi = (weight / (heightM * heightM)).toFixed(1);
      // Asian-Indian BMI cutoffs (WHO / ICMR consensus)
      let category = "Normal (Indian Standard)";
      if (bmi < 18.5) category = "Underweight";
      else if (bmi >= 23.0 && bmi < 25.0) category = "Overweight (Asian-Indian Cutoff)";
      else if (bmi >= 25.0) category = "Obese (Asian-Indian Cutoff)";

      const bmr = 10 * weight + 6.25 * heightCm - 5 * age + 5;
      let tdee = Math.round(bmr * 1.55);
      let protein = Math.round(weight * 1.8);
      if (goal === "fatloss") { tdee -= 450; protein = Math.round(weight * 2.1); }
      if (goal === "hypertrophy") { tdee += 350; protein = Math.round(weight * 2.0); }

      const out = document.getElementById("calcResult");
      out.innerHTML = `
        <div class="card" style="border-color: var(--volt); margin-top: 16px;">
          <span class="card-tag">Personalized Metric Report</span>
          <h3>BMI: ${bmi} kg/m² — ${category}</h3>
          <p style="color: var(--muted); margin-top: 6px;">
            Daily Target: <strong style="color: var(--volt);">${tdee} kcal</strong> &bull;
            Protein Target: <strong style="color: var(--amber);">${protein}g / day</strong>
          </p>
        </div>
      `;
    });
  }

  // Program & Schedule Filtering (programs.html)
  const filterBtns = document.querySelectorAll("[data-filter]");
  if (filterBtns.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.getAttribute("data-group");
        const val = btn.getAttribute("data-filter");
        document.querySelectorAll(`[data-group="${group}"]`).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        document.querySelectorAll(`[data-item-group="${group}"]`).forEach((item) => {
          const cat = item.getAttribute("data-category");
          item.style.display = (val === "all" || cat === val) ? "" : "none";
        });
      });
    });
  }

  // Zone Explorer (trainers.html)
  const zoneBtns = document.querySelectorAll("[data-zone]");
  const zoneData = {
    strength: {
      title: "Zone 01: Eleiko Powerlifting & Free-Weight Pit",
      img: "assets/zone-strength.svg",
      desc: "8 Olympic lifting platforms, calibrated Eleiko & Rogue competition plates up to 220 kg, competition combo racks, and custom dumbbells up to 60 kg.",
      specs: "Area: 6,500 sq.ft • Shock-absorbing 40mm vulcanized rubber flooring"
    },
    turf: {
      title: "Zone 02: 40-Meter Indoor Sprint & Prowler Turf",
      img: "assets/zone-turf.svg",
      desc: "High-density monofilament sprint track equipped with weighted Prowler sleds, battle ropes, yoke frames, farmer walk handles, and plyo boxes.",
      specs: "Area: 4,200 sq.ft • Laser sprint timing gates"
    },
    cardio: {
      title: "Zone 03: MetCon & Concept2 Endurance Arena",
      img: "assets/zone-cardio.svg",
      desc: "12 Concept2 RowErgs, SkiErgs, Assault AirBikes, Woodway curved slat treadmills, and live MyZone heart-rate telemetry screens.",
      specs: "Area: 4,800 sq.ft • HEPA-filtered climate control (21°C)"
    },
    recovery: {
      title: "Zone 04: Infrared Sauna & Cold Plunge Suite",
      img: "assets/zone-recovery.svg",
      desc: "Full-spectrum Cedar Infrared Sauna (65°C), 6°C Chilled Ice Bath tub, Hyperice Normatec compression boots, and sports physiotherapy bay.",
      specs: "Area: 2,500 sq.ft • Complimentary for Pro & Elite members"
    }
  };
  zoneBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      zoneBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const z = zoneData[btn.getAttribute("data-zone")];
      if (z) {
        document.getElementById("zoneTitle").textContent = z.title;
        document.getElementById("zoneImg").src = z.img;
        document.getElementById("zoneDesc").textContent = z.desc;
        document.getElementById("zoneSpecs").textContent = z.specs;
      }
    });
  });

  // Membership Billing & Student Discount Calculator (membership.html)
  const billingBtns = document.querySelectorAll("[data-billing]");
  const studentToggle = document.getElementById("studentDiscountToggle");
  let currentBilling = "monthly";

  function updatePrices() {
    const isStudent = studentToggle ? studentToggle.checked : false;
    const multiplier = currentBilling === "monthly" ? 1 : currentBilling === "quarterly" ? 0.88 : 0.75;
    const studentMult = isStudent ? 0.85 : 1;
    const suffix = currentBilling === "monthly" ? "/ mo" : currentBilling === "quarterly" ? "/ mo (billed quarterly)" : "/ mo (billed annually)";

    document.querySelectorAll("[data-base-price]").forEach((el) => {
      const base = parseFloat(el.getAttribute("data-base-price"));
      const finalPrice = Math.round((base * multiplier * studentMult) / 10) * 10;
      el.innerHTML = `₹${finalPrice.toLocaleString("en-IN")} <small>${suffix}</small>`;
    });
  }

  billingBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      billingBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentBilling = btn.getAttribute("data-billing");
      updatePrices();
    });
  });
  if (studentToggle) studentToggle.addEventListener("change", updatePrices);

  // FAQ Accordion (contact.html)
  document.querySelectorAll(".faq-q").forEach((q) => {
    q.addEventListener("click", () => {
      q.parentElement.classList.toggle("open");
    });
  });

  // Free Trial Pass Generator (contact.html)
  const trialForm = document.getElementById("trialPassForm");
  if (trialForm) {
    trialForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("trialName").value.trim();
      const phone = document.getElementById("trialPhone").value.trim();
      const goal = document.getElementById("trialGoal").value;
      const code = "APEX-GN-" + Math.floor(100000 + Math.random() * 900000);
      document.getElementById("trialPassOutput").innerHTML = `
        <div class="card featured" style="margin-top: 20px;">
          <span class="card-tag">3-Day VIP Guest Pass Activated</span>
          <h3>${name}</h3>
          <p style="color: var(--muted);">Mobile: +91 ${phone} &bull; Focus: ${goal}</p>
          <div style="margin: 14px 0; padding: 12px; background: var(--bg); border: 1px dashed var(--volt); border-radius: 8px; font-family: monospace; font-size: 1.15rem; color: var(--volt); text-align: center;">
            PASS ID: ${code}
          </div>
          <p style="font-size: 0.85rem; color: var(--muted);">Show this pass at Plot 14, Knowledge Park III reception (5:00 AM – 11:00 PM) with a valid Govt/College ID.</p>
        </div>
      `;
    });
  }
});

// Universal Booking / Checkout Modal Helpers
function openModal(title, subtitle) {
  const modal = document.getElementById("actionModal");
  if (!modal) return;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalSubtitle").textContent = subtitle;
  document.getElementById("modalStatus").innerHTML = "";
  modal.classList.add("open");
}

function closeModal() {
  const modal = document.getElementById("actionModal");
  if (modal) modal.classList.remove("open");
}

function submitModalForm(e) {
  e.preventDefault();
  const name = document.getElementById("modalUserName").value.trim();
  const phone = document.getElementById("modalUserPhone").value.trim();
  const refId = "APX-" + Math.floor(10000 + Math.random() * 90000);
  document.getElementById("modalStatus").innerHTML = `
    <div style="margin-top: 14px; padding: 12px; border-radius: 8px; background: rgba(212,255,0,0.12); border: 1px solid var(--volt); color: var(--volt); font-size: 0.9rem;">
      Confirmed for <strong>${name}</strong> (+91 ${phone}). Reference ID: <strong>${refId}</strong>. SMS sent!
    </div>
  `;
}
