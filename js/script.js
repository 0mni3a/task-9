const addContactForm = document.getElementById("addContactForm");
const contactsContainer = document.getElementById("contactsContainer");
const emptyState = document.getElementById("emptyState");
const totalCountEl = document.getElementById("totalCount");
const favoritesCountEl = document.getElementById("favoritesCount");
const emergencyCountEl = document.getElementById("emergencyCount");
const subtitleCountEl = document.getElementById("contactsSubtitleCount");
const favoritesPanelContainer = document.querySelector(".bg-yellow-soft");
const emergencyPanelContainer = document.querySelector(".bg-pink-soft");
const addContactModalEl = document.getElementById("addContactModal");
const submitBtnText = document.getElementById("submitBtnText");
const submitBtnIcon = document.getElementById("submitBtnIcon");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editIndex = null;

function updateStatistics() {
  const total = contacts.length;
  const favorites = contacts.filter((c) => c.favorite).length;
  const emergency = contacts.filter((c) => c.emergency).length;

  if (totalCountEl) totalCountEl.textContent = total;
  if (subtitleCountEl) subtitleCountEl.textContent = total;
  if (favoritesCountEl) favoritesCountEl.textContent = favorites;
  if (emergencyCountEl) emergencyCountEl.textContent = emergency;
}

const searchInput = document.getElementById("searchInput");

function filterContacts() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  contactsContainer.innerHTML = "";
  const filtered = contacts.filter((contact) => {
    const nameMatch = contact.name.toLowerCase().includes(searchTerm);
    const phoneMatch = contact.phone.includes(searchTerm);
    const emailMatch = contact.email
      ? contact.email.toLowerCase().includes(searchTerm)
      : false;
    return nameMatch || phoneMatch || emailMatch;
  });
  if (filtered.length === 0) {
    contactsContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="empty-icon-box mx-auto mb-3" style="width: 60px; height: 60px; background-color: #f3f4f6; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #9ca3af;">
                    <i class="fa-solid fa-magnifying-glass fs-4"></i>
                </div>
                <h5 class="fw-bold text-secondary mb-1">No results found</h5>
                <p class="text-muted small">We couldn't find any contact matching "${searchInput.value}"</p>
            </div>
        `;
  } else {
    filtered.forEach((contact, index) => {
      const originalIndex = contacts.indexOf(contact);
      const initials = contact.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

      const contactCard = document.createElement("div");
      contactCard.className = "col-12 col-md-6";

      contactCard.innerHTML = `
                <div class="card border-0 shadow-sm p-4 rounded-4 bg-white h-100 position-relative">
                    <div class="d-flex align-items-start justify-content-between mb-3">
                        <div class="d-flex align-items-center gap-3">
                            <div class="avatar-placeholder rounded-3 d-flex align-items-center justify-content-center text-white fw-bold position-relative" style="width: 50px; height: 50px; font-size: 1.2rem; background: ${contact.emergency ? "#0ea5e9" : "#ec4899"};">
                                ${initials}
                                ${contact.favorite ? '<span class="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-warning p-1 border border-white" style="width:14px; height:14px;"><i class="fa fa-star text-white" style="font-size:8px; display:block; margin-top:-2px;"></i></span>' : ""}
                                ${contact.emergency ? '<span class="position-absolute bottom-0 start-100 translate-middle badge rounded-circle bg-danger p-1 border border-white" style="width:14px; height:14px;"><i class="fa fa-heart-pulse text-white" style="font-size:8px; display:block; margin-top:-2px;"></i></span>' : ""}
                            </div>
                            <div>
                                <h5 class="fw-bold mb-1 text-dark" style="font-size: 1.05rem;">${contact.name}</h5>
                                <div class="text-muted small d-flex align-items-center gap-1">
                                    <span class="text-primary-emphasis"><i class="fa-solid fa-phone-flip text-primary"></i></span>
                                    <span>${contact.phone}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="contact-details-list ms-1">
                        ${
                          contact.email
                            ? `
                        <div class="text-muted small mb-2 d-flex align-items-center gap-2">
                            <i class="fa-regular fa-envelope text-indigo"></i>
                            <span>${contact.email}</span>
                        </div>`
                            : ""
                        }
                        ${
                          contact.address
                            ? `
                        <div class="text-muted small mb-3 d-flex align-items-center gap-2">
                            <i class="fa-solid fa-location-dot text-success"></i>
                            <span>${contact.address}</span>
                        </div>`
                            : ""
                        }
                    </div>

                    <div class="d-flex flex-wrap gap-2 mb-3">
                        ${contact.group && contact.group !== "Select a group" ? `<span class="badge bg-warning-soft text-warning rounded-pill px-3 py-1.5" style="background-color: #fef3c7; font-size: 0.75rem;">${contact.group}</span>` : ""}
                        ${contact.emergency ? `<span class="badge bg-danger-soft text-danger rounded-pill px-3 py-1.5 d-flex align-items-center gap-1" style="background-color: #fee2e2; font-size: 0.75rem;"><i class="fa fa-heart-pulse"></i> Emergency</span>` : ""}
                    </div>
                    <hr class="text-muted opacity-25 my-3">
                    <div class="d-flex align-items-center justify-content-between mt-2">
                        <div class="d-flex align-items-center gap-3">
                            <a href="tel:${contact.phone}" class="btn btn-light rounded-circle text-success d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;" title="Call">
                                <i class="fa-solid fa-phone"></i>
                            </a>
                            ${
                              contact.email
                                ? `
                            <a href="mailto:${contact.email}" class="btn btn-light rounded-circle text-indigo d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;" title="Send Email">
                                <i class="fa-regular fa-envelope"></i>
                            </a>`
                                : `
                            <button class="btn btn-light rounded-circle text-muted d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;" disabled>
                                <i class="fa-regular fa-envelope"></i>
                            </button>`
                            }
                        </div>

                        <div class="d-flex align-items-center gap-2">
                            <button onclick="toggleFavorite(${originalIndex})" class="btn btn-link p-1 text-muted" title="Favorite">
                                <i class="${contact.favorite ? "fa-solid fa-star text-warning" : "fa-regular fa-star"} fs-5"></i>
                            </button>
                            <button onclick="toggleEmergency(${originalIndex})" class="btn btn-link p-1 text-muted" title="Emergency">
                                <i class="${contact.emergency ? "fa-solid fa-heart-pulse text-danger" : "fa-regular fa-heart"} fs-5"></i>
                            </button>
                            <button onclick="editContact(${originalIndex})" class="btn btn-link p-1 text-secondary" title="Edit">
                                <i class="fa-regular fa-pen-to-square fs-5"></i>
                            </button>
                            <button onclick="deleteContact(${originalIndex})" class="btn btn-link p-1 text-danger" title="Delete">
                                <i class="fa-regular fa-trash-can fs-5"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
      contactsContainer.appendChild(contactCard);
    });
  }
}

if (searchInput) {
  searchInput.addEventListener("input", filterContacts);
}

function updateSidePanels() {
  const favContacts = contacts.filter((c) => c.favorite);
  const favListHtml = favContacts
    .map(
      (c) => `
        <div class="d-flex align-items-center justify-content-between bg-white p-2 rounded-3 border mb-2">
            <div class="d-flex align-items-center gap-2">
                <div class="avatar-placeholder bg-warning text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 32px; height: 32px; font-size: 0.8rem; font-weight: bold;">
                    ${c.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                </div>
                <div>
                    <h6 class="fw-bold mb-0 text-dark small" style="font-size: 0.85rem;">${c.name}</h6>
                    <small class="text-muted" style="font-size: 0.75rem;">${c.phone}</small>
                </div>
            </div>
            <a href="tel:${c.phone}" class="btn btn-sm btn-light rounded-circle text-success" style="padding: 4px 8px;"><i class="fa fa-phone"></i></a>
        </div>
    `,
    )
    .join("");

  const favContentArea =
    favoritesPanelContainer.querySelector(".text-center") ||
    favoritesPanelContainer.querySelector(".side-panel-list") ||
    document.createElement("div");
  favContentArea.className = "side-panel-list mt-3";
  favContentArea.innerHTML =
    favContacts.length === 0
      ? '<div class="text-center py-3 text-muted small">No favorites yet</div>'
      : favListHtml;

  if (!favoritesPanelContainer.querySelector(".side-panel-list")) {
    favoritesPanelContainer.appendChild(favContentArea);
    const oldEmpty = favoritesPanelContainer.querySelector(".text-center");
    if (oldEmpty && favContacts.length > 0) oldEmpty.remove();
  }

  const emergencyContacts = contacts.filter((c) => c.emergency);
  const emergencyListHtml = emergencyContacts
    .map(
      (c) => `
        <div class="d-flex align-items-center justify-content-between bg-white p-2 rounded-3 border mb-2">
            <div class="d-flex align-items-center gap-2">
                <div class="avatar-placeholder bg-danger text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 32px; height: 32px; font-size: 0.8rem; font-weight: bold;">
                    ${c.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                </div>
                <div>
                    <h6 class="fw-bold mb-0 text-dark small" style="font-size: 0.85rem;">${c.name}</h6>
                    <small class="text-muted" style="font-size: 0.75rem;">${c.phone}</small>
                </div>
            </div>
            <a href="tel:${c.phone}" class="btn btn-sm btn-light rounded-circle text-danger" style="padding: 4px 8px;"><i class="fa fa-phone"></i></a>
        </div>
    `,
    )
    .join("");

  const emergencyContentArea =
    emergencyPanelContainer.querySelector(".text-center") ||
    emergencyPanelContainer.querySelector(".side-panel-list") ||
    document.createElement("div");
  emergencyContentArea.className = "side-panel-list mt-3";
  emergencyContentArea.innerHTML =
    emergencyContacts.length === 0
      ? '<div class="text-center py-3 text-muted small">No emergency contacts</div>'
      : emergencyListHtml;

  if (!emergencyPanelContainer.querySelector(".side-panel-list")) {
    emergencyPanelContainer.appendChild(emergencyContentArea);
    const oldEmpty = emergencyPanelContainer.querySelector(".text-center");
    if (oldEmpty && emergencyContacts.length > 0) oldEmpty.remove();
  }
}

function displayContacts() {
  contactsContainer.innerHTML = "";

  if (contacts.length === 0) {
    emptyState.style.setProperty("display", "block", "important");
  } else {
    emptyState.style.setProperty("display", "none", "important");

    contacts.forEach((contact, index) => {
      const contactCard = document.createElement("div");
      contactCard.className = "col-12 col-md-6";

      const initials = contact.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

      contactCard.innerHTML = `
                <div class="card border-0 shadow-sm p-4 rounded-4 bg-white h-100 position-relative">
                    <div class="d-flex align-items-start justify-content-between mb-3">
                        <div class="d-flex align-items-center gap-3">
                            <div class="avatar-placeholder rounded-3 d-flex align-items-center justify-content-center text-white fw-bold position-relative" style="width: 50px; height: 50px; font-size: 1.2rem; background: ${contact.emergency ? "#0ea5e9" : "#ec4899"};">
                                ${initials}
                                ${contact.favorite ? '<span class="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-warning p-1 border border-white" style="width:14px; height:14px;"><i class="fa fa-star text-white" style="font-size:8px; display:block; margin-top:-2px;"></i></span>' : ""}
                                ${contact.emergency ? '<span class="position-absolute bottom-0 start-100 translate-middle badge rounded-circle bg-danger p-1 border border-white" style="width:14px; height:14px;"><i class="fa fa-heart-pulse text-white" style="font-size:8px; display:block; margin-top:-2px;"></i></span>' : ""}
                            </div>
                            <div>
                                <h5 class="fw-bold mb-1 text-dark" style="font-size: 1.05rem;">${contact.name}</h5>
                                <div class="text-muted small d-flex align-items-center gap-1">
                                    <span class="text-primary-emphasis"><i class="fa-solid fa-phone-flip text-primary"></i></span>
                                    <span>${contact.phone}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="contact-details-list ms-1">
                        ${
                          contact.email
                            ? `
                        <div class="text-muted small mb-2 d-flex align-items-center gap-2">
                            <i class="fa-solid fa-envelope text-indigo"></i>
                            <span>${contact.email}</span>
                        </div>`
                            : ""
                        }
                        ${
                          contact.address
                            ? `
                        <div class="text-muted small mb-3 d-flex align-items-center gap-2">
                            <i class="fa-solid fa-location-dot text-success"></i>
                            <span>${contact.address}</span>
                        </div>`
                            : ""
                        }
                    </div>

                    <div class="d-flex flex-wrap gap-2 mb-3">
                        ${contact.group && contact.group !== "Select a group" ? `<span class="badge bg-warning-soft text-warning rounded-pill px-3 py-1.5" style="background-color: #fef3c7; font-size: 0.75rem;">${contact.group}</span>` : ""}
                        ${contact.emergency ? `<span class="badge bg-danger-soft text-danger rounded-pill px-3 py-1.5 d-flex align-items-center gap-1" style="background-color: #fee2e2; font-size: 0.75rem;"><i class="fa fa-heart-pulse"></i> Emergency</span>` : ""}
                    </div>

                    <hr class="text-muted opacity-25 my-3">

                    <div class="d-flex align-items-center justify-content-between mt-2">
                        <div class="d-flex align-items-center gap-3">
                            <a href="tel:${contact.phone}" class="btn btn-light rounded-circle text-success d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;" title="Call">
                                <i class="fa-solid fa-phone"></i>
                            </a>
                            ${
                              contact.email
                                ? `
                            <a href="mailto:${contact.email}" class="btn btn-light rounded-circle text-indigo d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;" title="Send Email">
                                <i class="fa-solid fa-envelope"></i>
                            </a>`
                                : `
                            <button class="btn btn-light rounded-circle text-muted d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;" disabled>
                                <i class="fa-solid fa-envelope"></i>
                            </button>`
                            }
                        </div>

                        <div class="d-flex align-items-center gap-2">
                            <button onclick="toggleFavorite(${index})" class="btn btn-link p-1 text-muted" title="Favorite">
                                <i class="${contact.favorite ? "fa-solid fa-star text-warning" : "fa-solid fa-star"} fs-5"></i>
                            </button>
                            <button onclick="toggleEmergency(${index})" class="btn btn-link p-1 text-muted" title="Emergency">
                                <i class="${contact.emergency ? "fa-solid fa-heart-pulse text-danger" : "fa-solid fa-heart"} fs-5"></i>
                            </button>
                            <button onclick="editContact(${index})" class="btn btn-link p-1 text-secondary" title="Edit">
                                <i class="fa-solid fa-pen-to-square fs-5"></i>
                            </button>
                            <button onclick="deleteContact(${index})" class="btn btn-link p-1 text-danger" title="Delete">
                                <i class="fa-solid fa-trash-can fs-5"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
      contactsContainer.appendChild(contactCard);
    });
  }

  updateStatistics();
  updateSidePanels();
}

addContactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const phone = document.getElementById("contactPhone").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const address = document.getElementById("contactAddress").value.trim();
  const group = document.getElementById("contactGroup").value;
  const notes = document.getElementById("contactNotes").value.trim();
  const favorite = document.getElementById("favoriteCheck").checked;
  const emergency = document.getElementById("emergencyCheck").checked;

  const nameWords = name.split(/\s+/).filter((word) => word.length > 0);
  if (nameWords.length < 2) {
    Swal.fire({
      title: "Invalid Name!",
      text: "Please enter at least a first and last name (e.g., Omnia Salah).",
      icon: "error",
      confirmButtonColor: "#ef4444",
    });
    return;
  }

  const phoneRegex = /^01[0125][0-9]{8}$/;
  if (!phoneRegex.test(phone)) {
    Swal.fire({
      title: "Invalid Phone Number!",
      text: "Please enter a valid Egyptian phone number (11 digits starting with 010, 011, 012, or 015).",
      icon: "error",
      confirmButtonColor: "#ef4444",
    });
    return;
  }

  const isDuplicatePhone = contacts.some(
    (c, idx) => c.phone === phone && idx !== editIndex,
  );
  if (isDuplicatePhone) {
    Swal.fire({
      title: "Duplicate Contact!",
      text: "A contact with this phone number already exists.",
      icon: "warning",
      confirmButtonColor: "#f59e0b",
    });
    return;
  }

  if (email !== "") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Swal.fire({
        title: "Invalid Email!",
        text: "Please enter a valid email address structure (e.g., name@domain.com).",
        icon: "error",
        confirmButtonColor: "#ef4444",
      });
      return;
    }
  }

  const contactData = {
    name,
    phone,
    email,
    address,
    group,
    notes,
    favorite,
    emergency,
  };

  if (editIndex === null) {
    contacts.push(contactData);
    Swal.fire({
      title: "Success!",
      text: "Contact has been added successfully.",
      icon: "success",
      confirmButtonColor: "#4f46e5",
      timer: 2000,
      showConfirmButton: false,
    });
  } else {
    contacts[editIndex] = contactData;
    editIndex = null;
    submitBtnText.textContent = "Save Contact";
    submitBtnIcon.className = "fa fa-check-lg";

    Swal.fire({
      title: "Updated!",
      text: "Contact details have been updated.",
      icon: "success",
      confirmButtonColor: "#4f46e5",
      timer: 2000,
      showConfirmButton: false,
    });
  }

  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts();
  addContactForm.reset();

  const modalInstance = bootstrap.Modal.getInstance(addContactModalEl);
  if (modalInstance) modalInstance.hide();
});

function editContact(index) {
  editIndex = index;
  const contact = contacts[index];

  document.getElementById("contactName").value = contact.name;
  document.getElementById("contactPhone").value = contact.phone;
  document.getElementById("contactEmail").value = contact.email || "";
  document.getElementById("contactAddress").value = contact.address || "";
  document.getElementById("contactGroup").value =
    contact.group || "Select a group";
  document.getElementById("contactNotes").value = contact.notes || "";
  document.getElementById("favoriteCheck").checked = contact.favorite;
  document.getElementById("emergencyCheck").checked = contact.emergency;

  submitBtnText.textContent = "Update Contact";
  submitBtnIcon.className = "fa-regular fa-pen-to-square";
  const modalInstance = new bootstrap.Modal(addContactModalEl);
  modalInstance.show();
}

function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this contact!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contacts.splice(index, 1);
      localStorage.setItem("contacts", JSON.stringify(contacts));
      displayContacts();

      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}

function toggleFavorite(index) {
  contacts[index].favorite = !contacts[index].favorite;
  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts();
}

function toggleEmergency(index) {
  contacts[index].emergency = !contacts[index].emergency;
  localStorage.setItem("contacts", JSON.stringify(contacts));
  displayContacts();
}
document.addEventListener("DOMContentLoaded", displayContacts);
