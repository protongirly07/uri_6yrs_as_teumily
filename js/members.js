// Member Data Array (Strict Order)
const MEMBERS_DATA = [
  {
    id: "hyunsuk",
    name: "CHOI HYUN SUK",
    photo: "../assets/images/members/hyunsuk.jpg",
    color: "rgba(0, 168, 255, 0.2)",
    msgEN: "Keep shining in your own way. We’ll always be cheering for you. Happy 6th Anni! Let’s slay together, 7CHILL!",
    msgKR: "언제나 당신만의 방식으로 빛나주세요. 우리는 언제나 당신을 응원할게요.6주년 축하해요. Let’s slay together, 7CHILL!"
  },
  {
    id: "jihoon",
    name: "JIHOON",
    photo: "../assets/images/members/jihoon.jpg",
    color: "rgba(56, 189, 248, 0.2)",
    msgEN: "Thank you for always sharing your warmth and precious moments with us. Your words and smile always make us happy. Happy 6th Anniversary! ",
    msgKR: "항상 따뜻함과 소중한 순간들을 우리와 나눠줘서 고마워요. 당신의 말과 미소는 언제나 우리를 행복하게 해줘요. 6주년 축하해요!"
  },
  {
    id: "yoshi",
    name: "YOSHI",
    photo: "../assets/images/members/yoshi.jpg",
    color: "rgba(129, 140, 248, 0.2)",
    msgEN: "Your gentle heart and honest words always reach us.Thank u for being Yoshi. Happy 6th Anni!",
    msgKR: "따뜻한 마음과 진솔한 말들이 언제나 우리에게 닿아요. 요시라서 고마워요. 6주년 축하해요!"
  },
  {
    id: "junkyu",
    name: "JUNKYU",
    photo: "../assets/images/members/junkyu.jpg",
    color: "rgba(147, 197, 253, 0.2)",
    msgEN: "Smile today because your happiness makes everything in this world so much brighter.Happy 6th Anniversary! ",
    msgKR: "오늘도 웃어보세요. 당신의 미소가 세상을 훨씬 더 밝게 만드니까요.6주년 축하해요!"
  },
  {
    id: "jaehyuk",
    name: "YOON JAE HYUK",
    photo: "../assets/images/members/jaehyuk.jpg",
    color: "rgba(14, 165, 233, 0.2)",
    msgEN: "Your kindness and bright smile make every moment warmer. Thank you for always being with us. Happy 6th Anniversary! ",
    msgKR: "당신의 다정함과 밝은 미소는 언제나 모든 순간을 따뜻하게 만들어줘요. 항상 우리와 함께해줘서 고마워요. 6주년 축하해요! "
  },
  {
    id: "asahi",
    name: "ASAHI",
    photo: "../assets/images/members/asahi.jpg",
    color: "rgba(192, 132, 252, 0.2)",
    msgEN: "Your music, your creativity, and your unique charm always make us smile. Thank you for being our Asahi. Happy 6th Anniversary! ",
    msgKR: "당신의 음악과 창의성, 그리고 특별한 매력은 언제나 우리를 웃게 해줘요. 우리의 아사히라서 고마워요. 6주년 축하해요! "
  },
  {
    id: "doyoung",
    name: "DOYOUNG",
    photo: "../assets/images/members/doyoung.jpg",
    color: "rgba(96, 165, 250, 0.2)",
    msgEN: "Your bright energy and passionate heart always bring us happiness. Thank you for being our Dobby. Happy 6th Anniversary, our prince!",
    msgKR: "당신의 밝은 에너지와 열정적인 마음은 언제나 우리에게 행복을 줘요. 우리의 도영이라서 고마워요. 6주년 축하해요, 우리 왕자님!"
  },
  {
    id: "haruto",
    name: "HARUTO",
    photo: "../assets/images/members/haruto.jpg",
    color: "rgba(30, 64, 175, 0.25)",
    msgEN: "Please take care of yourself as much as you take care of Treasure Makers. Keep making many amazing songs, and let’s get rich together, my bro! Happy 6th Anni",
    msgKR: "트레저메이커를 아껴주는 만큼 자기 자신도 꼭 챙겨요. 앞으로도 멋진 노래 많이 만들어줘요. 그리고 같이 부자가 되자,MY BRO! 6주년 축하해요"
  },
  {
    id: "jeongwoo",
    name: "PARK JEONG WOO",
    photo: "../assets/images/members/jeongwoo.jpg",
    color: "rgba(38, 198, 218, 0.2)",
    msgEN: "Your voice always touches our hearts. Let’s create many amazing solo stages in the future. Happy 6th Anniversary, Jeongwoo!",
    msgKR: "당신의 목소리는 언제나 우리의 마음을 울려요. 앞으로도 멋진 솔로 무대를 많이 만들어가요. 6주년 축하해요, 정우야!"
  },
  {
    id: "junghwan",
    name: "SO JUNG HWAN",
    photo: "../assets/images/members/junghwan.jpg",
    color: "rgba(99, 102, 241, 0.2)",
    msgEN: "Watching you grow always makes us proud. Keep shining brightly, Junghwan. Stay our lovable maknae forever. Happy 6th Anniversary!",
    msgKR: "성장하는 모습을 볼 때마다 항상 자랑스러워요. 언제나 밝게 빛나줘요, 정환아. 앞으로도 사랑스러운 막내로 있어줘요. 6주년 축하해요!"
  }
];

let currentIndex = 0;
let currentLang = 'EN';
let isAnimating = false;

// DOM Elements
const photoEl = document.getElementById('member-photo');
const counterEl = document.getElementById('member-counter');
const nameEl = document.getElementById('member-name');
const messageEl = document.getElementById('member-message');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const cardEl = document.getElementById('member-card');
const ambientGlow = document.getElementById('ambient-glow');
const langEnBtn = document.getElementById('lang-en');
const langKrBtn = document.getElementById('lang-kr');

// Render Function
function updateMemberDisplay(index) {
  const member = MEMBERS_DATA[index];
  
  photoEl.src = member.photo;
  photoEl.alt = member.name;
  counterEl.innerText = `${String(index + 1).padStart(2, '0')} / 10`;
  nameEl.innerText = member.name;
  messageEl.innerText = `"${currentLang === 'EN' ? member.msgEN : member.msgKR}"`;
  
  ambientGlow.style.background = `radial-gradient(circle at center, ${member.color} 0%, rgba(3, 7, 18, 0.95) 75%)`;

  // Update Nav Buttons
  prevBtn.disabled = index === 0;

  if (index === MEMBERS_DATA.length - 1) {
    nextBtn.innerHTML = `Continue Our Memories <span class="btn-arrow">→</span>`;
  } else {
    nextBtn.innerHTML = `Next <span class="btn-arrow">→</span>`;
  }
}

// Transition Page Flip Effect
function navigateMember(direction) {
  if (isAnimating) return;
  
  const targetIndex = currentIndex + direction;

  // Final Member Navigation to Memories Page
  if (targetIndex >= MEMBERS_DATA.length) {
    window.location.href = "memories.html";
    return;
  }

  if (targetIndex < 0) return;

  isAnimating = true;
  cardEl.classList.add('page-out');

  setTimeout(() => {
    currentIndex = targetIndex;
    updateMemberDisplay(currentIndex);

    cardEl.classList.remove('page-out');
    cardEl.classList.add('page-in-prep');

    setTimeout(() => {
      cardEl.classList.remove('page-in-prep');
      isAnimating = false;
    }, 50);
  }, 400);
}

// Language Switching
langEnBtn.addEventListener('click', () => {
  if (currentLang === 'EN') return;
  currentLang = 'EN';
  langEnBtn.classList.add('active');
  langKrBtn.classList.remove('active');
  updateMemberDisplay(currentIndex);
});

langKrBtn.addEventListener('click', () => {
  if (currentLang === 'KR') return;
  currentLang = 'KR';
  langKrBtn.classList.add('active');
  langEnBtn.classList.remove('active');
  updateMemberDisplay(currentIndex);
});

// Event Listeners
prevBtn.addEventListener('click', () => navigateMember(-1));
nextBtn.addEventListener('click', () => navigateMember(1));

// Subtle Mouse Parallax
const parallaxCard = document.getElementById('parallax-card');
document.addEventListener('mousemove', (e) => {
  const x = (window.innerWidth / 2 - e.clientX) / 45;
  const y = (window.innerHeight / 2 - e.clientY) / 45;
  parallaxCard.style.transform = `rotateY(${-x}deg) rotateX(${y}deg)`;
});

// Canvas Particle Effect
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = Math.random() * 0.4 - 0.2;
    this.speedY = Math.random() * 0.4 - 0.2;
    this.opacity = Math.random() * 0.7 + 0.3;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }
  draw() {
    ctx.fillStyle = `rgba(56, 189, 248, ${this.opacity})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  resizeCanvas();
  particles = Array.from({ length: 65 }, () => new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', resizeCanvas);
initParticles();
animateParticles();

// Initial Render
updateMemberDisplay(0);