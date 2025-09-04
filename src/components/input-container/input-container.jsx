import { useState } from 'react';
import '../../styles/input-container.css';
import Education from './education';
import PersonalInformation from './personal-information';
import ProfessionalExperience from './profession-experience';
import Profile from './profile';
import Projects from './projects';
import Skills from './skills';

import emailSvg from '../../assets/icons/email.svg';
import phoneSvg from '../../assets/icons/phone.svg';
import addressSvg from '../../assets/icons/location.svg';
import editSvg from '../../assets/icons/edit.svg';
import proSvg from '../../assets/icons/pro.svg';
import arrowDown from '../../assets/icons/arrow-down.svg';
import profileSvg from '../../assets/icons/profile.svg';
import educationSvg from '../../assets/icons/education.svg';
import skillSvg from '../../assets/icons/skill.svg';
import addSvg from '../../assets/icons/add.svg';
import projectSvg from '../../assets/icons/project.svg';

function Template({
  svg,
  spanPara,
  overview,
  isActive,
  onShow,
  onEdit,
  onAdd,
}) {
  return (
    <div className={isActive ? 'template grid' : 'template'} onClick={onShow}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span className="img-span">
            <img src={svg} alt="Professional logo" />
          </span>
          <span className="para">{spanPara}</span>
        </div>
        <span className="arrow-down">
          <img src={arrowDown} alt="arrow down logo" />
        </span>
      </div>
      <div className="entry-container">
        <div className="entry" onClick={onEdit}>
          {overview || 'New Entry'}
        </div>

        <button className="entry-btn" onClick={onAdd}>
          <span style={{ maxWidth: '25px', height: '25px' }}>
            <img src={addSvg} alt="add logo" />
          </span>
          Add Entry
        </button>
      </div>
    </div>
  );
}

const initialProfessionData = {
  jobTitle: '',
  employer: '',
  startDate: '',
  endDate: '',
  location: '',
  description: '',
};

function InputContainer() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [professionalExperience, setProfessionalExperience] = useState(
    initialProfessionData
  );

  const handleEditingClick = (index) => {
    setActiveIndex(index);
    setIsEditing(true);
  };

  const handleAddEntry = (index) => {
    handleEditingClick(index);
    const newData = { ...professionalExperience, jobTitle: '' };
    setProfessionalExperience(newData);
  };

  let editedCard;
  if (activeIndex === 0) {
    editedCard = <PersonalInformation setIsEditing={setIsEditing} />;
  } else if (activeIndex === 1) {
    editedCard = <Profile setIsEditing={setIsEditing} />;
  } else if (activeIndex === 2) {
    editedCard = (
      <ProfessionalExperience
        setIsEditing={setIsEditing}
        professionalExperience={professionalExperience}
        setProfessionalExperience={setProfessionalExperience}
      />
    );
  } else if (activeIndex === 3) {
    editedCard = <Projects setIsEditing={setIsEditing} />;
  } else if (activeIndex === 4) {
    editedCard = <Education setIsEditing={setIsEditing} />;
  } else if (activeIndex === 5) {
    editedCard = <Skills setIsEditing={setIsEditing} />;
  }

  return (
    <div className="input-container">
      {isEditing ? (
        editedCard
      ) : (
        <>
          <div
            className="personal-info-template"
            onClick={() => handleEditingClick(0)}
          >
            <p className="your-name">Your name</p>
            <p className="personal-para">
              <span>
                <img src={emailSvg} alt="email logo" />
              </span>
              Email
            </p>
            <p className="personal-para">
              <span>
                <img src={phoneSvg} alt="Phone logo" />
              </span>
              Phone
            </p>
            <p className="personal-para">
              <span>
                <img src={addressSvg} alt="Location logo" />
              </span>
              Address
            </p>
            <div className="edit-logo">
              <span>
                <img src={editSvg} alt="edit logo" />
              </span>
            </div>
          </div>

          <Template
            svg={profileSvg}
            spanPara="Profile"
            isActive={activeIndex === 1}
            onShow={() => setActiveIndex(1)}
            onEdit={() => handleEditingClick(1)}
          />

          <Template
            svg={proSvg}
            spanPara="Professional Experience"
            overview={professionalExperience.jobTitle}
            isActive={activeIndex === 2}
            onShow={() => setActiveIndex(2)}
            onEdit={() => handleEditingClick(2)}
            onAdd={() => handleAddEntry(2)}
          />

          <Template
            svg={projectSvg}
            spanPara="Projects"
            isActive={activeIndex === 3}
            onShow={() => setActiveIndex(3)}
            onEdit={() => handleEditingClick(3)}
          />

          <Template
            svg={educationSvg}
            spanPara="Education"
            isActive={activeIndex === 4}
            onShow={() => setActiveIndex(4)}
            onEdit={() => handleEditingClick(4)}
          />
          <div className="skills" onClick={() => handleEditingClick(5)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span className="img-span">
                <img src={skillSvg} alt="Skill logo" />
              </span>
              <span className="para">Skills</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
  // return <PersonalInformation />;
  // return <Profile />;
  // return <ProfessionalExperience />;
  // return <Projects />;
  // return <Education />;
  // return <Skills />;
}

export default InputContainer;
