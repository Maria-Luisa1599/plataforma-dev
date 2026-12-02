import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Welcome from './components/Welcome'
import Footer from './components/Footer'
import ProfileCard from './components/ProfileCard'
import SummaryCard from './components/SummaryCard'
import MissionCard from './components/MissionCard'
import MissionForm from './components/MissionForm'
import MissionSearch from './components/MissionSearch'
import MissionFilter from './components/MissionFilter'
import ProjectCard from './components/ProjectCard'
import ProjectForm from './components/ProjectForm'
import ProjectFilter from './components/ProjectFilter'
import SkillCard from './components/SkillCard'

const initialMissions = [
  {
    id: 1,
    title: "Criar componente de perfil",
    description: "Monte um card com nome, codinome e área favorita.",
    technology: "React",
    difficulty: "Fácil",
    xp: 50,
    completed: true,
  },
  {
    id: 2,
    title: "Reutilizar um componente",
    description: "Use o mesmo componente para exibir dados diferentes.",
    technology: "React",
    difficulty: "Fácil",
    xp: 50,
    completed: true,
  },
  {
    id: 3,
    title: "Criar a Central de Missões",
    description: "Exiba uma lista de missões utilizando componentes.",
    technology: "React",
    difficulty: "Média",
    xp: 100,
    completed: false,
  },
  {
    id: 4,
    title: "Investigar um erro",
    description: "Encontre e corrija um problema de props ou estado.",
    technology: "Debug",
    difficulty: "Média",
    xp: 80,
    completed: false,
  },
];

const initialProjects = [
  {
    id: 1,
    title: "Plataforma Dev",
    description: "Plataforma de evolução Dev",
    technologies: ["React", "Vite", "JavaScript", "HTML", "CSS", "Supabase"],
    status: "Em andamento",
    githubUrl: "",
    deployUrl: "",
  },
  {
    id: 2,
    title: "Quiz Programador",
    description: "Descubra qual é o seu perfil de programador",
    technologies: ["JavaScript", "HTML", "CSS"],
    status: "Concluído",
    githubUrl: "",
    deployUrl: "",
  },
  {
    id: 3,
    title: "Portifólio",
    description: "Plataforma de evolução Dev",
    technologies: ["JavaScript", "HTML", "CSS", "Bootstrap"],
    status: "Concluído",
    githubUrl: "https://github.com/Maria-Luisa1599/Portif-lio",
    deployUrl: "https://plataforma-dev-chi.vercel.app/",
  },

];

function App (){

  const [missions, setMissions] = useState(initialMissions)
  const [editMission, setEditMission] = useState(null)
  const [projects, setProjects] = useState(initialProjects)
  const [editProject, setEditProject] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('Todas')
  const [techFilter, setTechFilter] = useState('Todas')
  const [statusFilterProject, setStatusFilterProject] = useState('Todas')
  const [techFilterProject, setTechFilterProject] = useState('Todas')
  const [difficultyFilter, setDifficultyFilter] = useState('Todas')
  const [sortedMissionsXp, setSortedMissionsXp] = useState('Nenhum')

  function toggleMission(missionId){
    const updatedMissions = missions.map((mission) => {
      if(mission.id === missionId){
        return{
          ...mission, completed: !mission.completed
        }
      }
      return mission
    })
    setMissions(updatedMissions)
  }

  function addMission(mission){
    setMissions((currentMissions) => [mission, ...currentMissions])
  }
  
  function deleteMission(missionId){
    const updatedMissions = missions.filter((mission) => mission.id !== missionId)
    setMissions(updatedMissions)
  }
  
  function updateMission(updatedMission){
    const updatedMissions = missions.map((mission) => mission.id === updatedMission.id ? updatedMission : mission)
    setMissions(updatedMissions)
    setEditMission(null)
  }

  function addProject(project){
    setProjects((currentProjects) => [project, ...currentProjects])
  }

  function deleteProject(projectId){
    const newProjects = projects.filter((project) => project.id !== projectId)
    setProjects(newProjects)
  }
  
  function updateProject (updatedProject){
    const updatedProjects = projects.map((project) => project.id === updatedProject.id ? updatedProject : project)
    setProjects(updatedProjects)
    setEditProject(null)
  }

  function clearfilters(){
    setStatusFilter('Todas')
    setTechFilter('Todas')
    setDifficultyFilter('Todas')
    setSortedMissionsXp('Nenhum')
  }
  
  function clearfiltersProject(){
    setStatusFilterProject('Todas')
    setTechFilterProject('Todas')
  }

  const completedMissions = missions.filter((mission) => mission.completed)
  const completedMissionsCount = completedMissions.length
  const earnedXP = completedMissions.reduce((total, mission) => total + mission.xp, 0)
  const projectsTechnologies = []

  projects.forEach(project => {
    project.technologies.forEach(techn => {
      if(techn && !projectsTechnologies.includes(techn)){
        projectsTechnologies.push(techn)
      }
    });
  });

  const filteredMission = missions.filter((mission) => {
    const matchSearch = mission.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchStatus = statusFilter === 'Todas' || (statusFilter === 'Concluidas' && mission.completed) || (statusFilter === 'Pendentes' && !mission.completed)
    const matchTech = techFilter === 'Todas' || (techFilter === mission.technology)
    const matchDifficulty = difficultyFilter === 'Todas' || (difficultyFilter === mission.difficulty)
    return matchSearch && matchStatus && matchTech && matchDifficulty
  })
  
  const sortedMissions = [...filteredMission].sort((a, b) => {
    if(sortedMissionsXp == 'Maior Xp'){
      return b.xp - a.xp
    }
    else if(sortedMissionsXp == 'Menor Xp'){
      return a.xp - b.xp
    }
    return
  })

  const filteredProject = projects.filter((project) => {
    const matchStatusProject = statusFilterProject === 'Todas' || project.status === statusFilterProject
    const matchTechProeject = techFilterProject === 'Todas' || project.technologies.includes(techFilterProject)
    return matchStatusProject && matchTechProeject 
  })

  const summaryData = [
    {
      id: 1,
      title: 'Missões',
      value: completedMissionsCount,
      description: `${missions.length} desafios disponíveis`
    },
    {
      id: 2,
      title: 'Projetos',
      value: projects.length,
      description: 'Projetos Cadastrados'
    },
    {
      id: 3,
      title: 'Tecnologias',
      value: projectsTechnologies.length,
      description: 'Tecnologias Praticadas'
    },
    {
      id: 4,
  
      title: 'XP',
      value: earnedXP,
      description: 'Experiência Acumulada'
    },
  ]

  const completedProjects = projects.filter((project) => (
    project.status === "Concluído"
  ))
  
  const technologyXp = {}
  
  completedProjects.forEach((project) => {
    project.technologies.forEach((techn) => {
      technologyXp[techn] = (technologyXp[techn] || 0) + 50
    })
  });
  
  const skills = Object.entries(technologyXp).map(([technology, xp]) => (
    {technology, xp}
  ))

  const hasSkillAchievement =
  skills.some(
    (skill) =>
      skill.xp >= 100
  );

  const isExplorer = skills.length >= 3
  const isBuilder = completedProjects.length >= 3

  return(
    <main className='app'>
      <Header/>
      <div className='dashboard'>
      <Welcome/>
      <ProfileCard
          name='Maria'
          codename='CodeMaster'
          favoriteArea='Desenvolvimento Web'
          level='Aprendiz de React'
        />
        <section className='summary-section'>
          <h2>Resumo da Jornada: </h2>
          <div className='summary-grid'>
            {summaryData.map((item) => (
              <SummaryCard
                key={item.id}
                title={item.title}
                value={item.value}
                description={item.description}
              />
            ))}
          </div>
        </section>
        <MissionForm 
          onAddMission={addMission}
          editMission={editMission}
          onUpdateMission={updateMission}
        />
        <section className='missions-section'>
          <MissionSearch
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          <MissionFilter
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            techFilter={techFilter}
            onTechChange={setTechFilter}
            difficultyFilter={difficultyFilter}
            onDifficultyChange={setDifficultyFilter}
            sortedMissionsXp={sortedMissionsXp}
            onSortedMissionsXpChange={setSortedMissionsXp}
            clearfilters={clearfilters}
          />
          <div className='section-heading'>
            <div>
              <p className='section-heading__tag'>
                Central de Missões
              </p>
              <h2>Próximos desafios</h2>
            </div>
            <span>{missions.length} Missões</span>
          </div>
          <p className='missions-results'>{filteredMission.length}{' '}{filteredMission.length === 1 ? 'Missão encontrada' : 'Missões encontradas'}</p>
          <div className='missions-grid'>
            {sortedMissions.length === 0 ? (
              <div className='empty-state'>
                <h3>Nenhuma missão encontrada</h3>
                <p>Tente alterar sua busca ou seus filtros</p>
              </div>
            ) : (sortedMissions.map((mission) => (
              <MissionCard
                key={mission.id}
                title={mission.title}
                description={mission.description}
                technology={mission.technology}
                difficulty={mission.difficulty}
                xp={mission.xp}
                completed={mission.completed}
                onToggle={() => toggleMission(mission.id)}
                onDelete={() => deleteMission(mission.id)}
                onEdit={() => setEditMission(mission)}
              />
            )))}
          </div>
        </section>
        <section className='projects-section'>
            <div className='projects-section__header'>
              <div>
                <span className='section-eyebrown'>
                  Portifólio
                </span>
                <h2>
                  Central de projetos
                </h2>
                <p>
                  Projetos construídos durante sua jornada como Desenvolvedor.
                </p>
              </div>
              <ProjectForm
                onAddProject={addProject}
                editProject={editProject}
                onUpdateProject={updateProject}
              />
            </div>
            <ProjectFilter
              statusFilterProject={statusFilterProject}
              onStatusChangeProject={setStatusFilterProject}
              techFilterProject={techFilterProject}
              onTechChangeProject={setTechFilterProject}
              clearfiltersProject={clearfiltersProject}
            />
              <p className='missions-results'>{filteredProject.length}{' '}{filteredProject.length === 1 ? 'Projeto' : 'Projetos'}</p>
              <div className='projects-grid'>
                {filteredProject.map((project) => (
                  <ProjectCard
                    key={project.id}
                    title={project.title}
                    description={project.description}
                    technologies={project.technologies}
                    status={project.status}
                    onDelete={() => deleteProject(project.id)}
                    onEdit={() => setEditProject(project)}
                    githubUrl={project.githubUrl}
                    deployUrl={project.deployUrl}
                  />
                ))}
              </div>
        </section>
        <section className="skills-section">
          <div className="skills-section__header">
            <span className="section-eyebrow">
              Evolução Dev
            </span>

            <h2>Régua de Evolução</h2>

            <p>
              Veja como seus projetos estão
              desenvolvendo suas habilidades.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillCard
                key={skill.technology}
                technology={skill.technology}
                xp={skill.xp}
              />
            ))}
          </div>
          {hasSkillAchievement && (
            <div className="achievement">
              <span>🏆</span>

              <div>
                <strong>
                  Especialista Iniciante
                </strong>

                <p>
                  Você alcançou 100 XP
                  em uma tecnologia.
                </p>
              </div>
            </div>
          )}
          {isExplorer && (
            <div className="achievement">
              <span>🗺️</span>

              <div>
                <strong>
                  Explorador Dev
                </strong>

                <p>
                  Você já explorou 3 ou mais tecnologias diferentes.
                </p>
              </div>
            </div>
          )}
          {isBuilder && (
            <div className="achievement">
              <span>🛠️</span>
              <div>
                <strong>
                  Construtor
                </strong>

                <p>
                  Você já construiu mais de 3 projetos.
                </p>
              </div>
            </div>
          )}
          
        </section>
      </div>
      <Footer/>
    </main>
  )
}

export default App
