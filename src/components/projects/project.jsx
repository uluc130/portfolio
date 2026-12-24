import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faLink } from "@fortawesome/free-solid-svg-icons";

import "./styles/project.css";

const Project = (props) => {
	const { logo, title, description, linkText, link, icon, featured } = props;

	if (featured) {
		const action = (
			<>
				{linkText}
				<FontAwesomeIcon icon={faArrowRight} />
			</>
		);

		return (
			<section
				className={`project project-featured${
					featured.theme ? ` project-featured-${featured.theme}` : ""
				}`}
			>
				<div className="project-featured-content">
					<div className="project-featured-brand">
						{featured.image ? (
							<img
								src={featured.image}
								alt={`${title} icon`}
								className="project-featured-icon"
							/>
						) : (
							<span className="project-featured-icon project-featured-symbol">
								<FontAwesomeIcon icon={featured.icon} />
							</span>
						)}
						<span className="project-featured-label">{featured.label}</span>
					</div>
					<h3 className="project-featured-title">{title}</h3>
					<p className="project-featured-tagline">{featured.tagline}</p>
					<p className="project-featured-description">{description}</p>
					<div className="project-featured-tech">
						{featured.tags.map((tag, index) => (
							<React.Fragment key={tag}>
								{index > 0 && <span>·</span>}
								{tag}
							</React.Fragment>
						))}
					</div>
					<div className="project-featured-actions">
						{link && (link.startsWith("/") ? (
							<Link to={link} className="project-featured-explore">
								{action}
							</Link>
						) : (
							<a href={link} className="project-featured-explore">
								{action}
							</a>
						))}
						<span className="project-featured-coming-soon">
							{featured.status}
						</span>
					</div>
				</div>
			</section>
		);
	}

	const content = (
		<div className="project-container">
			<div className="project-logo">
				{icon ? (
					<FontAwesomeIcon icon={icon} className="project-logo-icon" />
				) : (
					<img src={logo} alt={`${title} logo`} />
				)}
			</div>
			<div className="project-title">{title}</div>
			<div className="project-description">{description}</div>
			{link && (
				<div className="project-link">
					<div className="project-link-icon"><FontAwesomeIcon icon={faLink} /></div>
					<div className="project-link-text">{linkText}</div>
				</div>
			)}
		</div>
	);

	return (
		<div className="project">
			{link ? <Link to={link}>{content}</Link> : content}
		</div>
	);
};

export default Project;
