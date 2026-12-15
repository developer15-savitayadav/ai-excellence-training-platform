import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ToastContainer from "../Components/ui/Toast";

export default function PublicLayout({ children, overlayNav = false }) {
    return (
        <div className="relative min-h-screen bg-ink">
            <div className={overlayNav ? "absolute inset-x-0 top-0 z-50" : "relative z-50"}>
                <Navbar />
            </div>

            <main>{children}</main>

            <Footer />
            <ToastContainer />
        </div>
    );
}
