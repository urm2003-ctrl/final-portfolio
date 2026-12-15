const SECTIONS = [
  { id: 'web',    num: '01', title: 'Web',          layout: 'browser' },
  { id: 'social', num: '02', title: 'Social',       layout: 'feed' },
  { id: 'motion', num: '03', title: 'Modeling / Animation', layout: 'video' },
  { id: 'visual', num: '04', title: 'Visual Media',         layout: 'mosaic' }
  // { id: 'fun', num: '05', title: 'Fun Stuff', layout: 'polaroid' }   // add back later
];

// Projects, in star order (professional/client = gold star, personal = silver star).
// sections: which Work sections it shows in · images: one per section ('' = star placeholder)
// Optional: client, summary, tools, caseStudy, extra, gallery, video, embed, link
const PROJECTS = [

  /* ----- Web ----- */
  {
    id: 'hacs',
    title: 'HACS',
    type: 'client',
    sections: ['web'],
    images: { web: 'images/hacs/hacs-03.jpg' },
    year: 'Summer 2025',
    role: 'Product design, UI, branding (intern)',
    tools: ['React', 'Canva'],
    summary: 'A hospitality analytics dashboard that makes pricing and performance data easy for hotel teams to act on.',
    caseStudy: {
  brief: 'Hotel analytics tools bury insights under dense data and technical language.',
  process: 'I chose which metrics to show first, built a clear layout hierarchy, and used plain language and visual grouping to keep it simple.',
  result: 'A dashboard and visual identity that clearly communicate HACS’s value, and a lesson in turning technical data into everyday decisions.'
}, 
    gallery: [
      { src: 'images/hacs/hacs-01.jpg', caption: 'Loading screen' },
      { src: 'images/hacs/hacs-02.jpg', caption: 'Sign in' },
      { src: 'images/hacs/hacs-03.jpg', caption: 'Overview dashboard' },
      { src: 'images/hacs/hacs-04.jpg', caption: 'Overview, card hover' },
      { src: 'images/hacs/hacs-05.jpg', caption: 'ADR reports' },
      { src: 'images/hacs/hacs-06.jpg', caption: 'Occupancy rate' },
      { src: 'images/hacs/hacs-07.jpg', caption: 'Revenue' }
    ]
  },
  {
    id: 'outfront',
    title: 'Outfront',
    type: 'client',
    sections: ['web'],
    images: { web: 'images/outfront/outfront-logo.jpg' },
    coverFit: 'contain',   // logo: show it whole instead of cropping
    year: 'Summer 2026',
    role: 'Creative technology intern (Emma Bowen Fellow)',
    link: '',
    summary: 'A summer on OUTFRONT Media’s creative tech team, working across code, live events and AR.',
    tools: ['Power Apps', 'Power Automate', 'Microsoft SharePoint', 'Lens Studio'],
    caseStudy: {
      brief: 'Support the creative tech team on the code behind OUTFRONT’s work site and on its live and AR projects.',
      process: 'I built a staging site for company use with Power Apps and SharePoint, helped set up a new API route for work.outfront.com, assisted with Snapchat live events in Times Square, and made a potential OUTFRONT Snap Lens.',
      result: 'Experience across code, live events and AR at a major media company.'
    },
    // what I worked on, one section each (video + phone: true = shown upright in a phone)
    extra: [
      { label: 'Staging site + automation', text: 'I built staging environments for OUTFRONT’s website for company use, and automated workflows with Power Apps, Power Automate and Microsoft SharePoint.' },
      { label: 'API route for work.outfront.com', text: 'work.outfront.com hosts OUTFRONT’s work, like reels. I helped set up a new API route connecting the site to Microsoft SharePoint, where that work is stored.' },
      { label: 'Snapchat live events', text: 'For a Snapchat collaboration in Times Square, I moderated over 1,000 user-generated images in real time and troubleshot the digital platforms during the event.' },
      { label: 'Snap Lens', text: 'A potential OUTFRONT Snap Lens, built in Lens Studio.', video: 'images/outfront/snap-lens.mp4', poster: 'images/outfront/snap-lens-still.jpg', phone: true }
    ],
    gallery: []
  },
    {
    id: 'pierott',
    title: 'Pierot',
    type: 'personal',
    sections: ['web'],
    images: { web: 'images/pierrot/still.jpg' },
    video: 'images/pierrot/pierrot-venetian-mask.mp4',
    role: 'Frontend/Co-Creator',
    link: '',
    year: 'Spring 2025',
    tools: ['React', 'Canva', 'Illustrator'],
    summary: 'A speculative luxury biotech brand set in 2073, selling cosmetic modification as customizable facial “masks.”',
    caseStudy: {
  brief: 'What happens when beauty standards, biotechnology and digital identity fully merge?',
  process: 'We built the world and brand story, a clinical yet aspirational identity, and a website that educates users and simulates booking a consultation.',
  result: 'A brand system and site that critique beauty culture by imagining where it could go.'
},
    gallery: []
  },

  /* ----- Social ----- */
  {
    id: 'NYU',
    title: 'Athletics',
    client: 'NYU',
    type: 'client',
    sections: ['social'],
    images: { social: 'images/nyu-athletics/tear-it-up-poster.png' },
    year: '2026-2027',
    role: 'Graphic Designer',
    summary: 'Game-day graphics for Tear It Up, NYU Athletics’ events made to hype up the crowd and bring more people to games.',
    tools: ['Photoshop'],
    caseStudy: {
      brief: 'Get more people to come out to NYU Athletics games, and keep the crowd hyped once they are there.',
      process: 'For each Tear It Up game day I designed the arena graphics (screens, scorebar and ribbon board) plus social posts and fliers.',
      result: 'One game-day look that carried from Instagram to the arena.'
    },
    gallery: [
      { src: 'images/nyu-athletics/tear-it-up-poster.png', caption: 'Basketball tip-off poster' },
      { src: 'images/nyu-athletics/squash.jpg', caption: '' },
      { src: 'images/nyu-athletics/basketball-tip-off-screen.jpg', caption: 'Arena screen' },
      { src: 'images/nyu-athletics/basketball-scorebar.jpg', caption: 'Scorebar' },
      { src: 'images/nyu-athletics/basketball-ribbon.jpg', caption: 'Ribbon board' },
      { src: 'images/nyu-athletics/wrestling-instagram-flier.jpg', caption: 'Wrestling Instagram flier' },
      { src: 'images/nyu-athletics/wrestling-screen.jpg', caption: 'Wrestling arena screen' },
      { src: 'images/nyu-athletics/wrestling-three-table.jpg', caption: 'Scorers table banner' }
    ]
  },
  {
    id: 'crue-brandbook',
    title: 'Brand Book',
    client: 'Crue',
    type: 'personal',
    sections: ['social'],
    images: { social: 'images/crue/page-01.jpg' },
    year: 'Spring 2026',
    role: 'Co-Creator',
    summary: 'A brand book for Crue, a prediction app for tech bros that helps them make financial and life decisions, until they come to depend on it.',
    tools: ['Figma'],
    caseStudy: {
      brief: 'Build a brand for tech bros that guides their money and life choices through predictions.',
      process: 'My partner and I designed the brand book in Figma, focusing on typography and how color is perceived.',
      result: 'A full brand book, and a lot of what I know about typography and color perception.'
    },
    gallery: [
      { src: 'images/crue/page-01.jpg', caption: '' },
      { src: 'images/crue/page-02.jpg', caption: '' },
      { src: 'images/crue/page-03.jpg', caption: '' },
      { src: 'images/crue/page-04.jpg', caption: '' },
      { src: 'images/crue/page-05.jpg', caption: '' },
      { src: 'images/crue/page-06.jpg', caption: '' },
      { src: 'images/crue/page-07.jpg', caption: '' },
      { src: 'images/crue/page-08.jpg', caption: '' },
      { src: 'images/crue/page-09.jpg', caption: '' },
      { src: 'images/crue/page-10.jpg', caption: '' },
      { src: 'images/crue/page-11.jpg', caption: '' },
      { src: 'images/crue/page-12.jpg', caption: '' },
      { src: 'images/crue/page-13.jpg', caption: '' },
      { src: 'images/crue/page-14.jpg', caption: '' },
      { src: 'images/crue/page-15.jpg', caption: '' },
      { src: 'images/crue/page-16.jpg', caption: '' },
      { src: 'images/crue/page-17.jpg', caption: '' },
      { src: 'images/crue/page-18.jpg', caption: '' },
      { src: 'images/crue/page-19.jpg', caption: '' },
      { src: 'images/crue/page-20.jpg', caption: '' },
      { src: 'images/crue/page-21.jpg', caption: '' },
      { src: 'images/crue/page-22.jpg', caption: '' },
      { src: 'images/crue/page-23.jpg', caption: '' },
      { src: 'images/crue/page-24.jpg', caption: '' },
      { src: 'images/crue/page-25.jpg', caption: '' },
      { src: 'images/crue/page-26.jpg', caption: '' },
      { src: 'images/crue/page-27.jpg', caption: '' },
      { src: 'images/crue/page-28.jpg', caption: '' },
      { src: 'images/crue/page-29.jpg', caption: '' },
      { src: 'images/crue/page-30.jpg', caption: '' }
    ]
  },
  {
    id: 'audion',
    title: 'Posters + Experiences',
    client: 'Audion',
    type: 'personal',
    sections: ['social'],
    images: { social: 'images/audion/page-01.jpg' },
    year: 'Spring 2026',
    role: 'Co-Creator',
    summary: 'Worldbuilding for Audion, a deity-like presence that speaks to its followers through sound and light.',
    tools: ['Figma', 'Gemini', 'Photoshop'],
    caseStudy: {
      brief: 'Starting from a brand book made by classmates, imagine Audion’s world and what we would create for it.',
      process: 'I designed posters, some of the interactive experiences, and mockups of what the events would look like.',
      result: 'A world and event concept for a brand built on sound and light.'
    },
    gallery: [
      { src: 'images/audion/page-01.jpg', caption: '' },
      { src: 'images/audion/page-02.jpg', caption: '' },
      { src: 'images/audion/page-03.jpg', caption: '' },
      { src: 'images/audion/page-04.jpg', caption: '' },
      { src: 'images/audion/page-05.jpg', caption: '' },
      { src: 'images/audion/page-06.jpg', caption: '' },
      { src: 'images/audion/page-07.jpg', caption: '' },
      { src: 'images/audion/page-08.jpg', caption: '' },
      { src: 'images/audion/page-09.jpg', caption: '' },
      { src: 'images/audion/page-10.jpg', caption: '' },
      { src: 'images/audion/page-11.jpg', caption: '' },
      { src: 'images/audion/page-12.jpg', caption: '' },
      { src: 'images/audion/page-13.jpg', caption: '' },
      { src: 'images/audion/page-14.jpg', caption: '' },
      { src: 'images/audion/page-15.jpg', caption: '' },
      { src: 'images/audion/page-16.jpg', caption: '' },
      { src: 'images/audion/page-17.jpg', caption: '' },
      { src: 'images/audion/page-18.jpg', caption: '' },
      { src: 'images/audion/page-19.jpg', caption: '' },
      { src: 'images/audion/page-20.jpg', caption: '' },
      { src: 'images/audion/page-21.jpg', caption: '' },
      { src: 'images/audion/page-22.jpg', caption: '' },
      { src: 'images/audion/page-23.jpg', caption: '' },
      { src: 'images/audion/page-24.jpg', caption: '' },
      { src: 'images/audion/page-25.jpg', caption: '' },
      { src: 'images/audion/page-26.jpg', caption: '' }
    ]
  },

  /* ----- Modeling / Animation ----- */
  {
    id: 'gumball-telephone',
    title: 'Gumball Telephone',
    type: 'personal',
    sections: ['motion'],
    images: { motion: 'images/gumball/still.jpg' },
    video: 'images/gumball/gumball-machine.mp4',
    year: 'Fall 2026',
    role: '3D model + animation',
    summary: 'A gumball machine crossed with a rotary telephone, modeled and animated in Maya.',
    tools: ['Maya'],
    caseStudy: {
      brief: 'Inspired by images I found online.',
      process: 'Modeled and animated in Maya.',
      result: ''
    },
    gallery: []
  },
  
  /* coming back to these
  {
    id: 'environment',
    title: 'Environment',
    type: 'personal',
    sections: ['motion'],
    images: { motion: '' },
    video: '',   // 'images/environment.mp4'
    year: '2026',
    role: '3D environment',
    summary: '',
    tools: [],
    caseStudy: { brief: '', process: '', result: '' },
    gallery: []
  },
  {
    id: 'xd-prototype',
    title: 'Lions,Tigers & Bears, Oh My',
    type: 'personal',
    sections: ['motion'],
    images: { motion: '' },
    embed: '',   // paste the Adobe XD "Embed" link 
    year: '2025',
    role: 'Interactive prototype',
    summary: '',
    tools: ['Adobe XD'],
    caseStudy: { brief: '', process: '', result: '' },
    gallery: []
  },
*/
  /* ----- Visual Media ----- */
  {
    id: 'viewmaster',
    type: 'personal',
    sections: ['visual'],
     tools: ['Adobe Creative Cloud'],
    images: { visual: 'images/viewmaster/hope-01.jpg' },
    title: 'Unboxed',
    year: '2025',
    role: 'Photography, sequencing, installation design',
    summary: 'A View-Master photography installation, inspired by the 1929 film Pandora’s Box, about how women are seen, judged and redefined through images.',
  caseStudy: {
  brief: 'Like Pandora, women are often made objects of fascination while being blamed for the stories placed on them.',
  process: 'Three photographic reels, viewed one at a time through a vintage View-Master, with light, framing and symbolism layering the meaning.',
  result: 'Shown at the NYU Library (Oct–Dec 2025), it slows down how we look at images, and is dedicated to the women in my life.'
},
    // shown as a View-Master: one reel per set, 7 images each
    reels: [
      { name: 'Hope', images: ['images/viewmaster/hope-01.jpg', 'images/viewmaster/hope-02.jpg', 'images/viewmaster/hope-03.jpg', 'images/viewmaster/hope-04.jpg', 'images/viewmaster/hope-05.jpg', 'images/viewmaster/hope-06.jpg', 'images/viewmaster/hope-07.jpg'] },
      { name: 'Male Gaze', images: ['images/viewmaster/male-gaze-01.jpg', 'images/viewmaster/male-gaze-02.jpg', 'images/viewmaster/male-gaze-03.jpg', 'images/viewmaster/male-gaze-04.jpg', 'images/viewmaster/male-gaze-05.jpg', 'images/viewmaster/male-gaze-06.jpg', 'images/viewmaster/male-gaze-07.jpg'] },
      { name: 'Societal Gaze', images: ['images/viewmaster/societal-gaze-01.jpg', 'images/viewmaster/societal-gaze-02.jpg', 'images/viewmaster/societal-gaze-03.jpg', 'images/viewmaster/societal-gaze-04.jpg', 'images/viewmaster/societal-gaze-05.jpg', 'images/viewmaster/societal-gaze-06.jpg', 'images/viewmaster/societal-gaze-07.jpg'] }
    ],
    gallery: []
  },
  {
    id: 'nostalgia',
    title: 'Nostalgia',
    type: 'personal',
    sections: ['visual'],
    images: { visual: 'images/nostalgia/still.jpg' },
    video: 'images/nostalgia/nostalgia-interrupting-noise.mp4',
    year: '2025',
    tools: ['Premiere Pro','Photoshop'],
    role: 'Photography, editing',
    summary: 'A photo series about childhood nostalgia interrupted by visual noise.',
    caseStudy: {
  brief: 'How do memories of childhood break apart over time?',
  process: 'Collected images that reminded me of how it felt like to be a child and home',
  result: 'An ongoing look at memory and how images fragment the further we get from them.'
},
    gallery: []
  },
  {
    id: 'particles',
    title: 'Reactive Particle System',
    type: 'personal',
    sections: ['visual'],
    images: { visual: 'images/reactive/still.jpg' },
    video: 'images/reactive/reactive-particle-system.mp4',  
    year: '2025',
    role: 'Interaction design, creative coding',
    tools: ['MediaPipe', 'Python', 'OSC', 'Ableton', 'TouchDesigner'],
    summary: 'An interactive system that makes music and visuals from how many people or objects it sees.',
    caseStudy: {
  brief: 'Could the people in a room play an instrument just by being there?',
  process: 'MediaPipe detects people and objects, sends the count over OSC to trigger MIDI notes in Ableton, and the same data drives the visuals in TouchDesigner.',
  result: 'A responsive space where movement changes the harmony and the visuals, and a big step in my interest in sound, visuals and presence.'
},
    gallery: []
  }
];
