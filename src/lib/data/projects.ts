import type { Project } from '$lib/types';

// To add a project: append an entry below and drop its screenshot into
// /static/projects (a .webp about 1400px wide is plenty). `poster: 1…6` puts it
// on the home page in that order. Every project shows on /projects, newest
// first by `year`.
export const projects: Project[] = [
  {
    slug: 'human-activity',
    title: 'Teaching models to understand human activity',
    shortTitle: 'Human activity models',
    tagline: 'Human activity from biosignals',
    type: 'M.S. Thesis',
    date: 'Now',
    year: 2026,
    summary:
      'My M.S. thesis: models that understand everyday human activity from multimodal biosignals. Still training, details soon.',
    description:
      'The thesis teaches models to understand everyday human activity from multimodal biosignals: many sensors recording the same moment.',
    metrics: [
      { value: '78', label: 'recorded sessions' },
      { value: '8', label: 'synchronized streams' },
    ],
    sections: [
      {
        title: 'Dataset',
        body: 'The work uses the EASE Table Setting Dataset (Meier et al., Scientific Data, 2026): 78 sessions of people setting a table, each recorded with eight synchronized streams, including motion capture, first-person and room video, eye tracking, EMG, EDA, acceleration, audio, and EEG. It is annotated by phase, activity, motion, and the objects people interact with.',
      },
    ],
    stack: ['Python', 'Multimodal biosignals', 'Representation learning'],
    dataset: 'https://www.nature.com/articles/s41597-026-07077-7',
    status: 'wip',
  },
  {
    slug: 'characoach',
    title: 'CharaCoach',
    tagline: 'Typing trainer',
    type: 'Product',
    date: 'Dec. 2026',
    year: 2026,
    summary:
      'A typing trainer for the CharaChorder, a keyboard made of small sticks. 3D hands show which finger moves, which way, and how fast.',
    description:
      'An unofficial typing trainer for the CharaChorder 1 and 2, keyboards you type on by pushing small sticks, several at once for a whole word. I got one and found it hard to learn, so I built the trainer I wanted: the keyboard on screen, hands resting on it, and an arrow for every push.',
    sections: [
      {
        title: 'The problem',
        body: 'Nothing on a CharaChorder is where a normal keyboard has it, and each stick types a different letter in each direction. Looking down to check breaks the flow, and a printed layout doesn’t show which finger to move or how quickly.',
      },
      {
        title: 'The solution',
        body: 'The next push lights up on a 2D or 3D model of the keyboard, with an arrow and the finger that does it, at a speed you choose. It starts with a few letters and builds up to words, chords, sentences and code, and every word waits until it’s typed right.',
      },
      {
        title: 'Details',
        body: 'Practice covers 10 languages and 17 programming languages, or your own text and files. Speed tests feed a stats page with a skill hexagon, a heatmap of the sticks, and the keys, pairs and chords that slow you down. No account: progress stays in the browser.',
      },
    ],
    metrics: [
      { value: '2D + 3D', label: 'keyboard and hands' },
      { value: '10', label: 'languages' },
      { value: '17', label: 'programming languages' },
      { value: '0', label: 'accounts needed' },
    ],
    stack: ['TypeScript', 'SvelteKit', 'three.js', 'Tailwind', 'Vercel'],
    img: 'characoach.webp',
    poster: 1,
    live: 'https://characoach.com',
  },
  {
    slug: 'northern-lights',
    title: 'Northern Lights',
    tagline: 'Aurora forecast',
    type: 'Machine Learning',
    date: 'Dec. 2026',
    year: 2026,
    summary:
      'The chance of seeing the aurora over Alaska and Canada in the next few hours, from a neural network trained on 15 years of all-sky camera images and the live solar wind.',
    description:
      'A website that estimates the chance of seeing the northern lights over Alaska and Canada for this hour and the next two. Pick a place, and a neural network trained on 15 years of all-sky camera images reads the live solar wind and Kp, then the forecast is lowered for daylight and clouds. My final project for ES A603, Fundamentals of Data Science and Engineering, at UAA.',
    sections: [
      {
        title: 'The question',
        body: 'Most aurora forecasts give one number for the whole planet, the Kp index. What people in Alaska actually want to know is simpler: will there be aurora over me tonight? Fifteen years of all-sky camera pictures from Alaska and Canada, matched with the solar wind for every hour, make that question answerable.',
      },
      {
        title: 'The model',
        body: 'A published classifier (Johnson et al., 2024) labeled 612,802 camera-hours of THEMIS all-sky images from 2008 to 2022, which I joined with NASA’s hourly solar wind. A feed-forward Keras network learns from the 15 cameras in Alaska and Canada, with 19 inputs: solar wind, Kp, magnetic latitude, time of night and season. On 2019–2022, years it never saw, it scores a ROC-AUC of 0.929, against 0.680 for Kp alone, the number most aurora apps use.',
      },
      {
        title: 'The website',
        body: 'A SvelteKit site with a globe that shows real day and night, the area the model covers, and the cameras it learned from. The model runs as a Flask API on Vercel, in plain NumPy without TensorFlow. Each forecast hour says whether daylight, twilight or clouds are in the way, and a history view replays the camera record hour by hour, with the cameras’ own pictures.',
      },
    ],
    metrics: [
      { value: '0.929', label: 'ROC-AUC on unseen years' },
      { value: '612,802', label: 'camera-hours of sky' },
      { value: '15', label: 'all-sky cameras' },
      { value: '1–3 h', label: 'forecast window' },
    ],
    stack: [
      'Python',
      'TensorFlow/Keras',
      'scikit-learn',
      'pandas',
      'Flask',
      'SvelteKit',
      'TypeScript',
      'Vercel',
    ],
    img: 'northern-lights.webp',
    poster: 2,
    live: 'https://northernlights.vadegor.com',
    github: [
      {
        name: 'web',
        href: 'https://github.com/vadimegorov13/northernlights-web',
      },
      {
        name: 'model',
        href: 'https://github.com/vadimegorov13/northernlights-model',
      },
    ],
  },
  {
    slug: 'ar-sandbox-kit',
    title: 'AR Sandbox Kit',
    tagline: 'Easy setup for an augmented reality sandbox',
    type: 'Tooling',
    date: 'Nov. 2026',
    year: 2026,
    summary:
      'Install, calibrate and run an Augmented Reality Sandbox on Linux with a few commands and a point-and-click Control Center.',
    description:
      'An AR Sandbox is a box of sand with a depth camera and a projector above it: shape the sand and a live topographic map, with contour lines and flowing water, is projected back onto it. I built this kit at the University of Alaska Anchorage College of Engineering to make the open-source SARndbox software easy to install and calibrate.',
    sections: [
      {
        title: 'The problem',
        body: 'SARndbox by Oliver Kreylos (UC Davis) is powerful but command-line only, it is hard to build on a current Ubuntu, and its projector calibration is easy to get wrong. After several failed calibrations it was clear what a beginner needs to see while calibrating.',
      },
      {
        title: 'The solution',
        body: 'A one-step installer downloads, verifies, patches and builds Vrui, the Kinect package and SARndbox. A Control Center shows the live status of the camera, graphics driver, displays and calibration, with every tool behind one button. Guided calibration shows the height of every captured point and rejects bad results with a plain explanation instead of installing them.',
      },
      {
        title: 'Details',
        body: 'Includes desktop launchers, a leveling grid, a geometry wizard, calibration profiles, a one-click NVIDIA driver repair, a full user guide with troubleshooting, and a printable calibration target. Runs on Ubuntu 24.04 with a Kinect v1 and a short-throw projector.',
      },
    ],
    stack: ['Python', 'Shell', 'Linux', 'Kinect', 'SARndbox', 'Claude Code'],
    img: 'ar-sandbox.webp',
    poster: 4,
    github: 'https://github.com/vadimegorov13/ar-sandbox-kit',
  },
  {
    slug: 'degree-flowchart-planner',
    title: 'Degree Flowchart Planner',
    shortTitle: 'Degree Planner',
    tagline: 'Plan courses semester by semester',
    type: 'Tool',
    date: 'Nov. 2026',
    year: 2026,
    summary:
      'An offline degree planner built on the program’s own flow chart: students type in their courses by semester and the matching boxes color in.',
    description:
      'A stand-alone degree planner for the Bachelor of Science in Civil Engineering at the University of Alaska Anchorage. Students fill in a semester grid and the program’s real flow chart colors in: green for completed, yellow for in progress, red for planned, and black for a course placed in a semester it isn’t offered.',
    sections: [
      {
        title: 'Background',
        body: 'The Department of Civil Engineering used an Excel “live flow chart” for advising and the Intro to Civil Engineering class. This tool takes that idea and turns it into something any student or advisor can open in a browser, for every catalog year.',
      },
      {
        title: 'The solution',
        body: 'The whole tool is a single HTML file that opens in any browser with no server, login or install, and keeps student data on the student’s computer. Saved plans are HTML files too, so a student can email a plan to their advisor, who just double-clicks it. A rules engine handles pick-N-of-M groups, elective slots filled in term order, old-to-new course numbers, and warnings for duplicates, wrong semesters and unapproved electives.',
      },
      {
        title: 'Details',
        body: 'Covers seven catalog years (2020–21 through 2026–27). A separate editor file lets the program owner add catalog years from a chart image, drag and resize course boxes, edit the course list and rules, and download a fresh blank template. Includes zoom and pan, a two-page printout, and docs for adapting it to any program that has a flow chart.',
      },
    ],
    metrics: [
      { value: '1', label: 'HTML file, works offline' },
      { value: '7', label: 'catalog years' },
      { value: '0', label: 'servers or logins' },
      { value: 'v7.0', label: 'current version' },
    ],
    stack: ['JavaScript', 'HTML/CSS', 'Python', 'Claude Code'],
    img: 'degree-planner.webp',
    poster: 5,
    github: 'https://github.com/vadimegorov13/degree-flowchart-planner',
  },
  {
    slug: 'certificate-automation',
    title: 'Certificate Automation System',
    shortTitle: 'Certificate Automation',
    tagline: '3 hours of work in 5 minutes',
    type: 'Automation',
    date: 'Aug. 2026',
    year: 2026,
    summary:
      'An internal tool for UAA’s Dean’s Office that turns a roster and a template into 100+ personalized certificate PDFs. Cut a ~3 hour manual batch to ~5 minutes.',
    description:
      'An internal automation tool for the University of Alaska Anchorage Dean’s Office that reduced a repetitive certificate-generation workflow from approximately 3 hours of manual work to about 5 minutes.',
    sections: [
      {
        title: 'The problem',
        body: 'I was tasked with generating individual certificates for more than 100 students. The existing process was almost entirely manual: take a template, type each student’s name, export a PDF, name the file, and repeat for every recipient. A single batch took about three hours.',
      },
      {
        title: 'The solution',
        body: 'Staff now drop the student roster and certificate template into a Google Drive folder and hand that folder to the app. It verifies the files, reads and normalizes names, finds the name placeholder in the template, generates a PDF for every student, and organizes the results into an output folder. It is built for non-technical staff: a few clicks, file validation, progress, clear error messages, retries, and the ability to stop and resume a batch.',
      },
      {
        title: 'Impact',
        body: 'The tool is now used by the Dean’s Office for certificate generation, freeing staff time for higher-value work.',
      },
    ],
    metrics: [
      { value: '3h → 5min', label: 'per batch' },
      { value: '~97%', label: 'less processing time' },
      { value: '~36×', label: 'faster workflow' },
      { value: '100+', label: 'certificates per batch' },
    ],
    stack: ['Google Apps Script', 'JavaScript', 'HTML/CSS', 'Google Drive API'],
    img: 'certificate-automation.webp',
    poster: 6,
  },
  {
    slug: 'product-telemetry',
    title: 'Product Telemetry System',
    shortTitle: 'Product Telemetry',
    tagline: 'How people use the product',
    type: 'Analytics',
    date: 'Summer 2026',
    year: 2026,
    summary:
      'Product telemetry and analytics for Flyntlok’s dealer management platform, built on PostHog, with controls that keep event volume and cost in check.',
    description:
      'During my summer 2026 internship at Flyntlok, I designed and built product telemetry and analytics for their multi-tenant dealer management platform on PostHog, along with the internal tools the team uses to instrument features and read the results.',
    sections: [
      {
        title: 'What it does',
        body: 'The system records how people actually use the product, so the team can follow the usage and adoption of features in PostHog dashboards instead of guessing.',
      },
      {
        title: 'Keeping it in check',
        body: 'On a multi-tenant platform, collecting every event for everyone gets noisy and expensive. A control system decides what is collected per user, per location, and per tenant, which keeps analytics volume and cost under control.',
      },
      {
        title: 'Tooling',
        body: 'Internal tools let the team review which UI elements are instrumented and build PostHog dashboards on usage and adoption. AI-assisted tools speed up instrumenting new features and events.',
      },
    ],
    stack: [
      'PostHog',
      'Product analytics',
      'Internal tools',
      'AI-assisted tooling',
    ],
    img: 'product-telemetry.svg',
    imgAlt:
      'Drawing of an analytics dashboard with a chart of events and switches for what gets collected',
  },
  {
    slug: 'pomofriends',
    title: 'PomoFriends',
    tagline: 'Shared focus timer',
    type: 'Product',
    date: '2022 – now',
    year: 2026,
    summary:
      'A free Pomodoro timer with a social twist: focus solo, or with friends in shared focus rooms with a synced timer, chat, tasks, and streaks.',
    description:
      'PomoFriends is a free, ad-free Pomodoro timer built around accountability. You can focus solo, or open a focus room and work alongside friends, "study with me" style. I first built it in 2022 and rebuilt it from scratch in 2026 with SvelteKit.',
    sections: [
      {
        title: 'The problem',
        body: 'There are plenty of Pomodoro apps, but almost none of them are social. The few that support groups have no shared timer, no chat, and no way to see who else is working, so nothing keeps you accountable.',
      },
      {
        title: 'The solution',
        body: 'Focus rooms come in two modes. Sync rooms share one timer that the whole group follows; async rooms let everyone run their own timer while still seeing who is focusing. Chat opens during breaks and closes during focus, so it never becomes the distraction. Built-in tasks let you estimate and track pomodoros per task.',
      },
      {
        title: 'Today',
        body: 'The 2026 revamp put rooms at the center of the app and added stats, streaks that follow your timezone, a leaderboard, themes, and guided tours. The timer, tasks, and stats work without an account; signing up adds rooms and syncs your data across devices. Product usage is measured with PostHog.',
      },
    ],
    metrics: [
      { value: '2', label: 'room modes, sync & async' },
      { value: '5', label: 'releases since the Aug 2026 revamp' },
      { value: '0', label: 'ads, free to use' },
      { value: 'v3.2', label: 'current version' },
    ],
    stack: ['TypeScript', 'SvelteKit', 'Firebase', 'PostHog'],
    img: 'pomofriends.webp',
    poster: 3,
    live: 'https://pomofriends.com',
    // original 2022 Next.js version, not shown on the site right now:
    // github: 'https://github.com/PomoFriends/pomofriends-app',
  },
  {
    slug: 'sup4bubb4',
    title: 'sup4bubb4',
    tagline: 'Song requests, synced to video',
    type: 'Platform',
    date: 'Sep. 2022',
    year: 2022,
    summary:
      'Compiles song requests from Amelia Watson’s livestreams and syncs them with the YouTube VODs, so fans can follow the queue after the stream.',
    description:
      'A web platform for the VTuber community that compiles song requests from Amelia Watson’s superchat-reading streams and syncs them with the recorded VODs on YouTube.',
    sections: [
      {
        title: 'The problem',
        body: 'During these streams, song requests come in through bubb4bot (Twitch channel). Once the stream ends, the request queue is gone, and anyone watching the VOD later has no way to see which songs were requested and when.',
      },
      {
        title: 'The solution',
        body: 'A Firebase Cloud Function checks for new livestreams and triggers collection of the request queue from the StreamElements API. The site pairs each VOD with its queue: pick a VOD, and the embedded YouTube player and the bubb4bot queue sync up for you.',
      },
      {
        title: 'Details',
        body: 'Fully automated after setup, with no manual work per stream. The interface is responsive, so it works on phones as well as desktops.',
      },
    ],
    stack: [
      'TypeScript',
      'Svelte',
      'Firebase',
      'Cloud Functions',
      'Tailwind',
      'StreamElements API',
      'YouTube embed',
    ],
    img: 'sup4bubb4.webp',
    live: 'https://sup4bubb4.com',
    github: 'https://github.com/vadimegorov13/sup4bubb4',
  },
  {
    slug: 'predicting-student-learning-outcomes-using-eeg-correlation',
    title:
      'Predicting Student Learning Outcomes using EEG Correlation with Teacher/Expert Neural Activity',
    shortTitle: 'EEG Learning Outcomes',
    tagline: 'Predicting learning from EEG',
    type: 'Research',
    date: 'Dec. 2022',
    year: 2022,
    summary:
      'A study design that asks whether a student’s brain-to-brain EEG correlation with the teacher can predict how much they learn.',
    description:
      'A research study design exploring whether a student’s learning outcomes can be predicted from how closely their brain activity tracks the teacher’s and experts’, measured with wireless EEG in a naturalistic setting.',
    sections: [
      {
        title: 'The question',
        body: 'An fMRI study (Nguyen et al., 2022) showed that learning is reflected in brain-to-brain correlation between teachers and students. It was still open whether the same holds with wireless EEG outside a scanner, and whether that correlation can predict a student’s learning outcomes.',
      },
      {
        title: 'Study design',
        body: 'Record the teacher’s EEG while giving a lecture and two experts’ EEG while watching it. 100 students watch either the original lecture, a shortened version, or a scrambled version, with tests before and after. Inter-subject correlation (ISC) between each student and the teacher and experts is then compared with their learning gains.',
      },
      {
        title: 'Why EEG',
        body: 'EEG has lower spatial resolution than fMRI, but millisecond timing, low cost, and portability mean it can run in a real classroom. If the correlation predicts learning, it could help evaluate teaching strategies and personalize learning plans.',
      },
    ],
    metrics: [
      { value: '100', label: 'students, planned' },
      { value: '3', label: 'lecture conditions' },
      { value: '1 + 2', label: 'teacher + expert recordings' },
      { value: 'ISC', label: 'core measure' },
    ],
    stack: ['EEG', 'Inter-subject correlation', 'Neuroscience', 'Study design'],
    img: 'eeg.webp',
    imgAlt: 'A student in an EEG cap working on a tablet',
    read: 'https://docs.google.com/document/d/e/2PACX-1vRhIXIMdK_THCrDiCFVUoPwRJJx9idk9eNi3z67r_S1mKSYXECP9I7q8scigBF9Og/pub',
  },
];

// home page posters
export const posterProjects = projects
  .filter((p) => p.poster)
  .sort((a, b) => a.poster! - b.poster!);

// order used on /projects: in-progress first, then newest
export const orderedProjects = [...projects].sort(
  (a, b) =>
    Number(b.status === 'wip') - Number(a.status === 'wip') || b.year - a.year
);

export const projectLinks = (p: Project) =>
  [
    p.live && { label: 'Open it', href: p.live },
    ...(typeof p.github === 'string'
      ? [p.github && { label: 'GitHub', href: p.github }]
      : (p.github ?? []).map((r) => ({
          label: `GitHub, ${r.name}`,
          href: r.href,
        }))),
    p.read && { label: 'Read the study', href: p.read },
    p.dataset && { label: 'Dataset', href: p.dataset },
  ].filter((l): l is { label: string; href: string } => Boolean(l));
