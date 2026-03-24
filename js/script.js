// Sidebar collapse
const sidebar = document.getElementById("sidebar");
const main = document.getElementById("mainContent");
const toggle = document.getElementById("toggleSidebar");

toggle.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    main.classList.toggle("collapsed");
});

// Enrolled dropdown
const enrolledToggle = document.getElementById("enrolledToggle");
const enrolledDropdown = document.getElementById("enrolledDropdown");
const enrolledArrow = document.getElementById("enrolledArrow");

enrolledToggle.addEventListener("click", () => {
    enrolledDropdown.classList.toggle("open");
    enrolledArrow.classList.toggle("open");
});
