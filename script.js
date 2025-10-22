// Navbar scroll effect
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// Add smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Chart for impact.html
if (document.getElementById("impactChart")) {
  const ctx = document.getElementById("impactChart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["2020", "2021", "2022", "2023", "2024", "2025"],
      datasets: [{
        label: "Community Reach (in Thousands)",
        data: [10, 25, 45, 70, 110, 160],
        borderColor: "#1395ffff",
        backgroundColor: "rgba(111, 19, 239, 0.86)",
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true, position: "bottom" },
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}
