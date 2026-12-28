// Paths are relative to assets/certificates or assets/icons.
const academy = 'https://oaiacademy.credential.net/';
const huggingFace = { issuer: 'Hugging Face', logo: 'hf.svg', color: '#ffca62' };

export const courses = [
  {
    issuer: 'OpenAI Academy',
    logo: 'openai.svg',
    color: '#69e3bf',
    title: 'Build With AI – OpenAI API',
    topics: ['Generative AI', 'AI agents'],
    description:
      'The course covers building AI agents, retrieving information from documents and evaluating response quality, latency and cost.',
    tools: 'OpenAI API · Promptfoo · RAG',
    paper: 'api.jpg',
    verify: academy + '056cbba5-24aa-4110-bb88-40b010ab6599',
    badges: [
      ['Evaluate AI Applications', academy + 'fc93aeb5-1f9d-4e54-8c99-37baee7437d4'],
      ['Optimize AI Application Performance', academy + 'a65ceddd-cdeb-4e8e-a192-d0224792576e'],
      ['Design and Build Agentic Systems', academy + '266f098b-2538-49d3-8764-e8aaa4ee3dc9'],
      ['Build with Retrieval-Augmented Generation', academy + 'd88d8bbe-4487-4bf8-914d-1ebbba275a72'],
      ['Scope AI Solutions', academy + '19de6396-2619-4163-8c60-e64f16e1983c'],
    ],
  },
  {
    issuer: 'AMD',
    logo: 'amd.svg',
    color: '#ff827c',
    title: 'ROCm Certified Associate',
    topics: ['GPU computing', 'Model optimization'],
    description:
      'Hands-on labs cover porting CUDA code to HIP and comparing GPU kernels for correctness and performance.',
    tools: 'ROCm · HIP · PyTorch',
    paper: 'AMD-ROCm-Daniele-De-Blasio.jpg',
    pdf: 'AMD-ROCm-Daniele-De-Blasio.pdf',
    extra: ['Digital badge issued by AMD via Credly', 'AMD-ROCm-Certified-Associate.png'],
  },
  {
    issuer: 'DVC School',
    logo: 'dvc.svg',
    color: '#78baff',
    title: 'Reproducible Machine Learning with DVC',
    topics: ['Experiment tracking', 'Data versioning'],
    description:
      'The course covers versioning data and models, tracking experiments and reproducing machine learning pipelines with DVC.',
    tools: 'DVC · MLflow · lakeFS',
    paper: 'ml.jpg',
    verify: 'https://mycourse.app/qjpuLyHHAae9YMrJI',
  },
  {
    ...huggingFace,
    title: 'Agents Course',
    topics: ['AI agents', 'Retrieval'],
    description:
      'The course covers building agents that use tools, retrieve information and answer questions using documents and other sources.',
    tools: 'Python · LangGraph · Retrieval',
    paper: 'agents.jpg',
    extra: ['Fundamentals of Agents', 'intro.png'],
  },
  {
    ...huggingFace,
    title: 'Deep Reinforcement Learning Course',
    topics: ['Reinforcement learning', 'Policy optimization'],
    description:
      'The course covers training and evaluating agents in simulated environments with value-based and policy gradient methods.',
    tools: 'PyTorch · PPO · DQN · REINFORCE',
    paper: 'deep-rl.jpg',
    pdf: 'Deep-RL-Daniele-De-Blasio.pdf',
  },
];

export const stack = {
  'Machine learning': [
    ['PyTorch', 'pytorch.webp'],
    ['Hugging Face Transformers', 'huggingface.svg'],
    ['Unsloth', 'unsloth.png'],
  ],
  'Programming languages': [
    ['Python', 'python.svg'],
    ['C', 'c-original.svg'],
    ['C++', 'cplusplus.png'],
    ['Java', 'java.svg'],
    ['TypeScript', 'typescript.svg'],
  ],
  'Web development': [
    ['HTML', 'html.svg'],
    ['CSS', 'css.svg'],
    ['JavaScript', 'javascript.svg'],
    ['React', 'react.svg'],
    ['Spring Boot', 'spring-boot.svg'],
  ],
  'Cloud & systems': [
    ['Azure', 'azure.svg'],
    ['Linux', 'linux.png'],
  ],
};
