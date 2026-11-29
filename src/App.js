/* import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import ReactGA from "react-ga4";
import { HashRouter } from "react-router-dom";

import Homepage from "./pages/homepage";
import About from "./pages/about";
import Projects from "./pages/projects";
import Articles from "./pages/articles";
import ReadArticle from "./pages/readArticle";
import Contact from "./pages/contact";
import Notfound from "./pages/404";
import BudgetMorePrivacy from "./pages/budgetmorePrivacy";
import BudgetMore from "./pages/budgetmore";
import { TRACKING_ID } from "./data/tracking";
import "./app.css";

function App() {
	useEffect(() => {
		if (TRACKING_ID !== "") {
			ReactGA.initialize(TRACKING_ID);
		}
	}, []);

	return (
		<div className="App">
			<HashRouter>
					<Routes>
						<Route path="/" element={<Homepage />} />
						<Route path="/about" element={<About />} />
						<Route path="/projects" element={<Projects />} />
						<Route path="/articles" element={<Articles />} />
						<Route path="/article/:slug" element={<ReadArticle />} />
						<Route path="/contact" element={<Contact />} />
						<Route path="*" element={<Notfound />} />
						<Route path="/projects/budgetmore/privacy"element={<BudgetMorePrivacy />}
/>
<Route
    path="/projects/budgetmore"
    element={<BudgetMore />}
/>
					</Routes>
			</HashRouter>
		</div>
	);
}

export default App; */
import { useEffect } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import ReactGA from "react-ga4";

import Homepage from "./pages/homepage";
import About from "./pages/about";
import Projects from "./pages/projects";
import Articles from "./pages/articles";
import ReadArticle from "./pages/readArticle";
import Contact from "./pages/contact";
import Notfound from "./pages/404";
import BudgetMorePrivacy from "./pages/budgetmorePrivacy";
import BudgetMore from "./pages/budgetmore";
import { TRACKING_ID } from "./data/tracking";
import BudgetMoreSupport from "./pages/budgetmoreSupport";
import "./app.css";

function App() {
    useEffect(() => {
        if (TRACKING_ID !== "") {
            ReactGA.initialize(TRACKING_ID);
        }
    }, []);

    return (
        <div className="App">
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Homepage />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/articles" element={<Articles />} />
                    <Route path="/article/:slug" element={<ReadArticle />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/projects/budgetmore/privacy" element={<BudgetMorePrivacy />} />
                    <Route path="/projects/budgetmore/support" element={<BudgetMoreSupport />}/>
					<Route path="/projects/budgetmore" element={<BudgetMore />} />
                    <Route path="*" element={<Notfound />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;