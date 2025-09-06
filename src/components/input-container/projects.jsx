import { icons } from '../../assets/icons/icons';

const inputFields = [
  {
    label: 'Project title',
    name: 'projectTitle',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'Enter Project title',
  },
  {
    label: 'Sub title',
    name: 'subTitle',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'Enter sub title',
  },
  {
    label: 'Start Date',
    name: 'startDate',
    type: 'date',
    autoComplete: 'off',
    placeHolder: 'start date',
  },
  {
    label: 'End Date',
    name: 'endDate',
    type: 'date',
    autoComplete: 'off',
    placeHolder: 'start date',
  },
];

function Projects({
  setIsEditing,
  projectData,
  setProjectData,
  activeProjectId,
  onDelete,
}) {
  console.log(projectData);

  const activeProject = projectData.find((data) => {
    return data.id === activeProjectId;
  });

  const handleInputChange = (e, dataId) => {
    const newProjectData = projectData.map((d) => {
      if (d.id === dataId) {
        return { ...d, [e.target.name]: e.target.value };
      } else {
        return d;
      }
    });
    setProjectData(newProjectData);
  };

  return (
    <div className="edit-container">
      <div className="edit-project">
        <h2>Edit Entry</h2>
        <form>
          {inputFields.map((field) => (
            <div key={field.name} className="form-field">
              <label htmlFor={field.name}>{field.label}</label>
              <input
                type={field.type}
                id={field.name}
                name={field.name}
                value={activeProject[field.name]}
                placeholder={field.placeHolder}
                onChange={(e) => handleInputChange(e, activeProject.id)}
                autoComplete={field.autoComplete}
              />
            </div>
          ))}
          <div className="description-container">
            <label htmlFor="description" className="description">
              Description
            </label>
            <textarea
              type="textArea"
              name="description"
              value={activeProject.description}
              onChange={(e) => handleInputChange(e, activeProject.id)}
              id="description"
              placeholder="Describe your role and achievements"
            />
          </div>
          <button
            type="button"
            className="delete-btn"
            onClick={() => onDelete(activeProject.id)}
          >
            <img src={icons.trash} alt="delete icon" />
          </button>
        </form>
      </div>
      <div className="done-btn-container">
        <button className="done-btn" onClick={() => setIsEditing(false)}>
          <span>
            <img src={icons.checkmark} alt="checkmark logo" />
          </span>
          Done
        </button>
      </div>
    </div>
  );
}

export default Projects;
