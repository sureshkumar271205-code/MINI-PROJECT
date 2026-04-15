function ResumeAnalysis({ analysis, isLoading }) {
    if (isLoading) {
        return (
            <div className="card">
                <h2>AI Analysis</h2>
                <div style={{ textAlign: "center", padding: "2rem" }}>Analyzing your profile against millions of data points...</div> // Simulated text
            </div>
        );
    }

    if (!analysis) {
        return (
            <div className="card">
                <h2>AI Analysis</h2>
                <p>Submit your resume details to get an instant AI-powered critique and score.</p>
                <div style={{ marginTop: "2rem", display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    <span style={{ background: "rgba(255, 255, 255, 0.1)", padding: "5px 10px", borderRadius: "5px" }}>ATS Optimization</span>
                    <span style={{ background: "rgba(255, 255, 255, 0.1)", padding: "5px 10px", borderRadius: "5px" }}>Keyword Matching</span>
                    <span style={{ background: "rgba(255, 255, 255, 0.1)", padding: "5px 10px", borderRadius: "5px" }}>Score Analysis</span>
                </div>
            </div>
        );
    }

    const { matchScore, missingKeywords, profileSummaryAndSuggestions } = analysis;

    return (
        <div className="card">
            <h2>
                AI Resume Score
                {analysis.isDemo && (
                    <span style={{
                        fontSize: '0.8rem',
                        verticalAlign: 'middle',
                        marginLeft: '10px',
                        backgroundColor: '#f59e0b',
                        color: 'white',
                        padding: '4px 8px',
                        borderRadius: '4px'
                    }}>
                        Demo Mode
                    </span>
                )}
            </h2>

            <div
                className="score-circle"
                style={{ "--percentage": `${matchScore * 3.6}deg` }} // 360deg / 100
            >
                <div className="score-text">
                    {matchScore}%
                </div>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
                <h3>Details</h3>
                <p style={{ whiteSpace: "pre-line" }}>{profileSummaryAndSuggestions}</p>
            </div>

            {missingKeywords && missingKeywords.length > 0 && (
                <div>
                    <h3>Missing Keywords</h3>
                    <p style={{ fontSize: "0.9rem", color: "#94a3b8", marginBottom: "1rem" }}>
                        Recruiters often look for these terms. Add them if you have these skills:
                    </p>
                    <div>
                        {missingKeywords.map((kw) => (
                            <span key={kw} className="keyword-tag">
                                {kw}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ResumeAnalysis;
