// Community projects curated for Seeed Jetson — modeled after jetson-ai-lab.com/projects
const REAL_PROJECTS = [
  {
    "title": "Learning Physical AI: A Sim-to-Real VLA Pipeline",
    "source": "Course",
    "author": "Seeed Studio and NVIDIA",
    "date": "Sep 2, 2026",
    "desc": "A free, hands-on curriculum using the Seeed reBot Arm, NVIDIA Isaac, GR00T, LeRobot, Cosmos Transfer, and Jetson for an end-to-end sim-to-real workflow.",
    "tags": ["Education", "Physical AI", "VLA"],
    "device": ["Jetson AGX Orin"],
    "img": "/img/ext/a7ca0704c8e6fb9d.webp",
    "url": "https://www.seeedstudio.com/sim-to-real-with-seeed-rebot-and-nvidia-isaac"
  },
  {
    "title": "Isaac-ROS NVBlox with Orbbec RGB-D Camera on AGX Orin",
    "source": "Wiki",
    "author": "Seeed Studio",
    "date": "Aug 15, 2024",
    "desc": "Deploy Isaac-ROS NVBlox for 3D reconstruction and obstacle mapping using an Orbbec RGB-D camera on Jetson AGX Orin with a mobile chassis for autonomous navigation.",
    "tags": ["Robotics", "Isaac ROS", "ROS2"],
    "device": ["Jetson AGX Orin"],
    "img": "/img/ext/660cf713b7f80779.webp",
    "url": "https://wiki.seeedstudio.com/deploy_nvblox_jetson_agx_orin/"
  },
  {
    "title": "Local Voice Chatbot with Riva and LLaMA-2",
    "source": "Wiki",
    "author": "Seeed Studio",
    "date": "Feb 7, 2024",
    "desc": "An NVIDIA Riva and LLaMa-2-based LLM chatbot with voice recognition capabilities running entirely locally on NVIDIA Jetson devices.",
    "tags": ["LLM", "Speech", "IoT"],
    "device": ["Jetson AGX Orin", "Jetson Orin Nano / NX"],
    "img": "/img/ext/0c9559cd2ddc2b43.webp",
    "url": "https://wiki.seeedstudio.com/Local_Voice_Chatbot/"
  },
  {
    "title": "MicroDuck Simulation on Jetson",
    "source": "GitHub",
    "author": "Ori Nachum",
    "date": "Sep 7, 2026",
    "desc": "Stand up, control, and train Pollen Robotics' MicroDuck in MuJoCo with microduck-cli, an agent-first CLI validated on Jetson AGX Thor, Jetson AGX Orin, and DGX Spark.",
    "tags": ["Physical AI", "Robotics", "Simulation"],
    "device": ["Jetson Thor", "Jetson AGX Orin"],
    "img": "/img/ext/b3fdd095a8d75db5.webp",
    "url": "https://github.com/agentculture/microduck-cli"
  },
  {
    "title": "Cosmos3-Edge SO-101 on Jetson Thor",
    "source": "GitHub",
    "author": "Kabilan KB",
    "date": "Sep 19, 2026",
    "desc": "A hardware-in-the-loop robotics setup that serves a Cosmos3-Edge SO-101 action policy on Jetson AGX Thor and closes the loop with an Isaac Lab digital twin.",
    "tags": ["Physical AI", "Robotics", "VLA"],
    "device": ["Jetson Thor"],
    "img": "/img/ext/ad355a0e93ff5091.webp",
    "url": "https://github.com/kabilankb/so101-cosmos-nano-policy/tree/cosmos-edge/edge/thor-hil"
  },
  {
    "title": "SidewalkPilot",
    "source": "GitHub",
    "author": "RamCodesBetter",
    "date": "May 11, 2026",
    "desc": "An autonomous RC car that uses Jetson Orin Nano for camera-based steering inference, with GPS route planning and LiDAR safety overrides for supervised sidewalk driving.",
    "tags": ["Robotics", "Autonomous Driving", "Computer Vision"],
    "device": ["Jetson Orin Nano / NX"],
    "img": "/img/ext/8b7c676a15093e46.webp",
    "url": "https://github.com/RamCodesBetter/SidewalkPilot"
  },
  {
    "title": "Tau: The Autonomous, Understanding Robot",
    "source": "GitHub",
    "author": "Ori Nachum",
    "date": "Apr 8, 2026",
    "desc": "An agentic AI system combining continuous communication, long-term memory, vision, speech interaction, and autonomous awareness on NVIDIA Jetson.",
    "tags": ["Agentic AI", "LLM", "Vision AI"],
    "device": ["Jetson AGX Orin"],
    "img": "/img/ext/5e0422627f6612a9.webp",
    "url": "https://github.com/OriNachum/autonomous-intelligence"
  },
  {
    "title": "JetBot Voice-Activated Copilot with ROS2",
    "source": "GitHub",
    "author": "Jen Hung Ho",
    "date": "Sep 21, 2024",
    "desc": "ROS2 nodes for ASR/TTS and LLM/VLM on Jetson for controlling JetBot with customizable voice commands and advanced actions.",
    "tags": ["LLM", "Robotics", "Speech"],
    "device": ["Jetson Orin Nano / NX"],
    "img": "/img/ext/a6587b43b16f8a08.webp",
    "url": "https://github.com/Jen-Hung-Ho/ros2_jetbot_tools"
  },
  {
    "title": "Build Local AI RAG Agent with n8n on Jetson AGX Orin",
    "source": "Hackster",
    "author": "Nurgaliyev Shakhizat",
    "date": "Aug 12, 2024",
    "desc": "A fully local Retrieval-Augmented Generation (RAG) AI agent running on Jetson AGX Orin using n8n workflow automation, Qwen3-4B LLM, and Telegram integration.",
    "tags": ["LLM", "RAG", "Agentic AI"],
    "device": ["Jetson AGX Orin"],
    "img": "/img/ext/a711b0dbdcbdc299.webp",
    "url": "https://www.hackster.io/shahizat/build-local-ai-rag-agent-with-n8n-on-nvidia-jetson-agx-orin-665914"
  },
  {
    "title": "GPT-OSS-20B Interactive Storyteller",
    "source": "Hackster",
    "author": "Timothy Lovett",
    "date": "Sep 23, 2025",
    "desc": "An interactive storytelling system for children using Jetson AGX Orin with LLM, image generation, TTS, and voice control for creating dynamic stories with visuals and sound.",
    "tags": ["LLM", "Image Generation", "Speech"],
    "device": ["Jetson AGX Orin"],
    "img": "/img/ext/292bfc03887e9e13.webp",
    "url": "https://www.hackster.io/timo614/gpt-oss-20b-storyteller-c91042"
  },
  {
    "title": "The Curious Frame: An Offline AI Tutor for Kids",
    "source": "Hackster",
    "author": "Frederic Collonval",
    "date": "Aug 19, 2025",
    "desc": "A screen-free educational device using Jetson Orin Nano with VLM and LLM to identify objects and explain them to kids in their language through voice.",
    "tags": ["VLM", "LLM", "Speech"],
    "device": ["Jetson Orin Nano / NX"],
    "img": "/img/ext/43ad5ad83c69c0ad.webp",
    "url": "https://www.hackster.io/frederic-collonval/the-curious-frame-an-offline-ai-tutor-for-kids-686677"
  },
  {
    "title": "GPS-Denied Drone with NVIDIA Jetson Orin Nano",
    "source": "Hackster",
    "author": "Andrew Bernas",
    "date": "Jun 22, 2025",
    "desc": "Autonomous drone using real-time VSLAM on Jetson Orin Nano with Isaac ROS to navigate GPS-denied environments via visual-inertial odometry and onboard mapping.",
    "tags": ["Robotics", "Isaac ROS", "ROS2"],
    "device": ["Jetson Orin Nano / NX"],
    "img": "/img/ext/3d56146bddef67cf.webp",
    "url": "https://www.hackster.io/bandofpv/gps-denied-drone-with-nvidia-jetson-orin-nano-9f3417"
  },
  {
    "title": "AI-Powered Photorealistic Talking Avatar",
    "source": "Hackster",
    "author": "Nurgaliyev Shakhizat",
    "date": "Apr 26, 2024",
    "desc": "An interactive talking avatar using ASR, TTS, LLM, and Audio2Face with NVIDIA Omniverse and Unreal Engine.",
    "tags": ["LLM", "Speech", "Image Generation"],
    "device": ["Jetson AGX Orin"],
    "img": "/img/ext/f51562cf0f2f77b0.webp",
    "url": "https://www.hackster.io/shahizat/ai-powered-photorealistic-talking-avatar-abac41"
  },
  {
    "title": "Cooking Meals with a Local AI Assistant",
    "source": "Hackster",
    "author": "Dimiter Kendri",
    "date": "Apr 1, 2024",
    "desc": "A multimodal, multi AI agent, fully local conversational chatbot with research capabilities via speech queries on Jetson AGX Orin.",
    "tags": ["VLM", "Speech", "Agentic AI"],
    "device": ["Jetson AGX Orin"],
    "img": "/img/ext/140e63f631330a27.webp",
    "url": "https://www.hackster.io/dhq/cooking-meals-with-a-local-ai-assistant-on-jetson-axg-orin-2fcb98"
  },
  {
    "title": "Bringing GLaDOS to life with Robotics and AI",
    "source": "YouTube",
    "author": "Dave Niewinski",
    "date": "Feb 8, 2024",
    "desc": "DIY robotics legend Dave Niewinski brings GLaDOS to life using Jetson AGX Orin, running LLMs onboard alongside object + depth tracking, and RIVA ASR/TTS with a custom-trained voice model.",
    "tags": ["LLM", "Robotics", "Speech"],
    "device": ["Jetson AGX Orin"],
    "img": "/img/ext/ee40b02948b727a1.webp",
    "url": "https://www.youtube.com/watch?v=yNcKTZsHyfA"
  },
  {
    "title": "Jetson Docker Containers Tutorial",
    "source": "Blog",
    "author": "JetsonHacks",
    "date": "Sep 4, 2023",
    "desc": "In-depth tutorial on how to use jetson-containers with text-generation-webui and stable-diffusion-webui containers in action.",
    "tags": ["LLM", "Docker", "Image Generation"],
    "device": ["Jetson AGX Orin", "Jetson Orin Nano / NX"],
    "img": "/img/ext/a9b055266df7cfd6.webp",
    "url": "https://jetsonhacks.com/2023/09/04/use-these-jetson-docker-containers-tutorial/"
  }
];