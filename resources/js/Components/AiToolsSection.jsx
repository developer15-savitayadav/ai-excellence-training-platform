import { useState } from "react";

const TABS = [
    "All",
    "Assistants",
    "Image",
    "Audio & Video",
    "Productivity",
    "Automation",
    "Coding",
    "ML & Dev",
];

const TOOL_LOGOS = {
    // Assistants
    Claude: "/assets/images/AITools/claude.png",
    ChatGPT: "/assets/images/AITools/chatgpt.png",
    Gemini: "/assets/images/AITools/gemini.png",
    Perplexity: "/assets/images/AITools/perplexity.png",
    NotebookLM: "/assets/images/AITools/notebooklm.png",
    // Image
    Midjourney: "/assets/images/AITools/midjourney.png",
    "DALL·E": "/assets/images/AITools/dall-e.png",
    "Adobe Firefly": "/assets/images/AITools/adobe-firefly.png",
    Ideogram: "/assets/images/AITools/ideogram.png",
    // Audio & Video
    ElevenLabs: "/assets/images/AITools/eleven.png",
    Suno: "/assets/images/AITools/suno.png",
    Runway: "/assets/images/AITools/runway.png",
    HeyGen: "/assets/images/AITools/heygen.png",
    Descript: "/assets/images/AITools/descript.png",
    // Productivity
    "Notion AI": "/assets/images/AITools/notion.png",
    Gamma: "/assets/images/AITools/gamma.png",
    "Canva AI": "/assets/images/AITools/canva.png",
    // Automation
    Zapier: "/assets/images/AITools/zapier.png",
    Make: "/assets/images/AITools/make.png",
    n8n: "/assets/images/AITools/n8n-icon.png",
    // Coding
    Cursor: "/assets/images/AITools/Cursor_logo.png",
    "Claude Code": "/assets/images/AITools/claudeCode.png",
    Replit: "/assets/images/AITools/replit.png",
    Lovable: "/assets/images/AITools/lovable.png",
    // Existing
    PyTorch: "/assets/images/tools/pytorch.png",
    "Hugging Face Hub": "/assets/images/tools/huggingface.png",
    LangChain: "/assets/images/tools/langchain.png",
    LlamaIndex: "/assets/images/tools/llamaindex.png",
    "Weights & Biases": "/assets/images/tools/wandb.png",
    Ollama: "/assets/images/tools/ollama.png",
    vLLM: "/assets/images/tools/vllm.png",
    Pinecone: "/assets/images/tools/pinecone.png",
    Weaviate: "/assets/images/tools/weaviate.png",
    Modal: "/assets/images/tools/modal.png",
    Replicate: "/assets/images/tools/replicate.png",
    Unsloth: "/assets/images/tools/unsloth.png",
    axolotl: "/assets/images/tools/axolotl.png",
    "Label Studio": "/assets/images/tools/labelstudio.png",
    DVC: "/assets/images/tools/dvc.png",
    BentoML: "/assets/images/tools/bentoml.png",
    LiteLLM: "/assets/images/tools/litellm.png",
    FAISS: "/assets/images/tools/faiss.png",
    OpenCV: "/assets/images/tools/opencv.png",
    Gradio: "/assets/images/tools/gradio.png",
};
const COLLAPSED_COUNT = 9;

const TOOLS = [
    // ── Assistants ──
    {
        icon: "✳️",
        name: "Claude",
        url: "https://claude.ai/",
        desc: "Anthropic · AI assistant · Writing, analysis, coding",
        tags: ["Assistants"],
    },
    {
        icon: "💬",
        name: "ChatGPT",
        url: "https://chatgpt.com/",
        desc: "OpenAI · General-purpose AI assistant · Chat, voice, images",
        tags: ["Assistants"],
    },
    {
        icon: "✨",
        name: "Gemini",
        url: "https://gemini.google.com/",
        desc: "Google · Multimodal AI assistant · Works with Google apps",
        tags: ["Assistants"],
    },
    {
        icon: "🧭",
        name: "Perplexity",
        url: "https://www.perplexity.ai/",
        desc: "AI answer engine · Web search with cited sources",
        tags: ["Assistants"],
    },
    {
        icon: "📓",
        name: "NotebookLM",
        url: "https://notebooklm.google/",
        desc: "Google · Chat with your documents · Audio overviews",
        tags: ["Assistants", "Productivity"],
    },

    // ── Image ──
    {
        icon: "🎨",
        name: "Midjourney",
        url: "https://www.midjourney.com/",
        desc: "Text-to-image generation · Artistic, high-detail visuals",
        tags: ["Image"],
    },
    {
        icon: "🖼️",
        name: "DALL·E",
        url: "https://openai.com/index/dall-e-3/",
        desc: "OpenAI · Image generation from text prompts",
        tags: ["Image"],
    },
    {
        icon: "🔥",
        name: "Adobe Firefly",
        url: "https://firefly.adobe.com/",
        desc: "Adobe · Generative image & effects · Commercially safe",
        tags: ["Image"],
    },
    {
        icon: "🔤",
        name: "Ideogram",
        url: "https://ideogram.ai/",
        desc: "Text-to-image · Strong at readable text in images",
        tags: ["Image"],
    },

    // ── Audio & Video ──
    {
        icon: "🎙️",
        name: "ElevenLabs",
        url: "https://elevenlabs.io/",
        desc: "Realistic AI voices · Text-to-speech, dubbing, cloning",
        tags: ["Audio & Video"],
    },
    {
        icon: "🎵",
        name: "Suno",
        url: "https://suno.com/",
        desc: "AI music generation · Full songs from a text prompt",
        tags: ["Audio & Video"],
    },
    {
        icon: "🎬",
        name: "Runway",
        url: "https://runwayml.com/",
        desc: "AI video generation & editing · Text and image to video",
        tags: ["Audio & Video"],
    },
    {
        icon: "🧑‍💼",
        name: "HeyGen",
        url: "https://www.heygen.com/",
        desc: "AI avatar videos · Translation & lip-sync",
        tags: ["Audio & Video"],
    },
    {
        icon: "✂️",
        name: "Descript",
        url: "https://www.descript.com/",
        desc: "Edit video & podcasts by editing text · Transcripts",
        tags: ["Audio & Video", "Productivity"],
    },

    // ── Productivity ──
    {
        icon: "📝",
        name: "Notion AI",
        url: "https://www.notion.com/product/ai",
        desc: "AI inside your workspace · Notes, docs, search",
        tags: ["Productivity"],
    },
    {
        icon: "📊",
        name: "Gamma",
        url: "https://gamma.app/",
        desc: "AI presentations, docs & sites · From a single prompt",
        tags: ["Productivity"],
    },
    {
        icon: "🖌️",
        name: "Canva AI",
        url: "https://www.canva.com/",
        desc: "Design with AI · Images, copy, presentations",
        tags: ["Productivity", "Image"],
    },

    // ── Automation ──
    {
        icon: "⚙️",
        name: "Zapier",
        url: "https://zapier.com/",
        desc: "No-code automation · Connect 7,000+ apps",
        tags: ["Automation"],
    },
    {
        icon: "🔀",
        name: "Make",
        url: "https://www.make.com/",
        desc: "Visual workflow builder · Automate across apps",
        tags: ["Automation"],
    },
    {
        icon: "🕸️",
        name: "n8n",
        url: "https://n8n.io/",
        desc: "Open source workflow automation · Self-host or cloud",
        tags: ["Automation"],
    },

    // ── Coding ──
    {
        icon: "🖱️",
        name: "Cursor",
        url: "https://cursor.com/",
        desc: "AI-first code editor · Chat, edit & agent modes",
        tags: ["Coding"],
    },
    {
        icon: "⌨️",
        name: "Claude Code",
        url: "https://www.claude.com/product/claude-code",
        desc: "Anthropic · Agentic coding in your terminal & IDE",
        tags: ["Coding"],
    },
    {
        icon: "🌀",
        name: "Replit",
        url: "https://replit.com/",
        desc: "Build & deploy apps in the browser · AI agent included",
        tags: ["Coding"],
    },
    {
        icon: "💜",
        name: "Lovable",
        url: "https://lovable.dev/",
        desc: "Describe an app, get a working full-stack product",
        tags: ["Coding"],
    },

    // ── Existing tools ──
    {
        icon: "🔥",
        name: "PyTorch",
        url: "https://pytorch.org/",
        desc: "Meta · Deep learning framework · Industry standard",
        tags: ["ML & Dev"],
    },
    {
        icon: "🤗",
        name: "Hugging Face Hub",
        url: "https://huggingface.co/",
        desc: "Models, datasets, spaces · The GitHub of AI",
        tags: ["ML & Dev"],
    },
    {
        icon: "🔗",
        name: "LangChain",
        url: "https://www.langchain.com/",
        desc: "LLM application framework · RAG, agents, chains",
        tags: ["Automation", "ML & Dev"],
    },
    {
        icon: "🦙",
        name: "LlamaIndex",
        url: "https://www.llamaindex.ai/",
        desc: "Data framework for LLM apps · RAG & agents",
        tags: ["Automation", "ML & Dev"],
    },
    {
        icon: "📉",
        name: "Weights & Biases",
        url: "https://wandb.ai/",
        desc: "Experiment tracking, model registry, evaluation",
        tags: ["ML & Dev"],
    },
    {
        icon: "🖥️",
        name: "Ollama",
        url: "https://ollama.ai/",
        desc: "Run LLMs locally · Llama, Mistral, Gemma",
        tags: ["ML & Dev"],
    },
    {
        icon: "⚡",
        name: "vLLM",
        url: "https://docs.vllm.ai/",
        desc: "Fast LLM inference · OpenAI-compatible API server",
        tags: ["ML & Dev"],
    },
    {
        icon: "🌲",
        name: "Pinecone",
        url: "https://www.pinecone.io/",
        desc: "Vector database · Semantic search, RAG",
        tags: ["ML & Dev"],
    },
    {
        icon: "🔮",
        name: "Weaviate",
        url: "https://weaviate.io/",
        desc: "Open source vector DB · Cloud or self-hosted",
        tags: ["ML & Dev"],
    },
    {
        icon: "☁️",
        name: "Modal",
        url: "https://modal.com/",
        desc: "Serverless GPU compute · Deploy ML in minutes",
        tags: ["ML & Dev"],
    },
    {
        icon: "🔄",
        name: "Replicate",
        url: "https://replicate.com/",
        desc: "Run ML models via API · No infra needed",
        tags: ["ML & Dev"],
    },
    {
        icon: "🦥",
        name: "Unsloth",
        url: "https://unsloth.ai/",
        desc: "2x faster LLM fine-tuning · 60% less VRAM",
        tags: ["ML & Dev"],
    },
    {
        icon: "🦎",
        name: "axolotl",
        url: "https://github.com/axolotl-ai-cloud/axolotl",
        desc: "Fine-tuning framework · LoRA, QLoRA, full fine-tune",
        tags: ["ML & Dev"],
    },
    {
        icon: "🏷️",
        name: "Label Studio",
        url: "https://labelstud.io/",
        desc: "Open source data labeling · All data types",
        tags: ["ML & Dev"],
    },
    {
        icon: "📦",
        name: "DVC",
        url: "https://dvc.org/",
        desc: "Data version control · ML pipelines & experiments",
        tags: ["ML & Dev"],
    },
    {
        icon: "🍱",
        name: "BentoML",
        url: "https://www.bentoml.com/",
        desc: "Build and deploy ML services · Production-ready",
        tags: ["ML & Dev"],
    },
    {
        icon: "🔌",
        name: "LiteLLM",
        url: "https://litellm.ai/",
        desc: "Unified LLM API · 100+ providers, one interface",
        tags: ["Automation", "ML & Dev"],
    },
    {
        icon: "🔍",
        name: "FAISS",
        url: "https://faiss.ai/",
        desc: "Facebook AI Similarity Search · Vector search at scale",
        tags: ["ML & Dev"],
    },
    {
        icon: "👁️",
        name: "OpenCV",
        url: "https://opencv.org/",
        desc: "Computer vision library · 25+ years, industry standard",
        tags: ["ML & Dev"],
    },
    {
        icon: "🎛️",
        name: "Gradio",
        url: "https://www.gradio.app/",
        desc: "Build ML demos in minutes · Share anywhere",
        tags: ["ML & Dev"],
    },
];

// Shows the logo image; falls back to the emoji icon if the image is missing.
function ToolLogo({ tool }) {
    const [failed, setFailed] = useState(false);
    const src = TOOL_LOGOS[tool.name];

    if (!src || failed) {
        return (
            <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center text-[34px] leading-none sm:h-14 sm:w-14 sm:text-[40px]"
            >
                {tool.icon}
            </span>
        );
    }

    return (
        <img
            src={src}
            alt={tool.name}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
        />
    );
}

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
                        <h2 className="text-[clamp(28px,4vw,42px)] font-semibold leading-[1.15] tracking-[-0.03em] ">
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
                        className="btn-main"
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
                            <ToolLogo tool={tool} />
                            <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.02em] transition-colors duration-1000 ease-in-out group-hover:text-black">
                                {tool.name}
                            </h3>
                            <p className=" text-[14px]  text-black/80  ">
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
