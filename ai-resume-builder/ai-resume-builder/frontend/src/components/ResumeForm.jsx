import { useState } from 'react';

function ResumeForm({ onAnalyze }) {
  const [formData, setFormData] = useState({
    fullName: '',
    currentTitle: '',
    experienceYears: 0,
    skills: '', // Comma separated string
    targetRole: 'Software Engineer', // Default
    email: '',
    phone: '',
    location: '',
    // Work Experience fields
    companyName: '',
    jobTitle: '',
    jobDuration: '',
    jobLocation: '',
    jobDescription: '',
    // Education fields - Course, College, Year, CGPA
    course: '',
    otherCourse: '',
    college: '',
    year: '',
    cgpa: '',
    certifications: '', // New field for user certifications
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Auto-generate summary
    const skillsList = formData.skills.split(',').slice(0, 3).join(', ');
    const autoSummary = `Dedicated ${formData.currentTitle} with ${formData.experienceYears}+ years of experience. Expert in ${skillsList || 'various technologies'} and passionate about driving results in a ${formData.targetRole} role.`;

    const skillsListArr = formData.skills.split(',').map((s) => s.trim()).filter(Boolean);
    
    // Process course
    const finalCourse = formData.course === 'Others' ? formData.otherCourse : formData.course;
    
    const payload = {
      ...formData,
      course: finalCourse,
      profileSummary: autoSummary,
      skills: skillsListArr,
      experienceYears: parseInt(formData.experienceYears) || 0,
    };
    onAnalyze(payload);
  };

  const engineeringDepts = [
    "B.E. Computer Science and Engineering",
    "B.E. Electronics and Communication Engineering",
    "B.E. Electrical and Electronics Engineering",
    "B.E. Mechanical Engineering",
    "B.E. Civil Engineering",
    "B.Tech Information Technology",
    "B.E. Biomedical Engineering",
    "B.E. Mechatronics Engineering",
    "B.Tech Artificial Intelligence and Data Science",
    "B.Tech Chemical Engineering",
    "B.E. Automobile Engineering",
    "B.E. Aeronautical Engineering",
    "Others"
  ];

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem', color: '#f8fafc' }}>Build Your Resume</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john.doe@example.com"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(123) 456-7890"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="City, State"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="currentTitle">Current Job Title</label>
          <input
            type="text"
            id="currentTitle"
            name="currentTitle"
            value={formData.currentTitle}
            onChange={handleChange}
            placeholder="Junior Developer"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="experienceYears">Experience (Years)</label>
          <input
            type="number"
            id="experienceYears"
            name="experienceYears"
            value={formData.experienceYears}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="targetRole">Target Role for AI Analysis</label>
          <select
            id="targetRole"
            name="targetRole"
            value={formData.targetRole}
            onChange={handleChange}
          >
            <option value="Software Engineer">Software Engineer</option>
            <option value="Data Scientist">Data Scientist</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="Product Manager">Product Manager</option>
          </select>
        </div>

        {/* Work Experience Section */}
        <div className="form-section-header" style={{ marginTop: '2rem', marginBottom: '1rem', borderTop: '2px solid rgba(255, 255, 255, 0.1)', paddingTop: '1.5rem' }}>
          <h3 style={{ color: 'var(--accent-primary)', fontSize: '1.25rem', fontWeight: 'bold' }}>Work Experience</h3>
        </div>

        <div className="form-group">
          <label htmlFor="companyName">Company Name</label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            placeholder="Tech Solutions Inc."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="jobTitle">Job Title</label>
          <input
            type="text"
            id="jobTitle"
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            placeholder="Software Developer"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="jobDuration">Duration</label>
          <input
            type="text"
            id="jobDuration"
            name="jobDuration"
            value={formData.jobDuration}
            onChange={handleChange}
            placeholder="2021 - Present"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="jobLocation">Job Location</label>
          <input
            type="text"
            id="jobLocation"
            name="jobLocation"
            value={formData.jobLocation}
            onChange={handleChange}
            placeholder="City, State"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="jobDescription">Job Description/Responsibilities</label>
          <textarea
            id="jobDescription"
            name="jobDescription"
            rows="3"
            value={formData.jobDescription}
            onChange={handleChange}
            placeholder="• Developed and maintained web applications..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="skills">Skills (comma separated)</label>
          <textarea
            id="skills"
            name="skills"
            rows="2"
            value={formData.skills}
            onChange={handleChange}
            placeholder="Java, Python, React, AWS, Docker..."
            required
          />
        </div>

        {/* Education Section */}
        <div className="form-section-header" style={{ marginTop: '2rem', marginBottom: '1rem', borderTop: '2px solid rgba(255, 255, 255, 0.1)', paddingTop: '1.5rem' }}>
          <h3 style={{ color: 'var(--accent-primary)', fontSize: '1.25rem', fontWeight: 'bold' }}>Education Details</h3>
        </div>

        <div className="form-group">
          <label htmlFor="course">Course / Department</label>
          <select
            id="course"
            name="course"
            value={formData.course}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            {engineeringDepts.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>

        {formData.course === 'Others' && (
          <div className="form-group animate-fade-in">
            <label htmlFor="otherCourse">Specify Department</label>
            <input
              type="text"
              id="otherCourse"
              name="otherCourse"
              value={formData.otherCourse}
              onChange={handleChange}
              placeholder="Enter your course name"
              required
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="college">College/University</label>
          <input
            type="text"
            id="college"
            name="college"
            value={formData.college}
            onChange={handleChange}
            placeholder="University of Technology"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="year">Graduation Year</label>
          <input
            type="text"
            id="year"
            name="year"
            value={formData.year}
            onChange={handleChange}
            placeholder="2020"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="cgpa">CGPA/Percentage</label>
          <input
            type="text"
            id="cgpa"
            name="cgpa"
            value={formData.cgpa}
            onChange={handleChange}
            placeholder="8.5 CGPA"
            required
          />
        </div>

        {/* Certifications Section */}
        <div className="form-section-header" style={{ marginTop: '2rem', marginBottom: '1rem', borderTop: '2px solid rgba(255, 255, 255, 0.1)', paddingTop: '1.5rem' }}>
          <h3 style={{ color: 'var(--accent-primary)', fontSize: '1.25rem', fontWeight: 'bold' }}>Certifications</h3>
        </div>

        <div className="form-group">
          <label htmlFor="certifications">Certification Details (one per line)</label>
          <textarea
            id="certifications"
            name="certifications"
            rows="3"
            value={formData.certifications}
            onChange={handleChange}
            placeholder="e.g. AWS Certified Developer&#10;Google Data Analytics Professional"
          />
        </div>

        <button type="submit" style={{ marginTop: '2rem' }}>Analyze Resume with AI</button>
      </form>
    </div>
  );
}

export default ResumeForm;
