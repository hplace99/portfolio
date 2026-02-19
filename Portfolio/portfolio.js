console.log("Portfolio script loaded.");

document.addEventListener("DOMContentLoaded", function () {

    const projects = [
        {
            title: "Tennis Court Finder",
            description: "An app for finding the nearest tennis courts near you and whether you need to reserve them or not.",
            image: "images/tennis.png"
        },
        {
            title: "Game Zone",
            description: "A social media app focused on finding players for video games you want to party up in.",
            image: "images/video-games.png"
        },
        {
            title: "Comic Avatar",
            description: "Create an avatar of yourself or friends in the style of your favorite comic book universes.",
            image: "images/comics.png"
        },
        {
            title: "Sports Feed",
            description: "Follow scores and results of your favorite sports teams during the regular season and playoffs.",
            image: "images/sports.png"
        }
    ];

    const projectsContainer = document.querySelector(".projects-container");
    if (!projectsContainer) return;

    projects.forEach(project => {
        const wrapper = document.createElement("div");
        wrapper.classList.add("project-wrapper");

        wrapper.innerHTML = `
            <div class="project-card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <button class="project-btn">View Project</button>
            </div>
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
        `;

        projectsContainer.appendChild(wrapper);
    });

    const modal = document.getElementById("project-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalImage = document.getElementById("modal-image");
    const modalDescription = document.getElementById("modal-description");
    const closeBtn = modal.querySelector(".close");

    const buttons = document.querySelectorAll(".project-btn");
    buttons.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            modal.style.display = "flex";
            modalTitle.textContent = projects[index].title;
            modalDescription.textContent = projects[index].description;
            modalImage.src = projects[index].image;
            modalImage.alt = projects[index].title;
        });
    });

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });

});
