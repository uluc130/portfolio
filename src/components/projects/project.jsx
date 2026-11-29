import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faLink } from "@fortawesome/free-solid-svg-icons";

import "./styles/project.css";

const Project = (props) => {
	const { logo, title, description, linkText, link, featured = false } = props;

	if (featured) {
		return (
			<section className="project project-featured">
				<div className="project-featured-content">
					<div className="project-featured-brand">
						<img
							src="/budgetmore-app-icon.png"
							alt="BudgetMore app icon"
							className="project-featured-icon"
						/>
						<span className="project-featured-label">FEATURED APP</span>
					</div>
					<h2 className="project-featured-title">{title}</h2>
					<p className="project-featured-tagline">Personal Finance &amp; Budgeting</p>
					<p className="project-featured-description">{description}</p>
					<div className="project-featured-tech">SwiftUI <span>·</span> Firebase <span>·</span> RevenueCat</div>
					<div className="project-featured-actions">
						<Link to={link} className="project-featured-explore">
							{linkText || "Explore BudgetMore"}
							<FontAwesomeIcon icon={faArrowRight} />
						</Link>
						<span className="project-featured-coming-soon" aria-label="Coming soon to the App Store">
							App Store · Coming soon
						</span>
					</div>
				</div>
			</section>
		);
	}

	return (
		<div className="project">
			<Link to={link}>
				<div className="project-container">
					<div className="project-logo"><img src={logo} alt={`${title} logo`} /></div>
					<div className="project-title">{title}</div>
					<div className="project-description">{description}</div>
					<div className="project-link">
						<div className="project-link-icon"><FontAwesomeIcon icon={faLink} /></div>
						<div className="project-link-text">{linkText}</div>
					</div>
				</div>
			</Link>
		</div>
	);
};

export default Project;
