import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";

import INFO from "../data/user";

import "./styles/budgetmorePrivacy.css";

const BudgetMorePrivacy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <React.Fragment>
            <Helmet>
                <title>BudgetMore Privacy Policy | {INFO.main.title}</title>
                <meta
                    name="description"
                    content="Read the BudgetMore Privacy Policy to learn what information we collect, how we use it, and how we protect your personal and financial information."
                />
            </Helmet>

            <div className="page-content">
                <NavBar active="projects" />

                <div className="content-wrapper">
                    <div className="bm-privacy-logo">
                        <Logo width={64} />
                    </div>

                    <div className="bm-privacy-container">
                        <div className="bm-privacy-header">
                            <h1>Privacy Policy</h1>
                            <h2>BudgetMore</h2>
                            <p>Last Updated: December 9, 2026</p>
                        </div>

                        <div className="bm-privacy-content">
                            <p>
                                BudgetMore ("we", "our", or "the App") respects your privacy.
                                This Privacy Policy explains what information we collect, how
                                we use it, and how we protect it when you use BudgetMore.
                            </p>

                            <section>
                                <h2>1. Information We Collect</h2>

                                <h3>Account Information</h3>
                                <p>When you create an account, we may collect:</p>
                                <ul>
                                    <li>Name, if provided</li>
                                    <li>Email address</li>
                                    <li>Unique account identifier</li>
                                </ul>

                                <h3>Financial Information</h3>
                                <p>
                                    To provide budgeting and expense-tracking features, we
                                    store information you enter into the App, including:
                                </p>
                                <ul>
                                    <li>Income and expense transactions</li>
                                    <li>Transaction descriptions and notes</li>
                                    <li>Categories and subcategories</li>
                                    <li>Budget amounts and financial goals</li>
                                    <li>Budget settings and preferences</li>
                                    <li>Recurring transaction rules</li>
                                </ul>
                                <p>
                                    You enter your financial information manually. BudgetMore
                                    does not require you to connect a bank account to use its
                                    core features.
                                </p>

                                <h3>Shared Budget Information</h3>
                                <p>
                                    If you use shared budgeting features, we process information
                                    about invitations, memberships, and member permissions.
                                    Other members may see information in a shared budget
                                    according to their assigned roles: owner, editor, or viewer.
                                </p>

                                <h3>Subscription Information</h3>
                                <p>
                                    BudgetMore uses RevenueCat to manage and verify subscriptions.
                                    RevenueCat may process your app user identifier, subscription
                                    status, purchase and transaction information, product identifiers,
                                    and related technical information. Your BudgetMore account is
                                    associated with RevenueCat through a unique Firebase user
                                    identifier. Our current integration does not intentionally send
                                    your name or email address to RevenueCat.
                                </p>
                                <p>
                                    Payments are processed by Apple through the App Store.
                                    We do not collect or store your full payment card details.
                                </p>

                                <h3>Technical, Diagnostic and Security Information</h3>
                                <p>
                                    Our service providers may process technical information needed
                                    to operate and secure the App, including information related to
                                    authentication, application integrity, device and operating
                                    system compatibility, and service requests. BudgetMore uses
                                    Firebase App Check as part of its application security measures.
                                </p>
                                <p>
                                    BudgetMore uses Firebase Crashlytics to receive crash reports.
                                    A crash report contains technical information such as the
                                    device model, operating system version, app version, and the
                                    state of the App at the time of the crash. Crash reports are
                                    not linked to your name or email address and are used only to
                                    find and fix problems.
                                </p>
                                <p>
                                    The current version of the App also includes Firebase Analytics
                                    and Firebase Performance Monitoring. They may automatically
                                    collect anonymous usage information (such as app opens and
                                    session length), performance measurements (such as app start
                                    time and network response times), and an app instance
                                    identifier. This information is not linked to your name or
                                    email address, is not used for advertising, and is not used to
                                    track you across other apps or websites.
                                </p>
                            </section>

                            <section>
                                <h2>2. How We Use Your Information</h2>
                                <p>We use your information to:</p>
                                <ul>
                                    <li>Create and manage your account.</li>
                                    <li>Record and display your income, expenses, and budgets.</li>
                                    <li>Create recurring transactions from the rules you set up.</li>
                                    <li>Synchronize your data across supported devices.</li>
                                    <li>Provide shared budgets and invitations.</li>
                                    <li>Provide and manage Premium features.</li>
                                    <li>Verify subscription status and restore purchases.</li>
                                    <li>Find and fix crashes and performance problems.</li>
                                    <li>Maintain the security and reliability of the App.</li>
                                    <li>Respond to support requests.</li>
                                </ul>
                                <p>
                                    BudgetMore does not use your information for advertising and
                                    does not track you across other companies' apps or websites.
                                </p>
                            </section>

                            <section>
                                <h2>3. Third-Party Services</h2>
                                <p>BudgetMore uses the following services:</p>

                                <h3>Google Firebase</h3>
                                <p>
                                    We use Firebase Authentication for account management,
                                    Cloud Firestore to store and synchronize app data,
                                    Cloud Functions for backend operations, Firebase App Check
                                    for application security, Firebase Crashlytics for crash
                                    reporting, and Firebase Analytics and Performance Monitoring
                                    for anonymous usage and performance information.
                                </p>

                                <h3>RevenueCat</h3>
                                <p>
                                    We use RevenueCat to manage subscriptions and verify Premium
                                    access. RevenueCat webhooks send subscription events to our
                                    backend so that subscription status can be checked and
                                    synchronized with Firebase Authentication.
                                </p>

                                <h3>Apple App Store</h3>
                                <p>
                                    Apple processes in-app purchases and subscription payments.
                                    Payments and subscription management are subject to Apple's
                                    terms and privacy practices.
                                </p>

                                <p>
                                    These providers process information according to their own
                                    privacy policies and service terms.
                                </p>
                            </section>

                            <section>
                                <h2>4. Data Storage and Security</h2>
                                <p>
                                    Your account information, budgets, transactions, and related
                                    app data are stored using Google Firebase. Our primary
                                    Cloud Firestore database uses Google's United States
                                    multi-region location (<strong>nam5</strong>).
                                </p>
                                <p>
                                    We take reasonable technical and organizational measures
                                    designed to protect your information against unauthorized
                                    access, loss, or misuse. However, no online service can
                                    guarantee complete security.
                                </p>
                            </section>

                            <section>
                                <h2>5. Data Sharing</h2>
                                <p>We do not sell your personal information.</p>
                                <p>We may share information when necessary:</p>
                                <ul>
                                    <li>With service providers such as Google Firebase and RevenueCat to operate the App.</li>
                                    <li>With members of budgets you choose to share, according to their assigned permissions.</li>
                                    <li>When required by applicable law or a valid legal request.</li>
                                    <li>When necessary to protect the rights, security, or integrity of BudgetMore and its users.</li>
                                </ul>
                            </section>

                            <section>
                                <h2>6. Data Retention and Account Deletion</h2>
                                <p>
                                    We keep your information for as long as necessary to provide
                                    the service and meet applicable legal, security, or operational
                                    requirements.
                                </p>
                                <p>
                                    You can delete your BudgetMore account using the account
                                    deletion feature in the App. This deletes your Firebase
                                    Authentication account and associated BudgetMore application
                                    data, including relevant user records, budgets, and transactions.
                                </p>
                                <p>
                                    Limited technical records related to subscription webhooks may
                                    remain after account deletion. These records may include event
                                    identifiers, user identifiers, event types, processing statuses,
                                    and timestamps. They are used to prevent duplicate processing
                                    and maintain subscription synchronization, and are retained only
                                    for as long as reasonably necessary for these purposes. Crash
                                    reports and anonymous usage and performance information are
                                    kept by Firebase for a limited period according to Firebase's
                                    retention settings.
                                </p>
                                <p>
                                    Deleting your BudgetMore account does not automatically cancel
                                    an active App Store subscription. You must manage or cancel it
                                    separately through your Apple Account settings.
                                </p>
                            </section>

                            <section>
                                <h2>7. Children's Privacy</h2>
                                <p>
                                    BudgetMore is not intended for children under 13. We do not
                                    knowingly collect personal information from children under 13.
                                    If we become aware that such information has been collected,
                                    we will take steps to delete it.
                                </p>
                            </section>

                            <section>
                                <h2>8. International Data Transfers</h2>
                                <p>
                                    Your information may be stored or processed in countries other
                                    than your country of residence, including the United States,
                                    depending on the services we use. Where required, we take
                                    appropriate steps to protect personal information during
                                    international transfers.
                                </p>
                            </section>

                            <section>
                                <h2>9. Your Privacy Rights</h2>
                                <p>
                                    Depending on your location and applicable laws, you may have
                                    the right to:
                                </p>
                                <ul>
                                    <li>Access your personal information.</li>
                                    <li>Request correction or deletion of your information.</li>
                                    <li>Object to or request restriction of certain processing.</li>
                                    <li>Request a copy of your information.</li>
                                    <li>Withdraw consent where applicable.</li>
                                </ul>
                                <p>
                                    These rights may apply under laws such as the Turkish Personal
                                    Data Protection Law (KVKK) and the General Data Protection
                                    Regulation (GDPR), where applicable. To make a request, contact
                                    us using the details below.
                                </p>
                            </section>

                            <section>
                                <h2>10. Changes to This Privacy Policy</h2>
                                <p>
                                    We may update this Privacy Policy when our services or practices
                                    change. Updates will be published on this page with a revised
                                    "Last Updated" date.
                                </p>
                            </section>

                            <section>
                                <h2>11. Contact Us</h2>
                                <p>
                                    The data controller responsible for the processing of personal
                                    information through BudgetMore is:
                                </p>

                                <div className="bm-privacy-contact">
                                    <strong>Uluc Hosgelen</strong>
                                    <p>
                                        Email:{" "}
                                        <a href="mailto:uluchosgelen@gmail.com">
                                            uluchosgelen@gmail.com
                                        </a>
                                    </p>
                                    <p>
                                        Website:{" "}
                                        <a
                                            href="https://uluchosgelen.com"
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            uluchosgelen.com
                                        </a>
                                    </p>
                                </div>
                            </section>
                        </div>
                    </div>

                    <div className="page-footer">
                        <Footer />
                    </div>
                </div>
            </div>
        </React.Fragment>
    );
};

export default BudgetMorePrivacy;
