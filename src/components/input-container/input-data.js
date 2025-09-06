function createInitialInputData() {
  const initialPersonalData = {
    fullName: '',
    professionalTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedIn: '',
    github: '',
  };

  const createProfessionData = () => ({
    id: crypto.randomUUID(),
    jobTitle: '',
    employer: '',
    startDate: '',
    endDate: '',
    location: '',
    description: '',
  });

  const createProjectData = () => ({
    id: crypto.randomUUID(),
    projectTitle: '',
    subTitle: '',
    startDate: '',
    endDate: '',
    description: '',
  });

  const createEducationData = () => ({
    id: crypto.randomUUID(),
    school: '',
    degree: '',
    startDate: '',
    endDate: '',
    location: '',
    description: '',
  });

  const initialSkillsData = {
    technologies: '',
    tools: '',
    softSkills: '',
    interest: '',
  };
  return {
    initialPersonalData,
    createProfessionData,
    createProjectData,
    createEducationData,
    initialSkillsData,
  };
}

export default createInitialInputData;
