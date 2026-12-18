import { Link, useForm } from "@inertiajs/react";

function FacebookIcon() {
    return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
    );
}

function TwitterIcon() {
    return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
    );
}

function InstagramIcon() {
    return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z" />
        </svg>
    );
}

function YouTubeIcon() {
    return (
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
    );
}

function Logo() {
    return (
        <Link href="/" className="flex w-fit shrink-0 items-center">
            <img
                src="/assets/images/logoExtra1.png"
                alt="AI Execellence Academy"
                className="h-14 w-36 object-cover sm:h-18 sm:w-40"
            />
        </Link>
    );
}

const socialLinks = [
    { name: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
    { name: "Twitter", href: "https://twitter.com", icon: TwitterIcon },
    { name: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
    { name: "YouTube", href: "https://youtube.com", icon: YouTubeIcon },
];

const quickLinks = [
    { name: "About", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Fee", href: "/fee" },
    { name: "Programmes", href: "/programmes" },
    { name: "Career", href: "/career" },
    { name: "Contact", href: "/contact" },
    { name: "Verify Certificate", href: "/verify" },
];

const courseLinks = [
    {
        name: "Python Programming Foundation",
        slug: "python-programming-foundation",
    },
    {
        name: "Generative AI & Prompt Engineering",
        slug: "generative-ai-prompt-engineering",
    },
    { name: "AI for Business Owners (Weekend)", slug: "ai-for-business" },
    { name: "Summer / Winter Training (AKTU)", slug: "summer-winter-training" },
    { name: "Advanced Diploma in AI & ML", slug: "advanced-diploma-ai-ml" },
];

const linkClass = "text-sm text-white/55 transition-colors hover:text-white";

export default function Footer() {
    const newsletter = useForm({ email: "" });

    const submitNewsletter = (e) => {
        e.preventDefault();
        newsletter.post("/newsletter/subscribe", {
            preserveScroll: true,
            onSuccess: () => newsletter.reset("email"),
        });
    };
    const quickLinksCol1 = quickLinks.slice(0, 4); // About, Courses, Fee,Programmes
    const quickLinksCol2 = quickLinks.slice(4); //  Career, Contact, Verify Certificate
    return (
        <footer className="border-t border-white/5 bg-[#070d0d] text-white">
            <div className="mx-auto max-w-[1200px] px-5 py-16">
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-8">
                    {/* Newsletter */}
                    <div className="col-span-2 lg:col-span-4">
                        <div className="mb-4">
                            <Logo />
                        </div>

                        <h3 className="mb-3 text-lg font-bold text-white">
                            Sign up for our newsletter today.
                        </h3>

                        <form onSubmit={submitNewsletter} className="space-y-2">
                            <div className="flex flex-col gap-2 rounded-[8px] border border-white/20 bg-white/5 xl:flex-row">
                                <input
                                    type="email"
                                    name="email"
                                    value={newsletter.data.email}
                                    onChange={(e) =>
                                        newsletter.setData(
                                            "email",
                                            e.target.value,
                                        )
                                    }
                                    placeholder="Your email"
                                    required
                                    className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40"
                                    aria-label="Email address"
                                />
                                <button
                                    type="submit"
                                    disabled={newsletter.processing}
                                    className="cursor-pointer rounded-[8px] bg-[linear-gradient(60deg,#982cdc,#eec369)] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {newsletter.processing
                                        ? "Subscribing..."
                                        : "Subscribe"}
                                </button>
                            </div>

                            {newsletter.errors.email && (
                                <p
                                    className="text-xs text-red-400"
                                    role="alert"
                                >
                                    {newsletter.errors.email}
                                </p>
                            )}
                            {newsletter.recentlySuccessful && (
                                <p
                                    className="text-xs text-emerald-400"
                                    role="status"
                                >
                                    Thanks for subscribing! You&apos;ll receive
                                    our updates soon.
                                </p>
                            )}
                        </form>

                        <p className="mt-2 text-xs text-white/40">
                            No spam, just valued updates.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-3">
                        <h3 className="mb-4 text-sm font-semibold text-white">
                            Quick Links
                        </h3>
                        <div className="grid grid-cols-2 gap-x-6">
                            {[quickLinksCol1, quickLinksCol2].map((col, i) => (
                                <ul key={i} className="space-y-2.5">
                                    {col.map((item) => (
                                        <li key={item.name}>
                                            <Link
                                                href={item.href}
                                                className={linkClass}
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            ))}
                        </div>
                    </div>

                    {/* Courses */}
                    <div className="lg:col-span-3">
                        <h3 className="mb-4 text-sm font-semibold text-white">
                            Courses
                        </h3>
                        <ul className="space-y-2.5">
                            {courseLinks.map((course) => (
                                <li key={course.slug}>
                                    <Link
                                        href={`/courses/${course.slug}`}
                                        className={linkClass}
                                    >
                                        {course.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Media */}

                    <div className="col-span-2 lg:col-span-2 lg:text-right">
                        <h3 className="mb-4 text-sm font-semibold text-white/70">
                            Social Media
                        </h3>
                        <div className="footer-social flex flex-col gap-4 lg:items-end">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    className="flex h-6 w-6 items-center justify-center text-white/50 transition-colors hover:text-white"
                                >
                                    <social.icon />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                        <Link
                            href="/privacy"
                            className="transition-colors hover:text-white/70"
                        >
                            Privacy policy
                        </Link>
                        <span className="text-white/20">|</span>
                        <span>
                            &copy; 2026 | Design &amp; developed by Nextupgrad
                            Web Solutions Pvt. Ltd.
                        </span>
                    </div>
                    <Link
                        href="/terms"
                        className="transition-colors hover:text-white/70"
                    >
                        Terms of Use
                    </Link>
                </div>
            </div>
        </footer>
    );
}
