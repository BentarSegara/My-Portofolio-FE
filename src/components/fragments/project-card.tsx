import { Link } from "react-router-dom";
import type { Project } from "../../types/project";

const ProjectCard = (props: {
    project: Project
}) => {
    const project = props.project;
    return (
        <div className="glass-card rounded-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300 group">
            <div className="h-48 bg-slate-800 relative overflow-hidden flex items-center justify-center">
                {
                    project.projectBanner ? (
                        <img src={project.projectBanner} className="w-full h-full object-cover" />
                    ) : (<i className="fa-solid fa-mobile-screen text-5xl text-slate-700 group-hover:scale-110 transition-transform duration-500"></i>)
                }
                <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <a href={project.github} className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-colors">
                        <i className="fa-brands fa-github"></i>
                    </a>
                    <Link to={`/project/detail/${project.id}`} className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-colors">
                        <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </Link>
                </div>
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white">{project.name}</h3>
                    <span className="text-xs font-bold text-slate-500 border border-slate-700 px-2 py-1 rounded">{project.category.name}</span>
                </div>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{project.shortDesc}</p>
                <div className="flex flex-wrap gap-2 text-xs text-slate-500">
                    {
                        project.techStack.map((tech, index) => (
                            <span key={index} className="text-xs px-2 py-1 bg-slate-800 text-slate-400 rounded">{tech.name}</span>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default ProjectCard;