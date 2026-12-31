// All the content that changes over time lives in this file.
// Edit it, commit and push, and every visitor sees the update.
//
// Items appear in the order written here, so put the newest first.
// "links" and "date" are optional. Leave them out if there is nothing to show.

const CONTENT = {
    // The paper shown first, with its results table.
    featuredPaper: {
        title: "Pixels or Positions? Benchmarking Modalities in Group Activity Recognition",
        authors: "Drishya Karki, Merey Ramazanova, Anthony Cioppa, Silvio Giancola, Bernard Ghanem",
        venue: "CVPR 2026 proceedings",
        description: "To recognise what a football team is doing, is it better to watch the video or to follow where the players are? We built SoccerNet-GAR, which pairs broadcast video with player tracking for 87,939 group activities from the 64 matches of the 2022 World Cup. A small graph network on player positions beat the best video model.",
        results: {
            columns: ["Player positions", "Broadcast video"],
            rows: [
                { label: "Balanced accuracy", values: ["77.8%", "60.9%"] },
                { label: "Model parameters", values: ["180K", "86.3M"] },
                { label: "Training time", values: ["4 GPU hours", "28 GPU hours"] }
            ]
        },
        links: [
            { label: "Paper", url: "https://arxiv.org/abs/2511.12606" },
            { label: "Code", url: "https://github.com/drishyakarki/pixels_vs_positions" },
            { label: "Dataset", url: "https://huggingface.co/datasets/OpenSportsLab/SoccerNet-GAR" }
        ],
        bibtex: `@article{karki2025pixels,
  title   = {Pixels or Positions? Benchmarking Modalities in Group Activity Recognition},
  author  = {Karki, Drishya and Ramazanova, Merey and Cioppa, Anthony and Giancola, Silvio and Ghanem, Bernard},
  journal = {arXiv preprint arXiv:2511.12606},
  year    = {2025}
}`
    },

    papers: [
        {
            title: "EasyMath: A 0-shot Math Benchmark for SLMs",
            authors: "Drishya Karki, Michiel Kamphuis, Angelecia Frey",
            venue: "arXiv preprint, 2025",
            description: "A compact test of practical maths for small language models. It covers 13 categories, from basic arithmetic to word problems and algebra, and compares 23 models between 14M and 4B parameters.",
            links: [{ label: "Paper", url: "https://arxiv.org/abs/2505.14852" }],
            bibtex: `@article{karki2025easymath,
  title   = {EasyMath: A 0-shot Math Benchmark for SLMs},
  author  = {Karki, Drishya and Kamphuis, Michiel and Frey, Angelecia},
  journal = {arXiv preprint arXiv:2505.14852},
  year    = {2025}
}`
        }
    ],

    projects: [
        {
            title: "OpenSportsLib",
            description: "An open-source Python library for training and running sports video models. I contribute tracking-based models, action spotting and dataset tools.",
            tags: ["Python", "PyTorch", "Sports video"],
            links: [
                { label: "Code", url: "https://github.com/OpenSportsLab/opensportslib" },
                { label: "Docs", url: "https://opensportslab.github.io/opensportslib/" }
            ]
        },
        {
            title: "7amba",
            description: "A chat assistant fine-tuned from the Mamba language model and hosted on Hugging Face. It was my final-year project.",
            tags: ["NLP", "Mamba", "Hugging Face"],
            links: [{ label: "Code", url: "https://github.com/drishyakarki/7amba" }]
        },
        {
            title: "GreenScan",
            description: "Detects plant diseases from leaf photos with a ResNet-18 model, a Flask API and a React frontend.",
            tags: ["Computer vision", "Flask", "React"],
            links: [{ label: "Code", url: "https://github.com/drishyakarki/greenScan-PlantDiseaseDetector" }]
        },
        {
            title: "TongueTechies",
            description: "The team behind IndigeTranslate, a translation app that helps bridge language gaps for indigenous communities.",
            tags: ["Python", "Dart", "Translation"],
            links: [{ label: "Code", url: "https://github.com/TongueTechies/" }]
        },
        {
            title: "football_tools",
            description: "The scripts I keep reaching for when I analyse and visualise football data.",
            tags: ["Python", "Football analytics"],
            links: [{ label: "Code", url: "https://github.com/drishyakarki/football_tools" }]
        }
    ],

    experience: [
        {
            title: "Research Engineer",
            place: "King Abdullah University of Science and Technology (KAUST)",
            description: "Action recognition and representation learning from video."
        },
        {
            title: "Bachelor in Computer Engineering",
            place: "Pokhara University",
            description: "Final-year project on fine-tuning Mamba language models for chat."
        }
    ],

    updates: [
        {
            title: "Pixels or Positions? is in the CVPR 2026 proceedings",
            date: "2026",
            url: "https://scholar.google.com/citations?user=kEiZrhYAAAAJ&hl=en"
        },
        {
            title: "Pixels or Positions? released on arXiv",
            date: "Nov 2025",
            url: "https://arxiv.org/abs/2511.12606"
        },
        {
            title: "EasyMath released on arXiv",
            date: "May 2025",
            url: "https://arxiv.org/abs/2505.14852"
        }
    ],

    skills: [
        {
            category: "Deep learning and AI",
            items: ["PyTorch", "scikit-learn", "Hugging Face", "OpenCV", "NumPy", "Pandas", "SciPy", "Matplotlib", "Computer vision", "NLP"]
        },
        {
            category: "Programming",
            items: ["Python", "C++", "JavaScript", "TypeScript", "Dart"]
        },
        {
            category: "Frameworks and tools",
            items: ["Flask", "FastAPI", "React", "Flutter", "Docker", "Git", "Linux"]
        }
    ]
};
