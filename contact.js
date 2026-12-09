function showFeedback(message, type) {
  const feedback = document.getElementById("formFeedback");
  if (!feedback) {
    alert(message);
    return;
  }
  feedback.textContent = message;
  feedback.className = "form-feedback " + type;
}

function getFormData() {
  const first = document.getElementById("firstName").value.trim();
  const last = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const reason = document.getElementById("reason").value.trim();
  const serviceEl = document.getElementById("serviceInterest");
  const service = serviceEl ? serviceEl.value : "General Advisory";

  if (!first || !last || !email || !phone || !reason) {
    showFeedback("Please complete all required fields before sending your inquiry.", "error");
    return null;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showFeedback("Please enter a valid email address.", "error");
    return null;
  }

  showFeedback("Opening your selected messaging app with your inquiry details...", "success");

  return {
    first,
    last,
    email,
    phone,
    service,
    reason
  };
}

/* WHATSAPP */
function sendWhatsApp() {
  const data = getFormData();
  if (!data) return;

  const message = encodeURIComponent(
    `New Contact Request\n\n` +
      `Name: ${data.first} ${data.last}\n` +
      `Email: ${data.email}\n` +
      `Phone: ${data.phone}\n` +
      `Area of Interest: ${data.service}\n\n` +
      `Reason:\n${data.reason}`
  );

  const phoneNumber = "919726462787";
  const whatsappURL = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
  window.open(whatsappURL, "_blank", "noopener");
}

/* EMAIL */
function sendEmail() {
  const data = getFormData();
  if (!data) return;

  const subject = `New Contact Request - ${data.service}`;

  const body =
    `Name: ${data.first} ${data.last}\n\n` +
    `Email: ${data.email}\n\n` +
    `Phone: ${data.phone}\n\n` +
    `Area of Interest: ${data.service}\n\n` +
    `Reason:\n${data.reason}`;

  const emailAddress = "ronak.dagliya@gmail.com";
  const mailtoLink = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoLink;
}
