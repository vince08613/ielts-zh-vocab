/* IELTS Speaking Question Bank — Jan–Apr 2027 (16 Part 1 topics, 30 Part 2 cue cards, 8 Part 3 questions/card + 9 standalone Part 3 topics).
   UMD compatible: works in browser (window.SPEAKING_JAN27 & window.VocabApp.speakingJan27) and Node (module.exports). */
(function (root, factory) {
  const api = factory()
  if (typeof module === 'object' && module.exports) {
    module.exports = api
  } else {
    root.SPEAKING_JAN27 = api
    root.VocabApp = root.VocabApp || {}
    root.VocabApp.speakingJan27 = api
  }
})(typeof self !== 'undefined' ? self : this, () => {
  'use strict'

  const CATEGORIES = [
  {
    "key": "person",
    "zh": "人物"
  },
  {
    "key": "place",
    "zh": "地点"
  },
  {
    "key": "object",
    "zh": "物品"
  },
  {
    "key": "event",
    "zh": "事件"
  },
  {
    "key": "experience",
    "zh": "经历"
  }
]

  const PART1_TOPICS = [
  {
    "id": "jan27-p1-01",
    "season": "jan27",
    "topic": "Work or Studies",
    "zh": "工作或学习",
    "questions": [
      {
        "q": "Do you work or are you a student?",
        "question": "Do you work or are you a student?",
        "answer": "I'm currently working full-time as a product analyst at a mid-sized tech company. I graduated a couple of years ago, and my day-to-day role involves looking at user behaviour data and helping the design team decide which features to improve next.",
        "points": [
          "State your current role or major directly",
          "Add one concrete detail about what your day involves"
        ]
      },
      {
        "q": "Why did you choose this job or subject?",
        "question": "Why did you choose this job or subject?",
        "answer": "Honestly, I picked it because it sits right between numbers and people. I've always enjoyed spotting patterns in spreadsheets, yet I didn't want a role where I never talk to anyone, so translating data into practical product decisions felt like a natural fit.",
        "points": [
          "Give a genuine personal reason rather than a cliché",
          "Connect your interest to a real part of the work"
        ]
      },
      {
        "q": "What do you find most challenging about your daily work or studies?",
        "question": "What do you find most challenging about your daily work or studies?",
        "answer": "Probably juggling competing deadlines when two teams ask for reports in the same week. It's easy to get pulled into urgent small requests and lose sight of bigger projects, so I've had to get much stricter about blocking out quiet focus time.",
        "points": [
          "Name one realistic challenge",
          "Mention how you handle or adapt to it"
        ]
      },
      {
        "q": "Would you like to change your job or major in the future?",
        "question": "Would you like to change your job or major in the future?",
        "answer": "Not in the immediate future, since I'm still learning a lot from my current team. Down the line, though, I'd love to move into a more strategic product role where I can shape long-term direction rather than only reviewing past numbers.",
        "points": [
          "Answer directly for the short term",
          "Mention a natural next step for the long term"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-02",
    "season": "jan27",
    "topic": "Hometown",
    "zh": "家乡",
    "questions": [
      {
        "q": "Where is your hometown, and what is it like?",
        "question": "Where is your hometown, and what is it like?",
        "answer": "I grew up in a lively coastal city in eastern China. It's a nice mix of modern high-rises and older tree-lined streets, and because it sits right by the sea, the pace of life feels a bit more relaxed than in bigger inland metropolises.",
        "points": [
          "Mention the location and size briefly",
          "Highlight one or two distinctive features"
        ]
      },
      {
        "q": "What do you like most about living there?",
        "question": "What do you like most about living there?",
        "answer": "Definitely the food and the sea breeze in the evening. Whenever I go back, my favourite thing is grabbing fresh seafood near the harbour and strolling along the waterfront promenade while the sun goes down.",
        "points": [
          "Pick one specific local highlight",
          "Paint a quick everyday scene"
        ]
      },
      {
        "q": "Has your hometown changed much since you were a child?",
        "question": "Has your hometown changed much since you were a child?",
        "answer": "Quite a lot, actually. When I was in primary school, getting across town meant sitting on slow buses, whereas now there are several metro lines, new shopping districts, and far more cafés and parks than there used to be.",
        "points": [
          "Contrast a clear past detail with the present",
          "Mention transport, buildings, or lifestyle shifts"
        ]
      },
      {
        "q": "Is your hometown a good place for young people to live?",
        "question": "Is your hometown a good place for young people to live?",
        "answer": "It depends on what they're looking for. If someone wants an affordable flat, clean air, and a balanced lifestyle, it's brilliant; however, people chasing niche finance or tech careers still tend to move to larger hubs first.",
        "points": [
          "Give a balanced it-depends answer",
          "Compare lifestyle perks with career opportunities"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-03",
    "season": "jan27",
    "topic": "Home & Accommodation",
    "zh": "住所与居住环境",
    "questions": [
      {
        "q": "Do you live in a house or an apartment?",
        "question": "Do you live in a house or an apartment?",
        "answer": "I live in a compact two-bedroom apartment on the twelfth floor of a modern residential complex. It's nothing fancy, but it gets loads of morning sunlight and sits just five minutes from the nearest subway station.",
        "points": [
          "State the type of housing clearly",
          "Add one practical detail like light or location"
        ]
      },
      {
        "q": "Which room in your home do you spend the most time in?",
        "question": "Which room in your home do you spend the most time in?",
        "answer": "Definitely the living room, because I've set up a small wooden desk right by the balcony window. I read, answer emails, and wind down with a cup of tea there, so it basically doubles as my study and chill-out corner.",
        "points": [
          "Name the room directly",
          "Explain what activities you do there"
        ]
      },
      {
        "q": "What would you like to change about the place where you live?",
        "question": "What would you like to change about the place where you live?",
        "answer": "If I could change one thing, I'd love a slightly bigger kitchen with more counter space. Right now, chopping vegetables and plating dishes at the same time feels like a puzzle whenever friends come over for dinner.",
        "points": [
          "Identify one realistic drawback",
          "Explain how fixing it would improve daily life"
        ]
      },
      {
        "q": "What kind of home would you like to live in in the future?",
        "question": "What kind of home would you like to live in in the future?",
        "answer": "Ideally, a bright apartment with a proper balcony big enough for potted herbs and a small table. I don't need a massive house to clean, just good soundproofing, natural light, and a quiet park within walking distance.",
        "points": [
          "Describe 2-3 practical features you value",
          "Explain why they suit your lifestyle"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-04",
    "season": "jan27",
    "topic": "Morning Routine",
    "zh": "早晨作息",
    "questions": [
      {
        "q": "Are you a morning person or a night owl?",
        "question": "Are you a morning person or a night owl?",
        "answer": "I've gradually turned into a morning person over the past couple of years. I used to stay up past midnight scrolling on my phone, yet I've realised my brain is far sharper between eight and eleven in the morning.",
        "points": [
          "State your preference clearly",
          "Compare how your focus feels at different times"
        ]
      },
      {
        "q": "What is the first thing you usually do after waking up?",
        "question": "What is the first thing you usually do after waking up?",
        "answer": "I try to drink a tall glass of warm water and open the curtains before checking any messages. Letting daylight in wakes me up far more gently than staring straight at a bright phone screen.",
        "points": [
          "Describe a specific first habit",
          "Explain why it helps you start the day"
        ]
      },
      {
        "q": "Is your morning routine different at weekends?",
        "question": "Is your morning routine different at weekends?",
        "answer": "Oh, completely. On weekdays everything runs on a tight twenty-minute schedule, whereas on Saturdays I sleep in for an extra hour, brew a proper pot of coffee, and take my time making eggs and toast.",
        "points": [
          "Contrast weekday pace with weekend pace",
          "Mention one relaxing weekend detail"
        ]
      },
      {
        "q": "Do you think having a regular morning routine is important?",
        "question": "Do you think having a regular morning routine is important?",
        "answer": "Yes, I think it removes a lot of unnecessary decision fatigue early in the day. When you follow a simple, predictable sequence, you arrive at work or class feeling settled instead of frantic.",
        "points": [
          "Give a clear yes/no stance",
          "Link routine to calmer mood or better focus"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-05",
    "season": "jan27",
    "topic": "Coffee & Tea",
    "zh": "咖啡与茶",
    "questions": [
      {
        "q": "Do you prefer drinking coffee or tea?",
        "question": "Do you prefer drinking coffee or tea?",
        "answer": "I actually enjoy both, depending on the time of day. I rely on a strong black coffee in the morning to get going, while in the afternoon I switch to light oolong or jasmine tea so I can still sleep properly at night.",
        "points": [
          "Show a realistic preference by time of day",
          "Mention specific types like oolong or black coffee"
        ]
      },
      {
        "q": "When did you start drinking coffee or tea regularly?",
        "question": "When did you start drinking coffee or tea regularly?",
        "answer": "Tea was always on the table at home when I was growing up, since my dad brews green tea every evening. Coffee came much later during university exam weeks when I needed something to keep me awake in the library.",
        "points": [
          "Give a brief timeline from family or university",
          "Connect each drink to a real memory"
        ]
      },
      {
        "q": "Do you usually offer tea or coffee to guests at your home?",
        "question": "Do you usually offer tea or coffee to guests at your home?",
        "answer": "Yes, it's almost automatic in our culture. I usually keep a tin of good loose-leaf tea and some drip coffee bags in the cupboard so visitors can pick whichever they feel like without any fuss.",
        "points": [
          "Connect offering drinks to hospitality",
          "Mention keeping options handy for guests"
        ]
      },
      {
        "q": "Why do you think cafés have become so popular in recent years?",
        "question": "Why do you think cafés have become so popular in recent years?",
        "answer": "I think people aren't just buying a drink; they're paying for a comfortable third space outside work and home. Good lighting, steady Wi-Fi, and a relaxed buzz make cafés ideal for catching up with friends or getting through emails.",
        "points": [
          "Explain the social and workspace role of cafés",
          "Mention atmosphere alongside convenience"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-06",
    "season": "jan27",
    "topic": "Walking & Parks",
    "zh": "散步与公园",
    "questions": [
      {
        "q": "Do you like going for walks?",
        "question": "Do you like going for walks?",
        "answer": "I love walking, especially after dinner when the air cools down. It's the easiest way for me to digest a meal, stretch my legs after sitting at a desk all day, and clear my head without needing any special gear.",
        "points": [
          "State when you like walking",
          "Mention both physical and mental benefits"
        ]
      },
      {
        "q": "Where do you usually go for a walk?",
        "question": "Where do you usually go for a walk?",
        "answer": "There's a riverside footpath about ten minutes from my flat that's lined with willow trees. I prefer it over busy main roads because there's no traffic noise, and you always see neighbours jogging or walking their dogs.",
        "points": [
          "Describe a specific local route",
          "Explain why you prefer it to busier streets"
        ]
      },
      {
        "q": "Do you think people walk less now than they did in the past?",
        "question": "Do you think people walk less now than they did in the past?",
        "answer": "Probably, yes. Between ride-hailing apps, electric scooters, and doorstep food delivery, it's very easy to get through an entire weekend without walking more than a few hundred metres unless you make a deliberate effort.",
        "points": [
          "Point to modern conveniences like delivery and rideshares",
          "Note that walking now takes conscious effort"
        ]
      },
      {
        "q": "Would you like to see more parks in your city?",
        "question": "Would you like to see more parks in your city?",
        "answer": "Definitely, particularly small pocket parks tucked between residential blocks. You don't always have time to travel to a huge botanical garden, so having a few benches and shady trees nearby makes everyday city life far pleasanter.",
        "points": [
          "Highlight small accessible neighbourhood parks",
          "Explain why proximity matters for daily use"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-07",
    "season": "jan27",
    "topic": "Reading & Podcasts",
    "zh": "阅读与播客",
    "questions": [
      {
        "q": "Do you prefer reading books or listening to podcasts?",
        "question": "Do you prefer reading books or listening to podcasts?",
        "answer": "I use them for different moments. Podcasts are unbeatable when I'm commuting or washing dishes because my hands are busy, whereas before bed I much prefer a printed book to slow my thoughts down.",
        "points": [
          "Distinguish by situation or time of day",
          "Explain the practical advantage of each format"
        ]
      },
      {
        "q": "What kinds of topics do you enjoy reading or listening about?",
        "question": "What kinds of topics do you enjoy reading or listening about?",
        "answer": "I gravitate toward narrative non-fiction, especially stories about history, urban design, and everyday psychology. I like learning how things work in the real world without feeling like I'm slogging through a dry textbook.",
        "points": [
          "Name 2-3 specific genres or topics",
          "Explain what makes them engaging"
        ]
      },
      {
        "q": "Did you read a lot when you were a child?",
        "question": "Did you read a lot when you were a child?",
        "answer": "Yes, I was a bit of a bookworm. My mum used to take me to the district library every Saturday afternoon, and I'd come home with a stack of adventure novels and illustrated encyclopaedias that kept me busy all week.",
        "points": [
          "Share a brief childhood reading memory",
          "Mention what kinds of books you enjoyed"
        ]
      },
      {
        "q": "Do you think printed books will eventually disappear?",
        "question": "Do you think printed books will eventually disappear?",
        "answer": "I doubt they'll vanish completely. E-readers are undeniably handy for travelling, yet plenty of readers still love the feel of paper, flipping back through chapters, and seeing a row of favourite books on a shelf.",
        "points": [
          "Acknowledge the convenience of digital formats",
          "Explain the lasting tactile appeal of print"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-08",
    "season": "jan27",
    "topic": "Weather & Seasons",
    "zh": "天气与季节",
    "questions": [
      {
        "q": "What is your favourite season of the year?",
        "question": "What is your favourite season of the year?",
        "answer": "Autumn, hands down. After months of sticky summer humidity, those crisp October afternoons with clear blue skies and golden leaves feel like a huge relief, and it's the best weather for wearing a light jacket and walking outdoors.",
        "points": [
          "Name your favourite season directly",
          "Describe the temperature, scenery, and activities"
        ]
      },
      {
        "q": "Does the weather affect your mood?",
        "question": "Does the weather affect your mood?",
        "answer": "More than I'd like to admit. A stretch of grey, drizzly days definitely makes me feel sluggish and less keen to leave the house, whereas a bright sunny morning lifts my energy almost instantly.",
        "points": [
          "Be honest about how weather shifts your energy",
          "Contrast gloomy weather with sunny days"
        ]
      },
      {
        "q": "Do you check the weather forecast every day?",
        "question": "Do you check the weather forecast every day?",
        "answer": "Usually yes, right while I'm brushing my teeth. It only takes five seconds on my phone, and it saves me from getting caught in a sudden afternoon downpour without an umbrella or wearing the wrong coat.",
        "points": [
          "Mention when and how you check it",
          "Give a practical reason like dressing or carrying an umbrella"
        ]
      },
      {
        "q": "What do you like doing on rainy days?",
        "question": "What do you like doing on rainy days?",
        "answer": "A rainy weekend is my favourite excuse to stay indoors guilt-free. I like simmering a pot of soup, catching up on a film I've been meaning to watch, and listening to the rain tap against the window.",
        "points": [
          "Describe one or two cosy indoor activities",
          "Convey the relaxed atmosphere"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-09",
    "season": "jan27",
    "topic": "Public Transport",
    "zh": "公共交通",
    "questions": [
      {
        "q": "What kind of public transport do you use most often?",
        "question": "What kind of public transport do you use most often?",
        "answer": "I take the metro almost every weekday. It's clean, punctual, and completely immune to rush-hour traffic jams, so I can predict my arrival time down to the minute.",
        "points": [
          "Name your main mode of transport",
          "Give 2-3 practical reasons such as punctuality"
        ]
      },
      {
        "q": "What do you usually do while travelling on public transport?",
        "question": "What do you usually do while travelling on public transport?",
        "answer": "I put on noise-cancelling earphones and listen to an English podcast or review flashcards on my phone. Turning a forty-minute commute into quiet learning time makes the ride go by much faster.",
        "points": [
          "Mention a specific commuting habit",
          "Explain how it makes the trip more enjoyable or productive"
        ]
      },
      {
        "q": "Is there anything you dislike about public transport in your city?",
        "question": "Is there anything you dislike about public transport in your city?",
        "answer": "Mainly the morning crush between eight and nine. Even though trains arrive every two or three minutes, carriages still get packed shoulder to shoulder, which can feel draining before the workday has even started.",
        "points": [
          "Point to a realistic annoyance like peak-hour crowding",
          "Keep the tone balanced and factual"
        ]
      },
      {
        "q": "Do you think more people should use public transport instead of driving?",
        "question": "Do you think more people should use public transport instead of driving?",
        "answer": "Yes, especially for inner-city commutes where parking is scarce and congestion is heavy. Of course, people will only switch willingly if buses and trains stay affordable, clean, and well connected to residential areas.",
        "points": [
          "State your stance with a practical condition",
          "Mention congestion, parking, and convenience"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-10",
    "season": "jan27",
    "topic": "Cooking & Home Meals",
    "zh": "烹饪与家常菜",
    "questions": [
      {
        "q": "Do you enjoy cooking at home?",
        "question": "Do you enjoy cooking at home?",
        "answer": "I do, as long as I'm not rushing home exhausted at nine at night. On relaxed evenings or weekends, chopping fresh ingredients and trying out a simple stir-fry feels surprisingly therapeutic.",
        "points": [
          "Add a natural condition like having enough time",
          "Describe how cooking makes you feel"
        ]
      },
      {
        "q": "Who taught you how to cook?",
        "question": "Who taught you how to cook?",
        "answer": "Mostly my mum, who used to let me help wash vegetables and season dishes when I was a teenager. Later, once I moved into my own place, I picked up plenty of quick weekday recipes from short cooking videos.",
        "points": [
          "Credit a family member for the basics",
          "Mention learning newer dishes independently"
        ]
      },
      {
        "q": "What kind of meal do you cook most often?",
        "question": "What kind of meal do you cook most often?",
        "answer": "Quick one-pan dishes like tomato and egg over rice or garlic broccoli with pan-seared chicken. They take under twenty minutes from start to finish and leave hardly any washing-up afterwards.",
        "points": [
          "Give 1-2 concrete everyday dishes",
          "Mention speed and easy clean-up"
        ]
      },
      {
        "q": "Do you think children should learn basic cooking skills at school?",
        "question": "Do you think children should learn basic cooking skills at school?",
        "answer": "Absolutely. Knowing how to prepare a couple of nutritious meals is a basic life skill, and learning it young helps kids understand what actually goes into their food rather than relying on processed snacks.",
        "points": [
          "Frame cooking as an essential life skill",
          "Link it to healthier eating habits"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-11",
    "season": "jan27",
    "topic": "Photography",
    "zh": "摄影与拍照",
    "questions": [
      {
        "q": "Do you like taking photographs?",
        "question": "Do you like taking photographs?",
        "answer": "Yes, I'm not a professional by any means, yet I love snapping quick photos on my phone whenever I spot interesting light, street food, or funny moments with friends. It's like keeping a visual diary.",
        "points": [
          "Clarify your casual or hobbyist level",
          "Mention what kinds of moments you capture"
        ]
      },
      {
        "q": "Do you prefer taking photos of people or scenery?",
        "question": "Do you prefer taking photos of people or scenery?",
        "answer": "Probably candid shots of people, honestly. Landscapes look impressive at the time, yet years later the photos I actually smile at are the ones showing friends laughing over dinner or caught off guard on a trip.",
        "points": [
          "State your preference clearly",
          "Explain the emotional value of candid human moments"
        ]
      },
      {
        "q": "What do you usually do with the photos you take?",
        "question": "What do you usually do with the photos you take?",
        "answer": "Most of them stay backed up in the cloud, though I share the best ones in our family group chat. Once a year, I also pick about twenty favourites and print them out as small postcards for my desk.",
        "points": [
          "Mention both digital storage and sharing",
          "Add a personal habit like printing favourites"
        ]
      },
      {
        "q": "Would you like to take a photography class in the future?",
        "question": "Would you like to take a photography class in the future?",
        "answer": "I'd quite like to take a short weekend workshop on composition and lighting. Modern phone cameras are already clever, so learning how to frame a shot properly would make a bigger difference than buying pricey gear.",
        "points": [
          "Focus on practical skills like framing and lighting",
          "Contrast skill with expensive equipment"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-12",
    "season": "jan27",
    "topic": "Music & Live Shows",
    "zh": "音乐与现场演出",
    "questions": [
      {
        "q": "What kind of music do you usually listen to?",
        "question": "What kind of music do you usually listen to?",
        "answer": "My taste is fairly varied, though I lean toward indie folk and acoustic pop when I'm working, because the mellow tempo helps me focus. When I'm jogging, though, I switch to upbeat electronic tracks for extra energy.",
        "points": [
          "Match music genres to different moods or tasks",
          "Avoid saying just pop without detail"
        ]
      },
      {
        "q": "When do you usually listen to music?",
        "question": "When do you usually listen to music?",
        "answer": "Pretty much every day during my commute, while tidying my flat, and sometimes while cooking dinner. Having a familiar playlist running in the background instantly makes routine chores feel less tedious.",
        "points": [
          "List 2-3 everyday moments",
          "Explain how music improves routine tasks"
        ]
      },
      {
        "q": "Have you ever learned to play a musical instrument?",
        "question": "Have you ever learned to play a musical instrument?",
        "answer": "I tried learning acoustic guitar for a few months at university. I managed to strum a handful of simple songs, though I stopped practising once work got busy, and I'd love to pick it up again someday.",
        "points": [
          "Share a brief, honest experience",
          "Mention what you achieved or want to revisit"
        ]
      },
      {
        "q": "Do you prefer listening to recorded music or going to live concerts?",
        "question": "Do you prefer listening to recorded music or going to live concerts?",
        "answer": "For everyday listening, streaming is obviously far more convenient and affordable. Still, nothing matches the buzz of a live show—hearing the crowd sing along and feeling the energy in the room is a completely different experience.",
        "points": [
          "Compare convenience with live atmosphere",
          "Highlight the shared energy of a crowd"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-13",
    "season": "jan27",
    "topic": "Weekends & Free Time",
    "zh": "周末与闲暇时间",
    "questions": [
      {
        "q": "How do you usually spend your weekends?",
        "question": "How do you usually spend your weekends?",
        "answer": "I try to split my weekend into one social day and one quiet day. On Saturdays I'll meet a friend for brunch or visit an exhibition, while Sunday is reserved for laundry, grocery shopping, and resting up for Monday.",
        "points": [
          "Show a realistic balance between social time and rest",
          "Give concrete weekend examples"
        ]
      },
      {
        "q": "Do you usually plan your weekends in advance or decide at the last minute?",
        "question": "Do you usually plan your weekends in advance or decide at the last minute?",
        "answer": "A bit of both. If I'm meeting friends at a popular restaurant or seeing a show, I'll book ahead by Thursday; otherwise, I like leaving Sunday completely open so I can go with whatever mood I wake up in.",
        "points": [
          "Distinguish social bookings from free personal time",
          "Explain why flexibility feels refreshing"
        ]
      },
      {
        "q": "Do you think people work too much and have too little free time nowadays?",
        "question": "Do you think people work too much and have too little free time nowadays?",
        "answer": "In many big cities, yes, especially because smartphones blur the line between office hours and personal time. Even when people aren't physically at their desks, answering late-night work messages stops them from truly switching off.",
        "points": [
          "Mention blurred work-life boundaries via phones",
          "Explain why mental rest matters"
        ]
      },
      {
        "q": "What did you do last weekend?",
        "question": "What did you do last weekend?",
        "answer": "Last Saturday I cycled over to a neighbourhood farmers' market in the morning and cooked a big lunch with my sister. On Sunday afternoon it poured with rain, so I stayed on the sofa finishing a novel I'd started weeks ago.",
        "points": [
          "Use natural past simple verbs accurately",
          "Keep the mini-story specific and vivid"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-14",
    "season": "jan27",
    "topic": "Apps & Digital Tools",
    "zh": "手机应用与数字工具",
    "questions": [
      {
        "q": "Which apps do you use most frequently on your phone?",
        "question": "Which apps do you use most frequently on your phone?",
        "answer": "Aside from messaging and maps, I use a simple notes app and a podcast player every single day. The notes app keeps my shopping lists and random ideas in one place so I don't forget them five minutes later.",
        "points": [
          "Name 2-3 practical everyday apps",
          "Explain the concrete problem they solve"
        ]
      },
      {
        "q": "Have you recently downloaded any useful new app?",
        "question": "Have you recently downloaded any useful new app?",
        "answer": "Yes, about a month ago I installed a plant-care app that reminds me when to water my balcony herbs. I used to either drown them or forget them for two weeks, so having gentle reminders has actually kept them alive.",
        "points": [
          "Describe one recent download briefly",
          "Share a light, relatable outcome"
        ]
      },
      {
        "q": "Do you ever try to limit your screen time?",
        "question": "Do you ever try to limit your screen time?",
        "answer": "I do, because it's frighteningly easy to lose an hour scrolling short videos without noticing. I've set a daily timer on social media apps and I leave my phone charging on a shelf outside the bedroom at night.",
        "points": [
          "Acknowledge how easy mindless scrolling is",
          "Give 1-2 concrete habits you use to cut back"
        ]
      },
      {
        "q": "What kind of app would you like to see invented in the future?",
        "question": "What kind of app would you like to see invented in the future?",
        "answer": "I'd love a reliable local map app that shows real-time crowd levels in cafés, parks, and libraries. It would save so much time when you just want a quiet table on a busy Saturday afternoon.",
        "points": [
          "Suggest one practical everyday idea",
          "Explain clearly why it would be useful"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-15",
    "season": "jan27",
    "topic": "Shopping & Second-Hand Goods",
    "zh": "购物与二手好物",
    "questions": [
      {
        "q": "Do you prefer shopping online or in physical stores?",
        "question": "Do you prefer shopping online or in physical stores?",
        "answer": "It really depends on what I'm buying. For everyday household supplies or books, online shopping is quick and easy to compare; however, for shoes, jackets, or fresh produce, I much prefer seeing and trying things in person.",
        "points": [
          "Split your preference by product type",
          "Contrast convenience with trying things in person"
        ]
      },
      {
        "q": "Have you ever bought anything second-hand?",
        "question": "Have you ever bought anything second-hand?",
        "answer": "Yes, quite a few times—mostly out-of-print books and a sturdy solid-wood desk chair I found on a local resale platform. You can often get much better craftsmanship for half the price if you're willing to look around patiently.",
        "points": [
          "Give 1-2 specific pre-owned items",
          "Highlight value and quality"
        ]
      },
      {
        "q": "Do you think people buy too many things they do not really need?",
        "question": "Do you think people buy too many things they do not really need?",
        "answer": "Definitely. Flash sales and targeted ads make impulse buying effortless, and a lot of gadgets or trendy clothes end up sitting untouched in a cupboard within a month.",
        "points": [
          "Point to flash sales and impulse buying",
          "Give a relatable everyday consequence"
        ]
      },
      {
        "q": "How do you usually decide whether something is worth buying?",
        "question": "How do you usually decide whether something is worth buying?",
        "answer": "For anything pricier than a meal, I follow a simple forty-eight-hour rule: I leave it in my basket for two days. If I'm still thinking about how I'll use it after that, I buy it; half the time, the urge just fades away.",
        "points": [
          "Share a practical decision rule",
          "Explain how it prevents regret"
        ]
      }
    ]
  },
  {
    "id": "jan27-p1-16",
    "season": "jan27",
    "topic": "Learning New Skills",
    "zh": "学习新技能",
    "questions": [
      {
        "q": "What new skill have you learned recently?",
        "question": "What new skill have you learned recently?",
        "answer": "Over the past few months I've been learning how to edit short travel videos cleanly. I'm still a beginner, yet figuring out how to trim clips and match simple background music has been surprisingly fun.",
        "points": [
          "Name one concrete recent skill",
          "Mention your progress honestly"
        ]
      },
      {
        "q": "Do you prefer learning a new skill on your own or with a teacher?",
        "question": "Do you prefer learning a new skill on your own or with a teacher?",
        "answer": "For software or cooking, self-paced online tutorials work great because I can pause and replay steps. For physical skills like swimming or speaking a language, though, having a teacher correct small mistakes early saves months of frustration.",
        "points": [
          "Contrast self-study with guided instruction",
          "Explain when live feedback matters most"
        ]
      },
      {
        "q": "What skill would you really like to learn in the next few years?",
        "question": "What skill would you really like to learn in the next few years?",
        "answer": "I'd love to learn basic conversational Spanish before taking a longer trip abroad. Even knowing enough to order food, ask for directions, and chat with locals makes travelling feel far warmer and more personal.",
        "points": [
          "Pick one clear future skill",
          "Tie it to a concrete personal goal"
        ]
      },
      {
        "q": "Why do some adults find it hard to pick up new skills?",
        "question": "Why do some adults find it hard to pick up new skills?",
        "answer": "Partly lack of free time after work, and partly fear of looking clumsy at the start. Children don't mind making silly mistakes in front of others, whereas adults often quit too early if they aren't instantly good at something.",
        "points": [
          "Combine time constraints with psychological hesitation",
          "Contrast adults with children"
        ]
      },
      {
        "q": "Do you think online courses are as effective as in-person classes?",
        "question": "Do you think online courses are as effective as in-person classes?",
        "answer": "They can be just as effective for self-motivated learners, because you can study from home at your own speed. That said, in-person classes still have an edge when it comes to staying accountable and asking spontaneous questions.",
        "points": [
          "Give a balanced comparison",
          "Highlight flexibility vs. accountability"
        ]
      }
    ]
  }
]

  const PART2_CARDS = [
  {
    "id": "jan27-p2-01",
    "season": "jan27",
    "category": "person",
    "categoryZh": "人物",
    "title": "Describe a person who encouraged you to develop a good habit",
    "topic": "Describe a person who encouraged you to develop a good habit",
    "zh": "鼓励你养成好习惯的人",
    "cueCard": {
      "prompt": "Describe a person who encouraged you to develop a good habit.",
      "bullets": [
        "who this person is",
        "what habit they encouraged you to build",
        "how they helped you stick with it",
        "and explain how this habit has changed your daily life"
      ]
    },
    "say": [
      "who this person is",
      "what habit they encouraged you to build",
      "how they helped you stick with it",
      "and explain how this habit has changed your daily life"
    ],
    "collocations": [
      {
        "phrase": "build a daily routine",
        "type": "v+n",
        "zh": "建立日常习惯",
        "example": "She helped me build a daily routine that actually felt manageable."
      },
      {
        "phrase": "start off small",
        "type": "v+adv",
        "zh": "从小处起步",
        "example": "Instead of aiming for an hour, I decided to start off small with ten minutes."
      },
      {
        "phrase": "stick with it",
        "type": "v+prep",
        "zh": "坚持下去",
        "example": "Having a buddy made it much easier to stick with it on rainy mornings."
      },
      {
        "phrase": "clear my head",
        "type": "v+n",
        "zh": "理清思绪",
        "example": "A brisk walk before breakfast really helps me clear my head."
      },
      {
        "phrase": "gentle nudge",
        "type": "adj+n",
        "zh": "温和的提醒与督促",
        "example": "All I needed was a gentle nudge rather than a strict lecture."
      },
      {
        "phrase": "lose momentum",
        "type": "v+n",
        "zh": "失去动力",
        "example": "I used to lose momentum after the first week of any new plan."
      },
      {
        "phrase": "keep track of",
        "type": "v+prep",
        "zh": "记录并跟进",
        "example": "We used a shared note to keep track of our weekly walks."
      },
      {
        "phrase": "make a noticeable difference",
        "type": "v+n",
        "zh": "带来明显改变",
        "example": "Getting twenty minutes of daylight has made a noticeable difference to my mood."
      },
      {
        "phrase": "second nature",
        "type": "adj+n",
        "zh": "习以为常的本能",
        "example": "After a couple of months, lacing up my trainers became second nature."
      }
    ],
    "sampleAnswer": "I'd like to talk about my older cousin, Lin, who got me into taking a short morning walk before I touch my laptop. Honestly, I used to roll out of bed, grab my phone straight away, and feel sluggish for the rest of the morning. Two winters ago, when Lin stayed at my place for a month, she noticed how drained I looked during breakfast. Instead of lecturing me about fitness, she just asked if I wanted to walk with her to the corner bakery for ten minutes. What really struck me was how she kept the bar low so I wouldn't lose momentum. Whenever I felt tempted to skip a cold morning, she gave me a gentle nudge by leaving my trainers by the door and texting a coffee emoji. We also started to keep track of our walks on a fridge calendar, which sounds silly, yet seeing a neat row of ticks kept me going. After she moved back to her own flat, I worried I might drop the habit, so we agreed to send each other a quick photo of the sky every weekday morning. Looking back, that tiny routine has made a noticeable difference. Stepping outside for fresh air helps me clear my head, and I sit down to work feeling far more alert. These days, it's completely second nature, and I even miss it when heavy rain forces me to stay indoors. I've even passed the idea on to a colleague who complained about feeling foggy every morning, and now she grabs a quick walk before logging in too. It's funny how one patient nudge from family can ripple outwards like that.",
    "phrases": [
      {
        "phrase": "got me into",
        "zh": "带动我喜欢上/开始做",
        "usage": "引出对方如何让你养成某个习惯"
      },
      {
        "phrase": "kept the bar low",
        "zh": "把起步门槛放低",
        "usage": "强调任务拆小、容易坚持"
      },
      {
        "phrase": "whenever I felt tempted to skip",
        "zh": "每当我想偷懒跳过时",
        "usage": "自然引出坚持过程中的小阻力"
      },
      {
        "phrase": "which sounds silly, yet",
        "zh": "听起来有点傻，但……",
        "usage": "口语自嘲过渡，让表达更真实"
      },
      {
        "phrase": "looking back",
        "zh": "回头来看",
        "usage": "总结习惯带来的长期变化"
      }
    ],
    "pitfalls": [
      {
        "wrong": "She let me develop a good habit.",
        "right": "She encouraged me to build a good habit.",
        "tip": "中文“让我养成”不要直译成 let me（有“允许”之意），用 encourage / help 更地道。"
      },
      {
        "wrong": "insist on walking every day",
        "right": "stick with my morning walk",
        "tip": "insist on 偏“固执要求”，表达“坚持习惯”用 stick with / keep up。"
      },
      {
        "wrong": "It gave me a big change.",
        "right": "It has made a noticeable difference to my routine.",
        "tip": "避免中式直译 give a big change，用 make a difference 更自然。"
      },
      {
        "wrong": "very healthy habit for my body health",
        "right": "a great habit for my physical and mental well-being",
        "tip": "body health 属中式冗余表达，直接说 health 或 well-being。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "roll out of bed",
        "focus": "linking",
        "guide": "roll_out_of bed",
        "tip": "roll 与 out、out 与 of 顺滑连读，of 弱读成 /əv/，整组一气呵成。"
      },
      {
        "target": "noticeable difference",
        "focus": "stress",
        "guide": "NO-tice-a-ble DIF-ference",
        "tip": "noticeable 重音落在第一音节 NO，中间不要拖成四个重拍；difference 重音也在第一音节。"
      },
      {
        "target": "keep track of",
        "focus": "weak-form",
        "guide": "KEEP TRACK əv",
        "tip": "实词 keep 和 track 重读，介词 of 轻读弱化为 /əv/，节奏更自然。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-01-1",
        "stage": "describe",
        "q": "What kinds of healthy habits are most common among young adults today?",
        "question": "What kinds of healthy habits are most common among young adults today?",
        "answer": "Tracking daily steps, getting regular sleep, and cooking simple lunches at home are all huge right now. A lot of young adults sit at desks all day, so even small routines like stretching between meetings or cutting back on late-night screen time feel like realistic ways to stay well.",
        "frame": "列举高频习惯 -> 结合久坐背景解释 -> 强调易坚持",
        "samplePoints": [
          "Tracking daily steps or sleep with a smartwatch so progress feels visible.",
          "Prepping simple lunches at home instead of relying on late-night takeaway.",
          "Setting screen-time limits before bed to wind down properly."
        ]
      },
      {
        "id": "jan27-p3-01-2",
        "stage": "reason",
        "q": "Why do so many people struggle to keep up a new habit after the first few weeks?",
        "question": "Why do so many people struggle to keep up a new habit after the first few weeks?",
        "answer": "Most people start too aggressively—promising to work out for an hour every single day—and burn out the moment a hectic week hits. Once the initial excitement fades, missing two days in a row often makes them feel they have failed and quit altogether.",
        "frame": "指出目标过高 -> 描述忙碌期断档心理 -> 总结放弃原因",
        "samplePoints": [
          "They set overly ambitious targets at the start and burn out quickly.",
          "Once the initial novelty wears off, a busy week easily breaks the streak.",
          "Without social accountability or a fixed cue, it is hard to stay consistent."
        ]
      },
      {
        "id": "jan27-p3-01-3",
        "stage": "reason",
        "q": "How does having a friend or family member involved make habit-building easier?",
        "question": "How does having a friend or family member involved make habit-building easier?",
        "answer": "Having someone alongside you adds light social accountability without feeling like a strict rule. On cold mornings when you would happily cancel on yourself, you rarely want to let a friend down, and chatting along the way makes the routine genuinely enjoyable.",
        "frame": "点出轻度社交约束 -> 对比独自放弃 vs 不愿爽约 -> 补充陪伴乐趣",
        "samplePoints": [
          "A partner adds light accountability, so you feel less tempted to skip.",
          "Shared routines turn a chore into a social catch-up you actually look forward to."
        ]
      },
      {
        "id": "jan27-p3-01-4",
        "stage": "compare",
        "q": "Is it easier for children or adults to pick up new routines?",
        "question": "Is it easier for children or adults to pick up new routines?",
        "answer": "Children usually pick up routines faster when parents build them into the daily schedule, because they do not have years of stubborn habits to undo. Adults understand the long-term benefits better, yet packed workdays and fatigue make consistency much tougher.",
        "frame": "对比儿童(可塑性强) vs 成人(动机明确但日程受限)",
        "samplePoints": [
          "Children adapt quickly when parents structure their day, because they have fewer ingrained habits.",
          "Adults have stronger self-awareness and clear motivation, yet packed schedules get in the way."
        ]
      },
      {
        "id": "jan27-p3-01-5",
        "stage": "speculate",
        "q": "Do you think habit-tracking apps will make people more disciplined in the future?",
        "question": "Do you think habit-tracking apps will make people more disciplined in the future?",
        "answer": "They are handy for spotting patterns and keeping a streak alive during the first month. Over the long run, though, phone reminders alone can turn into background noise unless the habit actually fits comfortably into someone's real lifestyle.",
        "frame": "肯定初期追踪作用 -> 转折指出提醒疲劳 -> 回归生活契合度",
        "samplePoints": [
          "They can help people spot patterns and stay motivated during the first month.",
          "Long term, though, notifications alone will not work unless the habit fits someone's real lifestyle."
        ]
      },
      {
        "id": "jan27-p3-01-6",
        "stage": "describe",
        "q": "How can workplaces encourage employees to maintain healthier daily routines?",
        "question": "How can workplaces encourage employees to maintain healthier daily routines?",
        "answer": "Simple adjustments go a long way, like offering flexible lunch breaks, standing desks, or quiet rooms for a short afternoon rest. Even more importantly, managers need to respect off-hours so staff can actually switch off and sleep properly.",
        "frame": "列举办公设施小改进 -> 升级到尊重下班时间的管理文化",
        "samplePoints": [
          "Flexible breaks and ergonomic setups.",
          "Respecting after-hours boundaries so employees can rest."
        ]
      },
      {
        "id": "jan27-p3-01-7",
        "stage": "compare",
        "q": "Is it harder to build a good new habit or to break an established bad habit?",
        "question": "Is it harder to build a good new habit or to break an established bad habit?",
        "answer": "Breaking a bad habit is usually tougher because it is often wired into how you cope with stress or boredom. With a new good habit you are starting from scratch, whereas an old bad habit keeps pulling you back automatically whenever you feel tired.",
        "frame": "直接给判断 -> 用情绪/压力触发机制解释旧习惯惯性",
        "samplePoints": [
          "Bad habits often serve as automatic stress relief.",
          "Replacing a bad habit with a better cue works better than pure willpower."
        ]
      },
      {
        "id": "jan27-p3-01-8",
        "stage": "speculate",
        "q": "Do you think schools will spend more time teaching practical lifestyle habits in the future?",
        "question": "Do you think schools will spend more time teaching practical lifestyle habits in the future?",
        "answer": "I hope so, because rising stress and screen fatigue among teenagers are hard to ignore. Alongside academic subjects, short workshops on sleep hygiene, basic nutrition, and managing attention could become a normal part of secondary education.",
        "frame": "结合青少年压力与屏幕疲劳背景 -> 预测具体生活课程融入校园",
        "samplePoints": [
          "Growing concern over teen sleep and screen time.",
          "Practical modules on nutrition, sleep, and focus management."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-02",
    "season": "jan27",
    "category": "person",
    "categoryZh": "人物",
    "title": "Describe a creative person whose work you admire",
    "topic": "Describe a creative person whose work you admire",
    "zh": "你欣赏其作品的有创造力的人",
    "cueCard": {
      "prompt": "Describe a creative person whose work you admire.",
      "bullets": [
        "who this person is",
        "what kind of creative work they do",
        "how you first came across their work",
        "and explain why you admire what they create"
      ]
    },
    "say": [
      "who this person is",
      "what kind of creative work they do",
      "how you first came across their work",
      "and explain why you admire what they create"
    ],
    "collocations": [
      {
        "phrase": "have an eye for detail",
        "type": "v+n",
        "zh": "对细节有敏锐眼光",
        "example": "He really has an eye for detail when it comes to everyday street scenes."
      },
      {
        "phrase": "breathe new life into",
        "type": "v+n",
        "zh": "为……注入新活力",
        "example": "Her illustrations breathe new life into forgotten local folk tales."
      },
      {
        "phrase": "distinctive style",
        "type": "adj+n",
        "zh": "鲜明的个人风格",
        "example": "You can recognise her distinctive style from across the room."
      },
      {
        "phrase": "draw inspiration from",
        "type": "v+n",
        "zh": "从……汲取灵感",
        "example": "She draws inspiration from handwritten shop signs and old bus tickets."
      },
      {
        "phrase": "come across",
        "type": "phrasal-v",
        "zh": "偶然发现",
        "example": "I came across her prints at a weekend craft fair last autumn."
      },
      {
        "phrase": "pay close attention to",
        "type": "v+n",
        "zh": "仔细留意",
        "example": "She pays close attention to how natural light hits brick walls."
      },
      {
        "phrase": "push creative boundaries",
        "type": "v+n",
        "zh": "突破创意边界",
        "example": "Even with simple ink pens, she manages to push creative boundaries."
      },
      {
        "phrase": "leave a lasting impression",
        "type": "v+n",
        "zh": "留下持久印象",
        "example": "That small exhibition left a lasting impression on everyone who visited."
      },
      {
        "phrase": "capture the atmosphere",
        "type": "v+n",
        "zh": "捕捉氛围感",
        "example": "A few warm colours are enough for her to capture the atmosphere of a rainy evening."
      }
    ],
    "sampleAnswer": "The creative person I really admire is a local illustrator named Mei Zhou, who paints watercolour scenes of ordinary neighbourhood life. I first came across her work about a year ago at a small weekend market near the river, where she had set up a tiny table covered with postcards and sketchbooks. What caught my eye straight away was her distinctive style. Rather than painting famous landmarks, she draws inspiration from corners most people walk straight past, like a noodle shop steaming at dawn or a cat curled up on a bicycle seat. She clearly has an eye for detail, because even the faded paint on an iron gate or a crooked shop sign looks full of warmth in her hands. I ended up chatting with her for ten minutes, and she told me she carries a pocket sketchbook everywhere so she can capture the atmosphere on the spot instead of working purely from photos. Honestly, what I admire most is how her art breathes new life into everyday places we usually take for granted. Seeing my own neighbourhood through her paintings actually changed how I walk to the subway; I started to pay close attention to small textures and colours I used to ignore. Her work isn't flashy or loud, yet it leaves a lasting impression because it feels deeply genuine and grounded. I still have two of her small prints framed right above my desk, and whenever a workday starts feeling repetitive, glancing up at that warm corner noodle shop reminds me to slow down and notice the quiet beauty right outside my own door.",
    "phrases": [
      {
        "phrase": "what caught my eye straight away",
        "zh": "第一时间吸引我目光的是",
        "usage": "自然引出作品最突出的亮点"
      },
      {
        "phrase": "walk straight past",
        "zh": "径直走过/视而不见",
        "usage": "对比普通人与创作者观察力的差异"
      },
      {
        "phrase": "on the spot",
        "zh": "在现场/当场",
        "usage": "描述现场写生或即兴创作"
      },
      {
        "phrase": "take for granted",
        "zh": "习以为常/视为理所当然",
        "usage": "强调艺术让日常重焕光彩"
      },
      {
        "phrase": "deeply genuine and grounded",
        "zh": "真挚而接地气",
        "usage": "高分收尾评价作品气质"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I very admire her creative works.",
        "right": "I really admire her creative work.",
        "tip": "副词 very 不能直接修饰动词 admire；且 work 作“作品集合”时通常不可数。"
      },
      {
        "wrong": "She has a very special style.",
        "right": "She has a truly distinctive style.",
        "tip": "special 过于泛化，形容艺术风格用 distinctive / recognisable 更地道。"
      },
      {
        "wrong": "give new life to daily places",
        "right": "breathe new life into everyday places",
        "tip": "breathe new life into 是高频自然搭配，比 give new life 更生动。"
      },
      {
        "wrong": "make me feel very touched",
        "right": "left a lasting impression on me",
        "tip": "避免 feel very touched 这类模板化情绪词，改用具体影响表达。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "came across her work",
        "focus": "linking",
        "guide": "came_a-CROSS (h)er work",
        "tip": "came 与 across 连读，口语里 her 的 h 常轻微弱化，听起来更流畅自然。"
      },
      {
        "target": "distinctive style",
        "focus": "stress",
        "guide": "dis-TINC-tive STYLE",
        "tip": "distinctive 重音在第二音节 TINC，不要误重读到第一音节 dis。"
      },
      {
        "target": "capture the atmosphere",
        "focus": "stress",
        "guide": "CAP-ture the AT-mo-sphere",
        "tip": "atmosphere 重音在首音节 AT，the 在元音前读 /ðiː/。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-02-1",
        "stage": "describe",
        "q": "What kinds of creative work are most visible in your city?",
        "question": "What kinds of creative work are most visible in your city?",
        "answer": "Street murals, independent cafés with curated prints, and weekend craft markets are probably the most visible forms right now. Many older factory districts have also been turned into open galleries where young illustrators and ceramicists display their work directly to passers-by.",
        "frame": "列举街头与市集形态 -> 补充旧厂区改造艺术空间实例",
        "samplePoints": [
          "Independent cafés and bookshops often display local photography and zines.",
          "Public murals, weekend craft markets, and short-form video creators are also huge."
        ]
      },
      {
        "id": "jan27-p3-02-2",
        "stage": "reason",
        "q": "Why do some people find it difficult to turn a creative passion into a full-time job?",
        "question": "Why do some people find it difficult to turn a creative passion into a full-time job?",
        "answer": "Turning a passion into a livelihood means dealing with rent, marketing, and irregular commissions, not just making art. Plenty of talented creators struggle because commercial taste shifts quickly and steady income takes years of audience-building.",
        "frame": "指出创作之外的商业现实 -> 点明收入波动与受众积累周期",
        "samplePoints": [
          "Income can be unpredictable, especially before someone builds a loyal audience.",
          "Creators also have to handle pricing, marketing, and logistics on top of making art."
        ]
      },
      {
        "id": "jan27-p3-02-3",
        "stage": "compare",
        "q": "How is learning art at school different from developing creativity on your own?",
        "question": "How is learning art at school different from developing creativity on your own?",
        "answer": "School art classes give you useful fundamentals like proportion and colour theory, though strict grading can sometimes make students play it safe. Exploring creativity on your own feels freer and lets you follow personal curiosity, even if progress is slower without feedback.",
        "frame": "对比学校(打基础但受评分限制) vs 自学(自由但缺反馈)",
        "samplePoints": [
          "School classes give you solid technique and constructive feedback, though grading can feel restrictive.",
          "Working independently lets you experiment freely and follow weird ideas at your own pace."
        ]
      },
      {
        "id": "jan27-p3-02-4",
        "stage": "compare",
        "q": "Do audiences today value handmade art more or less than they did in the past?",
        "question": "Do audiences today value handmade art more or less than they did in the past?",
        "answer": "In many ways, audiences value handmade work even more today precisely because mass-produced goods are everywhere. People are happy to pay a bit extra for a hand-thrown cup or signed print that carries a real human story behind it.",
        "frame": "反差切入(工业品泛滥反而推高手作价值) -> 举消费心理例子",
        "samplePoints": [
          "In a world full of mass-produced items, many buyers actually treasure the slight imperfections of handmade work.",
          "At the same time, lower-cost digital prints make art more accessible to everyday budgets."
        ]
      },
      {
        "id": "jan27-p3-02-5",
        "stage": "speculate",
        "q": "How might AI tools change the role of human artists over the next decade?",
        "question": "How might AI tools change the role of human artists over the next decade?",
        "answer": "AI will likely handle quick concept sketches and routine commercial layouts, speeding up the production pipeline. Human artists, meanwhile, will lean even harder into personal perspective, physical texture, and live storytelling that software cannot genuinely experience.",
        "frame": "区分流程提效与核心艺术价值 -> 预测人类创作者转向个人视角与实体质感",
        "samplePoints": [
          "Routine commercial visuals might be generated faster, freeing artists to focus on direction and storytelling.",
          "Personal voice, lived experience, and physical craft will probably become even more valuable."
        ]
      },
      {
        "id": "jan27-p3-02-6",
        "stage": "describe",
        "q": "How has social media changed the way independent artists reach their audience?",
        "question": "How has social media changed the way independent artists reach their audience?",
        "answer": "It has removed the old gatekeepers like big galleries or publishers. An illustrator can now film a thirty-second sketchbook clip, gather fans worldwide, and sell prints directly without needing an agent first.",
        "frame": "点明去中介化变化 -> 举例短视频展示与直接销售",
        "samplePoints": [
          "Direct connection with niche fans worldwide.",
          "Short behind-the-scenes clips build trust and sales."
        ]
      },
      {
        "id": "jan27-p3-02-7",
        "stage": "reason",
        "q": "Should governments provide financial grants to support local artists and musicians?",
        "question": "Should governments provide financial grants to support local artists and musicians?",
        "answer": "Targeted grants make a lot of sense, especially for emerging creators or traditional crafts that cannot easily survive on ticket sales alone. Public culture enriches the whole city, though funding should stay transparent and open to diverse voices.",
        "frame": "支持定向资助 -> 说明公共文化价值 -> 补充透明公平条件",
        "samplePoints": [
          "Protects traditional crafts and emerging talent.",
          "Keeps cultural life vibrant beyond purely commercial hits."
        ]
      },
      {
        "id": "jan27-p3-02-8",
        "stage": "compare",
        "q": "Do you think practical design, like architecture or furniture, is just as creative as fine art?",
        "question": "Do you think practical design, like architecture or furniture, is just as creative as fine art?",
        "answer": "Absolutely—in fact, working within real-world limits like safety, comfort, and budget often demands extraordinary ingenuity. A well-designed chair or public library quietly improves thousands of ordinary days, which is a remarkable form of creativity.",
        "frame": "明确肯定 -> 强调“带着限制创新”的难度 -> 举日常空间/家具例子",
        "samplePoints": [
          "Balancing beauty with budget, safety, and usability.",
          "Everyday design shapes how people feel in daily life."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-03",
    "season": "jan27",
    "category": "person",
    "categoryZh": "人物",
    "title": "Describe an older person you enjoy talking to",
    "topic": "Describe an older person you enjoy talking to",
    "zh": "你喜欢与之交谈的长辈",
    "cueCard": {
      "prompt": "Describe an older person you enjoy talking to.",
      "bullets": [
        "who this person is",
        "how often you see or talk to them",
        "what you usually talk about",
        "and explain why you enjoy having conversations with them"
      ]
    },
    "say": [
      "who this person is",
      "how often you see or talk to them",
      "what you usually talk about",
      "and explain why you enjoy having conversations with them"
    ],
    "collocations": [
      {
        "phrase": "sharp sense of humour",
        "type": "adj+n",
        "zh": "敏锐的幽默感",
        "example": "Even at seventy-eight, he still has a sharp sense of humour."
      },
      {
        "phrase": "bridge the generation gap",
        "type": "v+n",
        "zh": "弥合代沟",
        "example": "Talking about food and music helps us bridge the generation gap effortlessly."
      },
      {
        "phrase": "share first-hand stories",
        "type": "v+n",
        "zh": "分享亲身经历的故事",
        "example": "He loves to share first-hand stories about how the neighbourhood used to look."
      },
      {
        "phrase": "lend a listening ear",
        "type": "v+n",
        "zh": "耐心倾听",
        "example": "Whenever work stresses me out, she is happy to lend a listening ear."
      },
      {
        "phrase": "offer a fresh perspective",
        "type": "v+n",
        "zh": "提供全新视角",
        "example": "Her calm advice always offers a fresh perspective on my worries."
      },
      {
        "phrase": "lose track of time",
        "type": "v+n",
        "zh": "忘记时间",
        "example": "We easily lose track of time over a pot of oolong tea."
      },
      {
        "phrase": "stay curious about",
        "type": "v+prep",
        "zh": "对……保持好奇",
        "example": "What impresses me is how he stays curious about new gadgets."
      },
      {
        "phrase": "down-to-earth advice",
        "type": "adj+n",
        "zh": "接地气的建议",
        "example": "She gives down-to-earth advice without ever sounding preachy."
      }
    ],
    "sampleAnswer": "An older person I genuinely love chatting with is Mr. Chen, a retired watchmaker who lives on the ground floor of my apartment building. He's in his late seventies, and I usually bump into him two or three times a week when he's watering the potted plants outside his doorway. Sometimes a quick hello turns into a half-hour chat on the bench by the courtyard, and I completely lose track of time. We talk about all sorts of things. He loves to share first-hand stories about what our city looked like fifty years ago, back when people fixed broken watches and radios instead of throwing them away. At the same time, he doesn't just live in the past; he stays curious about modern life and often asks me how podcasts or mobile payments work. What makes talking to him so refreshing is his sharp sense of humour and his willingness to lend a listening ear. Last summer, when I was stressing over whether to switch jobs, he didn't lecture me at all. He just laughed softly and gave me some down-to-earth advice: choose the place where you'll still respect the people you work with on a bad day. That single sentence really offered a fresh perspective. Honestly, spending time with him reminds me to slow down, and it proves how easy it is to bridge the generation gap when both people stay open-minded. Next weekend I'm bringing him a small bag of oolong tea I picked up on a trip, and I already know we'll lose track of two hours swapping stories over the balcony rail without once glancing at our phones.",
    "phrases": [
      {
        "phrase": "a fresh perspective",
        "zh": "全新的视角",
        "usage": "表达长辈的建议让你豁然开朗"
      },
      {
        "phrase": "bridge the generation gap",
        "zh": "弥合代沟",
        "usage": "讨论跨代交流的顺畅感"
      },
      {
        "phrase": "lose track of time",
        "zh": "忘记时间流逝",
        "usage": "形容聊得非常投入尽兴"
      },
      {
        "phrase": "swapping stories",
        "zh": "互相分享故事",
        "usage": "比 exchanging stories 更口语自然"
      },
      {
        "phrase": "stay open-minded",
        "zh": "保持开放心态",
        "usage": "点明跨代沟通融洽的关键"
      }
    ],
    "pitfalls": [
      {
        "wrong": "an old man who I like to talk with him",
        "right": "an older neighbour I really enjoy talking to",
        "tip": "定语从句中关系代词已作宾语，句尾不要多加 him；且 older 比 old 更礼貌。"
      },
      {
        "wrong": "He has rich life experiences.",
        "right": "He has a wealth of life experience.",
        "tip": "experience 表示“人生阅历”时为不可数名词，不加 s。"
      },
      {
        "wrong": "teach me many useful advices",
        "right": "give me plenty of practical advice",
        "tip": "advice 为不可数名词，不能用 many 修饰也不能加 s。"
      },
      {
        "wrong": "shorten the generation gap",
        "right": "bridge the generation gap",
        "tip": "“弥合代沟”固定搭配是 bridge the generation gap，而非 shorten。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "bump into him",
        "focus": "linking",
        "guide": "bump_IN-to (h)im",
        "tip": "bump 与 into 连读，口语里 him 弱读为 /ɪm/，语流更自然。"
      },
      {
        "target": "fresh perspective",
        "focus": "stress",
        "guide": "FRESH per-SPEC-tive",
        "tip": "perspective 重音在第二音节 SPEC，不要读成 PER-spective。"
      },
      {
        "target": "pot of oolong tea",
        "focus": "weak-form",
        "guide": "POT əv OO-long TEA",
        "tip": "of 弱读为 /əv/，并与前面的 pot 轻连。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-03-1",
        "stage": "describe",
        "q": "What topics do younger and older generations usually bond over?",
        "question": "What topics do younger and older generations usually bond over?",
        "answer": "Food, family history, and practical everyday hobbies like gardening or cooking are easy common ground. Older relatives also love hearing about new travel spots or gadgets, while younger people are often genuinely curious about how the neighbourhood used to look decades ago.",
        "frame": "列举共同话题(饮食/家族记忆/兴趣) -> 说明双向好奇心",
        "samplePoints": [
          "Everyday things like family recipes, gardening, or local history are easy common ground.",
          "Teaching each other practical skills—like smartphone tips in exchange for cooking tricks—works well too."
        ]
      },
      {
        "id": "jan27-p3-03-2",
        "stage": "reason",
        "q": "Why do young people sometimes hesitate to ask older relatives for advice?",
        "question": "Why do young people sometimes hesitate to ask older relatives for advice?",
        "answer": "Sometimes young people worry that older relatives will judge their choices or offer outdated advice based on a completely different job market. If a past conversation turned into a lecture rather than a dialogue, people naturally hesitate to open up again.",
        "frame": "指出两大顾虑(担心说教 + 时代背景不同) -> 解释沟通壁垒",
        "samplePoints": [
          "They may worry that older relatives will not understand modern career or dating pressures.",
          "Sometimes advice from family can feel like criticism rather than open discussion."
        ]
      },
      {
        "id": "jan27-p3-03-3",
        "stage": "compare",
        "q": "How has the role of grandparents in family life changed compared with the past?",
        "question": "How has the role of grandparents in family life changed compared with the past?",
        "answer": "In the past, grandparents often lived under the same roof and acted as daily authority figures in the household. Today, more seniors live independently, stay active with their own hobbies, and step in as warm companions or occasional helpers rather than strict rule-makers.",
        "frame": "对比过去(同住且权威) vs 现在(独立生活+温暖陪伴)",
        "samplePoints": [
          "In the past, grandparents almost always lived under the same roof and guided daily household decisions.",
          "Today many live independently and stay active after retirement, while still stepping in to help with childcare."
        ]
      },
      {
        "id": "jan27-p3-03-4",
        "stage": "reason",
        "q": "What benefits do older people gain from regular contact with younger neighbours?",
        "question": "What benefits do older people gain from regular contact with younger neighbours?",
        "answer": "Regular chats with younger neighbours help ward off loneliness and keep older adults mentally sharp. It also gives them a handy safety net—whether it is help carrying heavy groceries or figuring out a tricky hospital booking app.",
        "frame": "精神层面(减少孤独/思维活跃) + 生活层面(日常互助与数字协助)",
        "samplePoints": [
          "Regular conversation fights loneliness and keeps the mind sharp.",
          "It also gives them a handy support network for small errands or tech troubles."
        ]
      },
      {
        "id": "jan27-p3-03-5",
        "stage": "speculate",
        "q": "How could communities encourage more interaction between different age groups in the future?",
        "question": "How could communities encourage more interaction between different age groups in the future?",
        "answer": "Shared community gardens, repair cafés, and local skill-swap workshops work brilliantly because they bring ages together around a concrete activity. When people are fixing a bike or planting herbs side by side, conversation flows naturally without feeling forced.",
        "frame": "提出以共同活动为纽带的社区方案 -> 解释为何比刻意聚会更自然",
        "samplePoints": [
          "Shared neighbourhood spaces—like community gardens or repair cafés—bring ages together naturally.",
          "Schools could also run oral-history projects where students interview local seniors."
        ]
      },
      {
        "id": "jan27-p3-03-6",
        "stage": "describe",
        "q": "What traditional skills or knowledge are in danger of being lost if younger people do not learn from elders?",
        "question": "What traditional skills or knowledge are in danger of being lost if younger people do not learn from elders?",
        "answer": "Regional dialects, traditional seasonal cooking, and hands-on crafts like tailoring or woodworking are all fading fast. Once a generation stops passing down those everyday techniques, it is very hard to rebuild them purely from videos later.",
        "frame": "列举方言/传统饮食/手艺 -> 点出“口传身授”不可替代性",
        "samplePoints": [
          "Local dialects and family recipes.",
          "Hands-on mending, carpentry, and folk crafts."
        ]
      },
      {
        "id": "jan27-p3-03-7",
        "stage": "reason",
        "q": "Why is patience especially important when communicating across different generations?",
        "question": "Why is patience especially important when communicating across different generations?",
        "answer": "Because each generation brings different assumptions about manners, slang, and pacing. Slowing down to ask what someone actually meant—instead of reacting to surface wording—prevents tiny misunderstandings from turning into avoidable arguments.",
        "frame": "指出表达习惯与语境差异 -> 说明耐心倾听如何避免误解",
        "samplePoints": [
          "Different slang, pacing, and social norms.",
          "Listening first prevents unnecessary friction."
        ]
      },
      {
        "id": "jan27-p3-03-8",
        "stage": "speculate",
        "q": "Do you think people will stay active in the workforce and community much later in life in the future?",
        "question": "Do you think people will stay active in the workforce and community much later in life in the future?",
        "answer": "Almost certainly, since people are living longer and staying healthier well into their seventies. Flexible part-time consulting, mentoring younger staff, and community volunteering will likely become a normal second chapter after formal retirement.",
        "frame": "结合寿命延长与健康改善 -> 预测退休后的弹性顾问与志愿角色",
        "samplePoints": [
          "Longer healthy lifespans encourage flexible post-retirement roles.",
          "Mentoring and community leadership benefit both seniors and youth."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-04",
    "season": "jan27",
    "category": "person",
    "categoryZh": "人物",
    "title": "Describe a person who is good at making people feel welcome",
    "topic": "Describe a person who is good at making people feel welcome",
    "zh": "善于让别人感到宾至如归的人",
    "cueCard": {
      "prompt": "Describe a person who is good at making people feel welcome.",
      "bullets": [
        "who this person is",
        "how you know them",
        "what they do to put others at ease",
        "and explain how you feel when you are around them"
      ]
    },
    "say": [
      "who this person is",
      "how you know them",
      "what they do to put others at ease",
      "and explain how you feel when you are around them"
    ],
    "collocations": [
      {
        "phrase": "put people at ease",
        "type": "v+n",
        "zh": "让人放松自在",
        "example": "Her warm smile puts people at ease within seconds."
      },
      {
        "phrase": "break the ice",
        "type": "v+n",
        "zh": "打破僵局",
        "example": "He always has a lighthearted question ready to break the ice."
      },
      {
        "phrase": "draw someone into the conversation",
        "type": "v+n",
        "zh": "把某人自然拉入对话",
        "example": "She notices quiet guests and draws them into the conversation gently."
      },
      {
        "phrase": "warm hospitality",
        "type": "adj+n",
        "zh": "热情好客",
        "example": "Everyone remembers her warm hospitality long after dinner ends."
      },
      {
        "phrase": "remember small details",
        "type": "v+n",
        "zh": "记住小细节",
        "example": "He remembers small details like how you take your tea."
      },
      {
        "phrase": "feel right at home",
        "type": "v+prep",
        "zh": "感觉像在自己家一样自在",
        "example": "Even first-time visitors feel right at home in her kitchen."
      },
      {
        "phrase": "genuine interest",
        "type": "adj+n",
        "zh": "真诚的兴趣",
        "example": "She shows genuine interest instead of just making polite small talk."
      },
      {
        "phrase": "set a relaxed tone",
        "type": "v+n",
        "zh": "营造轻松氛围",
        "example": "Playing soft jazz in the background helps set a relaxed tone."
      }
    ],
    "sampleAnswer": "The person who immediately comes to mind is my friend Hannah, who hosts a monthly potluck dinner at her flat. I met her through a local running club two years ago, and the very first time I went to her place I barely knew anyone else there. Normally I get a bit awkward in a room full of strangers, yet Hannah has an effortless knack for putting people at ease. As soon as I walked through the door, she handed me a mug of warm cider, introduced me to two people by mentioning a shared interest we had, and asked me to help taste-test her soup. Giving a newcomer a tiny task is actually a brilliant way to break the ice. Throughout the evening, she kept an eye on anyone standing near the edge of the room and found natural ways to draw them into the conversation without putting them on the spot. What really sets her apart is that she remembers small details—like which friend avoids dairy or whose dog just went to the vet—and shows genuine interest when people answer. She never fusses over spotless tableware; instead, she sets a relaxed tone where everyone can kick off their shoes and laugh. Being around her warm hospitality makes you feel right at home, and honestly, I've picked up a few of her hosting habits myself whenever friends drop by my place. Simple touches like warming up a mug of tea before anyone asks or remembering who avoids spicy food make a huge difference. People rarely remember how fancy your furniture is, yet they always remember how relaxed you made them feel.",
    "phrases": [
      {
        "phrase": "feel right at home",
        "zh": "宾至如归/像在自己家一样自在",
        "usage": "形容主人让客人彻底放松下来"
      },
      {
        "phrase": "drop by my place",
        "zh": "顺道来我家坐坐",
        "usage": "比 visit my house 更自然口语"
      },
      {
        "phrase": "pick up a few habits",
        "zh": "学到/耳濡目染几个好习惯",
        "usage": "表达从他人身上受到潜移默化的影响"
      },
      {
        "phrase": "break the ice",
        "zh": "打破僵局/缓解尴尬",
        "usage": "形容热情寒暄让新朋友融入"
      },
      {
        "phrase": "put someone at ease",
        "zh": "让某人感到放松自在",
        "usage": "高分表达，贴合“让人受欢迎”主题"
      }
    ],
    "pitfalls": [
      {
        "wrong": "She is very warm-hearted to treat guests.",
        "right": "She has a natural gift for making guests feel welcome.",
        "tip": "避免中式逐字翻译 warm-hearted to treat，改用 make guests feel welcome。"
      },
      {
        "wrong": "Let everyone feel like at home.",
        "right": "Make everyone feel right at home.",
        "tip": "地道习语是 feel at home / feel right at home，中间不加 like。"
      },
      {
        "wrong": "prepare many delicious foods",
        "right": "put out plenty of homemade snacks",
        "tip": "food 作泛指食物通常不可数，用 dishes / snacks 更具体自然。"
      },
      {
        "wrong": "avoid the awkward atmosphere",
        "right": "keep the conversation flowing naturally",
        "tip": "用正面具体动作替代生硬的 avoid awkward atmosphere。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "put people at ease",
        "focus": "linking",
        "guide": "put PEE-ple at_EASE",
        "tip": "at 与 ease 连读成 /əˈtiːz/，at 弱读，ease 重读拉长。"
      },
      {
        "target": "warm hospitality",
        "focus": "stress",
        "guide": "WARM hos-pi-TAL-i-ty",
        "tip": "hospitality 的主重音在第三音节 TAL，不要误读在首音节。"
      },
      {
        "target": "feel right at home",
        "focus": "linking",
        "guide": "feel right_at_HOME",
        "tip": "right、at、home 顺滑连读，right 的 t 常轻拍化，at 弱读为 /ət/。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-04-1",
        "stage": "describe",
        "q": "What small gestures make guests feel comfortable when visiting someone's home?",
        "question": "What small gestures make guests feel comfortable when visiting someone's home?",
        "answer": "Offering a drink straight away, showing guests where to leave their coat, and not fussing too much over small messes all help immediately. When the host looks genuinely relaxed rather than stressed about perfection, visitors settle in within minutes.",
        "frame": "列举进门小细节 -> 点出主人自身放松状态对客人的传染作用",
        "samplePoints": [
          "Offering a drink right away and showing them where to sit removes initial awkwardness.",
          "Introducing guests with a quick conversation starter helps strangers chat naturally."
        ]
      },
      {
        "id": "jan27-p3-04-2",
        "stage": "reason",
        "q": "Why is hospitality such an important part of many cultures?",
        "question": "Why is hospitality such an important part of many cultures?",
        "answer": "Historically, travellers relied on local households for food and shelter, so treating strangers generously became a core social virtue. Even today, sharing a warm meal signals trust, respect, and a willingness to build lasting community ties.",
        "frame": "追溯历史互助渊源 -> 过渡到现代社会建立信任与情感纽带",
        "samplePoints": [
          "Historically, welcoming travellers and neighbours built trust and mutual support.",
          "Sharing food is still one of the fastest ways to show respect and strengthen relationships."
        ]
      },
      {
        "id": "jan27-p3-04-3",
        "stage": "compare",
        "q": "How does welcoming a newcomer at work differ from hosting a friend at home?",
        "question": "How does welcoming a newcomer at work differ from hosting a friend at home?",
        "answer": "At home, hospitality is mostly personal and informal—focusing on comfort, good food, and relaxed chat. At work, welcoming a newcomer is more structured: introducing teammates, explaining unwritten norms, and checking in during their first week so they feel supported.",
        "frame": "对比家庭待客(轻松私人) vs 职场迎新(清晰引导与归属感)",
        "samplePoints": [
          "At work, feeling welcome means clear onboarding, being included in lunch, and knowing who to ask for help.",
          "At home, hospitality is much more personal and centres on warmth, food, and informal conversation."
        ]
      },
      {
        "id": "jan27-p3-04-4",
        "stage": "reason",
        "q": "Why do some people find hosting gatherings stressful rather than enjoyable?",
        "question": "Why do some people find hosting gatherings stressful rather than enjoyable?",
        "answer": "Many hosts put too much pressure on themselves to cook an elaborate feast and keep the flat spotless. Once hosting turns into a performance instead of a casual catch-up, people end up exhausted before the guests even ring the bell.",
        "frame": "点明完美主义压力 -> 对比“表演式待客”与轻松聚会",
        "samplePoints": [
          "They put pressure on themselves to make the food and the house look magazine-perfect.",
          "Worrying about whether everyone is getting along can leave the host too tired to relax."
        ]
      },
      {
        "id": "jan27-p3-04-5",
        "stage": "speculate",
        "q": "Do you think people will invite friends to their homes less often in the future?",
        "question": "Do you think people will invite friends to their homes less often in the future?",
        "answer": "Probably a bit less often in crowded cities, simply because apartments are smaller and meeting at a café or restaurant saves hours of cleaning up. Still, home dinners will never disappear completely because they offer a warmth public venues cannot match.",
        "frame": "结合小户型与省事趋势给判断 -> 补充家庭聚餐不可替代的温情",
        "samplePoints": [
          "Smaller city apartments and busy schedules do push more catch-ups into cafés or restaurants.",
          "Still, rising dining-out costs might actually bring casual home potlucks back into fashion."
        ]
      },
      {
        "id": "jan27-p3-04-6",
        "stage": "describe",
        "q": "How do people in your country usually welcome visitors from another city or country?",
        "question": "How do people in your country usually welcome visitors from another city or country?",
        "answer": "Taking visitors out for authentic local dishes is almost always the first step, followed by showing them around favourite neighbourhoods rather than only tourist landmarks. People also love sending guests off with regional tea or pastries as a small keepsake.",
        "frame": "美食款待 -> 在地街区导览 -> 伴手礼心意",
        "samplePoints": [
          "Sharing local specialties and neighbourhood walks.",
          "Gifting regional snacks or tea as a warm farewell."
        ]
      },
      {
        "id": "jan27-p3-04-7",
        "stage": "reason",
        "q": "Why is it important for a city or tourist destination to have a welcoming reputation?",
        "question": "Why is it important for a city or tourist destination to have a welcoming reputation?",
        "answer": "Word of mouth travels fast, and travellers remember friendly locals far longer than marble monuments. A welcoming reputation encourages repeat visits, supports small family-run businesses, and gives residents genuine pride in where they live.",
        "frame": "口碑传播效应 -> 带动回头客与本地小店经济 -> 增强居民自豪感",
        "samplePoints": [
          "Friendly locals drive repeat tourism and positive word of mouth.",
          "Supports independent shops and local civic pride."
        ]
      },
      {
        "id": "jan27-p3-04-8",
        "stage": "compare",
        "q": "Do you think people in smaller towns are generally more hospitable than people in big cities?",
        "question": "Do you think people in smaller towns are generally more hospitable than people in big cities?",
        "answer": "Small-town residents often have more time to stop and chat, so their warmth feels immediately visible. City dwellers can seem brisk on the street because everyone is rushing, yet once you actually ask for directions or step into their home, they are just as generous.",
        "frame": "承认小镇表面更热情(节奏慢) -> 为大城市节奏正名(外冷内热)",
        "samplePoints": [
          "Slower pace in small towns encourages casual warmth.",
          "Urban residents are equally helpful once approached directly."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-05",
    "season": "jan27",
    "category": "person",
    "categoryZh": "人物",
    "title": "Describe someone you know who has started a small business",
    "topic": "Describe someone you know who has started a small business",
    "zh": "你认识的一位自主创业开小店/小公司的人",
    "cueCard": {
      "prompt": "Describe someone you know who has started a small business.",
      "bullets": [
        "who this person is",
        "what kind of business they started",
        "what challenges they faced early on",
        "and explain what you think of their achievement"
      ]
    },
    "say": [
      "who this person is",
      "what kind of business they started",
      "what challenges they faced early on",
      "and explain what you think of their achievement"
    ],
    "collocations": [
      {
        "phrase": "take a calculated risk",
        "type": "v+n",
        "zh": "承担经过权衡的风险",
        "example": "Leaving his steady office job was taking a calculated risk."
      },
      {
        "phrase": "spot a gap in the market",
        "type": "v+n",
        "zh": "发现市场空白",
        "example": "He spotted a gap in the market for freshly roasted decaf beans."
      },
      {
        "phrase": "start from scratch",
        "type": "v+prep",
        "zh": "从零开始",
        "example": "Building a customer base from scratch took real patience."
      },
      {
        "phrase": "word of mouth",
        "type": "n+prep+n",
        "zh": "口碑传播",
        "example": "Most of his early orders came purely through word of mouth."
      },
      {
        "phrase": "wear many hats",
        "type": "v+n",
        "zh": "身兼数职",
        "example": "As a solo founder, he had to wear many hats every single day."
      },
      {
        "phrase": "break even",
        "type": "v+adv",
        "zh": "收支平衡",
        "example": "It took almost eight months for the tiny shop to break even."
      },
      {
        "phrase": "loyal customer base",
        "type": "adj+n",
        "zh": "忠实顾客群",
        "example": "Consistent quality helped him build a loyal customer base."
      },
      {
        "phrase": "keep costs down",
        "type": "v+n",
        "zh": "控制成本",
        "example": "He rented a back-alley space to keep costs down in the first year."
      }
    ],
    "sampleAnswer": "I'd like to talk about my university classmate, Leo, who opened a tiny neighbourhood bicycle repair and coffee counter about two years ago. Before that, he worked in logistics, yet he spent every weekend fixing bikes for friends in his parents' garage. Eventually, he spotted a gap in the market: plenty of commuters in our district rode to the subway, and there wasn't a single reliable repair shop within walking distance. Still, leaving a stable salary meant taking a calculated risk. To keep costs down, he rented a narrow storefront on a side street and started from scratch with a secondhand espresso machine and one repair stand. The first six months were rough. He had to wear many hats—ordering spare parts, balancing the books at midnight, and learning how to troubleshoot weird gear issues on the fly. For a while, he barely managed to break even, especially during a rainy spring when fewer people cycled. What turned things around was pure word of mouth. Leo never rushed a job; he always explained what was wrong in plain language and charged fair prices. Gradually, he built a loyal customer base who popped in for a flat white even when their bikes worked fine. Honestly, I have huge respect for him. Seeing how much grit it takes to keep a small shop thriving taught me that practical problem-solving matters far more than flashy slogans. Whenever I walk past his counter now and see regulars chatting over pastries, it reminds me that steady effort and genuine care for customers can still build something lasting, even in a competitive neighbourhood.",
    "phrases": [
      {
        "phrase": "have huge respect for",
        "zh": "由衷钦佩",
        "usage": "自然表达对创业者毅力的敬意"
      },
      {
        "phrase": "keep a shop thriving",
        "zh": "让一家店红火经营下去",
        "usage": "比 run a shop well 更有画面感"
      },
      {
        "phrase": "practical problem-solving",
        "zh": "务实的解决问题的能力",
        "usage": "精准概括小生意的生存核心"
      },
      {
        "phrase": "from scratch",
        "zh": "白手起家/从零开始",
        "usage": "描述创业起步阶段的高频地道短语"
      },
      {
        "phrase": "build a loyal following",
        "zh": "积累一批忠实回头客",
        "usage": "形容社区小店靠口碑站稳脚跟"
      }
    ],
    "pitfalls": [
      {
        "wrong": "He opened a small business by himself.",
        "right": "He started a small business on his own.",
        "tip": "“创业/开办生意”常用 start / launch a business，open 多搭配具体店铺如 open a bakery。"
      },
      {
        "wrong": "earn a lot of money very fast",
        "right": "turn a steady profit over time",
        "tip": "turn a profit 比 earn money 更地道且符合商业语境。"
      },
      {
        "wrong": "face many big pressures",
        "right": "deal with heavy financial pressure",
        "tip": "pressure 表“压力”时通常不可数，避免说 many pressures。"
      },
      {
        "wrong": "attract more old customers",
        "right": "keep regular customers coming back",
        "tip": "中文“老顾客”不能直译成 old customers（会误解为年迈的顾客），应说 regular customers / regulars。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "spot a gap in the market",
        "focus": "linking",
        "guide": "spot_a gap_in the MAR-ket",
        "tip": "spot 与 a、gap 与 in 连读，the 轻读，重音落在 gap 和 MAR-ket 上。"
      },
      {
        "target": "calculated risk",
        "focus": "stress",
        "guide": "CAL-cu-la-ted RISK",
        "tip": "calculated 重音在第一音节 CAL，末尾 -ed 清晰发 /ɪd/。"
      },
      {
        "target": "word of mouth",
        "focus": "weak-form",
        "guide": "WORD əv MOUTH",
        "tip": "of 弱读成 /əv/，mouth 结尾的 /θ/ 舌尖轻触上下齿，不要吞音。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-05-1",
        "stage": "describe",
        "q": "What types of small businesses are most popular among young entrepreneurs today?",
        "question": "What types of small businesses are most popular among young entrepreneurs today?",
        "answer": "Specialty coffee corners, indie bakeries, pet-care studios, and boutique online brands are especially popular right now. Many young founders pick niches where personal taste and community vibe matter more than massive upfront capital.",
        "frame": "列举热门轻资产行业 -> 点出年轻创业者看重审美与细分社群",
        "samplePoints": [
          "Independent cafés, pet-care services, and niche online brands are everywhere right now.",
          "Many people also launch solo studios offering design, tutoring, or video production."
        ]
      },
      {
        "id": "jan27-p3-05-2",
        "stage": "reason",
        "q": "Why do so many small businesses struggle during their first year?",
        "question": "Why do so many small businesses struggle during their first year?",
        "answer": "Cash flow is usually the biggest hurdle. New owners often underestimate rent, staffing, and slow weekdays, while overestimating how quickly word of mouth will spread. Without enough savings to weather the first quiet months, even a good idea can fold early.",
        "frame": "点明现金流痛点 -> 对比成本低估与客流高估 -> 总结抗风险缓冲",
        "samplePoints": [
          "High rent and unexpected operating costs can drain savings before sales pick up.",
          "Founders often excel at their craft yet lack experience in cash-flow planning or marketing."
        ]
      },
      {
        "id": "jan27-p3-05-3",
        "stage": "compare",
        "q": "What are the advantages of working for a small business compared with a large corporation?",
        "question": "What are the advantages of working for a small business compared with a large corporation?",
        "answer": "In a small business you see the direct impact of your work every day, and decisions happen in hours instead of waiting on five layers of approval. Big corporations offer steadier benefits and clearer promotion ladders, yet roles can feel narrower.",
        "frame": "对比小公司(决策快+可见成果) vs 大企业(福利稳+路径清晰)",
        "samplePoints": [
          "In a small business, you see the direct impact of your work and learn a wide mix of skills fast.",
          "Large companies usually offer clearer career ladders, better benefits, and more job security."
        ]
      },
      {
        "id": "jan27-p3-05-4",
        "stage": "reason",
        "q": "Why do customers often choose an independent local shop over a big chain?",
        "question": "Why do customers often choose an independent local shop over a big chain?",
        "answer": "Independent shops offer character and human warmth that standardised chains rarely match. Shoppers enjoy getting honest recommendations from the actual owner, and many people like knowing their spending stays right inside the local neighbourhood.",
        "frame": "突出个性化与人情味 -> 补充支持本地社区经济的消费心理",
        "samplePoints": [
          "Independent owners usually offer warmer service and products with real character.",
          "Many shoppers also like knowing their money stays within their own neighbourhood."
        ]
      },
      {
        "id": "jan27-p3-05-5",
        "stage": "speculate",
        "q": "Do you think it will become easier or harder to run a small business in the coming years?",
        "question": "Do you think it will become easier or harder to run a small business in the coming years?",
        "answer": "Starting one is getting easier thanks to affordable software, social media marketing, and shared kitchen or studio spaces. Staying profitable over several years, however, may get tougher as competition online intensifies and customer loyalty shifts rapidly.",
        "frame": "拆分“起步更容易”与“长红更难”两层趋势 -> 逻辑立体",
        "samplePoints": [
          "Digital payment tools and social media make reaching customers cheaper than ever.",
          "However, fierce online competition and rising commercial rents could squeeze thin profit margins."
        ]
      },
      {
        "id": "jan27-p3-05-6",
        "stage": "describe",
        "q": "What practical skills does someone need most before launching their own small business?",
        "question": "What practical skills does someone need most before launching their own small business?",
        "answer": "Basic bookkeeping, clear customer communication, and calm time management are essential. Plenty of people are brilliant at baking or coding, yet running a business also means pricing sensibly, negotiating with suppliers, and handling complaints gracefully.",
        "frame": "列出三项经营硬技能 -> 对比“专业手艺”与“综合经营”差异",
        "samplePoints": [
          "Basic financial literacy and realistic pricing.",
          "Customer service, supplier negotiation, and resilience."
        ]
      },
      {
        "id": "jan27-p3-05-7",
        "stage": "reason",
        "q": "Why is it healthy for a city economy to have a strong mix of small businesses?",
        "question": "Why is it healthy for a city economy to have a strong mix of small businesses?",
        "answer": "Small businesses create a huge share of local jobs, test fresh ideas quickly, and keep street life varied instead of letting every district look identical. When a city relies only on a handful of giant firms, the local economy is far more vulnerable to sudden downturns.",
        "frame": "就业+创新+街区多样性 -> 对比单一巨头依赖的抗风险短板",
        "samplePoints": [
          "Drives local employment and neighbourhood diversity.",
          "Makes the urban economy more resilient and innovative."
        ]
      },
      {
        "id": "jan27-p3-05-8",
        "stage": "compare",
        "q": "Is it better to run a business with a close friend or to start one completely alone?",
        "question": "Is it better to run a business with a close friend or to start one completely alone?",
        "answer": "Going solo gives you full creative control and avoids arguments over direction, though it can feel lonely during tough weeks. Partnering with a friend brings complementary skills and emotional support, provided both sides agree on roles and money in writing from day one.",
        "frame": "对比独资(自主但孤独) vs 合伙(互补但需先写清权责)",
        "samplePoints": [
          "Solo founders move fast with full control.",
          "Partnerships thrive when roles and finances are agreed clearly upfront."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-06",
    "season": "jan27",
    "category": "person",
    "categoryZh": "人物",
    "title": "Describe a friend or colleague who is very good at solving problems",
    "topic": "Describe a friend or colleague who is very good at solving problems",
    "zh": "擅长解决问题的朋友或同事",
    "cueCard": {
      "prompt": "Describe a friend or colleague who is very good at solving problems.",
      "bullets": [
        "who this person is",
        "how you know them",
        "a specific time when they solved a tricky problem",
        "and explain why you admire their approach"
      ]
    },
    "say": [
      "who this person is",
      "how you know them",
      "a specific time when they solved a tricky problem",
      "and explain why you admire their approach"
    ],
    "collocations": [
      {
        "phrase": "keep a cool head",
        "type": "v+n",
        "zh": "保持冷静头脑",
        "example": "Even when the deadline moved up, she managed to keep a cool head."
      },
      {
        "phrase": "break a problem down",
        "type": "v+n",
        "zh": "拆解问题",
        "example": "Her first instinct is always to break a problem down into bite-sized pieces."
      },
      {
        "phrase": "think on one's feet",
        "type": "v+prep",
        "zh": "临场应变",
        "example": "You really have to think on your feet when a live presentation goes wrong."
      },
      {
        "phrase": "come up with a workaround",
        "type": "v+n",
        "zh": "想出变通方案",
        "example": "Within ten minutes, she came up with a workaround that saved the launch."
      },
      {
        "phrase": "get to the root cause",
        "type": "v+n",
        "zh": "找到根本原因",
        "example": "Rather than patching symptoms, she likes to get to the root cause."
      },
      {
        "phrase": "weigh up the options",
        "type": "v+n",
        "zh": "权衡各种方案",
        "example": "We took five minutes to weigh up the options before calling the client."
      },
      {
        "phrase": "practical mindset",
        "type": "adj+n",
        "zh": "务实的思维方式",
        "example": "Her practical mindset stops the team from panicking over minor glitches."
      },
      {
        "phrase": "calm under pressure",
        "type": "adj+prep",
        "zh": "压力下沉着冷静",
        "example": "Staying calm under pressure is probably her biggest strength."
      }
    ],
    "sampleAnswer": "The person I always turn to when things go sideways is my colleague, Nora, who works as a project coordinator on my team. We've been on the same team for nearly three years, and honestly, staying calm under pressure is her superpower. A great example happened last autumn, right before a big client workshop we were hosting. Half an hour before guests arrived, the venue's projector refused to connect to our laptops, and the Wi-Fi started dropping out too. Most of us were panicking and clicking random settings, yet Nora immediately kept a cool head. Instead of guessing, she broke the problem down into two simple questions: how do we get the slides on screen, and what is our backup if the internet dies? Within five minutes, she spotted an old USB port on the back of the display, exported our deck as offline slides onto a thumb drive, and set up a mobile hotspot just in case. Even better, she quietly asked the venue staff for a whiteboard so we could still run the group exercise if everything failed. She came up with a workaround so smoothly that the clients never even realised there had been a crisis. What I admire most is her practical mindset. She never wastes energy blaming anyone; she just weighs up the options and focuses on the next concrete step. Working with her has genuinely made me a steadier problem-solver too. Even now, whenever a messy deadline pops up on my own desk, I catch myself pausing for thirty seconds to ask what she would tackle first—and nine times out of ten, that tiny pause saves me from panicking.",
    "phrases": [
      {
        "phrase": "weigh up the options",
        "zh": "权衡各种方案",
        "usage": "描述冷静分析利弊的动作"
      },
      {
        "phrase": "focus on the next concrete step",
        "zh": "聚焦下一个具体行动",
        "usage": "体现务实、不内耗的解决问题风格"
      },
      {
        "phrase": "nine times out of ten",
        "zh": "十有八九/绝大多数情况下",
        "usage": "地道口语频率表达，避免总是用 usually"
      },
      {
        "phrase": "keep a cool head",
        "zh": "保持冷静头脑",
        "usage": "形容突发状况下临危不乱"
      },
      {
        "phrase": "break a mess down",
        "zh": "把一团乱麻拆解清楚",
        "usage": "形象描述化繁为简的能力"
      }
    ],
    "pitfalls": [
      {
        "wrong": "She can solve any problem very fastly.",
        "right": "She can troubleshoot tricky issues quickly.",
        "tip": "英语中没有 fastly 一词，fast 本身即可作副词，或用 quickly。"
      },
      {
        "wrong": "She never complains others.",
        "right": "She never blames anyone else.",
        "tip": "complain 为不及物动词，不能直接接人；表达“责怪别人”用 blame someone。"
      },
      {
        "wrong": "discuss about the problem together",
        "right": "talk through the problem together",
        "tip": "discuss 是及物动词，后面不加 about；口语用 talk through 更地道。"
      },
      {
        "wrong": "find out a good method to deal it",
        "right": "come up with a practical way to handle it",
        "tip": "deal with 不可漏掉 with，且 come up with a way 比 find out a method 更自然。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "keep a cool head",
        "focus": "linking",
        "guide": "keep_a COOL HEAD",
        "tip": "keep 与 a 连读，cool 和 head 重读且元音饱满。"
      },
      {
        "target": "come up with a workaround",
        "focus": "linking",
        "guide": "come_up with_a WORK-a-round",
        "tip": "come_up 与 with_a 连读成顺滑词组，workaround 重音在第一音节 WORK。"
      },
      {
        "target": "calm under pressure",
        "focus": "stress",
        "guide": "CALM un-der PRES-sure",
        "tip": "calm 中 l 不发音，读 /kɑːm/；pressure 重音在首音节 PRES。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-06-1",
        "stage": "describe",
        "q": "What qualities make someone an effective problem-solver at work?",
        "question": "What qualities make someone an effective problem-solver at work?",
        "answer": "Staying calm under pressure and asking sharp clarifying questions come first. Good problem-solvers separate real facts from guesswork, break a big snag into manageable pieces, and stay flexible enough to pivot if their first fix does not work.",
        "frame": "情绪稳定+精准提问 -> 拆解问题+灵活调整",
        "samplePoints": [
          "Staying calm when deadlines are tight so emotions do not cloud judgment.",
          "Asking clear questions to find the root cause instead of rushing into quick fixes."
        ]
      },
      {
        "id": "jan27-p3-06-2",
        "stage": "reason",
        "q": "Why do some people freeze up when an unexpected issue appears?",
        "question": "Why do some people freeze up when an unexpected issue appears?",
        "answer": "Often it is fear of making the wrong call in front of a boss or colleagues. When an issue looks huge and urgent at the same time, people's minds jump straight to worst-case scenarios instead of identifying one small action they can take immediately.",
        "frame": "点明害怕出错心理 -> 解释灾难化联想导致行动瘫痪",
        "samplePoints": [
          "Fear of making the wrong call in front of others can trigger analysis paralysis.",
          "If someone relies too heavily on fixed scripts, a sudden change throws them off balance."
        ]
      },
      {
        "id": "jan27-p3-06-3",
        "stage": "compare",
        "q": "Is it better to solve a difficult problem alone or as part of a group?",
        "question": "Is it better to solve a difficult problem alone or as part of a group?",
        "answer": "It depends on the type of problem. A focused solo session is faster for straightforward technical bugs where too many voices just slow you down, whereas complex, cross-team challenges benefit massively from diverse perspectives catching blind spots early.",
        "frame": "按问题复杂度分类：简单技术问题单干高效 vs 复杂议题团队防盲区",
        "samplePoints": [
          "Working solo is faster for focused technical issues where too many opinions slow things down.",
          "For complex decisions, a small group catches blind spots and brings fresher angles."
        ]
      },
      {
        "id": "jan27-p3-06-4",
        "stage": "reason",
        "q": "How can schools help students develop better problem-solving skills?",
        "question": "How can schools help students develop better problem-solving skills?",
        "answer": "Schools can move beyond single-answer worksheets and give students more open-ended group projects—like designing a campus recycling plan on a real budget. Letting pupils test an idea, see where it fails, and revise it teaches far more than memorising formulas.",
        "frame": "跳出标准答案 -> 提议开放式真实项目 -> 强调试错与复盘",
        "samplePoints": [
          "Open-ended projects with real-world constraints teach far more than memorising set formulas.",
          "Letting students test a flawed idea and reflect on why it failed builds resilience."
        ]
      },
      {
        "id": "jan27-p3-06-5",
        "stage": "speculate",
        "q": "As software handles more routine tasks, how will human problem-solving change in the future?",
        "question": "As software handles more routine tasks, how will human problem-solving change in the future?",
        "answer": "As software takes care of repetitive troubleshooting and data crunching, human problem-solving will shift toward ambiguous situations involving ethics, customer empathy, and competing human priorities where there is no single tidy formula.",
        "frame": "软件接管常规流程 -> 人类聚焦模糊、伦理与共情决策",
        "samplePoints": [
          "Routine troubleshooting will largely be automated, leaving humans to tackle messy, ambiguous situations.",
          "People will need stronger judgment to verify tool outputs and weigh human trade-offs."
        ]
      },
      {
        "id": "jan27-p3-06-6",
        "stage": "describe",
        "q": "What everyday problems do people commonly turn to friends or family for help with?",
        "question": "What everyday problems do people commonly turn to friends or family for help with?",
        "answer": "Career crossroads, flat-hunting decisions, and relationship dilemmas probably top the list. People also lean on handy friends for practical fixes like assembling furniture, troubleshooting a stubborn laptop, or reviewing a CV before a big interview.",
        "frame": "情感/重大决定咨询 + 生活实用互助两类并举",
        "samplePoints": [
          "Career decisions, housing choices, and personal dilemmas.",
          "Practical favours like tech fixes or interview prep."
        ]
      },
      {
        "id": "jan27-p3-06-7",
        "stage": "reason",
        "q": "Why can stepping away from a tough problem for a short break sometimes help you solve it?",
        "question": "Why can stepping away from a tough problem for a short break sometimes help you solve it?",
        "answer": "When you stare at the same issue for hours, your brain gets locked into one narrow track. Going for a short walk or sleeping on it lets your mind reset, so when you return, an obvious flaw or simpler angle often jumps right out at you.",
        "frame": "解释思维定式/隧道视野 -> 休息重置后换角度顿悟",
        "samplePoints": [
          "Breaks interrupt tunnel vision and mental fatigue.",
          "Fresh perspective reveals simpler angles you missed earlier."
        ]
      },
      {
        "id": "jan27-p3-06-8",
        "stage": "compare",
        "q": "Do you think life experience or formal education plays a bigger role in solving real-world problems?",
        "question": "Do you think life experience or formal education plays a bigger role in solving real-world problems?",
        "answer": "Formal education gives you structured analytical tools and reliable methods, which is vital in fields like medicine or engineering. In messy day-to-day life, though, real experience—especially having handled a few setbacks—usually counts more because real problems rarely follow textbook rules.",
        "frame": "肯定专业学科中正规教育的基础 -> 指出日常复杂情境中实战经验更关键",
        "samplePoints": [
          "Education builds analytical frameworks for technical fields.",
          "Real experience builds composure and judgement in messy situations."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-07",
    "season": "jan27",
    "category": "place",
    "categoryZh": "地点",
    "title": "Describe a lively street or neighbourhood you like visiting",
    "topic": "Describe a lively street or neighbourhood you like visiting",
    "zh": "你喜欢逛的热闹街区",
    "cueCard": {
      "prompt": "Describe a lively street or neighbourhood you like visiting.",
      "bullets": [
        "where it is",
        "what you can see and do there",
        "how often you go there",
        "and explain why you enjoy spending time in this area"
      ]
    },
    "say": [
      "where it is",
      "what you can see and do there",
      "how often you go there",
      "and explain why you enjoy spending time in this area"
    ],
    "collocations": [
      {
        "phrase": "soak up the atmosphere",
        "type": "v+n",
        "zh": "沉浸感受氛围",
        "example": "I love grabbing a bench there just to soak up the atmosphere."
      },
      {
        "phrase": "tree-lined avenue",
        "type": "adj+n",
        "zh": "林荫大道",
        "example": "The narrow tree-lined avenue stays cool even in July."
      },
      {
        "phrase": "independent boutiques",
        "type": "adj+n",
        "zh": "独立精品小店",
        "example": "Instead of big chains, the street is packed with independent boutiques."
      },
      {
        "phrase": "bustling with energy",
        "type": "adj+prep",
        "zh": "充满活力、熙熙攘攘",
        "example": "By Friday evening, the whole block is bustling with energy."
      },
      {
        "phrase": "wander around aimlessly",
        "type": "v+adv",
        "zh": "漫无目的地闲逛",
        "example": "It is the kind of place where you can wander around aimlessly for hours."
      },
      {
        "phrase": "street-food stalls",
        "type": "n+n",
        "zh": "街头小吃摊",
        "example": "A row of street-food stalls opens up right after sunset."
      },
      {
        "phrase": "strong sense of community",
        "type": "adj+n",
        "zh": "浓厚的社区感",
        "example": "Shopkeepers know their regulars by name, which creates a strong sense of community."
      },
      {
        "phrase": "blend of old and new",
        "type": "n+prep+n",
        "zh": "新旧交融",
        "example": "What makes the area special is its natural blend of old and new."
      }
    ],
    "sampleAnswer": "One lively neighbourhood I never get tired of visiting is the old canal quarter on the east side of my city. It's only about twenty minutes from my flat by subway, so I usually head over there every couple of weekends, especially on sunny Saturday afternoons. The heart of the area is a narrow, tree-lined avenue flanked by two-storey brick townhouses that have been turned into independent boutiques, tiny record shops, and cosy bakeries. What really draws me in is the natural blend of old and new. Right next to a minimalist espresso bar, you'll still find an elderly tailor who has been mending jackets in the same doorway for forty years. After five o'clock, a cluster of street-food stalls sets up near the footbridge, and the whole block is bustling with energy—musicians playing acoustic guitar, neighbours chatting on folding stools, and the smell of roasted chestnuts drifting through the air. Honestly, I rarely go there with a shopping list. I much prefer to wander around aimlessly, browse a few vinyl crates, and grab a takeaway tea so I can sit by the water and soak up the atmosphere. Unlike the gleaming downtown malls that feel identical everywhere, this street has a strong sense of community and genuine character. Whenever I've had a draining week indoors, an afternoon there always lifts my spirits. I've taken several visiting friends there over the past year, and every single one of them ended up spending twice as long browsing the little bakeries and bookstalls as we had planned. It's the kind of street that makes a huge city feel warm and liveable.",
    "phrases": [
      {
        "phrase": "a strong sense of community",
        "zh": "浓厚的社区归属感",
        "usage": "评价街区邻里互动氛围"
      },
      {
        "phrase": "lift my spirits",
        "zh": "让我心情振奋起来",
        "usage": "替代 make me happy 的高分表达"
      },
      {
        "phrase": "genuine character",
        "zh": "地道独特的气质",
        "usage": "对比千篇一律的商业区"
      },
      {
        "phrase": "soak up the atmosphere",
        "zh": "沉浸感受氛围",
        "usage": "描述在热闹街区闲逛的体验"
      },
      {
        "phrase": "off the beaten track",
        "zh": "远离常规游客路线",
        "usage": "介绍本地人常去的小众街区"
      }
    ],
    "pitfalls": [
      {
        "wrong": "This street is very热闹 / very crowd.",
        "right": "This street has a lively, bustling vibe.",
        "tip": "crowd 是名词或动词，形容词应为 crowded；表达正面“热闹”用 lively / bustling 比 crowded 更贴切。"
      },
      {
        "wrong": "There are full of small shops.",
        "right": "The street is lined with independent little shops.",
        "tip": "there be 不能直接接 full of，应说 The street is full of... 或 is lined with...。"
      },
      {
        "wrong": "It can relax my pressure.",
        "right": "It helps me unwind after a draining week.",
        "tip": "relax 不能直接搭配 pressure，表达减压用 unwind / relieve stress。"
      },
      {
        "wrong": "go there to feel the local life",
        "right": "head there to soak up the everyday local rhythm",
        "tip": "feel the life 略显中式直译，用 soak up / experience the local rhythm 更地道。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "soak up the atmosphere",
        "focus": "linking",
        "guide": "soak_up the AT-mo-sphere",
        "tip": "soak 与 up 连读，the 在元音前读 /ðiː/，atmosphere 重音在首音节。"
      },
      {
        "target": "bustling with energy",
        "focus": "stress",
        "guide": "BUS-tling with EN-er-gy",
        "tip": "bustling 中的 t 不发音，读 /ˈbʌslɪŋ/，energy 重音在第一音节。"
      },
      {
        "target": "blend of old and new",
        "focus": "weak-form",
        "guide": "BLEND əv OLD ən NEW",
        "tip": "of 和 and 分别弱读为 /əv/ 和 /ən/，让三个实词自然突出。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-07-1",
        "stage": "describe",
        "q": "What makes a city neighbourhood feel lively and welcoming?",
        "question": "What makes a city neighbourhood feel lively and welcoming?",
        "answer": "A good mix of independent shops, shady pavements, and plenty of benches where people actually feel invited to linger. When a neighbourhood has fruit stalls, cafés, and families strolling around at different hours of the day, it naturally feels safe and alive.",
        "frame": "硬件配套(小店/人行道/座椅) -> 全时段人流画面 -> 点出安全与活力",
        "samplePoints": [
          "Wide pavements, outdoor seating, and small ground-floor shops invite people to linger.",
          "A mix of local residents and visitors keeps the street active throughout the day."
        ]
      },
      {
        "id": "jan27-p3-07-2",
        "stage": "reason",
        "q": "Why do some historic neighbourhoods lose their original charm as they become popular?",
        "question": "Why do some historic neighbourhoods lose their original charm as they become popular?",
        "answer": "Once a street goes viral online, commercial rents shoot up very quickly. Long-standing noodle shops and tailors get priced out and replaced by identical souvenir stalls or chain milk-tea shops, so the district ends up catering only to tourists rather than local residents.",
        "frame": "网红效应推高租金 -> 老店被连锁/纪念品店替代 -> 失去本地生活感",
        "samplePoints": [
          "Rising rents often force long-standing family shops to close down.",
          "They get replaced by generic souvenir stores or national chains aimed only at tourists."
        ]
      },
      {
        "id": "jan27-p3-07-3",
        "stage": "compare",
        "q": "Do older residents and younger visitors usually look for different things in a neighbourhood?",
        "question": "Do older residents and younger visitors usually look for different things in a neighbourhood?",
        "answer": "Usually yes. Older residents care most about quiet evenings, affordable wet markets, and safe, flat pavements for walking. Younger visitors tend to gravitate toward late-night eateries, quirky independent cafés, and photogenic street corners.",
        "frame": "对比老年居民(安静/平价菜场/步行安全) vs 年轻访客(夜宵/特色咖啡/打卡)",
        "samplePoints": [
          "Older residents tend to value quiet evenings, convenient grocery markets, and safe footpaths.",
          "Younger visitors are often drawn to late-night cafés, live music, and trendy dining spots."
        ]
      },
      {
        "id": "jan27-p3-07-4",
        "stage": "reason",
        "q": "Why do many people still enjoy walking down a busy shopping street when online shopping is so convenient?",
        "question": "Why do many people still enjoy walking down a busy shopping street when online shopping is so convenient?",
        "answer": "Online shopping is unbeatable for speed, yet it is completely solitary and transactional. Strolling down a lively street gives you fresh air, unexpected discoveries in shop windows, and the simple pleasure of grabbing a snack while catching up with a friend.",
        "frame": "承认网购效率 -> 突出线下逛街的社交感、偶遇惊喜与感官体验",
        "samplePoints": [
          "Walking around gives you spontaneous discoveries that an algorithm rarely offers.",
          "It is also a social outing where people meet friends and enjoy the street vibe."
        ]
      },
      {
        "id": "jan27-p3-07-5",
        "stage": "speculate",
        "q": "How might pedestrian-friendly neighbourhoods change urban design in the future?",
        "question": "How might pedestrian-friendly neighbourhoods change urban design in the future?",
        "answer": "More cities are already reclaiming narrow lanes from private cars and turning them into tree-lined walking and cycling zones. Over time, that shift should encourage smaller neighbourhood hubs where residents can handle most daily errands on foot.",
        "frame": "指出去汽车化步行街趋势 -> 展望15分钟步行社区普及",
        "samplePoints": [
          "More cities are likely to restrict private cars in central blocks to cut noise and pollution.",
          "We will probably see more flexible public squares that host markets by day and outdoor cinema at night."
        ]
      },
      {
        "id": "jan27-p3-07-6",
        "stage": "describe",
        "q": "What types of small shops or stalls help give a street its own personality?",
        "question": "What types of small shops or stalls help give a street its own personality?",
        "answer": "Family-run bakeries, second-hand bookshops, flower stalls, and tiny repair shops add instant warmth. Because each owner curates their space differently, no two blocks end up looking the same.",
        "frame": "列举具烟火气的小店类型 -> 点出店主个性化经营带来的差异感",
        "samplePoints": [
          "Independent bakeries, florists, and bookstalls.",
          "Personal curation prevents streets from looking identical."
        ]
      },
      {
        "id": "jan27-p3-07-7",
        "stage": "reason",
        "q": "Why can rapid commercial development sometimes create tension with long-time residents?",
        "question": "Why can rapid commercial development sometimes create tension with long-time residents?",
        "answer": "Rising living costs, weekend crowds, and late-night noise can quickly disrupt a quiet community. If residents feel they were never consulted before changes happened, resentment builds even when the new shops look attractive.",
        "frame": "生活成本+噪音拥挤 -> 缺乏居民参与感引发不满",
        "samplePoints": [
          "Higher rents, noise, and weekend congestion.",
          "Lack of resident consultation fuels frustration."
        ]
      },
      {
        "id": "jan27-p3-07-8",
        "stage": "compare",
        "q": "Is it better to live right on a lively street or in a quiet side lane nearby?",
        "question": "Is it better to live right on a lively street or in a quiet side lane nearby?",
        "answer": "A quiet side lane five minutes away gives you the best of both worlds. You can step out for dinner or a lively evening stroll whenever you feel like it, yet still sleep soundly without delivery scooters buzzing below your bedroom window.",
        "frame": "给出明确偏好(闹中取静) -> 兼顾便利与睡眠质量",
        "samplePoints": [
          "Easy walking access to shops and restaurants.",
          "Peaceful nights away from street noise and crowds."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-08",
    "season": "jan27",
    "category": "place",
    "categoryZh": "地点",
    "title": "Describe a public park or garden where you like to unwind",
    "topic": "Describe a public park or garden where you like to unwind",
    "zh": "你喜欢放松的公园或花园",
    "cueCard": {
      "prompt": "Describe a public park or garden where you like to unwind.",
      "bullets": [
        "where it is located",
        "what it looks like",
        "what you usually do when you go there",
        "and explain why it helps you relax"
      ]
    },
    "say": [
      "where it is located",
      "what it looks like",
      "what you usually do when you go there",
      "and explain why it helps you relax"
    ],
    "collocations": [
      {
        "phrase": "escape the hustle and bustle",
        "type": "v+n",
        "zh": "逃离喧嚣",
        "example": "Five minutes inside the gate, you completely escape the hustle and bustle."
      },
      {
        "phrase": "winding footpaths",
        "type": "adj+n",
        "zh": "蜿蜒小径",
        "example": "The park has winding footpaths shaded by tall willow trees."
      },
      {
        "phrase": "stretch my legs",
        "type": "v+n",
        "zh": "舒展筋骨、散散步",
        "example": "I head over after lunch just to stretch my legs for half an hour."
      },
      {
        "phrase": "lush greenery",
        "type": "adj+n",
        "zh": "郁郁葱葱的绿意",
        "example": "Looking at lush greenery gives my eyes a break from screens."
      },
      {
        "phrase": "recharge my batteries",
        "type": "v+n",
        "zh": "给自己充电恢复精力",
        "example": "A quiet hour by the pond always helps me recharge my batteries."
      },
      {
        "phrase": "well-kept lawns",
        "type": "adj+n",
        "zh": "打理整洁的草坪",
        "example": "Families spread picnic blankets across the well-kept lawns on Sundays."
      },
      {
        "phrase": "gentle breeze",
        "type": "adj+n",
        "zh": "轻柔微风",
        "example": "Even on warm days, a gentle breeze blows across the lake."
      },
      {
        "phrase": "switch off completely",
        "type": "v+adv",
        "zh": "彻底放空放松",
        "example": "Sitting under the oak trees is one of the few places where I can switch off completely."
      }
    ],
    "sampleAnswer": "My favourite spot to unwind is a botanical park tucked behind the old university campus, about fifteen minutes by bike from where I live. Even though it's surrounded by busy main roads, the moment you step through the stone archway, you feel as if you've escaped the hustle and bustle completely. Instead of one huge flat lawn, the park is designed around a quiet lotus pond linked by winding footpaths and wooden footbridges. There's lush greenery everywhere—bamboo groves, weeping willows, and small flowerbeds that change colour with every season. I usually go there on Sunday mornings with a paperback and a flask of iced tea. First, I do a slow loop around the water to stretch my legs and watch older residents practising tai chi on the well-kept lawns. After that, I claim my favourite wooden bench under a giant cedar tree where a gentle breeze drifts off the pond. I don't listen to podcasts or check emails there; I just read a couple of chapters or watch the ducks paddle past. Honestly, living in a high-rise apartment means I spend most of the week staring at glowing screens, so being surrounded by real trees and birdsong helps me switch off completely. An hour in that garden always feels like hitting a reset button, and I cycle home with my batteries completely recharged for Monday. Even in winter, when most of the flowerbeds are bare, I still bundle up in a warm scarf and walk a couple of slow loops around the pond. Having a peaceful green corner just ten minutes from home feels like a genuine luxury in a busy city.",
    "phrases": [
      {
        "phrase": "switch off completely",
        "zh": "彻底放空/切断工作思绪",
        "usage": "形容在公园里完全放松下来"
      },
      {
        "phrase": "hit a reset button",
        "zh": "按下重启键",
        "usage": "形象表达短暂休息后恢复精力"
      },
      {
        "phrase": "recharge my batteries",
        "zh": "给自己充电恢复活力",
        "usage": "自然口语习语，适合休闲类话题"
      },
      {
        "phrase": "bundle up",
        "zh": "穿得暖暖和和",
        "usage": "描述冬天出门散步的细节"
      },
      {
        "phrase": "a genuine luxury",
        "zh": "难得的奢侈享受",
        "usage": "强调大城市中安静绿地的珍贵"
      }
    ],
    "pitfalls": [
      {
        "wrong": "breathe the fresh airs",
        "right": "breathe in the fresh air",
        "tip": "air 表“空气”时为不可数名词，不能加 s。"
      },
      {
        "wrong": "There are many green plants and grasses.",
        "right": "There is plenty of lush greenery and open lawn.",
        "tip": "grass 作“草地”通常不可数，用 greenery / lawn 更自然高级。"
      },
      {
        "wrong": "relax myself in the park",
        "right": "unwind in the park",
        "tip": "英语中 relax 作不及物动词即可，无需说 relax myself。"
      },
      {
        "wrong": "listen the birds singing",
        "right": "listen to the birdsong",
        "tip": "listen 后不可漏掉介词 to，用 birdsong 更简洁地道。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "hustle and bustle",
        "focus": "weak-form",
        "guide": "HUS-tle ən BUS-tle",
        "tip": "hustle 和 bustle 中的 t 都不发音，and 弱读成 /ən/，读起来轻快有韵律。"
      },
      {
        "target": "switch off completely",
        "focus": "linking",
        "guide": "switch_OFF com-PLETE-ly",
        "tip": "switch 与 off 连读，completely 重音在第二音节 PLETE。"
      },
      {
        "target": "stretch my legs",
        "focus": "stress",
        "guide": "STRETCH my LEGS",
        "tip": "stretch 结尾 /tʃ/ 要发清楚，legs 结尾浊辅音 /z/ 不要清化成 /s/。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-08-1",
        "stage": "describe",
        "q": "How do people of different ages make use of public parks in your country?",
        "question": "How do people of different ages make use of public parks in your country?",
        "answer": "You can practically tell the time of day by who is there. Early mornings belong to older residents practising tai chi or brisk walking, afternoons bring parents with toddlers, and evenings fill up with young office workers jogging or sitting on benches to decompress.",
        "frame": "按早/午/晚时间轴展开 -> 描绘老中青三代不同用法",
        "samplePoints": [
          "Early in the morning, retirees gather for tai chi, brisk walks, or choir practice.",
          "In the afternoon and at weekends, families bring children to play while young adults jog or picnic."
        ]
      },
      {
        "id": "jan27-p3-08-2",
        "stage": "reason",
        "q": "Why are green spaces considered essential for mental well-being in big cities?",
        "question": "Why are green spaces considered essential for mental well-being in big cities?",
        "answer": "City life bombards your senses with traffic noise, concrete walls, and constant phone alerts. Spending even twenty minutes under real trees lowers stress levels, gives tired eyes a break from screens, and offers a free space where nobody expects you to spend money.",
        "frame": "对比城市感官过载 -> 指出绿地的减压与免费公共属性",
        "samplePoints": [
          "Natural light, trees, and open skies lower stress levels after long hours indoors.",
          "Parks offer a free third space where anyone can relax without feeling pressured to spend money."
        ]
      },
      {
        "id": "jan27-p3-08-3",
        "stage": "compare",
        "q": "Is it better for a city to build one large central park or many small pocket parks?",
        "question": "Is it better for a city to build one large central park or many small pocket parks?",
        "answer": "If a city has to prioritise, a network of small pocket parks usually serves more residents day to day. A grand central park is lovely for weekend outings, yet people are far more likely to take a daily walk if there is a shady green corner within five minutes of their flat.",
        "frame": "权衡大公园(周末出游) vs 口袋公园(日常高频可达) -> 得出实用结论",
        "samplePoints": [
          "A large park supports wildlife, long running trails, and big community events.",
          "Small pocket parks, though, put greenery within a five-minute walk of far more residents."
        ]
      },
      {
        "id": "jan27-p3-08-4",
        "stage": "reason",
        "q": "Why do some public parks become neglected over time?",
        "question": "Why do some public parks become neglected over time?",
        "answer": "Tight municipal maintenance budgets are often the main culprit—once benches break or lighting fails, fewer people feel comfortable visiting, and an empty park deteriorates even faster. Poor initial design with too little shade or awkward entrances also keeps locals away.",
        "frame": "维护预算不足导致恶性循环 + 初期设计缺乏遮阴或入口不便",
        "samplePoints": [
          "Tight municipal budgets sometimes leave little money for upkeep, lighting, or bench repairs.",
          "If a park feels poorly maintained, fewer people visit, which creates a downward spiral."
        ]
      },
      {
        "id": "jan27-p3-08-5",
        "stage": "speculate",
        "q": "How might urban parks evolve as cities become denser and summers get hotter?",
        "question": "How might urban parks evolve as cities become denser and summers get hotter?",
        "answer": "Urban parks will probably work much harder as climate buffers, featuring denser tree canopies, rainwater gardens, and rooftop green corridors on public buildings. Cities may also add misting stations and better evening lighting so people can exercise safely after sunset.",
        "frame": "应对城市密度与酷暑 -> 提出遮阴、雨水花园、屋顶绿化与夜间照明",
        "samplePoints": [
          "Planners will probably prioritise dense tree canopies, misting zones, and shaded seating to cool streets.",
          "Rooftop gardens and green corridors along old rail lines will likely become much more common."
        ]
      },
      {
        "id": "jan27-p3-08-6",
        "stage": "describe",
        "q": "What facilities make a public park truly friendly for both children and elderly visitors?",
        "question": "What facilities make a public park truly friendly for both children and elderly visitors?",
        "answer": "Smooth, step-free paths, plenty of shaded benches with backrests, clean public toilets, and clearly separated zones for active play and quiet sitting make a massive difference. Good drinking-water fountains and clear signposts also help everyone stay comfortable.",
        "frame": "无障碍步道+遮阴靠背椅+公厕+动静分区 -> 兼顾一老一小需求",
        "samplePoints": [
          "Step-free paths, shaded benches, and clean toilets.",
          "Separate zones for playgrounds and quiet strolling."
        ]
      },
      {
        "id": "jan27-p3-08-7",
        "stage": "reason",
        "q": "Should entrance to large botanical gardens or city parks always be free of charge?",
        "question": "Should entrance to large botanical gardens or city parks always be free of charge?",
        "answer": "Ordinary neighbourhood parks should definitely stay free so every resident has equal access to nature. For specialised botanical gardens with rare glasshouses that cost a fortune to maintain, a modest ticket fee with free days for locals and seniors feels fair.",
        "frame": "区分普通公园(必须免费) vs 珍稀植物园(低票价+本地免费日)",
        "samplePoints": [
          "Everyday parks should remain free public goods.",
          "Specialised conservatories can charge modest upkeep fees with concessions."
        ]
      },
      {
        "id": "jan27-p3-08-8",
        "stage": "compare",
        "q": "Do you think people appreciate nature more when they live in a big city or in the countryside?",
        "question": "Do you think people appreciate nature more when they live in a big city or in the countryside?",
        "answer": "People in the countryside often know nature more deeply through seasons and farming, yet they can sometimes take scenic hills for granted. City residents see far less greenery daily, so a blooming tree or a quiet lakeside sunset can feel surprisingly precious to them.",
        "frame": "对比乡村(熟悉但易习以为常) vs 城市(稀缺反而格外珍惜)",
        "samplePoints": [
          "Rural residents have deeper practical familiarity with seasons.",
          "Urban dwellers often treasure small pockets of greenery intensely."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-09",
    "season": "jan27",
    "category": "place",
    "categoryZh": "地点",
    "title": "Describe a café or study space where you get a lot of work done",
    "topic": "Describe a café or study space where you get a lot of work done",
    "zh": "让你效率很高的咖啡馆或学习空间",
    "cueCard": {
      "prompt": "Describe a café or study space where you get a lot of work done.",
      "bullets": [
        "where this place is",
        "what the interior and atmosphere are like",
        "what kind of tasks you usually do there",
        "and explain why you are especially productive in this space"
      ]
    },
    "say": [
      "where this place is",
      "what the interior and atmosphere are like",
      "what kind of tasks you usually do there",
      "and explain why you are especially productive in this space"
    ],
    "collocations": [
      {
        "phrase": "get into the zone",
        "type": "v+prep",
        "zh": "进入专注状态",
        "example": "Once I put my headphones on there, I get into the zone within minutes."
      },
      {
        "phrase": "plenty of natural light",
        "type": "n+prep+n",
        "zh": "充足的自然采光",
        "example": "The big corner windows let in plenty of natural light all afternoon."
      },
      {
        "phrase": "gentle background hum",
        "type": "adj+n",
        "zh": "柔和的背景人声",
        "example": "A gentle background hum actually helps me focus better than dead silence."
      },
      {
        "phrase": "power through a task",
        "type": "v+prep",
        "zh": "一鼓作气完成任务",
        "example": "I can power through a whole report in two hours at that counter."
      },
      {
        "phrase": "minimal distractions",
        "type": "adj+n",
        "zh": "极少的干扰",
        "example": "Leaving my chores at home gives me minimal distractions."
      },
      {
        "phrase": "spacious wooden tables",
        "type": "adj+n",
        "zh": "宽敞的木桌",
        "example": "Unlike cramped cafés, it has spacious wooden tables with handy power sockets."
      },
      {
        "phrase": "change of scenery",
        "type": "n+prep+n",
        "zh": "换个环境",
        "example": "Sometimes a simple change of scenery breaks writer's block immediately."
      },
      {
        "phrase": "quietly focused crowd",
        "type": "adj+n",
        "zh": "安静专注的人群",
        "example": "Sitting among a quietly focused crowd keeps me from scrolling on my phone."
      }
    ],
    "sampleAnswer": "Whenever I have a big writing deadline or a tough exam review, I head to a small independent café called Cedar Roasters, just two blocks away from the public library. It sits on the second floor above a flower shop, so you don't get the noise of traffic right outside. Inside, the space is bright and uncluttered, with tall windows that let in plenty of natural light and long, spacious wooden tables lined with power sockets. Unlike trendier spots that blast loud pop music, the owner keeps the playlist low and instrumental, so all you hear is a gentle background hum of espresso steam and quiet typing. I usually go there on weekday mornings to draft long documents, read dense articles, or plan out my week. Honestly, I get twice as much done there as I do at home. At home, there's always laundry staring at me or a bed tempting me for a quick nap, whereas sitting in this café gives me a clean change of scenery with minimal distractions. On top of that, most regulars are freelancers or graduate students—a quietly focused crowd. Seeing everyone else deeply absorbed in their laptops gives me a subtle push to get into the zone and power through my to-do list. By the time I finish my coffee two hours later, I've usually knocked out the hardest task of the day and can head home feeling genuinely accomplished. I've even made a quiet rule with myself never to open social media while I'm sitting at that window counter, so the moment I smell roasted beans there, my brain automatically slips straight into focus mode.",
    "phrases": [
      {
        "phrase": "power through my to-do list",
        "zh": "一口气高效刷完待办清单",
        "usage": "比 finish my tasks 更有动力感"
      },
      {
        "phrase": "knock out the hardest task",
        "zh": "搞定最难的一项任务",
        "usage": "地道职场/学习口语表达"
      },
      {
        "phrase": "slip straight into focus mode",
        "zh": "瞬间进入专注模式",
        "usage": "描述环境触发条件反射般的效率"
      },
      {
        "phrase": "gentle background buzz",
        "zh": "恰到好处的背景白噪音",
        "usage": "形容咖啡馆不吵不闹的氛围"
      },
      {
        "phrase": "feel genuinely accomplished",
        "zh": "感到实打实的成就感",
        "usage": "高分收尾，表达高效完成后的满足"
      }
    ],
    "pitfalls": [
      {
        "wrong": "improve my study efficiency very much",
        "right": "help me get far more done in less time",
        "tip": "improve efficiency very much 过于书面和生硬，口语用 get more done / stay focused 更自然。"
      },
      {
        "wrong": "There are a quiet environment and good Wi-Fi.",
        "right": "It has a calm atmosphere and reliable Wi-Fi.",
        "tip": "environment 多指大环境或自然环境，室内氛围用 atmosphere / vibe；且 there be 遵循就近原则。"
      },
      {
        "wrong": "I can concentrate my attention easily.",
        "right": "I can concentrate easily without getting distracted.",
        "tip": "concentrate 本身已含“集中注意力”之意，无需加 my attention。"
      },
      {
        "wrong": "order a cup of coffee and sit all the afternoon",
        "right": "order a coffee and spend the whole afternoon working",
        "tip": "表示“整个下午”用 all afternoon 或 the whole afternoon，不加 the 在 all 后。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "change of scenery",
        "focus": "weak-form",
        "guide": "CHANGE əv SCE-ne-ry",
        "tip": "of 弱读成 /əv/，scenery 重音在首音节 SCE，读 /ˈsiːnəri/。"
      },
      {
        "target": "get into the zone",
        "focus": "linking",
        "guide": "get_IN-to the ZONE",
        "tip": "get 与 into 连读，重音落在 IN 和 ZONE 上，语调干脆。"
      },
      {
        "target": "minimal distractions",
        "focus": "stress",
        "guide": "MIN-i-mal dis-TRAC-tions",
        "tip": "minimal 重音在第一音节 MIN，distractions 重音在第二音节 TRAC。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-09-1",
        "stage": "describe",
        "q": "Where do students and remote workers usually go when they want to focus outside home?",
        "question": "Where do students and remote workers usually go when they want to focus outside home?",
        "answer": "Public libraries, quiet neighbourhood cafés, and university reading rooms are probably the top three choices. Lately, paid self-study rooms with individual cubicles and desk lamps have also become hugely popular among students preparing for big exams.",
        "frame": "列举三大常规去处 -> 补充近年流行的付费自习室现象",
        "samplePoints": [
          "Public libraries, quiet neighbourhood cafés, and paid self-study rooms are the top choices.",
          "Some people also book hot-desks in co-working spaces when they need fast Wi-Fi and meeting booths."
        ]
      },
      {
        "id": "jan27-p3-09-2",
        "stage": "reason",
        "q": "Why do some people concentrate better in a café than in a completely silent room?",
        "question": "Why do some people concentrate better in a café than in a completely silent room?",
        "answer": "Complete silence can actually feel oddly tense, making every small cough or ticking clock distracting. A gentle hum of conversation and espresso machines creates steady white noise, and seeing other people typing nearby gives you subtle peer motivation to stay on task.",
        "frame": "绝对安静的压迫感 vs 适度白噪音+同伴氛围带来的“轻监督”",
        "samplePoints": [
          "Soft ambient noise can mask sudden sounds and keep the brain mildly alert.",
          "Being visible to other focused people creates gentle social pressure to stay off social media."
        ]
      },
      {
        "id": "jan27-p3-09-3",
        "stage": "compare",
        "q": "How does working in a public library compare with working in a coffee shop?",
        "question": "How does working in a public library compare with working in a coffee shop?",
        "answer": "A public library is free, spacious, and unbeatable for deep reading or exam prep when you need zero interruptions. A coffee shop costs a drink and can get noisy around lunchtime, yet it feels warmer, lets you take quick phone calls, and allows snacks at your table.",
        "frame": "对比图书馆(免费/深度静音) vs 咖啡馆(消费/氛围轻松/允许饮食通话)",
        "samplePoints": [
          "Libraries are free, quieter, and better for deep reading, though you cannot take calls or eat snacks.",
          "Coffee shops feel warmer and more relaxed, yet seating and noise levels can be unpredictable."
        ]
      },
      {
        "id": "jan27-p3-09-4",
        "stage": "reason",
        "q": "Why do some café owners limit laptop use during busy hours?",
        "question": "Why do some café owners limit laptop use during busy hours?",
        "answer": "It comes down to basic table turnover. If someone orders one cheap americano and occupies a four-seat table for six hours on a busy Saturday, the café loses several groups of paying customers—so setting laptop-free zones during peak hours is completely understandable.",
        "frame": "点明翻台率现实 -> 举周末占座例子 -> 理解划定无电脑区的合理性",
        "samplePoints": [
          "If customers nurse a single coffee for five hours, the shop loses tables during peak lunch trade.",
          "Owners also want to keep a lively social vibe rather than turning the whole room into a silent office."
        ]
      },
      {
        "id": "jan27-p3-09-5",
        "stage": "speculate",
        "q": "Will hybrid and remote work make neighbourhood co-working spaces more common in the future?",
        "question": "Will hybrid and remote work make neighbourhood co-working spaces more common in the future?",
        "answer": "Yes, I think neighbourhood co-working hubs will keep expanding. Many remote workers get cabin fever at home yet dread commuting an hour into the city centre, so a comfortable shared workspace ten minutes from their flat hits a very practical middle ground.",
        "frame": "居家易闷 vs 进城通勤累 -> 预测社区共享办公成为折中刚需",
        "samplePoints": [
          "Yes, many workers want to skip long commutes without being stuck at their kitchen table all week.",
          "Suburban high streets could easily convert empty offices into flexible, walkable study and work hubs."
        ]
      },
      {
        "id": "jan27-p3-09-6",
        "stage": "describe",
        "q": "What physical details in a workspace matter most for staying productive?",
        "question": "What physical details in a workspace matter most for staying productive?",
        "answer": "Natural daylight, a supportive chair at the right desk height, and steady power sockets make a huge difference. If the lighting is harsh or your back starts aching after forty minutes, even the strongest willpower cannot keep you focused.",
        "frame": "列举采光/座椅/电源三大细节 -> 说明生理舒适度直接影响专注时长",
        "samplePoints": [
          "Good daylight, ergonomic seating, and accessible power.",
          "Physical comfort prevents fatigue during long sessions."
        ]
      },
      {
        "id": "jan27-p3-09-7",
        "stage": "reason",
        "q": "Why do some people struggle to get serious work done inside their own bedroom?",
        "question": "Why do some people struggle to get serious work done inside their own bedroom?",
        "answer": "Because your brain strongly associates your bedroom with resting, scrolling, and sleeping. Without a clear physical boundary between work and leisure, it is far too easy to take a five-minute break on the bed and wake up an hour later.",
        "frame": "空间心理暗示冲突 -> 举“躺五分钟变一小时”的生活例子",
        "samplePoints": [
          "Mental association with sleep blurs focus.",
          "Lack of physical separation weakens work-rest boundaries."
        ]
      },
      {
        "id": "jan27-p3-09-8",
        "stage": "speculate",
        "q": "Will traditional public libraries still stay busy even though almost every book is available online?",
        "question": "Will traditional public libraries still stay busy even though almost every book is available online?",
        "answer": "Definitely, because libraries have evolved far beyond book warehouses. People visit them for free air-conditioned study desks, reliable Wi-Fi, quiet community space, and weekend workshops—things an e-book download can never replace.",
        "frame": "跳出“藏书楼”旧定位 -> 点出免费公共学习与社区空间价值",
        "samplePoints": [
          "Libraries serve as free, inclusive study and community hubs.",
          "Physical quiet space remains valuable in dense cities."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-10",
    "season": "jan27",
    "category": "place",
    "categoryZh": "地点",
    "title": "Describe a historic building or old town you have visited",
    "topic": "Describe a historic building or old town you have visited",
    "zh": "你参观过的历史建筑或古镇",
    "cueCard": {
      "prompt": "Describe a historic building or old town you have visited.",
      "bullets": [
        "where it is and when you visited it",
        "what it looks like",
        "what you learned about its history",
        "and explain why it stood out to you"
      ]
    },
    "say": [
      "where it is and when you visited it",
      "what it looks like",
      "what you learned about its history",
      "and explain why it stood out to you"
    ],
    "collocations": [
      {
        "phrase": "step back in time",
        "type": "v+prep",
        "zh": "仿佛穿越回过去",
        "example": "Walking along the cobbled lanes felt like stepping back in time."
      },
      {
        "phrase": "stand the test of time",
        "type": "v+n",
        "zh": "经受住时间考验",
        "example": "The wooden courtyard beams have stood the test of time remarkably well."
      },
      {
        "phrase": "intricate carvings",
        "type": "adj+n",
        "zh": "精美的雕刻",
        "example": "Every doorway was framed by intricate carvings of birds and clouds."
      },
      {
        "phrase": "well-preserved architecture",
        "type": "adj+n",
        "zh": "保存完好的建筑",
        "example": "The town is famous for its well-preserved architecture from the Ming era."
      },
      {
        "phrase": "rich cultural heritage",
        "type": "adj+n",
        "zh": "深厚的文化遗产",
        "example": "You can sense the rich cultural heritage in the layout of every alleyway."
      },
      {
        "phrase": "guided walking tour",
        "type": "adj+n",
        "zh": "导览步行游",
        "example": "Joining a guided walking tour helped me notice details I would have missed."
      },
      {
        "phrase": "quiet sense of dignity",
        "type": "adj+n",
        "zh": "沉静的庄重感",
        "example": "Even with visitors around, the old library kept a quiet sense of dignity."
      },
      {
        "phrase": "bring history to life",
        "type": "v+n",
        "zh": "让历史鲜活起来",
        "example": "Hearing stories about the merchants who lived there really brought history to life."
      }
    ],
    "sampleAnswer": "A historic place that really stayed with me is an old merchant town called Pingyao in northern China, which I visited with my parents during a crisp October break two years ago. What immediately hits you when you arrive is the massive grey city wall wrapping around the entire old quarter. Once you walk through the main gate, cars disappear, and you're strolling down narrow stone lanes lined with grey-brick courtyards and upturned tiled roofs. Honestly, it genuinely felt like stepping back in time. Because we wanted to understand more than just take photos, we joined a guided walking tour led by a local retired history teacher. She took us inside a former nineteenth-century bank—one of the earliest financial houses in the country—and pointed out the intricate carvings above the timber doorways as well as the clever underground vaults they used to guard silver. Hearing how clerks sent coded letters across provinces really brought history to life in a way textbooks never managed. What made Pingyao stand out to me, though, wasn't just its well-preserved architecture; it was the fact that ordinary families still live there. In the quieter back alleys, we saw grandparents shelling walnuts outside their doors and kids riding bikes past walls that have stood the test of time for centuries. That living, breathing connection to rich cultural heritage made the whole visit unforgettable, and I still recommend it to anyone looking for a slower trip. Every time I scroll back through the photos of those rain-washed stone lanes and quiet courtyards, I'm reminded how grounding it feels to walk somewhere that has outlasted generations of hurried city life.",
    "phrases": [
      {
        "phrase": "stand the test of time",
        "zh": "经受住时间的考验",
        "usage": "赞美古建筑历经数百年依然坚固动人"
      },
      {
        "phrase": "rich cultural heritage",
        "zh": "深厚的文化遗产",
        "usage": "总结古镇的历史底蕴"
      },
      {
        "phrase": "a slower trip",
        "zh": "放慢节奏的旅行",
        "usage": "自然对比打卡式景点游"
      },
      {
        "phrase": "step back in time",
        "zh": "仿佛穿越回过去",
        "usage": "形容走进古街区时的沉浸感"
      },
      {
        "phrase": "well-preserved details",
        "zh": "保存完好的细节",
        "usage": "夸赞雕花、石板路等建筑工艺"
      }
    ],
    "pitfalls": [
      {
        "wrong": "This old town has a long history of 500 years ago.",
        "right": "This old town has a history stretching back over 500 years.",
        "tip": "a history of 500 years 后面不能再加 ago，用 stretching back / dating back 更地道。"
      },
      {
        "wrong": "Many tourists come here to visit it.",
        "right": "It draws plenty of visitors all year round.",
        "tip": "避免平淡的 come here to visit，用 draw visitors / attract travellers 更自然。"
      },
      {
        "wrong": "protect the old buildings not to be destroyed",
        "right": "preserve historic buildings from being torn down",
        "tip": "表示“保护免受……”用 protect / preserve ... from doing，不要用 not to。"
      },
      {
        "wrong": "It is very worth to visit.",
        "right": "It is well worth a visit.",
        "tip": "worth 后接名词或动名词（worth visiting / worth a visit），不接不定式 to visit，且修饰 worth 用 well 不用 very。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "step back in time",
        "focus": "linking",
        "guide": "step back_in TIME",
        "tip": "back 与 in 连读，重音落在 step、back 和 TIME 上。"
      },
      {
        "target": "intricate carvings",
        "focus": "stress",
        "guide": "IN-tri-cate CAR-vings",
        "tip": "intricate 重音在第一音节 IN，不要错读成 in-TRI-cate。"
      },
      {
        "target": "well-preserved architecture",
        "focus": "stress",
        "guide": "well-pre-SERVED AR-chi-tec-ture",
        "tip": "architecture 重音在首音节 AR，ch 读 /k/，不要读成 /tʃ/。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-10-1",
        "stage": "describe",
        "q": "What kinds of historic sites attract the most visitors in your country?",
        "question": "What kinds of historic sites attract the most visitors in your country?",
        "answer": "Ancient palaces, well-preserved old water towns, and historic temple complexes probably draw the largest crowds. Visitors love places where they can walk through original courtyards and picture everyday life centuries ago, rather than just staring at objects behind glass.",
        "frame": "列举三大热门古迹类型 -> 点出沉浸式漫步比单纯看展柜更吸引人",
        "samplePoints": [
          "Ancient palaces, canal towns, and temples with striking architecture draw huge crowds.",
          "Former industrial buildings turned into art districts have also become popular with younger travellers."
        ]
      },
      {
        "id": "jan27-p3-10-2",
        "stage": "reason",
        "q": "Why is it worth spending public money to maintain old buildings?",
        "question": "Why is it worth spending public money to maintain old buildings?",
        "answer": "Once a historic building is demolished, you can never truly replace its craftsmanship or the neighbourhood memory attached to it. Maintaining these landmarks gives residents a shared sense of identity and often pays for itself over time through cultural tourism.",
        "frame": "强调不可再生性 -> 文化认同价值 + 长期文旅回报",
        "samplePoints": [
          "Historic buildings anchor a city's identity and give residents a tangible link to their past.",
          "Once an old street is demolished, you can never truly rebuild its craftsmanship or memory."
        ]
      },
      {
        "id": "jan27-p3-10-3",
        "stage": "compare",
        "q": "Should historic buildings be kept strictly as museums, or adapted for modern use?",
        "question": "Should historic buildings be kept strictly as museums, or adapted for modern use?",
        "answer": "Adapting them thoughtfully for modern use—like turning an old warehouse or courtyard house into a public library, tea house, or gallery—usually keeps them much more alive. Strictly roping everything off as a museum makes sense only for fragile, irreplaceable national treasures.",
        "frame": "优先支持活化利用 -> 举例图书馆/茶馆 -> 补充极脆弱国宝除外",
        "samplePoints": [
          "Rare landmarks deserve careful museum-level conservation so fragile interiors stay intact.",
          "For everyday heritage buildings, adapting them into bookshops or community centres keeps them alive and funds repairs."
        ]
      },
      {
        "id": "jan27-p3-10-4",
        "stage": "reason",
        "q": "Why do some young people find visiting historic sites less engaging than other trips?",
        "question": "Why do some young people find visiting historic sites less engaging than other trips?",
        "answer": "Sometimes the presentation feels dry—long plaques packed with dates and names do not tell a vivid human story. When sites add interactive walks, good audio guides, or local craft workshops, younger visitors tend to engage far more enthusiastically.",
        "frame": "指出展陈枯燥(只堆年份) -> 提出故事化导览与互动体验解法",
        "samplePoints": [
          "Long walls of tiny text plaques can feel dry if there is no human storytelling.",
          "Overcrowded peak-season sites also make it hard to slow down and appreciate the setting."
        ]
      },
      {
        "id": "jan27-p3-10-5",
        "stage": "speculate",
        "q": "How might digital technology change the way people experience historic places in the future?",
        "question": "How might digital technology change the way people experience historic places in the future?",
        "answer": "Augmented reality glasses and phone overlays will likely let visitors see how a ruined wall or faded courtyard looked in its prime without touching the actual structure. That way, sites stay protected while history feels far more tangible.",
        "frame": "预测 AR 实景复原应用 -> 兼顾文物无损保护与直观体验",
        "samplePoints": [
          "Augmented-reality apps could show visitors how ruined walls or old markets looked centuries ago.",
          "Virtual tours will also let people explore fragile sites without causing physical wear and tear."
        ]
      },
      {
        "id": "jan27-p3-10-6",
        "stage": "describe",
        "q": "What can visitors learn from walking through a historic neighbourhood that they cannot get from a textbook?",
        "question": "What can visitors learn from walking through a historic neighbourhood that they cannot get from a textbook?",
        "answer": "You immediately grasp the human scale of past life—how narrow the lanes were, how courtyards cooled the house in summer, and how neighbours lived side by side. Feeling the worn stone steps underfoot makes history real in a way printed pages rarely do.",
        "frame": "突出空间尺度与感官体验 -> 对比实地感受与书本文字",
        "samplePoints": [
          "Physical sense of scale, materials, and climate design.",
          "Tactile details make everyday history vivid and memorable."
        ]
      },
      {
        "id": "jan27-p3-10-7",
        "stage": "reason",
        "q": "Why do some historic towns struggle to balance resident life with heavy tourism?",
        "question": "Why do some historic towns struggle to balance resident life with heavy tourism?",
        "answer": "When tour groups pack narrow lanes from dawn till dusk, everyday tasks like grocery shopping or sleeping quietly become exhausting for locals. On top of that, rising rents often push original families out, turning a living town into an empty stage set at night.",
        "frame": "人流干扰日常 + 租金挤出原住民 -> 点出“空心化景区”隐忧",
        "samplePoints": [
          "Crowds and noise disrupt daily errands for locals.",
          "Rising property prices push long-time families away."
        ]
      },
      {
        "id": "jan27-p3-10-8",
        "stage": "compare",
        "q": "Do you think older people and younger people look at historic architecture differently?",
        "question": "Do you think older people and younger people look at historic architecture differently?",
        "answer": "Older visitors often feel a strong nostalgic link because those layouts resemble the streets they grew up in. Younger visitors tend to appreciate the craftsmanship, aesthetic contrast with glass skyscrapers, and how heritage spaces are reimagined for modern cafés or exhibitions.",
        "frame": "对比长辈(怀旧共鸣) vs 年轻人(审美反差与现代活化体验)",
        "samplePoints": [
          "Older generations feel personal nostalgia and continuity.",
          "Younger visitors value design craft and modern creative reuse."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-11",
    "season": "jan27",
    "category": "place",
    "categoryZh": "地点",
    "title": "Describe a coastal town or lakeside place you would love to visit again",
    "topic": "Describe a coastal town or lakeside place you would love to visit again",
    "zh": "你想再去的海滨小镇或湖畔之地",
    "cueCard": {
      "prompt": "Describe a coastal town or lakeside place you would love to visit again.",
      "bullets": [
        "where it is",
        "when you went there and who you went with",
        "what you did while you were there",
        "and explain why you would love to go back"
      ]
    },
    "say": [
      "where it is",
      "when you went there and who you went with",
      "what you did while you were there",
      "and explain why you would love to go back"
    ],
    "collocations": [
      {
        "phrase": "breathtaking view",
        "type": "adj+n",
        "zh": "令人惊叹的景色",
        "example": "We woke up to a breathtaking view of fishing boats drifting across the bay."
      },
      {
        "phrase": "laid-back pace of life",
        "type": "adj+n",
        "zh": "悠闲的生活节奏",
        "example": "Everyone fell in love with the town's laid-back pace of life."
      },
      {
        "phrase": "crystal-clear water",
        "type": "adj+n",
        "zh": "清澈见底的水",
        "example": "You could see smooth pebbles right through the crystal-clear water."
      },
      {
        "phrase": "watch the sun go down",
        "type": "v+n",
        "zh": "看日落",
        "example": "Every evening we walked to the pier to watch the sun go down."
      },
      {
        "phrase": "freshly caught seafood",
        "type": "adj+n",
        "zh": "新鲜捕捞的海鲜",
        "example": "A family-run diner near the harbour served freshly caught seafood at fair prices."
      },
      {
        "phrase": "stroll along the waterfront",
        "type": "v+prep",
        "zh": "沿着水岸漫步",
        "example": "After dinner, we would stroll along the waterfront listening to the waves."
      },
      {
        "phrase": "off the beaten track",
        "type": "prep+n",
        "zh": "远离常规旅游路线、小众清静",
        "example": "Because it is slightly off the beaten track, the beaches never feel packed."
      },
      {
        "phrase": "leave all my worries behind",
        "type": "v+n",
        "zh": "把烦恼抛在脑后",
        "example": "Just smelling the sea breeze made me leave all my worries behind."
      }
    ],
    "sampleAnswer": "A lakeside place I'm dying to visit again is a quiet town on the eastern shore of Erhai Lake in Yunnan. I went there with two close friends last spring right after a hectic work quarter, and we stayed for four days in a small guesthouse overlooking the water. Unlike the busier tourist strip on the opposite bank, our village was slightly off the beaten track, which meant mornings began with birdsong instead of tour buses. We rented bicycles and spent most of our time riding along the shoreline trail, stopping whenever a breathtaking view caught our eye. The lake had crystal-clear water that mirrored the snowy peaks in the distance, and the whole town ran on a wonderfully laid-back pace of life. In the afternoons, we'd grab iced coffee at a wooden terrace, stroll along the waterfront, and chat with local fishermen mending their nets. Every evening, we walked out to a stone jetty to watch the sun go down while the sky turned soft orange and violet, followed by a simple dinner of local lake fish and stir-fried greens. Honestly, four days flew by far too fast. I'd love to go back—maybe in late autumn this time—because being near wide open water has a calming effect I just can't replicate in the city. The moment you step off the train there, you feel like you can leave all your worries behind and just breathe at a human pace again. I've already told my best friend that we should book a long weekend there this autumn, skip the crowded viewpoints, and simply rent bicycles along the water until sunset.",
    "phrases": [
      {
        "phrase": "leave all your worries behind",
        "zh": "把烦恼抛在脑后",
        "usage": "形容度假时彻底卸下压力"
      },
      {
        "phrase": "breathe at a human pace",
        "zh": "按舒缓自然的生活节奏呼吸",
        "usage": "对比大城市快节奏的精彩表达"
      },
      {
        "phrase": "book a long weekend",
        "zh": "订一个三天小长假",
        "usage": "口语中表达短途出游计划"
      },
      {
        "phrase": "skip the crowded viewpoints",
        "zh": "避开人挤人的打卡观景台",
        "usage": "体现成熟自然的旅行偏好"
      },
      {
        "phrase": "have a calming effect",
        "zh": "有让人平静下来的魔力",
        "usage": "描述湖海自然风光对情绪的作用"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I want to go there again in the future time.",
        "right": "I would love to go back there sometime soon.",
        "tip": "in the future time 属中式冗余，说 in the future 或 sometime soon 即可。"
      },
      {
        "wrong": "The scenery there is very beautiful and attracts me.",
        "right": "The waterfront scenery is breathtaking and really draws me back.",
        "tip": "very beautiful 偏平淡，用 breathtaking / peaceful / scenic 更具画面感。"
      },
      {
        "wrong": "walk along the seaside to see the sunset",
        "right": "stroll along the waterfront to watch the sunset",
        "tip": "“看日落”通常用 watch the sunset，而非 see the sunset。"
      },
      {
        "wrong": "It has very clean water and fresh wind.",
        "right": "The water is crystal clear and there is a cool breeze.",
        "tip": "微风用 breeze 比 fresh wind 更地道自然。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "off the beaten track",
        "focus": "stress",
        "guide": "off the BEA-ten TRACK",
        "tip": "重音落在 BEA 和 TRACK，the 轻读成 /ðə/，整句节奏紧凑。"
      },
      {
        "target": "laid-back pace of life",
        "focus": "weak-form",
        "guide": "LAID-back PACE əv LIFE",
        "tip": "of 弱读为 /əv/，laid-back 两个音节用力均匀。"
      },
      {
        "target": "stroll along the waterfront",
        "focus": "linking",
        "guide": "stroll_a-LONG the WA-ter-front",
        "tip": "stroll 与 along 连读，waterfront 重音在第一音节 WA。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-11-1",
        "stage": "describe",
        "q": "What activities do people usually enjoy when they holiday near the sea or a lake?",
        "question": "What activities do people usually enjoy when they holiday near the sea or a lake?",
        "answer": "Cycling along the shoreline, sampling fresh local seafood, and watching the sunrise or sunset are classics. Younger travellers also love paddleboarding or kayaking in calm bays, while families often just spread out a picnic mat and let children play by the water.",
        "frame": "列举休闲经典项目 -> 补充年轻人水上运动与家庭野餐场景",
        "samplePoints": [
          "Active travellers go kayaking, paddleboarding, or cycling along the shore.",
          "Others simply want to read on the beach, try local seafood, and watch the sunset."
        ]
      },
      {
        "id": "jan27-p3-11-2",
        "stage": "reason",
        "q": "Why do so many people find being near water calming?",
        "question": "Why do so many people find being near water calming?",
        "answer": "There is something naturally soothing about the steady rhythm of waves and an open horizon without tall buildings blocking your view. Psychologically, open water makes everyday worries feel smaller and slows your breathing down almost without effort.",
        "frame": "听觉(水声节律)与视觉(开阔地平线)双感官 -> 延伸至心理减压",
        "samplePoints": [
          "The steady rhythm of waves and the wide horizon naturally slow down a racing mind.",
          "Waterfront spots also tend to have fresher air and fewer tall buildings blocking the sky."
        ]
      },
      {
        "id": "jan27-p3-11-3",
        "stage": "compare",
        "q": "Do you think it is better to return to a place you already love or explore somewhere completely new?",
        "question": "Do you think it is better to return to a place you already love or explore somewhere completely new?",
        "answer": "Both have their own charm. Returning to a place you already love removes all the planning stress—you know the best noodle stall and the quietest bench—whereas visiting somewhere brand new sparks curiosity and gives you fresh stories to bring home.",
        "frame": "对比重游(零攻略压力/熟悉松弛) vs 探新(新鲜感与探索欲)",
        "samplePoints": [
          "Going back to a familiar place lets you relax right away without rushing to tick off sights.",
          "Exploring somewhere new brings excitement and fresh perspectives, even if it takes more planning."
        ]
      },
      {
        "id": "jan27-p3-11-4",
        "stage": "reason",
        "q": "What environmental problems can heavy tourism cause in coastal or lakeside towns?",
        "question": "What environmental problems can heavy tourism cause in coastal or lakeside towns?",
        "answer": "Plastic litter along beaches, wastewater from overcrowded hotels, and noise from motorboats can quickly harm local fish and bird habitats. Overbuilding right next to the shoreline also ruins the very natural beauty that attracted visitors in the first place.",
        "frame": "垃圾/污水/噪音破坏生态 -> 过度开发反噬自然景观",
        "samplePoints": [
          "Litter, plastic waste, and wastewater runoff can quickly damage fragile water ecosystems.",
          "Overbuilding hotels right on the shore also ruins natural habitats and views."
        ]
      },
      {
        "id": "jan27-p3-11-5",
        "stage": "speculate",
        "q": "How might small waterfront towns balance tourism income with environmental protection in the future?",
        "question": "How might small waterfront towns balance tourism income with environmental protection in the future?",
        "answer": "Smart towns are limiting oversized resorts, banning single-use plastics near the water, and encouraging off-season visits so infrastructure is not overwhelmed in July and August. Charging a small eco-levy that goes directly into shoreline cleanup can also help.",
        "frame": "限建+减塑+错峰分流 -> 提出环保维护费专款专用",
        "samplePoints": [
          "Setting daily visitor caps and encouraging off-peak travel can ease pressure on local infrastructure.",
          "Investing tourist fees directly into water-treatment plants and eco-friendly transit will be key."
        ]
      },
      {
        "id": "jan27-p3-11-6",
        "stage": "describe",
        "q": "How does daily life in a small coastal town differ from life in a large inland metropolis?",
        "question": "How does daily life in a small coastal town differ from life in a large inland metropolis?",
        "answer": "The rhythm tends to follow the weather and the seasons much more closely—morning fish markets, quiet midday hours, and breezy evening walks. While there are fewer niche career options than in a metropolis, commutes are short and neighbours actually recognise one another.",
        "frame": "生活节奏随天气与季节走 -> 对比大城市职涯广度 vs 小镇短通勤与熟人社区",
        "samplePoints": [
          "Slower seasonal rhythm and shorter commutes.",
          "Fewer specialised jobs but stronger community familiarity."
        ]
      },
      {
        "id": "jan27-p3-11-7",
        "stage": "reason",
        "q": "Why do so many city workers dream of moving near the sea or a lake after they retire?",
        "question": "Why do so many city workers dream of moving near the sea or a lake after they retire?",
        "answer": "After decades of crowded subways and tight deadlines, clean air, gentle walks, and lower housing costs feel deeply appealing. Being close to water also encourages an active outdoor lifestyle without needing expensive gyms.",
        "frame": "逃离拥挤通勤 -> 追求好空气、低成本与轻松户外生活",
        "samplePoints": [
          "Cleaner air, quieter pace, and more affordable housing.",
          "Easy daily walking and outdoor relaxation."
        ]
      },
      {
        "id": "jan27-p3-11-8",
        "stage": "speculate",
        "q": "Could remote work lead more young professionals to live in scenic lakeside or coastal towns in the future?",
        "question": "Could remote work lead more young professionals to live in scenic lakeside or coastal towns in the future?",
        "answer": "To a point, yes—especially for freelancers, designers, and software engineers who only need fast fibre internet and a good rail link back to major hubs. That said, towns will need reliable healthcare and decent schools if they want young families to stay long term.",
        "frame": "肯定远程办公人群迁移趋势 -> 补充医疗与教育配套决定能否长居",
        "samplePoints": [
          "Remote tech and creative workers can relocate for lifestyle.",
          "Long-term stays still depend on healthcare, schools, and transit."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-12",
    "season": "jan27",
    "category": "place",
    "categoryZh": "地点",
    "title": "Describe a local market or independent bookshop you enjoy going to",
    "topic": "Describe a local market or independent bookshop you enjoy going to",
    "zh": "你常去的本地市集或独立书店",
    "cueCard": {
      "prompt": "Describe a local market or independent bookshop you enjoy going to.",
      "bullets": [
        "where it is and how you found it",
        "what kinds of things are sold there",
        "what makes it different from larger stores",
        "and explain why you like visiting it"
      ]
    },
    "say": [
      "where it is and how you found it",
      "what kinds of things are sold there",
      "what makes it different from larger stores",
      "and explain why you like visiting it"
    ],
    "collocations": [
      {
        "phrase": "hidden gem",
        "type": "adj+n",
        "zh": "藏在角落的宝藏去处",
        "example": "That tiny basement bookshop is a real hidden gem."
      },
      {
        "phrase": "handwritten staff picks",
        "type": "adj+n",
        "zh": "店员手写推荐卡",
        "example": "I always check the handwritten staff picks before browsing the main shelves."
      },
      {
        "phrase": "browse at my own pace",
        "type": "v+prep",
        "zh": "按自己的节奏慢慢逛",
        "example": "Nobody rushes you, so you can browse at your own pace."
      },
      {
        "phrase": "stumble upon",
        "type": "phrasal-v",
        "zh": "偶然淘到/撞见",
        "example": "I stumbled upon a brilliant travel memoir I had never heard of."
      },
      {
        "phrase": "thoughtfully curated selection",
        "type": "adj+n",
        "zh": "精心挑选的选品",
        "example": "Even though the shop is small, it offers a thoughtfully curated selection."
      },
      {
        "phrase": "support local businesses",
        "type": "v+n",
        "zh": "支持本地小店",
        "example": "I am happy to pay a little extra when it means supporting local businesses."
      },
      {
        "phrase": "cosy reading nook",
        "type": "adj+n",
        "zh": "温馨的阅读角落",
        "example": "There is a cosy reading nook by the back window with two armchairs."
      },
      {
        "phrase": "sense of discovery",
        "type": "n+prep+n",
        "zh": "发现的乐趣",
        "example": "Physical shelves give you a sense of discovery that online lists rarely match."
      }
    ],
    "sampleAnswer": "I'd love to talk about a tiny independent bookshop called Lantern Books, tucked down a quiet side street ten minutes from my office. I stumbled upon it by accident one rainy Tuesday while ducking under an awning to wait out a downpour, and it turned out to be a genuine hidden gem. From the outside, it's easy to miss, yet once you push open the glass door, you're greeted by floor-to-ceiling pine shelves, warm yellow lamps, and the comforting smell of paper. Unlike giant chain bookstores that stack bestsellers by the hundred, Lantern Books has a thoughtfully curated selection of translated fiction, urban history, essays, and indie magazines. What I love most are the handwritten staff picks taped beneath individual titles—short, honest notes explaining why a book moved them rather than generic marketing blurbs. In the back corner, there's a cosy reading nook with two worn armchairs where nobody minds if you read a chapter before deciding. Honestly, I usually pop in every other Friday after work just to browse at my own pace and decompress. Even though I could order any title online for a bit less, shopping here gives me a real sense of discovery; half my favourite books from the past year are ones I would never have searched for online. Plus, chatting with the owner makes me glad to support local businesses that keep a neighbourhood interesting, and I almost always leave with a fresh recommendation tucked into my bag. Even when I only pop in for ten minutes to browse the new arrivals shelf, I walk back out feeling inspired, as if I've just had a quiet conversation with a thoughtful friend.",
    "phrases": [
      {
        "phrase": "support local businesses",
        "zh": "支持本地独立小店",
        "usage": "表达消费背后的社区认同感"
      },
      {
        "phrase": "pop in for ten minutes",
        "zh": "顺道进去逛十分钟",
        "usage": "比 go into for a short time 更自然口语"
      },
      {
        "phrase": "tucked into my bag",
        "zh": "顺手塞进包里",
        "usage": "生动描写买到心仪好书或小物离开的场景"
      },
      {
        "phrase": "hand-picked selection",
        "zh": "店主精心挑选的选品",
        "usage": "突出独立书店或市集与大卖场的区别"
      },
      {
        "phrase": "browse without rushing",
        "zh": "不紧不慢地闲逛翻看",
        "usage": "传达轻松愉快的逛店体验"
      }
    ],
    "pitfalls": [
      {
        "wrong": "There are various kinds of books to choose.",
        "right": "There is a thoughtfully curated range of books to choose from.",
        "tip": "choose from 不可漏掉介词 from，且 curated range 比 various kinds 更精准高级。"
      },
      {
        "wrong": "The boss of the bookshop is very kind.",
        "right": "The shop owner is warm and genuinely knowledgeable.",
        "tip": "口语指小店店主常用 shop owner，boss 偏职场老板或略显生硬。"
      },
      {
        "wrong": "buy some cheap and good things",
        "right": "pick up fresh, reasonably priced local produce",
        "tip": "用 reasonably priced / good value 替代笼统的 cheap and good。"
      },
      {
        "wrong": "It is more convenient than shopping in internet.",
        "right": "It feels far more personal than shopping online.",
        "tip": "“网购”用 shop online，不要说 in internet。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "stumble upon it",
        "focus": "linking",
        "guide": "STUM-ble_u-PON_it",
        "tip": "三个词顺滑连读，upon 重音在第二音节 PON。"
      },
      {
        "target": "thoughtfully curated",
        "focus": "stress",
        "guide": "THOUGHT-ful-ly cu-RA-ted",
        "tip": "curated 重音在第二音节 RA，读 /kjʊəˈreɪtɪd/。"
      },
      {
        "target": "sense of discovery",
        "focus": "weak-form",
        "guide": "SENSE əv dis-COV-er-y",
        "tip": "of 弱读为 /əv/，discovery 重音在第二音节 COV。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-12-1",
        "stage": "describe",
        "q": "What kinds of independent shops are still thriving in your city?",
        "question": "What kinds of independent shops are still thriving in your city?",
        "answer": "Specialty coffee roasters, artisan bakeries, vinyl or bookshops with a clear niche, and neighbourhood flower studios seem to be holding up best. They survive by offering genuine expertise and a welcoming vibe that an algorithm cannot easily copy.",
        "frame": "列举活得好的特色小店 -> 提炼核心壁垒(专业选品+温度氛围)",
        "samplePoints": [
          "Specialty coffee bars, neighbourhood bakeries, and boutique bookshops with events do quite well.",
          "Local fresh-produce markets also stay busy because shoppers trust the quality and freshness."
        ]
      },
      {
        "id": "jan27-p3-12-2",
        "stage": "reason",
        "q": "Why do many readers still enjoy visiting physical bookshops despite e-books and online retail?",
        "question": "Why do many readers still enjoy visiting physical bookshops despite e-books and online retail?",
        "answer": "In a physical bookshop you stumble upon titles you never would have typed into a search bar. Flipping through real pages, reading handwritten staff notes, and soaking up a calm room full of fellow readers make choosing a book part of the pleasure.",
        "frame": "偶遇惊喜(算法难替代) + 翻阅触感与店员手写推荐卡体验",
        "samplePoints": [
          "Flipping through real pages and spotting unexpected titles on a shelf feels far more rewarding.",
          "Bookshops also act as cultural hangouts that host author talks and reading clubs."
        ]
      },
      {
        "id": "jan27-p3-12-3",
        "stage": "compare",
        "q": "How does shopping at a local market compare with buying from a big supermarket?",
        "question": "How does shopping at a local market compare with buying from a big supermarket?",
        "answer": "Supermarkets win on one-stop speed, uniform pricing, and late opening hours. Local markets, though, usually offer fresher seasonal produce, less plastic packaging, and the chance to ask stallholders directly how to cook an unfamiliar vegetable.",
        "frame": "对比超市(一站式便捷/营业晚) vs 本地市集(应季新鲜/少包装/人情互动)",
        "samplePoints": [
          "Local markets offer seasonal produce and friendly chats with stallholders who know where food comes from.",
          "Supermarkets win on one-stop convenience, late opening hours, and clear price labels."
        ]
      },
      {
        "id": "jan27-p3-12-4",
        "stage": "reason",
        "q": "What makes it hard for independent bookshops or markets to survive financially?",
        "question": "What makes it hard for independent bookshops or markets to survive financially?",
        "answer": "High street rents and deep online discounting squeeze their margins from both sides. Many shoppers browse a book in person and then order it cheaper on their phone, which makes covering staff wages and utilities a constant uphill battle.",
        "frame": "高租金+电商低价双重夹击 -> 点出“线下试看线上买”的现实痛点",
        "samplePoints": [
          "High street rents and steep online discounts leave very thin margins.",
          "Small owners rarely have the marketing budget or logistics network of major platforms."
        ]
      },
      {
        "id": "jan27-p3-12-5",
        "stage": "speculate",
        "q": "How might physical shops reinvent themselves to stay relevant over the next ten years?",
        "question": "How might physical shops reinvent themselves to stay relevant over the next ten years?",
        "answer": "Many are already turning into hybrid community spaces—hosting author talks, weekend workshops, reading clubs, or pairing books with a small café counter. Offering curated memberships and local delivery also helps turn casual visitors into loyal supporters.",
        "frame": "转型复合社区空间(沙龙/工坊/咖啡) + 会员制与同城配送留住熟客",
        "samplePoints": [
          "Many will blend retail with experiences—like workshops, tastings, or community clubs.",
          "Personal curation and genuine human advice will become their biggest edge over algorithms."
        ]
      },
      {
        "id": "jan27-p3-12-6",
        "stage": "describe",
        "q": "What atmosphere or design details make an independent bookshop memorable?",
        "question": "What atmosphere or design details make an independent bookshop memorable?",
        "answer": "Warm wooden shelving, soft reading lamps, a few comfortable chairs by the window, and handwritten recommendation cards stuck onto shelves make a shop instantly inviting. Good music at a low volume also helps people slow down and browse comfortably.",
        "frame": "视觉(木质书架/暖光)+ 细节(手写推荐卡)+ 听觉(轻柔背景音乐)",
        "samplePoints": [
          "Warm lighting, cosy seating, and handwritten staff picks.",
          "Calm music and thoughtful shelf curation."
        ]
      },
      {
        "id": "jan27-p3-12-7",
        "stage": "reason",
        "q": "Why do some people enjoy bargaining or chatting with vendors at a traditional market?",
        "question": "Why do some people enjoy bargaining or chatting with vendors at a traditional market?",
        "answer": "It turns a routine errand into a lively social exchange. Regular shoppers enjoy trading recipe tips, hearing which fruit just arrived that morning, and feeling a friendly rapport that automated supermarket checkouts completely strip away.",
        "frame": "把日常采买变成社交乐趣 -> 对比摊主互动与超市自助结账",
        "samplePoints": [
          "Adds human warmth and local tips to everyday shopping.",
          "Builds friendly neighbourhood relationships over time."
        ]
      },
      {
        "id": "jan27-p3-12-8",
        "stage": "speculate",
        "q": "Do you think traditional street markets will still exist in major cities twenty years from now?",
        "question": "Do you think traditional street markets will still exist in major cities twenty years from now?",
        "answer": "Yes, though they will probably look cleaner and more modern—better drainage, digital payment alongside cash, and covered halls that work in bad weather. People still love picking out fresh ingredients with their own eyes, so markets will adapt rather than vanish.",
        "frame": "肯定存续 -> 预测硬件升级(洁净/棚顶/扫码) -> 回归挑选生鲜的刚需",
        "samplePoints": [
          "Upgraded hygiene, covered spaces, and mobile payments.",
          "Lasting preference for inspecting fresh seasonal food in person."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-13",
    "season": "jan27",
    "category": "object",
    "categoryZh": "物品",
    "title": "Describe an everyday object you could not easily do without",
    "topic": "Describe an everyday object you could not easily do without",
    "zh": "生活中离不开的一件日常物品",
    "cueCard": {
      "prompt": "Describe an everyday object you could not easily do without.",
      "bullets": [
        "what the object is",
        "how long you have had it",
        "how you use it in your daily routine",
        "and explain why it would be hard to manage without it"
      ]
    },
    "say": [
      "what the object is",
      "how long you have had it",
      "how you use it in your daily routine",
      "and explain why it would be hard to manage without it"
    ],
    "collocations": [
      {
        "phrase": "built to last",
        "type": "v+prep",
        "zh": "结实耐用",
        "example": "It cost a bit more upfront, yet it is clearly built to last."
      },
      {
        "phrase": "reach for it automatically",
        "type": "v+adv",
        "zh": "下意识伸手去拿",
        "example": "I reach for it automatically before leaving the house every morning."
      },
      {
        "phrase": "hold its temperature",
        "type": "v+n",
        "zh": "保持温度",
        "example": "The stainless-steel flask holds its temperature for nearly ten hours."
      },
      {
        "phrase": "save a small fortune",
        "type": "v+n",
        "zh": "省下一笔可观的钱",
        "example": "Bringing my own coffee has saved me a small fortune over the year."
      },
      {
        "phrase": "cut down on waste",
        "type": "v+prep",
        "zh": "减少浪费",
        "example": "Carrying a reusable bottle is an easy way to cut down on waste."
      },
      {
        "phrase": "wear and tear",
        "type": "n+conj+n",
        "zh": "日常磨损",
        "example": "Aside from a couple of tiny scratches, it barely shows any wear and tear."
      },
      {
        "phrase": "part and parcel of",
        "type": "n+prep",
        "zh": "……不可或缺的一部分",
        "example": "My insulated mug has become part and parcel of my weekday commute."
      },
      {
        "phrase": "do without",
        "type": "phrasal-v",
        "zh": "没有……也行/凑合过",
        "example": "I could survive without gadgets for a day, yet I would hate to do without my flask."
      }
    ],
    "sampleAnswer": "If I had to pick one everyday object I'd genuinely miss, it wouldn't be a fancy gadget—it would be my dark-green insulated travel mug. I bought it about three years ago when I started commuting across town, and honestly, it's been glued to my hand ever since. It's made of brushed stainless steel with a leak-proof lid, so I can toss it straight into my backpack without worrying about soaking my notebook. Every weekday morning, I brew a pot of filter coffee at home, pour it in, and reach for it automatically on my way out the door. What amazes me is how well it holds its temperature; even if I get stuck in back-to-back meetings until noon, the coffee is still piping hot. In the afternoon, I rinse it out and refill it with cold water so I actually remember to stay hydrated at my desk. Over the past three years, it has picked up a few tiny dents from being dropped on subway platforms, yet aside from minor wear and tear, it's clearly built to last. Practically speaking, it has saved me a small fortune on takeaway lattes and helped me cut down on waste from paper cups. More than that, it's become part and parcel of my daily rhythm—having that familiar warm sip on a chilly train ride starts the day on the right foot, and I'd really hate to do without it on busy mornings. I've even brought it along on weekend train trips so I don't end up buying lukewarm coffee in flimsy paper cups. It's a tiny item, yet it quietly saves me money and keeps my routine steady.",
    "phrases": [
      {
        "phrase": "part and parcel of",
        "zh": "密不可分的一部分",
        "usage": "形容某件日常用品已深深融入每日生活节奏"
      },
      {
        "phrase": "start the day on the right foot",
        "zh": "为一天的开始开个好头",
        "usage": "表达早上一个小习惯带来的好心情"
      },
      {
        "phrase": "do without it",
        "zh": "离了它也能过/没有它",
        "usage": "紧扣题干 could not easily do without"
      },
      {
        "phrase": "built to last",
        "zh": "经久耐用",
        "usage": "夸赞随身物品质量扎实、不轻易损坏"
      },
      {
        "phrase": "saves me a small fortune",
        "zh": "省下一笔不小的开销",
        "usage": "口语幽默表达自带杯或随身物件省钱"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I cannot live without it in my daily life.",
        "right": "I would really struggle to get through busy mornings without it.",
        "tip": "live without it 略显夸张模板化，口语用 struggle without / hate to do without 更自然。"
      },
      {
        "wrong": "It is very convenient for me to bring it.",
        "right": "It is light enough to slip into my bag every day.",
        "tip": "bring 表“带到说话者这里”，随身携带用 carry / take along / slip into my bag。"
      },
      {
        "wrong": "save many moneys every month",
        "right": "save a decent amount of money over the month",
        "tip": "money 是不可数名词，不能用 many 修饰也不能加 s。"
      },
      {
        "wrong": "Its quality is very good and never broken.",
        "right": "It is well made and has held up without a single dent.",
        "tip": "never broken 语态有误，形容耐用用 hold up well / sturdy / durable。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "part and parcel of",
        "focus": "weak-form",
        "guide": "PART ən PAR-cel əv",
        "tip": "and 弱读为 /ən/，of 弱读为 /əv/，两个实词 part 和 parcel 突出重读。"
      },
      {
        "target": "wear and tear",
        "focus": "weak-form",
        "guide": "WEAR ən TEAR",
        "tip": "tear 这里表示“磨损”，读 /teə(r)/（同 wear 押韵），不是“眼泪” /tɪə(r)/。"
      },
      {
        "target": "cut down on waste",
        "focus": "linking",
        "guide": "cut DOWN_on WASTE",
        "tip": "down 与 on 轻连，核心重音落在 down 和 waste 上。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-13-1",
        "stage": "describe",
        "q": "What everyday items do people tend to carry with them wherever they go?",
        "question": "What everyday items do people tend to carry with them wherever they go?",
        "answer": "Besides a smartphone and keys, most people carry wireless earphones, a compact power bank, and either a reusable water bottle or tissues. Commuters in big cities also tend to pack a folding umbrella just in case the weather turns suddenly.",
        "frame": "先列核心随身件 -> 补充通勤族高频小物(雨伞/充电宝)",
        "samplePoints": [
          "Besides a smartphone and keys, wireless earbuds, lip balm, and reusable bottles are staples.",
          "Commuters also often pack a folding umbrella or a compact power bank just in case."
        ]
      },
      {
        "id": "jan27-p3-13-2",
        "stage": "reason",
        "q": "Why do people sometimes get emotionally attached to very ordinary objects?",
        "question": "Why do people sometimes get emotionally attached to very ordinary objects?",
        "answer": "Often it is less about the object itself and more about the routine or memories tied to it. A worn-out mug or an old backpack accompanies you through exams, trips, and tiring commutes, so replacing it feels like losing a small piece of your own history.",
        "frame": "点明“物以载情” -> 举旧杯/背包陪伴日常的例子",
        "samplePoints": [
          "Items you use every day become linked to comforting routines and personal memories.",
          "A reliable object that never lets you down also builds a quiet sense of trust."
        ]
      },
      {
        "id": "jan27-p3-13-3",
        "stage": "compare",
        "q": "Are everyday products made better or worse today than they were a generation ago?",
        "question": "Are everyday products made better or worse today than they were a generation ago?",
        "answer": "It is a mixed picture. Modern electronics and fabrics are far lighter and smarter than what our grandparents used, yet many household appliances are built with sealed parts that are expensive to repair, making them feel far more disposable than older models.",
        "frame": "正反对比：轻便智能化进步 vs 难维修、易淘汰短板",
        "samplePoints": [
          "Modern designs are lighter, safer, and far more ergonomic than older versions.",
          "On the flip side, many budget products are harder to repair and seem built to be replaced."
        ]
      },
      {
        "id": "jan27-p3-13-4",
        "stage": "reason",
        "q": "Why are more consumers willing to pay extra for durable, reusable items?",
        "question": "Why are more consumers willing to pay extra for durable, reusable items?",
        "answer": "People are tired of replacing cheap items that crack or leak after three months. Paying slightly more upfront for stainless steel or solid canvas works out cheaper over five years, and shoppers also feel better knowing they are cutting down on single-use waste.",
        "frame": "算长期经济账(省去反复换新) + 环保减塑心理满足",
        "samplePoints": [
          "Over a couple of years, one sturdy item usually costs less than constantly replacing cheap ones.",
          "Growing awareness of single-use plastic waste also nudges people toward reusable gear."
        ]
      },
      {
        "id": "jan27-p3-13-5",
        "stage": "speculate",
        "q": "Do you think people will own fewer physical possessions in the future?",
        "question": "Do you think people will own fewer physical possessions in the future?",
        "answer": "In some categories, definitely—digital wallets, e-books, and cloud storage have already cleared away shelves of paper, CDs, and keys. Still, people will always keep a curated set of tactile everyday tools they enjoy touching and using in person.",
        "frame": "数字替代减少实体杂物 -> 保留少数有质感的核心日用品",
        "samplePoints": [
          "Digital media and rental services have already replaced shelves of DVDs, CDs, and bulky tools.",
          "Still, people will probably keep investing in a smaller set of well-made items they touch every day."
        ]
      },
      {
        "id": "jan27-p3-13-6",
        "stage": "describe",
        "q": "What makes an everyday product feel genuinely well designed to ordinary users?",
        "question": "What makes an everyday product feel genuinely well designed to ordinary users?",
        "answer": "You barely have to think about how to use it. Good grip, easy cleaning, sturdy hinges or lids, and zero annoying quirks—when an object quietly does its job every single day without fuss, that is great design.",
        "frame": "提炼“顺手无感”标准 -> 列举握感/易清洗/耐用细节",
        "samplePoints": [
          "Intuitive use, easy maintenance, and durable build.",
          "Solves a daily need smoothly without unnecessary gimmicks."
        ]
      },
      {
        "id": "jan27-p3-13-7",
        "stage": "reason",
        "q": "Why do people sometimes keep buying upgraded versions of items they already own?",
        "question": "Why do people sometimes keep buying upgraded versions of items they already own?",
        "answer": "Clever marketing and social media reviews make minor tweaks—like a slightly sleeker colour or faster chip—feel urgent. Sometimes buying a shiny new gadget also acts as a quick mood boost after a stressful week, even when the old one still works fine.",
        "frame": "营销与测评制造换新焦虑 + 压力下的情绪补偿消费",
        "samplePoints": [
          "Marketing highlights minor upgrades as must-haves.",
          "Shopping acts as quick emotional reward despite working gear."
        ]
      },
      {
        "id": "jan27-p3-13-8",
        "stage": "compare",
        "q": "Is it better to own a few high-quality essentials or many affordable alternatives?",
        "question": "Is it better to own a few high-quality essentials or many affordable alternatives?",
        "answer": "For anything you touch every day—like shoes, a coat, or a travel flask—investing in one reliable piece almost always wins on comfort and lifespan. Affordable backups only really make sense for occasional items you might lose or rarely use.",
        "frame": "按使用频率区分：高频核心用品重质 -> 低频备用物品重价",
        "samplePoints": [
          "Daily essentials repay higher quality through comfort and longevity.",
          "Budget options suit occasional or easily misplaced items."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-14",
    "season": "jan27",
    "category": "object",
    "categoryZh": "物品",
    "title": "Describe a handmade gift you received or gave to someone",
    "topic": "Describe a handmade gift you received or gave to someone",
    "zh": "收到或送出的一份手工礼物",
    "cueCard": {
      "prompt": "Describe a handmade gift you received or gave to someone.",
      "bullets": [
        "what the gift was",
        "who gave it or received it",
        "how it was made",
        "and explain why it meant so much"
      ]
    },
    "say": [
      "what the gift was",
      "who gave it or received it",
      "how it was made",
      "and explain why it meant so much"
    ],
    "collocations": [
      {
        "phrase": "pour time and effort into",
        "type": "v+n",
        "zh": "倾注时间与心血",
        "example": "You could tell she poured a huge amount of time and effort into it."
      },
      {
        "phrase": "personal touch",
        "type": "adj+n",
        "zh": "个人温度与巧思",
        "example": "Even a tiny handwritten label adds a lovely personal touch."
      },
      {
        "phrase": "one of a kind",
        "type": "n+prep+n",
        "zh": "独一无二",
        "example": "Because it was glazed by hand, the mug is genuinely one of a kind."
      },
      {
        "phrase": "sentimental value",
        "type": "adj+n",
        "zh": "情感价值",
        "example": "Its sentimental value easily outweighs anything you could buy in a mall."
      },
      {
        "phrase": "come from the heart",
        "type": "v+prep",
        "zh": "发自内心",
        "example": "The best gifts are the ones that clearly come from the heart."
      },
      {
        "phrase": "take someone by surprise",
        "type": "v+prep",
        "zh": "让某人惊喜不已",
        "example": "Her reaction really took me by surprise when she unwrapped the box."
      },
      {
        "phrase": "slight imperfections",
        "type": "adj+n",
        "zh": "细微的手工痕迹/不完美",
        "example": "Those slight imperfections actually make it feel warmer and more human."
      },
      {
        "phrase": "treasure it for years",
        "type": "v+prep",
        "zh": "珍藏多年",
        "example": "I know I will treasure it for years to come."
      }
    ],
    "sampleAnswer": "Last winter, for my mum's birthday, I decided to make her a hand-thrown ceramic tea bowl at a neighbourhood pottery studio instead of buying a store-bought present. She drinks green tea every afternoon, and she's always hard to shop for because she insists she already has everything she needs. I signed up for a three-session weekend workshop, thinking it would be straightforward—honestly, I had no idea how tricky centring wet clay on a spinning wheel could be! My first two bowls collapsed into lopsided pancakes, and I ended up covered in grey mud up to my elbows. On the third try, with the instructor's patient guidance, I finally shaped a sturdy bowl with a gentle curve that fits nicely in two palms. The following week, I trimmed the base, carved my mum's initials underneath, and dipped it in a pale blue glaze. When I handed it to her on her birthday, it genuinely took her by surprise. It definitely has slight imperfections—the rim is a millimetre thicker on one side—yet she laughed and said that's what makes it one of a kind. What made the whole thing worthwhile was seeing how much she appreciated the personal touch and the fact that I had poured time and effort into learning a new craft for her. She uses that bowl almost every day now, and for both of us, its sentimental value means far more than any expensive gift from a department store, so I know we'll treasure it for years. Every time I visit her flat and spot that slightly uneven glaze sitting on the dining table, it puts a huge smile on my face and reminds me how rewarding it is to slow down and make something with your own hands.",
    "phrases": [
      {
        "phrase": "sentimental value",
        "zh": "情感价值/纪念意义",
        "usage": "对比礼物本身价格与背后情谊"
      },
      {
        "phrase": "treasure it for years",
        "zh": "珍藏很多年",
        "usage": "自然表达礼物的长久分量"
      },
      {
        "phrase": "puts a huge smile on my face",
        "zh": "让我忍不住会心一笑",
        "usage": "替代 make me happy 的生动口语"
      },
      {
        "phrase": "with your own hands",
        "zh": "亲手制作",
        "usage": "强调手作的诚意与投入"
      },
      {
        "phrase": "slightly uneven",
        "zh": "略带不规整的手工感",
        "usage": "真实描写手作独一无二的瑕疵美"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I made a gift by my hands.",
        "right": "I made the gift by hand.",
        "tip": "固定短语是 by hand（不加 my 也不加 s），或说 with my own hands。"
      },
      {
        "wrong": "It spent me three afternoons to finish.",
        "right": "It took me three afternoons to finish.",
        "tip": "表示“花费某人时间”用 It took sb. + time + to do，spend 主语必须是人。"
      },
      {
        "wrong": "more meaningful than buy a gift",
        "right": "far more meaningful than buying a store-bought gift",
        "tip": "比较级 than 前后形式要对称，用动名词 buying 或名词短语。"
      },
      {
        "wrong": "She was very surprise when seeing it.",
        "right": "She was genuinely surprised when she unwrapped it.",
        "tip": "修饰人感到惊讶用 surprised（-ed），不要误用名词/动词原形 surprise。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "one of a kind",
        "focus": "linking",
        "guide": "one_əv_ə KIND",
        "tip": "of 和 a 都弱读并与 one 连成流畅一串，重音落在 KIND 上。"
      },
      {
        "target": "sentimental value",
        "focus": "stress",
        "guide": "sen-ti-MEN-tal VAL-ue",
        "tip": "sentimental 主重音在第三音节 MEN，value 重音在首音节 VAL。"
      },
      {
        "target": "take her by surprise",
        "focus": "stress",
        "guide": "TAKE (h)er by sur-PRISE",
        "tip": "surprise 重音在第二音节 PRISE，第一个 r 常轻读或弱化。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-14-1",
        "stage": "describe",
        "q": "What kinds of handmade gifts are popular to give on special occasions?",
        "question": "What kinds of handmade gifts are popular to give on special occasions?",
        "answer": "Knitted scarves, hand-thrown ceramic mugs, homemade biscuits, and custom photo albums are always favourites. Lately, scented candles and hand-painted greeting cards have also become popular because you can tailor the colours and scents to the recipient.",
        "frame": "列举经典手作礼物 -> 补充近年流行的定制香薰/手绘卡片",
        "samplePoints": [
          "Baked goods, knitted scarves, photo scrapbooks, and small pottery pieces are all favourites.",
          "Hand-painted cards or custom playlists also count as thoughtful DIY touches."
        ]
      },
      {
        "id": "jan27-p3-14-2",
        "stage": "reason",
        "q": "Why do people often value a handmade gift more than an expensive store-bought one?",
        "question": "Why do people often value a handmade gift more than an expensive store-bought one?",
        "answer": "Because time and thought are much harder to fake than spending money. Anyone can tap a button on a shopping app in thirty seconds, whereas a handmade gift proves someone sat down, thought about your taste, and spent hours crafting something one of a kind.",
        "frame": "对比网购一键下单 vs 花费时间心思 -> 突出独一无二的情感证明",
        "samplePoints": [
          "Time is the hardest resource to spare today, so spending hours making something shows real care.",
          "Handmade items carry a story and cannot simply be clicked and delivered overnight."
        ]
      },
      {
        "id": "jan27-p3-14-3",
        "stage": "compare",
        "q": "Are children or adults more likely to make gifts by hand?",
        "question": "Are children or adults more likely to make gifts by hand?",
        "answer": "Children probably make handmade gifts more frequently—drawn cards, paper cranes, or clay figures for parents' birthdays—because they don't have their own income yet. Adults do it less often due to busy schedules, though when they do, it tends to be for very close friends or partners.",
        "frame": "对比儿童(高频、零花钱有限) vs 成人(低频但更重仪式与亲密关系)",
        "samplePoints": [
          "Children naturally make drawings and crafts at school because they do not have their own money to spend.",
          "Adults do it less often due to busy schedules, though hobby workshops have made DIY gifting trendy again."
        ]
      },
      {
        "id": "jan27-p3-14-4",
        "stage": "reason",
        "q": "Why might someone hesitate before giving a handmade gift to a colleague or acquaintance?",
        "question": "Why might someone hesitate before giving a handmade gift to a colleague or acquaintance?",
        "answer": "A handmade gift can sometimes feel too intimate for a purely professional relationship, and the giver might worry it looks amateurish or puts pressure on the colleague to reciprocate. Something neutral like good tea or pastries usually feels safer at work.",
        "frame": "指出职场边界感与担心显简陋的顾虑 -> 对比安全得体的通用礼物",
        "samplePoints": [
          "A handmade item can feel too intimate in a formal workplace setting.",
          "People also worry about whether their craft looks polished enough for someone they do not know well."
        ]
      },
      {
        "id": "jan27-p3-14-5",
        "stage": "speculate",
        "q": "Do you think craft skills like knitting, woodworking, or pottery will stay popular in the future?",
        "question": "Do you think craft skills like knitting, woodworking, or pottery will stay popular in the future?",
        "answer": "Yes, I think they will actually enjoy a steady revival. As more people spend their workdays clicking screens, tactile crafts like pottery and woodworking offer a welcome mental break, and weekend studios make them easy to try without buying bulky equipment.",
        "frame": "肯定复兴趋势 -> 解释屏幕疲劳下的触觉疗愈 + 周末体验工坊降低门槛",
        "samplePoints": [
          "Yes, as more jobs happen entirely on screens, working with your hands becomes a huge stress reliever.",
          "Short online tutorials also make it easier than ever for beginners to pick up traditional crafts."
        ]
      },
      {
        "id": "jan27-p3-14-6",
        "stage": "describe",
        "q": "On which occasions do people in your country usually exchange gifts?",
        "question": "On which occasions do people in your country usually exchange gifts?",
        "answer": "Major traditional festivals like Spring Festival and Mid-Autumn Festival are the biggest times, along with weddings, housewarmings, and close friends' birthdays. Visiting an elder's home for dinner also usually involves bringing seasonal fruit or tea as a polite gesture.",
        "frame": "传统大节 + 人生节点(婚礼/乔迁/生日) + 日常登门礼节",
        "samplePoints": [
          "Major annual festivals, weddings, and housewarmings.",
          "Bringing fruit or tea when visiting family or elders."
        ]
      },
      {
        "id": "jan27-p3-14-7",
        "stage": "reason",
        "q": "Why do some people find choosing the right gift stressful?",
        "question": "Why do some people find choosing the right gift stressful?",
        "answer": "When you are not sure what someone already owns or likes, it is easy to worry the gift will end up collecting dust in a drawer. Setting the right budget can also feel awkward—too cheap looks careless, while too pricey can make the receiver uncomfortable.",
        "frame": "怕买重或闲置 + 拿捏预算分寸的社交压力",
        "samplePoints": [
          "Fear of buying something unwanted that gathers dust.",
          "Awkwardness around matching the right price level."
        ]
      },
      {
        "id": "jan27-p3-14-8",
        "stage": "compare",
        "q": "Do you think giving an experience, like concert tickets or a workshop, is better than giving a physical object?",
        "question": "Do you think giving an experience, like concert tickets or a workshop, is better than giving a physical object?",
        "answer": "For adults whose flats are already full of stuff, an experience is often brilliant because it creates a shared memory without adding clutter. That said, a practical physical gift someone uses every morning can also remind them of you long after an event ends.",
        "frame": "体验类礼物(零杂物+共同回忆) vs 实用实物(高频陪伴)，按对象权衡",
        "samplePoints": [
          "Experiences avoid clutter and build shared memories.",
          "Practical keepsakes offer lasting everyday reminders."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-15",
    "season": "jan27",
    "category": "object",
    "categoryZh": "物品",
    "title": "Describe a piece of second-hand furniture or clothing you bought",
    "topic": "Describe a piece of second-hand furniture or clothing you bought",
    "zh": "买过的一件二手家具或衣物",
    "cueCard": {
      "prompt": "Describe a piece of second-hand furniture or clothing you bought.",
      "bullets": [
        "what it is",
        "where and when you found it",
        "what condition it was in",
        "and explain why you are pleased with this purchase"
      ]
    },
    "say": [
      "what it is",
      "where and when you found it",
      "what condition it was in",
      "and explain why you are pleased with this purchase"
    ],
    "collocations": [
      {
        "phrase": "pick up a bargain",
        "type": "v+n",
        "zh": "淘到划算好货",
        "example": "I was thrilled to pick up a bargain at the weekend flea market."
      },
      {
        "phrase": "solid wood",
        "type": "adj+n",
        "zh": "实木材质",
        "example": "Finding a desk made of solid wood for that price is rare nowadays."
      },
      {
        "phrase": "in remarkably good shape",
        "type": "prep+n",
        "zh": "品相出奇地好",
        "example": "Despite being twenty years old, the chair was in remarkably good shape."
      },
      {
        "phrase": "give something a second life",
        "type": "v+n",
        "zh": "赋予旧物第二次生命",
        "example": "Buying pre-owned furniture is a great way to give well-made things a second life."
      },
      {
        "phrase": "bit of elbow grease",
        "type": "n+prep+n",
        "zh": "一点动手打理的功夫",
        "example": "With a bit of elbow grease and wood oil, the surface shone like new."
      },
      {
        "phrase": "fraction of the original price",
        "type": "n+prep+n",
        "zh": "原价的零头",
        "example": "I got it for a fraction of the original price."
      },
      {
        "phrase": "fit right in",
        "type": "v+adv",
        "zh": "非常融洽地融入",
        "example": "The warm oak finish fit right in with my bookshelves."
      },
      {
        "phrase": "environmentally friendly choice",
        "type": "adj+n",
        "zh": "环保的选择",
        "example": "Choosing vintage pieces is both stylish and an environmentally friendly choice."
      }
    ],
    "sampleAnswer": "About six months ago, when I moved into a new rental flat, I bought a second-hand solid-wood writing desk from a local online neighbourhood group. I had been looking at brand-new flat-pack desks, yet everything in my budget felt flimsy and wobbly. Then one evening, a retired graphic designer a few streets away posted a photo of his old walnut desk because he was downsizing. I went over the next morning to check it out, and honestly, it was in remarkably good shape. It had two smooth-sliding drawers, brass handles, and sturdy tapered legs that didn't creak at all. There were a few faint coffee rings on the top, so he offered it to me for a fraction of the original price—less than half of what a basic new desk would cost. Carrying it up three flights of stairs with my flatmate was a proper workout, yet once we set it by the window, it fit right in. Over the weekend, I put in a bit of elbow grease, lightly sanded the top, and rubbed in some beeswax oil until the grain glowed again. I'm genuinely pleased with that purchase. Not only did I pick up a bargain that feels rock-solid every time I type, I also loved giving a well-crafted piece of furniture a second life instead of buying something disposable that would end up in a landfill. In fact, that single desk completely changed how I furnish my flat. Whenever I need a bookshelf or a lamp now, I always browse local resale listings first before even glancing at brand-new flat-pack stores, because older solid wood simply ages so much better.",
    "phrases": [
      {
        "phrase": "give something a second life",
        "zh": "赋予旧物第二次生命",
        "usage": "环保与二手话题的核心亮眼表达"
      },
      {
        "phrase": "feels rock-solid",
        "zh": "结实得像磐石一样",
        "usage": "形容实木二手家具稳固耐用"
      },
      {
        "phrase": "end up in a landfill",
        "zh": "最终被扔进垃圾填埋场",
        "usage": "对比快消家具浪费现象"
      },
      {
        "phrase": "browse local resale listings",
        "zh": "逛逛本地二手挂牌信息",
        "usage": "自然描述淘二手好物的习惯"
      },
      {
        "phrase": "ages so much better",
        "zh": "越用越有韵味/更耐看",
        "usage": "夸赞实木或经典材质经得起时间"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I bought a second-hand furnitures.",
        "right": "I picked up a piece of second-hand furniture.",
        "tip": "furniture 是不可数名词，不能加 s 也不能直接用 a，需用 a piece of furniture。"
      },
      {
        "wrong": "The price is very cheap.",
        "right": "The price was a real bargain.",
        "tip": "price 只能说 high / low / reasonable，不能说 cheap；物品本身才用 cheap 或 a bargain。"
      },
      {
        "wrong": "It is very environmental friendly.",
        "right": "It is a much more environmentally friendly choice.",
        "tip": "修饰形容词 friendly 需用副词 environmentally，而非形容词 environmental。"
      },
      {
        "wrong": "almost looks like new",
        "right": "looks practically brand new",
        "tip": "口语用 looks practically / almost brand new 比 looks like new 更地道。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "pick up a bargain",
        "focus": "linking",
        "guide": "pick_UP_a BAR-gain",
        "tip": "pick、up、a 顺滑连读，bargain 重音在首音节 BAR，结尾读 /ɡɪn/。"
      },
      {
        "target": "remarkably good shape",
        "focus": "stress",
        "guide": "re-MAR-ka-bly GOOD SHAPE",
        "tip": "remarkably 重音在第二音节 MAR，不要把四个音节读得一样平。"
      },
      {
        "target": "fraction of the original price",
        "focus": "weak-form",
        "guide": "FRAC-tion əv ði ə-RI-gi-nal PRICE",
        "tip": "of 弱读为 /əv/，original 重音在 RI，the 在元音前读 /ði/。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-15-1",
        "stage": "describe",
        "q": "What types of second-hand goods do people most commonly buy in your country?",
        "question": "What types of second-hand goods do people most commonly buy in your country?",
        "answer": "Books, smartphones, cameras, children's gear like strollers, and solid-wood furniture are probably the most actively traded. Items that kids outgrow quickly or electronics that people upgrade every two years offer huge savings when bought lightly used.",
        "frame": "列举高频二手品类 -> 点明折旧快或使用周期短的商品最划算",
        "samplePoints": [
          "Electronics, textbooks, baby gear, and bicycles trade hands constantly on resale apps.",
          "Vintage jackets, cameras, and solid-wood furniture have also gained a big following among young shoppers."
        ]
      },
      {
        "id": "jan27-p3-15-2",
        "stage": "reason",
        "q": "Why has second-hand shopping become much more socially acceptable in recent years?",
        "question": "Why has second-hand shopping become much more socially acceptable in recent years?",
        "answer": "Years ago, some people worried that buying used items looked stingy. Nowadays, younger generations view thrifting and resale as smart, budget-savvy, and eco-conscious—and sleek resale apps with clean photos have made the whole experience feel modern rather than dusty.",
        "frame": "对比过去(怕显寒酸) vs 现在(精明消费+环保+平台体验升级)",
        "samplePoints": [
          "Rising living costs make smart budgeting something people are proud of rather than embarrassed by.",
          "Environmental awareness and curated vintage shops have made pre-owned items feel cool and sustainable."
        ]
      },
      {
        "id": "jan27-p3-15-3",
        "stage": "compare",
        "q": "Is buying second-hand items online safer or riskier than visiting a physical thrift store?",
        "question": "Is buying second-hand items online safer or riskier than visiting a physical thrift store?",
        "answer": "Visiting a physical thrift shop lets you inspect stitching, smell for dampness, and test whether a chair wobbles before paying. Online resale gives you far wider choice and price comparison, yet it carries a higher risk of hidden defects unless the platform offers strict inspection.",
        "frame": "线下(眼见为实/现场试测) vs 线上(选择广但需防暗病)",
        "samplePoints": [
          "In a physical store, you can inspect the stitching, test drawers, and spot flaws immediately.",
          "Online platforms offer huge variety and buyer-protection policies, though photos can hide minor damage."
        ]
      },
      {
        "id": "jan27-p3-15-4",
        "stage": "reason",
        "q": "Why are some people still reluctant to buy pre-owned clothing or furniture?",
        "question": "Why are some people still reluctant to buy pre-owned clothing or furniture?",
        "answer": "Hygiene concerns top the list, especially with clothing, shoes, or upholstered sofas. Others simply enjoy the crisp feeling of unboxing something brand new with a full manufacturer warranty, rather than spending time messaging strangers and checking for flaws.",
        "frame": "卫生顾虑 + 偏爱全新开箱与完整质保的省心体验",
        "samplePoints": [
          "Hygiene concerns and worries about hidden wear put some buyers off.",
          "Others simply prefer the warranty and easy return policy that come with brand-new goods."
        ]
      },
      {
        "id": "jan27-p3-15-5",
        "stage": "speculate",
        "q": "How might the second-hand market grow over the next decade?",
        "question": "How might the second-hand market grow over the next decade?",
        "answer": "It will likely become far more professional and mainstream, with major brands running their own official trade-in and refurbished programmes. Faster authentication, standardised grading, and doorstep pickup will make buying pre-owned almost as effortless as buying new.",
        "frame": "预测品牌官方翻新/以旧换新普及 + 鉴定与物流标准化",
        "samplePoints": [
          "More mainstream brands will likely run their own official trade-in and refurbished programmes.",
          "Better authentication tools could make buying higher-value pre-owned goods feel completely routine."
        ]
      },
      {
        "id": "jan27-p3-15-6",
        "stage": "describe",
        "q": "What should buyers check carefully before paying for a second-hand piece of furniture or clothing?",
        "question": "What should buyers check carefully before paying for a second-hand piece of furniture or clothing?",
        "answer": "For furniture, you want to check the joints, drawers, and underside for water damage or loose screws. For clothing, checking the collar, seams, and zip under bright light—and making sure the fabric is easy to wash—prevents unpleasant surprises later.",
        "frame": "分家具(结构/受潮)与衣物(领口/拉链/易洗性)给出具体避坑清单",
        "samplePoints": [
          "Structural joints, drawers, and moisture marks on furniture.",
          "Seams, zips, fabric wear, and washability on clothes."
        ]
      },
      {
        "id": "jan27-p3-15-7",
        "stage": "reason",
        "q": "Why do some people enjoy hunting for vintage items even when they can easily afford new ones?",
        "question": "Why do some people enjoy hunting for vintage items even when they can easily afford new ones?",
        "answer": "Part of it is the thrill of the treasure hunt—finding a unique jacket or mid-century lamp nobody else in your circle owns. Older pieces were also frequently crafted from heavier wood or thicker cotton that is hard to find at normal retail prices today.",
        "frame": "寻宝的独特满足感 + 复古物件用料扎实的工艺优势",
        "samplePoints": [
          "Enjoyment of finding unique pieces with character.",
          "Superior older materials like solid wood or heavy cotton."
        ]
      },
      {
        "id": "jan27-p3-15-8",
        "stage": "compare",
        "q": "Are younger people or older people more open to buying second-hand goods today?",
        "question": "Are younger people or older people more open to buying second-hand goods today?",
        "answer": "Younger adults are generally more active on online resale apps because they grew up comfortable with digital platforms and see thrifting as stylish and sustainable. Older generations often repair and pass down items within the family, yet may be more cautious about buying used goods from strangers.",
        "frame": "对比年轻人(活跃于二手平台且视作潮流) vs 长辈(偏好家内传承、对陌生人二手较谨慎)",
        "samplePoints": [
          "Young adults embrace resale apps for style and sustainability.",
          "Older generations value reuse within families but prefer buying new from shops."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-16",
    "season": "jan27",
    "category": "object",
    "categoryZh": "物品",
    "title": "Describe a photograph you keep because it brings back happy memories",
    "topic": "Describe a photograph you keep because it brings back happy memories",
    "zh": "因为承载美好回忆而珍藏的一张照片",
    "cueCard": {
      "prompt": "Describe a photograph you keep because it brings back happy memories.",
      "bullets": [
        "when and where the photo was taken",
        "who or what is in the photo",
        "where you keep it now",
        "and explain why it always makes you smile"
      ]
    },
    "say": [
      "when and where the photo was taken",
      "who or what is in the photo",
      "where you keep it now",
      "and explain why it always makes you smile"
    ],
    "collocations": [
      {
        "phrase": "bring back fond memories",
        "type": "v+n",
        "zh": "唤起美好回忆",
        "example": "One glance at that print immediately brings back fond memories."
      },
      {
        "phrase": "caught off guard",
        "type": "v+prep",
        "zh": "出其不意被抓拍",
        "example": "We were completely caught off guard, which made our laughter look real."
      },
      {
        "phrase": "candid shot",
        "type": "adj+n",
        "zh": "自然抓拍照",
        "example": "I prefer a candid shot over a stiff posed portrait any day."
      },
      {
        "phrase": "freeze a moment in time",
        "type": "v+n",
        "zh": "定格瞬间",
        "example": "A good photograph manages to freeze a moment in time effortlessly."
      },
      {
        "phrase": "golden hour light",
        "type": "adj+n",
        "zh": "日落前的金色光线",
        "example": "The warm golden hour light made the whole hillside glow."
      },
      {
        "phrase": "tucked inside",
        "type": "v+prep",
        "zh": "夹在/收在里面",
        "example": "I keep a printed copy tucked inside the cover of my journal."
      },
      {
        "phrase": "lift my mood instantly",
        "type": "v+n",
        "zh": "瞬间点亮心情",
        "example": "Seeing my friends grinning like that lifts my mood instantly."
      },
      {
        "phrase": "pure, unfiltered joy",
        "type": "adj+n",
        "zh": "纯粹不加修饰的快乐",
        "example": "What I love most about the picture is the pure, unfiltered joy on everyone's faces."
      }
    ],
    "sampleAnswer": "My favourite photograph is a slightly blurry candid shot taken on a hilltop right after my university graduation picnic three years ago. There are five of us in the picture—me and my four closest dorm mates—sitting on a checkered blanket with paper cups and half-eaten strawberries scattered around. A passer-by had offered to take a proper group photo, yet right before he pressed the shutter, a sudden gust of wind blew my friend Sam's graduation cap straight into a bush. Everyone burst out laughing and pointed down the slope, so we were totally caught off guard. The stranger snapped the photo anyway, and somehow it turned out ten times better than any stiff posed picture. Because it was late afternoon, the golden hour light hit our shoulders from behind, and you can literally see the pure, unfiltered joy on all five faces. Instead of letting it get buried among thousands of files in my phone gallery, I printed it out and pinned it to the corkboard right above my desk. Whenever I'm having a stressful evening, glancing up at it lifts my mood instantly and brings back fond memories of that carefree summer before we all moved to different cities for work. Technically, the framing is a bit crooked, yet it freezes a moment in time that reminds me how lucky I am to have friends like that, no matter how far apart we live now. I've taped a small print of it right beside my desk lamp, so whenever a busy week leaves me feeling worn out, one glance at those goofy smiles instantly puts things back in perspective.",
    "phrases": [
      {
        "phrase": "freeze a moment in time",
        "zh": "把那一刻定格在时间里",
        "usage": "形容照片留住珍贵瞬间的感染力"
      },
      {
        "phrase": "bring back happy memories",
        "zh": "唤起美好回忆",
        "usage": "紧扣题干表达怀旧情绪"
      },
      {
        "phrase": "put things back in perspective",
        "zh": "让我重新摆正心态/看淡烦恼",
        "usage": "高分收尾，表达照片带来的情绪疗愈"
      },
      {
        "phrase": "caught off guard",
        "zh": "抓拍到自然流露的瞬间",
        "usage": "形容非摆拍的生动表情"
      },
      {
        "phrase": "no matter how far apart",
        "zh": "无论相隔多远",
        "usage": "自然引出跨越距离的友情"
      }
    ],
    "pitfalls": [
      {
        "wrong": "This photo makes me remember my college life.",
        "right": "This photo brings back vivid memories of my university days.",
        "tip": "make me remember 略显生硬，用 bring back memories / remind me of 更地道。"
      },
      {
        "wrong": "I took a photo with my phone camera.",
        "right": "I snapped a quick photo on my phone.",
        "tip": "口语中“用手机拍照”常用 on my phone，用 snap a photo 更自然活泼。"
      },
      {
        "wrong": "Everyone was smiling very happy.",
        "right": "Everyone was grinning from ear to ear.",
        "tip": "修饰动词 smiling 需用副词 happily，或直接用习语 grinning from ear to ear。"
      },
      {
        "wrong": "keep this photo in my heart forever",
        "right": "keep a printed copy on my desk as a keepsake",
        "tip": "avoid 过度抒情的模板句 in my heart forever，改用具体生活细节更像真实口语。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "caught off guard",
        "focus": "linking",
        "guide": "caught_OFF GUARD",
        "tip": "caught 与 off 连读，guard 中 u 不发音，读 /ɡɑːd/。"
      },
      {
        "target": "bring back fond memories",
        "focus": "stress",
        "guide": "bring BACK FOND MEM-o-ries",
        "tip": "memories 重音在首音节 MEM，通常读三个音节 /ˈmeməriz/ 或轻缩成两拍半。"
      },
      {
        "target": "moment in time",
        "focus": "linking",
        "guide": "MO-ment_in TIME",
        "tip": "moment 与 in 顺滑连读，in 轻读，重音落在 MO 和 TIME。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-16-1",
        "stage": "describe",
        "q": "When do people usually take photographs in everyday life today?",
        "question": "When do people usually take photographs in everyday life today?",
        "answer": "Pretty much whenever something catches their eye—an attractive dish at a restaurant, a dramatic sunset on the commute home, or a funny moment with pets and friends. Smartphones have also turned photos into quick visual notes, like snapping a timetable or a receipt.",
        "frame": "生活记录场景(美食/晚霞/亲友) + 实用备忘功能(拍时刻表/小票)",
        "samplePoints": [
          "Big milestones like weddings and graduations still matter, of course.",
          "Nowadays people also snap casual everyday moments—like a great meal, a sunset, or a funny pet."
        ]
      },
      {
        "id": "jan27-p3-16-2",
        "stage": "reason",
        "q": "Why do people print fewer photographs now than they did twenty years ago?",
        "question": "Why do people print fewer photographs now than they did twenty years ago?",
        "answer": "Cloud storage and phone albums are effortless and free, whereas printing takes extra trips, framing, and shelf space. When people take fifty shots of the same outing, sorting out the best ones to print feels like a chore, so most pictures stay digital.",
        "frame": "数字存储便捷免费 vs 冲印筛选麻烦且占空间",
        "samplePoints": [
          "Cloud galleries make it effortless to store and share thousands of images for free.",
          "Sorting through huge camera rolls to pick a few prints takes time that most people rarely set aside."
        ]
      },
      {
        "id": "jan27-p3-16-3",
        "stage": "compare",
        "q": "What is the difference between a candid photo and a posed portrait?",
        "question": "What is the difference between a candid photo and a posed portrait?",
        "answer": "A posed portrait is usually neat, flattering, and well lit, making it ideal for graduations or family milestones. A candid shot may be slightly blurry or crooked, yet it captures real laughter and body language that people rarely produce on command.",
        "frame": "对比摆拍(工整得体适合正式场合) vs 抓拍(虽不完美但真实有生命力)",
        "samplePoints": [
          "Candid photos capture genuine emotions and movement, so they feel alive years later.",
          "Posed portraits are tidier and better for formal occasions where everyone wants to look their best."
        ]
      },
      {
        "id": "jan27-p3-16-4",
        "stage": "reason",
        "q": "Can taking too many photos during a trip actually spoil the experience?",
        "question": "Can taking too many photos during a trip actually spoil the experience?",
        "answer": "Definitely, if you spend the entire visit hunting for the perfect angle to post online. Staring at a landmark only through a six-inch screen stops you from noticing the sounds, smells, and little street details that actually make a trip memorable.",
        "frame": "肯定过度拍照弊端 -> 对比盯屏幕构图 vs 调动多重感官沉浸体验",
        "samplePoints": [
          "Yes, if you spend the whole afternoon chasing the perfect angle, you stop truly noticing the place.",
          "Treating a holiday like a social-media checklist can turn relaxation into a chore."
        ]
      },
      {
        "id": "jan27-p3-16-5",
        "stage": "speculate",
        "q": "How might AI photo editing change the way people trust photographs in the future?",
        "question": "How might AI photo editing change the way people trust photographs in the future?",
        "answer": "People are already growing far more sceptical of dramatic images they see on social media. Over time, viewers will likely rely more on verified news outlets and digital watermarks, while cherishing raw, unedited personal photos even more for their honesty.",
        "frame": "公众警惕性提高 -> 依赖权威来源与数字水印 + 私人真实原图更显珍贵",
        "samplePoints": [
          "Casual viewers will probably grow more sceptical of dramatic news or travel images online.",
          "Unedited raw snapshots and verified camera signatures may become much more valued for authenticity."
        ]
      },
      {
        "id": "jan27-p3-16-6",
        "stage": "describe",
        "q": "What kinds of photographs do families usually display on the walls or shelves at home?",
        "question": "What kinds of photographs do families usually display on the walls or shelves at home?",
        "answer": "Wedding portraits, graduation photos, and big multi-generational holiday pictures are the classics. Many younger families also put up casual travel snapshots or children's first-year milestones in simple wooden frames to make the living room feel warm.",
        "frame": "经典人生节点照(婚礼/毕业/全家福) + 年轻家庭偏爱的旅行与成长抓拍",
        "samplePoints": [
          "Milestone portraits like weddings, graduations, and reunions.",
          "Warm everyday snapshots of travel and children growing up."
        ]
      },
      {
        "id": "jan27-p3-16-7",
        "stage": "reason",
        "q": "Why do historical photographs matter so much for understanding the past?",
        "question": "Why do historical photographs matter so much for understanding the past?",
        "answer": "Written records often focus on major events and famous leaders, whereas old street photographs preserve ordinary clothing, shop signs, and facial expressions that nobody bothered to write down. They give future generations an immediate human connection to how daily life actually looked.",
        "frame": "对比文字史料(偏宏大叙事) vs 老照片(保留普通人服饰与街头烟火气)",
        "samplePoints": [
          "Captures everyday details left out of formal written histories.",
          "Builds immediate empathy with how earlier generations lived."
        ]
      },
      {
        "id": "jan27-p3-16-8",
        "stage": "compare",
        "q": "Do you think smartphones have made professional photographers less necessary?",
        "question": "Do you think smartphones have made professional photographers less necessary?",
        "answer": "For casual family outings or travel snaps, yes—most people no longer carry a separate camera. For weddings, commercial branding, or tricky low-light events, however, a skilled photographer's lighting, timing, and storytelling still stand in a completely different league.",
        "frame": "日常随手拍被手机取代 vs 婚礼/商业/复杂光线仍高度依赖专业摄影师",
        "samplePoints": [
          "Phones replaced casual point-and-shoot cameras.",
          "Professionals still excel at lighting, direction, and high-stakes events."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-17",
    "season": "jan27",
    "category": "object",
    "categoryZh": "物品",
    "title": "Describe a useful app or digital tool that saves you time",
    "topic": "Describe a useful app or digital tool that saves you time",
    "zh": "帮你节省时间的实用软件或数字工具",
    "cueCard": {
      "prompt": "Describe a useful app or digital tool that saves you time.",
      "bullets": [
        "what the app or tool is",
        "when you started using it",
        "what main features you rely on",
        "and explain how it makes your life easier"
      ]
    },
    "say": [
      "what the app or tool is",
      "when you started using it",
      "what main features you rely on",
      "and explain how it makes your life easier"
    ],
    "collocations": [
      {
        "phrase": "streamline my workflow",
        "type": "v+n",
        "zh": "精简工作流程",
        "example": "Setting up simple templates really helped streamline my workflow."
      },
      {
        "phrase": "keep everything in one place",
        "type": "v+prep",
        "zh": "把所有内容集中管理",
        "example": "I love being able to keep everything in one place instead of hunting through emails."
      },
      {
        "phrase": "cut down on clutter",
        "type": "v+prep",
        "zh": "减少杂乱",
        "example": "Scanning paper receipts straight into the app cut down on clutter on my desk."
      },
      {
        "phrase": "user-friendly interface",
        "type": "adj+n",
        "zh": "友好易用的界面",
        "example": "Its user-friendly interface meant I learned the basics in five minutes."
      },
      {
        "phrase": "sync across devices",
        "type": "v+prep",
        "zh": "跨设备同步",
        "example": "My notes sync across devices automatically, so I can check them on the train."
      },
      {
        "phrase": "free up mental space",
        "type": "v+n",
        "zh": "腾出大脑精力",
        "example": "Writing tasks down immediately frees up mental space for deeper thinking."
      },
      {
        "phrase": "stay on top of deadlines",
        "type": "v+prep",
        "zh": "稳稳把控截止日期",
        "example": "Gentle morning reminders help me stay on top of deadlines without panicking."
      },
      {
        "phrase": "set up a quick reminder",
        "type": "v+n",
        "zh": "设一个快捷提醒",
        "example": "I can set up a quick reminder by voice while walking out of a meeting."
      }
    ],
    "sampleAnswer": "A digital tool that saves me hours every week is a lightweight note-taking and task app called TickTick. I started using it about a year and a half ago when I was juggling a full-time job alongside evening language classes, and sticky notes on my desk just weren't cutting it anymore. What sold me right away was its clean, user-friendly interface—it doesn't bury you in complicated menus. The feature I rely on most is the quick-capture bar. Whenever an errand, an article link, or a meeting action pops into my head, I type one line and set up a quick reminder in three seconds flat. Everything syncs across devices automatically, so a grocery list I jot down on my laptop at work pops straight onto my phone by the time I reach the supermarket. I also use its built-in focus timer to break heavy tasks into twenty-five-minute sprints, which keeps me from drifting off to check messages. Honestly, the biggest benefit isn't just ticking boxes faster; it's how it frees up mental space. Instead of lying awake trying to remember whether I paid a utility bill or replied to a colleague, I can keep everything in one place and trust the system. Looking back, it has streamlined my workflow, helped me stay on top of deadlines, and cut down on a huge amount of daily stress without ever feeling complicated. I've recommended it to two teammates who were drowning in sticky notes, and both of them still use it every morning. It's proof that a quiet, well-built tool doesn't need flashy bells and whistles to make a real dent in your day.",
    "phrases": [
      {
        "phrase": "streamline my workflow",
        "zh": "理顺并精简工作流",
        "usage": "地道职场表达，说明工具如何提效"
      },
      {
        "phrase": "stay on top of deadlines",
        "zh": "牢牢掌控截止日期",
        "usage": "比 remember deadlines 更自然有掌控感"
      },
      {
        "phrase": "cut down on daily stress",
        "zh": "大幅减少日常焦虑",
        "usage": "说明效率工具带来的情绪收益"
      },
      {
        "phrase": "drowning in sticky notes",
        "zh": "被一堆便利贴淹没",
        "usage": "生动口语比喻，描绘杂乱无章的状态"
      },
      {
        "phrase": "bells and whistles",
        "zh": "花哨多余的附加功能",
        "usage": "夸赞软件简洁实用、不搞噱头"
      }
    ],
    "pitfalls": [
      {
        "wrong": "This app can save me a lot of times.",
        "right": "This app saves me a huge amount of time every week.",
        "tip": "time 表“时间”为不可数名词，不能加 s。"
      },
      {
        "wrong": "Its function is very powerful and easy to operate.",
        "right": "It is lightweight yet surprisingly intuitive to use.",
        "tip": "function is powerful / easy to operate 略显中式说明书腔，用 intuitive / user-friendly 更地道。"
      },
      {
        "wrong": "help me to finish my works on time",
        "right": "help me stay on top of my tasks on schedule",
        "tip": "work 表“工作任务”通常不可数，可数时改用 tasks / projects。"
      },
      {
        "wrong": "I use it every day to manage my schedule well.",
        "right": "I rely on it daily to keep my schedule under control.",
        "tip": "用 rely on / keep ... under control 替代平淡的 use ... well。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "set up a quick reminder",
        "focus": "linking",
        "guide": "set_UP_a quick re-MIN-der",
        "tip": "set、up、a 连读流畅，reminder 重音在第二音节 MIN。"
      },
      {
        "target": "sync across devices",
        "focus": "linking",
        "guide": "sync_a-CROSS de-VI-ces",
        "tip": "sync 与 across 连读，devices 重音在第二音节 VI，结尾读 /ɪz/。"
      },
      {
        "target": "streamline my workflow",
        "focus": "stress",
        "guide": "STREAM-line my WORK-flow",
        "tip": "复合词 streamline 和 workflow 重音都在第一音节，发音干脆利落。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-17-1",
        "stage": "describe",
        "q": "What types of apps do people rely on most for everyday convenience?",
        "question": "What types of apps do people rely on most for everyday convenience?",
        "answer": "Navigation maps, mobile payment apps, instant messaging, and grocery or food delivery platforms are practically essential in most cities now. On top of those, many commuters rely on calendar, translation, and ride-hailing apps to smooth out daily errands.",
        "frame": "核心刚需四件套(导航/支付/通讯/外卖) + 通勤提效辅助工具",
        "samplePoints": [
          "Navigation, mobile payment, and public-transit apps are practically essential in cities.",
          "Calendar, note-taking, and grocery-delivery apps also save a lot of routine errands."
        ]
      },
      {
        "id": "jan27-p3-17-2",
        "stage": "reason",
        "q": "Why do some productivity apps end up distracting people instead of helping them?",
        "question": "Why do some productivity apps end up distracting people instead of helping them?",
        "answer": "Many apps pack in too many themes, badges, and complex folders, so users end up spending two hours colour-coding their to-do list instead of actually doing the work. Constant pop-up reminders can also break deep focus and create guilt rather than clarity.",
        "frame": "功能过载导致“沉迷整理工具本身” + 频繁弹窗打断深度专注",
        "samplePoints": [
          "Constant badges and notifications interrupt deep concentration every few minutes.",
          "People sometimes spend more time tweaking colours and folders than actually doing the work."
        ]
      },
      {
        "id": "jan27-p3-17-3",
        "stage": "compare",
        "q": "Do older and younger people use digital tools in different ways?",
        "question": "Do older and younger people use digital tools in different ways?",
        "answer": "Definitely. Younger users tend to experiment rapidly, stitch multiple apps together, and learn interfaces purely by tapping around. Older adults usually prefer fewer, simpler tools with large fonts and clear buttons for practical essentials like banking, health appointments, and family calls.",
        "frame": "对比年轻人(爱尝鲜/多工具联动) vs 长辈(偏爱大字简洁/高频刚需)",
        "samplePoints": [
          "Younger users tend to juggle multiple specialised apps for budgeting, fitness, and study.",
          "Older users often prefer a couple of familiar, all-in-one apps with larger text and clear buttons."
        ]
      },
      {
        "id": "jan27-p3-17-4",
        "stage": "reason",
        "q": "What privacy risks should people keep in mind when using free apps?",
        "question": "What privacy risks should people keep in mind when using free apps?",
        "answer": "Free apps often earn money by collecting location history, browsing habits, or contact lists for targeted advertising. Users should review permission prompts carefully—for instance, a simple calculator or flashlight app has zero reason to access your microphone or contacts.",
        "frame": "点明免费软件的数据变现逻辑 -> 举权限最小化核查的具体例子",
        "samplePoints": [
          "Free apps often collect location data or browsing habits to target advertising.",
          "Storing sensitive personal records in poorly secured accounts can also expose users to leaks."
        ]
      },
      {
        "id": "jan27-p3-17-5",
        "stage": "speculate",
        "q": "How might voice assistants and AI tools reshape everyday apps in the near future?",
        "question": "How might voice assistants and AI tools reshape everyday apps in the near future?",
        "answer": "Instead of tapping through five different menus to book a train or log an expense, people will likely just speak a quick sentence and let an AI assistant handle the steps across apps. The best interfaces will fade into the background rather than demanding constant screen time.",
        "frame": "从多层手动点击转向语音跨应用代办 -> 展望“低存在感”交互体验",
        "samplePoints": [
          "Instead of tapping through five different apps, users may give one natural instruction to book or schedule things.",
          "Apps will probably become quieter in the background, surfacing details only at the exact moment you need them."
        ]
      },
      {
        "id": "jan27-p3-17-6",
        "stage": "describe",
        "q": "What features make a mobile app genuinely user-friendly?",
        "question": "What features make a mobile app genuinely user-friendly?",
        "answer": "Fast loading, a clean layout with no confusing clutter, and sensible defaults so you can get started in under a minute. Offline access and reliable syncing across phone and laptop also matter hugely for everyday tools.",
        "frame": "速度+简洁界面+低学习门槛 -> 补充离线可用与多端同步",
        "samplePoints": [
          "Clean layout, quick startup, and intuitive navigation.",
          "Reliable cross-device syncing and offline support."
        ]
      },
      {
        "id": "jan27-p3-17-7",
        "stage": "reason",
        "q": "Why do people often pay for subscription apps today when free alternatives exist?",
        "question": "Why do people often pay for subscription apps today when free alternatives exist?",
        "answer": "Usually to remove annoying ads, unlock cloud backup, or save time on work they do every single day. If a paid tool saves a busy professional three hours a month and protects their data properly, a small monthly fee feels well worth it.",
        "frame": "去广告+云备份+省时价值 -> 算清时间成本账",
        "samplePoints": [
          "Ad-free experience, better privacy, and cloud sync.",
          "Modest fee is worth it when a tool saves hours regularly."
        ]
      },
      {
        "id": "jan27-p3-17-8",
        "stage": "compare",
        "q": "Has digital technology made people better organised, or simply busier?",
        "question": "Has digital technology made people better organised, or simply busier?",
        "answer": "A bit of both, honestly. Calendars and reminders certainly stop us from forgetting appointments, yet because tasks can be assigned and answered instantaneously at any hour, expectations have sped up—so the time we save often gets filled with even more work.",
        "frame": "肯定工具减少遗忘 -> 转折指出即时响应拉高节奏反而更忙",
        "samplePoints": [
          "Digital calendars cut missed deadlines and paperwork.",
          "Instant messaging raises expectations and fills saved time with more tasks."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-18",
    "season": "jan27",
    "category": "object",
    "categoryZh": "物品",
    "title": "Describe a kitchen appliance or cooking tool you use regularly",
    "topic": "Describe a kitchen appliance or cooking tool you use regularly",
    "zh": "经常使用的一件厨房小家电或厨具",
    "cueCard": {
      "prompt": "Describe a kitchen appliance or cooking tool you use regularly.",
      "bullets": [
        "what it is",
        "how often you use it",
        "what kinds of meals you make with it",
        "and explain why you find it so handy"
      ]
    },
    "say": [
      "what it is",
      "how often you use it",
      "what kinds of meals you make with it",
      "and explain why you find it so handy"
    ],
    "collocations": [
      {
        "phrase": "whip up a quick meal",
        "type": "v+n",
        "zh": "快速做一顿饭",
        "example": "Even at nine o'clock at night, I can whip up a quick meal in fifteen minutes."
      },
      {
        "phrase": "crispy on the outside",
        "type": "adj+prep",
        "zh": "外酥里嫩（外脆）",
        "example": "It turns roasted potatoes crispy on the outside without using much oil."
      },
      {
        "phrase": "cut down on cooking time",
        "type": "v+prep",
        "zh": "缩短做饭时间",
        "example": "Preheating in two minutes really cuts down on cooking time."
      },
      {
        "phrase": "easy to clean up",
        "type": "adj+v",
        "zh": "清洗方便",
        "example": "Because the basket is non-stick, it is super easy to clean up afterwards."
      },
      {
        "phrase": "eat a bit healthier",
        "type": "v+adv",
        "zh": "吃得更健康些",
        "example": "Cooking at home more often has helped me eat a bit healthier."
      },
      {
        "phrase": "weeknight lifesaver",
        "type": "n+n",
        "zh": "工作日救星",
        "example": "Honestly, my air fryer has become a total weeknight lifesaver."
      },
      {
        "phrase": "take the guesswork out of",
        "type": "v+n",
        "zh": "省去凭感觉猜火候的麻烦",
        "example": "The built-in timer takes the guesswork out of roasting salmon."
      },
      {
        "phrase": "gather dust on the shelf",
        "type": "v+n",
        "zh": "在架子上落灰",
        "example": "Unlike my old juicer, this machine definitely does not gather dust on the shelf."
      }
    ],
    "sampleAnswer": "If you stepped into my tiny kitchen, you'd see a compact matte-black air fryer sitting proudly on the counter—and honestly, it has become a total weeknight lifesaver. I bought it about a year ago after a friend swore by hers, though at first I worried it might just gather dust on the shelf like my old bread maker. Instead, I end up using it four or five evenings a week. It looks a bit like a sleek coffee machine with a pull-out basket, and because it circulates hot air so fast, it heats up in under two minutes. I use it for all sorts of everyday meals: honey-glazed salmon, spiced chickpeas, sweet-potato wedges, or even reheating leftover pizza so the crust goes crispy on the outside again instead of turning soggy in the microwave. What makes it so handy is how it cuts down on cooking time and takes the guesswork out of dinner. After a long commute, I can toss chopped broccoli and marinated chicken thighs into the basket, set the timer for sixteen minutes, and go take a shower while it cooks itself. Best of all, the non-stick drawer rinses clean in thirty seconds, so it's super easy to clean up. Having a tool that lets me whip up a quick meal with almost zero oil has helped me order far less takeaway and eat a bit healthier without feeling like cooking is a chore. Best of all, it sits neatly on my tiny kitchen counter without hogging space, and now even on exhausted Friday nights I'd rather roast some salmon and broccoli in twelve minutes than wait forty minutes for lukewarm delivery.",
    "phrases": [
      {
        "phrase": "whip up a quick meal",
        "zh": "麻利地做一顿快手饭",
        "usage": "比 cook a fast meal 地道得多"
      },
      {
        "phrase": "feel like a chore",
        "zh": "感觉像一件苦差事",
        "usage": "表达好工具让做饭变得轻松无负担"
      },
      {
        "phrase": "hog space",
        "zh": "占地方/霸占空间",
        "usage": "口语形容小厨房台面收纳优势"
      },
      {
        "phrase": "lukewarm delivery",
        "zh": "送来已经温吞不热的外卖",
        "usage": "真实对比自家热菜与外卖痛点"
      },
      {
        "phrase": "almost zero oil",
        "zh": "几乎不用放油",
        "usage": "自然带出健康饮食卖点"
      }
    ],
    "pitfalls": [
      {
        "wrong": "It helps me cook foods very convenient.",
        "right": "It makes cooking weekday dinners effortless.",
        "tip": "副词修饰动词不能直接用形容词 convenient；且 food 泛指食物不用复数。"
      },
      {
        "wrong": "very easy to wash it clean",
        "right": "a breeze to clean up afterwards",
        "tip": "wash it clean 偏中式直译，用 easy to rinse / a breeze to clean up 更地道。"
      },
      {
        "wrong": "less oil and more health",
        "right": "far less oil and much healthier meals",
        "tip": "more health 搭配生硬，直接用 healthier meals / better for my health。"
      },
      {
        "wrong": "order takeaways every single day",
        "right": "rely on takeaway every night",
        "tip": "在英式口语中 order takeaway 通常作不可数或单数泛指，搭配 rely on 更自然。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "whip up a quick meal",
        "focus": "linking",
        "guide": "whip_UP_a quick MEAL",
        "tip": "whip、up、a 顺滑连读，meal 结尾的暗 /l/ 要发饱满。"
      },
      {
        "target": "crispy on the outside",
        "focus": "linking",
        "guide": "CRIS-py_on ði_OUT-side",
        "tip": "the 在元音 outside 前读 /ðiː/ 并轻连，crispy 重音在第一音节。"
      },
      {
        "target": "gather dust on the shelf",
        "focus": "linking",
        "guide": "GA-ther DUST_on the SHELF",
        "tip": "dust 与 on 连读，shelf 结尾的 /lf/ 辅音群要清晰收尾。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-18-1",
        "stage": "describe",
        "q": "Which kitchen appliances are considered must-haves in most homes today?",
        "question": "Which kitchen appliances are considered must-haves in most homes today?",
        "answer": "A reliable fridge, a rice cooker or electric pressure cooker, and a microwave or air fryer are essentials in almost every modern household. They handle the heavy lifting of keeping ingredients fresh and getting hot food on the table quickly after work.",
        "frame": "列举高频刚需家电 -> 概括核心价值(保鲜+下班后快速出餐)",
        "samplePoints": [
          "A rice cooker, electric kettle, and microwave are basic staples in almost every household.",
          "In recent years, air fryers and compact coffee machines have also become hugely popular."
        ]
      },
      {
        "id": "jan27-p3-18-2",
        "stage": "reason",
        "q": "Why do people buy kitchen gadgets that they end up rarely using?",
        "question": "Why do people buy kitchen gadgets that they end up rarely using?",
        "answer": "Short cooking videos make single-purpose gadgets—like waffle makers or bread machines—look magical and effortless. Once people buy them, though, they realise the machine takes up half a cupboard and takes longer to scrub clean than the meal took to cook.",
        "frame": "短视频种草冲动 -> 现实痛点(单一功能/占地方/难清洗)导致闲置",
        "samplePoints": [
          "Social-media cooking videos make niche tools look effortless and exciting.",
          "Once people realise how bulky a gadget is to wash and store, they stop pulling it out."
        ]
      },
      {
        "id": "jan27-p3-18-3",
        "stage": "compare",
        "q": "Has modern kitchen technology improved home cooking or made people lose traditional skills?",
        "question": "Has modern kitchen technology improved home cooking or made people lose traditional skills?",
        "answer": "Mostly improved it, I'd say. Smart timers and temperature controls help beginners cook safely and consistently instead of giving up after burning dinner twice. Traditional knife skills and flavour sense still matter, yet appliances simply remove the tedious guesswork.",
        "frame": "肯定科技降低新手门槛 -> 补充传统刀工与调味感并未消失而是互补",
        "samplePoints": [
          "Smart timers and non-stick tools make everyday cooking faster and less intimidating for beginners.",
          "Still, relying only on preset buttons can mean fewer people learn knife skills or how to judge heat by eye."
        ]
      },
      {
        "id": "jan27-p3-18-4",
        "stage": "reason",
        "q": "Why are more young adults trying to cook at home instead of ordering takeaway every day?",
        "question": "Why are more young adults trying to cook at home instead of ordering takeaway every day?",
        "answer": "Cost and food safety are the two biggest drivers. Ordering delivery twice a day quietly eats up a huge chunk of a young salary, and cooking at home lets you control the salt, oil, and freshness of the ingredients yourself.",
        "frame": "省钱(高频外卖开销大) + 健康可控(少油少盐食材新鲜)",
        "samplePoints": [
          "Delivery fees have climbed steadily, so cooking simple meals saves a surprising amount each month.",
          "Making your own food also lets you control salt, oil, and ingredient freshness."
        ]
      },
      {
        "id": "jan27-p3-18-5",
        "stage": "speculate",
        "q": "What might home kitchens look like twenty years from now?",
        "question": "What might home kitchens look like twenty years from now?",
        "answer": "Kitchens will probably be more compact and energy-efficient, with multi-function ovens that steam, bake, and air-fry in one unit. Smart fridges may track expiry dates automatically to cut food waste, though people will still enjoy hands-on cooking when they have time.",
        "frame": "预测多功能一体机+节能减废 -> 保留人类亲手烹饪的乐趣",
        "samplePoints": [
          "Appliances will likely be more energy-efficient and compact to suit smaller city apartments.",
          "Smart fridges that track expiry dates and suggest recipes could help households waste far less food."
        ]
      },
      {
        "id": "jan27-p3-18-6",
        "stage": "describe",
        "q": "What traditional cooking tools are still widely used despite modern electric appliances?",
        "question": "What traditional cooking tools are still widely used despite modern electric appliances?",
        "answer": "A well-seasoned iron wok, a sharp chef's cleaver, bamboo steamers, and wooden chopping boards remain irreplaceable in most kitchens. No electric gadget quite matches the high-heat sear and quick control you get from a simple wok over a flame.",
        "frame": "列举铁锅/菜刀/竹蒸笼/木砧板 -> 点出猛火翻炒的不可替代性",
        "samplePoints": [
          "Cast-iron woks, cleavers, and bamboo steamers.",
          "Direct heat control and flavour that electric gadgets rarely match."
        ]
      },
      {
        "id": "jan27-p3-18-7",
        "stage": "reason",
        "q": "Why do cooking videos and home-recipe channels attract such huge audiences online?",
        "question": "Why do cooking videos and home-recipe channels attract such huge audiences online?",
        "answer": "First, watching someone chop, sizzle, and plate a dish is genuinely soothing after a stressful day. Second, step-by-step visuals remove the intimidation of written recipes, showing you the exact texture and colour to look for at each stage.",
        "frame": "解压治愈的视听体验 + 直观步骤降低做饭心理门槛",
        "samplePoints": [
          "Relaxing, sensory entertainment after a long day.",
          "Visual cues make recipes far easier to follow than plain text."
        ]
      },
      {
        "id": "jan27-p3-18-8",
        "stage": "compare",
        "q": "Do you think people spend more or less time cooking at home compared with thirty years ago?",
        "question": "Do you think people spend more or less time cooking at home compared with thirty years ago?",
        "answer": "On busy weekdays, definitely less—long commutes, pre-washed ingredients, and fast appliances have cut daily prep time dramatically. On weekends, however, cooking has shifted from a daily duty into a relaxed hobby that friends and couples actively enjoy together.",
        "frame": "拆分工作日(大幅缩短) vs 周末(从家务转为休闲社交爱好)",
        "samplePoints": [
          "Weekday cooking is far faster due to commutes and modern appliances.",
          "Weekend cooking has become a creative leisure activity."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-19",
    "season": "jan27",
    "category": "event",
    "categoryZh": "事件",
    "title": "Describe a live concert, play, or outdoor performance you attended",
    "topic": "Describe a live concert, play, or outdoor performance you attended",
    "zh": "参加过的一场现场音乐会、戏剧或户外演出",
    "cueCard": {
      "prompt": "Describe a live concert, play, or outdoor performance you attended.",
      "bullets": [
        "what kind of performance it was",
        "when and where you attended it",
        "what the atmosphere was like",
        "and explain why it was so memorable"
      ]
    },
    "say": [
      "what kind of performance it was",
      "when and where you attended it",
      "what the atmosphere was like",
      "and explain why it was so memorable"
    ],
    "collocations": [
      {
        "phrase": "electric atmosphere",
        "type": "adj+n",
        "zh": "热烈沸腾的现场氛围",
        "example": "The moment the lights dimmed, there was an electric atmosphere across the lawn."
      },
      {
        "phrase": "open-air venue",
        "type": "adj+n",
        "zh": "露天场地",
        "example": "Listening to jazz in an open-air venue under the stars felt magical."
      },
      {
        "phrase": "sing along at the top of our lungs",
        "type": "v+prep",
        "zh": "放声跟唱",
        "example": "During the final encore, everyone sang along at the top of their lungs."
      },
      {
        "phrase": "steal the show",
        "type": "v+n",
        "zh": "抢尽风头/惊艳全场",
        "example": "The young saxophonist completely stole the show with his solo."
      },
      {
        "phrase": "burst into applause",
        "type": "v+prep",
        "zh": "爆发出热烈掌声",
        "example": "The whole crowd burst into applause before the last note had even faded."
      },
      {
        "phrase": "live up to the hype",
        "type": "v+prep",
        "zh": "名副其实、不负期待",
        "example": "Sometimes big concerts disappoint, yet this one truly lived up to the hype."
      },
      {
        "phrase": "shared sense of excitement",
        "type": "adj+n",
        "zh": "共同的兴奋感",
        "example": "Nothing beats the shared sense of excitement among strangers swaying to the same beat."
      },
      {
        "phrase": "ring in my ears",
        "type": "v+prep",
        "zh": "在耳边久久回响",
        "example": "That brass melody kept ringing in my ears all the way home."
      }
    ],
    "sampleAnswer": "Last September, I went to an outdoor jazz concert held on the riverside lawn near our city's art museum, and honestly, it's still one of my favourite evenings of the year. A friend had snagged two last-minute tickets for a local six-piece band that blends classic jazz with folk instruments. Because it was an open-air venue, people brought folding chairs and picnic blankets instead of sitting in stiff rows, and string lights were draped between the trees overhead. When the band walked out right as the sky turned deep blue, there was an electric atmosphere across the grass. Even though I'm not a hardcore jazz expert, the musicians had such warm stage presence that they pulled everyone in straight away. Halfway through the set, a young trombonist stepped forward for an improvised solo and completely stole the show; the whole crowd burst into applause before he'd even finished his final phrase. What made the night so special was the shared sense of excitement—toddlers dancing near the edge, older couples tapping their feet, and total strangers smiling at each other whenever a catchy rhythm kicked in. On top of that, you could hear riverboats passing softly in the background, which somehow made the music feel even more alive. Looking back, it really lived up to the hype. Watching a concert on a screen is convenient, yet nothing compares to feeling the bass in your chest under an open night sky while a whole lawn sways together. On the train ride home, my ears were still ringing slightly and my friends and I kept replaying our favourite chorus. Even months later, hearing that band on my playlist brings the whole warm evening straight back.",
    "phrases": [
      {
        "phrase": "live up to the hype",
        "zh": "名副其实/不负期待",
        "usage": "评价演出或活动完全配得上此前的高热度"
      },
      {
        "phrase": "nothing compares to",
        "zh": "没有什么比得上",
        "usage": "强调现场体验无可替代的震撼感"
      },
      {
        "phrase": "under an open night sky",
        "zh": "在露天夜空下",
        "usage": "生动渲染户外演出的氛围画面"
      },
      {
        "phrase": "brings the evening straight back",
        "zh": "立刻把那个夜晚的记忆拉回眼前",
        "usage": "自然收尾，体现演出的长久回味"
      },
      {
        "phrase": "sing along at the top of our lungs",
        "zh": "放声跟着合唱",
        "usage": "形容全场观众投入互动的热烈场面"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I joined a live concert last summer.",
        "right": "I went to an outdoor concert last summer.",
        "tip": "join 多指加入组织或某人的行列；“参加/去看演出”用 attend / go to。"
      },
      {
        "wrong": "The atmosphere was very excited.",
        "right": "The atmosphere was electric and genuinely lively.",
        "tip": "excited 修饰人的感受，形容现场氛围用 exciting / electric / lively。"
      },
      {
        "wrong": "There were so many audiences there.",
        "right": "There was a huge crowd there.",
        "tip": "audience 为集合名词，表示一场演出的观众不用复数 audiences，口语常用 a huge crowd。"
      },
      {
        "wrong": "listen the band playing live",
        "right": "hear the band play live on stage",
        "tip": "listen 后不可漏掉 to，且强调现场听到的震撼感用 hear ... live 更自然。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "live up to the hype",
        "focus": "linking",
        "guide": "live_UP tə the HYPE",
        "tip": "live 与 up 连读，to 弱读成 /tə/，重音落在 UP 和 HYPE。"
      },
      {
        "target": "burst into applause",
        "focus": "stress",
        "guide": "BURST in-to_ap-PLAUSE",
        "tip": "into 与 applause 轻连，applause 重音在第二音节 PLAUSE，读 /əˈplɔːz/。"
      },
      {
        "target": "electric atmosphere",
        "focus": "stress",
        "guide": "e-LEC-tric AT-mo-sphere",
        "tip": "electric 重音在第二音节 LEC，atmosphere 重音在第一音节 AT。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-19-1",
        "stage": "describe",
        "q": "What types of live performances are most popular in your city?",
        "question": "What types of live performances are most popular in your city?",
        "answer": "Pop concerts in big arenas, stand-up comedy nights, and weekend outdoor music festivals are all drawing huge crowds lately. Small black-box theatres and live-house gigs have also become favourites among young adults who want something more intimate.",
        "frame": "列举主流大型演出(演唱会/音乐节/脱口秀) + 补充小剧场与Livehouse热潮",
        "samplePoints": [
          "Indie music festivals, stand-up comedy nights, and touring musicals draw packed crowds.",
          "Free outdoor concerts in parks during summer are also a big hit with families."
        ]
      },
      {
        "id": "jan27-p3-19-2",
        "stage": "reason",
        "q": "Why are people willing to pay high ticket prices for live concerts when they can stream music at home?",
        "question": "Why are people willing to pay high ticket prices for live concerts when they can stream music at home?",
        "answer": "Streaming gives you studio perfection, yet it is completely solitary. People pay for live tickets because of the raw energy—the acoustics, the stage lighting, and the feeling of singing alongside thousands of strangers who love the exact same songs.",
        "frame": "对比线上完美音质但孤独 vs 现场声光冲击与万人共鸣",
        "samplePoints": [
          "A live show offers raw energy, spontaneous moments, and the thrill of singing alongside thousands of fans.",
          "People are really paying for a shared memory rather than just the audio track."
        ]
      },
      {
        "id": "jan27-p3-19-3",
        "stage": "compare",
        "q": "How does attending a small club gig compare with going to a massive stadium concert?",
        "question": "How does attending a small club gig compare with going to a massive stadium concert?",
        "answer": "A massive stadium show feels like a grand spectacle with giant screens and fireworks, though you can end up watching the singer as a tiny dot. A small club gig is far closer and more spontaneous—you can actually see the musicians' expressions and feel part of the room.",
        "frame": "对比体育场(宏大舞美但距离远) vs 小场地(近距离互动与即兴感)",
        "samplePoints": [
          "Small venues feel intimate—you can see the musicians' expressions and the sound is often warmer.",
          "Stadium shows deliver dazzling stage production and a huge collective roar, though you mostly watch giant screens."
        ]
      },
      {
        "id": "jan27-p3-19-4",
        "stage": "reason",
        "q": "Should local governments fund free public performances in parks or squares?",
        "question": "Should local governments fund free public performances in parks or squares?",
        "answer": "Yes, within a sensible budget. Free summer concerts or theatre nights in public parks make culture accessible to families and seniors who cannot afford pricey arena tickets, and they give local musicians a welcoming stage to build an audience.",
        "frame": "肯定公共文化价值(普惠家庭与长辈) + 扶持本地表演者",
        "samplePoints": [
          "Yes, free events make the arts accessible to people who cannot afford pricey theatre tickets.",
          "They also give emerging local artists a stage and bring foot traffic to nearby shops."
        ]
      },
      {
        "id": "jan27-p3-19-5",
        "stage": "speculate",
        "q": "How might virtual reality or livestreaming affect live performances in the future?",
        "question": "How might virtual reality or livestreaming affect live performances in the future?",
        "answer": "Livestreaming and VR will open up sold-out shows to fans living in smaller cities or abroad at a fraction of the price. Still, I doubt they will replace in-person gigs, because no headset can replicate the shared warmth and buzz of a real crowd.",
        "frame": "肯定线上打破地域与票价限制 -> 强调线下真实人群氛围不可替代",
        "samplePoints": [
          "High-quality livestreams will let fans in smaller towns tune in to sold-out tours from afar.",
          "Even so, digital streams will likely complement rather than replace the irreplaceable buzz of being there in person."
        ]
      },
      {
        "id": "jan27-p3-19-6",
        "stage": "describe",
        "q": "What makes a live performance truly memorable rather than just ordinary?",
        "question": "What makes a live performance truly memorable rather than just ordinary?",
        "answer": "Genuine connection between the performers and the crowd makes all the difference. When an artist tells a candid story between songs, improvises a verse, or responds warmly to the audience, the night feels one of a kind rather than rehearsed on autopilot.",
        "frame": "点明台上台下真挚互动 -> 举即兴互动例子对比机械走流程",
        "samplePoints": [
          "Authentic interaction and spontaneous moments with the audience.",
          "Strong emotional delivery rather than a mechanical routine."
        ]
      },
      {
        "id": "jan27-p3-19-7",
        "stage": "reason",
        "q": "Why do some people get annoyed by mobile phones during concerts or plays?",
        "question": "Why do some people get annoyed by mobile phones during concerts or plays?",
        "answer": "Bright screens held high in the air block the view for everyone sitting behind, and staring at a sea of glowing phones pulls you straight out of the moment. In a quiet play, even one notification chime can ruin a tense scene for the entire hall.",
        "frame": "视觉遮挡+破坏沉浸感 -> 补充剧场静音环境下的声音干扰",
        "samplePoints": [
          "Raised screens block sightlines and distract nearby viewers.",
          "Phone noises disrupt quiet theatrical tension."
        ]
      },
      {
        "id": "jan27-p3-19-8",
        "stage": "compare",
        "q": "Do older and younger audiences usually prefer different kinds of live entertainment?",
        "question": "Do older and younger audiences usually prefer different kinds of live entertainment?",
        "answer": "Often yes, at least in venue style. Older audiences frequently favour seated classical concerts, traditional opera, or acoustic recitals with comfortable sightlines, while younger crowds tend to flock to standing music festivals, indie bands, and interactive comedy clubs.",
        "frame": "按观演形态与题材对比：长辈偏爱坐席经典演出 vs 年轻人偏爱音乐节与互动喜剧",
        "samplePoints": [
          "Older audiences often prefer seated concerts and traditional theatre.",
          "Younger fans lean toward standing gigs, festivals, and stand-up comedy."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-20",
    "season": "jan27",
    "category": "event",
    "categoryZh": "事件",
    "title": "Describe a family meal or reunion that turned out better than expected",
    "topic": "Describe a family meal or reunion that turned out better than expected",
    "zh": "比预期更愉快的家庭聚餐或团聚",
    "cueCard": {
      "prompt": "Describe a family meal or reunion that turned out better than expected.",
      "bullets": [
        "when and why the gathering took place",
        "who attended it",
        "why you felt slightly hesitant beforehand",
        "and explain why it ended up being so enjoyable"
      ]
    },
    "say": [
      "when and why the gathering took place",
      "who attended it",
      "why you felt slightly hesitant beforehand",
      "and explain why it ended up being so enjoyable"
    ],
    "collocations": [
      {
        "phrase": "catch up properly",
        "type": "v+adv",
        "zh": "好好叙叙旧",
        "example": "We hadn't had a chance to catch up properly since the previous spring."
      },
      {
        "phrase": "pitch in together",
        "type": "v+adv",
        "zh": "一起搭把手",
        "example": "Everyone pitched in together to fold dumplings around the dining table."
      },
      {
        "phrase": "ease the tension",
        "type": "v+n",
        "zh": "缓和尴尬/紧张气氛",
        "example": "Cooking side by side immediately eased the tension."
      },
      {
        "phrase": "swap childhood stories",
        "type": "v+n",
        "zh": "聊起童年趣事",
        "example": "My uncles started swapping childhood stories that had everyone in stitches."
      },
      {
        "phrase": "turn out better than expected",
        "type": "v+adv",
        "zh": "结果比预期好得多",
        "example": "I was dreading the awkward questions, yet the evening turned out better than expected."
      },
      {
        "phrase": "home-cooked feast",
        "type": "adj+n",
        "zh": "丰盛的家常菜大餐",
        "example": "Within an hour, we had laid out a genuine home-cooked feast."
      },
      {
        "phrase": "warm, unhurried vibe",
        "type": "adj+n",
        "zh": "温馨从容的氛围",
        "example": "Staying at home gave the whole night a warm, unhurried vibe."
      },
      {
        "phrase": "strengthen family bonds",
        "type": "v+n",
        "zh": "增进家人感情",
        "example": "Simple afternoons like that do more to strengthen family bonds than formal banquets."
      }
    ],
    "sampleAnswer": "Last Mid-Autumn Festival, my extended family had a reunion lunch at my aunt's place, and honestly, it turned out much better than I'd expected. To be fair, I was a bit hesitant beforehand. Big family meals sometimes mean sitting stiffly in a noisy restaurant while relatives fire endless questions about your salary or marriage plans. Because I'd had a hectic month at work, I wasn't really in the mood for that. This time, though, my aunt decided to skip the restaurant and host a casual hotpot and dumpling afternoon at home instead. About twelve of us showed up, from my grandmother down to my seven-year-old nephew. The moment we arrived, my aunt handed everyone aprons and asked us to pitch in together wrapping dumplings at the kitchen island. Having something to do with our hands completely eased the tension—nobody had time for awkward interrogations when we were debating whose dumpling looked the most lopsided. Once the home-cooked feast hit the table, my dad and his sister started swapping childhood stories I'd never heard before, including the time they accidentally let the neighbour's chickens into the living room. We were laughing so hard we nearly forgot the mooncakes. Instead of rushing off after ninety minutes, we lingered over tea until sunset, catching up properly in a warm, unhurried atmosphere. Looking back, dropping the formality was the secret—it reminded me how easy it is to strengthen family bonds when everyone simply relaxes and enjoys the moment. Since that evening, my aunts and cousins have started keeping a small family group chat just for swapping home recipes, and I'm genuinely looking forward to our next get-together instead of bracing for awkward small talk.",
    "phrases": [
      {
        "phrase": "drop the formality",
        "zh": "放下拘谨和客套",
        "usage": "点明聚餐氛围变轻松的关键转折"
      },
      {
        "phrase": "strengthen family bonds",
        "zh": "增进家人之间的感情纽带",
        "usage": "自然升华家庭聚会的意义"
      },
      {
        "phrase": "brace for awkward small talk",
        "zh": "做好应付尴尬寒暄的心理准备",
        "usage": "真实描绘参加亲戚聚会前的忐忑心态"
      },
      {
        "phrase": "turned out better than expected",
        "zh": "结果比预想的好得多",
        "usage": "紧扣题干表达惊喜反差"
      },
      {
        "phrase": "unhurried atmosphere",
        "zh": "不紧不慢的松弛氛围",
        "usage": "形容舒服自在的聚餐节奏"
      }
    ],
    "pitfalls": [
      {
        "wrong": "My family members gathered together to have a dinner.",
        "right": "My extended family got together for a relaxed dinner.",
        "tip": "gather 本身已有“聚集”之意，无需再加 together；口语说 get together 更自然。"
      },
      {
        "wrong": "We talked very happily about many things.",
        "right": "We chatted comfortably for hours and caught up on everything.",
        "tip": "避免平淡的 talked very happily，用 chat comfortably / catch up on life 更地道。"
      },
      {
        "wrong": "The food tasted very delicious.",
        "right": "Every dish was packed with flavour.",
        "tip": "delicious 本身已是极值形容词，不能用 very 修饰；可用 really / absolutely 或换更具体的表达。"
      },
      {
        "wrong": "It was more interesting than I think.",
        "right": "It turned out to be far more enjoyable than I had expected.",
        "tip": "回忆过去聚会时，“比我原本想的”要用过去完成时 had expected，不要误用现在时 think。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "pitch in together",
        "focus": "linking",
        "guide": "pitch_IN tə-GE-ther",
        "tip": "pitch 与 in 连读，together 重音在第二音节 GE。"
      },
      {
        "target": "turn out better than expected",
        "focus": "weak-form",
        "guide": "turn_OUT BET-ter ðən ex-PEC-ted",
        "tip": "turn 与 out 连读，than 弱读成 /ðən/，expected 重音在 PEC。"
      },
      {
        "target": "strengthen family bonds",
        "focus": "stress",
        "guide": "STRENG-then FAM-i-ly BONDS",
        "tip": "strengthen 中的 /ŋθ/ 舌尖轻触齿间，不要漏掉 /θ/ 音。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-20-1",
        "stage": "describe",
        "q": "On what occasions do extended families usually gather in your country?",
        "question": "On what occasions do extended families usually gather in your country?",
        "answer": "Spring Festival and Mid-Autumn Festival are easily the biggest gatherings, when relatives travel across provinces to be at the same table. Weddings, milestone birthdays for grandparents, and welcoming a new baby also bring the whole extended family together.",
        "frame": "传统重大节日(春节/中秋) + 家族重要人生节点(婚礼/寿宴/添丁)",
        "samplePoints": [
          "Major traditional holidays like Lunar New Year and Mid-Autumn Festival are the biggest ones.",
          "Milestone birthdays, weddings, and welcoming a new baby also bring distant relatives together."
        ]
      },
      {
        "id": "jan27-p3-20-2",
        "stage": "reason",
        "q": "Why do some young people feel nervous before big family reunions?",
        "question": "Why do some young people feel nervous before big family reunions?",
        "answer": "Mainly because of well-meaning but overly personal questions about salaries, dating, or buying an apartment. When you only see certain relatives once a year, small talk can accidentally slide into uncomfortable comparisons that leave younger guests feeling judged.",
        "frame": "点明“催婚/问薪/攀比”高频痛点 -> 解释一年一见导致的边界模糊",
        "samplePoints": [
          "Well-meaning relatives often ask personal questions about careers, grades, or relationships.",
          "Comparisons with cousins can also add subtle pressure even when nobody means harm."
        ]
      },
      {
        "id": "jan27-p3-20-3",
        "stage": "compare",
        "q": "Is it better to host a family reunion at home or book a table at a restaurant?",
        "question": "Is it better to host a family reunion at home or book a table at a restaurant?",
        "answer": "Hosting at home feels warmer and lets people linger on the sofa as late as they like, though it puts a massive cooking and washing-up burden on one or two relatives. Booking a private restaurant room costs more, yet it lets everyone—especially elders—actually sit down and relax.",
        "frame": "对比在家(温馨自在但做饭收拾累) vs 餐厅(花钱买大家全员轻松)",
        "samplePoints": [
          "Restaurants save hours of cooking and washing up, which is great for large groups.",
          "Hosting at home feels far cosier, lets kids move around freely, and encourages longer conversations."
        ]
      },
      {
        "id": "jan27-p3-20-4",
        "stage": "reason",
        "q": "Why does sharing a meal play such a central role in bringing people closer?",
        "question": "Why does sharing a meal play such a central role in bringing people closer?",
        "answer": "Food gives everyone an easy shared focus, which takes the pressure off making stiff conversation. Passing dishes across the table and remembering who loves which childhood snack quietly reminds people that they belong to the same story.",
        "frame": "食物缓解寒暄压力 + 夹菜与儿时口味唤醒共同归属感",
        "samplePoints": [
          "Passing dishes around naturally slows people down and sparks relaxed conversation.",
          "Traditional family recipes also carry shared memories across generations."
        ]
      },
      {
        "id": "jan27-p3-20-5",
        "stage": "speculate",
        "q": "As families spread across different cities, how might family reunions change in the future?",
        "question": "As families spread across different cities, how might family reunions change in the future?",
        "answer": "Reunions may become slightly shorter but more intentional—for instance, families meeting halfway at a scenic resort town instead of everyone crowding into one hometown flat. Video calls will fill the gaps between holidays so relatives still feel close year-round.",
        "frame": "预测“双向奔赴旅游团圆”新趋势 + 日常视频通话维系黏性",
        "samplePoints": [
          "In-person reunions may happen less frequently, yet people might turn them into short family weekend trips.",
          "Group video calls and shared photo albums will help bridge the gap between visits."
        ]
      },
      {
        "id": "jan27-p3-20-6",
        "stage": "describe",
        "q": "What simple activities help keep both children and older relatives engaged at a family gathering?",
        "question": "What simple activities help keep both children and older relatives engaged at a family gathering?",
        "answer": "Making dumplings together, flipping through old printed photo albums, or taking a gentle post-dinner walk around the neighbourhood work wonderfully. Hands-on activities give kids something fun to do while letting grandparents share stories naturally.",
        "frame": "列举包饺子/翻老相册/饭后散步 -> 点出老少皆宜的互动价值",
        "samplePoints": [
          "Cooking together, looking at old photo albums, or evening walks.",
          "Gives children hands-on fun and elders a chance to share stories."
        ]
      },
      {
        "id": "jan27-p3-20-7",
        "stage": "reason",
        "q": "Why do people sometimes appreciate family traditions more as they get older?",
        "question": "Why do people sometimes appreciate family traditions more as they get older?",
        "answer": "When you are a teenager, family routines can feel repetitive or boring. Once you move away for university or work and realise how quickly grandparents age, those predictable annual dinners start feeling precious and grounding rather than obligatory.",
        "frame": "对比青春期嫌繁琐 vs 离家成年后体会到团聚的稀缺与安稳",
        "samplePoints": [
          "Moving away makes shared time feel rarer and more valuable.",
          "Awareness of ageing deepens gratitude for familiar rituals."
        ]
      },
      {
        "id": "jan27-p3-20-8",
        "stage": "compare",
        "q": "Do you think family reunions today are more casual or more formal than in the past?",
        "question": "Do you think family reunions today are more casual or more formal than in the past?",
        "answer": "Definitely more casual on the whole. Strict seating hierarchies and endless formal toasts are fading, especially among younger households, and families are much happier ordering a mix of dishes everyone likes and chatting comfortably in everyday clothes.",
        "frame": "明确判断更轻松 -> 对比过去繁文缛节与现在自在融洽的聚餐方式",
        "samplePoints": [
          "Less rigid seating etiquette and fewer formal speeches.",
          "Greater focus on comfort, shared enjoyment, and relaxed conversation."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-21",
    "season": "jan27",
    "category": "event",
    "categoryZh": "事件",
    "title": "Describe a community event or charity activity you took part in",
    "topic": "Describe a community event or charity activity you took part in",
    "zh": "参与过的一次社区活动或公益活动",
    "cueCard": {
      "prompt": "Describe a community event or charity activity you took part in.",
      "bullets": [
        "what the event was",
        "when and where it happened",
        "what role you played",
        "and explain what you took away from the experience"
      ]
    },
    "say": [
      "what the event was",
      "when and where it happened",
      "what role you played",
      "and explain what you took away from the experience"
    ],
    "collocations": [
      {
        "phrase": "give back to the community",
        "type": "v+prep",
        "zh": "回馈社区",
        "example": "Joining the clean-up felt like a simple way to give back to the community."
      },
      {
        "phrase": "roll up our sleeves",
        "type": "v+n",
        "zh": "卷起袖子大干一场",
        "example": "About thirty neighbours showed up ready to roll up their sleeves."
      },
      {
        "phrase": "lend a helping hand",
        "type": "v+n",
        "zh": "伸出援手",
        "example": "Even small gestures show how willing locals are to lend a helping hand."
      },
      {
        "phrase": "pull together",
        "type": "phrasal-v",
        "zh": "齐心协力",
        "example": "It was inspiring to see people of all ages pull together for a single afternoon."
      },
      {
        "phrase": "tangible difference",
        "type": "adj+n",
        "zh": "看得见的实际改变",
        "example": "Seeing twenty full bags of litter made us feel we had made a tangible difference."
      },
      {
        "phrase": "strike up a conversation",
        "type": "v+n",
        "zh": "攀谈起来",
        "example": "Sorting donated books made it easy to strike up a conversation with neighbours."
      },
      {
        "phrase": "grassroots effort",
        "type": "adj+n",
        "zh": "民间自发的行动",
        "example": "The whole event started as a grassroots effort organised on a local chat group."
      },
      {
        "phrase": "sense of pride",
        "type": "n+prep+n",
        "zh": "自豪感",
        "example": "Walking past that spotless riverbank still gives me a quiet sense of pride."
      }
    ],
    "sampleAnswer": "Last spring, I took part in a weekend riverbank clean-up and secondhand book swap organised by residents in my district. It started as a small grassroots effort on our neighbourhood chat group after heavy rains washed plastic bottles and driftwood onto the walking path by the creek. Honestly, I signed up partly because I wanted to get outdoors, and partly because I'd been meaning to give back to the community instead of just grumbling about litter. Around thirty of us gathered at nine o'clock on a Saturday morning—retirees, college students, and even a few parents with primary-school kids. The organisers handed out thick gloves, tongs, and sorting bags, and we rolled up our sleeves right away. My job was teaming up with two neighbours to clear the overgrown reeds near the footbridge and separate recyclables from general trash. After two hours of steady work, we'd filled more than twenty sacks, and the path looked completely transformed. Afterwards, everyone drifted over to the lawn for a mini book swap and cold lemonade, which made it super easy to strike up a conversation with people I'd walked past for years without knowing their names. What I took away from that morning was a real sense of pride. Seeing everyone pull together proved that you don't need a massive budget to make a tangible difference—a couple of hours of shared effort goes a remarkably long way, and I've already signed up for the autumn clean-up. More than anything, it changed how I see the streets around my own flat—now I actually recognise half a dozen friendly faces at the corner shop instead of walking past everyone with headphones on.",
    "phrases": [
      {
        "phrase": "make a tangible difference",
        "zh": "带来看得见的实际改变",
        "usage": "评价公益或社区志愿活动实实在在的成果"
      },
      {
        "phrase": "goes a remarkably long way",
        "zh": "能起到意想不到的巨大作用",
        "usage": "强调微小付出汇聚后的力量"
      },
      {
        "phrase": "sign up for",
        "zh": "报名参加",
        "usage": "口语中比 register for 更自然"
      },
      {
        "phrase": "pitch in together",
        "zh": "齐心协力搭把手",
        "usage": "形容邻里或志愿者共同出力"
      },
      {
        "phrase": "break out of my bubble",
        "zh": "走出自己的小圈子",
        "usage": "表达参与社区活动拓展社交视野"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I took part in a charity activity to help the society.",
        "right": "I took part in a neighbourhood clean-up to give back to the community.",
        "tip": "society 前通常不加 the（表“社会”直接用 society），且社区场景用 the local community 更贴切。"
      },
      {
        "wrong": "All the volunteers worked very hardly.",
        "right": "All the volunteers worked really hard all morning.",
        "tip": "hardly 意思是“几乎不”，表示“努力地”要用副词 hard。"
      },
      {
        "wrong": "It is a very meaningful experience for me to learn many things.",
        "right": "It was a genuinely rewarding morning that taught me a lot about my neighbourhood.",
        "tip": "避免笼统套话 meaningful experience / learn many things，改用 rewarding + 具体收获。"
      },
      {
        "wrong": "make our living environment become cleaner",
        "right": "leave the neighbourhood looking noticeably cleaner",
        "tip": "make sth. cleaner 即可，不要冗余加上 become。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "roll up our sleeves",
        "focus": "linking",
        "guide": "roll_UP_our SLEEVES",
        "tip": "roll、up、our 顺滑连读，sleeves 结尾浊辅音 /vz/ 发清楚。"
      },
      {
        "target": "tangible difference",
        "focus": "stress",
        "guide": "TAN-gi-ble DIF-ference",
        "tip": "tangible 重音在第一音节 TAN，读 /ˈtændʒəbl/。"
      },
      {
        "target": "give back to the community",
        "focus": "weak-form",
        "guide": "give BACK tə the com-MU-ni-ty",
        "tip": "to 弱读成 /tə/，community 重音在第二音节 MU。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-21-1",
        "stage": "describe",
        "q": "What kinds of community or volunteer activities are common where you live?",
        "question": "What kinds of community or volunteer activities are common where you live?",
        "answer": "Weekend park clean-ups, donating winter clothes or children's books, and helping older residents learn smartphone basics are very common. During holidays, local neighbourhoods also organise blood drives and simple community fairs where proceeds go to nearby shelters.",
        "frame": "列举高频志愿形式(环保清理/物资捐赠/助老教手机) + 节日义卖献血",
        "samplePoints": [
          "Park clean-ups, blood drives, and donating winter clothes or books are very common.",
          "Some neighbourhoods also run free tech-help sessions for older residents."
        ]
      },
      {
        "id": "jan27-p3-21-2",
        "stage": "reason",
        "q": "Why do people choose to volunteer their free time without getting paid?",
        "question": "Why do people choose to volunteer their free time without getting paid?",
        "answer": "People get a genuine sense of purpose that paid work does not always provide. Helping a neighbour or tidying a local park gives you immediate visible results, lets you meet warm-hearted people outside your industry, and makes you feel more rooted where you live.",
        "frame": "意义感与即时反馈 + 结识志同道合的朋友 + 增强社区归属感",
        "samplePoints": [
          "Helping others gives a strong sense of purpose that routine office work does not always provide.",
          "It is also a genuinely friendly way to meet like-minded neighbours and learn new skills."
        ]
      },
      {
        "id": "jan27-p3-21-3",
        "stage": "compare",
        "q": "Should volunteering be mandatory for students, or strictly voluntary?",
        "question": "Should volunteering be mandatory for students, or strictly voluntary?",
        "answer": "Encouraging students through a few school-guided projects is great because many teenagers never try volunteering until someone introduces them to it. Making large quotas strictly mandatory, however, can backfire and turn genuine kindness into a box-ticking chore.",
        "frame": "支持适度引导体验 -> 警惕硬性指标把公益变成走过场打卡",
        "samplePoints": [
          "A short required programme exposes students to real community needs they might otherwise overlook.",
          "However, forcing too many hours can turn goodwill into a box-ticking exercise rather than genuine care."
        ]
      },
      {
        "id": "jan27-p3-21-4",
        "stage": "reason",
        "q": "What stops busy city residents from getting involved in local neighbourhood events?",
        "question": "What stops busy city residents from getting involved in local neighbourhood events?",
        "answer": "Long commutes and weekend exhaustion are the obvious barriers—after a fifty-hour week, people guard their Saturday mornings fiercely. Sometimes residents simply never hear about local events because announcements are buried on noticeboards nobody checks.",
        "frame": "时间精力透支 + 信息触达不畅(不知从哪报名参与)",
        "samplePoints": [
          "Long commutes and weekend fatigue leave people wanting to rest at home.",
          "Sometimes events are poorly publicised, so residents simply never hear about them in time."
        ]
      },
      {
        "id": "jan27-p3-21-5",
        "stage": "speculate",
        "q": "How might neighbourhood apps or social media change community volunteering in the future?",
        "question": "How might neighbourhood apps or social media change community volunteering in the future?",
        "answer": "Neighbourhood apps are already making micro-volunteering effortless, letting people sign up for a one-hour tree-planting slot or lend a ladder to a neighbour with two taps. Clear photos of completed projects also build trust and inspire more locals to join next time.",
        "frame": "微志愿降低参与门槛(1小时短时任务) + 成果透明展示激发更多人加入",
        "samplePoints": [
          "Micro-volunteering—like helping for just one hour nearby—will become much easier to coordinate.",
          "Digital noticeboards can quickly rally local help during storms or sudden community needs."
        ]
      },
      {
        "id": "jan27-p3-21-6",
        "stage": "describe",
        "q": "What skills can young people develop by taking part in local charity or community events?",
        "question": "What skills can young people develop by taking part in local charity or community events?",
        "answer": "Teamwork with people of completely different ages, practical event coordination, and calm communication with strangers. Those are real-world people skills that are hard to pick up purely inside a classroom.",
        "frame": "跨年龄协作 + 活动组织执行 + 与陌生人沟通的实战软实力",
        "samplePoints": [
          "Cross-generational teamwork and practical organisation.",
          "Empathy and confident communication with strangers."
        ]
      },
      {
        "id": "jan27-p3-21-7",
        "stage": "reason",
        "q": "Why is transparency so important for charities trying to attract public donations?",
        "question": "Why is transparency so important for charities trying to attract public donations?",
        "answer": "Trust takes years to build and a single scandal to destroy. When donors can see clearly how much money reaches the actual cause versus administrative costs, they feel confident giving again and recommending the organisation to friends.",
        "frame": "信任脆弱性 -> 资金流向透明直接决定公众复捐与口碑传播",
        "samplePoints": [
          "Clear financial reporting builds lasting donor trust.",
          "Prevents suspicion and encourages repeat public support."
        ]
      },
      {
        "id": "jan27-p3-21-8",
        "stage": "compare",
        "q": "Is donating money or donating personal time more valuable for a local charity?",
        "question": "Is donating money or donating personal time more valuable for a local charity?",
        "answer": "Charities genuinely need both. Financial donations keep the lights on and buy essential supplies in bulk, whereas hands-on volunteers bring warmth, specialised skills, and community energy that money alone cannot buy—so the best choice simply depends on what a person can spare.",
        "frame": "资金保障物资与运转 vs 时间提供人力温度与专业技能 -> 视个人条件互补",
        "samplePoints": [
          "Money funds supplies and stable operations.",
          "Volunteering provides direct human care and practical skills."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-22",
    "season": "jan27",
    "category": "event",
    "categoryZh": "事件",
    "title": "Describe a sports match or race you watched in person",
    "topic": "Describe a sports match or race you watched in person",
    "zh": "现场观看过的一场体育比赛或竞赛",
    "cueCard": {
      "prompt": "Describe a sports match or race you watched in person.",
      "bullets": [
        "what sport or race it was",
        "who you watched it with",
        "what happened during the most exciting moment",
        "and explain how you felt being there live"
      ]
    },
    "say": [
      "what sport or race it was",
      "who you watched it with",
      "what happened during the most exciting moment",
      "and explain how you felt being there live"
    ],
    "collocations": [
      {
        "phrase": "on the edge of our seats",
        "type": "prep+n",
        "zh": "紧张得坐立不安/屏息凝神",
        "example": "The final quarter kept every single fan on the edge of their seats."
      },
      {
        "phrase": "neck and neck",
        "type": "n+conj+n",
        "zh": "并驾齐驱、不相上下",
        "example": "Both teams were neck and neck right up until the last two minutes."
      },
      {
        "phrase": "roar of the crowd",
        "type": "n+prep+n",
        "zh": "全场观众的欢呼呐喊",
        "example": "You could practically feel the roar of the crowd shake the bleachers."
      },
      {
        "phrase": "nail-biting finish",
        "type": "adj+n",
        "zh": "扣人心弦的收官",
        "example": "Nobody expected such a nail-biting finish in a local league game."
      },
      {
        "phrase": "pull off a comeback",
        "type": "v+n",
        "zh": "上演逆转翻盘",
        "example": "Somehow the underdogs managed to pull off a comeback in overtime."
      },
      {
        "phrase": "cheer someone on",
        "type": "phrasal-v",
        "zh": "为某人加油助威",
        "example": "Even neutral spectators stood up to cheer the runners on."
      },
      {
        "phrase": "electric energy",
        "type": "adj+n",
        "zh": "热烈的能量与氛围",
        "example": "There is an electric energy inside an arena that TV broadcasts never capture."
      },
      {
        "phrase": "go hoarse from shouting",
        "type": "v+prep",
        "zh": "喊得嗓子哑了",
        "example": "My brother and I practically went hoarse from shouting during the final rally."
      }
    ],
    "sampleAnswer": "A live sports event that gave me goosebumps was a city basketball semi-final I watched with my younger brother last November. Neither of us follows professional leagues obsessively, yet our local university team had made an unexpected run, so we grabbed two cheap upper-tier seats at the indoor arena. From the tip-off, the electric energy inside the gym was contagious—drumbeats echoing off the ceiling, students waving homemade banners, and sneakers squeaking loudly on the polished court. For the first three quarters, our side trailed by ten points, and it looked as though the match was already slipping away. Then, in the final six minutes, the point guard hit two quick three-pointers, and suddenly the teams were neck and neck. That turned the game into a genuinely nail-biting finish. Everyone in our section stood up, completely on the edge of their seats. With eight seconds left on the clock, our forward stole a careless pass near half-court, sprinted down the lane, and laid the ball in just before the buzzer sounded to pull off a comeback by a single point. The roar of the crowd was deafening—people who didn't even know each other were high-fiving across the aisles. My brother and I practically went hoarse from shouting, and walking out into the cool night air afterwards, I realised why live sport hooks so many people: you simply can't script that kind of raw drama or collective joy. I'm not even a die-hard sports fan who memorises player stats, yet I immediately checked the fixture list on the bus home so I could grab tickets for another match next season with the same group of friends.",
    "phrases": [
      {
        "phrase": "raw drama and collective joy",
        "zh": "扣人心弦的悬念与全场共欢",
        "usage": "精准概括现场看球的独特魅力"
      },
      {
        "phrase": "die-hard sports fan",
        "zh": "铁杆体育迷",
        "usage": "地道口语，自然反衬普通观众也会被现场感染"
      },
      {
        "phrase": "on the edge of my seat",
        "zh": "紧张得坐立不安/屏息凝神",
        "usage": "形容比赛胶着精彩的关键时刻"
      },
      {
        "phrase": "roar of the crowd",
        "zh": "全场观众山呼海啸的欢呼声",
        "usage": "画面感极强的听觉描写"
      },
      {
        "phrase": "you simply cannot script that",
        "zh": "那种戏剧性根本演不出来",
        "usage": "高分表达，强调体育竞技的不可预测性"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I saw a football match in the stadium.",
        "right": "I watched a live football match at the stadium.",
        "tip": "“观看比赛”用 watch a match，不用 see；在场馆内常用 at the stadium。"
      },
      {
        "wrong": "Our team beat the other team very easily.",
        "right": "Our team pulled off a thrilling last-minute win.",
        "tip": "在口语叙述中用 pull off a win / edge out the opponent 比平淡的 beat 更生动。"
      },
      {
        "wrong": "All the fans cheered up loudly.",
        "right": "The whole stadium erupted in cheers.",
        "tip": "cheer up 意为“振作起来”，表示“为球队欢呼”直接用 cheer / cheer on / erupt in cheers。"
      },
      {
        "wrong": "The match was very exciting and made me felt nervous.",
        "right": "The match was nail-biting and kept me on edge until the final whistle.",
        "tip": "make sb. 后接动词原形 feel，不能用过去式 felt。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "edge of our seats",
        "focus": "linking",
        "guide": "EDGE_əv_our SEATS",
        "tip": "edge、of、our 连读自然，seats 结尾的 /ts/ 要清晰发出来。"
      },
      {
        "target": "neck and neck",
        "focus": "weak-form",
        "guide": "NECK ən NECK",
        "tip": "and 弱读成 /ən/，前后两个 neck 读得干脆有力。"
      },
      {
        "target": "pull off a comeback",
        "focus": "linking",
        "guide": "pull_OFF_a COME-back",
        "tip": "pull、off、a 连读，comeback 重音在第一音节 COME。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-22-1",
        "stage": "describe",
        "q": "Which sports attract the biggest live audiences in your country?",
        "question": "Which sports attract the biggest live audiences in your country?",
        "answer": "Basketball, table tennis, badminton, and football probably draw the biggest live crowds, alongside major city marathons that turn whole avenues into a festival. Lately, tennis tournaments have also been selling out stadiums much faster than they used to.",
        "frame": "列举传统大众项目(篮/乒/羽/足) + 补充马拉松与网球热潮",
        "samplePoints": [
          "Basketball, football, badminton, and table-tennis tournaments consistently sell out arenas.",
          "City marathons also draw huge crowds lining the streets to cheer runners on."
        ]
      },
      {
        "id": "jan27-p3-22-2",
        "stage": "reason",
        "q": "Why do so many fans prefer watching a match at the stadium despite expensive tickets and crowds?",
        "question": "Why do so many fans prefer watching a match at the stadium despite expensive tickets and crowds?",
        "answer": "Television shows you clean angles, yet it cuts out the roar of the stands, the tension before a penalty, and the fun of high-fiving strangers when a goal goes in. Being physically present turns a two-hour game into a shared memory you talk about for years.",
        "frame": "对比电视转播的单一视角 vs 现场声浪、悬念与全场陌生人击掌的集体回忆",
        "samplePoints": [
          "Being surrounded by thousands of passionate fans creates an emotional buzz you cannot replicate on a sofa.",
          "You also see the whole pitch or court at once instead of following only one camera angle."
        ]
      },
      {
        "id": "jan27-p3-22-3",
        "stage": "compare",
        "q": "What are the advantages of watching sports at home compared with attending in person?",
        "question": "What are the advantages of watching sports at home compared with attending in person?",
        "answer": "Watching at home is obviously far cheaper and more comfortable—you get instant slow-motion replays, sharp commentary, zero queues for the restroom, and snacks right in your kitchen. It also makes sense on weeknights when travelling across town to a stadium is exhausting.",
        "frame": "省钱舒适+慢动作回放+免排队 -> 特别适合工作日夜间观赛",
        "samplePoints": [
          "At home, you get slow-motion replays, expert commentary, cheap snacks, and zero commute.",
          "In person, you trade that comfort for pure atmosphere and the thrill of witnessing history live."
        ]
      },
      {
        "id": "jan27-p3-22-4",
        "stage": "reason",
        "q": "How can major sporting events benefit the host city?",
        "question": "How can major sporting events benefit the host city?",
        "answer": "A well-run tournament boosts hotels, restaurants, and local transport while putting the city on international screens for weeks. In the long run, the real payoff comes when new metro links and sports venues are kept open for everyday residents rather than sitting empty afterwards.",
        "frame": "短期文旅消费与城市曝光 + 长期交通与场馆惠民遗产",
        "samplePoints": [
          "Visitors boost local hotels, restaurants, and public transport during the tournament.",
          "Big events can also inspire children to take up sports and leave behind upgraded public facilities."
        ]
      },
      {
        "id": "jan27-p3-22-5",
        "stage": "speculate",
        "q": "Do you think e-sports arenas will rival traditional sports stadiums in the future?",
        "question": "Do you think e-sports arenas will rival traditional sports stadiums in the future?",
        "answer": "In terms of ticket demand and production value among under-thirties, e-sports arenas are already getting remarkably close. Traditional sports still hold a wider multi-generational appeal, though both will probably thrive side by side rather than one replacing the other.",
        "frame": "肯定电竞在年轻群体中的商业与上座力 -> 指出传统体育跨代优势，预测共存",
        "samplePoints": [
          "Among younger generations, e-sports tournaments already fill arenas with huge energy and sponsorship.",
          "Still, physical sports carry deep local roots and cross-generational appeal, so both will likely thrive side by side."
        ]
      },
      {
        "id": "jan27-p3-22-6",
        "stage": "describe",
        "q": "How can sports clubs make live matches more welcoming for families and casual viewers?",
        "question": "How can sports clubs make live matches more welcoming for families and casual viewers?",
        "answer": "Affordable family ticket bundles, clear signs to seats, reasonably priced snacks, and fun half-time activities for kids go a long way. Keeping stadium transport well organised after the final whistle also makes parents far more willing to come back.",
        "frame": "家庭套票+亲民餐饮+中场亲子互动 -> 补充散场交通疏导细节",
        "samplePoints": [
          "Family ticket bundles and fair food prices.",
          "Smooth public transit and safe, lively half-time zones."
        ]
      },
      {
        "id": "jan27-p3-22-7",
        "stage": "reason",
        "q": "Why do people often feel such strong loyalty to a local sports team?",
        "question": "Why do people often feel such strong loyalty to a local sports team?",
        "answer": "A local team acts as a badge of civic pride and gives neighbours who might otherwise have nothing in common an instant bond. Supporting the same side through both tough seasons and surprise victories builds a shared story over decades.",
        "frame": "城市认同标签 + 跨越阶层的共同话题 + 陪球队起伏的情感投入",
        "samplePoints": [
          "Represents local identity and neighbourhood pride.",
          "Shared highs and lows forge lasting emotional loyalty."
        ]
      },
      {
        "id": "jan27-p3-22-8",
        "stage": "compare",
        "q": "Do you think watching live sports encourages people to play more sport themselves?",
        "question": "Do you think watching live sports encourages people to play more sport themselves?",
        "answer": "Quite often, yes—especially among kids and teenagers. Seeing athletes sprint, dive, and compete right in front of you makes the sport feel tangible and exciting, and many local clubs notice a spike in beginner sign-ups right after a major tournament.",
        "frame": "正面肯定(尤其对青少年) -> 现场观赛激发报名热潮的现实案例",
        "samplePoints": [
          "Inspires children and beginners by making skill feel real.",
          "Major tournaments often trigger surges in local club sign-ups."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-23",
    "season": "jan27",
    "category": "event",
    "categoryZh": "事件",
    "title": "Describe a workshop, talk, or exhibition that gave you fresh ideas",
    "topic": "Describe a workshop, talk, or exhibition that gave you fresh ideas",
    "zh": "带给你新灵感的工作坊、讲座或展览",
    "cueCard": {
      "prompt": "Describe a workshop, talk, or exhibition that gave you fresh ideas.",
      "bullets": [
        "what it was about",
        "when and where you attended it",
        "what part stood out the most",
        "and explain how it inspired new ideas for you"
      ]
    },
    "say": [
      "what it was about",
      "when and where you attended it",
      "what part stood out the most",
      "and explain how it inspired new ideas for you"
    ],
    "collocations": [
      {
        "phrase": "spark fresh ideas",
        "type": "v+n",
        "zh": "激发新灵感",
        "example": "Spending two hours at that design show sparked fresh ideas for my flat."
      },
      {
        "phrase": "hands-on approach",
        "type": "adj+n",
        "zh": "亲手实操的方式",
        "example": "What made the workshop great was its hands-on approach rather than endless slides."
      },
      {
        "phrase": "food for thought",
        "type": "n+prep+n",
        "zh": "值得深思的启发",
        "example": "Her closing Q&A left everyone with plenty of food for thought."
      },
      {
        "phrase": "look at things from a new angle",
        "type": "v+prep",
        "zh": "换个角度看问题",
        "example": "The exhibition made me look at small living spaces from a new angle."
      },
      {
        "phrase": "thought-provoking display",
        "type": "adj+n",
        "zh": "发人深省的展品",
        "example": "One thought-provoking display showed how everyday waste could become building tiles."
      },
      {
        "phrase": "put theory into practice",
        "type": "v+n",
        "zh": "把理论付诸实践",
        "example": "I went home eager to put theory into practice right away."
      },
      {
        "phrase": "broaden my horizons",
        "type": "v+n",
        "zh": "开阔眼界",
        "example": "Attending talks outside my own field always broadens my horizons."
      },
      {
        "phrase": "walk away with",
        "type": "phrasal-v",
        "zh": "带着……收获离开",
        "example": "I walked away with three pages of sketches and practical notes."
      }
    ],
    "sampleAnswer": "Earlier this year, I went to a compact design exhibition called Living Small at a converted warehouse gallery downtown, and it genuinely sparked fresh ideas for me. I'd only gone along on a Saturday afternoon with a colleague's spare pass, so I wasn't expecting much. The whole show focused on clever, low-cost ways architects and everyday renters make tiny city apartments feel calm and functional. Rather than showing glossy luxury interiors nobody can afford, the curators built three life-sized rooms using ordinary materials like plywood, folding screens, and vertical shelving. One thought-provoking display paired a cluttered desk with a redesigned version of the exact same footprint, proving how lighting and hidden storage change the entire mood of a room. There was even a twenty-minute mini talk by a local carpenter who took a very hands-on approach, passing around modular joints so visitors could snap them together themselves. Honestly, it gave me loads of food for thought and made me look at my own cramped studio from a completely new angle. I walked away with a phone full of notes and immediately put theory into practice the next weekend—moving my desk closer to the window, swapping a bulky floor lamp for a clip-on light, and clearing off half my shelves. It's amazing how one well-curated afternoon can broaden your horizons, change how you enjoy your own home, and make everyday routines feel much calmer. I still keep the little printed handout from that afternoon tucked inside my notebook, and whenever I feel stuck on a design or home project, flipping through those simple sketches nudges me to look at everyday spaces with fresher eyes.",
    "phrases": [
      {
        "phrase": "broaden your horizons",
        "zh": "拓宽眼界/打开思路",
        "usage": "总结讲座或展览带来的视角拓展"
      },
      {
        "phrase": "well-curated afternoon",
        "zh": "策展精良的午后体验",
        "usage": "精准夸赞展览或工作坊的编排水准"
      },
      {
        "phrase": "spark fresh ideas",
        "zh": "激发全新灵感",
        "usage": "紧扣题干 gave you fresh ideas"
      },
      {
        "phrase": "look at it with fresher eyes",
        "zh": "用更敏锐崭新的眼光看待",
        "usage": "收尾佳句，体现思维方式的改变"
      },
      {
        "phrase": "hands-on takeaway",
        "zh": "拿回去就能上手用的干货",
        "usage": "形容工作坊实用性强而非空谈理论"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I joined an interesting exhibition last month.",
        "right": "I went to a thought-provoking exhibition last month.",
        "tip": "“参观展览”用 visit / go to / attend an exhibition，不要用 join。"
      },
      {
        "wrong": "It gave me many inspirations.",
        "right": "It gave me plenty of fresh inspiration.",
        "tip": "inspiration 表“灵感”时通常作不可数名词，不加 s。"
      },
      {
        "wrong": "The speaker explained very clear and easy to understand.",
        "right": "The speaker explained complex concepts clearly and accessibly.",
        "tip": "修饰动词 explained 用副词 clearly，不要用形容词 clear。"
      },
      {
        "wrong": "opened my eyes to see a new world",
        "right": "broadened my perspective on everyday design",
        "tip": "open my eyes to a new world 偏中式模板，改用 broaden my perspective 更自然。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "food for thought",
        "focus": "weak-form",
        "guide": "FOOD fə THOUGHT",
        "tip": "for 弱读成 /fə/，thought 开头 /θ/ 舌尖轻触齿间，不要读成 /s/。"
      },
      {
        "target": "thought-provoking display",
        "focus": "stress",
        "guide": "THOUGHT-pro-VO-king dis-PLAY",
        "tip": "provoking 重音在第二音节 VO，display 重音在第二音节 PLAY。"
      },
      {
        "target": "walk away with",
        "focus": "linking",
        "guide": "walk_a-WAY with",
        "tip": "walk 与 away 连读，away 重音在第二音节 WAY。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-23-1",
        "stage": "describe",
        "q": "What kinds of exhibitions or workshops are most popular with young adults today?",
        "question": "What kinds of exhibitions or workshops are most popular with young adults today?",
        "answer": "Interactive design shows, photography exhibitions, and short hands-on workshops like pottery, coffee brewing, or printmaking are hugely popular. Young adults love weekends where they can learn something tactile, chat with other curious people, and bring home a small piece they made themselves.",
        "frame": "列举热门品类(设计/摄影展+手作工坊) -> 点出体验感与社交成就感",
        "samplePoints": [
          "Interactive design shows, photography exhibitions, and weekend craft workshops are hugely popular.",
          "Short practical talks on personal finance, career pivots, or AI tools also fill up quickly."
        ]
      },
      {
        "id": "jan27-p3-23-2",
        "stage": "reason",
        "q": "Why can attending an in-person workshop be more inspiring than watching a tutorial online?",
        "question": "Why can attending an in-person workshop be more inspiring than watching a tutorial online?",
        "answer": "Online tutorials are brilliant for quick reference, yet it is easy to pause them and get distracted by messages. In a real room, you can ask spontaneous questions, get immediate gentle corrections from the instructor, and pick up unexpected ideas just by seeing how the person next to you solves the same step.",
        "frame": "线上易分心 vs 线下即时纠错、提问互动与同伴启发",
        "samplePoints": [
          "Being in the room lets you touch materials, ask follow-up questions, and get instant feedback.",
          "Chatting with curious strangers during breaks often sparks ideas you would never have alone."
        ]
      },
      {
        "id": "jan27-p3-23-3",
        "stage": "compare",
        "q": "Should museums and galleries focus more on entertainment or education?",
        "question": "Should museums and galleries focus more on entertainment or education?",
        "answer": "The best museums blend both seamlessly. If an exhibition feels like a dry textbook, visitors glaze over within ten minutes; on the other hand, pure visual gimmicks with zero depth leave nothing memorable behind. Engaging storytelling is what makes real learning stick.",
        "frame": "拒绝二元对立 -> 纯枯燥难留客、纯炫技无深度 -> 好故事串联知识",
        "samplePoints": [
          "The best exhibitions blend both—engaging visuals pull visitors in, while clear storytelling teaches something lasting.",
          "If a show becomes purely a photo backdrop, people leave without remembering any real ideas."
        ]
      },
      {
        "id": "jan27-p3-23-4",
        "stage": "reason",
        "q": "Why is it helpful for adults to keep learning about subjects outside their main job?",
        "question": "Why is it helpful for adults to keep learning about subjects outside their main job?",
        "answer": "Stepping outside your main profession prevents mental tunnel vision and keeps curiosity alive. Often a principle you pick up in a cooking class, an architecture talk, or a history book sparks a surprisingly clever solution back at your day job.",
        "frame": "打破专业思维定式 -> 跨界知识反哺本职工作与生活热情",
        "samplePoints": [
          "Exploring an unrelated field refreshes your creativity and prevents career burnout.",
          "Cross-disciplinary ideas often help you solve problems at work in smarter ways."
        ]
      },
      {
        "id": "jan27-p3-23-5",
        "stage": "speculate",
        "q": "How might public talks and exhibitions change over the next ten years?",
        "question": "How might public talks and exhibitions change over the next ten years?",
        "answer": "Exhibitions will likely become much more participatory—combining physical objects with short audio stories, tactile models, and evening social sessions after work hours. Public talks may also run in hybrid formats so local attendees mingle in person while remote viewers still tune in.",
        "frame": "趋势预测：强互动多感官+夜场开放+线上线下混合讲座",
        "samplePoints": [
          "We will probably see more hands-on, participatory spaces where visitors co-create rather than just observe.",
          "Hybrid formats could let local galleries host intimate workshops while streaming Q&As globally."
        ]
      },
      {
        "id": "jan27-p3-23-6",
        "stage": "describe",
        "q": "What makes a public speaker engaging to listen to during a talk?",
        "question": "What makes a public speaker engaging to listen to during a talk?",
        "answer": "Using real stories instead of reading dense slides word for word, varying their pace, and showing genuine enthusiasm for the topic. When a speaker translates jargon into everyday comparisons, even a technical subject flies by effortlessly.",
        "frame": "用真实案例替代念PPT + 语速起伏 + 把术语翻译成生活比喻",
        "samplePoints": [
          "Vivid real-world stories instead of reading slides aloud.",
          "Clear plain language, lively pacing, and honest enthusiasm."
        ]
      },
      {
        "id": "jan27-p3-23-7",
        "stage": "reason",
        "q": "Why are more working adults willing to pay for weekend hobby workshops nowadays?",
        "question": "Why are more working adults willing to pay for weekend hobby workshops nowadays?",
        "answer": "Because a two-hour session gives you a structured break from screens without needing to buy expensive tools or commit to a six-month course. It is an easy, low-pressure way to unwind and discover whether a new hobby actually clicks for you.",
        "frame": "低试错成本(免买器材/短时体验) + 远离屏幕的高质量减压",
        "samplePoints": [
          "Low commitment without buying pricey home equipment.",
          "Healthy offline break from work screens and daily stress."
        ]
      },
      {
        "id": "jan27-p3-23-8",
        "stage": "compare",
        "q": "Is it better to visit an exhibition alone or with a friend?",
        "question": "Is it better to visit an exhibition alone or with a friend?",
        "answer": "Going alone lets you linger for twenty minutes in front of one painting and skip rooms that bore you without checking on anyone's pace. Going with a thoughtful friend, though, adds the joy of swapping reactions over coffee afterwards—so it really depends on your mood.",
        "frame": "独自看展(节奏完全自由) vs 结伴看展(展后交流观点碰撞)",
        "samplePoints": [
          "Solo visits allow complete freedom over pacing.",
          "Friends enrich the experience through discussion afterwards."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-24",
    "season": "jan27",
    "category": "event",
    "categoryZh": "事件",
    "title": "Describe a surprise celebration you helped plan for someone",
    "topic": "Describe a surprise celebration you helped plan for someone",
    "zh": "你帮忙策划的一次惊喜庆祝活动",
    "cueCard": {
      "prompt": "Describe a surprise celebration you helped plan for someone.",
      "bullets": [
        "who the celebration was for",
        "how you and others prepared for it",
        "how you kept it a secret",
        "and explain how the person reacted"
      ]
    },
    "say": [
      "who the celebration was for",
      "how you and others prepared for it",
      "how you kept it a secret",
      "and explain how the person reacted"
    ],
    "collocations": [
      {
        "phrase": "keep it under wraps",
        "type": "v+prep",
        "zh": "严守秘密、保密",
        "example": "It was surprisingly hard to keep it under wraps for three whole weeks."
      },
      {
        "phrase": "pull it off",
        "type": "phrasal-v",
        "zh": "成功办成",
        "example": "Everyone breathed a huge sigh of relief once we actually pulled it off."
      },
      {
        "phrase": "divide up the tasks",
        "type": "v+n",
        "zh": "分工合作",
        "example": "Six of us met in a secret group chat to divide up the tasks."
      },
      {
        "phrase": "nearly give the game away",
        "type": "v+n",
        "zh": "差点露馅",
        "example": "My cousin almost gave the game away when he mentioned the bakery order."
      },
      {
        "phrase": "go off without a hitch",
        "type": "v+prep",
        "zh": "顺利进行、毫无差错",
        "example": "Aside from a delayed balloon delivery, the whole evening went off without a hitch."
      },
      {
        "phrase": "caught completely off guard",
        "type": "v+prep",
        "zh": "完全出乎意料",
        "example": "When the lights flicked on, she was caught completely off guard."
      },
      {
        "phrase": "light up with joy",
        "type": "v+prep",
        "zh": "喜形于色、眼前一亮",
        "example": "Her face lit up with joy as soon as she spotted her old classmates."
      },
      {
        "phrase": "worth every ounce of effort",
        "type": "adj+n",
        "zh": "每一分心血都值得",
        "example": "Seeing her hug everyone made it worth every ounce of effort."
      }
    ],
    "sampleAnswer": "Last summer, I helped plan a surprise farewell dinner for my close friend Daniel, who was moving abroad for a two-year master's degree. He's the kind of guy who hates making a fuss about himself, so he kept saying he just wanted a quiet bowl of noodles with me before his flight. Secretly, though, seven of his closest friends opened a separate group chat three weeks ahead to divide up the tasks. One friend booked a private room at Daniel's favourite Sichuan restaurant, two others put together a Polaroid memory book with handwritten notes, and I was in charge of getting him there on time without raising suspicion. Honestly, keeping it under wraps was the trickiest part. Twice someone nearly gave the game away by almost messaging the main chat instead of our secret one! On the night itself, I told Daniel we were just grabbing a quick bite together, and I had to stall for ten minutes outside the restaurant pretending I'd left my wallet in my bag so the last guest could slip inside. When we pushed open the private-room door and everyone yelled surprise, he was caught completely off guard—he froze in the doorway for a full three seconds before his face lit up with joy. The whole evening went off without a hitch, full of toasts, terrible jokes, and a few happy tears. Pulling it off took sneaky coordination, yet seeing how deeply touched he was made it worth every ounce of effort, and he still talks about that night whenever he calls home. Honestly, watching his jaw drop the second the lights flicked on is still one of my favourite memories from that whole year.",
    "phrases": [
      {
        "phrase": "pull it off",
        "zh": "成功办成/顺利搞定",
        "usage": "口语中形容把难办的惊喜派对圆满落成"
      },
      {
        "phrase": "worth every ounce of effort",
        "zh": "每一分付出都值了",
        "usage": "收尾升华，表达筹备虽累但无比值得"
      },
      {
        "phrase": "watch his jaw drop",
        "zh": "看他惊得合不拢嘴",
        "usage": "极其生动的惊喜瞬间描写"
      },
      {
        "phrase": "keep it under wraps",
        "zh": "严守秘密/瞒得死死的",
        "usage": "形容筹备惊喜派对时的保密过程"
      },
      {
        "phrase": "sneaky coordination",
        "zh": "暗中默契配合",
        "usage": "轻松幽默地描述大家私下串通安排"
      }
    ],
    "pitfalls": [
      {
        "wrong": "We held a surprise party to celebrate his leaving.",
        "right": "We threw a surprise farewell party to send him off.",
        "tip": "口语“办派对”常用 throw a party；“告别派对”说 farewell party 比 celebrate his leaving 更地道。"
      },
      {
        "wrong": "keep the secret not to tell him",
        "right": "keep the whole plan under wraps without giving anything away",
        "tip": "不要直译 keep secret not to tell，用 keep it under wraps / not give it away 更自然。"
      },
      {
        "wrong": "He was very moved and cried out.",
        "right": "He was genuinely touched and nearly teared up.",
        "tip": "cry out 意为“大声呼喊”，表“感动落泪”用 tear up / choke up。"
      },
      {
        "wrong": "Everything went on very smoothly.",
        "right": "Everything went off without a hitch.",
        "tip": "表示活动顺利进行用 go smoothly 或 go off without a hitch，不加 on。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "keep it under wraps",
        "focus": "linking",
        "guide": "keep_it_UN-der WRAPS",
        "tip": "keep、it、under 连读顺滑，wraps 开头 w 不发音，读 /ræps/。"
      },
      {
        "target": "without a hitch",
        "focus": "linking",
        "guide": "with-OUT_a HITCH",
        "tip": "without 与 a 连读，hitch 结尾 /tʃ/ 发音清脆。"
      },
      {
        "target": "worth every ounce of effort",
        "focus": "weak-form",
        "guide": "WORTH EV-ry OUNCE əv EF-fort",
        "tip": "every 口语常读两音节 /ˈevri/，of 弱读成 /əv/。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-24-1",
        "stage": "describe",
        "q": "On what occasions do people usually throw surprise parties?",
        "question": "On what occasions do people usually throw surprise parties?",
        "answer": "Milestone birthdays like turning thirty or fifty, farewell parties before a friend moves abroad, and retirement send-offs are the most common occasions. People also love springing a small surprise when a close friend passes a tough exam or lands a dream job.",
        "frame": "人生重要节点(整岁生日/远行告别/退休) + 喜讯庆祝(上岸/升职)",
        "samplePoints": [
          "Milestone birthdays, farewells before someone moves away, and work retirements are the classics.",
          "Friends also organise small surprises to celebrate exam results or a new flat."
        ]
      },
      {
        "id": "jan27-p3-24-2",
        "stage": "reason",
        "q": "Why do some people dislike being surprised, even when the gesture is kind?",
        "question": "Why do some people dislike being surprised, even when the gesture is kind?",
        "answer": "Some people genuinely hate being put on the spot with twenty pairs of eyes staring at them before they have had a chance to prepare. If someone is exhausted after a long shift—or prefers quiet one-on-one dinners—a loud surprise crowd can feel overwhelming rather than relaxing.",
        "frame": "不喜欢突然成为焦点 + 下班疲惫或偏好安静小聚的性格差异",
        "samplePoints": [
          "Introverts can feel overwhelmed when suddenly put in the spotlight in front of a crowd.",
          "Some people also like knowing what to expect so they can dress properly or prepare mentally."
        ]
      },
      {
        "id": "jan27-p3-24-3",
        "stage": "compare",
        "q": "How do celebrations among friends differ from formal family celebrations?",
        "question": "How do celebrations among friends differ from formal family celebrations?",
        "answer": "Celebrations with friends tend to be looser, noisier, and full of inside jokes, often built around casual snacks, music, or games. Formal family celebrations usually follow more traditional etiquette, with multi-course meals, respectful toasts, and careful attention to older relatives' comfort.",
        "frame": "对比朋友局(随性热闹/内部梗) vs 正式家宴(传统礼数/照顾长辈)",
        "samplePoints": [
          "Friend gatherings tend to be spontaneous, lighthearted, and tailored to shared inside jokes.",
          "Family celebrations usually follow traditions, involve multiple generations, and centre on a sit-down meal."
        ]
      },
      {
        "id": "jan27-p3-24-4",
        "stage": "reason",
        "q": "What makes a group celebration feel meaningful rather than stressful to organise?",
        "question": "What makes a group celebration feel meaningful rather than stressful to organise?",
        "answer": "Splitting tasks cleanly among a small group and focusing on one or two personal touches—like a handwritten card or the guest's favourite playlist—keeps stress low. Trouble usually starts when organisers obsess over flashy decorations and forget the whole point is enjoying each other's company.",
        "frame": "明确分工+1-2个走心细节 -> 警惕过度追求排场本末倒置",
        "samplePoints": [
          "Splitting small tasks clearly so one person is not stuck doing all the logistics.",
          "Focusing on thoughtful personal touches—like a memory book—rather than overspending on decorations."
        ]
      },
      {
        "id": "jan27-p3-24-5",
        "stage": "speculate",
        "q": "Do you think people will spend more or less money on personal celebrations in the future?",
        "question": "Do you think people will spend more or less money on personal celebrations in the future?",
        "answer": "People may actually spend more thoughtfully rather than simply more. Instead of giant, pricey banquets full of distant acquaintances, younger generations increasingly prefer smaller, well-chosen gatherings with close friends—putting the budget into great food or a memorable weekend trip.",
        "frame": "从大排场转向小而精的理性消费 -> 预算投向好食物或深度体验",
        "samplePoints": [
          "Social media can tempt people to spend big on photogenic venues and custom cakes.",
          "At the same time, economic caution is pushing many young people toward smaller, more intimate gatherings."
        ]
      },
      {
        "id": "jan27-p3-24-6",
        "stage": "describe",
        "q": "What small details make a personal celebration feel thoughtful without costing a fortune?",
        "question": "What small details make a personal celebration feel thoughtful without costing a fortune?",
        "answer": "A short video message stitched together from friends in other cities, a playlist of songs from the person's university years, or cooking their favourite hometown dish. Those touches cost almost nothing yet show real care.",
        "frame": "异地亲友祝福视频+回忆歌单+家乡菜 -> 低成本高心意",
        "samplePoints": [
          "Video greetings from distant friends or a nostalgic playlist.",
          "Cooking a favourite dish or writing a group memory book."
        ]
      },
      {
        "id": "jan27-p3-24-7",
        "stage": "reason",
        "q": "Why do people feel it is important to mark milestones like graduations, new jobs, or retirements?",
        "question": "Why do people feel it is important to mark milestones like graduations, new jobs, or retirements?",
        "answer": "Daily life blurs together very quickly if you never pause to acknowledge major chapters. Celebrating a milestone gives people emotional closure on hard work, lets friends express appreciation out loud, and builds confidence before stepping into the next stage.",
        "frame": "打破日常麻木感 -> 仪式感带来阶段收束、情感肯定与前行动力",
        "samplePoints": [
          "Creates clear emotional closure between life chapters.",
          "Gives friends and family a warm moment to recognise effort."
        ]
      },
      {
        "id": "jan27-p3-24-8",
        "stage": "compare",
        "q": "Do you think social media has changed the way people plan birthdays and celebrations?",
        "question": "Do you think social media has changed the way people plan birthdays and celebrations?",
        "answer": "Quite a bit, both positively and negatively. On the bright side, people pick up creative baking and decor ideas in seconds; on the downside, there is sometimes pressure to make every party look picture-perfect for photos instead of just relaxing and having fun.",
        "frame": "积极面(获取创意灵感) vs 消极面(陷入出片焦虑影响真实尽兴)",
        "samplePoints": [
          "Easy inspiration for creative themes and cakes.",
          "Risk of prioritising photogenic setups over genuine relaxation."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-25",
    "season": "jan27",
    "category": "experience",
    "categoryZh": "经历",
    "title": "Describe a time when a trip did not go according to plan",
    "topic": "Describe a time when a trip did not go according to plan",
    "zh": "一次计划被打乱的出行经历",
    "cueCard": {
      "prompt": "Describe a time when a trip did not go according to plan.",
      "bullets": [
        "where you were planning to go",
        "what went wrong",
        "how you dealt with the situation",
        "and explain how you felt about the trip in the end"
      ]
    },
    "say": [
      "where you were planning to go",
      "what went wrong",
      "how you dealt with the situation",
      "and explain how you felt about the trip in the end"
    ],
    "collocations": [
      {
        "phrase": "go according to plan",
        "type": "v+prep",
        "zh": "按计划进行",
        "example": "We had a neat itinerary, yet nothing went according to plan that morning."
      },
      {
        "phrase": "throw a spanner in the works",
        "type": "v+n",
        "zh": "打乱计划/节外生枝",
        "example": "A sudden coastal storm threw a spanner in the works right before departure."
      },
      {
        "phrase": "make the best of a bad situation",
        "type": "v+n",
        "zh": "既来之则安之、在逆境中找乐子",
        "example": "Instead of sulking, we decided to make the best of a bad situation."
      },
      {
        "phrase": "change of plans",
        "type": "n+prep+n",
        "zh": "临时改变计划",
        "example": "That sudden change of plans actually led us to our favourite café of the trip."
      },
      {
        "phrase": "blessings in disguise",
        "type": "n+prep+n",
        "zh": "因祸得福",
        "example": "Looking back, missing that ferry turned out to be a blessing in disguise."
      },
      {
        "phrase": "go with the flow",
        "type": "v+prep",
        "zh": "顺其自然、随遇而安",
        "example": "Travel is much less stressful once you learn to go with the flow."
      },
      {
        "phrase": "last-minute detour",
        "type": "adj+n",
        "zh": "临时绕道",
        "example": "Our last-minute detour took us through a quiet tea-growing valley."
      },
      {
        "phrase": "silver lining",
        "type": "adj+n",
        "zh": "一线希望/意想不到的好处",
        "example": "Even a delayed train can have a silver lining if you stay open-minded."
      }
    ],
    "sampleAnswer": "Last April, a weekend hiking trip I planned with my friend Maya went completely off script, yet it ended up being one of our funniest memories. We'd booked high-speed train tickets to a mountain national park, packed waterproof boots, and mapped out a twelve-kilometre ridge trail. Unfortunately, a fierce spring storm threw a spanner in the works the night before. By the time we stepped off the train, heavy rain had triggered minor landslides, and park rangers had shut every single mountain trail for safety. For the first ten minutes, we just stood under the station awning staring at the downpour, feeling pretty gutted. Then Maya laughed and said we might as well make the best of a bad situation. We asked a local taxi driver where residents hang out when it pours, and he suggested a tiny hot-spring village twenty minutes down the valley. That last-minute detour completely rescued our weekend. Instead of trudging up a muddy peak, we spent the afternoon soaking in steaming outdoor pools while rain pattered onto the bamboo leaves around us, then ate bowls of spicy hand-pulled noodles in a family kitchen that wasn't even listed on any travel app. Looking back, that change of plans was a genuine blessing in disguise. Normally I'm a strict planner who likes every hour scheduled, yet that weekend taught me to go with the flow—sometimes the best silver lining of travel is what happens when the itinerary completely falls apart. Even now, whenever my friends bring up that rainy detour, we laugh far harder about the tiny village noodle shop we stumbled into than about any polished museum we originally booked.",
    "phrases": [
      {
        "phrase": "go with the flow",
        "zh": "顺其自然/随机应变",
        "usage": "总结旅行受挫后的豁达心态"
      },
      {
        "phrase": "silver lining",
        "zh": "因祸得福/黑暗中的一线亮光",
        "usage": "高分习语，引出意外插曲带来的惊喜"
      },
      {
        "phrase": "the itinerary fell apart",
        "zh": "原定行程彻底泡汤",
        "usage": "生动描述计划被打乱的瞬间"
      },
      {
        "phrase": "stumbled into",
        "zh": "误打误撞走进",
        "usage": "形容意外发现宝藏小店的惊喜"
      },
      {
        "phrase": "make the best of a messy situation",
        "zh": "在糟糕状况下尽量玩得尽兴",
        "usage": "自然总结应对突发状况的态度"
      }
    ],
    "pitfalls": [
      {
        "wrong": "Our train was delayed because the heavy rain.",
        "right": "Our train was delayed because of the heavy downpour.",
        "tip": "because 后接完整句子，接名词短语必须用 because of / due to。"
      },
      {
        "wrong": "The hotel was full, so we had to find another places.",
        "right": "The hotel was fully booked, so we had to scramble for another place.",
        "tip": "another 后接单数可数名词 place，不能加 s。"
      },
      {
        "wrong": "We felt very disappointed at first time.",
        "right": "We felt pretty deflated at first.",
        "tip": "表示“起初”说 at first，不加 time。"
      },
      {
        "wrong": "Unexpectedly, it became a very good memory.",
        "right": "As it turned out, that detour became the highlight of the trip.",
        "tip": "用 As it turned out / the highlight of the trip 替代平淡的 Unexpectedly / good memory。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "go according to plan",
        "focus": "weak-form",
        "guide": "go_a-COR-ding tə PLAN",
        "tip": "according 重音在 COR，to 弱读成 /tə/，plan 重读收尾。"
      },
      {
        "target": "blessing in disguise",
        "focus": "linking",
        "guide": "BLES-sing_in dis-GUISE",
        "tip": "blessing 与 in 轻连，disguise 重音在第二音节 GUISE，读 /dɪsˈɡaɪz/。"
      },
      {
        "target": "go with the flow",
        "focus": "stress",
        "guide": "GO with the FLOW",
        "tip": "with 和 the 轻快带过，重音落在 GO 和 FLOW 上。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-25-1",
        "stage": "describe",
        "q": "What kinds of unexpected problems do travellers run into most often?",
        "question": "What kinds of unexpected problems do travellers run into most often?",
        "answer": "Flight or train delays caused by bad weather, overbooked hotels, and misjudging local transit connections are easily the most common snags. Travellers abroad also run into card payment glitches or sudden attraction closures if they forget to check local public holidays.",
        "frame": "列举交通延误/酒店超售/换乘失误 + 补充跨境支付与节假日闭馆",
        "samplePoints": [
          "Flight delays, bad weather, and lost luggage are the classic headaches.",
          "Booking mix-ups or arriving at an attraction on its weekly closing day also happen a lot."
        ]
      },
      {
        "id": "jan27-p3-25-2",
        "stage": "reason",
        "q": "Why do some people get deeply frustrated when a holiday itinerary changes?",
        "question": "Why do some people get deeply frustrated when a holiday itinerary changes?",
        "answer": "Most working adults only get a handful of paid holiday days each year, so they pour huge expectations—and savings—into getting every hour right. When a storm or cancellation ruins a tightly packed schedule, it feels like precious time and money are slipping away.",
        "frame": "假期稀缺+高成本投入 -> 完美主义期待落空引发挫败感",
        "samplePoints": [
          "Annual leave is precious, so people feel pressure to squeeze maximum value out of every hour.",
          "Strict planners also dislike losing control when they have already researched and paid for every step."
        ]
      },
      {
        "id": "jan27-p3-25-3",
        "stage": "compare",
        "q": "Is it better to plan every detail of a trip in advance or leave plenty of free time?",
        "question": "Is it better to plan every detail of a trip in advance or leave plenty of free time?",
        "answer": "A loose skeleton works best: book transport, accommodation, and one or two must-see tickets ahead, then leave whole afternoons completely open. Over-scheduling turns a holiday into a stressful checklist, while zero planning can waste hours standing in sold-out queues.",
        "frame": "提出“大框架提前定+下午留白”折中方案 -> 避开两头极端痛点",
        "samplePoints": [
          "Booking transport and key hotels early avoids stress and high last-minute prices.",
          "Leaving half-days unscheduled, though, leaves room for local tips and relaxed wandering."
        ]
      },
      {
        "id": "jan27-p3-25-4",
        "stage": "reason",
        "q": "What can people learn from travel mishaps?",
        "question": "What can people learn from travel mishaps?",
        "answer": "Mostly calm problem-solving and perspective. Once you have talked your way onto an alternate bus in the rain or laughed through a lost bag, minor hiccups back in daily work life suddenly feel far less catastrophic.",
        "frame": "培养临场应变与抗压心态 -> 迁移到日常工作更从容",
        "samplePoints": [
          "Dealing with delays or detours builds patience and practical problem-solving skills.",
          "It also reminds you that good company matters far more than ticking off famous sights."
        ]
      },
      {
        "id": "jan27-p3-25-5",
        "stage": "speculate",
        "q": "How might smarter travel apps help handle disruptions in the future?",
        "question": "How might smarter travel apps help handle disruptions in the future?",
        "answer": "Apps will probably get much better at rebooking proactively—notifying you before a delay cascades and offering one-tap alternate routes, nearby hotels, and instant meal vouchers without forcing you to wait on hold for an hour.",
        "frame": "预测主动预警+一键改签联动住宿赔付 -> 省去漫长客服排队",
        "samplePoints": [
          "Real-time alerts could automatically suggest alternative trains or indoor backup plans during storms.",
          "Instant rebooking tools will save travellers from standing in long airport queues."
        ]
      },
      {
        "id": "jan27-p3-25-6",
        "stage": "describe",
        "q": "What simple habits help travellers stay prepared for unexpected delays or changes?",
        "question": "What simple habits help travellers stay prepared for unexpected delays or changes?",
        "answer": "Saving offline maps and booking confirmations on your phone, packing one spare change of clothes in your carry-on, and leaving a comfortable buffer between connecting trains save a huge amount of panic when plans wobble.",
        "frame": "离线备份+随身换洗衣物+预留中转缓冲时间",
        "samplePoints": [
          "Offline maps, screenshots of bookings, and carry-on essentials.",
          "Building sensible buffer time between connections."
        ]
      },
      {
        "id": "jan27-p3-25-7",
        "stage": "reason",
        "q": "Why can travelling together test a friendship or relationship?",
        "question": "Why can travelling together test a friendship or relationship?",
        "answer": "Spending twenty-four hours a day together exposes every hidden difference in pace, budget, and morning energy—especially when everyone is hungry or lost. If two people communicate openly and compromise on daily plans, though, it usually brings them closer.",
        "frame": "全天候相处放大节奏/预算差异 -> 补充坦诚妥协反而增进默契",
        "samplePoints": [
          "Reveals different preferences on budget, pace, and rest.",
          "Handling fatigue and stress tests patience and communication."
        ]
      },
      {
        "id": "jan27-p3-25-8",
        "stage": "compare",
        "q": "Do you think young travellers or older travellers handle unexpected travel disruptions more calmly?",
        "question": "Do you think young travellers or older travellers handle unexpected travel disruptions more calmly?",
        "answer": "Younger travellers often pivot faster on apps to find backup trains or hostels, though they can sometimes get impatient when tight weekend plans slip. Older travellers may move slower with digital rebooking, yet their life experience often keeps them steadier and less flustered.",
        "frame": "对比年轻人(手机改签快但易急躁) vs 长辈(数字操作慢但心态稳)",
        "samplePoints": [
          "Young travellers adapt quickly using mobile booking apps.",
          "Older travellers often stay calmer thanks to broader life experience."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-26",
    "season": "jan27",
    "category": "experience",
    "categoryZh": "经历",
    "title": "Describe a time when you had to explain something complicated to someone",
    "topic": "Describe a time when you had to explain something complicated to someone",
    "zh": "一次向别人解释复杂事情的经历",
    "cueCard": {
      "prompt": "Describe a time when you had to explain something complicated to someone.",
      "bullets": [
        "who you were explaining it to",
        "what the topic or process was",
        "how you made it easier to understand",
        "and explain how you felt once they understood it"
      ]
    },
    "say": [
      "who you were explaining it to",
      "what the topic or process was",
      "how you made it easier to understand",
      "and explain how you felt once they understood it"
    ],
    "collocations": [
      {
        "phrase": "break it down step by step",
        "type": "v+adv",
        "zh": "一步步拆解讲清楚",
        "example": "Once I broke it down step by step, she followed right along."
      },
      {
        "phrase": "plain English",
        "type": "adj+n",
        "zh": "通俗易懂的大白话",
        "example": "I tried to explain the privacy settings in plain English without jargon."
      },
      {
        "phrase": "use an everyday analogy",
        "type": "v+n",
        "zh": "用日常类比来解释",
        "example": "Using an everyday analogy made the technical idea click immediately."
      },
      {
        "phrase": "avoid technical jargon",
        "type": "v+n",
        "zh": "避开专业术语",
        "example": "The trick is to avoid technical jargon when teaching a complete beginner."
      },
      {
        "phrase": "watch the lightbulb go on",
        "type": "v+n",
        "zh": "看到对方恍然大悟",
        "example": "It felt so rewarding to watch the lightbulb go on in his eyes."
      },
      {
        "phrase": "walk someone through",
        "type": "phrasal-v",
        "zh": "手把手带某人过一遍",
        "example": "I sat beside him and walked him through the whole booking screen."
      },
      {
        "phrase": "take it at their own pace",
        "type": "v+prep",
        "zh": "按对方的节奏来",
        "example": "Letting him take it at his own pace stopped him from feeling overwhelmed."
      },
      {
        "phrase": "boost someone's confidence",
        "type": "v+n",
        "zh": "增强某人的信心",
        "example": "Completing the booking on his own really boosted his confidence."
      }
    ],
    "sampleAnswer": "A few months ago, I had to explain how cloud photo backups and two-step verification work to my grandfather, who had just upgraded to his first modern smartphone. At first, he was terrified of tapping the wrong button and accidentally deleting all his family pictures, or worse, getting locked out of his account. My initial mistake was throwing words like server, sync, and authentication at him—I could see his eyes glazing over within thirty seconds. So I paused, put my own phone down, and decided to avoid technical jargon completely. Instead, I used an everyday analogy. I told him to picture his phone as a small leather photo album he carries in his pocket, while cloud storage is like a fireproof safe at home that automatically keeps a spare copy of every snapshot. For two-step verification, I compared it to needing both a front-door key and a secret knock before letting anyone inside. After that, I broke it down step by step and walked him through checking his backup settings while he tapped the screen himself, taking it at his own pace. I even wrote four short reminders on an index card he could keep in his wallet. Honestly, watching the lightbulb go on was such a rewarding feeling. By the end of the afternoon, he was proudly showing my grandmother how his garden photos appeared safely on his tablet too. It boosted his confidence massively, and it taught me that if you can't explain something clearly, you probably haven't simplified it enough. Even now, he jokingly calls me his personal tech hotline, and I always remember to ditch the jargon before I open my mouth.",
    "phrases": [
      {
        "phrase": "boosted his confidence massively",
        "zh": "大大增强了他的自信心",
        "usage": "表达耐心讲解带来的积极结果"
      },
      {
        "phrase": "ditch the jargon",
        "zh": "抛掉专业术语/说人话",
        "usage": "高分口语表达，点明清晰沟通的核心"
      },
      {
        "phrase": "break it down step by step",
        "zh": "一步步拆解讲清楚",
        "usage": "描述化繁为简的讲解方式"
      },
      {
        "phrase": "click into place",
        "zh": "豁然开朗/一下子想通了",
        "usage": "形象描写听者突然听懂的瞬间"
      },
      {
        "phrase": "personal tech hotline",
        "zh": "专属技术咨询热线",
        "usage": "轻松幽默的生活化收尾"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I explained him how to use cloud backup.",
        "right": "I explained to him how cloud backup works.",
        "tip": "explain 不能直接接双宾语 explain sb. sth.，必须说 explain sth. to sb. 或 explain to sb. how...。"
      },
      {
        "wrong": "Use simple words to make him easy to understand.",
        "right": "Use everyday comparisons so he could follow easily.",
        "tip": "英语不说 make sb. easy to understand，应说 make it easy for sb. to understand 或 help sb. follow easily。"
      },
      {
        "wrong": "He finally understood the whole knowledges.",
        "right": "He finally got the hang of the whole process.",
        "tip": "knowledge 是不可数名词，绝不能加 s；口语用 get the hang of 更地道。"
      },
      {
        "wrong": "avoid using too many professional words",
        "right": "steer clear of technical jargon",
        "tip": "“专业术语”地道词是 technical jargon，而非中式直译 professional words。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "break it down step by step",
        "focus": "linking",
        "guide": "break_it DOWN step by STEP",
        "tip": "break 与 it 连读，step by step 节奏对称，重音落在两个 step 上。"
      },
      {
        "target": "everyday analogy",
        "focus": "stress",
        "guide": "EV-ery-day a-NAL-o-gy",
        "tip": "analogy 重音在第二音节 NAL，读 /əˈnælədʒi/。"
      },
      {
        "target": "walk him through",
        "focus": "linking",
        "guide": "walk_(h)im THROUGH",
        "tip": "口语里 him 轻化与 walk 连读，through 开头 /θ/ 清晰送气。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-26-1",
        "stage": "describe",
        "q": "In what professions is the ability to explain complex ideas simply most valuable?",
        "question": "In what professions is the ability to explain complex ideas simply most valuable?",
        "answer": "Doctors, teachers, financial advisers, and software engineers probably need it most. A doctor who translates a scary medical report into plain everyday language—or an adviser who explains contract risks clearly—helps people make calm, informed decisions instead of panicking.",
        "frame": "列举医生/教师/理财顾问/工程师 -> 用医疗与合同风险举例说明社会价值",
        "samplePoints": [
          "Doctors, teachers, and financial advisers constantly translate specialist knowledge for everyday people.",
          "Software engineers and product designers also need clear explanations when talking to non-technical clients."
        ]
      },
      {
        "id": "jan27-p3-26-2",
        "stage": "reason",
        "q": "Why do experts sometimes struggle to explain their own subject to beginners?",
        "question": "Why do experts sometimes struggle to explain their own subject to beginners?",
        "answer": "It is a classic blind spot: once you have worked in a field for ten years, you forget what it felt like not to know the basics. Experts skip foundational steps automatically and rely on shorthand acronyms that leave complete beginners lost within thirty seconds.",
        "frame": "点明“知识的诅咒”(习以为常跳过基础+满口缩写术语) -> 解释新手掉队原因",
        "samplePoints": [
          "They forget what it felt like not to know the basics and skip crucial steps without realising.",
          "Using insider jargon becomes so automatic that it takes conscious effort to switch back to plain language."
        ]
      },
      {
        "id": "jan27-p3-26-3",
        "stage": "compare",
        "q": "Are visual aids or spoken examples more effective when explaining a difficult concept?",
        "question": "Are visual aids or spoken examples more effective when explaining a difficult concept?",
        "answer": "Pairing both is far stronger than using either alone. A clean diagram or quick sketch shows the big picture at a glance, while a relatable spoken analogy—like comparing cloud storage to a shared filing cabinet—helps the logic stick in someone's memory.",
        "frame": "图文结合最佳：图表给全局结构 + 生活类比让逻辑扎根",
        "samplePoints": [
          "Diagrams and quick sketches work wonders for processes or spatial relationships.",
          "Spoken stories and analogies are often better for abstract ideas because they connect to lived experience."
        ]
      },
      {
        "id": "jan27-p3-26-4",
        "stage": "reason",
        "q": "Why is patience just as important as knowledge when teaching someone something new?",
        "question": "Why is patience just as important as knowledge when teaching someone something new?",
        "answer": "Because learners shut down the moment they sense impatience or a sigh. Even the smartest explanation fails if the listener feels embarrassed to ask a follow-up question; staying warm and unhurried gives people the safety they need to actually absorb new ideas.",
        "frame": "不耐烦会触发防御羞耻心理 -> 温和节奏才能让学习者敢于发问与吸收",
        "samplePoints": [
          "If a learner feels rushed or judged, anxiety shuts down their ability to absorb information.",
          "A patient tone makes people comfortable enough to ask honest questions when they get stuck."
        ]
      },
      {
        "id": "jan27-p3-26-5",
        "stage": "speculate",
        "q": "How might interactive visual tools change the way complex subjects are taught in the future?",
        "question": "How might interactive visual tools change the way complex subjects are taught in the future?",
        "answer": "Interactive simulations will let learners tweak variables themselves—say, adjusting interest rates on a loan or rotating a 3D human heart—and watch the effect instantly. Turning passive listening into hands-on exploration makes tough concepts click much faster.",
        "frame": "预测交互式模拟(动态调参/3D模型) -> 从被动听讲转向动手探索",
        "samplePoints": [
          "Students will be able to manipulate 3D models or live simulations instead of staring at static charts.",
          "Personalised AI tutors could adapt analogies instantly to match each learner's own hobbies and level."
        ]
      },
      {
        "id": "jan27-p3-26-6",
        "stage": "describe",
        "q": "What everyday topics do people often find surprisingly hard to explain clearly?",
        "question": "What everyday topics do people often find surprisingly hard to explain clearly?",
        "answer": "Insurance policies, tax deductions, and the rules of a complicated board game always trip people up. Even giving walking directions in a familiar neighbourhood can get tangled if you forget the other person does not know your local landmarks.",
        "frame": "保险/税务/桌游规则 + 举“给陌生人指路”的生活共鸣例子",
        "samplePoints": [
          "Insurance terms, taxes, and complex game rules.",
          "Directions or software workflows full of hidden assumptions."
        ]
      },
      {
        "id": "jan27-p3-26-7",
        "stage": "reason",
        "q": "Why does teaching a concept to someone else often deepen your own understanding?",
        "question": "Why does teaching a concept to someone else often deepen your own understanding?",
        "answer": "When you explain an idea out loud, any fuzzy gap in your own logic shows up immediately. Having to answer a beginner's simple 'why' forces you to organise the steps cleanly instead of hiding behind vague buzzwords.",
        "frame": "输出倒逼梳理 -> 新手的追问暴露自身理解盲区",
        "samplePoints": [
          "Exposes fuzzy gaps in your own reasoning.",
          "Forces clear structure rather than relying on vague buzzwords."
        ]
      },
      {
        "id": "jan27-p3-26-8",
        "stage": "compare",
        "q": "Is it easier to explain a complicated process face to face or through written messages?",
        "question": "Is it easier to explain a complicated process face to face or through written messages?",
        "answer": "Face to face is much faster for the first pass because you can read the other person's expression and adjust the instant they look puzzled. A short written checklist afterwards, though, is invaluable so they can review the exact steps later without relying on memory.",
        "frame": "当面讲解(读表情即时调整) + 事后简短文字清单(便于复查)，二者配合最佳",
        "samplePoints": [
          "In-person chat lets you spot confusion immediately.",
          "Written notes provide a reliable reference to revisit later."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-27",
    "season": "jan27",
    "category": "experience",
    "categoryZh": "经历",
    "title": "Describe an occasion when you tried a new sport or outdoor activity",
    "topic": "Describe an occasion when you tried a new sport or outdoor activity",
    "zh": "一次尝试新运动或户外活动的经历",
    "cueCard": {
      "prompt": "Describe an occasion when you tried a new sport or outdoor activity.",
      "bullets": [
        "what the activity was",
        "where and when you tried it",
        "how well it went at first",
        "and explain whether you would like to do it again"
      ]
    },
    "say": [
      "what the activity was",
      "where and when you tried it",
      "how well it went at first",
      "and explain whether you would like to do it again"
    ],
    "collocations": [
      {
        "phrase": "step outside my comfort zone",
        "type": "v+prep",
        "zh": "走出舒适区",
        "example": "Signing up for bouldering really pushed me to step outside my comfort zone."
      },
      {
        "phrase": "get the hang of it",
        "type": "v+prep",
        "zh": "掌握窍门、上手",
        "example": "After twenty clumsy minutes, I finally started to get the hang of it."
      },
      {
        "phrase": "keep my balance",
        "type": "v+n",
        "zh": "保持平衡",
        "example": "Standing up on the paddleboard required my whole core to keep my balance."
      },
      {
        "phrase": "take a tumble",
        "type": "v+n",
        "zh": "摔了一跤/落水",
        "example": "I took a tumble into the lake twice before making it across the bay."
      },
      {
        "phrase": "surprisingly good workout",
        "type": "adj+n",
        "zh": "出乎意料的好锻炼",
        "example": "Even at a gentle pace, paddling turned out to be a surprisingly good workout."
      },
      {
        "phrase": "pick up the basics",
        "type": "v+n",
        "zh": "学会基本要领",
        "example": "A friendly instructor helped us pick up the basics in fifteen minutes."
      },
      {
        "phrase": "rush of adrenaline",
        "type": "n+prep+n",
        "zh": "肾上腺素飙升的畅快感",
        "example": "Reaching the top of my first wall gave me a real rush of adrenaline."
      },
      {
        "phrase": "hooked on it",
        "type": "adj+prep",
        "zh": "迷上它了",
        "example": "By the end of the afternoon, I was completely hooked on it."
      }
    ],
    "sampleAnswer": "Last August, I tried stand-up paddleboarding for the very first time on a calm reservoir outside the city, and it turned out to be way more fun than I'd imagined. My friend Chris had been nagging me to join his weekend club for months, yet I'd always hesitated because my sense of balance isn't exactly legendary. Eventually, I decided to step outside my comfort zone and book a beginner's taster session. The coach started us on the grass so we could pick up the basics—how to hold the paddle properly and where to place our feet—before we pushed off from the wooden dock. Honestly, the first ten minutes were comedy gold. The moment I tried to rise from my knees to a standing position, the board wobbled like jelly and I took a tumble straight into the cool water. Fortunately, we were wearing life vests and everyone else was splashing around too, so nobody felt embarrassed. Once I stopped staring down at my toes and fixed my eyes on the far tree line, I suddenly started to get the hang of it and keep my balance. Gliding quietly across the glassy water surrounded by green hills felt peaceful and gave me a surprisingly good workout—my shoulders definitely knew about it the next morning! By the time we paddled back in, I was hooked on it, and I'm already planning to go back this summer when the weather warms up so I can explore the far cove. Trying something completely outside my comfort zone reminded me how refreshing it feels to be a clumsy beginner again—and laughing at my wobbly first ten minutes was half the fun.",
    "phrases": [
      {
        "phrase": "be hooked on it",
        "zh": "彻底迷上/上了瘾",
        "usage": "口语表达尝试新运动后意犹未尽"
      },
      {
        "phrase": "outside my comfort zone",
        "zh": "走出舒适区",
        "usage": "自然引出挑战陌生户外项目的收获"
      },
      {
        "phrase": "a clumsy beginner",
        "zh": "笨手笨脚的新手",
        "usage": "轻松自嘲，拉近考官距离"
      },
      {
        "phrase": "half the fun",
        "zh": "一大半的乐趣所在",
        "usage": "表达享受过程本身而非只在乎结果"
      },
      {
        "phrase": "feel sore the next morning",
        "zh": "第二天早上浑身酸痛",
        "usage": "真实接地气的运动后体感细节"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I tried to play kayaking with my friends.",
        "right": "I tried kayaking for the first time with a couple of friends.",
        "tip": "play 多用于球类或竞技对抗项目，划船/徒步/滑雪等户外活动用 go kayaking / try kayaking。"
      },
      {
        "wrong": "At first I was very afraid to fall into the water.",
        "right": "At first I was worried about tipping over into the water.",
        "tip": "表“担心发生意外”用 be worried about doing / afraid of doing，afraid to do 偏“不敢做某事”。"
      },
      {
        "wrong": "The outdoor air made me feel very fresh.",
        "right": "Being out in the open air left me feeling completely refreshed.",
        "tip": "形容人“神清气爽”用 refreshed，fresh 多形容空气或食材新鲜。"
      },
      {
        "wrong": "This sport is very good for keeping fit and health.",
        "right": "It is a brilliant full-body workout that clears your head.",
        "tip": "keep fit and health 词性不平行（fit 是形容词，health 是名词），改用 full-body workout 更地道。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "get the hang of it",
        "focus": "linking",
        "guide": "get the HANG_əv_it",
        "tip": "hang、of、it 连读顺滑，of 弱读为 /əv/，重音落在 HANG。"
      },
      {
        "target": "rush of adrenaline",
        "focus": "stress",
        "guide": "RUSH əv a-DRE-na-line",
        "tip": "adrenaline 重音在第二音节 DRE，读 /əˈdrenəlɪn/。"
      },
      {
        "target": "step outside my comfort zone",
        "focus": "stress",
        "guide": "step out-SIDE my COM-fort ZONE",
        "tip": "comfort 重音在首音节 COM，读 /ˈkʌmfət/，不要把 or 读成重音。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-27-1",
        "stage": "describe",
        "q": "What outdoor activities have become especially trendy among young adults recently?",
        "question": "What outdoor activities have become especially trendy among young adults recently?",
        "answer": "Trail hiking, paddleboarding, city cycling, and bouldering have all exploded in popularity over the past few years. They feel far more social and scenic than running alone on a treadmill, and beginners can rent gear easily for a weekend before committing.",
        "frame": "列举热门户外新潮项目(徒步/桨板/骑行/抱石) + 社交与租装备低门槛优势",
        "samplePoints": [
          "Frisbee, trail running, indoor climbing, and paddleboarding have exploded in popularity.",
          "Weekend cycling clubs and casual glamping trips are also huge on social media."
        ]
      },
      {
        "id": "jan27-p3-27-2",
        "stage": "reason",
        "q": "Why do many adults feel reluctant to try a brand-new sport?",
        "question": "Why do many adults feel reluctant to try a brand-new sport?",
        "answer": "Fear of looking awkward in front of others holds a lot of adults back, alongside tight schedules and the worry of picking up a knee or shoulder injury. Buying specialised gear can also feel daunting if you are not sure you will even enjoy the sport.",
        "frame": "怕出丑+怕受伤+时间紧与装备投入顾虑",
        "samplePoints": [
          "Unlike children, adults hate looking clumsy or awkward in front of strangers.",
          "Upfront gear costs and fear of injury also make people stick to familiar gym routines."
        ]
      },
      {
        "id": "jan27-p3-27-3",
        "stage": "compare",
        "q": "What are the benefits of outdoor exercise compared with working out in a gym?",
        "question": "What are the benefits of outdoor exercise compared with working out in a gym?",
        "answer": "Gyms offer predictable air-conditioning and targeted strength machines, which is handy on freezing winter nights. Exercising outdoors, though, gives you sunlight, changing scenery, and fresh air—so an hour of hiking or kayaking feels like a mental holiday rather than a grim workout.",
        "frame": "对比健身房(恒温可控/精准器械) vs 户外(阳光风景/心理减压像度假)",
        "samplePoints": [
          "Exercising outdoors brings fresh air, sunlight, and changing scenery that keep boredom away.",
          "Gyms offer climate control, safe equipment, and structured strength training regardless of the weather."
        ]
      },
      {
        "id": "jan27-p3-27-4",
        "stage": "reason",
        "q": "How does joining a beginner group help people stick with a new sport?",
        "question": "How does joining a beginner group help people stick with a new sport?",
        "answer": "When everyone in the group is wobbling or missing shots together, all the embarrassment disappears straight away. A friendly beginner club also puts a fixed time on your calendar every weekend, making it far less tempting to stay in bed.",
        "frame": "大家一起出糗消除尴尬 + 周末固定约伴增强坚持动力",
        "samplePoints": [
          "Learning alongside other beginners removes self-consciousness and turns mistakes into laughs.",
          "A fixed weekly meetup also gives you social motivation to show up."
        ]
      },
      {
        "id": "jan27-p3-27-5",
        "stage": "speculate",
        "q": "Do you think cities will invest more in outdoor sports facilities over the next decade?",
        "question": "Do you think cities will invest more in outdoor sports facilities over the next decade?",
        "answer": "Yes, I think public investment will keep rising. Expanding riverside cycling greenways, free outdoor basketball courts, and safe walking trails costs far less than treating lifestyle illnesses later, and residents immediately see and appreciate those upgrades.",
        "frame": "预测持续投入(绿道/免费球场) -> 算公共健康预防账与民生可见度",
        "samplePoints": [
          "Yes, promoting active lifestyles helps cut long-term healthcare costs and makes cities more liveable.",
          "We will probably see more riverside cycling lanes, public climbing walls, and free community courts."
        ]
      },
      {
        "id": "jan27-p3-27-6",
        "stage": "describe",
        "q": "What basic safety steps should beginners take before trying an unfamiliar outdoor activity?",
        "question": "What basic safety steps should beginners take before trying an unfamiliar outdoor activity?",
        "answer": "Checking the local weather forecast, wearing proper shoes or a life vest, going with an experienced instructor the first time, and telling someone your route. Most beginner accidents happen when people underestimate sunburn, sudden rain, or their own fatigue.",
        "frame": "查天气+穿戴护具+跟专业教练首试+告知行程 -> 点出常见低估风险",
        "samplePoints": [
          "Check weather, wear proper safety gear, and start with a guide.",
          "Pace yourself and avoid underestimating fatigue or sudden weather shifts."
        ]
      },
      {
        "id": "jan27-p3-27-7",
        "stage": "reason",
        "q": "Why do many people enjoy sharing photos of their outdoor adventures on social media?",
        "question": "Why do many people enjoy sharing photos of their outdoor adventures on social media?",
        "answer": "Partly to mark a genuine personal achievement—like reaching a mountain ridge after a steep climb—and partly to inspire friends to join the next trip. Nature photos also look bright and uplifting compared with everyday office updates.",
        "frame": "记录个人突破成就感 + 招呼朋友同行 + 自然风景的积极情绪分享",
        "samplePoints": [
          "Celebrates personal milestones and physical effort.",
          "Encourages friends to join future outings and shares uplifting scenery."
        ]
      },
      {
        "id": "jan27-p3-27-8",
        "stage": "compare",
        "q": "Do you think team sports or individual outdoor activities are better for relieving work stress?",
        "question": "Do you think team sports or individual outdoor activities are better for relieving work stress?",
        "answer": "It really depends on your personality and workday. If you spend all week in back-to-back meetings, a quiet solo hike or swim can feel deeply restorative; if you work alone behind a screen, a lively game of badminton or football with friends gives you the social buzz you are missing.",
        "frame": "按职场社交消耗分类：开会多适合独处户外 vs 独处办公适合球类社交",
        "samplePoints": [
          "Solo activities restore energy for people drained by constant meetings.",
          "Team sports bring welcome social laughter for solitary workers."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-28",
    "season": "jan27",
    "category": "experience",
    "categoryZh": "经历",
    "title": "Describe a time when you saved money for something meaningful",
    "topic": "Describe a time when you saved money for something meaningful",
    "zh": "一次为有意义的事攒钱的经历",
    "cueCard": {
      "prompt": "Describe a time when you saved money for something meaningful.",
      "bullets": [
        "what you were saving up for",
        "how long it took you to save the money",
        "what changes you made to your spending",
        "and explain how you felt when you finally reached your goal"
      ]
    },
    "say": [
      "what you were saving up for",
      "how long it took you to save the money",
      "what changes you made to your spending",
      "and explain how you felt when you finally reached your goal"
    ],
    "collocations": [
      {
        "phrase": "set aside a fixed amount",
        "type": "v+n",
        "zh": "固定存下一笔钱",
        "example": "On payday, I immediately set aside a fixed amount into a separate account."
      },
      {
        "phrase": "cut back on impulse buys",
        "type": "v+prep",
        "zh": "减少冲动消费",
        "example": "Deleting shopping apps helped me cut back on impulse buys right away."
      },
      {
        "phrase": "stick to a tight budget",
        "type": "v+prep",
        "zh": "严格遵守紧张的预算",
        "example": "Sticking to a tight budget for six months took real self-control."
      },
      {
        "phrase": "pay off in the end",
        "type": "v+prep",
        "zh": "最终得到回报",
        "example": "Skipping a few dinners out definitely paid off in the end."
      },
      {
        "phrase": "sense of accomplishment",
        "type": "n+prep+n",
        "zh": "满满的成就感",
        "example": "Buying the tickets with my own savings gave me a huge sense of accomplishment."
      },
      {
        "phrase": "tempted to splurge",
        "type": "adj+v",
        "zh": "忍不住想大手大脚花钱",
        "example": "During big online sales, I was definitely tempted to splurge."
      },
      {
        "phrase": "track every penny",
        "type": "v+n",
        "zh": "记录每一分开销",
        "example": "I did not track every penny, yet checking my weekly total kept me honest."
      },
      {
        "phrase": "worth the wait",
        "type": "adj+n",
        "zh": "值得等待",
        "example": "Seeing my parents smile on the train made every sacrifice worth the wait."
      }
    ],
    "sampleAnswer": "About two years ago, I set money aside for eight months to treat my parents to a proper five-day rail trip to Guilin for their thirtieth wedding anniversary. They've always been super frugal and rarely spend money on holidays for themselves, so I really wanted to cover the train tickets, the riverside hotel, and all the meals out of my own pocket. At the time, I was still early in my career, which meant I couldn't just dip into my checking account without planning ahead. On payday every month, I automatically set aside a fixed amount into a separate savings pot so I wouldn't accidentally spend it. To stick to a tight budget, I made a few simple swaps: I started packing lunches four days a week, brewed coffee at home instead of buying daily lattes, and deleted two shopping apps so I'd cut back on impulse buys. Honestly, there were moments during seasonal sales when I was tempted to splurge on new sneakers or headphones, yet picturing the look on my parents' faces kept me disciplined. When the final transfer hit my target a month before their anniversary, I felt an enormous sense of accomplishment. Handing them the printed itinerary—and watching them enjoy boat rides and morning walks without once worrying about the bill—made every single quiet month worth the wait. Looking back, it didn't just pay off in the end; it permanently changed how thoughtfully I handle my money whenever a meaningful goal comes along. I still move a fixed slice of my pay into a separate pot on payday before I spend a single yuan, because seeing steady progress beats impulse shopping every time.",
    "phrases": [
      {
        "phrase": "pay off in the end",
        "zh": "最终得到了回报",
        "usage": "总结长期攒钱终于圆梦的成就感"
      },
      {
        "phrase": "worth the wait",
        "zh": "值得这份等待",
        "usage": "表达延迟满足带来的加倍喜悦"
      },
      {
        "phrase": "set aside a fixed slice",
        "zh": "固定留出一部分钱",
        "usage": "地道表达发薪日先存后花的习惯"
      },
      {
        "phrase": "impulse shopping",
        "zh": "冲动消费",
        "usage": "精准对比理性储蓄与盲目买买买"
      },
      {
        "phrase": "a separate pot",
        "zh": "单独的储蓄账户/专款专用",
        "usage": "生动口语，形容设立专项储蓄目标"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I saved a lot of moneys for six months.",
        "right": "I set aside a steady amount of money for six months.",
        "tip": "money 为不可数名词，绝不能加 s。"
      },
      {
        "wrong": "cut down my daily costings",
        "right": "cut back on everyday impulse spending",
        "tip": "表示日常消费开销用 spending / expenses，不要用生造或财务术语 costings。"
      },
      {
        "wrong": "I finally had enough money to afford for it.",
        "right": "I could finally afford it comfortably without borrowing.",
        "tip": "afford 是及物动词，直接接宾语 afford it，不加介词 for。"
      },
      {
        "wrong": "spend money reasonably",
        "right": "be far more mindful about how I spend my money",
        "tip": "spend money reasonably 偏中式翻译腔，用 be mindful about spending 更自然。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "set aside a fixed amount",
        "focus": "linking",
        "guide": "set_a-SIDE_a FIXED_a-mount",
        "tip": "多处辅音+元音顺滑连读，aside 重音在 SIDE，amount 重音在 MOUNT。"
      },
      {
        "target": "sense of accomplishment",
        "focus": "stress",
        "guide": "SENSE əv a-COM-plish-ment",
        "tip": "of 弱读为 /əv/，accomplishment 重音在第二音节 COM。"
      },
      {
        "target": "pay off in the end",
        "focus": "linking",
        "guide": "pay_OFF_in ði_END",
        "tip": "pay、off、in 轻连，the 在元音 end 前读 /ðiː/。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-28-1",
        "stage": "describe",
        "q": "What big goals do young adults typically save money for today?",
        "question": "What big goals do young adults typically save money for today?",
        "answer": "An emergency buffer, a deposit on an apartment, further study abroad, or a meaningful big trip top most lists. Plenty of young workers also set money aside for career transitions so they have the breathing room to switch jobs without panicking.",
        "frame": "列举应急备用金/买房首付/深造旅行 + 补充职业转型缓冲金",
        "samplePoints": [
          "An emergency fund, further education, and memorable travel experiences are very common.",
          "Others save steadily toward a deposit on a flat, a car, or starting a small side business."
        ]
      },
      {
        "id": "jan27-p3-28-2",
        "stage": "reason",
        "q": "Why is it harder for people to save money in a cashless society?",
        "question": "Why is it harder for people to save money in a cashless society?",
        "answer": "Handing over physical cash creates a tiny moment of friction—you literally watch your wallet empty out. Tapping a phone or scanning a QR code takes half a second and feels abstract, so small drinks, rides, and online deals pile up invisibly before month's end.",
        "frame": "对比现金支付的真实痛感 vs 扫码无痛感导致小额支出累积",
        "samplePoints": [
          "Tapping a phone or scanning a QR code feels painless, so you barely notice small purchases adding up.",
          "One-click checkout and buy-now-pay-later offers also remove the pause that used to stop impulse buys."
        ]
      },
      {
        "id": "jan27-p3-28-3",
        "stage": "compare",
        "q": "How do attitudes toward saving differ between older and younger generations?",
        "question": "How do attitudes toward saving differ between older and younger generations?",
        "answer": "Older generations often lived through leaner times, so they treat saving as an essential safety net and avoid debt whenever possible. Younger people still value security, yet many try to balance steady saving with spending on experiences, health, and personal growth while they are young.",
        "frame": "对比长辈(绝对安全感/厌恶负债) vs 年轻人(储蓄与当下体验平衡)",
        "samplePoints": [
          "Older generations often treat saving as a strict safety net against uncertainty.",
          "Younger people still value security, yet many also budget deliberately for experiences and quality of life."
        ]
      },
      {
        "id": "jan27-p3-28-4",
        "stage": "reason",
        "q": "How can parents teach children sensible money habits from an early age?",
        "question": "How can parents teach children sensible money habits from an early age?",
        "answer": "Giving children a small weekly allowance and letting them save up for a toy they truly want works far better than long lectures. When a child chooses between buying candy today or waiting three weeks for a Lego set, they grasp trade-offs immediately.",
        "frame": "用零花钱实践替代空洞说教 -> 举糖果与乐高二选一的延迟满足例子",
        "samplePoints": [
          "Giving a small weekly allowance and letting kids save up for a toy teaches delayed gratification.",
          "Talking openly about comparing prices at the supermarket makes budgeting feel normal rather than mysterious."
        ]
      },
      {
        "id": "jan27-p3-28-5",
        "stage": "speculate",
        "q": "Will automated budgeting tools make people better savers in the future?",
        "question": "Will automated budgeting tools make people better savers in the future?",
        "answer": "Automated transfers on payday definitely help because they remove willpower from the equation—you never miss money that moves into savings before you see it. That said, apps can only organise your habits; real progress still requires living within your means.",
        "frame": "肯定自动转账克服意志力短板 -> 回归量入为出的消费底线",
        "samplePoints": [
          "Auto-transferring savings on payday and rounding up spare change already help people save effortlessly.",
          "Still, tools only work if wages leave enough breathing room after rent and essentials."
        ]
      },
      {
        "id": "jan27-p3-28-6",
        "stage": "describe",
        "q": "What everyday spending habits quietly drain people’s monthly budgets the fastest?",
        "question": "What everyday spending habits quietly drain people’s monthly budgets the fastest?",
        "answer": "Daily takeaway delivery fees, forgotten app subscriptions renewing every month, and impulse late-night online shopping add up shockingly fast. None of them looks huge on its own, yet together they can easily eat up a quarter of a paycheque.",
        "frame": "外卖配送费+遗忘的自动续费+深夜冲动下单 -> 点出积少成多效应",
        "samplePoints": [
          "Frequent food delivery fees and impulse late-night orders.",
          "Forgotten recurring subscriptions that auto-renew unnoticed."
        ]
      },
      {
        "id": "jan27-p3-28-7",
        "stage": "reason",
        "q": "Why does saving up for something often make the final purchase feel more satisfying?",
        "question": "Why does saving up for something often make the final purchase feel more satisfying?",
        "answer": "Because the waiting period tests whether you genuinely want the item and builds real anticipation. When you finally buy it with money you earned and protected over months, there is zero buyer's guilt—just quiet pride.",
        "frame": "等待期过滤伪需求+积累期待感 -> 购买时零愧疚且充满成就感",
        "samplePoints": [
          "Filters out short-lived impulses and builds anticipation.",
          "Removes buyer guilt and adds a sense of personal achievement."
        ]
      },
      {
        "id": "jan27-p3-28-8",
        "stage": "compare",
        "q": "Is it better to keep savings strictly in a bank account or learn to invest early?",
        "question": "Is it better to keep savings strictly in a bank account or learn to invest early?",
        "answer": "A safe bank account should always come first until you have three to six months of emergency cash you can touch immediately. Once that cushion is solid, learning conservative, long-term investing early helps protect your savings from losing value to inflation.",
        "frame": "分阶段策略：先存够3-6个月银行应急金 -> 再学稳健长期投资抗通胀",
        "samplePoints": [
          "Keep an accessible cash emergency fund in a bank first.",
          "Gradual, sensible investing helps long-term savings outpace inflation."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-29",
    "season": "jan27",
    "category": "experience",
    "categoryZh": "经历",
    "title": "Describe a day when you unplugged from your phone and felt refreshed",
    "topic": "Describe a day when you unplugged from your phone and felt refreshed",
    "zh": "远离手机、倍感放松的一天",
    "cueCard": {
      "prompt": "Describe a day when you unplugged from your phone and felt refreshed.",
      "bullets": [
        "when this day happened",
        "why you decided to stay off your phone",
        "what you did instead",
        "and explain how you felt by the end of the day"
      ]
    },
    "say": [
      "when this day happened",
      "why you decided to stay off your phone",
      "what you did instead",
      "and explain how you felt by the end of the day"
    ],
    "collocations": [
      {
        "phrase": "take a digital detox",
        "type": "v+n",
        "zh": "进行一次数字排毒",
        "example": "After a draining week of notifications, I decided to take a digital detox."
      },
      {
        "phrase": "constantly glued to a screen",
        "type": "adj+prep",
        "zh": "时刻盯着屏幕",
        "example": "I realised I had been constantly glued to a screen from breakfast until midnight."
      },
      {
        "phrase": "switch it to aeroplane mode",
        "type": "v+prep",
        "zh": "切到飞行模式",
        "example": "I texted my mum first and then switched it to aeroplane mode for the whole Sunday."
      },
      {
        "phrase": "slow down the pace",
        "type": "v+n",
        "zh": "放慢生活节奏",
        "example": "Putting the phone in a drawer immediately slowed down the pace of the day."
      },
      {
        "phrase": "phantom buzz",
        "type": "adj+n",
        "zh": "手机震动的错觉",
        "example": "For the first hour, I kept reaching for my pocket thinking I felt a phantom buzz."
      },
      {
        "phrase": "be fully present",
        "type": "v+adj",
        "zh": "全身心投入当下",
        "example": "Without alerts popping up, it was much easier to be fully present."
      },
      {
        "phrase": "clear-headed and rested",
        "type": "adj+conj+adj",
        "zh": "头脑清醒且精力充沛",
        "example": "I woke up on Monday feeling genuinely clear-headed and rested."
      },
      {
        "phrase": "break the habit of",
        "type": "v+n",
        "zh": "改掉……的习惯",
        "example": "That single Sunday helped me break the habit of checking messages in bed."
      }
    ],
    "sampleAnswer": "A couple of months ago, I had a completely screen-free Sunday that left me feeling far more rested than I'd expected. The week before had been brutal—endless work chats, news alerts, and late-night scrolling—and I noticed my attention span felt shredded. I was constantly glued to a screen, even while brushing my teeth or standing in the kitchen while the kettle boiled. So on Saturday night, I texted my family to say I was taking a digital detox the next day, switched my phone to aeroplane mode, and tucked it inside a bedroom drawer. Honestly, the first two hours felt weirdly itchy. I kept looking over at my empty desk and reaching into my pocket for a phantom buzz. Once that urge faded, though, the whole day seemed to stretch out in the best possible way. I brewed a slow pot of tea, walked to the neighbourhood bakery without headphones, and actually noticed the autumn leaves crunching underfoot. In the afternoon, I sat by the window and read eighty pages of a novel I'd been putting off for months, then cooked a proper pot of tomato-and-beef stew from scratch while listening to the radio. Without constant pings pulling at my brain, I felt completely calm and fully present. By bedtime, I wasn't exhausted from staring at blue light, and I slept straight through until morning. I woke up clear-headed and rested, and it genuinely helped me slow down the pace and break the habit of reaching for my phone first thing every morning. Now I try to carve out at least one screen-free Sunday afternoon every month just to keep that quiet clarity alive.",
    "phrases": [
      {
        "phrase": "slow down the pace",
        "zh": "放慢生活节奏",
        "usage": "形容脱离手机后找回的从容状态"
      },
      {
        "phrase": "woke up clear-headed",
        "zh": "醒来时头脑格外清醒",
        "usage": "真实描写睡前不刷手机带来的睡眠改善"
      },
      {
        "phrase": "carve out an afternoon",
        "zh": "特意腾出一个下午",
        "usage": "地道口语，表达主动为自己留出离线时间"
      },
      {
        "phrase": "first thing every morning",
        "zh": "每天早上睁眼第一件事",
        "usage": "高频自然时间短语"
      },
      {
        "phrase": "unplug from my phone",
        "zh": "彻底断开手机/数字断联",
        "usage": "紧扣题干表达远离屏幕放松"
      }
    ],
    "pitfalls": [
      {
        "wrong": "I closed my phone for a whole day.",
        "right": "I switched my phone off for the whole day.",
        "tip": "电子设备“关机”用 turn off / switch off，不要中式直译成 close my phone。"
      },
      {
        "wrong": "play mobile phone before sleeping",
        "right": "scroll on my phone before bed",
        "tip": "中文“玩手机”不要直译成 play phone，地道表达为 scroll on / check / browse my phone。"
      },
      {
        "wrong": "Without phone, I felt very peaceful.",
        "right": "Without my phone buzzing beside me, I felt remarkably calm.",
        "tip": "可数名词单数 phone 前不能裸奔，需加限定词 my / a。"
      },
      {
        "wrong": "It is good for my eyes and brain health.",
        "right": "It gave both my eyes and my mind a much-needed breather.",
        "tip": "用 give ... a much-needed breather 替代干巴巴的 good for eyes and brain health。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "take a digital detox",
        "focus": "stress",
        "guide": "take a DI-gi-tal DE-tox",
        "tip": "digital 重音在首音节 DI，detox 重音也在首音节 DE，读 /ˈdiːtɒks/。"
      },
      {
        "target": "glued to a screen",
        "focus": "weak-form",
        "guide": "GLUED tə ə SCREEN",
        "tip": "to 和 a 轻快弱读，重音落在 GLUED 和 SCREEN 上。"
      },
      {
        "target": "clear-headed and rested",
        "focus": "weak-form",
        "guide": "clear-HEA-ded ən RES-ted",
        "tip": "and 弱读成 /ən/，headed 和 rested 结尾 -ed 清晰发 /ɪd/。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-29-1",
        "stage": "describe",
        "q": "How does constant smartphone use affect people's daily routines?",
        "question": "How does constant smartphone use affect people's daily routines?",
        "answer": "It fragments our attention into tiny bursts. People check messages the second they wake up, glance at notifications during meals, and scroll in bed until midnight, which quietly chips away at deep focus, real conversations, and decent sleep.",
        "frame": "概括“注意力碎片化” -> 按早/餐/睡前三个日常节点举例影响",
        "samplePoints": [
          "It fragments concentration, making even simple tasks like reading a book feel harder.",
          "Late-night scrolling also pushes back bedtimes and leaves people groggy the next morning."
        ]
      },
      {
        "id": "jan27-p3-29-2",
        "stage": "reason",
        "q": "Why do so many people find it difficult to switch off their phones even on holiday?",
        "question": "Why do so many people find it difficult to switch off their phones even on holiday?",
        "answer": "Partly fear of missing an urgent work email or family message, and partly pure muscle memory—reaching for your pocket whenever there is a ten-second pause. Phones also double as cameras, maps, and wallets, so leaving them behind on holiday feels genuinely inconvenient.",
        "frame": "职场焦虑+肌肉记忆习惯 + 手机集成了地图支付相机的现实依赖",
        "samplePoints": [
          "Workplaces increasingly expect quick replies, so people feel anxious about missing an urgent message.",
          "Social media feeds are also engineered to reward frequent checking, making it an automatic reflex."
        ]
      },
      {
        "id": "jan27-p3-29-3",
        "stage": "compare",
        "q": "Do you think teenagers or working adults struggle more with screen time?",
        "question": "Do you think teenagers or working adults struggle more with screen time?",
        "answer": "Both struggle, just for different reasons. Teenagers face intense social pressure to stay plugged into group chats and short-video trends, whereas working adults get trapped by blurred office hours where work chats keep pinging long after dinner.",
        "frame": "对比青少年(同辈社交与短视频黏性) vs 上班族(下班后工作消息绑架)",
        "samplePoints": [
          "Teenagers face huge social pressure to stay active in group chats and follow online trends.",
          "Working adults, though, blur work and leisure on the exact same device, so they rarely truly clock off."
        ]
      },
      {
        "id": "jan27-p3-29-4",
        "stage": "reason",
        "q": "Should companies set clear rules against sending work messages after office hours?",
        "question": "Should companies set clear rules against sending work messages after office hours?",
        "answer": "Yes, except for genuine emergencies. Clear after-hours boundaries protect employees from silent burnout and actually make teams sharper during real office hours, because people return the next morning properly rested instead of half-working all evening.",
        "frame": "支持明确下班边界(紧急情况除外) -> 兼顾防倦怠与提升白天工作效率",
        "samplePoints": [
          "Yes, clear boundaries let employees genuinely recharge, which actually boosts weekday productivity.",
          "Exceptions can always be reserved for true emergencies via a phone call rather than casual chat pings."
        ]
      },
      {
        "id": "jan27-p3-29-5",
        "stage": "speculate",
        "q": "Do you think screen-free cafés, retreats, or hobbies will become more popular in the future?",
        "question": "Do you think screen-free cafés, retreats, or hobbies will become more popular in the future?",
        "answer": "Definitely. When constant connectivity becomes the default, genuine quiet turns into a premium experience. Phone-free reading cafés, weekend hiking groups, and craft studios are already popping up because people crave spaces where everyone is actually present in the room.",
        "frame": "反向稀缺逻辑(永远在线反而让离线变稀缺) -> 举无手机咖啡/徒步/手作例子",
        "samplePoints": [
          "Definitely—as digital fatigue grows, quiet offline spaces are turning into a sought-after luxury.",
          "Analog hobbies like film photography, vinyl records, and board-game clubs are already booming for that exact reason."
        ]
      },
      {
        "id": "jan27-p3-29-6",
        "stage": "describe",
        "q": "What practical steps can people take to reduce mindless phone use at home?",
        "question": "What practical steps can people take to reduce mindless phone use at home?",
        "answer": "Charging the phone outside the bedroom overnight, turning off non-essential push notifications, and switching the screen to greyscale in the evening all work surprisingly well. Keeping a book or guitar within easy reach also gives your hands something better to grab.",
        "frame": "物理隔离(卧室不充电)+ 关非必要推送 + 用实体爱好替代顺手摸手机",
        "samplePoints": [
          "Keep phones out of the bedroom and mute non-essential alerts.",
          "Leave an engaging offline hobby within easy reach."
        ]
      },
      {
        "id": "jan27-p3-29-7",
        "stage": "reason",
        "q": "Why can spending time without notifications sometimes make people feel anxious at first?",
        "question": "Why can spending time without notifications sometimes make people feel anxious at first?",
        "answer": "Because we have trained ourselves to equate instant replies with being responsible and included. For the first hour of silence, your brain keeps wondering if someone needs you urgently—though once you push past that itch, relief sets in surprisingly fast.",
        "frame": "即时回复被等同于负责与合群 -> 熬过最初一小时戒断焦虑后反而轻松",
        "samplePoints": [
          "Habitual pressure to reply instantly and fear of missing out.",
          "Discomfort fades quickly once people realise nothing urgent broke."
        ]
      },
      {
        "id": "jan27-p3-29-8",
        "stage": "compare",
        "q": "Do you think people communicated better before smartphones became universal?",
        "question": "Do you think people communicated better before smartphones became universal?",
        "answer": "Smartphones made staying in touch across long distances infinitely easier—you can video-call a relative overseas in seconds. Face-to-face communication, however, often felt fuller before phones existed, simply because nobody was glancing down at a buzzing screen mid-sentence.",
        "frame": "远程联络大幅变强 vs 当面交谈的专注度在过去反而更纯粹",
        "samplePoints": [
          "Smartphones excel at keeping distant friends and families connected.",
          "In-person conversations were less interrupted before constant alerts."
        ]
      }
    ]
  },
  {
    "id": "jan27-p2-30",
    "season": "jan27",
    "category": "experience",
    "categoryZh": "经历",
    "title": "Describe a time when you worked with someone very different from you",
    "topic": "Describe a time when you worked with someone very different from you",
    "zh": "与性格或背景截然不同的人合作的一次经历",
    "cueCard": {
      "prompt": "Describe a time when you worked with someone very different from you.",
      "bullets": [
        "who this person was and what you worked on together",
        "how your working styles differed",
        "what challenges came up at first",
        "and explain what you learned from collaborating with them"
      ]
    },
    "say": [
      "who this person was and what you worked on together",
      "how your working styles differed",
      "what challenges came up at first",
      "and explain what you learned from collaborating with them"
    ],
    "collocations": [
      {
        "phrase": "clash at first",
        "type": "v+prep",
        "zh": "起初产生摩擦",
        "example": "Because our habits were total opposites, we definitely clashed at first."
      },
      {
        "phrase": "meet halfway",
        "type": "v+adv",
        "zh": "各退一步、折中配合",
        "example": "Once we talked openly, it was easy to meet halfway on the schedule."
      },
      {
        "phrase": "complement each other",
        "type": "v+pron",
        "zh": "优势互补",
        "example": "By week two, I realised how well our strengths complemented each other."
      },
      {
        "phrase": "big-picture thinker",
        "type": "adj+n",
        "zh": "看重全局的人",
        "example": "He was a big-picture thinker who loved brainstorming bold concepts."
      },
      {
        "phrase": "detail-oriented planner",
        "type": "adj+n",
        "zh": "注重细节的规划者",
        "example": "I tend to be a detail-oriented planner who likes spreadsheets and checklists."
      },
      {
        "phrase": "find common ground",
        "type": "v+n",
        "zh": "找到共同点",
        "example": "Focusing on the final audience helped us find common ground quickly."
      },
      {
        "phrase": "broaden my perspective",
        "type": "v+n",
        "zh": "拓宽我的视角",
        "example": "Teaming up with him genuinely broadened my perspective on creative work."
      },
      {
        "phrase": "better final result",
        "type": "adj+n",
        "zh": "更好的最终成果",
        "example": "Blending both styles produced a far better final result than either of us could manage alone."
      }
    ],
    "sampleAnswer": "Last year, I was paired up with a colleague from the design team, Marco, to put together a product pitch for a new client, and honestly, our working styles couldn't have been more different. I'm a classic detail-oriented planner—I like clear outlines, early drafts, and neat checklists before anyone touches the slides. Marco, on the other hand, is a spontaneous big-picture thinker who hates rigid templates and does his best brainstorming by sketching wild ideas on sticky notes at the last minute. Predictably, we clashed at first. During our very first week, I felt stressed because he hadn't filled in my project tracker, while he felt boxed in by all my follow-up emails. Rather than letting the friction drag on, we grabbed a coffee and talked honestly about how each of us actually worked best. That short chat helped us find common ground and meet halfway. We agreed that Marco would lead the creative storyboard for the first two days without me hovering over every slide, and then I'd step in to tighten the data, check the flow, and keep us on deadline. Once we set that rhythm, it was amazing how well we complemented each other. His bold visuals stopped my deck from looking dry, while my structure kept his ideas grounded and persuasive. The client loved the pitch, and it genuinely produced a better final result than either of us could have built solo. Looking back, teaming up with someone so different broadened my perspective, cured me of thinking my way is the only right way, and made me a much better collaborator. We still grab coffee every few months, and he remains the very first person I call whenever I need an honest second opinion.",
    "phrases": [
      {
        "phrase": "teaming up with",
        "zh": "与……搭档合作",
        "usage": "比 working together with 更简洁地道"
      },
      {
        "phrase": "broadened my perspective",
        "zh": "拓宽了我的看问题视角",
        "usage": "自然总结跨风格合作的成长"
      },
      {
        "phrase": "an honest second opinion",
        "zh": "坦诚客观的第二意见",
        "usage": "高分收尾，表达对不同思维方式的信任"
      },
      {
        "phrase": "meet halfway",
        "zh": "各退一步/折中配合",
        "usage": "描述化解合作分歧的过程"
      },
      {
        "phrase": "complement each other",
        "zh": "彼此优势互补",
        "usage": "精准概括性格或专长迥异的搭档关系"
      }
    ],
    "pitfalls": [
      {
        "wrong": "He is very different with me in personality.",
        "right": "His working style is completely different from mine.",
        "tip": "different 固定搭配介词 from（美式偶用 than），绝不能说 different with。"
      },
      {
        "wrong": "At the beginning we had some argue.",
        "right": "Early on, we clashed a little over how to pace the project.",
        "tip": "argue 是动词不能作名词用（名词为 argument），口语用 clash / disagree 更自然。"
      },
      {
        "wrong": "cooperate together smoothly",
        "right": "collaborate smoothly once we set clear roles",
        "tip": "cooperate / collaborate 本身已含“共同”之意，后面无需再加 together。"
      },
      {
        "wrong": "learn a lot of advantages from him",
        "right": "pick up a lot of great habits from his approach",
        "tip": "不能说 learn advantages from sb.，表达向他人学习长处用 learn from sb. / pick up habits from。"
      }
    ],
    "pronunciationTips": [
      {
        "target": "complement each other",
        "focus": "linking",
        "guide": "COM-ple-ment_each_O-ther",
        "tip": "complement 重音在首音节 COM，与 each、other 顺滑连读。"
      },
      {
        "target": "find common ground",
        "focus": "stress",
        "guide": "FIND COM-mon GROUND",
        "tip": "三个实词节奏稳重，common 重音在首音节 COM，ground 结尾 /nd/ 轻收。"
      },
      {
        "target": "broaden my perspective",
        "focus": "stress",
        "guide": "BROA-den my per-SPEC-tive",
        "tip": "broaden 读 /ˈbrɔːdn/，perspective 重音在第二音节 SPEC。"
      }
    ],
    "part3": [
      {
        "id": "jan27-p3-30-1",
        "stage": "describe",
        "q": "In what ways can team members differ in their working styles?",
        "question": "In what ways can team members differ in their working styles?",
        "answer": "Some people love mapping out every milestone on a spreadsheet before starting, while others prefer sketching quick prototypes and adjusting as they go. Teams also differ in communication style—some think out loud in meetings, whereas others do their best thinking quietly in writing.",
        "frame": "规划型 vs 敏捷试错型 + 口头脑暴型 vs 安静书面思考型",
        "samplePoints": [
          "Some people prefer careful advance planning, while others thrive on rapid improvisation.",
          "People also vary in how they communicate—some like quick chats, whereas others prefer written notes."
        ]
      },
      {
        "id": "jan27-p3-30-2",
        "stage": "reason",
        "q": "Why do diverse teams often produce stronger solutions than teams where everyone thinks alike?",
        "question": "Why do diverse teams often produce stronger solutions than teams where everyone thinks alike?",
        "answer": "When everyone shares the exact same background, a team agrees quickly yet easily misses obvious flaws. Having a detail-oriented sceptic alongside a big-picture optimist sparks healthy debate, pressure-testing ideas early before expensive mistakes happen.",
        "frame": "同质团队易有盲区 -> 互补视角通过良性辩论提前排雷",
        "samplePoints": [
          "Different backgrounds catch blind spots early before a flawed idea goes too far.",
          "Healthy debate pushes people to sharpen their reasoning instead of settling for the first easy answer."
        ]
      },
      {
        "id": "jan27-p3-30-3",
        "stage": "compare",
        "q": "Is it easier to collaborate with close friends or with colleagues you only know professionally?",
        "question": "Is it easier to collaborate with close friends or with colleagues you only know professionally?",
        "answer": "Working with close friends feels effortless at the start because you already trust each other, yet giving blunt criticism can feel awkward when you don't want to hurt the friendship. Professional colleagues maintain clearer boundaries, making task division and honest reviews much smoother.",
        "frame": "对比朋友(默契但难提尖锐意见) vs 同事(边界清晰、分工与复盘更顺畅)",
        "samplePoints": [
          "Friends communicate effortlessly, though it can be awkward to give blunt feedback without hurting feelings.",
          "Professional colleagues keep clearer boundaries, which often makes dividing tasks and reviewing work smoother."
        ]
      },
      {
        "id": "jan27-p3-30-4",
        "stage": "reason",
        "q": "What causes misunderstandings when people from different backgrounds work together?",
        "question": "What causes misunderstandings when people from different backgrounds work together?",
        "answer": "Unspoken assumptions cause most friction—for instance, one person views direct feedback as helpful honesty while another hears it as rudeness. Relying too heavily on terse chat messages also strips away facial expressions and tone, making small notes sound far harsher than intended.",
        "frame": "文化/沟通直白度假设差异 + 纯文字聊天丢失语气引发误读",
        "samplePoints": [
          "Unspoken assumptions about deadlines, directness, or hierarchy can easily be misread.",
          "Relying solely on brief text messages also strips away tone and makes minor comments sound harsh."
        ]
      },
      {
        "id": "jan27-p3-30-5",
        "stage": "speculate",
        "q": "How will cross-cultural and remote teamwork evolve in the workplaces of the future?",
        "question": "How will cross-cultural and remote teamwork evolve in the workplaces of the future?",
        "answer": "Live translation tools and shared visual whiteboards will remove a lot of the logistical friction across time zones and languages. Even with smarter software, though, human skills like active listening, cultural curiosity, and writing clear expectations will matter more than ever.",
        "frame": "实时翻译与协同白板降门槛 -> 倾听、共情与清晰书面表达愈发关键",
        "samplePoints": [
          "Real-time translation and shared visual boards will make global collaboration much smoother.",
          "Soft skills like active listening, empathy, and clear written expectations will become even more prized."
        ]
      },
      {
        "id": "jan27-p3-30-6",
        "stage": "describe",
        "q": "What can a team leader do when two capable teammates strongly disagree on how to handle a task?",
        "question": "What can a team leader do when two capable teammates strongly disagree on how to handle a task?",
        "answer": "Bring both people back to the shared end goal and let each side explain the risks they are trying to avoid, rather than turning it into a personal contest. If both ideas have merit, running a quick small-scale test lets real evidence settle the debate fairly.",
        "frame": "拉回共同目标、倾听各自风险关切 -> 小范围试跑用结果说话",
        "samplePoints": [
          "Refocus the discussion on shared goals rather than ego.",
          "Test competing approaches on a small scale to let evidence decide."
        ]
      },
      {
        "id": "jan27-p3-30-7",
        "stage": "reason",
        "q": "Why do schools often assign students to random group projects instead of letting them pick their best friends?",
        "question": "Why do schools often assign students to random group projects instead of letting them pick their best friends?",
        "answer": "Because real workplaces almost never let you hand-pick your entire department. Random groups push students to practise negotiating roles, listening to unfamiliar viewpoints, and staying professional even when they are not instant best mates.",
        "frame": "模拟真实职场随机协作环境 -> 提前锻炼分工协商与职业化沟通",
        "samplePoints": [
          "Mirrors real workplaces where you rarely choose every teammate.",
          "Builds negotiation, empathy, and fair task-sharing skills."
        ]
      },
      {
        "id": "jan27-p3-30-8",
        "stage": "compare",
        "q": "Is diversity of personality or diversity of technical skills more valuable in a project team?",
        "question": "Is diversity of personality or diversity of technical skills more valuable in a project team?",
        "answer": "Technical diversity is non-negotiable for complex projects—you simply cannot ship a product without the right mix of builders, designers, and analysts. Personality diversity, though, is what keeps the team balanced, pairing energetic risk-takers with steady planners so the group neither stalls nor rushes blindly.",
        "frame": "技能多元是项目落地的硬基础 + 性格多元是团队稳健运转的平衡器",
        "samplePoints": [
          "Diverse technical skills are essential to deliver complex work.",
          "Balanced personalities prevent blind spots and keep momentum steady."
        ]
      }
    ]
  }
]

  PART2_CARDS.forEach(card => {
    card.sample = card.sampleAnswer
    card.vocab = card.collocations
  })

  const PART3_TOPICS = [
  {
    "id": "jan27-p3t-01",
    "season": "jan27",
    "topic": "Habits, Routines & Self-Discipline",
    "zh": "习惯、作息与自律",
    "questions": [
      {
        "id": "jan27-p3t-01-1",
        "stage": "describe",
        "q": "What daily habits do people in your country generally consider most beneficial for long-term health?",
        "question": "What daily habits do people in your country generally consider most beneficial for long-term health?",
        "answer": "Most people put regular sleep, moderate daily movement, and home-cooked meals at the top of the list. Even simple routines like taking an evening walk after dinner or drinking warm water instead of sugary beverages are widely seen as sustainable ways to stay well as you get older.",
        "frame": "总述核心习惯 -> 举 2 个日常小例子 -> 点出可持续性",
        "samplePoints": [
          "Consistent sleep schedules and balanced home cooking.",
          "Light daily movement such as brisk evening walks."
        ]
      },
      {
        "id": "jan27-p3t-01-2",
        "stage": "reason",
        "q": "Why do people often break New Year resolutions within the first month?",
        "question": "Why do people often break New Year resolutions within the first month?",
        "answer": "Usually because they try to overhaul their entire lifestyle overnight. Someone who never runs suddenly promises to run five kilometres every morning, and the first rainy or exhausting week derails the whole plan. Without small, realistic milestones, willpower fades fast.",
        "frame": "点明根源(步子太大) -> 举例对比 -> 总结意志力局限",
        "samplePoints": [
          "Setting overly ambitious goals that trigger quick burnout.",
          "Relying on short-lived motivation rather than practical cues."
        ]
      },
      {
        "id": "jan27-p3t-01-3",
        "stage": "compare",
        "q": "Do you think self-discipline is more important for students or for working adults?",
        "question": "Do you think self-discipline is more important for students or for working adults?",
        "answer": "Both groups need it, though in slightly different ways. Students have exams and teachers providing external structure, whereas working adults often juggle career goals, health, and family responsibilities with nobody checking on them. In that sense, adult self-discipline has to be far more self-directed.",
        "frame": "先给平衡立场 -> 对比学生外部约束 vs 成人自主管理 -> 得出结论",
        "samplePoints": [
          "Students rely more on structured timetables and deadlines.",
          "Adults must self-manage health, finances, and career growth."
        ]
      },
      {
        "id": "jan27-p3t-01-4",
        "stage": "reason",
        "q": "How much does a person’s living environment influence their everyday habits?",
        "question": "How much does a person’s living environment influence their everyday habits?",
        "answer": "A huge amount, often more than we realise. If you live near a pleasant park or a well-stocked vegetable market, walking and cooking fresh food feel effortless. On the other hand, living in a neighbourhood surrounded only by late-night fast food makes healthy choices take far more energy.",
        "frame": "明确肯定影响大 -> 正反两个居住环境例子 -> 强化结论",
        "samplePoints": [
          "Accessible parks and markets lower friction for healthy choices.",
          "Cluttered or noisy spaces make focus and rest harder."
        ]
      },
      {
        "id": "jan27-p3t-01-5",
        "stage": "speculate",
        "q": "How might wearable devices and smart reminders shape people’s daily routines in the future?",
        "question": "How might wearable devices and smart reminders shape people’s daily routines in the future?",
        "answer": "They will probably become much more personalised, nudging people to stretch, hydrate, or wind down based on real-time stress and sleep data. Still, there is a risk of notification fatigue, so the best tools will need to stay subtle rather than bossy.",
        "frame": "预测个性化趋势 -> 具体功能举例 -> 补充潜在弊端(提醒疲劳)",
        "samplePoints": [
          "Adaptive nudges tailored to sleep quality and stress levels.",
          "Potential backlash if constant alerts feel intrusive."
        ]
      }
    ]
  },
  {
    "id": "jan27-p3t-02",
    "season": "jan27",
    "topic": "Urban Spaces & Neighbourhood Life",
    "zh": "城市空间与社区生活",
    "questions": [
      {
        "id": "jan27-p3t-02-1",
        "stage": "describe",
        "q": "What features make a city neighbourhood pleasant to live in?",
        "question": "What features make a city neighbourhood pleasant to live in?",
        "answer": "Walkability and everyday convenience matter most to me. Having a grocery shop, a bus or metro stop, and a shady park within ten minutes on foot immediately raises the quality of life. Good street lighting and a calm level of traffic also make residents feel safe stepping out at night.",
        "frame": "提炼核心要素(步行便利) -> 列举配套设施 -> 补充安全感细节",
        "samplePoints": [
          "Walkable access to groceries, transit, and green space.",
          "Safe, well-lit streets with manageable traffic noise."
        ]
      },
      {
        "id": "jan27-p3t-02-2",
        "stage": "reason",
        "q": "Why do neighbours in big cities often know each other less well than people in small towns?",
        "question": "Why do neighbours in big cities often know each other less well than people in small towns?",
        "answer": "High turnover and packed schedules are the main reasons. Many city residents rent for a year or two before moving closer to a new job, and when you get home exhausted at eight in the evening, you rarely linger in the hallway to chat. High-rise lifts also limit casual street-level encounters.",
        "frame": "指出两大原因(流动性高+节奏快) -> 补充建筑形态影响",
        "samplePoints": [
          "Frequent job-related moves and short-term renting.",
          "Long commutes and enclosed high-rise layouts reduce casual chats."
        ]
      },
      {
        "id": "jan27-p3t-02-3",
        "stage": "compare",
        "q": "How do public spaces in modern cities differ from those fifty years ago?",
        "question": "How do public spaces in modern cities differ from those fifty years ago?",
        "answer": "Older public spaces were mostly open squares or simple parks designed for markets and casual gatherings. Today, cities invest much more in multi-purpose waterfronts, cycling paths, and indoor cultural centres that combine cafés, libraries, and play areas so they stay usable in every season.",
        "frame": "回顾过去形态 -> 对比现代多功能设计 -> 点出全季节可用性",
        "samplePoints": [
          "Shift from simple plazas to multi-use cultural and green corridors.",
          "Greater attention to accessibility, cycling, and all-weather comfort."
        ]
      },
      {
        "id": "jan27-p3t-02-4",
        "stage": "reason",
        "q": "Should city governments spend more money on preserving historic streets or building modern infrastructure?",
        "question": "Should city governments spend more money on preserving historic streets or building modern infrastructure?",
        "answer": "Ideally, they shouldn't treat those two goals as opposites. Modern transit and drainage are essential for a growing population, yet wiping out every old street leaves a city feeling soulless. The smartest approach is upgrading utilities underneath while keeping historic facades and local character intact.",
        "frame": "避免非此即彼 -> 说明现代基建必要性与老街文化价值 -> 提出融合方案",
        "samplePoints": [
          "Modern infrastructure keeps cities functional and safe.",
          "Preserving historic character protects local identity and tourism."
        ]
      },
      {
        "id": "jan27-p3t-02-5",
        "stage": "speculate",
        "q": "How might climate change influence the way cities design parks and streets in the future?",
        "question": "How might climate change influence the way cities design parks and streets in the future?",
        "answer": "We'll likely see far more tree canopy, shaded walkways, and sponge-city parks that absorb heavy rainfall instead of flooding nearby roads. Cooling materials on pavements and outdoor water features could also become standard as summers grow hotter.",
        "frame": "聚焦高温与暴雨挑战 -> 提出具体海绵城市/遮阴设计 -> 展望普及",
        "samplePoints": [
          "More tree cover and shaded pavements to reduce urban heat.",
          "Permeable green spaces designed to absorb extreme rainfall."
        ]
      }
    ]
  },
  {
    "id": "jan27-p3t-03",
    "season": "jan27",
    "topic": "Creativity, Art & Craftsmanship",
    "zh": "创意、艺术与手工艺",
    "questions": [
      {
        "id": "jan27-p3t-03-1",
        "stage": "describe",
        "q": "What forms of art or traditional craft are most appreciated in your country?",
        "question": "What forms of art or traditional craft are most appreciated in your country?",
        "answer": "Calligraphy, ceramics, and silk embroidery remain deeply respected, partly because they require years of patient practice. At the same time, contemporary illustration, independent film, and modern ceramic studios are gaining a huge following among younger audiences who enjoy blending traditional motifs with everyday objects.",
        "frame": "先列经典传统工艺 -> 再补充年轻一代喜爱的当代融合形式",
        "samplePoints": [
          "Traditional calligraphy, porcelain, and textile crafts.",
          "Modern indie illustration and functional studio ceramics."
        ]
      },
      {
        "id": "jan27-p3t-03-2",
        "stage": "reason",
        "q": "Why do many parents hesitate when their children want to pursue a creative career?",
        "question": "Why do many parents hesitate when their children want to pursue a creative career?",
        "answer": "Mainly out of worry about financial stability. Fields like medicine, accounting, or engineering offer a fairly predictable career ladder, whereas artists, writers, and musicians often face irregular income and fierce competition, especially in the early years.",
        "frame": "直接点明经济稳定性担忧 -> 对比传统稳定职业 -> 理解父母心理",
        "samplePoints": [
          "Irregular freelance income and intense competition.",
          "Clearer career ladders in conventional fields like finance or tech."
        ]
      },
      {
        "id": "jan27-p3t-03-3",
        "stage": "compare",
        "q": "Is creativity something people are born with, or can it be taught at school?",
        "question": "Is creativity something people are born with, or can it be taught at school?",
        "answer": "Natural curiosity certainly gives some people a head start, yet creativity is very much a skill that grows with practice. Schools can nurture it by encouraging open-ended projects and letting students test unusual ideas without punishing every small mistake.",
        "frame": "承认天赋起点 -> 强调后天培养 -> 说明学校具体做法",
        "samplePoints": [
          "Innate curiosity helps, but creative habits are trainable.",
          "Project-based learning and safe experimentation boost originality."
        ]
      },
      {
        "id": "jan27-p3t-03-4",
        "stage": "reason",
        "q": "Why are handmade goods becoming more popular again despite mass-produced items being much cheaper?",
        "question": "Why are handmade goods becoming more popular again despite mass-produced items being much cheaper?",
        "answer": "When everything on shopping apps starts looking identical, people crave objects with a story and slight imperfections that prove a human made them. Buying a hand-thrown mug or a woven bag also feels like supporting a real maker rather than a faceless factory.",
        "frame": "对比工业品同质化 -> 强调手作的温度与故事感 -> 支持独立创作者",
        "samplePoints": [
          "Desire for unique, tactile items over identical factory goods.",
          "Emotional value in supporting independent artisans."
        ]
      },
      {
        "id": "jan27-p3t-03-5",
        "stage": "speculate",
        "q": "How will generative AI affect the value we place on human-made art in the coming decade?",
        "question": "How will generative AI affect the value we place on human-made art in the coming decade?",
        "answer": "AI will probably take over routine commercial graphics and quick concept mockups, which will put pressure on entry-level design work. Paradoxically, though, live performances, original paintings, and works rooted in real personal experience may become even more prized precisely because audiences know a human lived through them.",
        "frame": "区分商业快消图与原创艺术 -> 指出替代与溢价并存的趋势",
        "samplePoints": [
          "Routine commercial visuals will be heavily automated.",
          "Authentic human storytelling and physical craft could gain a premium."
        ]
      }
    ]
  },
  {
    "id": "jan27-p3t-04",
    "season": "jan27",
    "topic": "Technology, Attention & Digital Balance",
    "zh": "科技、注意力与数字平衡",
    "questions": [
      {
        "id": "jan27-p3t-04-1",
        "stage": "describe",
        "q": "In what ways have smartphones made everyday life easier over the past ten years?",
        "question": "In what ways have smartphones made everyday life easier over the past ten years?",
        "answer": "They have rolled dozens of separate errands into one pocket device. People can pay for groceries, navigate an unfamiliar subway line, book a doctor's appointment, and translate a foreign menu in seconds, which saves an enormous amount of waiting and paperwork.",
        "frame": "概括高度集成 -> 举 3-4 个高频生活场景 -> 总结省时省力",
        "samplePoints": [
          "Instant mobile payments, navigation, and appointment booking.",
          "Reduced queues and friction in daily errands."
        ]
      },
      {
        "id": "jan27-p3t-04-2",
        "stage": "reason",
        "q": "Why do so many people find it hard to stop scrolling even when they feel tired?",
        "question": "Why do so many people find it hard to stop scrolling even when they feel tired?",
        "answer": "Short-video feeds and social platforms are deliberately designed with infinite scroll and unpredictable rewards, so your brain keeps expecting the next clip to be even funnier or more interesting. When you are already drained after work, passive scrolling requires zero effort compared with reading a book.",
        "frame": "从产品机制(无限刷新+多巴胺)与人的疲惫状态双角度解释",
        "samplePoints": [
          "Algorithmic feeds and autoplay exploit tired willpower.",
          "Passive scrolling takes less mental effort than active hobbies."
        ]
      },
      {
        "id": "jan27-p3t-04-3",
        "stage": "compare",
        "q": "How does the way older people use digital tools differ from the way teenagers use them?",
        "question": "How does the way older people use digital tools differ from the way teenagers use them?",
        "answer": "Older adults tend to treat smartphones primarily as practical utilities for video calls with family, health tracking, and reading news. Teenagers, by contrast, live a much larger share of their social identity online—sharing memes, gaming together, and switching effortlessly across several apps at once.",
        "frame": "对比实用工具导向(长辈) vs 社交身份延伸(青少年)",
        "samplePoints": [
          "Older users focus on family contact, news, and practical services.",
          "Teenagers treat platforms as core social and entertainment hubs."
        ]
      },
      {
        "id": "jan27-p3t-04-4",
        "stage": "reason",
        "q": "Should schools ban smartphones completely during the school day?",
        "question": "Should schools ban smartphones completely during the school day?",
        "answer": "Keeping phones locked away during lessons makes a lot of sense, because even a buzzing phone on a desk breaks concentration. Rather than a total blind ban without explanation, though, schools should also teach students practical digital habits so they know how to self-regulate once they leave campus.",
        "frame": "支持课堂限制 -> 给出专注力理由 -> 补充引导自律的折中建议",
        "samplePoints": [
          "Phone-free classrooms reduce distraction and social anxiety.",
          "Students still need guidance on self-regulation outside school."
        ]
      },
      {
        "id": "jan27-p3t-04-5",
        "stage": "speculate",
        "q": "Do you think people will actively seek out more screen-free experiences in the future?",
        "question": "Do you think people will actively seek out more screen-free experiences in the future?",
        "answer": "Yes, I think we are already seeing the early signs of that shift. Board-game cafés, hiking clubs, pottery studios, and phone-free reading nights are booming because people miss face-to-face warmth and tactile activities after spending eight hours staring at monitors.",
        "frame": "肯定趋势 -> 举线下体验回潮的具体例子 -> 点出情感与触觉需求",
        "samplePoints": [
          "Growing demand for tactile hobbies, outdoor clubs, and unplugging.",
          "Offline spaces will market calm and genuine social connection."
        ]
      }
    ]
  },
  {
    "id": "jan27-p3t-05",
    "season": "jan27",
    "topic": "Consumer Choices & Sustainability",
    "zh": "消费选择与可持续生活",
    "questions": [
      {
        "id": "jan27-p3t-05-1",
        "stage": "describe",
        "q": "What factors do consumers usually consider first before buying an expensive item?",
        "question": "What factors do consumers usually consider first before buying an expensive item?",
        "answer": "Durability, after-sales service, and real user reviews usually come first. People don't mind paying a bit more for a laptop or a winter coat if they trust it will last several years and can be repaired easily when something wears out.",
        "frame": "列出三大核心考量 -> 用具体耐用品举例说明性价比逻辑",
        "samplePoints": [
          "Long-term durability, warranty support, and verified reviews.",
          "Value per year of use rather than just the upfront sticker price."
        ]
      },
      {
        "id": "jan27-p3t-05-2",
        "stage": "reason",
        "q": "Why has buying second-hand or refurbished products become much more mainstream recently?",
        "question": "Why has buying second-hand or refurbished products become much more mainstream recently?",
        "answer": "Two things changed at once: budgets tightened, and online resale platforms introduced proper quality checks and buyer protection. On top of saving money, younger shoppers genuinely like the idea of keeping solid furniture or electronics out of landfill.",
        "frame": "经济+平台信任保障双驱动 -> 补充环保观念升级",
        "samplePoints": [
          "Trusted inspection platforms lowered the risk of buying pre-owned.",
          "Budget awareness and sustainability values now reinforce each other."
        ]
      },
      {
        "id": "jan27-p3t-05-3",
        "stage": "compare",
        "q": "How do shopping habits today compare with those of your parents’ generation?",
        "question": "How do shopping habits today compare with those of your parents’ generation?",
        "answer": "My parents' generation saved up patiently for big household items and kept them for decades, often repairing them multiple times. Today's shoppers have far wider choice and instant doorstep delivery, which makes everyday life convenient yet also encourages far more impulse purchases.",
        "frame": "对比父辈(储蓄+耐用维修) vs 当代(选择丰富+冲动消费)",
        "samplePoints": [
          "Earlier generations prioritised longevity and repair.",
          "Modern e-commerce offers speed and variety but fuels impulse buying."
        ]
      },
      {
        "id": "jan27-p3t-05-4",
        "stage": "reason",
        "q": "Who should bear more responsibility for reducing packaging waste—companies or individual shoppers?",
        "question": "Who should bear more responsibility for reducing packaging waste—companies or individual shoppers?",
        "answer": "Both have a role, though companies and regulators have far greater leverage. Individual shoppers can bring reusable bags and skip disposable cutlery, yet if every parcel arrives wrapped in three layers of plastic, only redesigning packaging at the source will move the needle significantly.",
        "frame": "承认双方有责 -> 强调企业与监管的源头杠杆效应 -> 举例支撑",
        "samplePoints": [
          "Consumers can build daily reuse habits like carrying tote bags.",
          "Manufacturers and platforms control packaging design at scale."
        ]
      },
      {
        "id": "jan27-p3t-05-5",
        "stage": "speculate",
        "q": "Do you think renting everyday items will replace owning them for more people in the future?",
        "question": "Do you think renting everyday items will replace owning them for more people in the future?",
        "answer": "For occasional gear like camping tents, power tools, or formal outfits, renting makes total sense because those items sit idle ninety percent of the time. For daily essentials like phones or kitchen basics, however, people will probably still prefer owning their own things for hygiene and convenience.",
        "frame": "按使用频率分层预测(低频适合租 vs 高频仍倾向买)",
        "samplePoints": [
          "Low-frequency items like tools and event wear suit rental models.",
          "Daily personal essentials will remain largely owned."
        ]
      }
    ]
  },
  {
    "id": "jan27-p3t-06",
    "season": "jan27",
    "topic": "Family Ties & Intergenerational Communication",
    "zh": "家庭纽带与代际沟通",
    "questions": [
      {
        "id": "jan27-p3t-06-1",
        "stage": "describe",
        "q": "How do extended families in your country usually stay connected when they live in different cities?",
        "question": "How do extended families in your country usually stay connected when they live in different cities?",
        "answer": "Family group chats and weekend video calls do most of the heavy lifting between major holidays. People share photos of home-cooked meals, kids' school events, or even weather updates, which keeps everyone feeling part of each other's daily lives despite the distance.",
        "frame": "点明日常联络渠道 -> 举微小的生活分享例子 -> 说明情感维系作用",
        "samplePoints": [
          "Daily photo sharing in family chats and weekly video calls.",
          "Travelling home together for major annual festivals."
        ]
      },
      {
        "id": "jan27-p3t-06-2",
        "stage": "reason",
        "q": "Why do disagreements sometimes arise between younger adults and their parents?",
        "question": "Why do disagreements sometimes arise between younger adults and their parents?",
        "answer": "Often because they grew up in very different economic climates. Parents naturally prioritise stability, steady jobs, and early marriage, whereas younger adults may value personal autonomy, flexible careers, or taking time to explore before settling down. Both sides care deeply, yet they define a good life differently.",
        "frame": "归因于成长时代背景差异 -> 对比双方价值观重点 -> 保持温和客观",
        "samplePoints": [
          "Different priorities around job stability versus personal fulfilment.",
          "Contrasting expectations on lifestyle, spending, and timelines."
        ]
      },
      {
        "id": "jan27-p3t-06-3",
        "stage": "compare",
        "q": "What can older generations and younger generations learn from each other?",
        "question": "What can older generations and younger generations learn from each other?",
        "answer": "Younger people can help older relatives navigate digital services, online safety, and newer perspectives on mental well-being. In return, older family members offer patience, practical life skills like cooking or budgeting, and a calmer long-term view whenever younger people panic over short-term setbacks.",
        "frame": "双向拆解：年轻人能教什么 + 长辈能教什么 -> 体现互补价值",
        "samplePoints": [
          "Youth share digital literacy and fresh social perspectives.",
          "Elders pass on resilience, patience, and practical life wisdom."
        ]
      },
      {
        "id": "jan27-p3t-06-4",
        "stage": "reason",
        "q": "Why is sharing a meal together still such an important family tradition in many cultures?",
        "question": "Why is sharing a meal together still such an important family tradition in many cultures?",
        "answer": "Sitting around the same table forces everyone to slow down at the exact same hour and put work aside. Preparing favourite dishes is also a quiet way of showing affection, especially in families where people aren't always comfortable saying emotional things directly.",
        "frame": "指出共同放慢节奏的仪式感 -> 点出食物作为含蓄表达爱意的载体",
        "samplePoints": [
          "Creates an unhurried shared pause in busy schedules.",
          "Cooking and serving favourite foods expresses care naturally."
        ]
      },
      {
        "id": "jan27-p3t-06-5",
        "stage": "speculate",
        "q": "How might the structure of family support change as populations age in the future?",
        "question": "How might the structure of family support change as populations age in the future?",
        "answer": "With smaller families and more adults working long hours, relying solely on adult children for eldercare will become much harder. Communities will likely need a blend of family involvement, neighbourhood day-care centres for seniors, and smart home-monitoring services so older people can stay independent longer.",
        "frame": "点出老龄化与小家庭现实 -> 提出家庭+社区+科技多元支持模式",
        "samplePoints": [
          "Greater reliance on community senior services alongside family care.",
          "Assistive home tech helping older adults live safely and independently."
        ]
      }
    ]
  },
  {
    "id": "jan27-p3t-07",
    "season": "jan27",
    "topic": "Work, Small Businesses & Teamwork",
    "zh": "职场、创业与团队协作",
    "questions": [
      {
        "id": "jan27-p3t-07-1",
        "stage": "describe",
        "q": "What qualities make someone a dependable teammate in the workplace?",
        "question": "What qualities make someone a dependable teammate in the workplace?",
        "answer": "Clear communication and owning up to mistakes early are huge. Nobody expects a colleague to be flawless, yet someone who meets agreed deadlines, flags problems before they snowball, and listens respectfully to other viewpoints earns everyone's trust very quickly.",
        "frame": "点明两大核心品质 -> 用具体职场行为解释为何赢得信任",
        "samplePoints": [
          "Reliability with deadlines and proactive communication.",
          "Willingness to listen, share credit, and flag risks early."
        ]
      },
      {
        "id": "jan27-p3t-07-2",
        "stage": "reason",
        "q": "Why do more young graduates consider starting a small business or freelancing today?",
        "question": "Why do more young graduates consider starting a small business or freelancing today?",
        "answer": "Partly because digital tools have lowered the startup cost—you can launch a niche design studio or online shop from a laptop without renting an expensive storefront. Many graduates also want greater control over their schedules and the satisfaction of seeing their own ideas reach customers directly.",
        "frame": "低门槛工具条件 + 追求自主权与直接成就感",
        "samplePoints": [
          "Lower startup barriers through online platforms and digital tools.",
          "Desire for autonomy, flexibility, and direct creative ownership."
        ]
      },
      {
        "id": "jan27-p3t-07-3",
        "stage": "compare",
        "q": "Is it better for a new graduate to start their career in a large company or a small startup?",
        "question": "Is it better for a new graduate to start their career in a large company or a small startup?",
        "answer": "Each has clear strengths. A large company usually provides structured training, experienced mentors, and a recognisable name on your CV. A small startup, meanwhile, lets you wear multiple hats and learn how the whole business runs much faster, even if the pace is more chaotic.",
        "frame": "分两面客观对比大厂(体系与背书) vs 创业公司(全栈历练与成长速度)",
        "samplePoints": [
          "Large firms offer structured onboarding, mentors, and stability.",
          "Startups give broader hands-on exposure and faster responsibility."
        ]
      },
      {
        "id": "jan27-p3t-07-4",
        "stage": "reason",
        "q": "Why do conflicts sometimes happen when people from different professions collaborate on a project?",
        "question": "Why do conflicts sometimes happen when people from different professions collaborate on a project?",
        "answer": "Because each discipline measures success differently and uses its own jargon. For instance, designers focus on user delight, engineers worry about technical reliability, and finance teams watch the budget. Without a shared goal defined up front, those priorities can easily clash.",
        "frame": "指出视角与术语差异 -> 举设计/工程/财务三方例子 -> 点出共同目标重要性",
        "samplePoints": [
          "Different professional priorities, metrics, and terminology.",
          "Misalignment when shared goals are not clarified early."
        ]
      },
      {
        "id": "jan27-p3t-07-5",
        "stage": "speculate",
        "q": "How will hybrid work change the way companies build team culture in the next ten years?",
        "question": "How will hybrid work change the way companies build team culture in the next ten years?",
        "answer": "Companies will probably stop measuring commitment by hours spent sitting at an office desk and focus more on clear written updates and measurable outcomes. At the same time, in-person days will become far more intentional—used for brainstorming, mentoring, and team lunches rather than quiet solo email work.",
        "frame": "管理标准转向结果导向 -> 线下办公转向高价值协作与社交",
        "samplePoints": [
          "Shift from desk-time monitoring to outcome-based management.",
          "Office days reserved for brainstorming, mentoring, and bonding."
        ]
      }
    ]
  },
  {
    "id": "jan27-p3t-08",
    "season": "jan27",
    "topic": "Travel, Culture & Community Events",
    "zh": "旅行、文化体验与社区活动",
    "questions": [
      {
        "id": "jan27-p3t-08-1",
        "stage": "describe",
        "q": "What kinds of travel experiences are becoming most popular with young travellers today?",
        "question": "What kinds of travel experiences are becoming most popular with young travellers today?",
        "answer": "Slow, neighbourhood-focused trips are really taking off. Instead of rushing through ten famous monuments in three days, many young travellers prefer exploring local wet markets, taking a regional cooking class, or hiking lesser-known coastal trails where they can actually soak up the local rhythm.",
        "frame": "对比打卡式旅游 -> 描绘慢旅行与深度在地体验",
        "samplePoints": [
          "Slow travel focused on local food markets and neighbourhoods.",
          "Outdoor nature trails and hands-on cultural workshops."
        ]
      },
      {
        "id": "jan27-p3t-08-2",
        "stage": "reason",
        "q": "Why do live cultural events and festivals still matter in an era of high-definition streaming?",
        "question": "Why do live cultural events and festivals still matter in an era of high-definition streaming?",
        "answer": "Because human beings are wired to share emotions in the same physical room. Laughing in a packed theatre or cheering at an outdoor music festival creates a collective buzz that watching alone on a sofa simply cannot replicate, no matter how sharp the screen is.",
        "frame": "从人类群体情感共鸣切入 -> 对比现场氛围与独自看屏",
        "samplePoints": [
          "Shared emotional energy with a live crowd cannot be replicated online.",
          "Festivals strengthen local pride and bring strangers together."
        ]
      },
      {
        "id": "jan27-p3t-08-3",
        "stage": "compare",
        "q": "How does travelling independently compare with joining an organised tour group?",
        "question": "How does travelling independently compare with joining an organised tour group?",
        "answer": "Independent travel gives you complete freedom to linger at a café you love or change plans when the weather turns, though it requires more upfront research. Organised tours take the logistics stress away and often suit older travellers or complex destinations where transport is tricky.",
        "frame": "对比自由行(灵活但耗精力) vs 跟团游(省心且适合特定人群或目的地)",
        "samplePoints": [
          "Independent trips offer flexibility and spontaneous discovery.",
          "Guided tours remove transport hassle and provide structured commentary."
        ]
      },
      {
        "id": "jan27-p3t-08-4",
        "stage": "reason",
        "q": "What can local governments do to prevent popular tourist towns from becoming overcrowded?",
        "question": "What can local governments do to prevent popular tourist towns from becoming overcrowded?",
        "answer": "Timed entry tickets for heritage sites, better off-season cultural events, and promoting lesser-known neighbouring towns all help spread visitor numbers out. Investing tourism revenue back into public transit and waste management also keeps daily life comfortable for local residents.",
        "frame": "分流措施(预约+淡季活动+周边推广) + 收益反哺本地居民",
        "samplePoints": [
          "Timed ticketing and off-peak campaigns to smooth crowds.",
          "Reinvesting visitor revenue into local transit and resident services."
        ]
      },
      {
        "id": "jan27-p3t-08-5",
        "stage": "speculate",
        "q": "How might environmental concerns reshape international tourism over the next twenty years?",
        "question": "How might environmental concerns reshape international tourism over the next twenty years?",
        "answer": "We may see people taking fewer ultra-short weekend flights and opting instead for longer, slower rail trips or regional holidays. Travellers are also likely to look more closely at eco-certified hotels and low-impact outdoor activities rather than purely luxury resorts.",
        "frame": "预测出行方式转向铁路与长停慢游 -> 住宿消费更看重环保认证",
        "samplePoints": [
          "Growth in high-speed rail and longer, less frequent trips.",
          "Higher demand for low-impact, eco-certified accommodation."
        ]
      }
    ]
  },
  {
    "id": "jan27-p3t-09",
    "season": "jan27",
    "topic": "Lifelong Learning & Personal Finance",
    "zh": "终身学习与个人理财",
    "questions": [
      {
        "id": "jan27-p3t-09-1",
        "stage": "describe",
        "q": "What practical skills do most adults wish they had learned earlier in school?",
        "question": "What practical skills do most adults wish they had learned earlier in school?",
        "answer": "Personal budgeting, basic tax and contract literacy, and clear public speaking come up almost every time. Many graduates can solve complex equations yet feel completely lost the first time they have to sign a flat lease or negotiate a salary.",
        "frame": "列出三大高频实用技能 -> 用租房/谈薪对比传统学术知识",
        "samplePoints": [
          "Budgeting, basic taxes, and reading everyday contracts.",
          "Communication, negotiation, and practical stress management."
        ]
      },
      {
        "id": "jan27-p3t-09-2",
        "stage": "reason",
        "q": "Why is lifelong learning becoming more necessary today than it was in previous generations?",
        "question": "Why is lifelong learning becoming more necessary today than it was in previous generations?",
        "answer": "Because tools and industries evolve far too quickly for one university degree to cover a forty-year career. Whether it is data software, new regulations, or AI workflows, updating your skills regularly is the only way to stay adaptable and confident at work.",
        "frame": "点明行业迭代加速 -> 举例说明旧学位不够用 -> 强调适应力",
        "samplePoints": [
          "Rapid technological shifts outpace static university degrees.",
          "Continuous upskilling keeps careers resilient across decades."
        ]
      },
      {
        "id": "jan27-p3t-09-3",
        "stage": "compare",
        "q": "Do you think people learn better from formal courses or from hands-on real-world mistakes?",
        "question": "Do you think people learn better from formal courses or from hands-on real-world mistakes?",
        "answer": "They complement each other really well. Formal courses give you a solid framework so you don't waste months reinventing the wheel, while real-world trial and error turns abstract theory into instincts you never forget.",
        "frame": "指出二者互补 -> 课程搭框架 vs 实践试错内化为直觉",
        "samplePoints": [
          "Formal courses provide structured fundamentals quickly.",
          "Hands-on mistakes deepen judgement and long-term retention."
        ]
      },
      {
        "id": "jan27-p3t-09-4",
        "stage": "reason",
        "q": "Why do cashless payments sometimes make it harder for people to stick to a monthly budget?",
        "question": "Why do cashless payments sometimes make it harder for people to stick to a monthly budget?",
        "answer": "When you hand over physical banknotes, you literally feel your wallet getting thinner. Scanning a QR code or tapping a phone takes half a second and feels almost painless, so dozens of small coffee and delivery charges quietly add up before you check your statement.",
        "frame": "对比现金支付痛感 vs 扫码无痛感 -> 举例小额高频支出累积",
        "samplePoints": [
          "Tapping a phone removes the tangible feel of spending cash.",
          "Small, frictionless purchases accumulate unnoticed each month."
        ]
      },
      {
        "id": "jan27-p3t-09-5",
        "stage": "speculate",
        "q": "How might AI tutors and micro-courses change adult education in the near future?",
        "question": "How might AI tutors and micro-courses change adult education in the near future?",
        "answer": "Busy adults will be able to learn in bite-sized fifteen-minute sessions tailored to their exact gaps, with instant feedback on speaking, writing, or coding. Even so, human teachers and peer study groups will stay vital for motivation and nuanced real-world discussion.",
        "frame": "展望碎片化+个性化即时反馈 -> 补充人类导师与同伴社群的不可替代性",
        "samplePoints": [
          "Personalised bite-sized learning with instant practice feedback.",
          "Human mentors and peer groups remain key for accountability."
        ]
      }
    ]
  }
]

  const PART3_BANK = PART2_CARDS.map(card => ({
    part2Id: card.id,
    topicTitle: card.title,
    zh: card.zh,
    category: card.category,
    categoryZh: card.categoryZh,
    questions: card.part3
  }))

  const PART3_BY_TOPIC = Object.fromEntries(
    PART3_BANK.map(entry => [entry.part2Id, entry])
  )

  return {
    season: 'jan27',
    label: '2027 年 1–4 月',
    categories: CATEGORIES,
    part1: PART1_TOPICS,
    part2: PART2_CARDS,
    part3Topics: PART3_TOPICS,
    part3Bank: PART3_BANK,
    part3ByTopic: PART3_BY_TOPIC
  }
})
