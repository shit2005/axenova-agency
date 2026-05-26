// ==========================================
// AXENOVA GLOBAL AUTHENTICATION GUARD SYSTEM
// ==========================================
// sessionStorage use kora holo jate dynamic window refresh ba fresh tab loading-e strict login alert trigger hoy
if (sessionStorage.getItem('isLoggedIn') !== 'true') {
  // Absolute current directory mapping lock kora holo path protection runtime safe rakhar jonno
  window.location.replace("./login.html"); 
}


// ==========================================
// AXENOVA CORE MODAL CONTROLS (Open & Close)
// ==========================================

// 1. Modal open korar shomoy dynamic card selection route
function openModal(serviceName) {
  const modal = document.getElementById('orderModal');
  const serviceSelect = document.getElementById('modal-service');
  
  if (modal && serviceSelect) {
    // Dropdown value automatic update hobe jey button click kora hobe
    serviceSelect.value = serviceName; 
    
    // Smooth custom presentation trigger
    modal.classList.add('show-modal'); 
    document.body.style.overflow = 'hidden'; // Background body scroll block
  }
}

// 2. Modal manual close korar function (Ebar shudhu cross click ba submit-e kaj korbe)
function closeModal() {
  const modal = document.getElementById('orderModal');
  if (modal) {
    modal.classList.remove('show-modal'); // Hide popup interface
    document.body.style.overflow = 'auto'; // Re-enable screen scrolling
  }
}


// ==========================================
// DYNAMIC BLOG MODAL ENGINE CONTROLS
// ==========================================

// 1. Blog details overlay modal toggle display trigger
function openBlogModal(title, contentText) {
  const blogModal = document.getElementById('blogContentModal');
  const modalTitle = document.getElementById('modalBlogTitle');
  const modalBody = document.getElementById('modalBlogBody');

  if (blogModal && modalTitle && modalBody) {
    modalTitle.innerText = title;
    modalBody.innerText = contentText;
    blogModal.classList.add('show-modal');
    document.body.style.overflow = 'hidden'; // Open thakar shomoy main layout background block thakbe
  }
}

// 2. Blog details view closure mechanism
function closeBlogModal() {
  const blogModal = document.getElementById('blogContentModal');
  if (blogModal) {
    blogModal.classList.remove('show-modal');
    document.body.style.overflow = 'auto'; // Re-enable scrolling after closing
  }
}


// ==========================================
// GLOBAL BACKGROUND CLICK DETECTOR (OUTSIDE BOUNDS)
// ==========================================
// User modal dialog space chara background overlay blank dark bounds-e click korle page standard workflow normal hobe
window.addEventListener('click', (event) => {
  const orderModal = document.getElementById('orderModal');
  const blogModal = document.getElementById('blogContentModal');

  // Order modal check logic
  if (event.target === orderModal) {
    closeModal();
  }
  
  // Blog modal check logic
  if (event.target === blogModal) {
    closeBlogModal();
  }
});


// ==========================================
// WHATSAPP ROUTING SYSTEMS (Modal & General Form)
// ==========================================

// 1. Popup Form Submission Handler (For Dynamic Dropdown Form)
function sendWhatsAppModal(event) {
  event.preventDefault(); // Page sudden refresh lock
  
  const name = document.getElementById('modal-name').value;
  const service = document.getElementById('modal-service').value;
  const details = document.getElementById('modal-details').value;
  
  // Real active phone number integrated perfectly
  const phoneNumber = "918759982362"; 
  
  // Format the text content layout perfectly
  const textMessage = `*New Agency Inquiry - Axenova*%0A%0A` +
                      `👤 *Client Name:* ${encodeURIComponent(name)}%0A` +
                      `💼 *Service Requested:* ${encodeURIComponent(service)}%0A` +
                      `📝 *Project Details:* ${encodeURIComponent(details)}`;
  
  // Open WhatsApp in a secure new tab
  window.open(`https://wa.me/${phoneNumber}?text=${textMessage}`, '_blank');
  
  // Reset form fields and clean state modal
  event.target.reset();
  closeModal();
}

// 2. Footer Section General Form Handler (For Normal Bottom Form)
function sendWhatsApp(event) {
  event.preventDefault();
  
  const name = document.getElementById('name').value;
  const service = document.getElementById('service-input').value;
  const details = document.getElementById('details').value;
  
  // Real active phone number integrated perfectly
  const phoneNumber = "918759982362"; 
  
  const textMessage = `*General Contact - Axenova*%0A%0A` +
                      `👤 *Name:* ${encodeURIComponent(name)}%0A` +
                      `💼 *Service/Topic:* ${encodeURIComponent(service)}%0A` +
                      `📝 *Details:* ${encodeURIComponent(details)}`;
                      
  window.open(`https://wa.me/${phoneNumber}?text=${textMessage}`, '_blank');
  event.target.reset();
}

// Example redirect setup 
document.querySelector('.enroll-btn').addEventListener('click', () => {
    window.open('https://wa.me/YOUR_PHONE_NUMBER?text=Hi, Ami Axenova premium batch tuition sorkarkari join korte chai.', '_blank');
});

