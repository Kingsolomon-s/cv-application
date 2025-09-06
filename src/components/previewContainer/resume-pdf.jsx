import React from 'react';
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
  Font,
} from '@react-pdf/renderer';

import mailIcon from '../../assets/images/mail.png';
import phoneIcon from '../../assets/images/phone.png';
import locationIcon from '../../assets/images/location.png';
import githubIcon from '../../assets/images/github.png';
import linkedInIcon from '../../assets/images/linkedIn.png';
import LatoRegular from '../../assets/fonts/Lato-Regular.ttf';
import LatoBold from '../../assets/fonts/Lato-Bold.ttf';
import LatoItalic from '../../assets/fonts/Lato-Italic.ttf';

Font.register({
  family: 'Lato',
  fonts: [
    { src: LatoRegular, fontWeight: 'normal' },
    { src: LatoBold, fontWeight: 'bold' },
    { src: LatoItalic, fontStyle: 'italic' },
  ],
});

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Lato',
    padding: '15mm',
    fontSize: 11,
    color: '#000',
    lineHeight: 1.4,
  },
  header: {
    paddingBottom: 10,
    marginBottom: 8,
  },
  fullName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },
  professionalTitle: {
    fontSize: 13,
    fontWeight: 400,
    color: '#000',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 10,
    textAlign: 'center',
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    fontSize: 11,
    color: '#000',
    gap: 12,
    justifyContent: 'center',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',

    marginRight: 4,
  },
  icon: {
    width: 15,
    height: 15,
    marginRight: 4,
  },
  section: {
    marginBottom: 7,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    borderBottom: '2px solid #000',
    paddingBottom: 3,
  },
  profileText: {
    fontStyle: 'italic',
    fontWeight: 500,
    fontSize: 11,
    lineHeight: 1.6,
    color: '#000',
    textAlign: 'justify',
  },
  item: {
    marginBottom: 15,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 3,
  },
  itemTitleGroup: {
    flex: 1,
    paddingRight: 10,
  },
  itemTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 3,
  },
  itemSubtitle: {
    fontStyle: 'italic',
    fontSize: 11,
    fontWeight: 500,
    color: '#000',
  },
  itemMeta: {
    textAlign: 'right',
    flexShrink: 0,
    fontSize: 11,
    color: '#000',
  },
  location: {
    fontSize: 9,
    color: '#000',
    fontStyle: 'italic',
  },
  descriptionList: {
    marginLeft: 10,
    fontSize: 11,
    lineHeight: 1.5,
    color: '#000',
    marginBottom: -12,
  },
  descriptionListItem: {
    flexDirection: 'row',
    marginBottom: 1,
  },
  skillsText: {
    fontSize: 11,
    lineHeight: 1.4,
    color: '#000',
    marginBottom: 5,
  },
  skillCategoryTitle: {
    fontWeight: 'bold',
    color: '#000',
  },
});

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
    return <Text style={styles.descriptionText}>{description}</Text>;
  }

  return (
    <View style={styles.descriptionList}>
      {lines.map((line, index) => (
        <View key={index} style={styles.descriptionListItem}>
          <Text style={{ marginRight: 5 }}>•</Text>
          <Text style={{ flex: 1 }}>{line.trim()}</Text>
        </View>
      ))}
    </View>
  );
};

const ResumePDF = ({
  personal,
  profile,
  professional,
  projects,
  education,
  skills,
}) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.fullName}>{personal.fullName || 'Your Name'}</Text>
        <Text style={styles.professionalTitle}>
          {personal.professionalTitle}
        </Text>
        <View style={styles.contactRow}>
          {personal.email && (
            <View style={styles.contactItem}>
              <Image style={styles.icon} src={mailIcon} />
              <Text>{personal.email}</Text>
            </View>
          )}
          {personal.phone && (
            <View style={styles.contactItem}>
              <Image style={styles.icon} src={phoneIcon} />
              <Text>{personal.phone}</Text>
            </View>
          )}
          {personal.location && (
            <View style={styles.contactItem}>
              <Image style={styles.icon} src={locationIcon} />
              <Text>{personal.location}</Text>
            </View>
          )}
          {personal.linkedIn && (
            <View style={styles.contactItem}>
              <Image style={styles.icon} src={linkedInIcon} />
              <Text>{personal.linkedIn}</Text>
            </View>
          )}
          {personal.github && (
            <View style={styles.contactItem}>
              <Image style={styles.icon} src={githubIcon} />
              <Text>{personal.github}</Text>
            </View>
          )}
        </View>
      </View>

      {profile && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Profile</Text>
          <Text style={styles.profileText}>{profile}</Text>
        </View>
      )}

      {professional && professional.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Professional Experience</Text>
          {professional.map((exp, index) =>
            exp && exp.jobTitle ? (
              <View key={exp.id || index} style={styles.item}>
                <View style={styles.itemHeader}>
                  <View style={styles.itemTitleGroup}>
                    <Text style={styles.itemTitle}>{exp.jobTitle}</Text>
                    <Text style={styles.itemSubtitle}>{exp.employer}</Text>
                  </View>
                  <View style={styles.itemMeta}>
                    <Text>{formatDateRange(exp.startDate, exp.endDate)}</Text>
                    {exp.location && <Text>{exp.location}</Text>}
                  </View>
                </View>
                {exp.description && formatDescription(exp.description)}
              </View>
            ) : null
          )}
        </View>
      )}

      {projects && projects.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Projects</Text>
          {projects.map((proj, index) =>
            proj && proj.projectTitle ? (
              <View key={proj.id || index} style={styles.item}>
                <View style={styles.itemHeader}>
                  <View style={styles.itemTitleGroup}>
                    <Text style={styles.itemTitle}>{proj.projectTitle}</Text>
                    {proj.subTitle && (
                      <Text style={styles.itemSubtitle}>{proj.subTitle}</Text>
                    )}
                  </View>
                  <View style={styles.itemMeta}>
                    <Text>{formatDateRange(proj.startDate, proj.endDate)}</Text>
                  </View>
                </View>
                {proj.description && formatDescription(proj.description)}
              </View>
            ) : null
          )}
        </View>
      )}

      {education && education.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Education</Text>
          {education.map((edu, index) =>
            edu && (edu.school || edu.degree) ? (
              <View key={edu.id || index} style={styles.item}>
                <View style={styles.itemHeader}>
                  <View style={styles.itemTitleGroup}>
                    <Text style={styles.itemTitle}>{edu.degree}</Text>
                    <Text style={styles.itemSubtitle}>{edu.school}</Text>
                  </View>
                  <View style={styles.itemMeta}>
                    <Text>{formatDateRange(edu.startDate, edu.endDate)}</Text>
                    {edu.location && <Text>{edu.location}</Text>}
                  </View>
                </View>
                {edu.description && formatDescription(edu.description)}
              </View>
            ) : null
          )}
        </View>
      )}

      {skills && Object.values(skills).some((skill) => skill) && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills and Interests</Text>
          <View style={styles.skillsContainer}>
            {skills.technologies && (
              <Text style={styles.skillsText}>
                <Text style={styles.skillCategoryTitle}>Technologies</Text>:{' '}
                {skills.technologies}
              </Text>
            )}
            {skills.tools && (
              <Text style={styles.skillsText}>
                <Text style={styles.skillCategoryTitle}>Tools</Text>:{' '}
                {skills.tools}
              </Text>
            )}
            {skills.softSkills && (
              <Text style={styles.skillsText}>
                <Text style={styles.skillCategoryTitle}>Soft Skills</Text>:{' '}
                {skills.softSkills}
              </Text>
            )}
            {skills.interest && (
              <Text style={styles.skillsText}>
                <Text style={styles.skillCategoryTitle}>Interests</Text>:{' '}
                {skills.interest}
              </Text>
            )}
          </View>
        </View>
      )}
    </Page>
  </Document>
);

export default ResumePDF;
