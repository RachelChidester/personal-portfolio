const projects = [
	{
		Title: "First Project",
		URL: "#",
		Description: "This was my first super awesome prroject!",
	},
	{
		Title: "Second Project",
		URL: "#",
		Description: "Second awesome project!",
	},
	{
		Title: "Third Project",
		URL: "#",
		Description: "My best project yet, number 3!",
	},
];

const projectList = document.querySelector(".project");

projects.forEach((project) => {
	const listItem = document.createElement("li");

	listItem.innerHTML = `
    <h3>${project.Title}</h3>
    <a href="${project.URL}">View Project</a>
    <p>${project.Description}</p>
   `;

	const title = listItem.querySelector("h3");
	const description = listItem.querySelector("p");

	title.addEventListener("click", () => {
		description.classList.toggle("active");
		title.classList.toggle("active");
	});

	projectList.appendChild(listItem);
});
