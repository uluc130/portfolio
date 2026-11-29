import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faWallet,
    faUsers,
    faCreditCard,
    faRotate,
    faTrashAlt,
    faEnvelope,
    faChevronDown,
    faShieldAlt,
    faArrowUpRightFromSquare
} from "@fortawesome/free-solid-svg-icons";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";

import "./styles/budgetmoreSupport.css";

const faqs = [
    {
        icon: faWallet,
        question: "How do I get started with BudgetMore?",
        answer: "Create a BudgetMore account and follow the in-app setup steps. You can then add your income and expenses, organize transactions into categories, and start managing your budget."
    },
    {
        icon: faWallet,
        question: "How do I create or manage a budget?",
        answer: "Use the budget controls in the app to create and manage your budget. Add transactions as you go to keep your financial overview up to date. Category budgets are designed to help you monitor your expenses."
    },
    {
        icon: faUsers,
        question: "How do shared budgets work?",
        answer: "Budget sharing lets you collaborate with other people on a shared budget. Access is managed through member roles, so the information and actions available to each person depend on their assigned permission."
    },
    {
        icon: faCreditCard,
        question: "How do I restore my Premium subscription?",
        answer: "Open BudgetMore using the same account you used for your original purchase and use the Restore Purchases option, if shown in the subscription screen. Make sure you are also signed in to the Apple Account that made the purchase."
    },
    {
        icon: faRotate,
        question: "How can I manage or cancel my subscription?",
        answer: "Subscriptions purchased through the Apple App Store are managed through your Apple Account. Open the Settings app on your iPhone, tap your name, then Subscriptions, and select BudgetMore to view or manage your subscription."
    },
    {
        icon: faTrashAlt,
        question: "How can I delete my BudgetMore account?",
        answer: "If you want to delete your account and associated app data, use the account deletion option provided in BudgetMore. Deleting your BudgetMore account does not automatically cancel an active App Store subscription; manage that separately through your Apple Account."
    },
    {
        icon: faShieldAlt,
        question: "How is my personal information handled?",
        answer: "You can read about the information BudgetMore processes, how it is used, and the service providers involved in our Privacy Policy."
    }
];

const BudgetMoreSupport = () => {
    const [openFaq, setOpenFaq] = useState(0);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <React.Fragment>
            <Helmet>
                <title>BudgetMore Support</title>
                <meta
                    name="description"
                    content="Get help with BudgetMore. Find answers to common questions about budgets, shared budgets, subscriptions, account deletion and privacy."
                />
            </Helmet>

            <div className="page-content">
                <NavBar active="projects" />

                <div className="content-wrapper">
                    <div className="bm-support-logo">
                        <Logo width={64} />
                    </div>

                    <main className="bm-support-container">
                        <section className="bm-support-hero">
                            <span className="bm-support-eyebrow">BUDGETMORE HELP CENTER</span>
                            <h1>How can we <span>help you?</span></h1>
                            <p>
                                Find answers to common questions about BudgetMore.
                                If you need a hand, our support team is just an email away.
                            </p>
                            <a
                                className="bm-support-contact-button"
                                href="mailto:uluchosgelen@gmail.com?subject=BudgetMore%20Support"
                            >
                                <FontAwesomeIcon icon={faEnvelope} />
                                Contact Support
                            </a>
                        </section>

                        <section className="bm-support-faq">
                            <div className="bm-support-section-heading">
                                <span>HELP & INFORMATION</span>
                                <h2>Frequently Asked Questions</h2>
                                <p>Quick answers to help you get the most out of BudgetMore.</p>
                            </div>

                            <div className="bm-support-faq-list">
                                {faqs.map((faq, index) => (
                                    <article
                                        className={`bm-support-faq-item ${openFaq === index ? "is-open" : ""}`}
                                        key={faq.question}
                                    >
                                        <button
                                            className="bm-support-faq-question"
                                            type="button"
                                            aria-expanded={openFaq === index}
                                            onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                                        >
                                            <span className="bm-support-faq-icon">
                                                <FontAwesomeIcon icon={faq.icon} />
                                            </span>
                                            <span>{faq.question}</span>
                                            <FontAwesomeIcon className="bm-support-chevron" icon={faChevronDown} />
                                        </button>
                                        {openFaq === index && (
                                            <div className="bm-support-faq-answer">
                                                <p>{faq.answer}</p>
                                                {index === 6 && (
                                                    <Link to="/projects/budgetmore/privacy">
                                                        Read the Privacy Policy
                                                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                                                    </Link>
                                                )}
                                            </div>
                                        )}
                                    </article>
                                ))}
                            </div>
                        </section>

                        <section className="bm-support-contact-card">
                            <div className="bm-support-contact-icon">
                                <FontAwesomeIcon icon={faEnvelope} />
                            </div>
                            <div className="bm-support-contact-copy">
                                <span>STILL NEED HELP?</span>
                                <h2>We're here for you.</h2>
                                <p>
                                    Send us an email and include a short description of the
                                    issue. If relevant, mention your device model and iOS version.
                                    Please don't include passwords or payment card details.
                                </p>
                            </div>
                            <a href="mailto:uluchosgelen@gmail.com?subject=BudgetMore%20Support">
                                Email Support
                                <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                            </a>
                        </section>

                        <nav className="bm-support-links" aria-label="BudgetMore links">
                            <Link to="/projects/budgetmore">About BudgetMore</Link>
                            <Link to="/projects/budgetmore/privacy">Privacy Policy</Link>
                        </nav>
                    </main>

                    <div className="page-footer">
                        <Footer />
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
};

export default BudgetMoreSupport;
