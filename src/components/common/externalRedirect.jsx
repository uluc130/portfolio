import { useEffect } from "react";
import { Helmet } from "react-helmet";

// Sends visitors of an old URL to its new home and tells search engines the new canonical URL.
const ExternalRedirect = ({ to }) => {
	useEffect(() => {
		window.location.replace(to);
	}, [to]);

	return (
		<>
			<Helmet>
				<title>BudgetMore has moved</title>
				<link rel="canonical" href={to} />
			</Helmet>
			<p style={{ padding: 40, textAlign: "center" }}>
				BudgetMore has moved to <a href={to}>{to}</a>.
			</p>
		</>
	);
};

export default ExternalRedirect;
