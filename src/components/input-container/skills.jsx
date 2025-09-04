import { useState } from 'react';
import checkmarkSvg from '../../assets/icons/checkmark.svg';

const inputFields = [
  {
    label: 'Technologies',
    name: 'technologies',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'HTML, CSS, JavaScript, Version Control(Git)',
  },
  {
    label: 'Tools',
    name: 'tools',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'VS Code, Github, DevTools',
  },
  {
    label: 'Soft Skills',
    name: 'softSkills',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'Communication, Team Collaboration',
  },
  {
    label: 'Interest',
    name: 'interest',
    type: 'text',
    autoComplete: 'off',
    placeHolder: 'Chess, UI design',
  },
];

function Skills({ setIsEditing }) {
  const [skillsInput, setSkillsInput] = useState({
    technologies: '',
    tools: '',
    softSkills: '',
    interest: '',
  });

  const handleInputChange = (e) => {
    const newSkillsInput = { ...skillsInput, [e.target.name]: e.target.value };
    setSkillsInput(newSkillsInput);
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
                value={skillsInput[field.name]}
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

export default Skills;
