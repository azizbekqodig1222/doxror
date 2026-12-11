/* =========================================================
   MEDICARE — Interactive Healthcare Platform Logic
   ========================================================= */

const DEPARTMENTS = [
  { name: "Cardiology", icon: "❤️", desc: "Preventive heart care, electrophysiology, echocardiography, and vascular interventions." },
  { name: "Neurology", icon: "🧠", desc: "Comprehensive diagnostics for migraines, stroke recovery, epilepsy, and neuromuscular care." },
  { name: "Orthopedics", icon: "🦴", desc: "Sports medicine, minimally invasive joint replacement, spine care, and rehabilitation." },
  { name: "Pediatrics", icon: "🧸", desc: "Newborn wellness, developmental screenings, immunizations, and adolescent medicine." },
  { name: "Dermatology", icon: "✨", desc: "Medical skin diagnostics, dermoscopy screenings, allergy care, and laser therapeutics." },
  { name: "Oncology", icon: "🎗️", desc: "Precision immunotherapy, hematology consultations, and multidisciplinary tumor boards." },
  { name: "Endocrinology", icon: "🧬", desc: "Diabetes management, thyroid disorders, metabolic optimization, and hormonal health." },
  { name: "Pulmonology", icon: "🫁", desc: "Asthma, sleep apnea diagnostics, pulmonary function testing, and respiratory care." }
];

// 32 Board-Certified Specialists (Fictional Directory Dataset)
const DOCTORS = [
  { id: 1, name: "Dr. Elena Vance, MD", specialty: "Cardiology", subspecialty: "Interventional Cardiology", location: "Westside Heart & Vascular", experience: 16, rating: 4.98, reviews: 312, fee: 180, availability: "Today", telehealth: true, languages: ["English", "Spanish"], education: "Johns Hopkins School of Medicine", photo: "https://randomuser.me/api/portraits/women/44.jpg", bio: "Specializes in preventive cardiovascular risk reduction, coronary imaging, and complex lipid management." },
  { id: 2, name: "Dr. Marcus Chen, MD", specialty: "Neurology", subspecialty: "Cognitive & Headache Medicine", location: "Downtown Medical Tower", experience: 14, rating: 4.95, reviews: 248, fee: 175, availability: "Today", telehealth: true, languages: ["English", "Mandarin"], education: "Stanford University School of Medicine", photo: "https://randomuser.me/api/portraits/men/32.jpg", bio: "Focuses on chronic migraine therapeutics, neuro-diagnostics, and early cognitive health preservation." },
  { id: 3, name: "Dr. Sophia Patel, MD", specialty: "Pediatrics", subspecialty: "Developmental Pediatrics", location: "Northgate Women & Children", experience: 12, rating: 4.99, reviews: 410, fee: 135, availability: "Today", telehealth: true, languages: ["English", "Hindi"], education: "Harvard Medical School", photo: "https://randomuser.me/api/portraits/women/68.jpg", bio: "Dedicated to holistic childhood wellness, preventive nutrition, and early developmental milestones." },
  { id: 4, name: "Dr. Julian Brooks, MD", specialty: "Orthopedics", subspecialty: "Sports Medicine & Knee Surgery", location: "Downtown Medical Tower", experience: 19, rating: 4.92, reviews: 289, fee: 190, availability: "Tomorrow", telehealth: false, languages: ["English"], education: "Duke University School of Medicine", photo: "https://randomuser.me/api/portraits/men/45.jpg", bio: "Former team orthopedic consultant specializing in arthroscopic ligament repair and joint preservation." },
  { id: 5, name: "Dr. Amara Okafor, MD", specialty: "Dermatology", subspecialty: "Medical & Surgical Dermatology", location: "Harborview Diagnostics", experience: 11, rating: 4.96, reviews: 276, fee: 150, availability: "Today", telehealth: true, languages: ["English", "French"], education: "Yale School of Medicine", photo: "https://randomuser.me/api/portraits/women/26.jpg", bio: "Expert in digital mole mapping, autoimmune skin disorders, and evidence-based dermatologic care." },
  { id: 6, name: "Dr. Henrik Lindqvist, MD", specialty: "Oncology", subspecialty: "Thoracic & Precision Oncology", location: "Downtown Medical Tower", experience: 21, rating: 4.97, reviews: 195, fee: 220, availability: "Tomorrow", telehealth: true, languages: ["English", "Swedish"], education: "Karolinska Institutet", photo: "https://randomuser.me/api/portraits/men/52.jpg", bio: "Leads targeted molecular oncology trials and personalized immunotherapy treatment pathways." },
  { id: 7, name: "Dr. Camille Laurent, MD", specialty: "Endocrinology", subspecialty: "Diabetes & Thyroid Care", location: "Harborview Diagnostics", experience: 13, rating: 4.94, reviews: 218, fee: 160, availability: "Today", telehealth: true, languages: ["English", "French"], education: "Columbia University Vagelos", photo: "https://randomuser.me/api/portraits/women/33.jpg", bio: "Integrates continuous glucose technology with individualized metabolic and thyroid care plans." },
  { id: 8, name: "Dr. David Alverez, MD", specialty: "Pulmonology", subspecialty: "Sleep & Respiratory Medicine", location: "Westside Heart & Vascular", experience: 15, rating: 4.91, reviews: 184, fee: 165, availability: "Today", telehealth: true, languages: ["English", "Spanish"], education: "UCSF School of Medicine", photo: "https://randomuser.me/api/portraits/men/29.jpg", bio: "Specializes in severe asthma biologics, pulmonary function diagnostics, and sleep disordered breathing." },
  { id: 9, name: "Dr. Hannah Kim, MD", specialty: "Cardiology", subspecialty: "Electrophysiology & Arrhythmias", location: "Westside Heart & Vascular", experience: 14, rating: 4.97, reviews: 230, fee: 185, availability: "Tomorrow", telehealth: true, languages: ["English", "Korean"], education: "Mayo Clinic Alix School", photo: "https://randomuser.me/api/portraits/women/50.jpg", bio: "Focuses on atrial fibrillation management, wearable rhythm monitoring, and non-invasive cardiac care." },
  { id: 10, name: "Dr. Samuel Wright, MD", specialty: "Orthopedics", subspecialty: "Spine & Minimally Invasive Surgery", location: "Downtown Medical Tower", experience: 18, rating: 4.90, reviews: 205, fee: 195, availability: "Today", telehealth: false, languages: ["English"], education: "Northwestern Feinberg", photo: "https://randomuser.me/api/portraits/men/61.jpg", bio: "Treats complex cervical and lumbar spine conditions with conservative and motion-preserving techniques." },
  { id: 11, name: "Dr. Nadia Al-Mansoor, MD", specialty: "Neurology", subspecialty: "Stroke & Neurovascular Care", location: "Westside Heart & Vascular", experience: 17, rating: 4.96, reviews: 198, fee: 180, availability: "Tomorrow", telehealth: true, languages: ["English", "Arabic"], education: "Perelman School at UPenn", photo: "https://randomuser.me/api/portraits/women/62.jpg", bio: "Specializes in cerebrovascular prevention, carotid imaging, and post-stroke neurorehabilitation." },
  { id: 12, name: "Dr. Liam O'Connor, MD", specialty: "Pediatrics", subspecialty: "Pediatric Allergy & Immunology", location: "Northgate Women & Children", experience: 10, rating: 4.93, reviews: 176, fee: 140, availability: "Today", telehealth: true, languages: ["English"], education: "Boston University School of Medicine", photo: "https://randomuser.me/api/portraits/men/19.jpg", bio: "Helps families manage childhood food allergies, eczema, and seasonal respiratory sensitivities." },
  { id: 13, name: "Dr. Priya Nair, MD", specialty: "Endocrinology", subspecialty: "Metabolic & Bone Health", location: "Northgate Women & Children", experience: 15, rating: 4.95, reviews: 211, fee: 165, availability: "Tomorrow", telehealth: true, languages: ["English", "Tamil"], education: "University of Michigan Medical", photo: "https://randomuser.me/api/portraits/women/75.jpg", bio: "Focuses on osteoporosis prevention, PCOS endocrine balance, and thyroid ultrasound diagnostics." },
  { id: 14, name: "Dr. Robert Vance-Kerr, MD", specialty: "Cardiology", subspecialty: "Heart Failure & Echocardiography", location: "Westside Heart & Vascular", experience: 22, rating: 4.94, reviews: 267, fee: 190, availability: "Today", telehealth: false, languages: ["English"], education: "Cornell Weill Medical College", photo: "https://randomuser.me/api/portraits/men/67.jpg", bio: "Senior cardiologist specializing in 3D echocardiography and longitudinal heart failure recovery." },
  { id: 15, name: "Dr. Mei-Ling Zhou, MD", specialty: "Dermatology", subspecialty: "Pediatric & Complex Dermatology", location: "Northgate Women & Children", experience: 9, rating: 4.98, reviews: 190, fee: 145, availability: "Today", telehealth: true, languages: ["English", "Mandarin"], education: "UCLA David Geffen School", photo: "https://randomuser.me/api/portraits/women/17.jpg", bio: "Provides gentle, evidence-backed dermatologic treatments for infants, teens, and adults." },
  { id: 16, name: "Dr. Victor Morales, MD", specialty: "Pulmonology", subspecialty: "Interventional Pulmonology", location: "Harborview Diagnostics", experience: 16, rating: 4.92, reviews: 154, fee: 175, availability: "Tomorrow", telehealth: false, languages: ["English", "Spanish"], education: "Baylor College of Medicine", photo: "https://randomuser.me/api/portraits/men/36.jpg", bio: "Expert in early lung nodule evaluation, bronchoscopy, and chronic bronchitis management." },
  { id: 17, name: "Dr. Claire Beaumont, MD", specialty: "Oncology", subspecialty: "Breast & Gynecologic Oncology", location: "Northgate Women & Children", experience: 17, rating: 4.99, reviews: 284, fee: 215, availability: "Today", telehealth: true, languages: ["English", "French"], education: "Memorial Sloan Kettering Fellow", photo: "https://randomuser.me/api/portraits/women/41.jpg", bio: "Champions compassionate, genomics-driven cancer care and survivorship wellness programs." },
  { id: 18, name: "Dr. Ethan Sterling, MD", specialty: "Orthopedics", subspecialty: "Shoulder & Upper Extremity", location: "Harborview Diagnostics", experience: 13, rating: 4.91, reviews: 168, fee: 180, availability: "Today", telehealth: true, languages: ["English"], education: "Washington University in St. Louis", photo: "https://randomuser.me/api/portraits/men/22.jpg", bio: "Specializes in rotator cuff reconstruction, nerve decompression, and athletic injury recovery." },
  { id: 19, name: "Dr. Zara Siddiqui, MD", specialty: "Neurology", subspecialty: "Epilepsy & Neurophysiology", location: "Downtown Medical Tower", experience: 12, rating: 4.95, reviews: 173, fee: 175, availability: "Today", telehealth: true, languages: ["English", "Urdu"], education: "NYU Grossman School of Medicine", photo: "https://randomuser.me/api/portraits/women/54.jpg", bio: "Directs outpatient EEG telemetry and personalized seizure control therapies." },
  { id: 20, name: "Dr. Benjamin Foster, MD", specialty: "Pediatrics", subspecialty: "Adolescent & Sports Pediatrics", location: "Northgate Women & Children", experience: 14, rating: 4.94, reviews: 229, fee: 135, availability: "Tomorrow", telehealth: true, languages: ["English"], education: "University of Washington", photo: "https://randomuser.me/api/portraits/men/41.jpg", bio: "Supports teen physical health, concussion recovery protocols, and preventive primary care." },
  { id: 21, name: "Dr. Ingrid Solberg, MD", specialty: "Cardiology", subspecialty: "Women's Cardiovascular Health", location: "Northgate Women & Children", experience: 15, rating: 4.98, reviews: 256, fee: 185, availability: "Today", telehealth: true, languages: ["English", "Norwegian"], education: "University of Chicago Pritzker", photo: "https://randomuser.me/api/portraits/women/29.jpg", bio: "Dedicated to microvascular heart diagnostics, pregnancy-related cardiology, and preventive wellness." },
  { id: 22, name: "Dr. Carlos Mendoza, MD", specialty: "Endocrinology", subspecialty: "Neuroendocrinology & Pituitary", location: "Downtown Medical Tower", experience: 18, rating: 4.93, reviews: 162, fee: 170, availability: "Tomorrow", telehealth: true, languages: ["English", "Spanish"], education: "Vanderbilt University School", photo: "https://randomuser.me/api/portraits/men/55.jpg", bio: "Treats complex adrenal, pituitary, and metabolic disorders with multidisciplinary coordination." },
  { id: 23, name: "Dr. Rachel Goldstein, MD", specialty: "Dermatology", subspecialty: "Mohs & Skin Cancer Surgery", location: "Downtown Medical Tower", experience: 16, rating: 4.97, reviews: 304, fee: 165, availability: "Tomorrow", telehealth: false, languages: ["English", "Hebrew"], education: "Icahn School at Mount Sinai", photo: "https://randomuser.me/api/portraits/women/65.jpg", bio: "Fellowship-trained skin cancer surgeon specializing in high-precision tissue-sparing reconstruction." },
  { id: 24, name: "Dr. Tariq Hassan, MD", specialty: "Pulmonology", subspecialty: "Critical Care & Post-COVID Recovery", location: "Downtown Medical Tower", experience: 13, rating: 4.94, reviews: 189, fee: 165, availability: "Today", telehealth: true, languages: ["English", "Arabic"], education: "Emory University School of Medicine", photo: "https://randomuser.me/api/portraits/men/14.jpg", bio: "Focuses on cardiopulmonary exercise testing, dyspnea evaluation, and long-term lung recovery." },
  { id: 25, name: "Dr. Monica Alvarez-Cruz, MD", specialty: "Oncology", subspecialty: "Hematology & Lymphoma Care", location: "Harborview Diagnostics", experience: 15, rating: 4.96, reviews: 177, fee: 210, availability: "Tomorrow", telehealth: true, languages: ["English", "Spanish"], education: "University of Pittsburgh", photo: "https://randomuser.me/api/portraits/women/37.jpg", bio: "Specializes in benign and malignant hematology, clotting disorders, and cellular therapies." },
  { id: 26, name: "Dr. Nathanial Park, MD", specialty: "Orthopedics", subspecialty: "Hip & Knee Reconstruction", location: "Westside Heart & Vascular", experience: 20, rating: 4.95, reviews: 274, fee: 195, availability: "Today", telehealth: false, languages: ["English", "Korean"], education: "Hospital for Special Surgery Fellow", photo: "https://randomuser.me/api/portraits/men/48.jpg", bio: "Performs robotic-assisted joint arthroplasty focused on rapid mobility and outpatient recovery." },
  { id: 27, name: "Dr. Evelyn Harper, MD", specialty: "Neurology", subspecialty: "Movement Disorders & Neuromuscular", location: "Harborview Diagnostics", experience: 19, rating: 4.96, reviews: 215, fee: 185, availability: "Today", telehealth: true, languages: ["English"], education: "Case Western Reserve", photo: "https://randomuser.me/api/portraits/women/58.jpg", bio: "Provides comprehensive care for tremor, neuropathy, and EMG/nerve conduction diagnostics." },
  { id: 28, name: "Dr. Gabriel Laurent, MD", specialty: "Cardiology", subspecialty: "Preventive Lipidology & Hypertension", location: "Harborview Diagnostics", experience: 11, rating: 4.92, reviews: 164, fee: 170, availability: "Today", telehealth: true, languages: ["English", "French"], education: "McGill University Faculty of Medicine", photo: "https://randomuser.me/api/portraits/men/25.jpg", bio: "Combines advanced biomarker profiling with sustainable lifestyle and pharmacologic heart protection." },
  { id: 29, name: "Dr. Aisha Rahman, MD", specialty: "Pediatrics", subspecialty: "Neonatal Follow-Up & Primary Care", location: "Northgate Women & Children", experience: 13, rating: 4.98, reviews: 295, fee: 135, availability: "Today", telehealth: true, languages: ["English", "Bengali"], education: "Children's Hospital of Philadelphia Fellow", photo: "https://randomuser.me/api/portraits/women/12.jpg", bio: "Guides new parents through infancy, nutrition, sleep milestones, and preventive pediatric medicine." },
  { id: 30, name: "Dr. Owen Gallagher, MD", specialty: "Dermatology", subspecialty: "Immunodermatology & Psoriasis", location: "Westside Heart & Vascular", experience: 14, rating: 4.93, reviews: 181, fee: 155, availability: "Tomorrow", telehealth: true, languages: ["English"], education: "University of Virginia", photo: "https://randomuser.me/api/portraits/men/39.jpg", bio: "Specializes in biologic therapies for chronic eczema, psoriasis, and complex inflammatory skin diseases." },
  { id: 31, name: "Dr. Victoria Lin, MD", specialty: "Endocrinology", subspecialty: "Thyroid Oncology & Metabolism", location: "Westside Heart & Vascular", experience: 12, rating: 4.95, reviews: 172, fee: 165, availability: "Today", telehealth: true, languages: ["English", "Cantonese"], education: "UC San Diego School of Medicine", photo: "https://randomuser.me/api/portraits/women/21.jpg", bio: "Performs point-of-care thyroid biopsies and tailored hormone replacement management." },
  { id: 32, name: "Dr. Desmond Boateng, MD", specialty: "Pulmonology", subspecialty: "Asthma & Interstitial Lung Disease", location: "Northgate Women & Children", experience: 17, rating: 4.97, reviews: 209, fee: 170, availability: "Today", telehealth: true, languages: ["English"], education: "University of North Carolina", photo: "https://randomuser.me/api/portraits/men/58.jpg", bio: "Dedicated to precision respiratory care, allergy-triggered asthma, and diagnostic bronchoscopy." }
];

const CLINIC_LOCATIONS = [
  {
    name: "Downtown Medical Tower",
    address: "450 Meridian Ave, Suite 100, Metro Center",
    hours: "Mon–Sun: 7:00 AM – 10:00 PM",
    phone: "(800) 555-0110",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=800&q=80",
    features: ["3T MRI & CT", "24/7 Urgent Triage", "On-Site Pharmacy", "Valet Parking"]
  },
  {
    name: "Westside Heart & Vascular",
    address: "1180 Westlake Blvd, Westside District",
    hours: "Mon–Sat: 7:30 AM – 8:00 PM",
    phone: "(800) 555-0124",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
    features: ["Cardiac Cath Lab", "Echocardiography", "Sleep Lab", "Rehab Gym"]
  },
  {
    name: "Northgate Women & Children",
    address: "890 Northgate Pkwy, Northgate",
    hours: "Mon–Sat: 8:00 AM – 7:30 PM",
    phone: "(800) 555-0138",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
    features: ["Pediatric Wing", "Lactation Suite", "Sensory-Friendly Rooms", "Express Lab"]
  },
  {
    name: "Harborview Diagnostics",
    address: "220 Harborfront Way, East Bay",
    hours: "Mon–Fri: 7:00 AM – 7:00 PM",
    phone: "(800) 555-0156",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=800&q=80",
    features: ["Rapid Bloodwork", "Dermatology Laser Suite", "Telehealth Pods", "Waterfront Transit"]
  }
];

const FAQS = [
  {
    q: "How do I book or reschedule an appointment on MEDICARE?",
    a: "Click 'Book Appointment' on any specialist card or use the top navigation button. Select your consultation format (In-Clinic or Telehealth Video), date, and time slot. In this interactive demo, confirmed bookings immediately appear in the Patient Dashboard where you can cancel or review details."
  },
  {
    q: "Which insurance plans are accepted across MEDICARE clinics?",
    a: "MEDICARE accepts most major PPO, EPO, and HMO plans including BlueCross BlueShield, Aetna, Cigna, UnitedHealthcare, and Medicare Advantage. Self-pay transparent pricing is also listed directly on every specialist profile."
  },
  {
    q: "How do Telehealth Video consultations work?",
    a: "Specialists marked 'Telehealth Ready' offer encrypted HD video visits directly through your Patient Dashboard. You will receive a digital check-in link 15 minutes prior to your scheduled time, and e-prescriptions are routed directly to your preferred pharmacy."
  },
  {
    q: "Can I access my lab results and prescriptions online?",
    a: "Yes. Navigate to the 'Patient Portal Demo' section on this page to explore how fictional demo patient Alex Morgan views biometric vitals, lab panels, upcoming visits, and prescription refill requests."
  },
  {
    q: "What should I bring to my first in-clinic consultation?",
    a: "Please bring a valid photo ID, your insurance card, a list of current medications, and any prior imaging or lab reports. Arriving 10 minutes early helps complete biometric check-in smoothly."
  }
];

// Application State
const state = {
  showAllDoctors: false,
  selectedTimeSlot: "09:30 AM",
  appointments: [
    {
      id: "MC-9041",
      doctorId: 1,
      doctorName: "Dr. Elena Vance, MD",
      specialty: "Cardiology",
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
      location: "Westside Heart & Vascular",
      type: "In-Clinic Visit",
      date: "2026-12-16",
      time: "10:30 AM",
      status: "Confirmed"
    },
    {
      id: "MC-8974",
      doctorId: 2,
      doctorName: "Dr. Marcus Chen, MD",
      specialty: "Neurology",
      photo: "https://randomuser.me/api/portraits/men/32.jpg",
      location: "Downtown Medical Tower",
      type: "Telehealth Video",
      date: "2026-12-22",
      time: "02:15 PM",
      status: "Confirmed"
    }
  ]
};

// =========================================================
// Initialization
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  renderDepartments();
  populateSpecialtyDropdown();
  renderDoctors();
  renderLocations();
  renderDashboardAppointments();
  renderFAQs();
  setupBookingModalDefaults();
  bindEvents();
  initScrollReveal();
});

// =========================================================
// Theme Management (Dark / Light Mode)
// =========================================================
function initTheme() {
  const savedTheme = localStorage.getItem("medicare-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = savedTheme || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("medicare-theme", next);
  showToast(`Switched to ${next.charAt(0).toUpperCase() + next.slice(1)} Mode`);
}

// =========================================================
// Render Departments
// =========================================================
function renderDepartments() {
  const grid = document.getElementById("departmentsGrid");
  grid.innerHTML = DEPARTMENTS.map((dept) => {
    const count = DOCTORS.filter((d) => d.specialty === dept.name).length;
    return `
      <article class="dept-card reveal" data-dept="${dept.name}" tabindex="0" role="button" aria-label="Filter by ${dept.name}">
        <div class="dept-icon" aria-hidden="true">${dept.icon}</div>
        <h3>${dept.name}</h3>
        <p>${dept.desc}</p>
        <div class="dept-meta">
          <span>${count} Specialists</span>
          <span>Explore →</span>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll(".dept-card").forEach((card) => {
    const activate = () => {
      const dept = card.dataset.dept;
      document.getElementById("specialtyFilter").value = dept;
      state.showAllDoctors = true;
      renderDoctors();
      document.getElementById("doctors").scrollIntoView({ behavior: "smooth" });
    };
    card.addEventListener("click", activate);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });
}

// =========================================================
// Doctors Directory: Filtering, Sorting & Rendering
// =========================================================
function populateSpecialtyDropdown() {
  const select = document.getElementById("specialtyFilter");
  DEPARTMENTS.forEach((d) => {
    const opt = document.createElement("option");
    opt.value = d.name;
    opt.textContent = d.name;
    select.appendChild(opt);
  });
}

function getFilteredDoctors() {
  const query = document.getElementById("doctorSearchInput").value.trim().toLowerCase();
  const specialty = document.getElementById("specialtyFilter").value;
  const location = document.getElementById("locationFilter").value;
  const availability = document.getElementById("availabilityFilter").value;
  const sortBy = document.getElementById("sortFilter").value;

  let filtered = DOCTORS.filter((doc) => {
    const matchesQuery =
      !query ||
      doc.name.toLowerCase().includes(query) ||
      doc.specialty.toLowerCase().includes(query) ||
      doc.subspecialty.toLowerCase().includes(query) ||
      doc.languages.some((l) => l.toLowerCase().includes(query));

    const matchesSpecialty = specialty === "all" || doc.specialty === specialty;
    const matchesLocation = location === "all" || doc.location === location;
    const matchesAvailability =
      availability === "all" ||
      (availability === "Telehealth" ? doc.telehealth : doc.availability === availability);

    return matchesQuery && matchesSpecialty && matchesLocation && matchesAvailability;
  });

  if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "experience") {
    filtered.sort((a, b) => b.experience - a.experience);
  } else if (sortBy === "fee-low") {
    filtered.sort((a, b) => a.fee - b.fee);
  }

  return filtered;
}

function renderDoctors() {
  const grid = document.getElementById("doctorsGrid");
  const emptyState = document.getElementById("doctorsEmptyState");
  const countLabel = document.getElementById("doctorCountLabel");
  const toggleBtn = document.getElementById("toggleShowAllBtn");
  const activeBadge = document.getElementById("activeFilterBadge");

  const filtered = getFilteredDoctors();
  const isFiltered =
    document.getElementById("doctorSearchInput").value.trim() !== "" ||
    document.getElementById("specialtyFilter").value !== "all" ||
    document.getElementById("locationFilter").value !== "all" ||
    document.getElementById("availabilityFilter").value !== "all";

  if (isFiltered) {
    activeBadge.textContent = "Filters Active";
    activeBadge.classList.remove("hidden");
  } else {
    activeBadge.classList.add("hidden");
  }

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    countLabel.textContent = "Showing 0 specialists";
    toggleBtn.classList.add("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  const limit = state.showAllDoctors || isFiltered ? filtered.length : 8;
  const visibleDoctors = filtered.slice(0, limit);

  countLabel.textContent = `Showing ${visibleDoctors.length} of ${filtered.length} specialists`;

  if (!isFiltered && filtered.length > 8) {
    toggleBtn.classList.remove("hidden");
    toggleBtn.textContent = state.showAllDoctors
      ? "Show Compact View (Top 8)"
      : `Show All ${filtered.length} Doctors`;
  } else {
    toggleBtn.classList.add("hidden");
  }

  grid.innerHTML = visibleDoctors.map((doc) => `
    <article class="doctor-card">
      <div class="doc-card-top">
        <img src="${doc.photo}" alt="${doc.name}" class="doc-avatar" loading="lazy" />
        <div>
          <span class="doc-badge">${doc.specialty}</span>
          <h3>${doc.name}</h3>
          <p class="doc-subspecialty">${doc.subspecialty}</p>
        </div>
      </div>
      <div class="doc-card-body">
        <div class="doc-stats-row">
          <span class="doc-rating">★ ${doc.rating.toFixed(2)} <small>(${doc.reviews})</small></span>
          <span>${doc.experience} yrs exp.</span>
          <span>$${doc.fee}</span>
        </div>
        <div>📍 ${doc.location}</div>
        <div class="doc-avail">
          ● Next Slot: ${doc.availability} ${doc.telehealth ? "• Telehealth" : ""}
        </div>
      </div>
      <div class="doc-card-actions">
        <button type="button" class="btn btn-outline btn-sm" data-profile-id="${doc.id}">View Profile</button>
        <button type="button" class="btn btn-primary btn-sm" data-book-id="${doc.id}">Book Visit</button>
      </div>
    </article>
  `).join("");
}

// =========================================================
// Render Clinic Locations
// =========================================================
function renderLocations() {
  const grid = document.getElementById("locationsGrid");
  grid.innerHTML = CLINIC_LOCATIONS.map((loc) => `
    <article class="location-card reveal">
      <img src="${loc.image}" alt="${loc.name}" class="location-img" loading="lazy" />
      <div class="location-body">
        <span class="location-hours">${loc.hours}</span>
        <h3>${loc.name}</h3>
        <p>${loc.address}</p>
        <p><strong>Direct Desk:</strong> ${loc.phone}</p>
        <div class="location-tags">
          ${loc.features.map((f) => `<span>${f}</span>`).join("")}
        </div>
        <button type="button" class="btn btn-outline btn-sm" style="margin-top: 0.75rem;" data-filter-loc="${loc.name}">
          View Doctors at Campus
        </button>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-filter-loc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("locationFilter").value = btn.dataset.filterLoc;
      state.showAllDoctors = true;
      renderDoctors();
      document.getElementById("doctors").scrollIntoView({ behavior: "smooth" });
    });
  });
}

// =========================================================
// Patient Dashboard Demo
// =========================================================
function renderDashboardAppointments() {
  const container = document.getElementById("dashboardAppointmentsList");
  const countBadge = document.getElementById("dashApptCount");
  countBadge.textContent = state.appointments.length;

  if (state.appointments.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h4>No Scheduled Demo Visits</h4>
        <p>Book a consultation with any specialist to test live dashboard syncing.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.appointments.map((appt) => `
    <div class="appt-item">
      <div class="appt-item-main">
        <img src="${appt.photo}" alt="${appt.doctorName}" />
        <div>
          <h4>${appt.doctorName} <small style="color:var(--primary);font-weight:600;">(${appt.specialty})</small></h4>
          <p>📅 ${formatReadableDate(appt.date)} at <strong>${appt.time}</strong> • ${appt.type}</p>
          <p>📍 ${appt.location} • Ref #${appt.id}</p>
        </div>
      </div>
      <div class="appt-actions">
        <span class="appt-status">${appt.status}</span>
        <button type="button" class="btn btn-ghost btn-sm" data-cancel-appt="${appt.id}">Cancel</button>
      </div>
    </div>
  `).join("");
}

function formatReadableDate(dateStr) {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

// =========================================================
// FAQ Section
// =========================================================
function renderFAQs() {
  const list = document.getElementById("faqList");
  list.innerHTML = FAQS.map((item, idx) => `
    <div class="faq-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="faq-question" aria-expanded="${idx === 0}">
        <span>${item.q}</span>
        <span class="faq-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="faq-answer">
        <p>${item.a}</p>
      </div>
    </div>
  `).join("");

  list.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.parentElement;
      const isOpen = parent.classList.contains("open");
      list.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        parent.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

// =========================================================
// Modals: Doctor Profile & Appointment Booking
// =========================================================
function openDoctorProfile(doctorId) {
  const doc = DOCTORS.find((d) => d.id === Number(doctorId));
  if (!doc) return;

  const body = document.getElementById("profileModalBody");
  body.innerHTML = `
    <div class="profile-header">
      <img src="${doc.photo}" alt="${doc.name}" />
      <div>
        <span class="doc-badge">${doc.specialty}</span>
        <h3 id="profileModalTitle">${doc.name}</h3>
        <p style="color:var(--text-secondary);font-size:0.9rem;">${doc.subspecialty}</p>
        <p style="color:#f59e0b;font-weight:700;font-size:0.88rem;margin-top:0.25rem;">
          ★ ${doc.rating.toFixed(2)} (${doc.reviews} verified reviews)
        </p>
      </div>
    </div>

    <p style="font-size:0.93rem;color:var(--text-secondary);">${doc.bio}</p>

    <div class="profile-grid">
      <div class="profile-box">
        <span>Medical Education</span>
        <strong>${doc.education}</strong>
      </div>
      <div class="profile-box">
        <span>Primary Campus</span>
        <strong>${doc.location}</strong>
      </div>
      <div class="profile-box">
        <span>Clinical Experience</span>
        <strong>${doc.experience}+ Years Board Certified</strong>
      </div>
      <div class="profile-box">
        <span>Consultation Fee & Modes</span>
        <strong>$${doc.fee} • ${doc.telehealth ? "In-Clinic & Telehealth" : "In-Clinic Only"}</strong>
      </div>
    </div>

    <div style="display:flex;gap:0.75rem;justify-content:flex-end;">
      <button type="button" class="btn btn-outline" data-close-modal="profileModal">Close</button>
      <button type="button" class="btn btn-primary" id="profileBookNowBtn" data-doc-id="${doc.id}">
        Book Appointment with ${doc.name.split(",")[0]}
      </button>
    </div>
  `;

  openModal("profileModal");

  document.getElementById("profileBookNowBtn").addEventListener("click", () => {
    closeModal("profileModal");
    openBookingModal(doc.id);
  });
}

function setupBookingModalDefaults() {
  const select = document.getElementById("bookingDoctorSelect");
  select.innerHTML = DOCTORS.map(
    (d) => `<option value="${d.id}">${d.name} — ${d.specialty} ($${d.fee})</option>`
  ).join("");

  const dateInput = document.getElementById("bookingDateInput");
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const iso = tomorrow.toISOString().split("T")[0];
  dateInput.min = iso;
  dateInput.value = iso;
}

function openBookingModal(doctorId = 1) {
  document.getElementById("bookingFormView").classList.remove("hidden");
  document.getElementById("bookingConfirmationView").classList.add("hidden");
  document.getElementById("bookingDoctorSelect").value = String(doctorId);
  openModal("bookingModal");
}

function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
  document.body.style.overflow = "";
}

// =========================================================
// Event Listeners
// =========================================================
function bindEvents() {
  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);

  // Mobile nav toggle
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  mobileBtn.addEventListener("click", () => {
    const expanded = mainNav.classList.toggle("open");
    mobileBtn.setAttribute("aria-expanded", String(expanded));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mainNav.classList.remove("open"));
  });

  // Hero quick search
  document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("heroQuery").value;
    const loc = document.getElementById("heroLocation").value;
    document.getElementById("doctorSearchInput").value = q;
    document.getElementById("locationFilter").value = loc;
    state.showAllDoctors = true;
    renderDoctors();
    document.getElementById("doctors").scrollIntoView({ behavior: "smooth" });
  });

  // Directory live filters
  ["doctorSearchInput", "specialtyFilter", "locationFilter", "availabilityFilter", "sortFilter"].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener(id === "doctorSearchInput" ? "input" : "change", renderDoctors);
  });

  // Reset filters
  const resetAll = () => {
    document.getElementById("doctorSearchInput").value = "";
    document.getElementById("specialtyFilter").value = "all";
    document.getElementById("locationFilter").value = "all";
    document.getElementById("availabilityFilter").value = "all";
    document.getElementById("sortFilter").value = "recommended";
    state.showAllDoctors = false;
    renderDoctors();
  };

  document.getElementById("resetFiltersBtn").addEventListener("click", resetAll);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAll);

  // Show all / compact toggle
  document.getElementById("toggleShowAllBtn").addEventListener("click", () => {
    state.showAllDoctors = !state.showAllDoctors;
    renderDoctors();
  });

  // Delegate Doctor Card clicks (Profile & Book)
  document.getElementById("doctorsGrid").addEventListener("click", (e) => {
    const profileBtn = e.target.closest("[data-profile-id]");
    const bookBtn = e.target.closest("[data-book-id]");
    if (profileBtn) openDoctorProfile(profileBtn.dataset.profileId);
    if (bookBtn) openBookingModal(bookBtn.dataset.bookId);
  });

  // Header & Dashboard booking triggers
  document.getElementById("headerBookBtn").addEventListener("click", () => openBookingModal(1));
  document.getElementById("dashNewApptBtn").addEventListener("click", () => openBookingModal(1));

  // Time slot selection
  document.getElementById("timeSlotsGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".slot-btn");
    if (!btn) return;
    document.querySelectorAll(".slot-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.selectedTimeSlot = btn.dataset.time;
  });

  // Booking form submission
  document.getElementById("appointmentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const docId = Number(document.getElementById("bookingDoctorSelect").value);
    const doc = DOCTORS.find((d) => d.id === docId) || DOCTORS[0];
    const visitType = document.getElementById("visitTypeSelect").value;
    const date = document.getElementById("bookingDateInput").value;
    const patientName = document.getElementById("patientNameInput").value.trim();

    const newAppt = {
      id: "MC-" + Math.floor(1000 + Math.random() * 9000),
      doctorId: doc.id,
      doctorName: doc.name,
      specialty: doc.specialty,
      photo: doc.photo,
      location: doc.location,
      type: visitType,
      date: date,
      time: state.selectedTimeSlot,
      status: "Confirmed (Demo)"
    };

    state.appointments.unshift(newAppt);
    renderDashboardAppointments();

    document.getElementById("confirmReceipt").innerHTML = `
      <div class="receipt-row"><span>Confirmation ID</span><strong>#${newAppt.id}</strong></div>
      <div class="receipt-row"><span>Patient (Demo)</span><strong>${patientName}</strong></div>
      <div class="receipt-row"><span>Specialist</span><strong>${doc.name}</strong></div>
      <div class="receipt-row"><span>Department</span><strong>${doc.specialty}</strong></div>
      <div class="receipt-row"><span>Date & Time</span><strong>${formatReadableDate(date)} • ${state.selectedTimeSlot}</strong></div>
      <div class="receipt-row"><span>Location / Mode</span><strong>${visitType} (${doc.location})</strong></div>
    `;

    document.getElementById("bookingFormView").classList.add("hidden");
    document.getElementById("bookingConfirmationView").classList.remove("hidden");
    showToast("Demo appointment confirmed and added to dashboard!");
  });

  document.getElementById("viewInDashboardBtn").addEventListener("click", () => {
    closeModal("bookingModal");
    document.getElementById("dashboard").scrollIntoView({ behavior: "smooth" });
  });

  // Dashboard tabs
  document.querySelectorAll(".dash-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".dash-tab").forEach((t) => t.classList.remove("active"));
      document.querySelectorAll(".dash-panel").forEach((p) => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`panel-${tab.dataset.tab}`).classList.add("active");
    });
  });

  // Dashboard appointment cancel & prescription refill
  document.getElementById("dashboardAppointmentsList").addEventListener("click", (e) => {
    const cancelBtn = e.target.closest("[data-cancel-appt]");
    if (!cancelBtn) return;
    const id = cancelBtn.dataset.cancelAppt;
    state.appointments = state.appointments.filter((a) => a.id !== id);
    renderDashboardAppointments();
    showToast(`Demo appointment #${id} cancelled.`);
  });

  document.querySelectorAll(".rx-refill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.textContent = "Refill Requested ✓";
      btn.disabled = true;
      showToast(`Simulated refill sent for ${btn.dataset.rx}`);
    });
  });

  // Footer department jump links
  document.querySelectorAll("[data-dept-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("specialtyFilter").value = link.dataset.deptJump;
      state.showAllDoctors = true;
      renderDoctors();
    });
  });

  // Close modal listeners
  document.addEventListener("click", (e) => {
    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) closeModal(closeBtn.dataset.closeModal);
    if (e.target.classList.contains("modal-backdrop")) closeModal(e.target.id);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal("profileModal");
      closeModal("bookingModal");
    }
  });
}

// =========================================================
// Toast & Scroll Reveal Utilities
// =========================================================
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toastNotification");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}    