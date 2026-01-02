











const HOME_GALLERY_LIMIT = 8;
const galleryRow = document.getElementById("galleryRow");

if (galleryRow) {
  const isGalleryPage = window.location.pathname.includes("gallery.html");

  // Correct JSON path
  const jsonPath = isGalleryPage
    ? "../data/gallery.json"
    : "data/gallery.json";

  fetch(jsonPath)
    .then(res => {
      if (!res.ok) throw new Error("JSON not found");
      return res.json();
    })
    .then(data => {
      let images = data.gallery;

      if (!isGalleryPage) {
        images = images.slice(0, HOME_GALLERY_LIMIT);
      }

      images.forEach(item => {
        const col = document.createElement("div");
        col.className = "col";

        // Fix image path for gallery.html
        const imgSrc = isGalleryPage
          ? `../${item.src}`
          : item.src;

        col.innerHTML = `
          <div class="gallery-item">
            <img src="${imgSrc}" alt="${item.alt}" class="img-fluid" loading="lazy">
          </div>
        `;

        galleryRow.appendChild(col);
      });
    })
    .catch(err => {
      console.error("Gallery error:", err);
    });
}




// RUN ONLY ON service-details.html
if (document.getElementById("serviceList")) {

  const params = new URLSearchParams(window.location.search);
  const serviceKey = params.get("service");

  // IMPORTANT: correct path
  fetch("../data/services.json")
    .then(res => res.json())
    .then(data => {

      const service = data[serviceKey];
      if (!service) return;

      document.getElementById("serviceTitle").textContent = service.title;
      document.getElementById("serviceDesc").textContent = service.description;

      const list = document.getElementById("serviceList");

      service.services.forEach(item => {
        const div = document.createElement("div");
        div.className = "service-item";

        div.innerHTML = `
          <img src="${item.image}" alt="${item.name}">
          <div class="info">
            <h3>${item.name}</h3>
            <p>${item.details}</p>
            <strong>${item.price}</strong>

            <button class="book-btn"
              data-service="${service.title}"
              data-sub="${item.name}">
              Book This Service
            </button>
          </div>
        `;

        list.appendChild(div);
      });
    });
}





// BOOK BUTTON → REDIRECT TO INDEX
// document.addEventListener("click", e => {
//   if (e.target.classList.contains("book-btn")) {

//     const service = encodeURIComponent(e.target.dataset.service);
//     const sub = encodeURIComponent(e.target.dataset.sub);

//     window.location.href =
//       `../index.html?service=${service}&sub=${sub}#contact`;
//   }
// });





document.addEventListener("click", function (e) {
  const btn = e.target.closest(".service-item .book-btn");
  if (!btn) return;

  const service = btn.dataset.service;
  const sub = btn.dataset.sub;

  window.location.href =
    `../index.html?service=${encodeURIComponent(service)}&sub=${encodeURIComponent(sub)}#contact`;
});







// PREFILL FORM ON INDEX.HTML
if (document.querySelector("#contact")) {

  const params = new URLSearchParams(window.location.search);
  const service = params.get("service");
  const sub = params.get("sub");

  const select = document.querySelector("#contact select");
  const textarea = document.querySelector("#contact textarea");

  if (service && select) {
    select.value = service;
  }

  if (sub && textarea) {
    textarea.value = `I want to book: ${sub}`;
  }

}






// const form = document.getElementById("contactForm");

// form.addEventListener("submit", async function (e) {
//   e.preventDefault();

//   const data = {
//     name: document.getElementById("name").value,
//     phone: document.getElementById("phone").value,
//     email: document.getElementById("email").value,
//     service: document.getElementById("service").value,
//     message: document.getElementById("message").value
//   };

//   const response = await fetch(
//     "https://script.google.com/macros/s/AKfycbwYWcNnDBKltQ8uPxixiPqfQDjWnSUvZim1ZQiuen6uhsy0ZZ1B6b0FShL1vtcbM1PBuw/exec",
//     {
//       method: "POST",
//       body: JSON.stringify(data)
//     }
//   );

//   if (response.ok) {
//     alert("Booking successful! Confirmation sent.");
//     form.reset();
//   } else {
//     alert("Something went wrong!");
//   }
// });


  const dateSelect = document.getElementById("date");
  const timeSelect = document.getElementById("time");

  // Generate next 7 days
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(today.getDate() + i);

    const option = document.createElement("option");
    option.value = d.toISOString().split("T")[0];
    option.textContent = d.toDateString();

    dateSelect.appendChild(option);
  }

  // Time slots
  const times = [
    "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM",
    "4:00 PM", "5:00 PM", "6:00 PM",
    "7:00 PM"
  ];

  times.forEach(time => {
    const opt = document.createElement("option");
    opt.value = time;
    opt.textContent = time;
    timeSelect.appendChild(opt);
  });



const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  statusText.style.display = "block";
  statusText.textContent = "Sending your booking...";
  statusText.className = "form-status";

  const data = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    email: document.getElementById("email").value,
    service: document.getElementById("service").value,
    sub: document.getElementById("subService").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    message: document.getElementById("message").value
  };

  try {
    const res = await fetch("https://script.google.com/macros/s/AKfycbwJCyWsSKdQgUXNsV0O-x1zmbUEii-TmV134uoh6sqRnGcoZP4un5Jj13R6ckBtcP_6/exec", {
      method: "POST",
      body: JSON.stringify(data)
    });

    if (res.ok) {
      statusText.textContent =
        "✅ Booking confirmed! Confirmation sent to your email.";
      statusText.classList.add("success");
      form.reset();
    } else {
      throw new Error();
    }
  } catch (err) {
    statusText.textContent =
      "❌ Failed to submit. Please try again.";
    statusText.classList.add("error");
  }
});





const serviceSelect = document.getElementById("service");
const subServiceSelect = document.getElementById("subService");

const subServices = {
  hair: [
    "Haircut & Styling",
    "Hair Spa",
    "Hair Coloring"
  ],
  nail: [
    "Manicure",
    "Pedicure",
    "Nail Extension"
  ],
  skin: [
    "Glow Facial",
    "Detan Treatment",
    "Threading"
  ],
  makeup: [
    "Party Makeup",
    "Bridal Makeup"
  ],
  spa: [
    "Body Spa",
    "Head & Foot Massage"
  ],
  bridal: [
    "Pre-Bridal Package",
    "Event Styling"
  ]
};

serviceSelect.addEventListener("change", function () {
  const selectedService = this.value;

  // Clear old options
  subServiceSelect.innerHTML = `<option value="">Select Sub Service</option>`;

  if (subServices[selectedService]) {
    subServices[selectedService].forEach(item => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item;
      subServiceSelect.appendChild(option);
    });
  }
});


document.addEventListener("DOMContentLoaded", function () {

  const serviceSelect = document.getElementById("service");
  const subServiceSelect = document.getElementById("subService");

  const subServices = {
    hair: ["Haircut & Styling", "Hair Spa", "Hair Coloring"],
    nail: ["Manicure", "Pedicure", "Nail Extension"],
    skin: ["Glow Facial", "Detan Treatment", "Threading"],
    makeup: ["Party Makeup", "Bridal Makeup"],
    spa: ["Body Spa", "Head & Foot Massage"],
    bridal: ["Pre-Bridal Package", "Event Styling"]
  };

  const serviceMap = {
    "Hair Studio": "hair",
    "Nail Bar": "nail",
    "Skin & Beauty": "skin",
    "Makeup Studio": "makeup",
    "Spa & Wellness": "spa",
    "Bridal & Events": "bridal"
  };

  const params = new URLSearchParams(window.location.search);
  const serviceFromURL = params.get("service");
  const subFromURL = params.get("sub");

  if (serviceFromURL && serviceMap[serviceFromURL]) {
    const serviceKey = serviceMap[serviceFromURL];

    // Set main service
    serviceSelect.value = serviceKey;

    // Populate sub-services
    subServiceSelect.innerHTML = `<option value="">Select Sub Service</option>`;
    subServices[serviceKey].forEach(item => {
      const option = document.createElement("option");
      option.value = item;
      option.textContent = item;
      subServiceSelect.appendChild(option);
    });

    // Select sub-service if available
    if (subFromURL) subServiceSelect.value = subFromURL;

    // Scroll to form
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }

});







// document.addEventListener("DOMContentLoaded", function () {

//   const whatsappBtn = document.getElementById("whatsappBtn");

//   if (!whatsappBtn) return;

//   whatsappBtn.addEventListener("click", function (e) {
//     e.preventDefault();

//     const name = document.getElementById("name")?.value || "";
//     const phone = document.getElementById("phone")?.value || "";
//     const service = document.getElementById("service")?.value || "";
//     const sub = document.getElementById("subService")?.value || "";
//     const date = document.getElementById("date")?.value || "";
//     const time = document.getElementById("time")?.value || "";

//     // ✅ IF SERVICE NOT SELECTED
//     if (!service) {
//       alert("Please select a service to continue booking.");

//       // Scroll to contact form
//       document
//         .getElementById("contact")
//         .scrollIntoView({ behavior: "smooth" });

//       return;
//     }

//     // ✅ WhatsApp message
//     const message =
//       "Hello Ivory Studio\n\n" +
//       "I want to book a service.\n\n" +
//       "Name: " + name + "\n" +
//       "Phone: " + phone + "\n" +
//       "Service: " + service + "\n" +
//       "Sub Service: " + sub + "\n" +
//       "Date: " + date + "\n" +
//       "Time: " + time + "\n\n" +
//       "Please confirm my appointment.";

//     const url =
//       "https://wa.me/919737685744?text=" +
//       encodeURIComponent(message);

//     window.open(url, "_blank");
//   });

// });




document.addEventListener("DOMContentLoaded", function () {

  const whatsappBtn = document.getElementById("whatsappBtn");
  const warning = document.getElementById("whatsappMsg");

  if (!whatsappBtn) return;

  whatsappBtn.addEventListener("click", function (e) {
    e.preventDefault();

    const service = document.getElementById("service")?.value || "";

    if (!service) {
      warning.textContent = "Please select a service before booking.";
      warning.style.display = "block";

      document
        .getElementById("contact")
        .scrollIntoView({ behavior: "smooth" });

      return;
    }

    warning.style.display = "none";

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const sub = document.getElementById("subService").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

const message =
  "Hello Ivory Studio \uD83D\uDC4B\n\n" +
  "I want to book a service.\n\n" +
  "\uD83D\uDC64 Name: " + name + "\n" +
  "\uD83D\uDCDE Phone: " + phone + "\n" +
  "\uD83D\uDC87 Service: " + service + "\n" +
  "\u2728 Sub Service: " + sub + "\n" +
  "\uD83D\uDCC5 Date: " + date + "\n" +
  "\u23F0 Time: " + time + "\n\n" +
  "Please confirm my appointment.";


    const url =
      "https://wa.me/919737685744?text=" +
      encodeURIComponent(message);

    window.open(url, "_blank");
  });

});



document.getElementById("service").addEventListener("change", () => {
  document.getElementById("whatsappMsg").style.display = "none";
});

