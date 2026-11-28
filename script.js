// Sample learner data — expand this array with all 82 Grade 12 learners
const learners = [,
  {
    id: 1,
    name: "Sameer Abrahams",
    classGroup: "12A",
    category: ["Prefects", "Athletics"],
    role: "Learner",
    quote: "The only true wisdom is in knowing you know nothing. — Socrates",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/c4HJSMvd/Confident-Student-with-Headphones.png"
  },
  {
    id: 2,
    name: "Amy Afghan",
    classGroup: "12C",
    category: ["Prefects", "Leadership"],
    role: "RCL Chairperson",
    quote: "In the middle of difficulty lies opportunity. — Albert Einstein",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/rwV9GpF3/Whats-App-Image-2026-11-23-at-16-40-10.jpg"
  },
  {
    id: 3,
    name: "Shuaib Backrihassan",
    classGroup: "12B",
    category: "Arts & Culture",
    role: "Learner",
    quote: "Life is what happens when you're busy making other plans. — John Lennon",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/sDr2NQSF/image.png"
  },
  {
    id: 4,
    name: "Tersha Bailey",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "Turn your wounds into wisdom. — Oprah Winfrey",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/sXK9vg2J/image.png"
  },
  {
    id: 5,
    name: "Inga Binta",
    classGroup: "12A",
    category:["Prefects", "Arts & Culture"],
    role: "Learner",
    quote: "The unexamined life is not worth living. — Socrates",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/g0Nk7mRr/image.png"
  },
  {
    id: 6,
    name: "Michaela Bobani",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment. — Buddha",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/zfdDLybP/2.jpg"
  },
  {
    id: 7,
    name: "Onele Bobani",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "It is not length of life, but depth of life. — Ralph Waldo Emerson",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/L68dyLDT/image.png"
  },
  {
    id: 8,
    name: "Zachari Bok",
    classGroup: "12A",
    category: ["Prefects", "Athletics"],
    role: "Learner",
    quote: "Knowing yourself is the beginning of all wisdom. — Aristotle",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/7Ln15GzY/image.png"
  },
  {
    id: 9,
    name: "Fatima Boriwondo",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Life is really simple, but we insist on making it complicated. — Confucius",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/nLc2YhTz/Gemini-Generated-Image-vuxn14vuxn14vuxn.jpg"
  },
  {
    id: 10,
    name: "Leeshay Bowers",
    classGroup: "12B",
    category: ["Prefects", "Athletics"],
    role: "Learner",
    quote: "The purpose of our lives is to be happy. — Dalai Lama",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/43nZdMmR/image.png"
  },
  {
    id: 11,
    name: "Lunezo Buthongo",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Get busy living or get busy dying. — Stephen King",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/yN08zmz1/631338638-904646278779376-9125257469682880201-n.jpg"
  },
  {
    id: 12,
    name: "Marchello Carels",
    classGroup: "12A",
    category: "Athletics",
    role: "Learner",
    quote: "You only live once, but if you do it right, once is enough. — Mae West",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/Y0pY7Kf2/image.png"
  },
  {
    id: 13,
    name: "Mbalentle Cenga",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Many of life failures are people who did not realize how close they were to success when they gave up. — Thomas A. Edison",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/zf8gKY67/image.png"
  },
  {
    id: 14,
    name: "Jamie Lee Change",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "If you want to live a happy life, tie it to a goal, not to people or things. — Albert Einstein",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/j2vmd7k8/Gemini-Generated-Image-ggnff3ggnff3ggnf.jpg"
  },
  {
    id: 15,
    name: "Salmaan Clark",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Never let the fear of striking out keep you from playing the game. — Babe Ruth",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/GpbZ6DJj/image.png"
  },
  {
    id: 16,
    name: "Anslin Cloete",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Money and success dont change people; they merely amplify what is already there. — Will Smith",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/tTwbZ7y1/image.png"
  },
  {
    id: 17,
    name: "Mogamat Coetzee",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Your time is limited, so dont waste it living someone elses life. — Steve Jobs",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/wBq13csH/image.png"
  },
  {
    id: 18,
    name: "Keandre Cornelius",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "Not how long, but how well you have lived is the main thing. — Seneca",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/pTvnQbSg/image.png"
  },
  {
    id: 19,
    name: "Nikita Cupido",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "If life were predictable it would cease to be life, and be without flavor. — Eleanor Roosevelt",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/02ksSpDm/image.png"
  },
  {
    id: 20,
    name: "Tameeq Cupido",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "The whole secret of a successful life is to find out what is one’s destiny to do, and then do it. — Henry Ford",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/wBnYn9zG/image.png"
  },
  {
    id: 21,
    name: "Caleb Cyster",
    classGroup: "12A",
    category: "Prefects",
    role: "Class Monitor",
    quote: "It always seems impossible until it’s done. — Nelson Mandela",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/FHV1c2rH/image.png"
  },
  {
    id: 22,
    name: "Duwayne Damons",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "A winner is a dreamer who never gives up. — Nelson Mandela",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/C1nb7sMM/image.png"
  },
  {
    id: 24,
    name: "Rosco Davids",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "The greatest glory in living lies not in never falling, but in rising every time we fall. — Nelson Mandela",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/R01JT5q4/image.png"
  },
  {
    id: 25,
    name: "Zola Bona Diavovoka",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Courage is not the absence of fear, but the triumph over it. — Nelson Mandela",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/43bKd4sx/Gemini-Generated-Image-raosfxraosfxraos.jpg"
  },
  {
    id: 26,
    name: "Akhanyile Dlelane",
    classGroup: "12C",
    category: "Prefects",
    role: "Learner",
    quote: "Everything you’ve ever wanted is on the other side of fear. — George Addai",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/zXKDrnWP/image.png"
  },
  {
    id: 28,
    name: "Okuhle Dyonasi",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Fall seven times, stand up eight. — Japanese Proverb",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/ryvQBzvw/image.png"
  },
  {
    id: 29,
    name: "Xavier Evertson",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "What lies behind us and what lies before us are tiny matters compared to what lies within us. — Ralph Waldo Emerson",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/vZhd70MP/image.png"
  },
  {
    id: 30,
    name: "Tony Faray",
    classGroup: "12C",
    category: "Arts & Culture",
    role: "Learner",
    quote: "Start where you are. Use what you have. Do what you can. — Arthur Ashe",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/QCcvW7RV/image.png"
  },
  {
    id: 31,
    name: "Jenavee February",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Believe you can and you're halfway there. — Theodore Roosevelt",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/63sQskxv/image.png"
  },
  {
    id: 32,
    name: "Althino Gamba",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Hardships often prepare ordinary people for an extraordinary destiny. — C.S. Lewis",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/Z5XSgnsg/image.png"
  },
  {
    id: 33,
    name: "Athoelia Goodall",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "You may have to fight a battle more than once to win it. — Margaret Thatcher",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/QCmBZp1R/631244429-904646305446040-6533207821816529856-n.jpg"
  },
  {
    id: 34,
    name: "Wilfred Gwatidzo",
    classGroup: "12B",
    category: "Arts & Culture",
    role: "Learner",
    quote: "Out of clutter, find simplicity. — Albert Einstein",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/qRdn08vq/image.png"
  },
  {
    id: 35,
    name: "Ahlumile Hans",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Perseverance is not a long race; it is many short races one after the other. — Walter Elliot",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: ""
  },
  {
    id: 37,
    name: "Kiara Hendricks",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Strength does not come from physical capacity. It comes from an indomitable will. — Mahatma Gandhi",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/MK4NZ40t/image.png"
  },
  {
    id: 38,
    name: "Athandile Hermans",
    classGroup: "12A",
    category: ["Class of 2026", "Athletics"],
    role: "Learner",
    quote: "The only way out is through. — Robert Frost",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/qM075HTn/Whats-App-Image-2026-11-09-at-01-07-22.jpg"
  },
  {
    id: 39,
    name: "Emma Hofmeister",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "He who has a why to live can bear almost any how. — Friedrich Nietzsche",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/YCCytTqs/image.png"
  },
  {
    id: 40,
    name: "Mickyle Jacobs",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts. — Winston Churchill",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/MG4v9z1X/image.png"
  },
  {
    id: 41,
    name: "Anzayo Johannes",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Act as if what you do makes a difference. It does. — William James",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/qMDn2vPx/Whats-App-Image-2026-11-09-at-18-46-32.jpg"
  },
  {
    id: 42,
    name: "Siyabonga Nwiyo Jazzy Keyanti",
    classGroup: "12A",
    category: ["Prefects", "Athletics"],
    role: "Deputy Head Boy",
    quote: "Don't watch the clock; do what it does. Keep going. — Sam Levenson",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/DysNpmhJ/Whats-App-Image-2026-11-23-at-17-08-30.jpg"
  },
  {
    id: 43,
    name: "Shawn Khumalo",
    classGroup: "12A",
    category: ["Prefects", "Athletics"],
    role: "Learner",
    quote: "This is a wonderful day. I have never seen this one before. — Maya Angelou",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/ry7mCRn2/Whats-App-Image-2026-11-09-at-16-44-05.jpg"
  },
  {
    id: 44,
    name: "Aphelele Kuse",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Enjoy the little things, for one day you may look back and realize they were the big things. — Robert Brault",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/KYkCFtq6/image.png"
  },
  {
    id: 45,
    name: "Seth Louis",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Gratitude turns what we have into enough. — Anonymous",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/QM83cfbS/image.png"
  },
  {
    id: 46,
    name: "Lumena Lumbo",
    classGroup: "12C",
    category: "Prefects",
    role: "Learner",
    quote: "Happiness is not something ready made. It comes from your own actions. — Dalai Lama",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/YC5b0GYk/image.png"
  },
  {
    id: 47,
    name: "Asonele Mabhiya",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "The best way to pay for a lovely moment is to enjoy it. — Richard Bach",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/XJ5sXDQx/image.png"
  },
  {
    id: 48,
    name: "Leeroy Manyamazi",
    classGroup: "12A",
    category: ["Leadership", "Athletics", "Prefects"],
    role: "Head Boy • Valedictorian",
    quote: "Heavy lies the head that wears the crown. — William Shakespeare (Henry IV, Part 2)",
    subject: "Computer Applications Technology",
    plans: "Artificial Intelligence Engineer",
    superlative: "Most likely to start a tech company",
    photo: "https://i.postimg.cc/sg7ZZ4sT/IMG-4280.avif"
  },
  {
    id: 49,
    name: "Thimna Vuyo Mapeyi",
    classGroup: "12A",
    category: ["Prefects", "Athletics"],
    role: "Learner",
    quote: "Joy is not in things; it is in us. — Richard Wagner",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/pLV8Fnc8/image.png"
  },
  {
    id: 50,
    name: "Aluve Marawu",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "No one has ever become poor by giving. — Anne Frank",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/L4T87Zq5/image.png"
  },
  {
    id: 51,
    name: "Liyakhanya Mateyise",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Acknowledging the good that you already have in your life is the foundation for all abundance. — Eckhart Tolle",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/WzKttBcj/image.png"
  },
  {
    id: 52,
    name: "Unakho Matolengwe",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "When you arise in the morning, think of what a precious privilege it is to be alive. — Marcus Aurelius",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/FKFtdS6M/Whats-App-Image-2026-11-23-at-18-27-11.jpg"
  },
  {
    id: 53,
    name: "Owam Mavela",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Happiness depends upon ourselves. — Aristotle",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/5yrCcHPx/image.png"
  },
  {
    id: 54,
    name: "Lincoln Mavhunga",
    classGroup: "12A",
    category: ["Athletics", "Arts & Culture"],
    role: "Learner",
    quote: "For every minute you are angry you lose sixty seconds of happiness. — Ralph Waldo Emerson",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/3r0LbzB8/Windermere-High-School-Portrait.png"
  },
  {
    id: 55,
    name: "Okuhle Meke",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "Spread love everywhere you go. Let no one ever come to you without leaving happier. — Mother Teresa",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/c4ygw1cK/image.png"
  },
  {
    id: 56,
    name: "Zahra Mkhobeni",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "The most wasted of days is one without laughter. — E.E. Cummings",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/SNtkFBWL/image.png"
  },
  {
    id: 57,
    name: "Lathitha Mloka",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "Be happy for this moment. This moment is your life. — Omar Khayyam",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/t4bpg3Tx/Smiling-Student-in-Classroom-Selfie.png"
  },
  {
    id: 58,
    name: "Vukani Mpahlwa",
    classGroup: "12C",
    category: "Arts & Culture",
    role: "Learner",
    quote: "Keep your face always toward the sunshine—and shadows will fall behind you. — Walt Whitman",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/W4v4Cm7r/image.png"
  },
  {
    id: 59,
    name: "Siphosethu Mpata",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "We are shaped and fashioned by what we love. — Johann Wolfgang von Goethe",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/kgMPXHNM/image.png"
  },
  {
    id: 60,
    name: "Joram Mudadisi",
    classGroup: "12A",
    category: "Athletics",
    role: "Learner",
    quote: "To love and be loved is to feel the sun from both sides. — David Viscott",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/J7kgp89q/image.png"
  },
  {
    id: 61,
    name: "Aqhama Ngwalase",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "Where there is love there is life. — Mahatma Gandhi",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/RVzHH172/image.png"
  },
  {
    id: 62,
    name: "Xola Akua Nhonho",
    classGroup: "12A",
    category: ["Leadership", "Prefects"],
    role: "Class Monitor • RCL Secretary",
    quote: "Love is composed of a single soul inhabiting two bodies. — Aristotle",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/vBkVVqxG/Whats-App-Image-2026-11-08-at-23-54-35.jpg"
  },
  {
    id: 63,
    name: "Siphokazi Ntetana",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "The best thing to hold onto in life is each other. — Audrey Hepburn",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/8PzBwBNw/image.png"
  },
  {
    id: 64,
    name: "Tania Ovayo Ntlabeni",
    classGroup: "12B",
    category: "Prefects",
    role: "Learner",
    quote: "In the end, we will remember not the words of our enemies, but the silence of our friends. — Martin Luther King Jr.",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/pr3CxNNn/image.png"
  },
  {
    id: 65,
    name: "Aphelele Pangwa",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "A friend is someone who knows all about you and still loves you. — Elbert Hubbard",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/pLXdtb14/630772685-904646212112716-5456458073036568395-n.jpg"
  },
  {
    id: 66,
    name: "Carla Petersen",
    classGroup: "12A",
    category: "Arts & Culture",
    role: "Learner",
    quote: "Kindness is a language which the deaf can hear and the blind can see. — Mark Twain",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/WpFSs78z/image.png"
  },
  {
    id: 67,
    name: "Whadiah Petersen",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "If you want to go fast, go alone. If you want to go far, go together. — African Proverb",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/VNMrs5Ws/image.png"
  },
  {
    id: 68,
    name: "Lutho Qhaba",
    classGroup: "12B",
    category: "Athletics",
    role: "Learner",
    quote: "We can do no great things, only small things with great love. — Mother Teresa",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/K8YfLLTQ/image.png"
  },
  {
    id: 69,
    name: "Zaakia Rhoode",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage. — Lao Tzu",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/KvNVBjyL/image.png"
  },
  {
    id: 70,
    name: "Zea Rodriques",
    classGroup: "12C",
    category: "Athletics",
    role: "Learner",
    quote: "There is no charm equal to tenderness of heart. — Jane Austen",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/J7Tk9Fvz/image.png"
  },
  {
    id: 71,
    name: "Logan Roman",
    classGroup: "12C",
    category: "Athletics",
    role: "Learner",
    quote: "Let us always meet each other with smile, for the smile is the beginning of love. — Mother Teresa",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/15CByqQj/image.png"
  },
  {
    id: 72,
    name: "Sibahle Rotile",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Friendship is born at that moment when one person says to another: 'What! You too? I thought I was the only one.' — C.S. Lewis",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/SKmkBssH/image.png"
  },
  {
    id: 73,
    name: "Mea Ryan",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Love all, trust a few, do wrong to none. — William Shakespeare",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "assets/learners/mea-ryan.jpg"
  },
  {
    id: 74,
    name: "Karley Leigh Stanford",
    classGroup: "12B",
    category: ["Athletics", "Prefects"],
    role: "Learner",
    quote: "I am so clever that sometimes I don't understand a single word of what I am saying. — Oscar Wilde",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/1XwwhGdw/image.png"
  },
  {
    id: 75,
    name: "Celly Steyn",
    classGroup: "12B",
    category: ["Class of 2026"],
    role: "Learner",
    quote: "Age is an issue of mind over matter. If you don't mind, it doesn't matter. — Mark Twain",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "assets/learners/celly-steyn.jpg"
  },
  {
    id: 76,
    name: "Kamva Tafu",
    classGroup: "12B",
    category: "Prefects",
    role: "Learner",
    quote: "Be yourself; everyone else is already taken. — Oscar Wilde",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/HnJwxSHz/image.png"
  },
  {
    id: 77,
    name: "Ashwin Taylor",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "I can resist everything except temptation. — Oscar Wilde",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/76W34QhG/image.png"
  },
  {
    id: 78,
    name: "Taurio Thomas",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Common sense is not so common. — Voltaire",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "assets/learners/taurio-thomas.jpg"
  },
  {
    id: 79,
    name: "Lizalise Thwani",
    classGroup: "12A",
    category: "Prefects",
    role: "Learner",
    quote: "A day without sunshine is like, you know, night. — Steve Martin",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/GtqD7LH1/Confident-Classroom-Selfie.png"
  },
  {
    id: 80,
    name: "Salinda Tibisono",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "People say nothing is impossible, but I do nothing every day. — A.A. Milne",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/2S1f810j/image.png"
  },
  {
    id: 81,
    name: "Liyema Tshikila",
    classGroup: "12B",
    category: "Prefects",
    role: "Learner",
    quote: "If you think you are too small to make a difference, try sleeping with a mosquito. — Dalai Lama",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/SNVBnrNv/image.png"
  },
  {
    id: 82,
    name: "Lilitha Tsotsobe",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "I have not failed. I've just found 10,000 ways that won't work. — Thomas A. Edison",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/Gh2PgmyT/image.png"
  },
  {
    id: 83,
    name: "Kion Visagie",
    classGroup: "12C",
    category: "Class of 2026",
    role: "Learner",
    quote: "Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes. — Jack Handey",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/XYB1Zddc/image.png"
  },
  {
    id: 84,
    name: "Imaad Udeen Voegt",
    classGroup: "12B",
    category: "Class of 2026",
    role: "Learner",
    quote: "Always forgive your enemies; nothing annoys them so much. — Oscar Wilde",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    photo: "https://i.postimg.cc/fknZGDhx/image.png"
  },
  {
    id: 85,
    name: "Kendall Williams",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "The trouble with having an open mind, of course, is that people will insist on coming along and trying to put things in it. — Terry Pratchett",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    dob: "2008-02-20",
    photo: "https://i.postimg.cc/pV0VVG5j/Whats-App-Image-2026-11-23-at-16-52-23.jpg"
  },
  {
    id: 86,
    name: "Paris Williams",
    classGroup: "12A",
    category: "Class of 2026",
    role: "Learner",
    quote: "You're only as good as your last haircut. — Fran Lebowitzs",
    subject: "Grade 12",
    plans: "Class of 2026",
    superlative: "Windermere Class of 2026",
    dob: "2008-01-15",
    photo: "assets/learners/paris-williams.jpg"
  }
];

const seniorsGrid = document.getElementById("seniorsGrid");
const searchInput = document.getElementById("searchInput");
const filterPills = document.getElementById("filterPills");
const modal = document.getElementById("learnerModal");
const closeModalBtn = document.getElementById("closeModal");

let activeCategory = "all";

function renderLearners() {
  const query = searchInput.value.toLowerCase().trim();

const filtered = learners.filter((person) => {
  const matchesCategory =
    activeCategory === "all" ||
    (Array.isArray(person.category)
      ? person.category.includes(activeCategory)
      : person.category === activeCategory);

  const matchesSearch =
    person.name.toLowerCase().includes(query) ||
    person.quote.toLowerCase().includes(query) ||
    person.superlative.toLowerCase().includes(query);

  return matchesCategory && matchesSearch;
});

  seniorsGrid.innerHTML = filtered
    .map(
      (person, index) => `
      <article class="senior-card" data-index="${learners.indexOf(person)}">
        <img src="${person.photo}" alt="${person.name}" loading="lazy" />
        <div class="senior-card-body">
          <span class="badge-gold">${person.category}</span>
          <h4>${person.name}</h4>
          <p>“${person.quote}”</p>
        </div>
      </article>
    `
    )
    .join("");
}

// Filter pill clicks
filterPills.addEventListener("click", (e) => {
  if (!e.target.classList.contains("pill")) return;
  document.querySelectorAll(".pill").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  activeCategory = e.target.dataset.filter;
  renderLearners();
});

// Live search
searchInput.addEventListener("input", renderLearners);

// Open modal on card click
seniorsGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".senior-card");
  if (!card) return;
  const person = learners[card.dataset.index];

  document.getElementById("modalImg").src = person.photo;
  document.getElementById("modalRole").textContent = person.role;
  document.getElementById("modalName").textContent = person.name;
  document.getElementById("modalQuote").textContent = `“${person.quote}”`;
  document.getElementById("modalSubject").textContent = person.subject;
  document.getElementById("modalPlans").textContent = person.plans;
  document.getElementById("modalSuperlative").textContent = person.superlative;
  document.getElementById("modalDob").textContent = person.dob;
  modal.classList.add("open");
});

// Close modal
closeModalBtn.addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("open");
});

renderLearners();

const navbar = document.querySelector(".navbar");

function handleNavbarScroll() {
  if (!navbar) return;
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", handleNavbarScroll, { passive: true });
handleNavbarScroll();

// --- Messy Signature Wall & Drawing Pad ---
const messyBoard = document.getElementById("messyBoard");
const signModal = document.getElementById("signModal");
const openSignModalBtn = document.getElementById("openSignModal");
const closeSignModalBtn = document.getElementById("closeSignModal");
const signWallForm = document.getElementById("signWallForm");
const sigCanvas = document.getElementById("signatureCanvas");
const clearSigPadBtn = document.getElementById("clearSigPad");

if (sigCanvas && messyBoard) {
  const ctx = sigCanvas.getContext("2d");
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.strokeStyle = "#0C1D36";

  let drawing = false;
  let hasDrawn = false;

  const getPos = (e) => {
    const rect = sigCanvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * sigCanvas.width,
      y: ((clientY - rect.top) / rect.height) * sigCanvas.height
    };
  };

  const startDraw = (e) => {
    drawing = true;
    hasDrawn = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const moveDraw = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const endDraw = () => {
    drawing = false;
  };

  sigCanvas.addEventListener("mousedown", startDraw);
  sigCanvas.addEventListener("mousemove", moveDraw);
  window.addEventListener("mouseup", endDraw);

  sigCanvas.addEventListener("touchstart", startDraw, { passive: false });
  sigCanvas.addEventListener("touchmove", moveDraw, { passive: false });
  sigCanvas.addEventListener("touchend", endDraw);

  clearSigPadBtn.addEventListener("click", () => {
    ctx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
    hasDrawn = false;
  });

  openSignModalBtn.addEventListener("click", () => signModal.classList.add("open"));
  closeSignModalBtn.addEventListener("click", () => signModal.classList.remove("open"));
  signModal.addEventListener("click", (e) => {
    if (e.target === signModal) signModal.classList.remove("open");
  });

  function appendScrap({ name, quote, styleClass, rot, sigDataUrl }) {
    const div = document.createElement("div");
    div.className = `wall-scrap ${styleClass}`;
    div.style.setProperty("--rot", `${rot}deg`);

    const sigColorClass = styleClass === "scrap-navy" ? "sig-gold" : "sig-navy";
    const tapeHtml = Math.random() > 0.35 ? `<span class="tape"></span>` : "";
    const sigHtml = sigDataUrl
      ? `<img src="${sigDataUrl}" alt="${name} signature" class="drawn-sig-img" /><div class="scrap-sig ${sigColorClass}">— ${name}</div>`
      : `<div class="scrap-sig ${sigColorClass}">${name} 👑</div>`;

    div.innerHTML = `${tapeHtml}<p class="scrap-quote">“${quote}”</p>${sigHtml}`;
    messyBoard.prepend(div);
  }

  // Load saved signatures from browser storage
  const savedNotes = JSON.parse(localStorage.getItem("windermere_wall_2026") || "[]");
  savedNotes.forEach(appendScrap);

  signWallForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("signerName").value.trim();
    const quote = document.getElementById("signerQuote").value.trim();
    const styleClass = document.getElementById("scrapStyle").value;
    const rot = (Math.random() * 11 - 5.5).toFixed(1); // Random tilt between -5.5deg and +5.5deg
    const sigDataUrl = hasDrawn ? sigCanvas.toDataURL("image/png") : "";

    const newEntry = { name, quote, styleClass, rot, sigDataUrl };
    appendScrap(newEntry);

    savedNotes.push(newEntry);
    localStorage.setItem("windermere_wall_2026", JSON.stringify(savedNotes));

    signWallForm.reset();
    ctx.clearRect(0, 0, sigCanvas.width, sigCanvas.height);
    hasDrawn = false;
    signModal.classList.remove("open");
  });
}

const grade12Teachers = [
  {
    name: "Mrs Dyantyi",
    subject: "isiXhosa",
    role: "Grade Head",
    photo: "https://i.postimg.cc/FKbYpsMY/Whats-App-Image-2026-11-24-at-19-19-47.jpg",
    quote: "To the Class of 2026. Matric is not the end of your story; it is the first real proof that you can set a massive goal and conquer it. ~Mrs Dyantyi"
  },
  {
    name: "Ms Bam",
    subject: "Computer Applications Technology",
    role: "Prefect Advisor",
    photo: "https://i.postimg.cc/pLYctK8F/Whats-App-Image-2026-11-24-at-18-04-25.jpg",
    quote: "To the class of 2026: “Success is not final,failure is not fatal:It is the courage to continue that counts. You didn't just study for grades. You studied for the life you want. Now go get that dreamMs Bam"
  },
  {
    name: "Ms Makwakwa",
    subject: "Tourism",
    role: "Teacher",
    photo: "https://i.postimg.cc/j5QSHgJx/Whats-App-Image-2026-11-24-at-18-37-26.jpg",
    quote: "Your next destination is greatness! Pack your dreams, leave your doubts behind and remember that success has no baggage limit! ~Miss Makay"
  },
  {
    name: "Ms Ntingiso",
    subject: "History",
    role: "Teacher",
    photo: "https://i.postimg.cc/wBBBXcQr/Whats-App-Image-2026-11-24-at-18-45-08.jpg",
    quote: "The past has taught you, the present has prepared you, and the future is yours to conquer. Now go out there and make history! ~Miss Ntingso"
  },
  {
    name: "Mrs Rass",
    subject: "Consumer Studies",
    role: "Teacher",
    photo: "https://i.postimg.cc/7PVcRh4b/Whats-App-Image-2026-11-24-at-19-41-28.jpg",
    quote: "Thank you for the laughter, the lessons, and the love you put into every dish. Go out there and cook up a beautiful future. I am so proud of you all. ~Mrs Rass"
  },
  {
    name: "Ms Khetsiwe",
    subject: "Business Studies",
    role: "Teacher",
    photo: "https://i.postimg.cc/j2d8T6Tr/Whats-App-Image-2026-11-24-at-19-19-55.jpg",
    quote: "I watched you grow, I survived your irritating days, and I loved you trough it all. Now look at you- finished! So proud of you now Go serve not even the sky is the limit. ~Miss Khetsiwe"
  },
  {
    name: "Mr Wilson",
    subject: "Afrikaans Eerste Addisionele Taal",
    role: "Onderwyser",
    photo: "https://i.postimg.cc/Bv01FwhC/Whats-App-Image-2026-11-24-at-20-20-26.jpg",
    quote: "Ek het nie net vir julle Afrikaans geleer nie. Julle het vir my geleer wat deursettingsvermoë is. As julle eendag vergeet wat ek geleer het, onthou net dit: Ek het altyd in julle geglo. ~Mnr Wilson"
  },
  {
    name: "Mr Petersen",
    subject: "Mathematical Literacy",
    role: "Acting Principal",
    photo: "https://i.postimg.cc/SNVyd1Nr/525555206-751058397471499-7341515098054922867-n.jpg",
    quote: "What goes best with a cup of coffee? Another cup. ~Henry Rollins"
  },
  {
    name: "Miss Damons",
    subject: "Life Orientation",
    role: "Teacher",
    photo: "https://i.postimg.cc/P5k43c0M/Whats-App-Image-2026-11-25-at-18-10-09.jpg",
    quote: "You didn't just study for grades. You studied for the life you want. Now go get that dream. ~Miss Damons"
  },
  {
    name: "Miss Thomas",
    subject: "Geography",
    role: "Teacher Liaison Officer",
    photo: "https://i.postimg.cc/wxLFXgGH/image.png",
    quote: "The happiness of your life depends upon the quality of your thoughts. ~Marcus Aurelius"
  },
  {
    name: "Miss Williams",
    subject: "Life ",
    role: "Secretary",
    photo: "https://i.postimg.cc/bwDtZm9q/image.png",
    quote: "Your journey starts now! A new chapter filled with opportunities, challenges and exciting possibilities awaits you.Believe in yourself, work hard, stay focused and never stop chasing your dreams.Remember, this is not the end but the beginning of something great. Let God guide your steps and trust Him with your future.Go out there and make your dreams a reality. The future is yours!Wishing you all the best!. ~Miss Williams"
  },
  {
    name: "Miss Van de Berg",
    subject: "Life",
    role: "Student Guidance",
    photo: "https://i.postimg.cc/jSXz8jHW/Whats-App-Image-2026-11-25-at-17-12-35.jpg",
    quote: "Psalm 126:5 Those who sow with tears will reap with songs of joy. ~Miss Van de Berg"
  }
];

// Fallback initials avatar if a photo isn't uploaded yet
function getFallbackAvatar(name) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'>
    <rect width='100%' height='100%' fill='#0b1f44'/>
    <text x='50%' y='52%' dominant-baseline='middle' text-anchor='middle'
      fill='#f5b700' font-family='sans-serif' font-size='110' font-weight='700'>${initials}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const teachersGrid = document.getElementById("teachers-grid");
if (teachersGrid) {
  teachersGrid.innerHTML = grade12Teachers
    .map(
      (t) => `
      <article class="teacher-card">
        <div class="teacher-photo-frame">
          <img
            src="${t.photo}"
            alt="Portrait of ${t.name}"
            class="teacher-photo"
            loading="lazy"
            onerror="this.onerror=null; this.src='${getFallbackAvatar(t.name)}';"
          />
          <span class="teacher-badge">${t.subject}</span>
        </div>
        <div class="teacher-body">
          <h3 class="teacher-name">${t.name}</h3>
          <p class="teacher-role">${t.role}</p>
          <blockquote class="teacher-quote">“${t.quote}”</blockquote>
        </div>
      </article>
    `
    )
    .join("");
}