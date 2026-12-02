import './style.css'

function ProjectFilter({ 
  statusFilterProject,
  onStatusChangeProject,
  techFilterProject,
  onTechChangeProject,
  clearfiltersProject
}) {
  return (
    <section className='mission-filters'>
      <div className='mission-filters__container'>
        <div className='mission-filters__group'>
          <label htmlFor='status-filter'>
            Status
          </label>
          <select 
            id='status-filter'
            value={statusFilterProject}
            onChange={(e) => onStatusChangeProject(e.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Concluído">Concluído</option>
          </select>
        </div>
        <div className='mission-filters__group'>
          <label htmlFor='technology-filter'>Tecnologia:</label>
            <select 
              id='technology-filter'
              value={techFilterProject}
              onChange={(e) => onTechChangeProject(e.target.value)}>
              {
                  ['Todas', 'React', 'HTML', 'CSS', 'Git', 'Debug', 'JavaScript', 'IA', 'Python']
                  .map((option) => (
                      <option key={option} value={option}>{option}</option>
                  ))
              }
            </select>
        </div>
      </div>
        <button
          type='button'
          className='mission-search__clear'
          onClick={(e) => clearfiltersProject(e.target.value)}
        >
          Limpar filtro
        </button>
    </section>
  )
}

export default ProjectFilter