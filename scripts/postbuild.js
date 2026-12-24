// Copies the SPA shell to each route folder (GitHub Pages has no rewrites) and
// writes static redirect pages for BudgetMore URLs that moved to budgetmore.app.
const fs = require("fs");

for (const r of ["about", "endurance", "projects", "articles", "contact"]) {
	fs.mkdirSync("build/" + r, { recursive: true });
	fs.copyFileSync("build/index.html", "build/" + r + "/index.html");
}

const moved = {
	"projects/budgetmore": "https://budgetmore.app/",
	"projects/budgetmore/privacy": "https://budgetmore.app/privacy",
	"projects/budgetmore/support": "https://budgetmore.app/support",
};
for (const [from, to] of Object.entries(moved)) {
	fs.mkdirSync("build/" + from, { recursive: true });
	fs.writeFileSync(
		"build/" + from + "/index.html",
		`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>BudgetMore has moved</title>` +
			`<link rel="canonical" href="${to}">` +
			`<meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)})</script>` +
			`</head><body><p>BudgetMore has moved to <a href="${to}">${to}</a>.</p></body></html>\n`
	);
}
