export function ProjectCard({ project, index, onSelect }) {
  return (
    <article
      className="project-card"
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect()
        }
      }}
    >
      <div className="project-header">
        <span className="project-index">0{index + 1}</span>
        <span className="project-category">{project.category}</span>
      </div>

      <div className="project-visual">
        <img src={project.image} alt={project.name} />
      </div>

      <h3>{project.name}</h3>
      <p className="project-summary">{project.summary}</p>

      <div className="tag-row">
        {project.stack.map((tag) => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  )
}
