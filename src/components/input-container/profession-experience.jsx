import { icons } from '../../assets/icons/icons';

const inputFields = [
  {
    label: 'Job Title',
    name: 'jobTitle',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'Enter Job Title',
  },
  {
    label: 'Employer',
    name: 'employer',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'Enter employer',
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
  {
    label: 'Location',
    name: 'location',
    type: 'text',
    autoComplete: 'address-level2',
    placeHolder: 'City, Country',
  },
];

function ProfessionalExperience({
  setIsEditing,
  professionalExperience,
  setProfessionalExperience,
  activeJobId,
  onDelete,
}) {
  console.log(professionalExperience);

  const activeJob = professionalExperience.find((job) => {
    return job.id === activeJobId;
  });

  const handleInputChange = (e, jobId) => {
    const newProfessionalExperience = professionalExperience.map((p) => {
      if (p.id === jobId) {
        return { ...p, [e.target.name]: e.target.value };
      } else {
        return p;
      }
    });
    setProfessionalExperience(newProfessionalExperience);
  };

  return (
    <div className="edit-container">
      <div className="edit-professional-experience">
        <h2>Edit Entry</h2>
        <form>
          {inputFields.map((field) => (
            <div key={field.name} className="form-field">
              <label htmlFor={field.name}>{field.label}</label>
              <input
                type={field.type}
                id={field.name}
                name={field.name}
                value={activeJob[field.name]}
                placeholder={field.placeHolder}
                onChange={(e) => handleInputChange(e, activeJob.id)}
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
              value={activeJob.description}
              onChange={(e) => handleInputChange(e, activeJob.id)}
              id="description"
              placeholder="Describe your role and achievements"
            />
          </div>
          <button
            type="button"
            className="delete-btn"
            onClick={() => onDelete(activeJob.id)}
          >
            <img src={icons.trash} alt="delete icon" />
          </button>
        </form>
      </div>
      <div className="done-btn-container">
        <button className="done-btn" onClick={() => setIsEditing(false)}>
          <span>
            <img src={icons.checkmark} alt="checkmark icon" />
          </span>
          Done
        </button>
      </div>
    </div>
  );
}

export default ProfessionalExperience;
