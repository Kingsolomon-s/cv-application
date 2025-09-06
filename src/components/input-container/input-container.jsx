import { useState } from 'react';
import '../../styles/input-container.css';
import Education from './education';
import PersonalInformation from './personal-information';
import ProfessionalExperience from './profession-experience';
import Profile from './profile';
import Projects from './projects';
import Skills from './skills';
import Template from './template';
import { icons } from '../../assets/icons/icons';

function InputContainer({
  personal,
  profile,
  professional,
  projects,
  education,
  skills,
  createProfessionData,
  createProjectData,
  createEducationData,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [activeEdit, setActiveEdit] = useState({
    section: null,
    entryId: null,
  });

  const { personalData, setPersonalData } = personal;
  const { profileData, setProfileData } = profile;
  const { professionalData, setProfessionalData } = professional;
  const { projectData, setProjectData } = projects;
  const { educationData, setEducationData } = education;
  const { skillsData, setSkillsData } = skills;

  const handleEditingClick = (section, dataId) => {
    setIsEditing(true);
    setActiveEdit({ section, entryId: dataId });
  };

  const handleAddEntry = (section, newData) => {
    let updated;
    if (section === 2) {
      updated = [...professionalData, newData];
      setProfessionalData(updated);
    } else if (section === 3) {
      updated = [...projectData, newData];
      setProjectData(updated);
    } else if (section === 4) {
      updated = [...educationData, newData];
      setEducationData(updated);
    }

    handleEditingClick(section, newData.id);
  };

  const handleDeleteEntry = (section, dataId) => {
    let updated;
    if (section === 2) {
      updated = professionalData.filter((item) => item.id !== dataId);
      setProfessionalData(updated);
    } else if (section === 3) {
      updated = projectData.filter((item) => item.id !== dataId);
      setProjectData(updated);
    } else if (section === 4) {
      updated = educationData.filter((item) => item.id !== dataId);
      setEducationData(updated);
    }

    if (activeEdit.section === section && activeEdit.entryId === dataId) {
      setIsEditing(false);
      setActiveEdit({ section: null, entryId: null });
    }
  };

  const handleDeleteClick = (section, dataId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this entry?'
    );
    if (confirmDelete) {
      handleDeleteEntry(section, dataId);
    }
  };

  let editedCard;
  switch (activeEdit.section) {
    case 0:
      editedCard = (
        <PersonalInformation
          setIsEditing={setIsEditing}
          personalData={personalData}
          setPersonalData={setPersonalData}
        />
      );
      break;

    case 1:
      editedCard = (
        <Profile
          setIsEditing={setIsEditing}
          profileData={profileData}
          setProfileData={setProfileData}
        />
      );
      break;

    case 2:
      editedCard = (
        <ProfessionalExperience
          setIsEditing={setIsEditing}
          professionalExperience={professionalData}
          setProfessionalExperience={setProfessionalData}
          activeJobId={activeEdit.entryId}
          onDelete={(dataId) => handleDeleteClick(2, dataId)}
        />
      );
      break;

    case 3:
      editedCard = (
        <Projects
          setIsEditing={setIsEditing}
          projectData={projectData}
          setProjectData={setProjectData}
          activeProjectId={activeEdit.entryId}
          onDelete={(dataId) => handleDeleteClick(3, dataId)}
        />
      );
      break;

    case 4:
      editedCard = (
        <Education
          setIsEditing={setIsEditing}
          educationData={educationData}
          setEducationData={setEducationData}
          activeEducationId={activeEdit.entryId}
          onDelete={(dataId) => handleDeleteClick(4, dataId)}
        />
      );
      break;

    case 5:
      editedCard = (
        <Skills
          setIsEditing={setIsEditing}
          skillsData={skillsData}
          setSkillsData={setSkillsData}
        />
      );
      break;

    default:
      editedCard = null;
  }

  return (
    <div className="input-container">
      {isEditing ? (
        editedCard
      ) : (
        <>
          <div
            className="personal-info-template"
            onClick={() => handleEditingClick(0, null)}
          >
            <p className="your-name">{personalData.fullName || 'Your Name'}</p>
            <p className="personal-para">
              <span>
                <img src={icons.email} alt="email logo" />
              </span>
              {personalData.email || 'Email'}
            </p>
            <p className="personal-para">
              <span>
                <img src={icons.phone} alt="Phone logo" />
              </span>
              {personalData.phone || 'Phone'}
            </p>
            <p className="personal-para">
              <span>
                <img src={icons.location} alt="Location logo" />
              </span>
              Address
            </p>
            <div className="edit-logo">
              <span>
                <img src={icons.edit} alt="edit logo" />
              </span>
            </div>
          </div>

          <div className="profile" onClick={() => handleEditingClick(1, null)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span className="img-span">
                <img src={icons.profile} alt="Profile Logo" />
              </span>
              <span className="para">Profile</span>
            </div>
          </div>

          <Template
            svg={icons.pro}
            spanPara="Professional Experience"
            data={professionalData}
            isActive={activeEdit.section === 2}
            onShow={() => setActiveEdit({ section: 2, entryId: null })}
            onEdit={(dataId) => handleEditingClick(2, dataId)}
            onAdd={() => handleAddEntry(2, createProfessionData())}
          />

          <Template
            svg={icons.project}
            spanPara="Projects"
            data={projectData}
            isActive={activeEdit.section === 3}
            onShow={() => setActiveEdit({ section: 3, entryId: null })}
            onEdit={(dataId) => handleEditingClick(3, dataId)}
            onAdd={() => handleAddEntry(3, createProjectData())}
          />

          <Template
            svg={icons.education}
            spanPara="Education"
            data={educationData}
            isActive={activeEdit.section === 4}
            onShow={() => setActiveEdit({ section: 4, entryId: null })}
            onEdit={(dataId) => handleEditingClick(4, dataId)}
            onAdd={() => handleAddEntry(4, createEducationData())}
          />
          <div className="skills" onClick={() => handleEditingClick(5, null)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span className="img-span">
                <img src={icons.skill} alt="Skill logo" />
              </span>
              <span className="para">Skills</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default InputContainer;
