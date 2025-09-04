import { useState } from 'react';
import checkmarkSvg from '../../assets/icons/checkmark.svg';

const inputFields = [
  {
    label: 'Full name',
    name: 'fullName',
    type: 'text',
    autoComplete: 'name',
    placeHolder: 'Enter your first- and last name',
  },
  {
    label: 'Professional title',
    name: 'professionalTitle',
    type: 'text',
    autoComplete: 'organization-title',
    placeHolder: 'Target position or current role',
  },
  {
    label: 'Email',
    name: 'email',
    type: 'email',
    autoComplete: 'email',
    placeHolder: 'Enter email',
  },
  {
    label: 'Phone',
    name: 'phone',
    type: 'tel',
    autoComplete: 'tel',
    placeHolder: 'Enter Phone',
  },
  {
    label: 'Location',
    name: 'location',
    type: 'text',
    autoComplete: 'address-level2',
    placeHolder: 'City, Country',
  },
  {
    label: 'LinkedIn',
    name: 'linkedIn',
    type: 'url',
    autoComplete: 'url',
    placeHolder: 'Enter LinkedIn',
  },
  {
    label: 'GitHub',
    name: 'github',
    type: 'url',
    autoComplete: 'url',
    placeHolder: 'Enter Github',
  },
];

function PersonalInformation({ setIsEditing }) {
  const [personalInfo, setPersonalInfo] = useState({
    fullName: '',
    professionalTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedIn: '',
    github: '',
  });

  const handleInputChange = (e) => {
    const newPersonalInfo = {
      ...personalInfo,
      [e.target.name]: e.target.value,
    };
    setPersonalInfo(newPersonalInfo);
  };

  return (
    <div className="edit-container">
      <div className="edit-personal-details">
        <h2>Edit Personal Details</h2>
        <form>
          {inputFields.map((field) => (
            <div key={field.name} className="form-field">
              <label htmlFor={field.name}>{field.label}</label>
              <input
                type={field.type}
                id={field.name}
                name={field.name}
                value={personalInfo[field.name]}
                placeholder={field.placeHolder}
                onChange={handleInputChange}
                autoComplete={field.autoComplete}
              />
            </div>
          ))}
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

export default PersonalInformation;
