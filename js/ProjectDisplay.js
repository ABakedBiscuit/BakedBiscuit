// Fills in pages/project.html for the project chosen by ?id=N in the address

const params = new URLSearchParams(window.location.search);
const id = params.get("id") || 1;        // no ?id= in the address? show project 1
const projectTitle = document.getElementById("project-title");
const projectInfo = document.getElementById("project-info");
const projectMedia = document.getElementById("project-media");

fetch("../data/projects.json")
    .then(response => response.json())
    .then(projects => {
        // find the matching project, or fall back to the first one
        const project = projects.find(p => p.id == id) || projects[0];

        // Screenshots
        const imagesHTML = Object.values(project.GameplayImages[0]).map((image, i) =>
            `<img src="../${image}" alt="${project.Title} gameplay screenshot ${i + 1}">`
        ).join("");

        // Soundtrack (only some projects have songs)
        const songsHTML = project.SongData ? project.SongData.map(song => `
            <div class="detail-song">
                <img src="../${project.Cover}" alt="${project.Title} cover art">
                <p>${song.Title}</p>
                <audio controls src="../${encodeURI(song.MP3)}"></audio>
            </div>`).join("") : "";

        // Description: the JSON separates paragraphs with <br><br>
        const descriptionHTML = project.Description
            .split(/<br\s*\/?>\s*<br\s*\/?>/)
            .map(paragraph => `<p>${paragraph}</p>`).join("");

        // Outside links (some projects have none)
        const linksHTML = project.Resources && project.Resources.length
            ? `<p>Related links: ${project.Resources.map(r => `<a href="${r.Url}">${r.Label}</a>`).join(" &middot; ")}</p>`
            : "";

        document.title = `Baked Biscuit - ${project.Title}`;
        projectTitle.textContent = project.Title;

        projectInfo.innerHTML = `
            <p class="timeline">${project.Timeline}</p>
            ${descriptionHTML}
            ${linksHTML}
            <a href="${project.Link}" class="link">Play it here!</a>`;

        projectMedia.innerHTML = `
            <h3>Gameplay Screenshots</h3>
            <div class="detail-gallery">${imagesHTML}</div>
            ${project.SongData ? `<h3>${project.Title} Soundtrack</h3><div class="detail-songs">${songsHTML}</div>` : ""}`;
    })
    .catch(() => {
        projectInfo.textContent = "Sorry, the project details could not be loaded.";
    });
