import React, { useState, useRef, useEffect } from 'react';
import { projects } from '../../data/config';
import { GithubIcon, ExternalLinkIcon, FolderIcon } from '../icons';

const Projects = () => {
    const [showMoreProjects, setShowMoreProjects] = useState(false);
    const revealContainer = useRef(null);

    useEffect(() => {
        // Add any entrance animations here if needed
    }, []);

    const featuredProjects = projects.filter(p => p.featured);
    const otherProjects = projects.filter(p => !p.featured);
    const GRID_LIMIT = 6;
    const projectsToShow = showMoreProjects ? otherProjects : otherProjects.slice(0, GRID_LIMIT);

    return (
        <section id="projects" ref={revealContainer} className="py-24 fade-in-section">
            <h2 className="numbered-heading">Some Things I've Built</h2>

            <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0
            }}>
                {featuredProjects.map((project, i) => (
                    <li key={i} className="project-item">
                        <div className={`project-content ${i % 2 === 0 ? 'project-content-even' : 'project-content-odd'}`}>
                            <div>
                                <p style={{
                                    margin: '10px 0 5px',
                                    color: 'var(--accent)',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: 'var(--fz-xs)',
                                    fontWeight: 400
                                }}>
                                    Featured Project
                                </p>

                                <h3 style={{
                                    color: 'var(--text-primary)',
                                    fontSize: 'clamp(24px, 5vw, 28px)',
                                    margin: '0 0 20px'
                                }}>
                                    <a
                                        href={project.liveUrl || project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            position: 'static',
                                            color: 'inherit',
                                            textDecoration: 'none'
                                        }}
                                    >
                                        {project.title}
                                    </a>
                                </h3>

                                <div className={`project-description ${i % 2 === 0 ? 'project-description-even' : 'project-description-odd'}`}>
                                    <p>{project.description}</p>
                                </div>

                                {project.technologies && (
                                    <ul className="project-tech-list">
                                        {project.technologies.map((tech, j) => (
                                            <li key={j} className="project-tech-item">
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <div className="project-links">
                                    {project.githubUrl && (
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="GitHub Link"
                                            style={{
                                                padding: '10px',
                                                color: 'inherit',
                                                textDecoration: 'none'
                                            }}
                                        >
                                            <GithubIcon />
                                        </a>
                                    )}
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="External Link"
                                            style={{
                                                padding: '10px',
                                                color: 'inherit',
                                                textDecoration: 'none'
                                            }}
                                        >
                                            <ExternalLinkIcon />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className={`project-image-container ${i % 2 === 0 ? 'project-image-even' : 'project-image-odd'}`}>
                            <a
                                href={project.liveUrl || project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-image-link">
                                <div className="project-image-overlay" />
                                {project.screenshotUrl && (
                                    <img
                                        src={project.screenshotUrl}
                                        alt={project.title}
                                        className="project-image"
                                    />
                                )}
                            </a>
                        </div>
                    </li>
                ))}
            </ul>

            <div style={{ textAlign: 'center', marginTop: '50px' }}>
                <h3 style={{
                    fontSize: 'clamp(24px, 5vw, 28px)',
                    margin: '0 0 50px',
                    color: 'var(--text-primary)'
                }}>
                    Other Noteworthy Projects
                </h3>

                <ul className="other-projects-grid">
                    {projectsToShow.map((project, i) => (
                        <li key={i} style={{
                            position: 'relative',
                            cursor: 'default',
                            transition: 'var(--transition)'
                        }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                position: 'relative',
                                height: '100%',
                                padding: '2rem 1.75rem',
                                borderRadius: 'var(--border-radius)',
                                backgroundColor: 'var(--card-bg)',
                                transition: 'var(--transition)',
                                overflow: 'auto'
                            }}>
                                <div style={{ width: '100%' }}>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: '35px'
                                    }}>
                                        <div style={{
                                            color: 'var(--accent)',
                                            fontSize: '40px'
                                        }}>
                                            <FolderIcon />
                                        </div>
                                        <div style={{
                                            color: 'var(--text-secondary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            marginRight: '-10px'
                                        }}>
                                            {project.githubUrl && (
                                                <a
                                                    href={project.githubUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label="GitHub Link"
                                                    style={{
                                                        padding: '10px',
                                                        color: 'inherit',
                                                        textDecoration: 'none'
                                                    }}
                                                >
                                                    <GithubIcon />
                                                </a>
                                            )}
                                            {project.liveUrl && (
                                                <a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label="External Link"
                                                    style={{
                                                        padding: '10px',
                                                        color: 'inherit',
                                                        textDecoration: 'none'
                                                    }}
                                                >
                                                    <ExternalLinkIcon />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <h3 style={{
                                        margin: '0 0 10px 0',
                                        color: 'var(--text-primary)',
                                        fontSize: 'var(--fz-xxl)'
                                    }}>
                                        <a
                                            href={project.liveUrl || project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                position: 'static',
                                                color: 'inherit',
                                                textDecoration: 'none'
                                            }}
                                        >
                                            {project.title}
                                        </a>
                                    </h3>

                                    <div style={{
                                        color: 'var(--text-secondary)',
                                        fontSize: 'var(--fz-sm)'
                                    }}>
                                        <p>{project.description}</p>
                                    </div>
                                </div>

                                <footer style={{
                                    color: 'var(--text-secondary)',
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: 'var(--fz-xxs)',
                                    lineHeight: 1.75,
                                    marginTop: '20px'
                                }}>
                                    <ul style={{
                                        display: 'flex',
                                        alignItems: 'flex-end',
                                        flexWrap: 'wrap',
                                        padding: 0,
                                        margin: 0,
                                        listStyle: 'none'
                                    }}>
                                        {project.technologies && project.technologies.map((tech, j) => (
                                            <li key={j} style={{
                                                fontSize: 'var(--fz-xxs)',
                                                lineHeight: 1.75,
                                                marginRight: '15px'
                                            }}>
                                                {tech}
                                            </li>
                                        ))}
                                    </ul>
                                </footer>
                            </div>
                        </li>
                    ))}
                </ul>

                {otherProjects.length > GRID_LIMIT && (
                    <button
                        style={{
                            color: 'var(--accent)',
                            backgroundColor: 'transparent',
                            border: '1px solid var(--accent)',
                            borderRadius: 'var(--border-radius)',
                            padding: '1.25rem 1.75rem',
                            fontSize: 'var(--fz-sm)',
                            fontFamily: 'var(--font-mono)',
                            lineHeight: 1,
                            textDecoration: 'none',
                            cursor: 'pointer',
                            transition: 'var(--transition)',
                            marginTop: '80px'
                        }}
                        onClick={() => setShowMoreProjects(!showMoreProjects)}
                    >
                        Show {showMoreProjects ? 'Less' : 'More'}
                    </button>
                )}
            </div>
        </section>
    );
};

export default Projects;
