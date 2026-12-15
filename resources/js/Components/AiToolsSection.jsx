import { useState } from "react";

const TABS = [
    "All",
    "Training",
    "Inference",
    "Agents",
    "Data",
    "Deploy",
    "Experiment",
];
const COLLAPSED_COUNT = 9;

const TOOLS = [
    {
        icon: "🔥",
        name: "PyTorch",
        url: "https://pytorch.org/",
        desc: "Meta · Deep learning framework · Industry standard",
        tags: ["Training"],
    },
    {
        icon: "🤗",
        name: "Hugging Face Hub",
        url: "https://huggingface.co/",
        desc: "Models, datasets, spaces · The GitHub of AI",
        tags: ["Training", "Inference"],
    },
    {
        icon: "🔗",
        name: "LangChain",
        url: "https://www.langchain.com/",
        desc: "LLM application framework · RAG, agents, chains",
        tags: ["Agents"],
    },
    {
        icon: "🦙",
        name: "LlamaIndex",
        url: "https://www.llamaindex.ai/",
        desc: "Data framework for LLM apps · RAG & agents",
        tags: ["Agents"],
    },
    {
        icon: "📉",
        name: "Weights & Biases",
        url: "https://wandb.ai/",
        desc: "Experiment tracking, model registry, evaluation",
        tags: ["Experiment"],
    },
    {
        icon: "🖥️",
        name: "Ollama",
        url: "https://ollama.ai/",
        desc: "Run LLMs locally · Llama, Mistral, Gemma",
        tags: ["Inference"],
    },
    {
        icon: "⚡",
        name: "vLLM",
        url: "https://docs.vllm.ai/",
        desc: "Fast LLM inference · OpenAI-compatible API server",
        tags: ["Inference", "Deploy"],
    },
    {
        icon: "🌲",
        name: "Pinecone",
        url: "https://www.pinecone.io/",
        desc: "Vector database · Semantic search, RAG",
        tags: ["Agents", "Data"],
    },
    {
        icon: "🔮",
        name: "Weaviate",
        url: "https://weaviate.io/",
        desc: "Open source vector DB · Cloud or self-hosted",
        tags: ["Agents", "Data"],
    },
    {
        icon: "☁️",
        name: "Modal",
        url: "https://modal.com/",
        desc: "Serverless GPU compute · Deploy ML in minutes",
        tags: ["Deploy"],
    },
    {
        icon: "🔄",
        name: "Replicate",
        url: "https://replicate.com/",
        desc: "Run ML models via API · No infra needed",
        tags: ["Inference", "Deploy"],
    },
    {
        icon: "🦥",
        name: "Unsloth",
        url: "https://unsloth.ai/",
        desc: "2x faster LLM fine-tuning · 60% less VRAM",
        tags: ["Training"],
    },
    {
        icon: "🦎",
        name: "axolotl",
        url: "https://github.com/axolotl-ai-cloud/axolotl",
        desc: "Fine-tuning framework · LoRA, QLoRA, full fine-tune",
        tags: ["Training"],
    },
    {
        icon: "🏷️",
        name: "Label Studio",
        url: "https://labelstud.io/",
        desc: "Open source data labeling · All data types",
        tags: ["Data"],
    },
    {
        icon: "📦",
        name: "DVC",
        url: "https://dvc.org/",
        desc: "Data version control · ML pipelines & experiments",
        tags: ["Data", "Experiment"],
    },
    {
        icon: "🍱",
        name: "BentoML",
        url: "https://www.bentoml.com/",
        desc: "Build and deploy ML services · Production-ready",
        tags: ["Deploy"],
    },
    {
        icon: "🔌",
        name: "LiteLLM",
        url: "https://litellm.ai/",
        desc: "Unified LLM API · 100+ providers, one interface",
        tags: ["Inference", "Agents"],
    },
    {
        icon: "🔍",
        name: "FAISS",
        url: "https://faiss.ai/",
        desc: "Facebook AI Similarity Search · Vector search at scale",
        tags: ["Data"],
    },
    {
        icon: "👁️",
        name: "OpenCV",
        url: "https://opencv.org/",
        desc: "Computer vision library · 25+ years, industry standard",
        tags: ["Training", "Inference"],
    },
    {
        icon: "🎛️",
        name: "Gradio",
        url: "https://www.gradio.app/",
        desc: "Build ML demos in minutes · Share anywhere",
        tags: ["Deploy"],
    },
];

export default function AiToolsSection() {
    const [tab, setTab] = useState("All");
    const [expanded, setExpanded] = useState(false);

    const filtered =
        tab === "All" ? TOOLS : TOOLS.filter((t) => t.tags.includes(tab));
    const canExpand = filtered.length > COLLAPSED_COUNT;
    const visible =
        expanded || !canExpand ? filtered : filtered.slice(0, COLLAPSED_COUNT);

    const selectTab = (name) => {
        setTab(name);
        setExpanded(false);
    };

    return (
        <section className="px-4 py-10 sm:px-6 sm:py-14">
            <div className="mx-auto max-w-[1240px] border border-black/10 bg-[#f5f5f2] p-5 sm:p-8 lg:p-12">
                {/* Heading row */}
                <div className="flex flex-col gap-5 border-b border-black/10 pb-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-medium leading-none tracking-[-0.02em] text-black">
                            AI Tools
                        </h2>
                        <p className="mt-3 max-w-[500px] text-[14px] leading-[1.45] text-black/80 sm:text-base">
                            We offer flexible, custom-fit plans designed to meet
                            the unique needs and budget of your teams.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setExpanded((v) => !v)}
                        className="w-fit shrink-0 cursor-pointer rounded-full bg-[linear-gradient(60deg,#982cdc,#eec369)] px-6 py-4 text-[15px] font-medium text-white shadow-[0_10px_28px_-6px_rgba(152,44,220,.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-6px_rgba(152,44,220,.6)]"
                    >
                        {expanded ? "View Less" : "View More"}
                    </button>
                </div>

                {/* Tabs */}
                <div className="mt-8 max-w-full overflow-x-auto sm:mt-10">
                    <div className="inline-flex items-center rounded-full bg-[#ebe6dc] p-[6px]">
                        {TABS.map((name) => {
                            const active = tab === name;
                            return (
                                <button
                                    key={name}
                                    type="button"
                                    onClick={() => selectTab(name)}
                                    aria-pressed={active}
                                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors duration-300 hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#982cdc]/50 sm:px-7 sm:py-3 sm:text-[15px] ${
                                        active
                                            ? "bg-black text-white"
                                            : "bg-transparent text-black"
                                    }`}
                                >
                                    {name}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Grid */}
                <div className="mt-8 grid grid-cols-2 border-l border-t border-black/10 sm:mt-10 sm:grid-cols-3 lg:grid-cols-5">
                    {visible.map((tool) => (
                        <a
                            key={tool.name}
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex min-h-[190px] flex-col items-center border-b border-r border-black/10 px-4 pb-5 pt-6 text-center transition-colors duration-300 hover:bg-white"
                        >
                            <span
                                aria-hidden="true"
                                className="flex h-14 w-14 items-center justify-center    text-2xl sm:h-16 sm:w-16 sm:text-[28px]"
                            >
                                {tool.icon}
                            </span>
                            <h3 className="mt-4 text-[14px] font-bold leading-tight text-black sm:text-[15px]">
                                {tool.name}
                            </h3>
                            <p className="mt-2 text-[11px] leading-[1.5] text-black/65 sm:text-[12px]">
                                {tool.desc}
                            </p>
                        </a>
                    ))}

                    {canExpand && !expanded && (
                        <button
                            type="button"
                            onClick={() => setExpanded(true)}
                            className="flex min-h-[190px] cursor-pointer items-center justify-center border-b border-r border-black/10 text-[14px] font-bold text-[#3a0b47] transition-colors duration-300 hover:bg-white sm:text-[15px]"
                        >
                            View More
                        </button>
                    )}
                </div>
            </div>
        </section>
    );
}
