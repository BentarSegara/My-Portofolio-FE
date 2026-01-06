import { useEffect, useState } from "react";
import ProjectCard from "../components/fragments/project-card";
import Header from "../components/layouts/header";
import { getUserProjects } from "../api/request-project";
import { useParams } from "react-router-dom";
import type { Project } from "../types/project";


const Projects = () => {
    const { userId } = useParams();
    const [Userprojects, setUserProjects] = useState<Array<Project> | []>([]);
    const [showedProjects, setShowedProjects] = useState<Array<Project> | []>([]);
    const [categories, setCategories] = useState<Array<string> | []>([])

    const getCategories = (projectCategories: Array<{ name: string }>) => {
        const uniqueCategories = [...new Set(projectCategories.map((category) => category.name))]
        setCategories(uniqueCategories)
    }

    const filterProjects = (category: string) => {
        let newShowedProjects;

        if (category === 'Semua') newShowedProjects = Userprojects;
        else newShowedProjects = Userprojects.filter((project) => project.category.name === category);
                
        setShowedProjects(newShowedProjects)
    }

    useEffect(() => {
        const reqUserProjects = async () => {
            const projects = await getUserProjects(userId ?? "1");
            const projectCategories = projects.map((project: Project) => project.category)
            setUserProjects(projects)
            setShowedProjects(projects)
            getCategories(projectCategories)
        }

        reqUserProjects();
    }, [])
    return (
        <>
            <Header />
            <main className="flex-grow pt-32 pb-20 px-6">
                <div className="container mx-auto">


                    <div className="text-center mb-16 animate-fade-in">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Arsip Proyek</h1>
                        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                            Eksplorasi mendalam dari seluruh karya yang pernah saya kerjakan, mulai dari eksperimen kecil hingga aplikasi skala besar.
                        </p>
                    </div>


                    <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        <button onClick={() => filterProjects("Semua")} className="filter-btn active px-6 py-2 rounded-full border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all text-sm font-medium">
                            Semua
                        </button>
                        {
                            categories.map((category, index) => (
                                <button onClick={() => filterProjects(category)} key={index} className="filter-btn active px-6 py-2 rounded-full border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-all text-sm font-medium">
                                    {category}
                                </button>
                            ))
                        }
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="projects-grid">
                        {
                            showedProjects.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))
                        }
                    </div>


                    <div className="mt-16 text-center">
                        <button className="px-8 py-3 border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 rounded-full transition-colors text-sm font-medium">
                            Muat Lebih Banyak
                        </button>
                    </div>

                </div>
            </main>

        </>
    )
}

export default Projects;