// عناصر DOM
const bookBtn = document.getElementById('bookBtn');
const bookBtn2 = document.getElementById('bookBtn2');
const bookingModal = document.getElementById('bookingModal');
const modalClose = document.getElementById('modalClose');
const bookingForm = document.getElementById('bookingForm');
const bookingResult = document.getElementById('bookingResult');

const navToggle = document.getElementById('navToggle');
const nav = document.querySelector('.nav');

// فتح/إغلاق قائمة الموبايل
navToggle.addEventListener('click', () => {
  nav.classList.toggle('show');
});

// فتح المودال للحجز
function openBooking() {
  bookingModal.classList.remove('hidden');
  bookingModal.setAttribute('aria-hidden', 'false');
}
function closeBooking() {
  bookingModal.classList.add('hidden');
  bookingModal.setAttribute('aria-hidden', 'true');
}
bookBtn && bookBtn.addEventListener('click', openBooking);
bookBtn2 && bookBtn2.addEventListener('click', openBooking);
modalClose && modalClose.addEventListener('click', closeBooking);

// إغلاق المودال بالضغط خارج النافذة
bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal) closeBooking();
});

// تعامل مع إرسال نموذج الحجز (هنا حفظ مؤقت في الواجهة فقط — لاحقًا نربطه بالخلفية)
bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(bookingForm);
  const name = data.get('fullName').trim();
  const phone = data.get('phone').trim();
  const service = data.get('service');
  const date = data.get('date');

  // تحقق بسيط
  if (!name || !phone || !service || !date) {
    bookingResult.style.color = 'red';
    bookingResult.textContent = 'الرجاء تعبئة جميع الحقول المطلوبة.';
    return;
  }

  // هنا يمكنك إرسال البيانات إلى الخادم عبر fetch() لاحقًا
  bookingResult.style.color = 'green';
  bookingResult.textContent = `تم استلام طلب الحجز ل ${name}. سنتواصل معك لتأكيد الموعد.`;
  bookingForm.reset();

  // إغلاق المودال بعد ثانيتين
  setTimeout(() => {
    closeBooking();
    bookingResult.textContent = '';
  }, 2000);
});

/* مثال: إرسال نموذج التواصل (واجهة فقط) */
const contactForm = document.getElementById('contactForm');
contactForm && contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('تم إرسال الرسالة. شكرًا لتواصلكم!');
  contactForm.reset();
});
