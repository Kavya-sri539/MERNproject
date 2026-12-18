
import React, { useState, useRef } from 'react'
import "../style/home.scss"
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'

const Home = () => {

    const { loading, generateReport, reports } = useInterview()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [generationError, setGenerationError] = useState("")
    const resumeInputRef = useRef()

    const navigate = useNavigate()

    const handleGenerateReport = async () => {
        setGenerationError("")

        const resumeFile = resumeInputRef.current.files[0]

        if (!jobDescription.trim()) {
            setGenerationError("Please enter the job description.")
            return
        }

        if (!resumeFile && !selfDescription.trim()) {
            setGenerationError("Please upload a resume or enter your self-description.")
            return
        }

        try {
            const report = await generateReport({
                jobDescription,
                selfDescription,
                resumeFile
            })

            if (!report?._id) {
                throw new Error("The server did not return an interview report ID.")
            }

            navigate(`/interview/${report._id}`)

        } catch (error) {
            setGenerationError(
                error.response?.data?.message ||
                error.message ||
                "Failed to generate the interview report."
            )
        }
    }

    if (loading) {
        return (
            <main className="loading-screen">
                <div className="loader"></div>
                <h2>Generating your interview plan...</h2>
                <p>Analyzing your resume and job requirements.</p>
            </main>
        )
    }

    return (
        <div className="home-page">

            <header className="page-header">
                <span className="header-tag">AI INTERVIEW PREPARATION</span>

                <h1>
                    Prepare smarter.
                    <span> Interview better.</span>
                </h1>

                <p>
                    Upload your resume and job description to get a
                    personalized interview preparation plan.
                </p>
            </header>

            <main className="interview-card">

                <div className="interview-card__body">

                    <section className="panel panel--left">

                        <div className="panel__header">
                            <div>
                                <h2>Job Description</h2>
                                <p>Tell us about the role you're applying for.</p>
                            </div>
                            <span className="required-tag">Required</span>
                        </div>

                        <textarea
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            className="panel__textarea"
                            placeholder="Paste the complete job description here..."
                            maxLength={5000}
                        />

                        <div className="char-counter">
                            {jobDescription.length} / 5000
                        </div>

                    </section>

                    <section className="panel panel--right">

                        <div className="panel__header">
                            <div>
                                <h2>Your Profile</h2>
                                <p>Share your skills and experience.</p>
                            </div>
                        </div>

                        <div className="upload-section">

                            <label className="section-label">
                                Upload your resume
                            </label>

                            <div className="dropzone">

                                <p className="upload-icon">↑</p>

                                <p className="dropzone__title">
                                    Choose a resume file
                                </p>

                                <p className="dropzone__subtitle">
                                    PDF or DOCX · Maximum 5MB
                                </p>

                                <input
                                    ref={resumeInputRef}
                                    type="file"
                                    id="resume"
                                    name="resume"
                                    accept=".pdf,.docx"
                                />

                            </div>

                        </div>

                        <div className="or-divider">
                            <span>OR</span>
                        </div>

                        <div className="self-description">

                            <label
                                className="section-label"
                                htmlFor="selfDescription"
                            >
                                Describe yourself
                            </label>

                            <textarea
                                onChange={(e) => setSelfDescription(e.target.value)}
                                value={selfDescription}
                                id="selfDescription"
                                name="selfDescription"
                                className="panel__textarea panel__textarea--short"
                                placeholder="Mention your skills, projects, experience and technologies you know..."
                            />

                        </div>

                        <p className="input-hint">
                            You can provide either your resume or a self-description.
                        </p>

                    </section>

                </div>

                <div className="interview-card__footer">

                    {generationError && (
                        <p className="error-message" role="alert">
                            {generationError}
                        </p>
                    )}

                    <button
                        onClick={handleGenerateReport}
                        className="generate-btn"
                        disabled={loading}
                    >
                        {loading ? "Generating..." : "Generate Interview Plan"}
                        <span>→</span>
                    </button>

                </div>

            </main>
            {/* recent reports list */}
            {reports.length > 0 && (
                <section className="recent-reports">

                    <div className="recent-reports__header">
                        <h2>Recent Interview Plans</h2>
                        <p>Your previously generated reports.</p>
                    </div>

                    <div className="reports-list">

                        {reports.map(report => (
                            <div
                                key={report._id}
                                className="report-item"
                                onClick={() => navigate(`/interview/${report._id}`)}
                            >
                                <div>
                                    <h3>{report.title || 'Untitled Position'}</h3>
                                    <p>
                                        {new Date(report.createdAt).toLocaleDateString()}
                                    </p>
                                </div>

                                <span className="match-score">
                                    {report.matchScore}% Match
                                </span>
                            </div>
                        ))}

                    </div>

                </section>
            )}

        </div>
    )
}

export default Home