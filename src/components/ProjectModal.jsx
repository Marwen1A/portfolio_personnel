export function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <div className="project-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="project-modal"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={project.name}
      >
        <button
          type="button"
          className="project-modal-close"
          onClick={onClose}
          aria-label="Fermer le projet"
        >
          ×
        </button>

        <div className="project-modal-visual">
          <img src={project.image} alt={project.name} />
        </div>

        <div className="project-modal-content">
          <p className="project-modal-kicker">{project.category}</p>
          <h3>{project.name}</h3>
          <p className="project-modal-summary">{project.summary}</p>
          <p className="project-modal-description">{project.description}</p>

          <div className="tag-row">
            {project.stack.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
