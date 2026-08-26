import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import VisitorTracker from "../components/analytics/VisitorTracker";

export default function WebsiteLayout({
    children,
}) {
    return (
        <>
            {/* =========================================
                PUBLIC WEBSITE VISITOR TRACKING
            ========================================= */}

            <VisitorTracker />

            <Header />

            <main>
                {children}
            </main>

            <Footer />
        </>
    );
}