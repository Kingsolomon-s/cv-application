import Navbar from './components/navbar/navbar.jsx';
import { Fragment, useState, useEffect } from 'react';
import './App.css';
import InputContainer from './components/input-container/input-container.jsx';
import createInitialInputData from './components/input-container/input-data.js';
import { pdf } from '@react-pdf/renderer';
import { saveAs } from 'file-saver';
import {
  loadFromLocalStorage,
  saveToLocalStorage,
} from './utils/local-storage-helpers.js';
import ResumePDF from './components/previewContainer/resume-pdf.jsx';
import Preview from './components/previewContainer/preview.jsx';

const {
  initialPersonalData,
  createProfessionData,
  createProjectData,
  createEducationData,
  initialSkillsData,
} = createInitialInputData();

function App() {
  const [personalData, setPersonalData] = useState(() =>
    loadFromLocalStorage('personalData', initialPersonalData)
  );
  const [profileData, setProfileData] = useState(() =>
    loadFromLocalStorage('profileData', '')
  );
  const [professionalData, setProfessionalData] = useState(() =>
    loadFromLocalStorage('professionalData', [createProfessionData()])
  );
  const [projectData, setProjectData] = useState(() =>
    loadFromLocalStorage('projectData', [createProjectData()])
  );
  const [educationData, setEducationData] = useState(() =>
    loadFromLocalStorage('educationData', [createEducationData()])
  );
  const [skillsData, setSkillsData] = useState(() =>
    loadFromLocalStorage('skillsData', initialSkillsData)
  );

  useEffect(
    () => saveToLocalStorage('personalData', personalData),
    [personalData]
  );
  useEffect(
    () => saveToLocalStorage('profileData', profileData),
    [profileData]
  );
  useEffect(
    () => saveToLocalStorage('professionalData', professionalData),
    [professionalData]
  );
  useEffect(
    () => saveToLocalStorage('projectData', projectData),
    [projectData]
  );
  useEffect(
    () => saveToLocalStorage('educationData', educationData),
    [educationData]
  );
  useEffect(() => saveToLocalStorage('skillsData', skillsData), [skillsData]);

  const handleDownload = async () => {
    try {
      const blob = await pdf(
        <ResumePDF
          personal={personalData}
          profile={profileData}
          professional={professionalData}
          projects={projectData}
          education={educationData}
          skills={skillsData}
        />
      ).toBlob();
      saveAs(blob, `${personalData.fullName || 'resume'}.pdf`);
    } catch (error) {
      console.error('Error: ', error);
    }
  };

  return (
    <Fragment>
      <Navbar onDownload={handleDownload} />
      <div className="container">
        <InputContainer
          personal={{ personalData, setPersonalData }}
          profile={{ profileData, setProfileData }}
          professional={{ professionalData, setProfessionalData }}
          projects={{ projectData, setProjectData }}
          education={{ educationData, setEducationData }}
          skills={{ skillsData, setSkillsData }}
          createProfessionData={createProfessionData}
          createEducationData={createEducationData}
          createProjectData={createProjectData}
        />
        <Preview
          personal={personalData}
          profile={profileData}
          professional={professionalData}
          projects={projectData}
          education={educationData}
          skills={skillsData}
        />
      </div>
    </Fragment>
  );
}
export default App;
