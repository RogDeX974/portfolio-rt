
import { projectsData } from "../../data/projectsData.js";


const LAYOUTS = [
    // Groupe 1 : H-H-V
    ["horizontal", "horizontal", "vertical"],
    // Groupe 2 : V-H-H
    ["vertical", "horizontal", "horizontal"]
];

const GROUP_CLASSES = ["projectgroup--type1", "projectgroup--type2"];
const SLOT_CLASSES = ["projectcard--slot1", "projectcard--slot2", "projectcard--slot3"];
const ORIENTATION_CLASSES = {
    horizontal: "projectcard--horizontal",
    vertical: "projectcard--vertical",
}

function chunk(arr, size) {
    const result = [];
    for (let i=0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }
    return result;
}

function ProjectBar() {

    if (projectsData.length === 0) return null

    return (
        <div className="projectbar">
            <ProjectGrid />
        </div>
    )
}

export default ProjectBar;


function ProjectGrid() {
    const groups = chunk(projectsData, 3);

    return (
        <div className="projectgrid">
            {projectsData.map((project, idx) => (
                <ProjectCard key={project.id ?? idx} project={project} />
            ))}
        </div>
    )
}

function ProjectCard({project}) {
    return (
        <div className="projectcard">
            <div className="projectcard-content-top">
                <h2 className="project-title">{project.projectName}</h2>
                
                <ul className="project-tasks">
                    {project.projectTasks?.map((task) => (
                        <li key={task}>{task}</li>
                    ))}
                </ul>

            </div>

            <div className="projectcard-content-bottom">
                <p className="project-description">{project.projectDescription}</p>

                {project.projectLink && (
                    <a 
                        href={project.projectLink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                    >

                        {project.projectThumbnail && (
                            <img 
                                src={project.projectThumbnail}
                                alt={project.projectThumbnailAlt}
                                className="project-img"
                            />
                        )}

                        {project.projectLink.text}

                    </a>
                )}
            </div>
        </div>
    )
}