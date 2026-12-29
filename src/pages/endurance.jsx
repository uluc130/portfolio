import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";

import INFO from "../data/user";
import SEO from "../data/seo";
import ENDURANCE from "../data/endurance";

import "./styles/endurance.css";

const ItemList = ({ items }) => (
	<ul className="endurance-list">
		{items.map((item) => (
			<li key={item.label}>
				<strong>{item.label}:</strong> {item.text}
			</li>
		))}
	</ul>
);

const Endurance = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = SEO.find((item) => item.page === "endurance");
	const mailto = `mailto:${INFO.main.email}?subject=${encodeURIComponent(
		ENDURANCE.contact.subject
	)}`;

	return (
		<React.Fragment>
			<Helmet>
				<title>{`${ENDURANCE.title} | ${INFO.main.name}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<NavBar active="endurance" />
				<div className="content-wrapper">
					<div className="endurance-logo-container">
						<div className="endurance-logo">
							<Logo width={64} />
						</div>
					</div>

					<main className="endurance-container">
						<div className="endurance-hero">
							<div className="endurance-hero-text">
								<h1 className="title endurance-title">
									{ENDURANCE.title}
								</h1>
								<p className="subtitle endurance-intro">
									{ENDURANCE.intro}
								</p>
							</div>
							<img
								src="/homepage.jpg"
								alt="Uluç Hoşgelen riding a road bike"
								className="endurance-image"
							/>
						</div>

						<div className="endurance-sections">
							{ENDURANCE.sections.map((section) => (
								<section key={section.title}>
									<h2 className="endurance-heading">
										{section.title}
									</h2>
									<ItemList items={section.items} />
								</section>
							))}
							<section>
								<h2 className="endurance-heading">
									{ENDURANCE.status.title}
								</h2>
								<p className="endurance-text">
									{ENDURANCE.status.text}
								</p>
							</section>
						</div>

						<section className="endurance-team">
							<h2 className="endurance-heading">
								{ENDURANCE.teamTitle}
							</h2>
							<div className="endurance-team-members">
								{ENDURANCE.team.map((member) => (
									<div
										key={member.name}
										className="endurance-member"
									>
										<div className="endurance-member-header">
											{member.photo && (
												<img
													src={member.photo}
													alt={member.name}
													className="endurance-member-photo"
												/>
											)}
											<div>
												<h3 className="endurance-member-name">
													{member.name}
												</h3>
												<p className="endurance-member-role">
													{member.role}
												</p>
											</div>
										</div>
										<ItemList items={member.items} />
									</div>
								))}
							</div>
						</section>

						<section className="endurance-contact">
							<h2 className="endurance-heading">
								{ENDURANCE.contact.title}
							</h2>
							<a href={mailto} className="endurance-button">
								{ENDURANCE.contact.linkText}
							</a>
							<span className="endurance-email">
								{INFO.main.email}
							</span>
						</section>
					</main>

					<div className="page-footer">
						<Footer />
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default Endurance;
