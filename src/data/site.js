export const NAV_LINKS = [
  { to: '/', label: 'Home', icon: 'House' },
  { to: '/learn', label: 'Learn', icon: 'GraduationCap' },
  { to: '/games', label: 'Games', icon: 'Gamepad2' },
  { to: '/stories', label: 'Stories', icon: 'BookOpen' },
  { to: '/activities', label: 'Activities', icon: 'Palette' },
  { to: '/about', label: 'About', icon: 'Info' },
  { to: '/contact', label: 'Contact', icon: 'Mail' },
]

export const ACTIVITIES = [
  {
    id: 'drawing',
    title: 'Drawing Studio',
    short: 'Paint anything you imagine with brushes, colors and stickers.',
    icon: 'Brush',
    character: 'rabbit',
    gradient: 'from-pink-200 to-rose-300',
    type: 'Creative',
  },
  {
    id: 'coloring',
    title: 'Coloring Book',
    short: 'Tap to fill beautiful pictures with your favourite colors.',
    icon: 'PaintBucket',
    character: 'lion',
    gradient: 'from-amber-200 to-orange-300',
    type: 'Creative',
  },
  {
    id: 'brain-quiz',
    title: 'Brainy Quiz',
    short: 'Test what you know with a mixed general-knowledge quiz.',
    icon: 'Brain',
    character: 'owl',
    gradient: 'from-violet-200 to-indigo-300',
    type: 'Quiz',
  },
  {
    id: 'slide-puzzle',
    title: 'Sliding Puzzle',
    short: 'Slide the number tiles back into order.',
    icon: 'Puzzle',
    character: 'dino',
    gradient: 'from-emerald-200 to-teal-300',
    type: 'Puzzle',
  },
  {
    id: 'story-maker',
    title: 'Story Maker',
    short: 'Pick a hero, a place and a surprise — and make your own story.',
    icon: 'WandSparkles',
    character: 'bear',
    gradient: 'from-sky-200 to-blue-300',
    type: 'Creative',
  },
  {
    id: 'music',
    title: 'Rainbow Xylophone',
    short: 'Play music on a magical rainbow xylophone.',
    icon: 'Piano',
    character: 'bird',
    gradient: 'from-fuchsia-200 to-pink-300',
    type: 'Creative',
  },
]

export const getActivity = (id) => ACTIVITIES.find((a) => a.id === id)

export const BENEFITS = [
  { title: 'Learn Through Play', text: 'Games and puzzles build maths, reading and thinking skills without it ever feeling like homework.', icon: 'Puzzle', color: 'bg-sky-100 text-sky-600' },
  { title: 'Safe & Ad-Free', text: 'A calm, friendly space with no adverts, no chat with strangers and nothing to buy.', icon: 'Shield', color: 'bg-emerald-100 text-emerald-600' },
  { title: 'Rewards That Motivate', text: 'Kids collect stars, level up and unlock badges as they explore and improve.', icon: 'Trophy', color: 'bg-amber-100 text-amber-600' },
  { title: 'Creativity Boost', text: 'Drawing, coloring, music and story-making activities spark imagination.', icon: 'Sparkles', color: 'bg-pink-100 text-pink-600' },
]

export const TESTIMONIALS = [
  { name: 'Priya S.', role: 'Mum of Aarav, 6', text: 'Aarav asks to do “one more lesson” every evening. The stories and the Number Quiz are his favourites — his adding has really improved!', character: 'lion' },
  { name: 'Daniel R.', role: 'Dad of Mia, 8', text: 'Finally a kids site that feels calm and beautiful instead of noisy. Mia loves earning badges and drawing in the studio.', character: 'rabbit' },
  { name: 'Ms. Fatima K.', role: 'Year 2 Teacher', text: 'I use the Learn section in class. The short lessons and quizzes are just the right size for little attention spans.', character: 'owl' },
  { name: 'Leah & Tom', role: 'Parents of twins, 4', text: 'The memory game and coloring book keep both twins happily busy. We love that progress is saved on our device.', character: 'panda' },
]

export const FAQS = [
  { q: 'Is WonderKids free to use?', a: 'Yes! Every game, story, lesson and activity is free. Creating an account simply lets you save stars, scores and badges.' },
  { q: 'Where is my child’s data stored?', a: 'Everything is stored in your own browser’s local storage on this device. Nothing is sent to a server.' },
  { q: 'What ages is WonderKids for?', a: 'Our content is designed for children aged 3 to 12, with age guides on every game, story and lesson.' },
  { q: 'Can I use WonderKids on a tablet or phone?', a: 'Absolutely. The whole site is designed to work beautifully on phones, tablets and computers.' },
]

export const AVATAR_BACKGROUNDS = [
  'from-amber-200 to-orange-300',
  'from-pink-200 to-rose-300',
  'from-emerald-200 to-lime-300',
  'from-sky-200 to-indigo-300',
  'from-violet-200 to-fuchsia-300',
  'from-yellow-100 to-amber-200',
]

export const AGE_GROUPS = [
  { value: '3-5', label: '3–5 years' },
  { value: '6-8', label: '6–8 years' },
  { value: '9-12', label: '9–12 years' },
  { value: 'parent', label: 'I’m a parent / teacher' },
]
