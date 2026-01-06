import { useEffect, useState } from "react";
import Header from '../components/layouts/header';
import type { User } from "../types/user";
import ProjectCard from "../components/fragments/project-card";
import type { Project } from "../types/project";
import { getUser } from "../api/request-user";
import { Link } from "react-router-dom";



const Home = () => {
  const [user, setUser] = useState<User | null>(null)
  const [userTechStack, setUserTechStack] = useState<Array<{ name: string }> | []>([])
  const [Userprojects, setUserProjects] = useState<Array<Project> | []>([])

  const reqUser = async () => {
    const userData = await getUser("1");
    const { projects, techStack, ...theuser } = userData;
    setUser(theuser);
    setUserTechStack(techStack)
    setUserProjects(projects)
    console.log("done");
  }

  useEffect(() => {
    reqUser()
  }, []);
  return (
    <>
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-slate-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-slate-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>
      <Header />
      <section id="home" className="min-h-screen flex flex-col justify-center items-center relative px-4 pt-16">

        <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] border border-slate-700/30 rounded-full animate-[spin_20s_linear_infinite]"></div>
        <div className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] border border-slate-700/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>

        <div className="z-10 text-center space-y-6 animate-float">
          <p className="text-slate-400 text-sm md:text-base tracking-[0.2em] uppercase mb-2">Halo, nama saya</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            <span className="text-gradient">{user?.name}</span>
          </h1>
          <p className="max-w-lg mx-auto text-slate-400 text-base md:text-lg leading-relaxed">
            {user?.shortDesc}
          </p>
          <div className="pt-8">
            <a href="#projects" className="inline-block px-8 py-3 border border-slate-600 rounded-full text-slate-300 hover:text-white hover:border-white hover:bg-white/5 transition-all duration-300">
              Lihat Karya Saya
            </a>
          </div>
        </div>


        <div className="absolute bottom-10 animate-bounce">
          <a href="#about" className="text-slate-500 hover:text-white transition-colors">
            <i className="fa-solid fa-arrow-down text-xl"></i>
          </a>
        </div>
      </section>


      <section id="about" className="py-24 bg-slate-900/30 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">


            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-64 h-80 md:w-80 md:h-96">
                <div className="absolute inset-0 border-2 border-slate-700 rounded-2xl transform rotate-6 transition-transform hover:rotate-0 duration-500"></div>
                <div className="absolute inset-0 bg-slate-800 rounded-2xl flex items-center justify-center overflow-hidden shadow-2xl glass-card">
                  {
                    user?.photo ? (
                      <img src={user.photo} className="w-full h-full object-cover"></img>
                    ) : (<i className="fa-solid fa-user text-6xl text-slate-600"></i>)
                  }
                </div>
              </div>
            </div>


            <div className="w-full md:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white flex items-center gap-3">
                <span className="w-12 h-[2px] bg-slate-500 inline-block"></span>
                Tentang Saya
              </h2>
              <p className="text-slate-400 leading-relaxed text-lg">
                {user?.desc1}
              </p>
              <p className="text-slate-400 leading-relaxed">
                {user?.desc1}
              </p>


              <div className="pt-4">
                <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Teknologi yang saya gunakan</h3>
                <div className="flex flex-wrap gap-3">
                  {
                    userTechStack.map((tech, index) => (
                      <span key={index} className="px-4 py-2 bg-slate-800 rounded-full text-sm text-slate-300 border border-slate-700 hover:border-slate-500 transition-colors">{tech.name}</span>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </section >


      <section id="projects" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Proyek Pilihan</h2>
            <div className="w-20 h-1 bg-slate-700 mx-auto rounded-full"></div>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Beberapa hasil karya terbaik saya yang menggabungkan desain estetis dan kode yang efisien.
            </p>
          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {
              Userprojects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))
            }
          </div>

          <div className="text-center mt-12">
            <Link to={`/projects/${user?.id}`} className="inline-flex items-center text-slate-400 hover:text-white transition-colors">
              Lihat Proyek Lainnya <i className="fa-solid fa-arrow-right ml-2"></i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;