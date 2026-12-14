import { useState } from "react";
import { Head, Link } from "@inertiajs/react";

// course = { title, lessons: [{ id, title, duration, video_url }] }
export default function Watch({ course }) {
    const lessons = course?.lessons ?? [];
    const [index, setIndex] = useState(0);
    const lesson = lessons[index];
    const progress = lessons.length ? ((index + 1) / lessons.length) * 100 : 0;

    return (
        <main className="min-h-screen bg-[#F5F5F2] text-body">
            <Head title={course?.title ?? "Course"} />

            <div className="border-b border-black/[0.06] bg-[linear-gradient(135deg,#982cdc,#eec369)]">
                <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <div className="min-w-0">
                        <Link
                            href="/courses"
                            className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors duration-200 hover:text-white"
                        >
                            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                            All courses
                        </Link>
                        <h1 className="mt-2 truncate font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            {course?.title}
                        </h1>
                    </div>

                    {lessons.length > 0 && (
                        <div className="flex items-center gap-4 rounded-2xl border border-white/20 bg-white/15 px-4 py-3 backdrop-blur-sm sm:px-5">
                            <div className="min-w-[140px] flex-1 sm:min-w-[180px]">
                                <div className="flex items-center justify-between gap-3 text-xs font-medium text-white/90">
                                    <span>Lesson {index + 1} of {lessons.length}</span>
                                    <span>{Math.round(progress)}%</span>
                                </div>
                                <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/15">
                                    <div
                                        className="h-full rounded-full bg-white transition-all duration-300"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
                {!lesson ? (
                    <div className="rounded-3xl border border-dashed border-black/15 bg-white px-6 py-14 text-center shadow-[0_10px_30px_rgba(35,35,30,0.04)] sm:px-10">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#982cdc14,#eec36924)] text-violet ring-1 ring-violet/10">
                            <svg aria-hidden="true" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14m-9 4h8a2 2 0 002-2V8a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <p className="mt-5 text-base font-medium text-body">No lessons have been added to this course yet.</p>
                        <p className="mt-2 text-sm text-muted">Please check back soon for new learning content.</p>
                    </div>
                ) : (
                    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-8">
                        <div className="min-w-0">
                            <div className="overflow-hidden rounded-3xl border border-black/10 bg-[#120d18] shadow-[0_24px_70px_rgba(35,35,30,0.16)]">
                                <div className="border-b border-white/10 bg-[linear-gradient(90deg,rgba(152,44,220,0.22),rgba(238,195,105,0.10))] px-4 py-3 sm:px-5">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#f3d27a] ring-1 ring-white/10">
                                                <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M8 5.5v13l11-6.5L8 5.5z" />
                                                </svg>
                                            </span>
                                            <div className="min-w-0">
                                                <p className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">Now playing</p>
                                                <p className="truncate text-sm font-medium text-white/90">
                                                    Lesson {index + 1}: {lesson.title}
                                                </p>
                                            </div>
                                        </div>
                                        {lesson.duration && (
                                            <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/75 ring-1 ring-white/10">
                                                {lesson.duration}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-black">
                                    <video
                                        key={lesson.id}
                                        src={lesson.video_url}
                                        controls
                                        playsInline
                                        className="aspect-video w-full bg-black"
                                    />
                                </div>
                            </div>

                            <div className="mt-5 rounded-3xl border border-black/[0.06] bg-white p-5 shadow-[0_10px_30px_rgba(35,35,30,0.05)] sm:p-6">
                                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold tracking-[0.14em] text-[#982cdc] uppercase">
                                            Lesson {index + 1}
                                        </p>
                                        <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-transparent bg-[linear-gradient(90deg,#982cdc,#eec369)] bg-clip-text sm:text-2xl">
                                            {lesson.title}
                                        </h2>
                                        {lesson.duration && (
                                            <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted">
                                                <svg aria-hidden="true" className="h-4 w-4 text-[#b07a12]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                {lesson.duration}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex w-full shrink-0 gap-3 sm:w-auto">
                                        <button
                                            type="button"
                                            disabled={index === 0}
                                            onClick={() => setIndex(index - 1)}
                                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-body transition-all duration-200 hover:border-violet/25 hover:bg-violet/[0.03] hover:text-violet disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-black/10 disabled:hover:bg-white disabled:hover:text-body sm:flex-none"
                                        >
                                            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                            </svg>
                                            Previous
                                        </button>
                                        <button
                                            type="button"
                                            disabled={index === lessons.length - 1}
                                            onClick={() => setIndex(index + 1)}
                                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[linear-gradient(60deg,#982cdc,#eec369)] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(152,44,220,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-10px_rgba(152,44,220,0.72)] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 disabled:hover:shadow-[0_10px_24px_-10px_rgba(152,44,220,0.65)] sm:flex-none"
                                        >
                                            Next
                                            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <aside className="min-w-0">
                            <div className="overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_10px_30px_rgba(35,35,30,0.05)] xl:sticky xl:top-6">
                                <div className="border-b border-black/[0.06] bg-[linear-gradient(180deg,#fcfbf9_0%,#ffffff_100%)] px-5 py-4">
                                    <div className="flex items-center justify-between gap-3">
                                        <div>
                                            <p className="font-display text-lg font-bold text-transparent bg-[linear-gradient(90deg,#982cdc,#eec369)] bg-clip-text">Course lessons</p>
                                            <p className="mt-1 text-sm text-muted">{lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}</p>
                                        </div>
                                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#982cdc14,#eec36924)] text-violet ring-1 ring-violet/10">
                                            <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
                                            </svg>
                                        </span>
                                    </div>
                                </div>

                                <ol className="max-h-[420px] overflow-y-auto p-3 sm:p-4 xl:max-h-[calc(100vh-12rem)]">
                                    {lessons.map((item, i) => {
                                        const active = i === index;
                                        return (
                                            <li key={item.id}>
                                                <button
                                                    type="button"
                                                    onClick={() => setIndex(i)}
                                                    aria-current={active ? "true" : undefined}
                                                    className={`group flex w-full items-start gap-3 rounded-2xl px-3 py-3 text-left transition-all duration-200 ${
                                                        active
                                                            ? "bg-[linear-gradient(135deg,rgba(152,44,220,0.10),rgba(238,195,105,0.14))] ring-1 ring-violet/15"
                                                            : "hover:bg-black/[0.03]"
                                                    }`}
                                                >
                                                    <span
                                                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold transition-colors duration-200 ${
                                                            active
                                                                ? "bg-[linear-gradient(135deg,#982cdc,#c58a3a)] text-white shadow-[0_8px_18px_-10px_rgba(152,44,220,0.9)]"
                                                                : "bg-black/[0.04] text-muted group-hover:bg-violet/10 group-hover:text-violet"
                                                        }`}
                                                    >
                                                        {active ? (
                                                            <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                                                                <path d="M8 5.5v13l11-6.5L8 5.5z" />
                                                            </svg>
                                                        ) : (
                                                            i + 1
                                                        )}
                                                    </span>

                                                    <span className="min-w-0 flex-1">
                                                        <span className={`block text-sm leading-6 ${active ? "font-semibold text-violet" : "font-medium text-body"}`}>
                                                            {item.title}
                                                        </span>
                                                        <span className="mt-1 flex items-center gap-2 text-xs text-muted">
                                                            <span>Lesson {i + 1}</span>
                                                            {item.duration ? (
                                                                <>
                                                                    <span className="h-1 w-1 rounded-full bg-black/20" />
                                                                    <span className="shrink-0">{item.duration}</span>
                                                                </>
                                                            ) : null}
                                                        </span>
                                                    </span>

                                                    {active && (
                                                        <span className="mt-1 shrink-0 rounded-full bg-white/70 px-2 py-1 text-[10px] font-semibold tracking-wide text-violet ring-1 ring-violet/10">
                                                            Playing
                                                        </span>
                                                    )}
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ol>
                            </div>
                        </aside>
                    </div>
                )}
            </div>
        </main>
    );
}
