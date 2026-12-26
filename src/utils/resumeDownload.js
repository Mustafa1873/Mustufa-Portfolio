import { jsPDF } from 'jspdf';
import {
  PROFILE,
  EDUCATION,
  FEATURED_PROJECT,
  EXPERIENCE,
  CERTIFICATIONS,
  SKILLS,
} from '../data/portfolioData';

/**
 * Generates and downloads a clean, ATS-ready PDF resume using the exact
 * information from the user's supplied resume.
 */
export function downloadResumePdf() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 48;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const addSectionHeading = (title) => {
    y += 12;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(11, 18, 32);
    doc.text(title.toUpperCase(), margin, y);
    y += 5;
    doc.setDrawColor(0, 184, 217);
    doc.setLineWidth(1);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  const addWrappedText = (text, fontSize = 10, style = 'normal', color = [30, 41, 59], indent = 0) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, maxWidth - indent);
    doc.text(lines, margin + indent, y);
    y += lines.length * (fontSize + 3.5);
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(11, 18, 32);
  doc.text(PROFILE.name.toUpperCase(), pageWidth / 2, y, { align: 'center' });
  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `${PROFILE.location}  |  ${PROFILE.email}  |  LinkedIn: jariwala-gulam-mustufa-ar-ssgp-dte`,
    pageWidth / 2,
    y,
    { align: 'center' }
  );
  y += 10;

  // Professional Summary
  addSectionHeading('Professional Summary');
  addWrappedText(PROFILE.summary, 10);

  // Education
  addSectionHeading('Education');
  EDUCATION.forEach((edu) => {
    addWrappedText(`${edu.degree} — ${edu.period}`, 10, 'bold', [11, 18, 32]);
    addWrappedText(edu.institution, 9.5, 'normal', [51, 65, 85]);
    addWrappedText(`${edu.scoreLabel}: ${edu.scoreValue}`, 9.5, 'normal', [51, 65, 85]);
    y += 4;
  });

  // Technical Skills
  addSectionHeading('Technical Skills');
  const technicalSkills = SKILLS.filter((s) => s.category !== 'Tools')
    .map((s) => s.name)
    .join(', ');
  const toolSkills = SKILLS.filter((s) => s.category === 'Tools')
    .map((s) => s.name)
    .join(', ');
  addWrappedText(`Automation & Robotics (foundational knowledge): ${technicalSkills}`, 9.5);
  y += 2;
  addWrappedText(`Tools: ${toolSkills}`, 9.5);

  // Projects
  addSectionHeading('Projects');
  addWrappedText(FEATURED_PROJECT.title, 10.5, 'bold', [11, 18, 32]);
  addWrappedText(`Technologies: ${FEATURED_PROJECT.technologies.join(', ')}`, 9.5, 'italic', [51, 65, 85]);
  y += 2;
  addWrappedText(`• ${FEATURED_PROJECT.description}`, 9.5, 'normal', [30, 41, 59], 4);
  addWrappedText(
    `• Applications: ${FEATURED_PROJECT.applications.join('; ')}.`,
    9.5,
    'normal',
    [30, 41, 59],
    4
  );

  // Experience
  addSectionHeading('Experience');
  EXPERIENCE.forEach((exp) => {
    addWrappedText(`${exp.position} — ${exp.duration}`, 10, 'bold', [11, 18, 32]);
    addWrappedText(`${exp.organization} | ${exp.subtitle}`, 9.5, 'italic', [51, 65, 85]);
    y += 2;
    exp.points.forEach((pt) => {
      addWrappedText(`• ${pt}`, 9.5, 'normal', [30, 41, 59], 4);
    });
  });

  // Certifications
  addSectionHeading('Certifications');
  CERTIFICATIONS.forEach((cert) => {
    addWrappedText(cert.title, 10, 'bold', [11, 18, 32]);
    cert.details.forEach((detail) => {
      addWrappedText(`• ${detail}`, 9.5, 'normal', [30, 41, 59], 4);
    });
  });

  // Languages
  addSectionHeading('Languages');
  addWrappedText(`Spoken Languages: ${PROFILE.languages.join(', ')}`, 9.5, 'normal', [30, 41, 59]);

  doc.save('Jariwala_Gulam_Mustafa_Resume.pdf');
}
