import { icons } from '../../assets/icons/icons';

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

function Skills({ setIsEditing, skillsData, setSkillsData }) {
  const handleInputChange = (e) => {
    const newSkillsData = { ...skillsData, [e.target.name]: e.target.value };
    setSkillsData(newSkillsData);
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
                value={skillsData[field.name]}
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
            <img src={icons.checkmark} alt="checkmark logo" />
          </span>
          Done
        </button>
      </div>
    </div>
  );
}

export default Skills;
