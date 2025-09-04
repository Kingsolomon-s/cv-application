import { useState } from 'react';
import checkmarkSvg from '../../assets/icons/checkmark.svg';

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
}) {
  console.log(professionalExperience);

  const handleInputChange = (e) => {
    const newProfessionalExperience = {
      ...professionalExperience,
      [e.target.name]: e.target.value,
    };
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
                value={professionalExperience[field.name]}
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
              value={professionalExperience.description}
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

export default ProfessionalExperience;
