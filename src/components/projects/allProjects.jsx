import React from "react";

import Project from "./project";

import INFO from "../../data/user";
import Card from "../common/card";
import { faBriefcase, faCertificate, faProjectDiagram, faSchool } from "@fortawesome/free-solid-svg-icons";

import "./styles/allProjects.css";
import { faRProject } from "@fortawesome/free-brands-svg-icons";

const AllProjects = () => {
	return (
		<Card
				icon={faProjectDiagram}
				title="Latest Work"
				body={
		<div className="all-projects-container">
			{[
				...INFO.projects.filter((project) => project.title === "BudgetMore"),
				...INFO.projects.filter((project) => project.title !== "BudgetMore"),
			].map((project, index) => {
				const isFeatured = project.title === "BudgetMore";

				return (
					<div
						className={`all-projects-project${isFeatured ? " all-projects-project-featured" : ""}`}
						key={project.title || index}
					>
						<Project
							logo={project.logo}
							title={project.title}
							description={project.description}
							linkText={project.linkText}
							link={project.link}
							featured={isFeatured}
						/>
					</div>
				);
			})}
		</div>
		}
		/>

	);
};

export default AllProjects;
