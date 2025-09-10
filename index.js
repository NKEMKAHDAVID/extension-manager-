
const moonBtn = document.getElementById("moon");
const body = document.querySelector("body");
const buttons = document.querySelectorAll(".active-btn");
const extensions = document.querySelectorAll(".extension");

moonBtn.addEventListener("click", function() {
    body.classList.toggle("light-theme");

    if(body.classList.contains("light-theme")) {
        moonBtn.innerHTML = `<img class="moon-img"  src="images/icon-moon.svg">`;
    } else {
        moonBtn.innerHTML = `<img class="moon-img"  src="images/icon-sun.svg">`;
    }
 

});

const filterButtons = document.querySelectorAll(".active-btn");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active from all
    filterButtons.forEach(b => b.classList.remove("active"));
    
    // Add active only to clicked one
    btn.classList.add("active");

    // (Optional) Show/hide extensions here based on btn id
    // Example:
    if (btn.id === "allBtn") {
      showAllExtensions();
    } else if (btn.id === "activeBtn") {
      showActiveExtensions();
    } else if (btn.id === "inactiveBtn") {
      showInactiveExtensions();
    }
  });
});

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filterType = btn.textContent.toLowerCase();
        extensions.forEach(extension => {
            if (filterType === "all") {
                extension.style.display = "flex";
            } else {
                const isActive = extension.dataset.active === "true";
                if (filterType === "active" && isActive) {
                    extension.style.display = "flex";
                } else if (filterType === "inactive" && !isActive) {
                    extension.style.display = "flex";
                } else {
                    extension.style.display = "none";
                }
            }
        })
    })
    
})

const toggles = document.querySelectorAll(".toggle-switch");

toggles.forEach(toggle => {
    toggle.addEventListener("change", () =>{
        const extension = toggle.closest(".extension")
        if (toggle.checked) {
            extension.dataset.active = "true";
        } else {
            extension.dataset.active = "false";
        }
    })
});

const removeBtn = document.querySelectorAll(".remove-btn")
removeBtn.forEach(removeb => {
    removeb.addEventListener("click", () => {
        const extension = removeb.closest(".extension");
        extension.remove();
    })
})
