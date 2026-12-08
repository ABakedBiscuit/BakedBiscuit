// Builds the cards on pages/projects.html from data/projects.json

const projList = document.getElementById("project-list");

fetch("../data/projects.json")
    .then(response => response.json())
    .then(projects => {
        projList.innerHTML = projects.map(project => {
            // the year tag is the first 4-digit number in the timeline text
            const year = project.Timeline.match(/\d{4}/)[0];

            return `
            <article class="project-card">
                <span class="year">${year}</span>
                <img src="../${project.MainImage}" alt="Screenshot of ${project.Title}">
                <h3>${project.Title}</h3>
                <p class="timeline">${project.Timeline}</p>
                <p>${project.ShortDescription}</p>
                <a class="link" href="project.html?id=${project.id}">View details &amp; media</a>
                <a class="link" href="${project.Link}">Play it here!</a>
            </article>`;
        }).join("");
    })
    .catch(() => {
        projList.innerHTML = "<p>Sorry, the projects could not be loaded.</p>";
    });
