import '../../styles/preview.css';
import { icons } from '../../assets/icons/icons';
import { scaleCV } from '../../scale';

window.addEventListener('resize', scaleCV);
window.addEventListener('load', scaleCV);
function Preview({
  personal,
  profile,
  professional,
  projects,
  education,
  skills,
}) {
  console.log(personal);
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
    });
  };

  const formatDateRange = (startDate, endDate) => {
    const start = formatDate(startDate);
    const end = endDate ? formatDate(endDate) : 'Present';
    return `${start} - ${end}`;
  };

  const formatDescription = (description) => {
    if (!description) return null;

    const lines = description.split('\n').filter((line) => line.trim() !== '');

    if (lines.length <= 1) {
      return <p className="description-text">{description}</p>;
    }

    return (
      <ul className="description-list">
        {lines.map((line, index) => (
          <li key={index} className="description-item">
            {line.trim()}
          </li>
        ))}
      </ul>
    );
  };
  return (
    <div className="preview-container">
      <div className="cv-wrapper">
        <div className="cv-preview">
          <header className="cv-header">
            <div className="header-main">
              <h1 className="full-name">{personal.fullName || 'Your Name'}</h1>
              <h2 className="professional-title">
                {personal.professionalTitle}
              </h2>
            </div>

            <div className="contact-info">
              <div className="contact-grid">
                {personal.email && (
                  <div className="contact-item">
                    <span className="contact-icon">
                      <img src={icons.mailIcon} alt="Email icon" />
                    </span>
                    <span className="contact-text">{personal.email}</span>
                  </div>
                )}
                {personal.phone && (
                  <div className="contact-item">
                    <span className="contact-icon">
                      <img src={icons.phoneIcon} alt="Phone icon" />
                    </span>
                    <span className="contact-text">{personal.phone}</span>
                  </div>
                )}
                {personal.location && (
                  <div className="contact-item">
                    <span className="contact-icon">
                      <img src={icons.locationIcon} alt="location icon" />
                    </span>
                    <span className="contact-text">{personal.location}</span>
                  </div>
                )}
                {personal.linkedIn && (
                  <div className="contact-item">
                    <span className="contact-icon">
                      <img src={icons.linkedInIcon} alt="linkedIn icon" />
                    </span>
                    <span className="contact-text">{personal.linkedIn}</span>
                  </div>
                )}
                {personal.github && (
                  <div className="contact-item">
                    <span className="contact-icon">
                      <img src={icons.githubIcon} alt="github icon" />
                    </span>
                    <span className="contact-text">{personal.github}</span>
                  </div>
                )}
              </div>
            </div>
          </header>

          {profile && (
            <section className="cv-section">
              <h3 className="section-title">Profile</h3>
              <div className="section-content">
                <p className="profile-text">{profile}</p>
              </div>
            </section>
          )}

          {professional &&
            professional.length > 0 &&
            professional.some((exp) => exp.jobTitle) && (
              <section className="cv-section">
                <h3 className="section-title">Professional Experience</h3>
                <div className="section-content">
                  {professional.map(
                    (exp, index) =>
                      exp.jobTitle && (
                        <div key={exp.id || index} className="experience-item">
                          <div className="experience-header">
                            <div className="experience-title-group">
                              <h4 className="job-title">{exp.jobTitle}</h4>
                              <h5 className="employer">{exp.employer}</h5>
                            </div>
                            <div className="experience-meta">
                              <span className="date-range">
                                {formatDateRange(exp.startDate, exp.endDate)}
                              </span>
                              {exp.location && (
                                <span className="location">{exp.location}</span>
                              )}
                            </div>
                          </div>
                          {exp.description && (
                            <div className="experience-description">
                              {formatDescription(exp.description)}
                            </div>
                          )}
                        </div>
                      )
                  )}
                </div>
              </section>
            )}

          {projects &&
            projects.length > 0 &&
            projects.some((proj) => proj.projectTitle) && (
              <section className="cv-section">
                <h3 className="section-title">Projects</h3>
                <div className="section-content">
                  {projects.map(
                    (proj, index) =>
                      proj.projectTitle && (
                        <div key={proj.id || index} className="project-item">
                          <div className="project-header">
                            <div className="project-title-group">
                              <h4 className="project-title">
                                {proj.projectTitle}
                              </h4>
                              {proj.subTitle && (
                                <h5 className="project-subtitle">
                                  {proj.subTitle}
                                </h5>
                              )}
                            </div>
                            <div className="project-meta">
                              <span className="date-range">
                                {formatDateRange(proj.startDate, proj.endDate)}
                              </span>
                            </div>
                          </div>
                          {proj.description && (
                            <div className="project-description">
                              {formatDescription(proj.description)}
                            </div>
                          )}
                        </div>
                      )
                  )}
                </div>
              </section>
            )}

          {education &&
            education.length > 0 &&
            education.some((edu) => edu.school || edu.degree) && (
              <section className="cv-section">
                <h3 className="section-title">Education</h3>
                <div className="section-content">
                  {education.map(
                    (edu, index) =>
                      (edu.school || edu.degree) && (
                        <div key={edu.id || index} className="education-item">
                          <div className="education-header">
                            <div className="education-title-group">
                              {edu.degree && (
                                <h4 className="degree">{edu.degree}</h4>
                              )}
                              {edu.school && (
                                <h5 className="school">{edu.school}</h5>
                              )}
                            </div>
                            <div className="education-meta">
                              <span className="date-range">
                                {formatDateRange(edu.startDate, edu.endDate)}
                              </span>
                              {edu.location && (
                                <span className="location">{edu.location}</span>
                              )}
                            </div>
                          </div>
                          {edu.description && (
                            <div className="education-description">
                              {formatDescription(edu.description)}
                            </div>
                          )}
                        </div>
                      )
                  )}
                </div>
              </section>
            )}

          {skills && Object.values(skills).some((skill) => skill) && (
            <section className="cv-section">
              <h3 className="section-title">Skills</h3>
              <div className="section-content">
                <div className="skills-grid">
                  {skills.technologies && (
                    <div className="skill-category">
                      <h4 className="skill-category-title">Technologies — </h4>
                      <p className="skill-list">{skills.technologies}</p>
                    </div>
                  )}
                  {skills.tools && (
                    <div className="skill-category">
                      <h4 className="skill-category-title">Tools — </h4>
                      <p className="skill-list">{skills.tools}</p>
                    </div>
                  )}
                  {skills.softSkills && (
                    <div className="skill-category">
                      <h4 className="skill-category-title">Soft Skills — </h4>
                      <p className="skill-list">{skills.softSkills}</p>
                    </div>
                  )}
                  {skills.interest && (
                    <div className="skill-category">
                      <h4 className="skill-category-title">Interests —</h4>
                      <p className="skill-list">{skills.interest}</p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default Preview;
