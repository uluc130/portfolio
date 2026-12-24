import { useEffect } from "react";
import { Routes, Route, BrowserRouter, useParams } from "react-router-dom";
import ReactGA from "react-ga4";

import Homepage from "./pages/homepage";
import About from "./pages/about";
import Endurance from "./pages/endurance";
import Projects from "./pages/projects";
import Articles from "./pages/articles";
import ReadArticle from "./pages/readArticle";
import Contact from "./pages/contact";
import Notfound from "./pages/404";
import { TRACKING_ID } from "./data/tracking";
import ExternalRedirect from "./components/common/externalRedirect";
import "./app.css";

// BudgetMore invitation emails sent before December 2026 link here.
function InviteRedirect() {
	const { id } = useParams();
	return <ExternalRedirect to={`https://budgetmore.app/invite/?id=${encodeURIComponent(id)}`} />;
}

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
                    <Route path="/endurance" element={<Endurance />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/articles" element={<Articles />} />
                    <Route path="/article/:slug" element={<ReadArticle />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/projects/budgetmore/privacy" element={<ExternalRedirect to="https://budgetmore.app/privacy" />} />
                    <Route path="/projects/budgetmore/support" element={<ExternalRedirect to="https://budgetmore.app/support" />} />
                    <Route path="/projects/budgetmore" element={<ExternalRedirect to="https://budgetmore.app/" />} />
                    <Route path="/invite/:id" element={<InviteRedirect />} />
                    <Route path="*" element={<Notfound />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App;