import { useState } from 'react';
import checkmarkSvg from '../../assets/icons/checkmark.svg';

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

function Projects({ setIsEditing }) {
  const [project, setProject] = useState({
    projectTitle: '',
    subTitle: '',
    startDate: '',
    endDate: '',
    description: '',
  });
  console.log(project);

  const handleInputChange = (e) => {
    const newProject = { ...project, [e.target.name]: e.target.value };
    setProject(newProject);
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
                value={project[field.name]}
                placeholder={field.placeHolder}
                onChange={handleInputChange}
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
              value={project.description}
              onChange={handleInputChange}
              id="description"
              placeholder="Describe your role and achievements"
            />
          </div>
        </form>
      </div>
      <div className="done-btn-container">
        <button className="done-btn" onClick={() => setIsEditing(false)}>
          <span>
            <img src={checkmarkSvg} alt="checkmark logo" />
          </span>
          Done
        </button>
      </div>
    </div>
  );
}

export default Projects;
