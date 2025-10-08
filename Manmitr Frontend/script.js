  const selfTab = document.getElementById("selfTab");
  const youthTab = document.getElementById("youthTab");
  const workTab = document.getElementById("workTab");

    const selfContent = document.getElementById("selfContent");
    const youthContent = document.getElementById("youthContent");
    const workContent = document.getElementById("workContent");

    const dynamicTitle = document.getElementById("dynamic-title");

    function switchTab(tab, content, title) {
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".content").forEach(c => c.classList.remove("active"));

      tab.classList.add("active");
      content.classList.add("active");
      dynamicTitle.textContent = title;
    }

    selfTab.addEventListener("click", () => switchTab(selfTab, selfContent, "manmitr"));
    youthTab.addEventListener("click", () => switchTab(youthTab, youthContent, "youth manmitr"));
    workTab.addEventListener("click", () => switchTab(workTab, workContent, "manmitr at work"));

//testomonials
let scrollInterval;

function startScroll(direction) {
  const track = document.getElementById("carouselTrack");
  const scrollAmount = direction === "left" ? -2 : 2;

  scrollInterval = setInterval(() => {
    track.scrollLeft += scrollAmount;
  }, 10); // Smooth continuous scroll
}

function stopScroll() {
  clearInterval(scrollInterval);
}