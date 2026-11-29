import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
    faWallet,
    faChartPie,
    faUsers,
    faCalendarAlt,
    faChartLine,
    faShieldAlt,
    faArrowRight,
    faCoins,
    faBullseye,
    faHeadset
} from "@fortawesome/free-solid-svg-icons";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";

import "./styles/budgetmore.css";
import "./styles/budgetmore-overrides.css";

const BudgetMore = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const features = [
        {
            icon: faWallet,
            title: "Expense Tracking",
            description:
                "Keep track of your income and expenses. Understand where your money goes and stay in control of your finances."
        },
        {
            icon: faChartPie,
            title: "Smart Budgeting",
            description:
                "Create budgets for different spending categories and monitor your financial progress throughout the month."
        },
        {
            icon: faUsers,
            title: "Shared Budgets",
            description:
                "Manage shared finances with family members or partners. Collaborate on budgets with flexible access roles."
        },
        {
            icon: faCalendarAlt,
            title: "Recurring Transactions",
            description:
                "Simplify financial tracking by managing recurring income and expenses."
        },
        {
            icon: faChartLine,
            title: "Advanced Analytics",
            description:
                "Explore your financial habits with detailed statistics and spending breakdowns."
        },
        {
            icon: faBullseye,
            title: "Financial Goals",
            description:
                "Set financial goals and build better money management habits."
        }
    ];

    const screenshots = [
        {
            image: "/images/budgetmore/home.png",
            alt: "BudgetMore Home Dashboard",
            title: "Your financial overview",
            description:
                "See your budgets, expenses and latest transactions in one place."
        },
        {
            image: "/images/budgetmore/stats.png",
            alt: "BudgetMore Statistics Dashboard",
            title: "Understand your finances",
            description:
                "Analyze your income, expenses and spending habits with detailed statistics."
        },
        {
            image: "/images/budgetmore/transactions.png",
            alt: "BudgetMore Transactions",
            title: "Every transaction in one place",
            description:
                "Find, filter and manage your financial transactions easily."
        }
    ];

    return (
        <>
            <Helmet>
                <title>BudgetMore | Personal Finance &amp; Budgeting</title>
                <meta
                    name="description"
                    content="BudgetMore is a personal finance and budgeting application that helps you track expenses, manage budgets and understand your financial habits."
                />
                <meta
                    name="keywords"
                    content="BudgetMore, Budget Tracker, Expense Tracking, Personal Finance, Budget Management"
                />
            </Helmet>

            <div className="page-content">
                <NavBar active="projects" />

                <div className="content-wrapper">
                    {/* HERO */}
                    <section className="bm-hero">
                        <div className="bm-hero-content">
                            <img
                                className="bm-hero-app-icon"
                                src="/budgetmore-app-icon.png"
                                alt="BudgetMore app icon"
                            />

                            <div className="bm-hero-badge">
                                PERSONAL FINANCE &amp; BUDGETING
                            </div>

                            <h1>
                                Take control of
                                <br />
                                your <span>money.</span>
                            </h1>

                            <p className="bm-hero-description">
                                BudgetMore helps you track your income and
                                expenses, manage your budgets and understand
                                your financial life.
                            </p>

                            <div className="bm-hero-buttons">
                                <a href="#features" className="bm-primary-button">
                                    Explore Features
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </a>
                            </div>

                            <div className="bm-hero-platform">
                                <span>Designed for iPhone</span>
                                <span aria-hidden="true">·</span>
                                <span>Coming soon to the App Store</span>
                            </div>
                        </div>
                    </section>

                    {/* APP SHOWCASE */}
                    <section className="bm-showcase">
                        <div className="bm-section-heading">
                            <span>DESIGNED FOR EVERYDAY FINANCES</span>
                            <h2>See BudgetMore in action.</h2>
                            <p>
                                A simple and intuitive way to manage your money,
                                track your spending and understand your finances.
                            </p>
                        </div>

                        <div className="bm-showcase-grid">
                            {screenshots.map((screen, index) => (
                                <div className="bm-showcase-item" key={index}>
                                    <div className="bm-showcase-image">
                                        <img
                                            src={screen.image}
                                            alt={screen.alt}
                                            loading="lazy"
                                        />
                                    </div>
                                    <h3>{screen.title}</h3>
                                    <p>{screen.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* INTRO */}
                    <section className="bm-intro">
                        <h2>
                            Your finances.
                            <br />
                            <span>Your decisions.</span>
                        </h2>
                        <p>
                            Managing money shouldn't be complicated. BudgetMore
                            brings your income, expenses and budgets together in
                            one simple place. Whether you are managing personal
                            finances or sharing a household budget, BudgetMore
                            helps you make more informed financial decisions.
                        </p>
                    </section>

                    {/* FEATURES */}
                    <section className="bm-features" id="features">
                        <div className="bm-section-heading">
                            <span>WHAT YOU CAN DO</span>
                            <h2>Everything you need to manage your money.</h2>
                            <p>Practical tools designed to make personal finance easier.</p>
                        </div>

                        <div className="bm-feature-grid">
                            {features.map((feature, index) => (
                                <div className="bm-feature-card" key={index}>
                                    <div className="bm-feature-icon">
                                        <FontAwesomeIcon icon={feature.icon} />
                                    </div>
                                    <h3>{feature.title}</h3>
                                    <p>{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* PREMIUM */}
                    <section className="bm-premium">
                        <div className="bm-premium-content">
                            <span>GO FURTHER WITH PREMIUM</span>
                            <h2>
                                More insights.
                                <br />
                                More possibilities.
                            </h2>
                            <p>
                                BudgetMore Premium unlocks additional tools for
                                users who want more control over their financial
                                planning.
                            </p>
                            <ul>
                                <li>Recurring transaction management</li>
                                <li>Shared budgets and collaboration</li>
                                <li>Advanced financial analytics</li>
                            </ul>
                        </div>
                        <div className="bm-premium-icon">
                            <FontAwesomeIcon icon={faChartLine} />
                        </div>
                    </section>

                    {/* PRIVACY & SUPPORT */}
                    <section className="bm-resources">
                        <div className="bm-resource-card">
                            <div className="bm-resource-icon">
                                <FontAwesomeIcon icon={faShieldAlt} />
                            </div>
                            <div>
                                <h2>Your privacy matters.</h2>
                                <p>
                                    Learn how BudgetMore collects, uses and
                                    protects your information.
                                </p>
                                <Link to="/projects/budgetmore/privacy">
                                    Read Privacy Policy
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </div>
                        </div>

                        <div className="bm-resource-card">
                            <div className="bm-resource-icon">
                                <FontAwesomeIcon icon={faHeadset} />
                            </div>
                            <div>
                                <h2>Need a hand?</h2>
                                <p>
                                    Find answers to common questions or get in
                                    touch with BudgetMore support.
                                </p>
                                <Link to="/projects/budgetmore/support">
                                    Visit Support
                                    <FontAwesomeIcon icon={faArrowRight} />
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* BOTTOM BRAND */}
                    <div className="bm-bottom-brand">
                        <h2>BudgetMore</h2>
                        <p>Make every decision count.</p>
                    </div>

                    <div className="page-footer">
                        <Footer />
                    </div>
                </div>
            </div>
        </>
    );
};

export default BudgetMore;
