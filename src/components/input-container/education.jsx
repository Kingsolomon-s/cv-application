import { icons } from '../../assets/icons/icons';

const inputFields = [
  {
    label: 'Degree',
    name: 'degree',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'Enter Degree / Field Of Study',
  },
  {
    label: 'School',
    name: 'school',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'Enter school / university',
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

function Education({
  setIsEditing,
  educationData,
  setEducationData,
  activeEducationId,
  onDelete,
}) {
  console.log(educationData);

  const activeEducationData = educationData.find((data) => {
    return data.id === activeEducationId;
  });
  const handleInputChange = (e, dataId) => {
    const newEducationData = educationData.map((d) => {
      if (d.id === dataId) {
        return { ...d, [e.target.name]: e.target.value };
      } else {
        return d;
      }
    });
    setEducationData(newEducationData);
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
                value={activeEducationData[field.name]}
                placeholder={field.placeHolder}
                onChange={(e) => handleInputChange(e, activeEducationData.id)}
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
              value={activeEducationData.description}
              onChange={(e) => handleInputChange(e, activeEducationData.id)}
              id="description"
              placeholder="e.g. Relevant coursework, honors, activities"
            />
          </div>
          <button
            type="button"
            className="delete-btn"
            onClick={() => onDelete(activeEducationData.id)}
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

export default Education;
