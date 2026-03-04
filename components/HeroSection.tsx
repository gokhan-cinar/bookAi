import React from 'react'

const HeroSection = () => {
    return (
        <section className="max-w-7xl mx-auto w-full py-0 mb-10 md:mb-16">
            <div className="library-hero-card">
                <div className="library-hero-content">
                    <div className="library-hero-text">
                        <h1 className="library-hero-title">Your Library</h1>
                        <p className="library-hero-description">
                            Convert your books into interactive AI conversations. Listen,
                            learn, and discuss your favorite reads.
                        </p>

                        <button className="library-cta-primary" type="button">
                            <svg
                                aria-hidden="true"
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            Add new book
                        </button>
                    </div>

                    <div className="library-hero-illustration-desktop">
                        <img
                            src="/assets/hero-illustration.png"
                            alt="Vintage books with a globe and lamp"
                            className="library-hero-illustration-img"
                        />
                    </div>

                    <div className="library-steps-card">
                        <div className="library-step-item">
                            <div className="library-step-number">1</div>
                            <div>
                                <p className="library-step-title">Upload PDF</p>
                                <p className="library-step-description">Add your book file</p>
                            </div>
                        </div>
                        <div className="library-step-item">
                            <div className="library-step-number">2</div>
                            <div>
                                <p className="library-step-title">AI Processing</p>
                                <p className="library-step-description">
                                    We analyze the content
                                </p>
                            </div>
                        </div>
                        <div className="library-step-item">
                            <div className="library-step-number">3</div>
                            <div>
                                <p className="library-step-title">Voice Chat</p>
                                <p className="library-step-description">Discuss with AI</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="library-hero-illustration">
                    <img
                        src="/assets/hero-illustration.png"
                        alt="Vintage books with a globe and lamp"
                        className="library-hero-illustration-img"
                    />
                </div>
            </div>
        </section>
    )
}
export default HeroSection
