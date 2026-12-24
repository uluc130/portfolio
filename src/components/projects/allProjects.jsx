import React from "react";
import { faProjectDiagram } from "@fortawesome/free-solid-svg-icons";

import Project from "./project";
import Card from "../common/card";
import INFO from "../../data/user";

import "./styles/allProjects.css";

const AllProjects = () => {
	return (
		<Card
			icon={faProjectDiagram}
			title="Latest Work"
			body={INFO.projectCategories.map((category) => {
				const projects = INFO.projects.filter(
					(project) => project.category === category
				);
				const sorted = [
					...projects.filter((project) => project.featured),
					...projects.filter((project) => !project.featured),
				];

				return (
					<section key={category}>
						<h2 className="all-projects-category">{category}</h2>
						<div className="all-projects-container">
							{sorted.map((project) => (
								<div
									className={`all-projects-project${
										project.featured
											? " all-projects-project-featured"
											: ""
									}`}
									key={project.title}
								>
									<Project {...project} />
								</div>
							))}
						</div>
					</section>
				);
			})}
		/>
	);
};

export default AllProjects;
