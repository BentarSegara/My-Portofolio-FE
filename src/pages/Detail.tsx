import { useParams } from "react-router-dom";
import Header from "../components/layouts/header";
import { useEffect, useState } from "react";
import type { ProjectDetail } from "../types/project";
import { getSpecificProject } from "../api/request-project";

const Detail = () => {
    const { id } = useParams();
    const [project, setProject] = useState<ProjectDetail | null>(null)
    const [projectTechStack, setProjectTechStack] = useState<Array<{name:string}> | []>([])

    const reqProjectDetail = async () => {
        const reqProject = await getSpecificProject(id ?? "1");
        setProject(reqProject);
        setProjectTechStack(reqProject.techStack)
    }
    useEffect(() => {
        reqProjectDetail();
    }, [])

    return (
        <>
            <Header />
            <main className="pt-28 pb-16 px-6">
                <div className="container mx-auto max-w-5xl">
                    <nav className="flex text-sm text-slate-500 mb-8" aria-label="Breadcrumb">
                        <ol className="flex items-center space-x-2">
                            <li><a href="index.html" className="hover:text-white transition-colors">Home</a></li>
                            <li><i className="fa-solid fa-chevron-right text-xs"></i></li>
                            <li><a href="index.html#projects" className="hover:text-white transition-colors">Projects</a></li>
                            <li><i className="fa-solid fa-chevron-right text-xs"></i></li>
                            <li className="text-slate-300" aria-current="page">{project?.name}</li>
                        </ol>
                    </nav>


                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">{project?.name}</h1>
                        <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
                            {project?.shortDesc}
                        </p>
                    </div>


                    <div className="w-full h-64 md:h-[500px] bg-slate-800 rounded-2xl overflow-hidden mb-12 shadow-2xl border border-slate-800 relative group">

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600">
                            {
                                project?.projectBanner ? (
                                    <img src={project.projectBanner} className="w-full h-full object-cover" />
                                ) : (
                                    <>
                                        <i className="fa-regular fa-image text-6xl mb-4"></i>
                                        <span className="text-lg">Project Banner Image (1200x600)</span>
                                    </>
                                )
                            }
                        </div>
                    </div>


                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                       <div className="lg:col-span-2 space-y-12">
                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Ringkasan</h2>
                                <p className="text-slate-400 leading-relaxed mb-4">
                                    {project?.desc1}
                                </p>
                                <p className="text-slate-400 leading-relaxed">
                                    {project?.desc2}
                                </p>
                            </section>

                            <section>
                                <h2 className="text-2xl font-bold text-white mb-6">Galeri Layar</h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    {
                                        project?.images.map((image) => (
                                            <div key={image.id}  className="aspect-[9/16] bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 hover:border-slate-500 transition-colors cursor-pointer group relative overflow-hidden shadow-lg">
                                                <img src={`/${image.imageUrl}`} className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <span className="text-white text-sm font-medium px-4 text-center">{image.caption}</span>
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>
                            </section>
                        </div>


                        <div className="lg:col-span-1">
                            <div className="glass-card rounded-xl p-6 sticky top-28">
                                <h3 className="text-lg font-bold text-white mb-6 border-b border-slate-700 pb-4">Informasi Proyek</h3>

                                <div className="space-y-6">
                                    <div>
                                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Peran Saya</h4>
                                        <p className="text-slate-200">{project?.role}</p>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-1">Klien / Tahun</h4>
                                        <p className="text-slate-200">{project?.client} ({project?.year})</p>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Tech Stack</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {
                                                projectTechStack.map((tech, index) => (
                                                    <span key={index} className="px-3 py-1 bg-slate-800 text-xs rounded-full border border-slate-700 text-slate-300">{tech.name}</span>
                                                ))
                                            }
                                        </div>
                                    </div>
                                </div>


                                <div className="mt-8 space-y-3">
                                    <a href="#" className="block w-full py-3 bg-white text-slate-900 font-bold text-center rounded-lg hover:bg-slate-200 transition-colors">
                                        <i className="fa-solid fa-arrow-up-right-from-square mr-2"></i> Kunjungi Live Site
                                    </a>
                                    <a href={project?.github} className="block w-full py-3 bg-transparent border border-slate-600 text-white font-medium text-center rounded-lg hover:bg-slate-800 transition-colors">
                                        <i className="fa-brands fa-github mr-2"></i> Lihat Repository
                                    </a>
                                </div>
                            </div>
                        </div>

                    </div>


                    <div className="border-t border-slate-800 mt-24 pt-12">
                        <div className="flex justify-between items-center">
                            <a href="#" className="group text-left">
                                <span className="block text-xs text-slate-500 mb-1 uppercase tracking-wider">Proyek Sebelumnya</span>
                                <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-slate-300 transition-colors">
                                    <i className="fa-solid fa-arrow-left mr-2 text-sm text-slate-500 group-hover:-translate-x-1 transition-transform"></i>
                                    Travel App UI
                                </h4>
                            </a>

                            <a href="#" className="group text-right">
                                <span className="block text-xs text-slate-500 mb-1 uppercase tracking-wider">Proyek Berikutnya</span>
                                <h4 className="text-lg md:text-xl font-bold text-white group-hover:text-slate-300 transition-colors">
                                    Portfolio Minimalis
                                    <i className="fa-solid fa-arrow-right ml-2 text-sm text-slate-500 group-hover:translate-x-1 transition-transform"></i>
                                </h4>
                            </a>
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Detail;