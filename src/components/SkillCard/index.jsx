import './style.css'

function SkillCard ({technology, xp}){
    const progress = Math.max(0, Math.min((xp / 200) * 100, 100))

    return(
        <article className='skill-card'>
            <div className='skill-card__header'>
                <h3 className='skill-card__technology'>{technology}</h3>
                <span className='skill-card__xp'>{xp} XP</span>
            </div>
            <div
                className='skill-card__progress'
                role='progressbar'
                aria-label={`Progresso de ${technology}`}
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div
                    className='skill-card__progress-fill'
                    style={{width: `${progress}%`}}
                />
            </div>
        </article>
    )
}

export default SkillCard