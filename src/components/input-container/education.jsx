import { useState } from 'react';
import checkmarkSvg from '../../assets/icons/checkmark.svg';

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

function Education({ setIsEditing }) {
  const [educationInput, setEducationInput] = useState({
    school: '',
    degree: '',
    startDate: '',
    endDate: '',
    location: '',
    description: '',
  });
  console.log(educationInput);
  const handleInputChange = (e) => {
    const newEducationInput = {
      ...educationInput,
      [e.target.name]: e.target.value,
    };
    setEducationInput(newEducationInput);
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
                value={educationInput[field.name]}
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
              value={educationInput.description}
              onChange={handleInputChange}
              id="description"
              placeholder="e.g. Relevant coursework, honors, activities"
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

export default Education;
