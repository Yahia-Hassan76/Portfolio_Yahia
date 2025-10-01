// بيانات المشاريع (غيّر الصور لمشاريعك الحقيقية داخل assets/images/)
const projects = [
  {
    title: "EduMaster",
    desc: "برنامج متكامل لإدارة الدروس الخصوصية.",
  img: "EduMaster.png",
    link: "eduMaster.html"
  },
  {
    title:"DotCare",
    desc: "نظام لإدارة العيادات بدقة وإحترافية",
    img: "Medical.png",
    link: "https://github.com/OptiCode/project2"
  },
  {
    title: "OptiMart",
    desc: "برنامج لإدارة السوبر ماركت بدقة وإحتراف",
    img: "Super.png",
    link: "https://github.com/OptiCode/project3"
  }
];

// توليد الكروت
const container = document.getElementById("projects");
projects.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "card";
  card.style.animationDelay = `${i * 0.2}s`;
  card.innerHTML = `
    <img src="${p.img}" alt="${p.title}">
    <div class="body">
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <a class="btn primary" href="${p.link}" target="_blank">شاهد المشروع</a>
    </div>
  `;
  container.appendChild(card);
});
