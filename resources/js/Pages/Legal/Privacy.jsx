import { Head, Link } from "@inertiajs/react";

const sections = [
    [
        "What we collect",
        "Your name, email, role, enrolment details, course progress and basic technical data such as IP address and browser type.",
    ],
    [
        "Why we use it",
        "To create your account, deliver courses, provide support and placement assistance, keep the platform secure and meet legal duties.",
    ],
    [
        "Sharing",
        "We do not sell your data. We share only what is needed with service providers (such as hosting, email and payments), with employers when you agree, or when the law requires it.",
    ],
    ["Cookies", "We use cookies to keep you signed in and protect forms."],
    [
        "Retention and security",
        "We keep data only as long as needed for the purposes above or as required by law, and use reasonable safeguards to protect it.",
    ],
    [
        "Your choices",
        "You can ask to see, correct or delete your data, or withdraw consent, by writing to us.",
    ],
    [
        "Children",
        "For learners under 18, we require consent from a parent or guardian.",
    ],
    ["Contact", "Privacy questions or complaints: [your email address]."],
];

export default function Privacy() {
    return (
        <main className="min-h-screen bg-[#F5F5F2] text-body">
            <Head title="Privacy Policy" />

            <header className="relative overflow-hidden bg-[linear-gradient(135deg,#982cdc,#eec369)] px-5 pb-14 pt-28 text-white sm:px-6 sm:pb-20 sm:pt-32">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
                    <div className="absolute right-[-6rem] top-10 h-80 w-80 rounded-full bg-black/10 blur-3xl" />
                    <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:22px_22px] opacity-20" />
                </div>

                <div className="relative mx-auto max-w-[1100px]">
                    <div className="flex flex-col items-start gap-6">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur-sm transition-all duration-200 hover:border-white/30 hover:bg-white/10 hover:text-white"
                        >
                            <svg
                                aria-hidden="true"
                                className="h-4 w-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                            Back to home
                        </Link>

                        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#eec369]" />
                            Legal
                        </div>
                    </div>

                    {/* your heading and other content stay here */}
                </div>
            </header>

            <div className="mx-auto max-w-[1100px] px-5 py-10 sm:px-6 sm:py-14">
                <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
                    <aside className="self-start lg:sticky lg:top-28">
                        <div className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-[0_10px_30px_rgba(35,35,30,0.04)] sm:p-5">
                            <p className="flex items-center gap-2 text-sm font-semibold text-body">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#982cdc1a,#eec3692e)] text-violet">
                                    <svg
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M4 6h16M4 12h16M4 18h10"
                                        />
                                    </svg>
                                </span>
                                On this page
                            </p>

                            <nav
                                aria-label="On this page"
                                className="mt-4 -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0"
                            >
                                {sections.map(([heading], i) => (
                                    <a
                                        key={heading}
                                        href={`#section-${i + 1}`}
                                        className="group flex shrink-0 items-center gap-3 rounded-xl border border-black/[0.06] bg-[#fafaf8] px-3 py-2.5 text-sm text-muted transition-all duration-200 hover:border-violet/20 hover:bg-violet/[0.04] hover:text-violet lg:mb-1 lg:border-0 lg:border-l-2 lg:border-transparent lg:bg-transparent lg:px-0 lg:py-2 lg:pl-3 lg:hover:border-violet lg:hover:bg-transparent"
                                    >
                                        <span className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-md bg-black/[0.04] text-[11px] font-semibold text-muted transition-colors duration-200 group-hover:bg-violet/10 group-hover:text-violet lg:inline-flex">
                                            {i + 1}
                                        </span>
                                        <span className="whitespace-nowrap lg:whitespace-normal">
                                            {heading}
                                        </span>
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    <article className="overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_20px_60px_rgba(35,35,30,0.06)]">
                        <div className="border-b border-black/[0.06] bg-[linear-gradient(180deg,#fcfbf9_0%,#ffffff_100%)] px-5 py-5 sm:px-8 sm:py-6">
                            <p className="text-sm font-medium text-body">
                                Your privacy matters to us.
                            </p>
                            <p className="mt-1 text-sm leading-6 text-muted">
                                This page explains what we collect, why we
                                collect it, and how you can stay in control.
                            </p>
                        </div>

                        <div className="divide-y divide-black/[0.07]">
                            {sections.map(([heading, text], i) => (
                                <section
                                    key={heading}
                                    id={`section-${i + 1}`}
                                    className="group scroll-mt-28 px-5 py-7 transition-colors duration-200 hover:bg-[#fcfcfa] sm:px-8 sm:py-8"
                                >
                                    <div className="flex items-start gap-4">
                                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#982cdc14_0%,#eec36924_100%)] text-sm font-bold text-violet ring-1 ring-violet/10">
                                            {i + 1}
                                        </span>
                                        <div className="min-w-0">
                                            <h2 className="font-display text-xl font-bold tracking-tight text-transparent bg-[linear-gradient(90deg,#982cdc,#eec369)] bg-clip-text sm:text-[1.35rem]">
                                                {heading}
                                            </h2>
                                            <p className="mt-3 max-w-[68ch] text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
                                                {text}
                                            </p>
                                        </div>
                                    </div>
                                </section>
                            ))}
                        </div>
                    </article>
                </div>
            </div>
        </main>
    );
}
