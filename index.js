
const projects = [
    {
        Title: "First Project",
        URL: "#",
        Description: "",
    },
    {
        Title: "Second Project",
        URL: "#",
        Description: "",
    },
     {
        Title: "Third Project",
        URL: "#",
        Description: "",
    },
];

const projectList = document.querySelector(".project");

projects.forEach(project => {
    const listTitle = project.Title;
    const listURL = project.URL;
    const listDes = project.Description;

    const listItem = document.createElement("li")
   
    listItem.innerHTML = `
    <h3>${list.Title}</h3>
    <p>${list.Description}</p>
    <a href = "${list.URL}">View Project</a>
    `;
    projectList.appendChild(listItem);
})


