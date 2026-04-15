import React from 'react';

const ResumeTemplate = ({ data, template }) => {
    // Current Styles
    const activeTemplate = template || 'modern';
    
    // Skills processing
    const skillsArray = Array.isArray(data.skills)
        ? data.skills
        : (typeof data.skills === 'string' ? data.skills.split(',').filter(s => s.trim()) : []);

    const certsArray = data.certifications 
        ? data.certifications.split('\n').filter(line => line.trim()) 
        : [];

    // --- TEMPLATE DEFINITIONS ---

    // 1. MODERN (AI ENHANCED - PINK THEME)
    if (activeTemplate === 'modern') {
        const primaryColor = '#e11d74';
        const textColor = '#1f2937';
        const lightText = '#4b5563';
        
        const sectionStyle = { display: 'flex', alignItems: 'center', marginTop: '30px', marginBottom: '15px' };
        const titleStyle = { fontSize: '14px', fontWeight: '900', color: primaryColor, textTransform: 'uppercase', margin: 0, letterSpacing: '2.5px' };
        const lineStyle = { flexGrow: 1, height: '2px', backgroundColor: '#fbcfe8', marginLeft: '12px' };

        // Split skills into two columns for the "column wise" request
        const halfSkills = Math.ceil(skillsArray.length / 2);
        const col1 = skillsArray.slice(0, halfSkills);
        const col2 = skillsArray.slice(halfSkills);

        return (
            <div id="resume-preview" style={{ width: '210mm', minHeight: '297mm', backgroundColor: 'white', color: textColor, padding: '50px', margin: '0 auto', boxSizing: 'border-box', borderTop: `8px solid ${primaryColor}`, borderLeft: '1px solid #eee', borderRight: '1px solid #eee', borderBottom: '1px solid #eee', fontFamily: "'Inter', sans-serif" }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '35px', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1.5 }}>
                        <h1 style={{ fontSize: '38px', fontWeight: '900', color: primaryColor, margin: '0 0 10px 0', textTransform: 'uppercase', letterSpacing: '4px', borderBottom: `4px solid ${primaryColor}`, display: 'block', width: 'fit-content' }}>{data.fullName || "YOUR NAME"}</h1>
                        <h2 style={{ fontSize: '20px', fontWeight: '500', color: '#111827', textTransform: 'uppercase', letterSpacing: '5px', marginTop: '5px' }}>{data.currentTitle || "Professional Title"}</h2>
                    </div>
                    <div style={{ flex: 1, textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                        <div style={{ padding: '8px 15px', border: `1px solid ${primaryColor}`, borderRadius: '8px', background: '#fff1f2', color: '#111827', fontWeight: '700', fontSize: '11px', boxShadow: '2px 2px 0px #fbcfe8', minWidth: '160px' }}>
                            {data.email}
                        </div>
                        <div style={{ padding: '8px 15px', border: `1px solid ${primaryColor}`, borderRadius: '8px', background: '#fff1f2', color: '#111827', fontWeight: '700', fontSize: '11px', boxShadow: '2px 2px 0px #fbcfe8', minWidth: '160px' }}>
                            {data.phone}
                        </div>
                        <div style={{ padding: '8px 15px', border: `1px solid ${primaryColor}`, borderRadius: '8px', background: '#fff1f2', color: primaryColor, fontWeight: '700', fontSize: '11px', boxShadow: '2px 2px 0px #fbcfe8', minWidth: '160px' }}>
                            {data.location}
                        </div>
                    </div>
                </header>

                <section>
                    <div style={sectionStyle}><h3 style={titleStyle}>Summary</h3><div style={lineStyle}></div></div>
                    <p style={{ fontSize: '12.5px', lineHeight: '1.8', color: lightText, textAlign: 'justify', margin: '0' }}>{data.profileSummary}</p>
                </section>

                <section>
                    <div style={sectionStyle}><h3 style={titleStyle}>Experience</h3><div style={lineStyle}></div></div>
                    <div style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '15px', color: '#111827' }}>
                            <span>{data.jobTitle || data.currentTitle} <span style={{ color: primaryColor }}>@</span> {data.companyName}</span>
                            <span style={{ fontSize: '12px', fontStyle: 'italic', fontWeight: '600', color: lightText }}>{data.jobDuration}</span>
                        </div>
                        <div style={{ fontSize: '12px', color: primaryColor, marginBottom: '10px', fontWeight: '700', textTransform: 'uppercase' }}>{data.jobLocation}</div>
                        <ul style={{ paddingLeft: '22px', fontSize: '12.5px', color: lightText }}>
                            {(data.jobDescription || "").split('\n').filter(l => l.trim()).map((l, i) => (
                                <li key={i} style={{ marginBottom: '6px' }}>{l.replace(/^[•\-\*]\s*/, '')}</li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section>
                    <div style={sectionStyle}><h3 style={titleStyle}>Education</h3><div style={lineStyle}></div></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', alignItems: 'baseline' }}>
                        <div>
                            <div style={{ fontWeight: '800', color: '#111827' }}>{data.course}</div>
                            <div style={{ fontSize: '12px', color: lightText, marginTop: '2px' }}>{data.college}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: '700', color: '#111827' }}>{data.year}</div>
                            <div style={{ fontSize: '12px', color: primaryColor, fontWeight: 'bold' }}>GPA: {data.cgpa}</div>
                        </div>
                    </div>
                </section>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', marginTop: '10px' }}>
                    <section>
                        <div style={sectionStyle}><h3 style={titleStyle}>Skills</h3><div style={lineStyle}></div></div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                            <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '12px', color: lightText }}>
                                {col1.map((s, i) => <li key={i} style={{ marginBottom: '5px', fontWeight: '500' }}>{s}</li>)}
                            </ul>
                            <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '12px', color: lightText }}>
                                {col2.map((s, i) => <li key={i} style={{ marginBottom: '5px', fontWeight: '500' }}>{s}</li>)}
                            </ul>
                        </div>
                    </section>

                    {certsArray.length > 0 && (
                        <section>
                            <div style={sectionStyle}><h3 style={titleStyle}>Certifications</h3><div style={lineStyle}></div></div>
                            <ul style={{ paddingLeft: '18px', margin: 0, fontSize: '12px', color: lightText }}>
                                {certsArray.map((c, i) => <li key={i} style={{ marginBottom: '5px', fontWeight: '500' }}>{c}</li>)}
                            </ul>
                        </section>
                    )}
                </div>
            </div>
        );
    }

    // 2. CLASSIC (CENTERED - BLACK & WHITE)
    if (activeTemplate === 'classic') {
        return (
            <div id="resume-preview" style={{ width: '210mm', minHeight: '297mm', backgroundColor: 'white', color: 'black', padding: '60px', margin: '0 auto', boxSizing: 'border-box', fontFamily: "'Times New Roman', serif", textAlign: 'center' }}>
                <h1 style={{ fontSize: '28px', borderBottom: '1px solid black', paddingBottom: '10px', marginBottom: '10px' }}>{data.fullName}</h1>
                <div style={{ fontSize: '12px', marginBottom: '30px' }}>
                    {data.email} | {data.phone} | {data.location}
                </div>

                <div style={{ textAlign: 'left' }}>
                    <h3 style={{ borderBottom: '1px solid black', fontSize: '14px', paddingBottom: '3px' }}>PROFESSIONAL SUMMARY</h3>
                    <p style={{ fontSize: '12px', marginBottom: '20px' }}>{data.profileSummary}</p>

                    <h3 style={{ borderBottom: '1px solid black', fontSize: '14px', paddingBottom: '3px' }}>EXPERIENCE</h3>
                    <div style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '13px' }}>
                            <span>{data.jobTitle} - {data.companyName}</span>
                            <span>{data.jobDuration}</span>
                        </div>
                        <p style={{ fontSize: '12px', whiteSpace: 'pre-line' }}>{data.jobDescription}</p>
                    </div>

                    <h3 style={{ borderBottom: '1px solid black', fontSize: '14px', paddingBottom: '3px' }}>EDUCATION</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '20px' }}>
                        <span>{data.course}, {data.college}</span>
                        <span>{data.year} (CGPA: {data.cgpa})</span>
                    </div>

                    {certsArray.length > 0 && (
                        <>
                            <h3 style={{ borderBottom: '1px solid black', fontSize: '14px', paddingBottom: '3px' }}>CERTIFICATIONS</h3>
                            <ul style={{ fontSize: '12px', marginBottom: '20px' }}>
                                {certsArray.map((c, i) => <li key={i}>{c}</li>)}
                            </ul>
                        </>
                    )}

                    <h3 style={{ borderBottom: '1px solid black', fontSize: '14px', paddingBottom: '3px' }}>SKILLS</h3>
                    <p style={{ fontSize: '12px' }}>{skillsArray.join(', ')}</p>
                </div>
            </div>
        );
    }

    // 3. CREATIVE (SIDEBAR - BOLD)
    return (
        <div id="resume-preview" style={{ width: '210mm', minHeight: '297mm', backgroundColor: 'white', display: 'flex', margin: '0 auto', boxSizing: 'border-box', fontFamily: "'Poppins', sans-serif" }}>
            <div style={{ width: '30%', backgroundColor: '#1e293b', color: 'white', padding: '40px 20px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: '800', borderBottom: '2px solid #3b82f6', marginBottom: '20px' }}>{data.fullName}</h1>
                <div style={{ fontSize: '11px', marginBottom: '30px', wordBreak: 'break-all' }}>
                    <p><strong>Email:</strong><br />{data.email}</p>
                    <p><strong>Phone:</strong><br />{data.phone}</p>
                    <p><strong>Location:</strong><br />{data.location}</p>
                </div>
                
                <h3 style={{ fontSize: '14px', color: '#3b82f6', textTransform: 'uppercase', marginBottom: '10px' }}>Skills</h3>
                {skillsArray.map((s, i) => <div key={i} style={{ fontSize: '11px', marginBottom: '5px' }}>• {s}</div>)}
            </div>
            <div style={{ width: '70%', padding: '40px', color: '#1e293b' }}>
                <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b', marginBottom: '10px' }}>{data.currentTitle}</h2>
                <hr style={{ border: 'none', borderTop: '2px solid #e2e8f0', marginBottom: '25px' }} />
                
                <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Profile</h3>
                <p style={{ fontSize: '12px', lineHeight: '1.6', marginBottom: '25px' }}>{data.profileSummary}</p>

                <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Work History</h3>
                <div style={{ fontSize: '12px', marginBottom: '20px' }}>
                    <div style={{ fontWeight: 'bold' }}>{data.jobTitle}</div>
                    <div style={{ color: '#64748b', marginBottom: '5px' }}>{data.companyName} | {data.jobDuration}</div>
                    <p style={{ whiteSpace: 'pre-line' }}>{data.jobDescription}</p>
                </div>

                <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Education</h3>
                <div style={{ fontSize: '12px' }}>
                    <div style={{ fontWeight: 'bold' }}>{data.course}</div>
                    <div>{data.college} | {data.year}</div>
                </div>

                {certsArray.length > 0 && (
                    <div style={{ marginTop: '25px' }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>Certification</h3>
                        <div style={{ fontSize: '12px' }}>
                            {certsArray.map((c, i) => <div key={i}>• {c}</div>)}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResumeTemplate;

