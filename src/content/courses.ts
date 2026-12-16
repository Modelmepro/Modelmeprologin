import { lessonsForCourse, orderedCourses, type LessonMedia } from "../lib/lessonEdits";

export type { LessonMedia };

export type LessonBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; title: string; items: string[] };

export type Lesson = {
  slug: string;
  title: string;
  minutes: number;
  dek: string;
  blocks: LessonBlock[];
  media?: LessonMedia[];
};

export type Course = {
  slug: string;
  number: string;
  title: string;
  kicker: string;
  summary: string;
  lessons: Lesson[];
};

export const courses: Course[] = [
  {
    "slug": "goals",
    "number": "01",
    "title": "Goals",
    "kicker": "What you want",
    "summary": "Create clear goals, practice goal exercises, set big goals on a micro and large scale, and execute them every day.",
    "lessons": [
      {
        "slug": "creating-your-goals",
        "title": "Creating Your Goals",
        "minutes": 4,
        "dek": "A wish is a feeling about the future. A goal is a decision about it.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're creating your goals. Before posing, walking, or networking, you need to know what you want. A wish is a feeling about the future. A goal is a decision about the future. Today, you turn your wishes into decisions."
          },
          {
            "type": "p",
            "text": "A goal is a specific result you choose to work toward, with a clear finish line. \"I want to model\" is a wish. \"I will complete a test shoot and add five new images to my portfolio by March\" is a goal. You know exactly what it is, when it happens, and whether you did it."
          },
          {
            "type": "p",
            "text": "Goals matter in modeling because there's so much noise. Trends, apps, other models' posts, and a hundred things you could be doing. Goals tell you what to say yes to and what to ignore. They also protect your confidence. You'll hear no more often than yes in this industry. When you have your own goals, you have your own scoreboard, and you can win even on days nobody books you."
          },
          {
            "type": "p",
            "text": "Here's how to create a goal in five steps."
          },
          {
            "type": "p",
            "text": "Step one: find your why. Ask yourself why modeling, and why now. Maybe you want to feel confident, travel, express your style, or build a brand. Write it in one sentence. Your why is your fuel on hard days."
          },
          {
            "type": "p",
            "text": "Step two: picture your finish line. Imagine yourself one year from now. What does your portfolio look like? How do you walk into a room? How do you feel when you see your photos? The more detail, the better."
          },
          {
            "type": "p",
            "text": "Step three: write \"I will\" statements. Turn that picture into sentences that start with \"I will.\" Not \"I hope\" or \"I'll try.\" For example: I will post on my modeling account every day. I will master five go-to poses. I will introduce myself confidently at events."
          },
          {
            "type": "p",
            "text": "Step four: make it measurable and give it a date. Ask, \"How will I know I've done this?\" Then add a deadline. \"I will post every day for ninety days, starting Monday.\" Deadlines turn \"someday\" into \"now.\""
          },
          {
            "type": "p",
            "text": "Step five: make sure it's yours. Read each goal and notice how it feels. If it gives you a spark of excitement, keep it. If it feels heavy, like something you think you're supposed to want, cross it out. Goals that belong to you are the ones you'll keep working for."
          },
          {
            "type": "p",
            "text": "Use three kinds of goals together. Result goals are outcomes, like booking your first paid job. Action goals are things you control, like practicing fifteen minutes a day. Growth goals describe who you're becoming, like \"I will become someone who follows through.\" Results show where you're going, actions get you there, and growth changes who you are along the way."
          },
          {
            "type": "p",
            "text": "Keep your goals few, written down, and somewhere you'll see them every day, like your phone's lock screen or your mirror."
          },
          {
            "type": "p",
            "text": "Remember, the fact that you're here, in this program, means you've already set a goal and acted on it. You're not starting from zero. You're getting clearer."
          },
          {
            "type": "p",
            "text": "Your practice: write your why, picture your finish line, and create at least five \"I will\" goals with dates. Label each one as a result, action, or growth goal. Then share a photo that represents the model you're becoming on your Model Me Pro feed, with a caption about your direction."
          }
        ]
      },
      {
        "slug": "goal-exercises",
        "title": "Goal Exercises",
        "minutes": 4,
        "dek": "Five exercises that turn a long list of wants into goals you actually believe in.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're doing goal exercises. You don't get clear about your goals by thinking about them once. You get clear by working through them on paper. Grab a notebook or open a note on your phone. Here are five exercises to complete this week."
          },
          {
            "type": "p",
            "text": "Exercise one: the brain dump. Set a timer for ten minutes and write down everything you want from modeling and your life. Big, small, silly, serious. Don't judge or organize. When the timer ends, keep going for two more minutes. The most honest goals often show up after you think you've run out."
          },
          {
            "type": "p",
            "text": "Exercise two: the spark test. Read your list slowly, one item at a time, and notice how each one feels. If it gives you a rush of excitement, put a star next to it. If it feels heavy or like an obligation, leave it. Your body often knows what you want before your mind admits it. Trust the spark."
          },
          {
            "type": "p",
            "text": "Exercise three: the future letter. Imagine it's one year from now and you've done the work. Write a letter from that future you to the you of today. Describe what you accomplished, which photos you're proudest of, how you feel walking into a room, and what you'd say about the days you almost quit. Keep this letter and read it on hard days."
          },
          {
            "type": "p",
            "text": "Exercise four: the five whys. Choose your most important starred goal and ask, \"Why do I want this?\" Write the answer. Then ask \"why\" about that answer. Do it five times. A goal like \"be featured in a magazine\" might lead to \"I want to prove I can commit to something and believe in myself.\" That deeper reason is your real motivation, and it shows you there are many paths to it."
          },
          {
            "type": "p",
            "text": "Exercise five: the obstacle map. Choose one goal and list everything that could get in your way. Outside obstacles, like no photographer, little time, or no budget. Inside obstacles, like nerves, comparison, or losing motivation after two weeks. Next to each one, write how you'll handle it. No photographer? Weekly phone self-shoots by a window. Comparison? Close the app and look at your own progress. When you've planned for an obstacle, it becomes a speed bump instead of a wall."
          },
          {
            "type": "p",
            "text": "Then add one daily habit: the daily three. Each morning, write three small actions you'll take today toward your goals. Practice poses for ten minutes. Post to your Model Me Pro feed. Send one follow-up message. Check them off at night. Three small actions a day adds up to over a thousand a year."
          },
          {
            "type": "p",
            "text": "Be honest in every exercise. Nobody else has to see what you write. These only work when they're real."
          },
          {
            "type": "p",
            "text": "Repeat these exercises every few months, or whenever you feel stuck. You'll be a different person each time, and you'll learn something new about what you want. Over time, your goal journal becomes a record of how far you've come."
          },
          {
            "type": "p",
            "text": "Your practice: complete one exercise per day this week, and start your daily three. Keep everything in one goal journal. At the end of the week, share a photo on your Model Me Pro feed that captures how it feels to know what you want, with a caption about one thing you learned."
          }
        ]
      },
      {
        "slug": "big-goals-on-a-micro-scale",
        "title": "Big Goals on a Micro Scale",
        "minutes": 4,
        "dek": "Break a big goal into steps small enough to start today.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're setting big goals on a micro scale. Big goals are exciting, but they can feel so huge that you freeze and do nothing. Micro goals fix that. A micro goal is the smallest meaningful action that moves a big goal forward, something you can do today, often in under thirty minutes. Big goals give you direction. Micro goals give you momentum."
          },
          {
            "type": "p",
            "text": "Here's the method. It's called the goal ladder."
          },
          {
            "type": "p",
            "text": "At the top of the ladder, write your big goal. For example: \"I will have a portfolio of ten strong images by the end of the season.\""
          },
          {
            "type": "p",
            "text": "Below it, write your milestones, the medium-sized pieces. Know what belongs in a portfolio. Plan outfits. Get confident posing. Create images through self-shoots and test shoots. Choose the best ten."
          },
          {
            "type": "p",
            "text": "Below each milestone, write weekly goals. \"This week, I'll learn and practice three core poses.\" \"This week, I'll do one natural-light self-shoot.\""
          },
          {
            "type": "p",
            "text": "Then break each weekly goal into daily micro goals. Monday, write down the three poses. Tuesday, practice pose one in the mirror for ten minutes. Wednesday, pose two. Thursday, pose three. Friday, record all three and watch the video once."
          },
          {
            "type": "p",
            "text": "Look at what happened. \"Build a portfolio\" became \"practice one pose for ten minutes today.\" Anyone can do that. And when you do enough small steps in the right order, the big goal takes care of itself."
          },
          {
            "type": "p",
            "text": "Follow these rules for every micro goal. Make it small enough to finish today. Make it specific. Start it with a verb, like practice, post, shoot, send, or record. Make sure it actually moves the big goal forward, not just keeps you busy. And make it something you can check off."
          },
          {
            "type": "p",
            "text": "On low-energy days, use the smallest possible step. Put on your heels. Open your camera. Do one pose. Starting is the hardest part, and once you start, you'll usually keep going. Even if you don't, you've kept your streak alive."
          },
          {
            "type": "p",
            "text": "Track your micro goals on a calendar or checklist. Seeing a chain of completed days is powerful, and you won't want to break it. Celebrate small wins too, like a full week of practice or your first self-shoot. What you celebrate, you repeat."
          },
          {
            "type": "p",
            "text": "You'll miss days. Everyone does. Follow one rule: never miss twice. One missed day is an accident. Two starts a new habit. Get back on the ladder the next day without guilt."
          },
          {
            "type": "p",
            "text": "Keep your big goals big. Let them stretch you. Then make your daily steps so small that nothing can stop you."
          },
          {
            "type": "p",
            "text": "Watch out for busy work. Reorganizing your closet again or researching for hours without reaching out to anyone can feel productive without moving you forward. Ask, \"If I only did this today, would I be closer to my big goal?\" And make sure at least one micro goal each week stretches you a little, because uncomfortable steps create the most growth."
          },
          {
            "type": "p",
            "text": "Your practice: choose your biggest goal and build your goal ladder with milestones, this week's goals, and a micro goal for every day. Check them off daily. At the end of the week, share a photo on your Model Me Pro feed from one micro goal you completed, with a caption about the small step you took toward your big goal."
          }
        ]
      },
      {
        "slug": "big-goals-on-a-large-scale",
        "title": "Big Goals on a Large Scale",
        "minutes": 4,
        "dek": "Your one, three, and five year vision, connected to what you do this week.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're setting big goals on a large scale: your long-term vision for the next one, three, and five years. Small steps keep you moving every day. A large-scale vision makes sure those steps take you somewhere worth going."
          },
          {
            "type": "p",
            "text": "Think of a road trip. One driver has a destination. Another just drives. Both cover the same miles, but only one arrives somewhere meaningful. Your large-scale goals are your destination."
          },
          {
            "type": "p",
            "text": "Start with your five-year vision, because knowing where you're headed makes the nearer steps clearer. Ask yourself: In five years, what does a normal workday look like? What kind of work am I doing, and with whom? How do I feel when I look in the mirror? What am I known for? What does my income look like? Write freely, and let it feel a little out of reach. If it doesn't stretch you, it's probably too safe."
          },
          {
            "type": "p",
            "text": "Then work backward. Ask, \"To be there in five years, where do I need to be in three?\" Maybe that's consistent paid work, a polished social presence, and strong relationships with photographers and industry professionals."
          },
          {
            "type": "p",
            "text": "Then work backward again. \"To be there in three years, where do I need to be in one?\" Maybe that's finishing this program, building a portfolio of ten to fifteen strong images, posting consistently, attending events, and booking your first paid job."
          },
          {
            "type": "p",
            "text": "Now your one-year vision connects to your daily micro goals, and your daily actions connect all the way to your five-year vision."
          },
          {
            "type": "p",
            "text": "Make your vision balanced. Consider six areas: your craft, meaning your modeling skills; your career, meaning bookings and portfolio; your brand, meaning how you're known; your relationships, meaning the people you work with; your finances; and your well-being. A great career that costs you your peace isn't success."
          },
          {
            "type": "p",
            "text": "Divide your one-year vision into four seasons of about three months, each with a theme. Season one: foundation, where you learn, set up your accounts, and start posting daily. Season two: building, where you create images and practice consistently. Season three: connecting, where you network and follow up. Season four: launching, where you pursue opportunities and set next year's vision."
          },
          {
            "type": "p",
            "text": "Most importantly, ask, \"Who do I need to become?\" Picture the woman in your five-year vision. How does she spend her mornings, talk to herself, and handle rejection? Then start acting like her today, in small ways. You become her one choice at a time."
          },
          {
            "type": "p",
            "text": "Keep your vision on one page, and read it every Sunday. Update it every few months as you grow. And be patient. Like a tree, roots grow before anything shows above ground."
          },
          {
            "type": "p",
            "text": "Your starting point isn't your limit. You might work long hours or not know anyone in the industry yet. Many successful models started with less. Write what you'd want if you knew you could get there, and let your plan figure out the how."
          },
          {
            "type": "p",
            "text": "Your practice: write your five-year, three-year, and one-year visions on one page. Then write three things your future self does that you'll start this week. Share a photo of yourself dressed and posed like her on your Model Me Pro feed, with a caption about who you're becoming."
          }
        ]
      },
      {
        "slug": "how-to-execute-your-goals",
        "title": "How to Execute Your Goals",
        "minutes": 3,
        "dek": "Goals fail when the work stops. Systems keep the work going.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're learning how to execute your goals. Most goals don't fail because they were bad goals. They fail because the work stopped. Execution is the bridge between the goal on paper and the result in your life, and it runs on systems, not motivation."
          },
          {
            "type": "p",
            "text": "Motivation comes and goes. If you only work when you feel motivated, you'll only work on good days. Here's the secret: action creates motivation more often than motivation creates action. Start, and let the feeling catch up."
          },
          {
            "type": "p",
            "text": "Here's your execution system in six parts."
          },
          {
            "type": "p",
            "text": "One: schedule it. Put your goal actions on your calendar like appointments. \"Monday, Wednesday, Friday at seven a.m., practice posing for fifteen minutes.\" \"Every day at noon, post to your Model Me Pro feed.\" If it isn't scheduled, \"sometime\" never comes."
          },
          {
            "type": "p",
            "text": "Two: stack it. Attach a new habit to one you already have. \"After I brush my teeth, I'll practice my three core poses.\" \"While my coffee brews, I'll write my daily three.\" The old habit reminds you to do the new one."
          },
          {
            "type": "p",
            "text": "Three: set up your space. Keep your practice heels by the door. Leave your tripod by the window. Tape a walking line on the floor. Put your goals on your lock screen. Make the right actions easy, and make distractions harder by moving time-wasting apps off your home screen."
          },
          {
            "type": "p",
            "text": "Four: track it. Mark every day you complete your goal actions. Track results too, like portfolio images or events attended. Seeing your streak grow keeps you going."
          },
          {
            "type": "p",
            "text": "Five: review weekly. Every Sunday, spend twenty minutes asking: What did I accomplish? What didn't get done, and why? What did I learn? What are my top three priorities next week, and when will I do them?"
          },
          {
            "type": "p",
            "text": "Six: plan for obstacles with if-then statements. If I'm too tired for full practice, then I'll do five minutes. If I have no new photo, then I'll post from my content bank. If I get a rejection, then I'll read my wins list and take one small action anyway. Deciding ahead of time protects you on hard days."
          },
          {
            "type": "p",
            "text": "Choose consistency over intensity. Fifteen minutes every day beats three hours once in a while. Ask, \"Could I do this even on a busy day?\" If not, make it smaller."
          },
          {
            "type": "p",
            "text": "Treat setbacks as information, not judgment. Progress looks like a staircase with flat spots, not a straight line. The only real failure is stopping. And if you learn something that changes your direction, adjust. Adjusting is smart. Quitting because it's hard is different."
          },
          {
            "type": "p",
            "text": "Every time you follow through, you cast a vote for being someone who does what she says. Those votes build a new version of you."
          },
          {
            "type": "p",
            "text": "Your practice: this week, schedule your goal actions, write two habit stacks, change three things in your space, start a tracker, and write five if-then plans. Execute for seven days, then do your first weekly review. Share a photo of your system in action on your Model Me Pro feed, with a caption about your commitment to follow through."
          }
        ]
      }
    ]
  },
  {
    "slug": "focus",
    "number": "02",
    "title": "Focus",
    "kicker": "Where attention goes",
    "summary": "What focus is, why it matters, how to control it, and how it trains your walk, your voice, and your confidence.",
    "lessons": [
      {
        "slug": "what-focus-is",
        "title": "What Focus Is",
        "minutes": 4,
        "dek": "Focus is the ability to direct your attention to one thing, by choice.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're learning what focus is. You've heard \"focus\" your whole life, but very few people stop to understand it. Focus is the ability to direct your attention to one thing and keep it there, by choice."
          },
          {
            "type": "p",
            "text": "Let's break that down. Focus is an ability, which means it's a skill, not a personality trait. If you've ever thought, \"I'm just not a focused person,\" let that go. You're not unfocused. You're untrained, and training is what this course is for."
          },
          {
            "type": "p",
            "text": "Focus is about attention. Think of your attention as a flashlight in a dark room. Wherever you point it, things get bright and clear. Everything else fades. You can only shine it in one place at a time."
          },
          {
            "type": "p",
            "text": "Focus means one thing. Your brain doesn't truly multitask. It switches back and forth, and every switch costs energy and quality. Practicing a pose while checking texts means doing both at a lower level."
          },
          {
            "type": "p",
            "text": "Focus means keeping your attention there. Your mind will wander. That's normal. Focus isn't about never drifting. It's about noticing and coming back."
          },
          {
            "type": "p",
            "text": "And focus is by choice. Your attention will land somewhere no matter what. Either you choose where it goes, or your phone, your worries, and other people's opinions choose for you."
          },
          {
            "type": "p",
            "text": "There are different types of focus. Narrow focus zooms in on one detail, like your hand position or a fixed point at the end of a runway. Broad focus takes in the bigger picture, like the light, the room, and where people are standing. Internal focus points inward at your breath, body, and thoughts. External focus points outward at the photographer, the person you're talking to, or the task. Great models switch between them on purpose."
          },
          {
            "type": "p",
            "text": "Here's an important insight. When people get nervous, their focus gets stuck inward. \"How do I look? What are they thinking?\" That makes them stiff. Confident models shift their focus outward, to the work, the light, and the direction they're given."
          },
          {
            "type": "p",
            "text": "Focus is not stress. The best focus is calm, like a dancer mid-performance. Focus is not perfection or long hours either. Ten focused minutes can be worth an hour of distracted practice."
          },
          {
            "type": "p",
            "text": "Your phone is the biggest focus challenge you'll face. Apps are designed to grab your attention. As a model, your phone is also a tool, so the goal isn't to throw it away. It's to use it on purpose. Post, then put it down. Turn off notifications you don't need."
          },
          {
            "type": "p",
            "text": "Your body and your focus are connected. When you stand tall, plant your feet, and breathe slowly, your mind settles. You're already learning to control your body, and that control is a doorway into controlling your focus."
          },
          {
            "type": "p",
            "text": "Try this exercise, called the single point. Pick one object in the room and keep your attention on it for sixty seconds. When your mind wanders, gently bring it back. That's the same skill you'll use to hold a pose or lock your eyes at the end of a runway."
          },
          {
            "type": "p",
            "text": "Your practice: do the single point exercise every day this week, and turn off three notifications you don't need. During one practice session, put your phone in another room and give it ten minutes of full attention. Share a photo from that session on your Model Me Pro feed, with a caption about how it felt."
          }
        ]
      },
      {
        "slug": "why-focus-matters",
        "title": "Why Focus Matters",
        "minutes": 3,
        "dek": "Where focus goes, energy flows. Whatever you focus on grows.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're talking about why focus matters so much. If you've ever worked hard without getting anywhere, the problem probably wasn't effort. It was focus."
          },
          {
            "type": "p",
            "text": "Picture two models who start this program on the same day. The first practices with her phone in her hand, scrolls other models' accounts after every post, and spends events worrying about how she looks. She's always busy and always tired. The second practices for fifteen minutes with her phone in another room, posts and closes the app, and goes to events with one goal: three real conversations. Six months later, the second model has a strong portfolio, real connections, and confidence. Same start. Different focus."
          },
          {
            "type": "p",
            "text": "Here's why focus matters."
          },
          {
            "type": "p",
            "text": "Focus multiplies your time. Everyone gets twenty-four hours. Focus decides how much value you get from them. Ten focused minutes beat an hour of distracted effort."
          },
          {
            "type": "p",
            "text": "Focus builds skills. Your brain learns what you pay attention to. When you focus closely on your angles, your weight shift, or your expression, your brain builds those patterns. Without attention, repetition doesn't stick."
          },
          {
            "type": "p",
            "text": "Focus protects your energy. Every time you switch tasks, your brain spends energy reloading. Switching all day leaves you drained without much done. Doing one thing at a time leaves you with energy for what matters."
          },
          {
            "type": "p",
            "text": "Focus shows on camera. When you're fully present, your eyes come alive and your expression looks intentional. Photographers call it presence. When your mind is elsewhere, the camera sees that too."
          },
          {
            "type": "p",
            "text": "Focus makes people feel valued. When you give someone your full attention, they feel respected. In an industry built on relationships, that's how people remember you."
          },
          {
            "type": "p",
            "text": "Focus moves your goals forward. Where focus goes, energy flows. Whatever you focus on grows, whether that's your skills, your progress, or your insecurity. Choosing your focus is choosing what grows."
          },
          {
            "type": "p",
            "text": "Focus protects your peace. Comparison, comments, and worry can take over your attention. Focus gives you a way to bring your mind back to your own progress and your next step."
          },
          {
            "type": "p",
            "text": "Think about the cost of distraction. Two hours a day of aimless scrolling adds up to over seven hundred hours a year. Imagine even a portion of that going into practice, self-shoots, and networking."
          },
          {
            "type": "p",
            "text": "And here's the encouraging part: focus levels the playing field. You don't need the most money or connections. A model who focuses consistently can grow past people who started far ahead. Focus is free. It just requires choosing."
          },
          {
            "type": "p",
            "text": "Try the attention audit. For one day, write down every hour where your attention went. Check your phone's screen time at night. Don't judge it. Just notice. Awareness is the first step to change."
          },
          {
            "type": "p",
            "text": "Your practice: do the attention audit for one day this week. Then choose one change, like putting your phone away during practice or conversations, and keep it all week. Share a photo from a fully focused moment on your Model Me Pro feed, with a caption about something your audit showed you."
          }
        ]
      },
      {
        "slug": "gaining-control-of-your-focus",
        "title": "Gaining Control of Your Focus",
        "minutes": 4,
        "dek": "Choose, notice, return. The three skills of controlled attention.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're gaining control of your focus. Control doesn't mean your mind never wanders. Everyone's mind wanders all day long. Control means three skills: choose, notice, and return."
          },
          {
            "type": "p",
            "text": "Choose. Every focused moment starts with a clear choice. Not \"I'll practice,\" but \"For ten minutes, I'm focusing on keeping my weight on my back leg.\" Before any task, finish this sentence: \"Right now, my focus is.\" The more specific your target, the easier it is to stay on it."
          },
          {
            "type": "p",
            "text": "Notice. Your focus will drift. The skill is catching it quickly. At first, you might notice after five minutes. With practice, you'll notice after seconds. And here's the key: the moment you notice is a success, not a failure. Every notice strengthens your focus."
          },
          {
            "type": "p",
            "text": "Return. When you catch yourself drifting, come back calmly. No scolding. \"Back to the pose.\" \"Back to the conversation.\" Gentle returns teach your brain that coming back is easy."
          },
          {
            "type": "p",
            "text": "Here are techniques that make this easier."
          },
          {
            "type": "p",
            "text": "The focus timer. Set a timer for ten to fifteen minutes and do only one task. Then take a three to five minute break. Short rounds feel manageable and build focus over time."
          },
          {
            "type": "p",
            "text": "The distraction notepad. When a thought pops up, like \"I need to reply to that message,\" write it down and return to your task. Your brain relaxes because it knows the thought is saved."
          },
          {
            "type": "p",
            "text": "Remove distractions first. Before a session, put your phone in another room, close extra apps, and clear your space. The easiest distraction to resist is the one that isn't there."
          },
          {
            "type": "p",
            "text": "Breath focus. Breathe in for four counts, hold for four, and breathe out for six. Keep your attention on your breath and return when you drift. Two to five minutes a day trains your focus and calms your nerves before shoots and castings."
          },
          {
            "type": "p",
            "text": "Single-tasking. One thing at a time, even in daily life. Eat breakfast without your phone. Watch one show without scrolling. Everyday practice makes focus easier when it counts."
          },
          {
            "type": "p",
            "text": "The focus warm-up. Before practice, a shoot, or a casting: three slow breaths, roll your shoulders back, plant your feet, and say your focus sentence."
          },
          {
            "type": "p",
            "text": "The attention reset. When your focus scatters on set or at an event, pause, take one breath, feel your feet on the ground, notice three things you can see, and choose your focus again. It takes ten seconds."
          },
          {
            "type": "p",
            "text": "Use these in real situations. At a shoot, pick one focus per set of photos, like your hands, then your expression, then your angles. At a casting, use waiting time for breath focus instead of comparison. On the runway, lock onto your point and your line."
          },
          {
            "type": "p",
            "text": "Support your focus with sleep, movement, water, and breaks. A tired brain can't focus well. And on days when focus feels impossible, lower the bar to five minutes. Some focus always beats none."
          },
          {
            "type": "p",
            "text": "Your practice: do one focus timer session every day this week on a modeling skill, with a distraction notepad nearby. Practice breath focus each morning. Before one important moment, use the full focus warm-up. Share a photo or clip from a focus session on your Model Me Pro feed, with a caption about the technique that helped most."
          }
        ]
      },
      {
        "slug": "training-your-body-to-walk-and-talk",
        "title": "Training Your Body to Walk and Talk",
        "minutes": 4,
        "dek": "Your walk and your voice are habits. Focus is how you rewrite them.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're using focus to train your body to walk and talk the way you want. Your walk and your voice aren't fixed parts of who you are. They're habits built by repetition, and habits can be rewritten with focus. Here's the four-stage process."
          },
          {
            "type": "p",
            "text": "Stage one: awareness. You can't change what you don't notice. Record yourself walking naturally, from the front and the side. Watch your posture, head, eyes, stride, arms, and tempo. Then record yourself talking for one minute about anything. Listen for your pace, volume, filler words like \"um\" and \"like,\" and whether your sentences rise at the end like questions. Write down what you notice, honestly but kindly."
          },
          {
            "type": "p",
            "text": "Stage two: decision. Picture the confident model you're becoming. How does she walk? Maybe shoulders back, eyes forward, steady tempo. How does she speak? Maybe calm pace, clear voice, firm sentence endings, and pauses instead of filler words. Write a specific description. Then choose only one or two changes to start with. Focus works best on one thing at a time."
          },
          {
            "type": "p",
            "text": "Stage three: focused practice. This is where change happens. Set a ten-minute focus timer. If your change is keeping your shoulders back, walk back and forth with your attention only on your shoulders. When they round forward, notice and correct. If your change is replacing \"um\" with a pause, talk about a simple topic and catch each \"um\" before it comes out, pausing instead. Record yourself and count your filler words each day. Watch the number drop."
          },
          {
            "type": "p",
            "text": "Practice slowly at first. Slowing down gives your brain time to make the correct movement. Keep sessions short and daily. Ten minutes every day changes habits faster than one long session a week. When one change feels natural, add the next."
          },
          {
            "type": "p",
            "text": "Stage four: automation. With enough repetition, the new habit runs on its own. You'll walk into a room and realize your shoulders are already back. Speed this up by practicing in real life: walk with your new posture through the store, and use your new speaking habits when you order coffee."
          },
          {
            "type": "p",
            "text": "When it's time to perform, on the runway, in a casting, or on camera, don't think about ten things. Choose one cue. \"Tall.\" \"Eyes forward.\" \"Slow and pause.\" Trust your practice to handle the rest."
          },
          {
            "type": "p",
            "text": "Here are quick drills. The mirror walk: walk toward a mirror focusing on one thing. The line walk: walk a tape line with your eyes forward. The metronome walk: one step per beat for a steady tempo. The one-minute talk: speak on a topic and count filler words. The walk and talk: walk across a room while introducing yourself."
          },
          {
            "type": "p",
            "text": "Your inner state shows in your body. Nerves make steps shorter and voices faster. Use three slow breaths before important moments. And it works both ways: walking tall and speaking slowly actually helps you feel more confident."
          },
          {
            "type": "p",
            "text": "Your practice: record your walk and a one-minute talk. Choose one change for each and practice with a ten-minute focus timer every day this week. Then record again and compare. Share a clip of your new walk or introduction on your Model Me Pro feed, with a caption about the change you're practicing."
          }
        ]
      },
      {
        "slug": "focus-and-confidence",
        "title": "Focus and Confidence",
        "minutes": 4,
        "dek": "Confidence is self-trust built from evidence. Focus creates the evidence.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're talking about how focus builds confidence. Confidence isn't something you're born with or without. It's self-trust: the quiet belief that says, \"I can handle this.\" Self-trust grows from evidence, and focus is what creates the evidence."
          },
          {
            "type": "p",
            "text": "Here are five ways focus builds confidence."
          },
          {
            "type": "p",
            "text": "One: focus builds competence. Focused practice builds skill, and skill makes you feel prepared. Walking into a shoot after weeks of focused posing practice feels completely different from walking in unprepared. That readiness is confidence."
          },
          {
            "type": "p",
            "text": "Two: focus moves your attention away from self-doubt. Insecurity usually sounds like inward worry. \"Do I look okay? Are they judging me?\" Your brain can only hold so much at once. When you point your focus outward, at the light, the photographer's direction, or the person you're talking to, self-doubt loses room. Confident models aren't thinking about themselves. They're thinking about the work."
          },
          {
            "type": "p",
            "text": "Three: focus keeps you in the present. Worry lives in the past and future. \"Remember that rejection?\" \"What if this goes wrong?\" Right now, you're just standing in front of a camera or saying hello. The present is manageable. Use the attention reset: pause, breathe, feel your feet, notice three things you can see, and choose your focus."
          },
          {
            "type": "p",
            "text": "Four: focus helps you keep promises to yourself. Every practice session and every daily post on your Model Me Pro feed is a promise kept. Kept promises build self-trust. Thirty days of them builds confidence. Ninety days builds a new identity."
          },
          {
            "type": "p",
            "text": "Five: focus helps you see your growth. Most people only look at how far they have to go. Compare your first posing photos to your latest ones. Listen to your first on-camera introduction next to your newest. Keep a wins list, and add to it often: a week of practice, a compliment from a photographer, a conversation you were proud of."
          },
          {
            "type": "p",
            "text": "Use focus in real situations. Before a shoot or casting, do your focus warm-up and remind yourself of one thing you've practiced and know you can do. On set, focus outward on light, direction, and poses. On the runway, focus on your line and your point, not the audience. At events, focus on the person in front of you. On camera, focus on your message."
          },
          {
            "type": "p",
            "text": "Watch out for comparison. Social media shows you other people's highlights next to your behind-the-scenes. When you notice yourself comparing, bring your focus back to your own progress. Instead of comparing, study: \"What can I learn from this?\" Then return to your own work."
          },
          {
            "type": "p",
            "text": "When rejection comes, focus on what you controlled. Did you prepare and show up professionally? Then you did your part. Many casting decisions have nothing to do with you. Then focus forward on the next step."
          },
          {
            "type": "p",
            "text": "It's okay to borrow confidence at first. Stand tall, speak clearly, and act confident before you feel it. The feeling catches up with the action."
          },
          {
            "type": "p",
            "text": "Your practice: start your wins list today with at least ten wins. Each morning this week, stand tall, take three breaths, and read three wins. Whenever self-doubt appears, shift your focus outward to your task. Share a confident photo on your Model Me Pro feed, with a caption about a win you're proud of."
          }
        ]
      }
    ]
  },
  {
    "slug": "self-work",
    "number": "03",
    "title": "Self work",
    "kicker": "The work no one sees",
    "summary": "Every course here relies on self work. You have already done the hardest part by starting.",
    "lessons": [
      {
        "slug": "what-self-work-is",
        "title": "What Self Work Is",
        "minutes": 4,
        "dek": "We give you the map. You walk the path. That walking is self work.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're talking about self work, and why this entire program depends on it. You joined Model Me Pro to learn posing, runway, networking, on-camera presence, and portfolio building. We'll teach you all of it. But no course or coach can do the work for you. We give you the map. You walk the path. That walking is self work."
          },
          {
            "type": "p",
            "text": "Self work is the intentional effort you put into growing your skills, habits, mindset, and character. It's the private practice that happens when nobody is watching."
          },
          {
            "type": "p",
            "text": "Look at how every course here depends on it. We teach goal-setting, but only you can decide what you want and keep working toward it. We teach focus techniques, but only you can put your phone down. We teach angles and weight shifts, but only you can practice in the mirror until they feel natural. We teach the runway line, but only you can walk it in heels night after night. We teach networking, but only you can introduce yourself to a stranger and send the follow-up. We teach on-camera presence, but only you can record yourself and try again. Every course has two parts: the teaching and the doing. The doing is where the results come from."
          },
          {
            "type": "p",
            "text": "That's not pressure. It's power. Your success doesn't depend on luck or being discovered. It depends on your willingness to do the work, and that's completely in your control."
          },
          {
            "type": "p",
            "text": "Self work covers four areas."
          },
          {
            "type": "p",
            "text": "Skill work: practicing poses, walking, speaking on camera, styling, and creating content. This is the work you can see in your photos."
          },
          {
            "type": "p",
            "text": "Habit work: sleep, nutrition, movement, screen time, routines, and time management. A rested, organized model shows up ready. A chaotic one shows up rushed."
          },
          {
            "type": "p",
            "text": "Mindset work: how you talk to yourself, handle rejection, and face fear and doubt. Your mindset shapes everything else. If you believe you can grow, you'll practice."
          },
          {
            "type": "p",
            "text": "Character work: honesty, reliability, kindness, and professionalism. Talent gets you in the door. Character keeps you in the room."
          },
          {
            "type": "p",
            "text": "Let's clear up some myths. Self work isn't only for people who are broken. It's for anyone who wants to grow, including the most successful people in every field. It doesn't have to be dramatic. Ten minutes a day changes more than one big effort once a month. You don't need to feel motivated first. Motivation often shows up after you start. It isn't selfish. When you grow, everyone around you benefits. And it isn't about being harsh with yourself. Real self work is honest and kind."
          },
          {
            "type": "p",
            "text": "Everyday self work looks like watching a lesson and doing the practice. Posing for ten minutes. Walking your tape line. Posting to your Model Me Pro feed on a busy day. Writing in your journal. Going to bed on time. Replacing a harsh thought with a fair one. Small bricks, laid every day, build something strong."
          },
          {
            "type": "p",
            "text": "If it feels like a lot, choose one area and one small action, and do it every day for a week. Then add another."
          },
          {
            "type": "p",
            "text": "Your practice: write the four areas of self work in your journal. Under each, write one thing you already do well and one thing to improve. Pick one daily action and do it for seven days. Share a photo of your self work in progress on your Model Me Pro feed, with a caption about what you've committed to."
          }
        ]
      },
      {
        "slug": "you-are-already-halfway-there",
        "title": "You Are Already Halfway There",
        "minutes": 4,
        "dek": "The hardest part of any journey is the beginning, and you have already done it.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we want you to hear something clearly: you are already halfway there. You might think, \"I'm just getting started. I haven't booked anything. I still get nervous.\" But the hardest part of any journey isn't the middle or the end. It's the beginning, and you've already done it."
          },
          {
            "type": "p",
            "text": "Think about how you got here. Maybe modeling was a dream for years. Maybe someone told you that you should try it. For a long time, it may have stayed just a thought. You probably had doubts. Am I pretty enough? Confident enough? Ready enough? What will people think? What will it cost?"
          },
          {
            "type": "p",
            "text": "And despite all of that, you acted. You researched. You found Model Me Pro. You made a decision, invested in yourself, and committed. Every one of those steps was self work. Wanting more for yourself was self work. Facing your doubts was self work. Choosing to invest in yourself was self work. Showing up to this lesson is self work."
          },
          {
            "type": "p",
            "text": "Here's why that matters. Most people never get this far. They say \"someday\" and wait for the perfect time, body, budget, or confidence. That time never comes. You crossed the line from dreaming to doing. That's the hardest shift a person can make."
          },
          {
            "type": "p",
            "text": "There's a reason starting is so hard. In science, it's called inertia. Something at rest tends to stay at rest. It takes a big push to get moving. But once you're moving, it takes much less energy to keep going. You've already made that big push. Now every lesson, every practice session, and every post builds momentum."
          },
          {
            "type": "p",
            "text": "Let's be honest about the second half. It's continuing: practicing, posting to your Model Me Pro feed every day, networking, recording yourself, building your portfolio, through exciting days and boring ones. It isn't always easy. But it's easier than the first half, because you're not starting from zero, you're not alone, and you already have proof that you can do hard things."
          },
          {
            "type": "p",
            "text": "Look at the qualities you've already shown. Courage, because you faced your fears. Commitment, because you said yes and showed up. Self-belief, because you decided you were worth investing in. Willingness to learn, because you chose to be a beginner. These are exactly the qualities you'll need to succeed in modeling. You don't need to find them. You already have them."
          },
          {
            "type": "p",
            "text": "Make a habit of looking back, not just forward. Most people only measure how far they still have to go, and they always feel behind. When you notice how far you've come, you feel capable, and that feeling fuels more progress."
          },
          {
            "type": "p",
            "text": "Doubt will show up, maybe after a rejection or a slow week. When it does, ask yourself: \"What would the version of me who started this be proud of?\" She was brave enough to begin. Honor her by continuing. And on hard days, do something small, five minutes of practice or one post, to keep your momentum alive."
          },
          {
            "type": "p",
            "text": "Your practice: write a letter in your journal called \"How I Got Here.\" Describe when you first thought about modeling, your doubts, the decision you made, and every step that brought you here. Give yourself credit for each one. Share a photo that represents your journey on your Model Me Pro feed, with a caption about one step you're proud of."
          }
        ]
      },
      {
        "slug": "what-it-takes-to-invest-in-yourself",
        "title": "What It Takes to Invest in Yourself",
        "minutes": 3,
        "dek": "Time, energy, discomfort, consistency, and belief. And what you get back.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're being honest about what it takes to invest in yourself, and why it's worth every bit."
          },
          {
            "type": "p",
            "text": "An investment means putting something valuable in now to get something more valuable later. Investing in yourself works the same way, with one big difference: nobody can ever take it away. Money can be lost. Things can break. Your skills, confidence, habits, and character stay with you forever."
          },
          {
            "type": "p",
            "text": "Here's what the investment really takes."
          },
          {
            "type": "p",
            "text": "Time. Growth has no shortcut. To make real progress here, plan on thirty to sixty minutes a day of self work: lessons, practice, self-shoots, posting, journaling, or networking. That sounds like a lot until you look at where your time goes now. Many people spend hours a day scrolling. You don't always need more time. Sometimes you just need to choose differently."
          },
          {
            "type": "p",
            "text": "Energy. Focused practice, walking in heels, and facing fears all take physical and emotional energy. That's why sleep, food, movement, and rest are part of the investment. Protect your energy so you have more to give."
          },
          {
            "type": "p",
            "text": "Discomfort. This is the investment people avoid most, and it creates the most growth. Watching yourself on video. Introducing yourself to a stranger. Posting a photo you're unsure about. Hearing no at a casting. Growth lives on the other side of discomfort. And discomfort shrinks with practice. The tenth introduction is easier than the first."
          },
          {
            "type": "p",
            "text": "Consistency. Anyone can be excited for a week. Transformation comes from showing up for months, especially on ordinary days when nothing exciting is happening. Posting once is easy. Posting every day for ninety days builds your presence, your skills, and your discipline."
          },
          {
            "type": "p",
            "text": "Belief. To invest in yourself, you have to believe you're worth it. Not because you're perfect, but because you're capable of growth. Every time you act on that belief, it gets stronger."
          },
          {
            "type": "p",
            "text": "Now look at the return."
          },
          {
            "type": "p",
            "text": "Skill: you'll pose, walk, speak, and present yourself like a professional. Confidence: real self-trust built from evidence. Opportunity: preparation attracts photographers, brands, and industry professionals. Resilience: every hard thing you get through makes the next one easier. Identity: you become someone who follows through and grows. That's the most valuable return of all."
          },
          {
            "type": "p",
            "text": "Here's a confidence boost. The amount you invest in yourself is a statement of how much you believe in your future. Most people wait for someone else to believe in them first. You decided to believe in yourself first and prove it with action. Look at what you've already invested: the time, the energy, the discomfort, the courage to start. All of it counts."
          },
          {
            "type": "p",
            "text": "Make your investment sustainable. Start with what you can keep up. Schedule your self work like appointments. Protect your energy. Celebrate progress. Remember your why. And connect with other models in the program who are investing in themselves too."
          },
          {
            "type": "p",
            "text": "Your practice: in your journal, list everything you've already invested in this journey, then list the returns you want. Decide how many minutes a day you'll commit, and schedule it for the next week. Share a photo that represents your investment on your Model Me Pro feed, with a caption about why you're worth it."
          }
        ]
      },
      {
        "slug": "committing-to-a-newer-version-of-yourself",
        "title": "Committing to a Newer Version of Yourself",
        "minutes": 4,
        "dek": "Change starts with identity. Commit to who you are becoming.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're committing to a newer version of yourself. Not someone fake or completely different, but a stronger, more confident version of who you already are."
          },
          {
            "type": "p",
            "text": "Change starts deeper than results. Your identity shapes your habits, your habits shape your actions, and your actions shape your results. Two models want to post every day. One thinks, \"I'm trying to post daily.\" The other thinks, \"I'm a professional model who shows up every day.\" The second one is still posting six months later, because her actions come from who she is."
          },
          {
            "type": "p",
            "text": "So who is the newer version of you? You can't commit to someone you can't picture. Answer these in your journal. How does she walk into a room? How does she talk to herself in the mirror and after a rejection? What are her daily habits? How do photographers and other models describe her after working with her? What does she do when she's nervous? What does she do when she doesn't feel like doing the work?"
          },
          {
            "type": "p",
            "text": "Write a clear description. Focus on character, habits, and beliefs, not just looks or followers. For example: \"She walks in with her shoulders back and a calm smile. She practices every day and keeps her promises. She's known as reliable and kind. She handles rejection with grace and keeps going.\""
          },
          {
            "type": "p",
            "text": "Commitment is a decision, not a feeling. Feelings come and go. Commitment means doing the work whether you feel like it or not. Here's how to make it real."
          },
          {
            "type": "p",
            "text": "Write a commitment statement in the present tense. \"I am committed to becoming the newest version of myself. I show up for my growth every day, I keep my promises, and I keep going when it's hard.\" Read it out loud, sign it, and date it."
          },
          {
            "type": "p",
            "text": "Act like her today. Don't wait until you've arrived. If she walks tall, walk tall now. If she practices every morning, practice tomorrow morning. Every action is a vote for who you're becoming. Enough votes, and it stops being an act."
          },
          {
            "type": "p",
            "text": "Let go of old stories. \"I'm shy.\" \"I'm not photogenic.\" \"I always quit.\" When they show up, answer them: \"I'm becoming more confident every day.\" The old version of you doesn't get to make your decisions anymore."
          },
          {
            "type": "p",
            "text": "Expect resistance. Excuses, procrastination, and doubt are normal when you're doing something new. Name it, \"This is resistance,\" and take the smallest possible step."
          },
          {
            "type": "p",
            "text": "Build a supportive environment. Keep your commitment statement visible, set up your practice space, follow accounts that inspire you, and spend time with people who encourage your growth."
          },
          {
            "type": "p",
            "text": "On hard days, lower the bar, but don't drop it. Five minutes of practice. One post from your content bank. Keeping your commitment in a small way proves it's real."
          },
          {
            "type": "p",
            "text": "Keeping commitments builds a deep confidence that rejection can't take away: \"I said I would, and I did.\" And if you slip, don't spiral. Recommit. Recommitting is part of commitment."
          },
          {
            "type": "p",
            "text": "Your practice: write a detailed description of your newer self and your signed commitment statement. Choose three things she does and start them this week. Each night, write one way you acted like her. Share a photo of yourself as her on your Model Me Pro feed, with a caption about who you're committing to become."
          }
        ]
      },
      {
        "slug": "self-work-every-day",
        "title": "Self Work Every Day",
        "minutes": 4,
        "dek": "A simple daily routine that turns self work into a habit.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're building self work into every day. Big breakthroughs are exciting, but lasting change comes from small, daily self work. Today, you'll create a simple routine you can keep for the rest of this program and beyond."
          },
          {
            "type": "p",
            "text": "Here's a daily self work routine in three parts: morning, practice, and evening. It takes thirty to sixty minutes total."
          },
          {
            "type": "p",
            "text": "Morning, five to ten minutes. Before you pick up your phone, take three slow breaths. Stand tall in front of the mirror, shoulders back, feet planted. Read your commitment statement or your goals. Write your daily three, the three small actions you'll take today. Starting your day with intention means you choose your focus before the world chooses it for you."
          },
          {
            "type": "p",
            "text": "Practice, fifteen to thirty minutes. Choose one skill and give it focused attention. Posing in the mirror. Walking your tape line. Recording a one-minute introduction. A natural-light self-shoot. Put your phone in another room, set a timer, and focus on one thing. Rotate skills through the week so you grow everywhere."
          },
          {
            "type": "p",
            "text": "Show up on your feed. Post your daily photo to your Model Me Pro feed. This isn't just a requirement. It's a daily promise kept, and it builds your portfolio, your discipline, and your comfort sharing your work."
          },
          {
            "type": "p",
            "text": "Here's why that matters beyond this program. Posting on our private platform is your practice stage. Every day, you're learning to plan a shot, choose your best photo, edit it consistently, and write a confident caption, in a safe space with our coaching and community behind you. These are the exact skills every public platform rewards. By the time you launch your new public Instagram at the end of the program, posting daily won't feel scary or new. It will feel like something you've already done hundreds of times, because you have."
          },
          {
            "type": "p",
            "text": "Evening, five to ten minutes. Write in your journal. What did I do today? What went well? What did I learn? Add at least one item to your wins list. Then put your phone away and rest. Sleep is self work too."
          },
          {
            "type": "p",
            "text": "Once a week, do a bigger check-in. Look at your progress, compare your newest photos and clips to older ones, update your goals, and plan the week ahead. Celebrate how far you've come."
          },
          {
            "type": "p",
            "text": "Here's what makes a routine last."
          },
          {
            "type": "p",
            "text": "Keep it realistic. Start with what you can do on a busy day, and build from there."
          },
          {
            "type": "p",
            "text": "Attach it to existing habits. After brushing your teeth, practice. While your coffee brews, write your daily three."
          },
          {
            "type": "p",
            "text": "Prepare the night before. Lay out your outfit for tomorrow's self-shoot. Set up your tripod. Charge your phone."
          },
          {
            "type": "p",
            "text": "Have a minimum version for hard days. Five minutes of practice, one post, one journal sentence. The minimum keeps your streak alive."
          },
          {
            "type": "p",
            "text": "Never miss twice. One missed day is normal. Get right back on the next day without guilt."
          },
          {
            "type": "p",
            "text": "Now, a confidence boost. Think about how much self work you're already doing. You're learning, practicing, posting, and growing, while living your full life. That takes real discipline. Every day you follow this routine, you're proving that you're serious about yourself. Thirty days of it will change how you see yourself. Ninety days will change who you are."
          },
          {
            "type": "p",
            "text": "Remember, self work isn't about being perfect. It's about showing up, again and again, with kindness and commitment. Every routine you complete is another brick in the newer version of you."
          },
          {
            "type": "p",
            "text": "Your practice: write your personal daily routine with morning, practice, posting, and evening steps, plus a minimum version for hard days. Follow it for seven days and track each one. At the end of the week, share a photo from your routine on your Model Me Pro feed, with a caption about how it felt to show up every day."
          }
        ]
      }
    ]
  },
  {
    "slug": "posing",
    "number": "04",
    "title": "Posing",
    "kicker": "The shape of a picture",
    "summary": "Weight, balance, hands, eyes, light, three go-to poses, and how to shine in a group frame.",
    "lessons": [
      {
        "slug": "where-the-weight-sits",
        "title": "Where the Weight Sits",
        "minutes": 3,
        "dek": "Where the weight sits decides how every outfit looks.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're learning where the weight sits, how to balance, and how to get your best look no matter what you're wearing. When a pose looks awkward, the problem usually isn't your face or arms. It's your weight."
          },
          {
            "type": "p",
            "text": "When weight is spread evenly across both feet, your body looks flat, square, and stiff. Shift it, and everything changes. Your hips tilt, your shoulders angle, and you look relaxed."
          },
          {
            "type": "p",
            "text": "Rule one: weight on your back leg. Your back leg is the one farther from the camera. Let it hold most of your weight. Soften your front knee, and point your front toe toward the camera. This creates a gentle curve through your body and makes your legs look longer."
          },
          {
            "type": "p",
            "text": "Rule two: angle your body. Don't face the camera square. Turn your body about forty-five degrees, then bring your face back toward the lens. Photographers agree that angles are almost always more flattering than straight lines. Check yourself for angles: a bent knee, a bent elbow, a shifted hip. If everything is straight, add an angle."
          },
          {
            "type": "p",
            "text": "Rule three: posture. Stand tall, as if a string is pulling the top of your head up. Roll your shoulders back and down, away from your ears. Lengthen your neck. Good posture instantly looks taller, more confident, and more professional in every outfit."
          },
          {
            "type": "p",
            "text": "Rule four: balance. Keep your core lightly engaged, like you're about to laugh. Stay centered over your back foot, not tipping onto your toes. Breathe out right before the photo so your shoulders drop. A balanced body looks effortless."
          },
          {
            "type": "p",
            "text": "Now let's adjust for clothing."
          },
          {
            "type": "p",
            "text": "Fitted clothes: turn forty-five degrees and lean into your back leg to show your shape."
          },
          {
            "type": "p",
            "text": "Loose or flowy clothes: create shape with movement. Step, turn, or let the fabric swing. Place a hand lightly at your waist to show your body under the fabric."
          },
          {
            "type": "p",
            "text": "Pants and shorts: cross your front leg slightly in front of your back leg for a long line from hip to toe."
          },
          {
            "type": "p",
            "text": "Long dresses: point your front toe, stand tall, and let the fabric fall."
          },
          {
            "type": "p",
            "text": "Activewear: wider stances and a strong shoulder look athletic and powerful."
          },
          {
            "type": "p",
            "text": "Heels: heels push your weight forward, so sit back into your back leg and keep your knees soft."
          },
          {
            "type": "p",
            "text": "Sitting: sit on the front edge of the seat, keep your back long, shift onto one hip, and angle your knees to the side."
          },
          {
            "type": "p",
            "text": "Here's a professional tip: don't jump straight into big poses. Warm up first. Move, shift your weight, roll your shoulders, and laugh a little. Photographers often say the first few minutes are for getting comfortable, and the best shots come after you relax."
          },
          {
            "type": "p",
            "text": "Before every photo, set your foundation: weight back, front knee soft, body angled, posture tall, breathe out."
          },
          {
            "type": "p",
            "text": "Your practice: in front of a full-length mirror, try three outfits. For each one, set your weight, find your balance, and adjust for the clothing. Take a photo of your best stance in each, and share your favorite on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "hands-eyes-and-last-adjustment",
        "title": "Hands Eyes and Last Adjustment",
        "minutes": 3,
        "dek": "Hands, shoulders, eyes, and the check you run before every shot.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're working on the details that turn a good pose into a great one: your hands, shoulders, eyes, and the last adjustment before the photo."
          },
          {
            "type": "p",
            "text": "Let's start with hands. The question photographers hear most from nervous subjects is, \"What do I do with my hands?\" Here are the rules."
          },
          {
            "type": "p",
            "text": "Keep them soft. No fists, and no flat, stiff hands. Let your fingers relax with a little space between them, as if you're holding something delicate. Some photographers call these ballet hands."
          },
          {
            "type": "p",
            "text": "Show the side of your hand. When your palm or the back of your hand faces the camera, it looks big and flat. Turn it so the camera sees the edge."
          },
          {
            "type": "p",
            "text": "Use a light touch. Touch your face, hair, or clothes with just your fingertips. Never press or grab."
          },
          {
            "type": "p",
            "text": "Give your hands a job. Touch your collar, rest fingertips on your hip, hold your jacket edge, or slip a thumb into a pocket. Hands with a purpose look natural."
          },
          {
            "type": "p",
            "text": "Next, shoulders. Nerves make shoulders rise toward your ears, and the camera sees it right away. Before every shot, roll them back and drop them down. For a softer look, drop the shoulder nearest the camera slightly. For a stronger look, angle one shoulder toward the camera and turn your chin toward it."
          },
          {
            "type": "p",
            "text": "Now your chin and jawline. Here's a trick photographers use constantly: push your chin slightly forward, toward the camera, then tilt it slightly down. It feels strange, but on camera, it sharpens your jawline and removes softness under your chin."
          },
          {
            "type": "p",
            "text": "Then your eyes. Your eyes carry the emotion. Look into the lens itself, not the screen. Practice smiling with your eyes by gently narrowing your lower lids, the way they move in a real smile, while thinking of something that makes you feel confident. You can also look slightly off camera for an editorial feel, or softly down for a calm, romantic one. Wherever you look, look with purpose."
          },
          {
            "type": "p",
            "text": "If you blink a lot in photos, close your eyes gently and open them right before the shot."
          },
          {
            "type": "p",
            "text": "Relax your mouth too. A clenched jaw looks tense. Let your lips part slightly, and keep your face soft."
          },
          {
            "type": "p",
            "text": "Now, the last adjustment. Professionals run a quick check before every shot, from bottom to top. Weight on your back leg. Front knee soft. Shoulders down and back. Neck long. Chin forward and slightly down. Hands soft and doing something. Lips relaxed. Eyes alive. Breathe out."
          },
          {
            "type": "p",
            "text": "That final breath out is the secret. It drops your shoulders and relaxes your face, so you look natural instead of frozen."
          },
          {
            "type": "p",
            "text": "Between shots, keep making tiny changes. Move a finger, tilt your head, shift your eyes, lift your chin. Small changes give the photographer variety and keep you looking alive."
          },
          {
            "type": "p",
            "text": "Your practice: in front of a mirror, try five hand positions, two shoulder positions, and three eye directions. Use the chin trick and run the last adjustment check before each photo. Share your favorite close-up showing soft hands and strong eyes on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "the-bright-side",
        "title": "The Bright Side",
        "minutes": 4,
        "dek": "Find the light, use shadows on purpose, and get the right angle.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're finding the bright side: how to use light and shadows to get the right angle every time. Posing isn't only about your body. It's about how your body meets the light. The same pose can look amazing in one spot and flat in another."
          },
          {
            "type": "p",
            "text": "Habit one: find the light. Every time you step into a new spot, ask where the light is coming from. A window, the sun, a lamp, a ring light, or the photographer's flash. Once you know, you know where to point your face."
          },
          {
            "type": "p",
            "text": "Rule one: face the light. When your face turns toward the light, your skin looks smooth, your eyes sparkle, and your features look even. Turn away, and you fall into shadow."
          },
          {
            "type": "p",
            "text": "Rule two: find your catchlight. A catchlight is the spark of light reflected in your eyes, and it makes them look alive. Turn your face slightly until you feel the light in your eyes."
          },
          {
            "type": "p",
            "text": "Rule three: use shadows on purpose. For a bright, commercial look, face the light directly so shadows are soft. For a dramatic, editorial look, turn partly away so one side is lit and the other falls into gentle shadow. Side light shapes your cheekbones and jaw."
          },
          {
            "type": "p",
            "text": "Now, harsh light. Midday sun creates hard shadows under your eyes, nose, and chin, and makes you squint. Move into open shade, like the shady side of a building or under a tree, where light is soft and even. If you can't move, turn your back to the sun so it lights your hair, and let the photographer expose for your face. Never squint: close your eyes, breathe, and open them right before the shot."
          },
          {
            "type": "p",
            "text": "Fix shadows on your face with tiny turns. Dark circles under your eyes? Lift your chin slightly toward the light. A nose shadow across your cheek? Turn a little more toward the light. Hat brim or hair shading your eyes? Tilt your face up or move your hair back."
          },
          {
            "type": "p",
            "text": "Watch what's behind you. A bright window or sun directly behind you can turn your face dark. Step to the side so the light hits your face. Light behind you looks beautiful when it makes your hair glow, but only when your face is lit too."
          },
          {
            "type": "p",
            "text": "Light shapes your body the same way. Turn toward the light to look softer and brighter. Turn slightly away for more definition and curves."
          },
          {
            "type": "p",
            "text": "Cloudy days are a gift. Clouds act like a giant soft filter, giving even, flattering light everywhere. And golden hour, the hour before sunset, gives warm, glowing light that photographers love."
          },
          {
            "type": "p",
            "text": "Here's a great practice. Stand by a window and slowly turn in a full circle while watching your face in your phone camera. Notice how the light changes your look. Find the angles where you shine, and remember them."
          },
          {
            "type": "p",
            "text": "On set, work with the light, not against it. If the photographer moves a light, adjust your angle. If you're unsure, ask where they want you facing."
          },
          {
            "type": "p",
            "text": "Your practice: by a window, take three photos: facing the light, with light from the side, and with your back to the light. Compare them and notice the difference. Share your favorite on your Model Me Pro feed, with a caption about what you learned."
          }
        ]
      },
      {
        "slug": "three-poses-on-purpose",
        "title": "Three Poses on Purpose",
        "minutes": 4,
        "dek": "Three go-to poses practiced until they are automatic.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're building three poses on purpose. These are your go-to poses, practiced mentally and physically until they're automatic, so you can move fast and stay confident in front of any camera."
          },
          {
            "type": "p",
            "text": "On a real shoot, a photographer can take dozens of photos in under a minute. There's no time to stop and think. Models who look confident already have poses ready, so they never freeze. These three poses are your home base. Whenever you feel stuck, go back to one and start moving again."
          },
          {
            "type": "p",
            "text": "Pose one: the classic. Turn your body forty-five degrees from the camera. Weight on your back leg. Front knee soft, front toe pointed toward the lens. One hand lightly on your hip, with space between your arm and body. Other arm relaxed. Face back toward the camera, chin slightly forward and down. This works for nearly every type of shoot."
          },
          {
            "type": "p",
            "text": "Pose two: the walk. Take slow, natural steps toward the camera, crossing one foot slightly in front of the other. Let your arms swing gently and keep your shoulders relaxed. Eyes on the lens, or slightly off to the side. The walk creates energy and gives the photographer many shots in a few steps."
          },
          {
            "type": "p",
            "text": "Pose three: the lean or look back. If there's a wall, lean one shoulder against it, cross one ankle over the other, and relax your arms. No wall? Turn your body away from the camera and look back over your shoulder. Both feel effortless and show a different side of you."
          },
          {
            "type": "p",
            "text": "Now practice them mentally. Close your eyes and picture each pose. Feel your weight shift and your hand touch your hip. See yourself walking toward the camera. Picture the photographer saying, \"That's great.\" Athletes use mental rehearsal before games, and it works for posing too. When your mind has already done the pose, your body follows with confidence."
          },
          {
            "type": "p",
            "text": "Then practice physically. In front of a full-length mirror, move through all three: classic, walk, lean. Start slowly, then speed up until you flow without stopping to think."
          },
          {
            "type": "p",
            "text": "Next, add variations. In the classic, switch hands or switch which leg holds your weight. In the walk, look at the camera, then away. In the lean, try different arm positions. Professionals change one small thing every two or three seconds, like a hand, a head tilt, or their eyes. Three poses with small variations can give a photographer fifty different shots."
          },
          {
            "type": "p",
            "text": "Here's a tip from posing pros: save reference photos. Keep an album on your phone of poses you love from magazines, campaigns, and photographers you admire. Practice recreating them, then make them your own. Posing apps and tutorials can help too."
          },
          {
            "type": "p",
            "text": "Give each pose a name in your head: home, walk, lean. On set, quietly tell yourself, \"Home, walk, lean,\" and your body will move without hesitation."
          },
          {
            "type": "p",
            "text": "If you ever feel nervous, take a breath and go straight into your classic pose. Your body knows it, and it grounds you. Confidence comes from repetition."
          },
          {
            "type": "p",
            "text": "Your practice: practice your three poses for five minutes a day this week. Then use your timer or burst mode to move through all three with variations. Share your best photo of each as a carousel on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "the-group-frame",
        "title": "The Group Frame",
        "minutes": 4,
        "dek": "A photo of a group is still a picture of you.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're mastering the group frame. Here's the mindset: a photo of a group is still a picture of you. Whether it's a campaign, an event, a trip photo, or a team shoot, someone will look at that photo and see you. Give your best, find the best spot, and shine."
          },
          {
            "type": "p",
            "text": "Many models relax too much in group shots. They think the attention is spread out, so they stop posing. But brands and photographers notice who looks polished in every frame. Being that model is how you get remembered."
          },
          {
            "type": "p",
            "text": "Find your spot. When the group gathers, check where the light is coming from and try to stand where it falls on your face. Avoid the very edge of the frame, where you might get cut off or stretched by a wide lens. If the photographer places you, go there and make the most of it."
          },
          {
            "type": "p",
            "text": "Make sure you're seen. Groups are arranged at different heights so every face shows. Taller models often go in back or on the sides, shorter models in front. Either way, the camera needs your full face. Here's a simple rule: if you can't see the camera, the camera can't see you. Shift slightly or tilt your head until you can see the lens."
          },
          {
            "type": "p",
            "text": "Keep your posing rules. Weight on your back leg. Body angled. Posture tall. Shoulders down. Hands soft and doing something. Don't let your body go flat just because others are next to you."
          },
          {
            "type": "p",
            "text": "Angle toward the center. Turning your body toward the middle of the group makes everyone look connected and creates a natural shape in the photo. Turning away makes you look separate."
          },
          {
            "type": "p",
            "text": "Watch your spacing. Too close, and your arms disappear into someone else's body. Too far, and you look left out. Leave a little space so your shape stays clear while still looking like part of the group."
          },
          {
            "type": "p",
            "text": "Mind your hands. Rest one lightly on your hip or waist, or, if it's natural and appropriate, lightly on a teammate's shoulder. Avoid hands hanging stiffly at your sides."
          },
          {
            "type": "p",
            "text": "Match the energy. Fun lifestyle shot? Bring big smiles and laughter. Fashion campaign? Bring a calm, strong expression. Watch the photographer and the group, and match the mood while bringing your own confidence."
          },
          {
            "type": "p",
            "text": "Tell the story. If the group is posing around a product, logo, or featured person, angle your body and eyes toward it when asked. Help the photo tell its story clearly."
          },
          {
            "type": "p",
            "text": "Stay ready the whole time. Group shoots often take many photos while the photographer adjusts people. Don't drop your pose, check your phone, or fix your hair between frames. The best shot could happen at any moment."
          },
          {
            "type": "p",
            "text": "Be a great teammate. Share the light, give others space, and stay positive. Photographers notice models who make the whole group stronger."
          },
          {
            "type": "p",
            "text": "Afterward, study every group photo you're in. Look at where you stood, how you held your body, and how your face looked, and learn from each one."
          },
          {
            "type": "p",
            "text": "Your practice: take a group photo with friends or family. Find the best light, angle toward the center, keep your pose and expression ready the whole time, and shine. Share the photo on your Model Me Pro feed."
          }
        ]
      }
    ]
  },
  {
    "slug": "runway",
    "number": "05",
    "title": "Runway",
    "kicker": "The line of the walk",
    "summary": "Pace, posture, turns, and how to recover in public without announcing the mistake.",
    "lessons": [
      {
        "slug": "pace-and-posture",
        "title": "Pace and Posture",
        "minutes": 4,
        "dek": "The walk is a straight line, a steady tempo, and a body that does not apologize on the way.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're building the foundation of your walk: pace and posture. The walk is a straight line, a steady tempo, and a body that does not apologize on the way."
          },
          {
            "type": "p",
            "text": "Start with the line. Picture a straight line on the floor from your starting point to your stop. Your feet land on or just beside it, one in front of the other. Not wide like walking through a parking lot, and not crossed so far that you wobble. A clean line makes you look focused and in control."
          },
          {
            "type": "p",
            "text": "To practice, put a strip of tape on the floor, about fifteen to twenty feet long. Walk it slowly, looking down only for the first few tries. Then lift your eyes and walk it without looking. Your body will learn where the line is."
          },
          {
            "type": "p",
            "text": "Next, pace. Beginners either rush because they're nervous or drag because they're overthinking. A good walk keeps a steady, even tempo from the first step to the last. The easiest way to find it is music. Put on a song with a steady, medium beat and walk one step per beat. Then practice without music, keeping the beat in your head. If you speed up on a real runway, think of that beat and slow down."
          },
          {
            "type": "p",
            "text": "Now, posture. Stand tall, as if a string is pulling the top of your head up. Roll your shoulders back and down. Lengthen your neck. Keep your chin level. Engage your core lightly. Your hips lead the walk, and your upper body stays calm and long above them."
          },
          {
            "type": "p",
            "text": "Here's what \"doesn't apologize\" means. Many new models walk like they're asking permission. Shoulders round, eyes drop, steps shrink, and the whole body seems to say, \"Sorry, I'll be quick.\" A confident walk doesn't ask. It arrives. Shoulders open, eyes forward, steps full. Even if you're nervous inside, your body tells a different story."
          },
          {
            "type": "p",
            "text": "Your eyes. Pick one point at the end of the runway at eye level and hold it. Don't look at the floor, scan the crowd, or search for a friend. A fixed point keeps your head still and your line straight. Keep your face calm and neutral unless the show asks you to smile."
          },
          {
            "type": "p",
            "text": "Your stride. Take natural, full steps. Land heel first and roll through to the ball of your foot. Don't stomp or tiptoe. Let your hips move naturally, and keep your knees soft, never locked."
          },
          {
            "type": "p",
            "text": "Watch for bouncing. If your head bobs up and down, your steps are probably too big or you're pushing off too hard. Shorten your stride slightly and soften your knees. Your head should glide forward."
          },
          {
            "type": "p",
            "text": "Walk the same way every time you practice: same posture, same focus point, same tempo. Consistency turns a good walk into your walk, the one your body does automatically, even when you're nervous."
          },
          {
            "type": "p",
            "text": "Your practice: set up your tape line, play a song with a steady beat, and walk it ten times with tall posture and a fixed focus point. Record yourself from the front and side. Look for a straight line, even tempo, and a body that never apologizes. Share your best walk on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "turns-stops-and-recovery",
        "title": "Turns Stops and Recovery",
        "minutes": 4,
        "dek": "The turn is a small, clean change of direction. The recovery is what you do when it is not.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're covering turns, stops, and recovery. The turn is a small, clean change of direction. The recovery is what you do when it isn't."
          },
          {
            "type": "p",
            "text": "Start with the stop. At the end of the runway, you pause so photographers can get their shots. Keep your tempo steady as you approach. Don't slow early or rush the last steps. Land your final step, bring your back foot in, and settle your weight onto one leg with the other knee soft. Body slightly angled, posture tall, eyes forward. Hold for two or three seconds."
          },
          {
            "type": "p",
            "text": "Now the turn. A good turn is small and clean, not a spin or a twirl. From your stop, step one foot slightly forward. Pivot on the balls of both feet, turning your body away from the audience. Your head turns last, keeping your eyes forward as long as possible. Then step off and walk back at the same steady tempo."
          },
          {
            "type": "p",
            "text": "Some shows want a pause and a look over the shoulder. Others want a quick pivot. Always follow the show's direction. When nobody tells you, keep it simple. Simple looks professional."
          },
          {
            "type": "p",
            "text": "Keys to a clean turn: engage your core so you don't wobble, pivot on the balls of your feet, keep your arms quiet, and keep your face calm. The turn should look like nothing happened."
          },
          {
            "type": "p",
            "text": "Breathe through it. Nerves make people hold their breath during the stop and turn, which makes the body stiff and shaky. Breathe out as you land your stop, and breathe steadily through the turn."
          },
          {
            "type": "p",
            "text": "Now, recovery. This is where professionals stand out. Mistakes happen to everyone. A heel catches. A strap slips. You lose balance on a turn. A shoe comes off. Professionals still make mistakes. They just recover without announcing them."
          },
          {
            "type": "p",
            "text": "Announcing a mistake looks like a gasp, a laugh, a hand over your mouth, a look at your feet, a shrug, or stopping completely. All of these tell the audience something went wrong. Most of the time, nobody would have noticed if you hadn't reacted."
          },
          {
            "type": "p",
            "text": "Here's how to recover. Keep your face neutral. If your face stays calm, people assume everything is fine. Keep moving, and find your line and tempo again. Fix only what you must. If your shoe comes off, calmly step out of it, pick it up if needed, and keep walking with confidence. If a strap slips, adjust it smoothly as part of your movement. Then finish strong. How you walk off is what people remember."
          },
          {
            "type": "p",
            "text": "If you stumble, flow into the next step as if it were part of the walk. A stumble followed by a confident walk looks like personality. A stumble followed by panic looks like a mistake."
          },
          {
            "type": "p",
            "text": "Practice recovery on purpose. While walking your tape line, have a friend call \"stumble\" at a random moment. Catch yourself, keep your face calm, and continue at the same tempo. Practice stepping out of a shoe and walking on. The more you rehearse it, the less a real mistake will shake you."
          },
          {
            "type": "p",
            "text": "Your practice: walk your line ten times with a clean stop and turn at the end. Then do three practice recoveries. Record yourself, and share your cleanest turn on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "arms-and-a-quiet-swing",
        "title": "Arms and a Quiet Swing",
        "minutes": 4,
        "dek": "The arms should move because you are walking, not because you are showing the arms.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're working on your arms. Here's the rule: the arms should move because you are walking, not because you are showing the arms."
          },
          {
            "type": "p",
            "text": "Arms are one of the biggest giveaways of a nervous walk. Some people hold them stiff, like they're glued to their sides. Others swing them wide, like they're power walking. Some fidget, clench their fists, or touch their clothes. A great runway walk has arms that are relaxed, natural, and quiet."
          },
          {
            "type": "p",
            "text": "When you walk naturally, your arms swing in opposition to your legs. Your right arm moves forward as your left leg steps forward. On the runway, that swing stays, but it gets smaller and more controlled. Your arms hang relaxed from your shoulders, swinging slightly forward and back, close to your body. They follow the walk. They don't lead it."
          },
          {
            "type": "p",
            "text": "Here's how to find your swing. Stand tall and let your arms hang loose. Shake them out. Start walking your line at a steady tempo without thinking about your arms at all. Notice how they swing on their own. That's your natural swing. Now make it about half as big and keep it close to your body. That's your runway swing."
          },
          {
            "type": "p",
            "text": "Keep a very slight bend in your elbows, never locked straight and never sharply bent."
          },
          {
            "type": "p",
            "text": "Your hands should look as relaxed as the rest of you. Let your fingers curve naturally, as if lightly holding something very small, thumb resting near your index finger. No fists, no stiff flat hands, no spread fingers. Palms face slightly toward your body."
          },
          {
            "type": "p",
            "text": "Your swing starts at your shoulders, so keep them relaxed. Roll them back and down before you walk. If they rise toward your ears, your arms will look stiff. Breathe out and let them drop."
          },
          {
            "type": "p",
            "text": "Here are common mistakes and fixes."
          },
          {
            "type": "p",
            "text": "Stiff arms look robotic. Shake out your arms before walking and let them follow your legs."
          },
          {
            "type": "p",
            "text": "Big swinging arms look like exercise and pull attention from the clothes. Keep them closer and make the swing smaller."
          },
          {
            "type": "p",
            "text": "Crossing arms make your walk look twisty. Swing forward and back beside your body, not across it."
          },
          {
            "type": "p",
            "text": "Fidgeting hands look nervous. Give your hands one job: relax."
          },
          {
            "type": "p",
            "text": "Some shows call for different choices. Carrying a bag? Hold it naturally on your arm or in your hand, and let your other arm swing quietly. Wearing a long coat? A designer may ask you to hold the edge or put a hand in a pocket. Asked to place a hand on your hip at the end of the runway? Keep your fingers soft and your elbow relaxed. Always follow the show's direction. Without direction, keep your arms quiet and natural."
          },
          {
            "type": "p",
            "text": "Here's a quick test. Walk toward a mirror and watch only your hands. If your eyes keep getting pulled to them, they're too busy. Relax them, shorten the swing, and walk again until your hands disappear into the walk."
          },
          {
            "type": "p",
            "text": "Remember, the clothes are the star of the runway. Your arms support the walk and the outfit. They never compete with them."
          },
          {
            "type": "p",
            "text": "Your practice: walk your line ten times focusing only on your arms. First with no thought, then with a smaller, controlled swing. Record yourself from the front, looking for relaxed shoulders, soft hands, and a quiet swing. Share your best walk on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "crossing-a-room",
        "title": "Crossing a Room",
        "minutes": 3,
        "dek": "Most of the walking you will do is not on a runway.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're taking your walk off the runway. Most of the walking you'll do as a model isn't on a runway. It's walking into castings, crossing a studio, moving through events, and finding your spot on set. The same line, tempo, and posture get you through a crowd without looking lost."
          },
          {
            "type": "p",
            "text": "Think about walking into a room full of strangers. Most people slow down, hug the wall, or stop in the doorway trying to figure out where to go. In this industry, people notice how you enter. Casting directors, photographers, and brand representatives see your walk before they hear your name."
          },
          {
            "type": "p",
            "text": "Start with the entrance. Before you walk in, pause outside the door. Take a breath. Roll your shoulders back and down. Lift through the top of your head. Then walk in at your steady runway tempo. Don't stop in the doorway. Take three or four confident steps into the room, then pause naturally to look around. Walking in first, then looking, makes you look like you belong."
          },
          {
            "type": "p",
            "text": "Next, find your line. On a runway, the line is marked. In a room, you create it. Before you move, choose your destination: the check-in table, the person you're meeting, or an open spot across the room. Then walk toward it in a clean, direct line. A clear destination keeps you from wandering."
          },
          {
            "type": "p",
            "text": "Moving through a crowd means adjusting your line, and that's fine. Keep your posture tall and your tempo steady, and make small, smooth adjustments instead of stopping and starting. In tight spaces, say \"excuse me\" with a smile, turn slightly sideways, and return to your line. Never push, rush, or look frustrated."
          },
          {
            "type": "p",
            "text": "Soften your eyes. On a runway, your eyes hold one point. In a room, look ahead toward your destination and make friendly eye contact with people you pass. A small nod or smile makes you look confident and approachable. Avoid staring at the floor or your phone."
          },
          {
            "type": "p",
            "text": "Keep your phone away as you enter and move through the room. Walking in with your eyes on a screen makes you invisible and closed off."
          },
          {
            "type": "p",
            "text": "Stop cleanly. When you reach your destination, settle your weight on one leg, keep your posture tall, and let your arms relax. If you're waiting, stand with intention instead of slouching, leaning heavily on a wall, or crossing your arms tightly."
          },
          {
            "type": "p",
            "text": "Here's a casting tip. You're often being watched from the moment you walk in, and many casting directors will ask you to walk across the room. Use your runway fundamentals: straight line, steady tempo, tall posture, quiet arms, calm face. Walk to the end, stop, pause, turn, and walk back. Same walk, different room."
          },
          {
            "type": "p",
            "text": "The line is really a mindset. It means knowing where you're going and moving there with purpose."
          },
          {
            "type": "p",
            "text": "Your practice: the next time you walk into a store, restaurant, or event, practice your entrance. Pause, breathe, take three steps in, then look around. Choose a destination and walk a clean line to it. Then record yourself crossing a room at home with purpose, and share it on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "shoes-and-the-first-five-steps",
        "title": "Shoes and the First Five Steps",
        "minutes": 4,
        "dek": "The shoe you have not walked in is a costume.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're talking about shoes and the first five steps. The shoe you have not walked in is a costume. The first five steps are where an unrehearsed shoe shows."
          },
          {
            "type": "p",
            "text": "Every model has a shoe story: the heel that was too high, the slippery sole, the strap that dug in. Shoes can make a walk look effortless or make a great model look unsteady. The difference is almost always practice."
          },
          {
            "type": "p",
            "text": "When you start walking, your body is adjusting to the shoe, the floor, and the pace. If you haven't practiced in that shoe, those first steps show it: a wobble, short choppy steps, or leaning forward. On a runway, the first steps are often watched most closely. Your goal is to make your first step look as confident as your tenth."
          },
          {
            "type": "p",
            "text": "Walk in your shoes before you need them. Any shoe for a casting, shoot, event, or show, walk in it at home first. Walk your tape line. Try tile, carpet, and wood. Walk stairs. Practice your stop and turn. The more time you spend in a shoe, the more it becomes part of you."
          },
          {
            "type": "p",
            "text": "Heels shift your weight forward onto the balls of your feet. To walk well, keep your weight slightly back, your core engaged, and your posture tall. Take slightly smaller steps than in flats. Heel down first, then roll through. Keep your knees soft. If you're leaning forward or bending your knees, the heel may be too high for now. Practice in a lower heel and work up."
          },
          {
            "type": "p",
            "text": "Check the fit. Shoes that are too big make you grip with your toes and stiffen your walk. Shoes that are too small cause pain, and pain shows on your face. Heel grips and inserts help with loose shoes. Slippery soles are dangerous on smooth floors, so scuff them lightly on concrete or add grip pads."
          },
          {
            "type": "p",
            "text": "Different shoes need different attention. Stilettos need the most balance. Block heels are more stable. Platforms feel heavy, so take deliberate steps. Boots can change your stride, so practice your tempo in them. In flats or sneakers, don't let your posture relax. And barefoot, stay tall, point your toes slightly, and walk with intention."
          },
          {
            "type": "p",
            "text": "On real jobs, you'll often get shoes you've never worn. Put them on as early as possible. Walk in them backstage, in the hallway, or wherever you're waiting. Practice your first five steps, your stop, and your turn. Test the floor if you can. If a shoe truly doesn't fit or feels unsafe, tell the person in charge calmly and early. Professionals speak up before the show, not after a fall."
          },
          {
            "type": "p",
            "text": "Break in new shoes before any big day. Wear them around the house for short periods over several days."
          },
          {
            "type": "p",
            "text": "Take care of your shoes too. Keep heel tips repaired, soles clean, and straps in good condition. A worn heel tip can make you slip. Check your shoes the night before every job, just like your outfit."
          },
          {
            "type": "p",
            "text": "Your practice: choose the shoes you find hardest to walk in. Walk your tape line in them twenty times, focusing on your first five steps. Record yourself starting from a standstill, and compare your first step to your last. Keep going until they look the same. Share your best clip on your Model Me Pro feed."
          }
        ]
      }
    ]
  },
  {
    "slug": "networking",
    "number": "06",
    "title": "Networking",
    "kicker": "The room is the work",
    "summary": "Networking online, building friendships and colleagues on Model Me Pro, lasting business relationships, and special events if you are chosen.",
    "lessons": [
      {
        "slug": "networking-online-the-right-way",
        "title": "Networking Online the Right Way",
        "minutes": 4,
        "dek": "Professional profiles, thoughtful engagement, and first messages that get read.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're learning to network online the right way. Today, many modeling relationships start with a message, a comment, or a connection on a platform. Online networking lets you meet photographers, stylists, agents, brands, and other models without leaving home. But it only works if you do it professionally."
          },
          {
            "type": "p",
            "text": "First, get your profile ready. Before you reach out to anyone, make sure your profile looks like a professional model's. A clear headshot. A bio that says what you do, where you are, and how to reach you. Recent posts that show your current look. When you message someone, they'll check your profile first. Make that first impression count."
          },
          {
            "type": "p",
            "text": "Second, engage before you ask. Don't open with a request. Follow people you admire, and engage with their work genuinely. Leave thoughtful comments, not just emojis. \"The lighting in this shoot is beautiful. How did you get that glow?\" is far better than \"Nice.\" Over time, people start to recognize your name. When you eventually reach out, you're not a stranger."
          },
          {
            "type": "p",
            "text": "Third, write a professional first message. Keep it short and clear. Say who you are, why you're reaching out, and one specific detail that shows you know their work. Then make a simple, polite ask, or no ask at all. For example: \"Hi Maria, I'm Jasmine, a commercial model in Las Vegas and a Model Me Pro member. I love your natural-light portrait work, especially your desert series. If you're ever planning test shoots, I'd love to be considered. Thank you!\""
          },
          {
            "type": "p",
            "text": "Avoid long messages, copy-paste messages, and anything overly casual like \"hey girl\" or \"wyd.\" And never send a voice note or video call request as a first contact."
          },
          {
            "type": "p",
            "text": "Fourth, be patient. People are busy. Many won't reply right away, and some won't reply at all. That's normal. Don't send three follow-ups in two days. Wait about a week, then send one light check-in. If there's still no reply, let it go and stay friendly."
          },
          {
            "type": "p",
            "text": "Fifth, protect yourself. Online networking is powerful, but stay safe. Research anyone before agreeing to work with them. Look at their past work, reviews, and who else they've worked with. Never share your home address, financial information, or private photos. Be cautious of anyone who pressures you, asks for money upfront in unusual ways, or wants to meet alone in a private location. Legitimate professionals understand safety. If you're under eighteen, always involve a parent or guardian."
          },
          {
            "type": "p",
            "text": "Sixth, stay professional in public too. Everything you post and comment is part of your reputation. Avoid online arguments, negative comments about other models, or complaining about jobs. Brands and industry professionals notice how you behave online."
          },
          {
            "type": "p",
            "text": "Your Model Me Pro feed is the perfect place to practice all of this. Engaging thoughtfully with other models, writing professional captions, and sending respectful messages on our platform builds the same habits you'll use on every public platform after the program."
          },
          {
            "type": "p",
            "text": "Online networking is a long game. A comment today might become a test shoot in three months, and a test shoot might become a lasting working relationship."
          },
          {
            "type": "p",
            "text": "Your practice: update your profile so it's ready for professional eyes. This week, leave five thoughtful comments on the work of photographers or industry professionals you admire, and send one short, professional message. Then share a current photo with a professional caption on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "making-friends-and-colleagues-on-model-me-pro",
        "title": "Making Friends and Colleagues on Model Me Pro",
        "minutes": 4,
        "dek": "The models, agents, and professionals around you are your future colleagues.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're talking about making friends and colleagues on the Model Me Pro platform. One of the biggest benefits of this program is the community. You're surrounded by other models working toward the same goals, and by agents and industry professionals who are part of our platform. These connections can become friendships, collaborations, and business relationships that last for years."
          },
          {
            "type": "p",
            "text": "Let's start with the other models. It's easy to see other models as competition. But in reality, the models around you are some of your most valuable connections. They understand what you're going through. They can practice with you, shoot with you, share tips, and recommend you when an opportunity doesn't fit them. Many working models say their industry friends were key to their success."
          },
          {
            "type": "p",
            "text": "Here's how to build those friendships. Introduce yourself in the community. Celebrate other models' posts and wins with genuine comments. Offer to practice together, like posing sessions, runway walks, or shooting each other's content. Share useful tips you've learned. And be the kind of model people are glad to know: positive, reliable, and supportive. Never gossip, compete negatively, or talk badly about anyone."
          },
          {
            "type": "p",
            "text": "Now let's talk about agents and industry professionals on our platform. These are people who work in the business side of modeling. Connecting with them is a real opportunity, so approach it professionally."
          },
          {
            "type": "p",
            "text": "Make your profile shine. Keep your photos current, your bio clear, and your posts consistent. Professionals often look at your profile before anything else."
          },
          {
            "type": "p",
            "text": "Introduce yourself respectfully. Keep it short: your name, the kind of work you're focused on, and something specific you appreciate about their work or role. \"Hi, I'm Jasmine, a commercial and lifestyle model in Las Vegas. I've learned a lot from your posts about castings. Thank you for sharing them.\""
          },
          {
            "type": "p",
            "text": "Show your growth over time. Professionals notice models who consistently improve. Your daily posts, your practice, and your progress tell them you're serious."
          },
          {
            "type": "p",
            "text": "Respect their time. Don't flood their inbox or ask for big favors right away. Build the relationship first."
          },
          {
            "type": "p",
            "text": "Be honest. Describe your experience accurately. Never exaggerate what you've done or who you've worked with."
          },
          {
            "type": "p",
            "text": "Understand what a connection is. Connecting with an agent or professional on our platform is a relationship, not a guarantee of representation, bookings, or features. Treat it like a professional friendship that grows over time."
          },
          {
            "type": "p",
            "text": "Think of the platform as a business community. The people you meet here are your colleagues. In five years, the model you practiced runway with might be casting a campaign. The professional you connected with might remember your consistency when an opportunity comes up. Every interaction is part of your reputation."
          },
          {
            "type": "p",
            "text": "Be a giver, not just a taker. Ask how you can help others. Share their work, cheer their wins, and introduce people who should know each other. The people who give the most in a community are often the ones others want to help most."
          },
          {
            "type": "p",
            "text": "Your practice: this week, introduce yourself in the community, leave genuine comments on five other models' posts, and invite one model to practice or shoot together. Send one respectful introduction to an industry professional on the platform. Share a photo on your Model Me Pro feed, with a caption about the community you're building."
          }
        ]
      },
      {
        "slug": "building-business-relationships-that-last",
        "title": "Building Business Relationships That Last",
        "minutes": 4,
        "dek": "Reliability, honesty, respect, and staying in touch for the long run.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're building business relationships that last. Meeting people is the start. Keeping relationships strong for years is what builds a career. In modeling, the same people often work together again and again, and they recommend each other. Long-lasting relationships turn one opportunity into many."
          },
          {
            "type": "p",
            "text": "Here are the foundations of a lasting business relationship."
          },
          {
            "type": "p",
            "text": "Reliability. Do what you say you'll do. Show up on time. Reply within twenty-four hours. Deliver what was agreed. Reliability is the most valuable trait you can have, because people remember who made their job easier."
          },
          {
            "type": "p",
            "text": "Honesty. Be truthful about your experience, availability, measurements, and abilities. If you can't make something work, say so early. Honesty builds trust, and trust is the foundation of every lasting relationship."
          },
          {
            "type": "p",
            "text": "Respect. Treat everyone well, from agents and photographers to assistants and other models. Respect people's time, boundaries, and work. The assistant you're kind to today might be the creative director of tomorrow."
          },
          {
            "type": "p",
            "text": "Consistency. Be the same professional person every time someone sees you, online and in person. Your posts, your messages, and your behavior should all match."
          },
          {
            "type": "p",
            "text": "Generosity. Help others when you can. Share their work, celebrate their wins, recommend them for opportunities, and introduce people who should meet. Generous people build strong networks."
          },
          {
            "type": "p",
            "text": "Now let's talk about staying in touch. Relationships fade when people disappear. You don't need to message someone every week, but you do want to stay on their radar in a natural way."
          },
          {
            "type": "p",
            "text": "Engage with their posts genuinely. Congratulate them on wins, like a new campaign, a published shoot, or a business milestone. Share updates about your own progress occasionally, like a new portfolio image or a project you're proud of. Check in every few months with a short, friendly message. \"Hi Maria, I saw your new campaign, it's beautiful! I just finished a new set of headshots and thought of you. Hope you're doing well.\""
          },
          {
            "type": "p",
            "text": "Keep a simple contact list. For each person, note their name, what they do, where you met, what you talked about, and the last time you were in touch. This makes it easy to stay connected and to remember details that matter."
          },
          {
            "type": "p",
            "text": "Handle mistakes well. If you make a mistake, like missing a deadline or misunderstanding a detail, own it quickly. Apologize, fix it if you can, and do better next time. People respect someone who takes responsibility."
          },
          {
            "type": "p",
            "text": "Keep things professional. Friendly is great, but remember these are business relationships. Keep conversations appropriate, avoid gossip, and keep private matters private. If a relationship ever feels uncomfortable or unsafe, step back and talk to someone you trust."
          },
          {
            "type": "p",
            "text": "Think long term. Some relationships won't lead to anything for months or years, and that's okay. You're planting seeds. A photographer you stayed in touch with for a year might call you for a campaign out of nowhere. Models who build relationships patiently often find opportunities coming to them."
          },
          {
            "type": "p",
            "text": "Your practice: create your contact list with at least ten people you've connected with, online or in person. Choose three and reach out this week with a genuine, friendly message or congratulations. Share a photo on your Model Me Pro feed, with a caption about a professional relationship you value."
          }
        ]
      },
      {
        "slug": "special-events-networking",
        "title": "Special Events Networking",
        "minutes": 4,
        "dek": "If you are chosen for a special event, here is how to make it count.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're preparing you for special events networking. Model Me Pro hosts and attends special events, and qualifying models may be chosen to take part. Being selected isn't guaranteed, but if you are chosen, it's a real opportunity to meet industry professionals in person and represent yourself and the program. Here's how to make the most of it."
          },
          {
            "type": "p",
            "text": "Before the event, prepare. Find out what the event is, who will be there, and what the dress code is. Plan your outfit the night before, and make sure your shoes are comfortable enough to stand and walk in for hours. Practice your introduction: your name, the work you're focused on, and one question. Update your social profiles, since people will look you up afterward. Get a good night's sleep."
          },
          {
            "type": "p",
            "text": "Set a simple goal. \"I'll have three real conversations and follow up with each person tomorrow.\" A clear goal keeps you focused instead of drifting around the room."
          },
          {
            "type": "p",
            "text": "When you arrive, use your entrance. Pause, breathe, roll your shoulders back, and walk in with steady confidence. Take a few steps in, then look around. Put your phone away."
          },
          {
            "type": "p",
            "text": "Start conversations. Look for people standing alone or in small, open groups. Open with something easy: \"This is a great event. How do you know the hosts?\" Then introduce yourself clearly. Remember, you're representing Model Me Pro, so describe yourself accurately: \"I'm a Model Me Pro model,\" or \"I'm part of the Model Me Pro program.\" Never say you're employed by the company or speak on its behalf."
          },
          {
            "type": "p",
            "text": "Listen more than you talk. Ask follow-up questions based on what people tell you. Remember names and use them. When people feel heard, they remember you."
          },
          {
            "type": "p",
            "text": "Be camera ready. Special events often have photographers and video crews. Stand tall, keep your drink low and to the side, and keep your expression relaxed. If you're interviewed, give short, complete answers. Don't post event photos or video until you know it's okay."
          },
          {
            "type": "p",
            "text": "Watch your behavior. If you're of legal drinking age and choose to drink, keep it to one or none. Stay positive, avoid gossip, and treat everyone with respect, from guests to staff. Never ask for jobs, features, or favors in the middle of a conversation. Build the connection first."
          },
          {
            "type": "p",
            "text": "End conversations well. After five to ten minutes, wrap up warmly: \"It was so great meeting you. What's the best way to stay in touch?\" Exchange contact information, then move on with confidence."
          },
          {
            "type": "p",
            "text": "Stay safe. Arrive and leave with a plan. Keep your belongings with you. If anything makes you uncomfortable, step away and find a Model Me Pro team member or someone you trust."
          },
          {
            "type": "p",
            "text": "After the event, follow up within twenty-four hours with a short, specific message to each person you met. Mention something you talked about. Add them to your contact list. Then share your approved event photo on your Model Me Pro feed and mention the people involved."
          },
          {
            "type": "p",
            "text": "Your practice: plan as if you've been chosen for an event. Write your introduction, your event goal, and an outfit plan. Practice your introduction out loud ten times. Share a photo in your event-ready look on your Model Me Pro feed, with a caption about how you're preparing."
          }
        ]
      },
      {
        "slug": "following-up-and-staying-connected",
        "title": "Following Up and Staying Connected",
        "minutes": 3,
        "dek": "A conversation counts when the follow-up is specific, short, and sent by you.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're learning how to follow up and stay connected. A great conversation only counts if it continues. Most people meet someone, say \"let's stay in touch,\" and never do. The follow-up is where you stand out, because so few people actually send one."
          },
          {
            "type": "p",
            "text": "Follow up within twenty-four hours. That's when the conversation is still fresh. Wait a week, and you're starting over. Send it during normal daytime hours so it looks thoughtful, not rushed."
          },
          {
            "type": "p",
            "text": "Make it specific, short, and sent by you. Specific means mentioning where you met and one thing you talked about. Short means three or four sentences. Sent by you means you don't wait for them to reach out first."
          },
          {
            "type": "p",
            "text": "Here's an example. \"Hi Maria, it was great meeting you at the Model Me Pro event last night. I loved hearing about your spring swimwear campaign. If you ever need a commercial model in Las Vegas, I'd love to be considered. Here's my portfolio link. Hope to see you again soon. Jasmine.\""
          },
          {
            "type": "p",
            "text": "It reminds her where you met, mentions something specific, offers a simple next step, includes your work, and stays brief."
          },
          {
            "type": "p",
            "text": "Use whatever contact method they gave you. Email is the most professional. A direct message is fine if you connected on social media or the Model Me Pro platform. Make sure your profile looks polished before you send it, because they'll click on it."
          },
          {
            "type": "p",
            "text": "Avoid these mistakes. Long messages about yourself. Ten attached photos. Asking for a big favor right away. Sending the same message to everyone. Following up three times in two days."
          },
          {
            "type": "p",
            "text": "If they don't reply, wait about two weeks, then send one light check-in. \"Hi Maria, just sharing my updated portfolio in case it's helpful for upcoming projects. Hope the campaign is going well!\" If there's still no reply, let it rest and stay friendly the next time you see them. People are busy, and silence usually isn't personal."
          },
          {
            "type": "p",
            "text": "Staying connected long term is about being present without being pushy. Engage with their posts. Congratulate them on wins. Share your own progress now and then. Check in every few months with something friendly or useful."
          },
          {
            "type": "p",
            "text": "Keep a contact list. For each person, write their name, what they do, where you met, what you talked about, and when you last reached out. Review it once a month and choose a few people to reconnect with."
          },
          {
            "type": "p",
            "text": "Here's something to remember. Following up isn't about getting something right away. It's about building trust over time. Many opportunities in modeling come months or even years after the first conversation, from someone who remembered that you were professional, kind, and consistent."
          },
          {
            "type": "p",
            "text": "And every follow-up you send is self work. It takes a little courage to reach out first. Each time you do it, it gets easier, and your network grows stronger."
          },
          {
            "type": "p",
            "text": "Your practice: think of three people you've met recently, online, on the Model Me Pro platform, or in person. Send each one a specific, short follow-up this week, and add them to your contact list. Then share a photo on your Model Me Pro feed, with a caption about a connection you're grateful for."
          }
        ]
      }
    ]
  },
  {
    "slug": "on-camera-presence",
    "number": "07",
    "title": "On-camera presence",
    "kicker": "Holding the lens",
    "summary": "How to speak and stand when video is rolling, without performing a biography.",
    "lessons": [
      {
        "slug": "speak-like-a-person",
        "title": "Speak Like a Person",
        "minutes": 3,
        "dek": "The first sentence should be a complete thought. The second should not be your life story.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're learning to speak like a person on camera. The first sentence should be a complete thought. The second sentence should not be your life story."
          },
          {
            "type": "p",
            "text": "More modeling work involves talking now. Brands want short videos. Events have crews asking quick questions. Castings ask you to introduce yourself on camera. Many models freeze when the camera rolls. Their voice changes, they ramble, or they start with \"Um, so, like, okay.\" The goal is simple: speak clearly, briefly, and like yourself."
          },
          {
            "type": "p",
            "text": "Make your first sentence complete. If someone asks, \"Who are you, and what brings you here?\" a strong answer is, \"I'm Jasmine, a commercial model from Las Vegas, and I'm here to support the designers tonight.\" That one sentence answers the whole question. Editors often use only a few seconds of what you say. If your first sentence works on its own, it's usable."
          },
          {
            "type": "p",
            "text": "Keep your second sentence short. Nerves make people keep talking, and suddenly they're explaining their childhood. Add one detail, then stop. \"I love the bold colors in this collection.\" Then let the interviewer ask the next question. Remember the pattern: answer, add one detail, stop."
          },
          {
            "type": "p",
            "text": "Speak in your real voice. Many people switch into a stiff, fake, or overly excited \"camera voice.\" Talk the way you would to a friendly person you just met. Speak a little slower than normal, because nerves make everyone rush. Finish every word clearly."
          },
          {
            "type": "p",
            "text": "Replace filler words with pauses. \"Um,\" \"uh,\" \"like,\" \"so,\" and \"you know\" make you sound unsure. The fix isn't speaking faster. It's pausing. A short silence looks confident on camera. Filler words look nervous."
          },
          {
            "type": "p",
            "text": "Start strong. Skip \"So,\" \"Um, okay,\" and \"Well, basically.\" Start with the answer itself. Instead of \"Um, so basically I'm a model,\" say, \"I'm a model.\""
          },
          {
            "type": "p",
            "text": "End clean. When you finish your thought, stop talking and hold a calm, pleasant expression for a moment. Don't trail off with \"and yeah\" or a nervous laugh. A clean ending gives the editor a perfect place to cut."
          },
          {
            "type": "p",
            "text": "Know where to look. If someone is interviewing you, look at them, not the camera, unless you're told otherwise. If you're filming a direct-to-camera video, like a casting introduction, look straight into the lens as if it's a friend's eyes."
          },
          {
            "type": "p",
            "text": "End your sentences with confidence too. If your voice rises at the end, statements sound like questions. Let your voice settle down slightly on the last word."
          },
          {
            "type": "p",
            "text": "Practice makes this natural. Record yourself answering simple questions: \"Who are you and what do you do?\" \"What do you love about modeling?\" \"What are you working on right now?\" Watch each take once, find one thing to improve, and record again."
          },
          {
            "type": "p",
            "text": "Your practice: record yourself answering those three questions. For each, give a complete first sentence, add one detail, and stop, with no filler words and no life story. Share your best answer as a short video on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "video-at-the-event",
        "title": "Video at the Event",
        "minutes": 3,
        "dek": "Know what the camera is there to capture, and how to be useful in a loud room.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're talking about video at events. Know what the camera is there to capture, and know how to be useful in a loud room."
          },
          {
            "type": "p",
            "text": "Many events have a video crew filming for the brand, venue, organizer, a magazine, or social media. Models who understand what the crew needs become the people crews want to film. That means more exposure and more chances to be seen."
          },
          {
            "type": "p",
            "text": "First, know the camera's purpose. Is the crew capturing the clothes, the atmosphere, the guests, interviews, behind-the-scenes moments, or a sponsor's product? Watch what they're filming, or politely ask a crew member, \"What are you capturing tonight?\""
          },
          {
            "type": "p",
            "text": "Then help. If they're filming clothes, move in ways that show off the outfit. If they're filming atmosphere, look like you're genuinely enjoying the event. If they're filming a sponsor's product, interact with it naturally. If they're doing interviews, be ready with short, complete answers."
          },
          {
            "type": "p",
            "text": "Be useful in a loud room. Events are noisy, so speak clearly and a little louder than normal without shouting. Project from your chest, not your throat. Keep answers short, because long answers get lost and can't be used. Lean slightly toward the microphone and keep your face toward it. If you can't hear the question, say, \"Sorry, could you repeat that?\" If it's too loud, suggest a quieter spot nearby. Crews appreciate models who help solve problems."
          },
          {
            "type": "p",
            "text": "Stay camera aware. At events, a camera could be on you at any moment. Stand tall. Hold your drink low and to the side, not in front of your face. Avoid chewing, scrolling, or slouching in visible areas. You don't need to pose constantly. Just carry yourself with confidence."
          },
          {
            "type": "p",
            "text": "Know where to look. In an interview, look at the person asking questions unless told otherwise. When the crew is filming candid moments, don't stare into the lens. Let the camera capture you naturally."
          },
          {
            "type": "p",
            "text": "Respect the shot. Some guests don't want to be filmed, so never pull someone into a shot without asking. If the crew is filming someone else, don't walk through their shot or wave behind them."
          },
          {
            "type": "p",
            "text": "Remember, the crew is working. They have a shot list, limited time, and a crowded room. When you're ready, brief, clear, and pleasant, you make their job easier, and they remember you. Those are the models who end up in the final video."
          },
          {
            "type": "p",
            "text": "Don't post event footage until you know it's approved. When the official video goes up, share it on your Model Me Pro feed. Event video is great proof that you're active and professional."
          },
          {
            "type": "p",
            "text": "Finally, be ready before the crew finds you. Check your outfit, hair, and teeth in a mirror when you arrive, and have your one-sentence introduction ready. Being prepared lets you say yes with confidence when a camera turns your way."
          },
          {
            "type": "p",
            "text": "Your practice: at your next event or a busy restaurant, notice any cameras and what they're capturing. Practice answering a question in a loud space with one complete sentence and one detail. Record a short clip of yourself doing it, and share it on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "stillness-while-you-talk",
        "title": "Stillness While You Talk",
        "minutes": 3,
        "dek": "The words can be simple. The picture falls apart when the body keeps negotiating.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're working on stillness while you talk. The words can be simple. The picture falls apart when the body keeps negotiating during the sentence."
          },
          {
            "type": "p",
            "text": "When people are nervous on camera, their body moves in small, restless ways. Shifting weight back and forth. Swaying. Touching hair, face, or jewelry. Tilting the head again and again. Nodding too much. Fidgeting with hands or a drink. On video, all that movement becomes what people notice, even if your words are perfect."
          },
          {
            "type": "p",
            "text": "The fix is stillness. Not stiffness. Stillness. A calm, grounded body lets your words land."
          },
          {
            "type": "p",
            "text": "Start with your feet. Plant both feet about hip-width apart, or one foot slightly in front of the other. Settle your weight and stay there. Don't rock or sway. If you feel the urge to shift, press your feet gently into the floor instead."
          },
          {
            "type": "p",
            "text": "Next, your hands. Give them a calm place to rest: relaxed at your sides, lightly together at waist height, or holding a drink or bag low and still. Occasional natural gestures that match your words are fine. Constant touching, tapping, and playing with jewelry are not."
          },
          {
            "type": "p",
            "text": "Then your head. Keep it mostly level and steady. Let your eyes and voice do the work. When you listen to a question, one gentle nod shows you're engaged. You don't need to nod the whole time."
          },
          {
            "type": "p",
            "text": "Your face should be relaxed and expressive, not frozen. Smile when it's natural. But watch for nervous habits like biting or licking your lips or blinking rapidly. Before you speak, relax your jaw and soften your face."
          },
          {
            "type": "p",
            "text": "Breathe. Nerves make breath short and shallow, and that makes the body restless. Before the camera rolls, take one slow breath in through your nose and out through your mouth. Slow breathing calms your body and steadies your voice."
          },
          {
            "type": "p",
            "text": "Stillness doesn't mean no movement. It means every movement is on purpose. If you want to gesture or turn, do it, then return to stillness. The problem is constant, unconscious movement."
          },
          {
            "type": "p",
            "text": "Here's how to find your habits. Record yourself answering a simple question for one minute. Then watch it with the sound off. Without sound, your body habits become obvious. Pick your biggest habit and record again focusing only on fixing it."
          },
          {
            "type": "p",
            "text": "Picture yourself as a tree with deep roots. Your words can move like leaves in the wind, but your trunk stays steady."
          },
          {
            "type": "p",
            "text": "Stillness helps the people filming you too. A steady body is easier to frame, light, and edit, so those are the clips that get used."
          },
          {
            "type": "p",
            "text": "Before your next on-camera moment, try a quick stillness check: feet planted, hands calm, shoulders down, chin level, one slow breath. It takes five seconds and sets your body up to look confident from the first word."
          },
          {
            "type": "p",
            "text": "Your practice: record yourself answering one question for one minute. Watch it with the sound off and write down your top body habit. Record again focusing on grounded feet, calm hands, and a steady head. Share your best clip on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "clothes-on-a-moving-image",
        "title": "Clothes on a Moving Image",
        "minutes": 3,
        "dek": "Video notices shine, pattern, and loose straps more than a still frame does.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're talking about clothes on a moving image. Video notices shine, pattern, and loose straps more than a still frame does. Dress for the clip you'll actually be in."
          },
          {
            "type": "p",
            "text": "A photo captures one perfect moment. Video captures every second. Every slipping strap, wrinkle, flickering pattern, or flash of shine ends up on camera. Something that looks amazing in a photo can look distracting in motion."
          },
          {
            "type": "p",
            "text": "Shine. Metallic fabrics, satin, sequins, and vinyl reflect light, and on video those reflections flash as you move. Under strong lights, they can even look blown out. Sequins can be stunning at a glamorous event, but for interviews and speaking on camera, choose softer finishes like matte cotton, crepe, knit, or soft wool so the focus stays on your face."
          },
          {
            "type": "p",
            "text": "Patterns. Small, tight patterns like thin stripes, tiny checks, and fine houndstooth can create a flickering, shimmering effect on video. Solid colors are safest for speaking on camera. If you love prints, choose larger ones and test them on video first."
          },
          {
            "type": "p",
            "text": "Straps and loose details. Thin straps slip. Necklines shift. Wrap dresses open. Long necklaces swing and clink near microphones. Every adjustment you make ends up on camera. Check every strap, clasp, and neckline before you go on. Use fashion tape to secure them. Choose jewelry that stays put and stays quiet."
          },
          {
            "type": "p",
            "text": "Color. Very bright white can glow and lose detail. Pure black can lose shape in dim light. Rich medium tones, jewel tones, and warm neutrals often look great on video. Think about the background too. A green dress against a green wall disappears."
          },
          {
            "type": "p",
            "text": "Fit in motion. On video, people see how your clothes move when you walk, sit, turn, and gesture. Practice those movements in your outfit and make sure nothing rides up, gapes, or shifts. If you'll wear a microphone, choose a neckline or lapel where a clip mic can attach, and avoid fabrics that rustle loudly."
          },
          {
            "type": "p",
            "text": "Hair and makeup. Hair that falls in your face keeps moving, and you'll keep touching it. Style it away from your face for speaking on camera. Use a little powder to control shine, since shine shows more on video under lights."
          },
          {
            "type": "p",
            "text": "Here's the most important habit: test on video. Before any on-camera moment, record a short clip in your outfit under similar lighting. Walk, turn, talk, and gesture. Watch it back. You'll immediately see any shine, flicker, or loose straps to fix."
          },
          {
            "type": "p",
            "text": "When in doubt, simple and secure wins. A well-fitted solid outfit with quiet jewelry and hair off your face lets your presence and your words take center stage."
          },
          {
            "type": "p",
            "text": "Pack a small kit for on-camera days: fashion tape, a lint roller, blotting papers or powder, a few safety pins, and a hair tie. Small fixes take seconds and save the clip."
          },
          {
            "type": "p",
            "text": "Your practice: choose two outfits, one you think will look great on video and one you're unsure about. Record a short clip in each, walking and talking under the same light. Compare them and notice the difference. Share your best clip on your Model Me Pro feed."
          }
        ]
      },
      {
        "slug": "watch-the-take-once",
        "title": "Watch the Take Once",
        "minutes": 3,
        "dek": "Review the clip for one specific fault. Then do it again, correctly.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're learning to watch the take once. Review the clip for one specific fault. Then stop reviewing it, and do it again on purpose, correctly."
          },
          {
            "type": "p",
            "text": "Here's a common trap. You record yourself, then watch it again and again. Each time, you find something new you don't like: your voice, your hair, your smile, a word you said. By the tenth viewing, you feel worse and you haven't improved anything. That's not practice. It's overthinking."
          },
          {
            "type": "p",
            "text": "This method is different. It's focused, fast, and it leads to real improvement. Four steps."
          },
          {
            "type": "p",
            "text": "Step one: record a take. One attempt, one clip. Answering a question, introducing yourself, walking, or speaking at an event."
          },
          {
            "type": "p",
            "text": "Step two: watch it once, all the way through, looking for one specific fault. Not everything. One thing. Maybe you said \"um\" three times. Maybe you swayed. Maybe you looked away at the end. Maybe you trailed off. Pick the single thing that stood out most."
          },
          {
            "type": "p",
            "text": "Step three: stop reviewing. Put the phone down. Don't rewatch. Don't zoom in on your face. Don't pick apart ten other details. You found your one fault. That's all you need."
          },
          {
            "type": "p",
            "text": "Step four: record again, focusing only on fixing that fault. If you said \"um,\" pause instead. If you swayed, plant your feet. If you trailed off, end clean and hold your expression."
          },
          {
            "type": "p",
            "text": "Then repeat the cycle: watch once, find one fault, stop, record again."
          },
          {
            "type": "p",
            "text": "This works because your brain can only improve one thing at a time. Try to fix ten things at once, and you fix none and feel overwhelmed. Fix one, and you actually change it. After a few rounds, you've improved several things without the stress."
          },
          {
            "type": "p",
            "text": "Choose your fault in this order. First, the big things: energy, clarity, and confidence. Then your body: posture, stillness, and hands. Then the details: filler words, eye contact, and your ending. Fix the biggest problem first."
          },
          {
            "type": "p",
            "text": "A few important rules. Be kind to yourself. Hearing your own voice and seeing yourself on video feels strange to almost everyone. Your job is to find one useful thing, not to judge yourself."
          },
          {
            "type": "p",
            "text": "Notice what's working too. After you find your fault, name one thing you did well. That builds confidence and tells you what to keep."
          },
          {
            "type": "p",
            "text": "Compare only to your last take, never to other people."
          },
          {
            "type": "p",
            "text": "Limit your rounds. Three to five takes per session is plenty. After that, you get tired and quality drops. Come back tomorrow."
          },
          {
            "type": "p",
            "text": "Here's an example. You record an introduction and notice you looked down at the end. You record again with your eyes up and a clean ending. Now you notice you said \"like\" twice. You record again, pausing instead. Three takes, two real problems fixed."
          },
          {
            "type": "p",
            "text": "This works for speaking, walking, posing, and casting introductions. Professionals review their work the same way: identify, adjust, move forward."
          },
          {
            "type": "p",
            "text": "Your practice: record a short introduction. Watch it once, write down one fault, then record again fixing only that fault. Do three rounds. Share your best take on your Model Me Pro feed."
          }
        ]
      }
    ]
  },
  {
    "slug": "portfolio-prep",
    "number": "08",
    "title": "Portfolio prep",
    "kicker": "Show the new you",
    "summary": "Your best poses, your new social media account, your portfolio on the Model Me Pro platform, and how to tag and shout us out.",
    "lessons": [
      {
        "slug": "choosing-your-best-poses",
        "title": "Choosing Your Best Poses",
        "minutes": 3,
        "dek": "Find the signature poses that show you at your best.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're choosing your best poses. You've practiced weight, angles, hands, eyes, light, and your three core poses. Now it's time to find the poses that show you at your absolute best, because these will become the foundation of your portfolio and your new social media account."
          },
          {
            "type": "p",
            "text": "Every model has signature poses, the angles and positions that look most natural and flattering on her. Your job is to discover yours."
          },
          {
            "type": "p",
            "text": "Step one: do a pose test shoot. Choose a spot with soft natural light, like a window or open shade. Wear a simple fitted outfit. Set your phone on a tripod and use burst mode or a timer. Then move through every pose you've learned: the classic, the walk, the lean, the look back, seated poses, close-up headshots at straight-on, three-quarter, and profile angles. Change one small thing every few seconds, like your hands, your chin, or your eyes. Aim for at least a hundred photos."
          },
          {
            "type": "p",
            "text": "Step two: sort with fresh eyes. Wait a few hours, or until the next day, before you look. Fresh eyes judge more fairly. Go through every photo and sort them into three groups: yes, maybe, and no. Be honest and strict."
          },
          {
            "type": "p",
            "text": "Step three: look for patterns. Study your yes photos. Which side of your face shows up most? Which body angle? Which hand positions? Which expressions? You'll start to see what works for you. Maybe your best side is your left. Maybe three-quarter angles flatter you most. Maybe your soft smile photographs better than a big one. These patterns are your signature."
          },
          {
            "type": "p",
            "text": "Step four: choose your top five. From your yes group, choose five poses that each show something different: one strong headshot, one full-length pose, one with movement, one with personality, and one that shows your main style, like commercial, fashion, or fitness. These are your go-to poses for every shoot."
          },
          {
            "type": "p",
            "text": "Step five: practice them until they're automatic. Give each one a name. Practice them in the mirror daily so you can hit them instantly on any set."
          },
          {
            "type": "p",
            "text": "Here's what makes a pose a keeper. Your face is clear and well lit. Your eyes look alive. Your body has angles, not flat lines. Your hands look soft and intentional. You look relaxed and confident, not stiff. And most importantly, it looks like you."
          },
          {
            "type": "p",
            "text": "Ask for feedback. Share your top choices with a coach or a trusted friend in the program. Sometimes others notice strengths you overlook. But make the final choice yourself, because these poses represent you."
          },
          {
            "type": "p",
            "text": "Keep updating. As you grow, your best poses will grow too. Do a new pose test shoot every month or two, and replace older favorites with stronger ones."
          },
          {
            "type": "p",
            "text": "These best poses aren't just photos. They're proof of the work you've done. Every lesson, every practice session, and every day of self work shows up in them."
          },
          {
            "type": "p",
            "text": "Your practice: do a pose test shoot with at least a hundred photos. Sort them into yes, maybe, and no, look for your patterns, and choose your top five. Share your favorite on your Model Me Pro feed, with a caption about the pose you discovered works best for you."
          }
        ]
      },
      {
        "slug": "setting-up-your-new-social-media-account",
        "title": "Setting Up Your New Social Media Account",
        "minutes": 4,
        "dek": "Set up a professional account that shows the newer version of you.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're setting up your new public Instagram account. Throughout this program, you've been posting on your private Model Me Pro feed, and that daily practice has prepared you for this moment. You already know how to plan a shot, choose your best image, edit consistently, write a confident caption, and show up every day. Now you're taking those skills public. This account is where the world meets the newer version of you, the confident, trained model you've been building through this program. Brands, photographers, and agents will look you up here, so every detail should say professional."
          },
          {
            "type": "p",
            "text": "You own this account and control it completely. Model Me Pro will never ask for your password. Our role is to guide and coach you."
          },
          {
            "type": "p",
            "text": "Step one: choose your handle. Use your real name or your modeling name, simple and easy to say out loud. Add \"model\" if your name is taken, like Jasmine Rivera Model. Avoid extra numbers, underscores, and hard spellings."
          },
          {
            "type": "p",
            "text": "Step two: switch to a Creator account and set it to public. A Creator account is free and gives you insights about your audience. Public is required so brands and agents can find you."
          },
          {
            "type": "p",
            "text": "Step three: choose your profile photo. Use your best headshot from your pose test shoot. Your face should fill most of the circle. Soft light, plain background, natural makeup, eyes to the camera. No filters, sunglasses, or group photos."
          },
          {
            "type": "p",
            "text": "Step four: write your bio in four lines. Line one, what you do and where: \"Model, Las Vegas.\" Line two, your specialty: \"Commercial, lifestyle, fitness.\" Line three: \"Model Me Pro\" with our program tag. Line four, how to reach you: \"Bookings\" and your professional email. Add your contact button in your Creator settings so brands can email you in one tap."
          },
          {
            "type": "p",
            "text": "Step five: create your highlights. Four is perfect: Headshots, Full Body, Looks, and Behind the Scenes. Use matching covers in one color for a polished look."
          },
          {
            "type": "p",
            "text": "Step six: choose your feed style. Decide on one consistent feel, like bright and airy or bold and moody, and use the same editing preset on every photo. Consistency makes your profile look like a brand."
          },
          {
            "type": "p",
            "text": "Step seven: plan your first nine posts. Before you announce your account, post nine strong images so your grid looks complete when people arrive. Mix them: a headshot, a full-length shot, a styled look, a movement shot, a candid, and repeat. Use your top five poses."
          },
          {
            "type": "p",
            "text": "Step eight: write strong captions. Keep them short, honest, and specific about what each photo is. Credit photographers and stylists when they're involved. And tag our program page on every post."
          },
          {
            "type": "p",
            "text": "Step nine: follow and engage. Follow photographers, stylists, brands, and other Model Me Pro models. Leave genuine comments. Your account grows faster when you're part of the community."
          },
          {
            "type": "p",
            "text": "A few things to avoid: buying followers, heavy face-altering filters, posting party photos that don't fit your brand, and arguing in comments. Everything on this account is part of your professional reputation."
          },
          {
            "type": "p",
            "text": "Your practice: set up or update your account using all nine steps. Post your first nine images with consistent editing and specific captions, tagging our program page on every post. Then share a screenshot of your finished profile and tag our program page."
          }
        ]
      },
      {
        "slug": "showing-the-new-you",
        "title": "Showing the New You",
        "minutes": 3,
        "dek": "Posts that show the work you have done and who you have become.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're showing the new you. Through this program, you've done real work. You set goals, trained your focus, committed to self work, practiced posing and runway, learned to network, and built your on-camera presence. Your social media should show the person you've become."
          },
          {
            "type": "p",
            "text": "Start by seeing the difference yourself. Find a photo of yourself from before you started this program, and put it next to one of your newest. Look at your posture, your angles, your expression, your eyes, and your confidence. That difference is the result of your work. Let it make you proud."
          },
          {
            "type": "p",
            "text": "Now let's plan posts that show the new you."
          },
          {
            "type": "p",
            "text": "The transformation post. Share a before-and-after side by side, with a caption about what changed and what you learned. You don't have to share anything you're not comfortable with. Focus on growth, like confidence, posing, or presence, not on comparing your body. Transformation posts are powerful because people love seeing real progress."
          },
          {
            "type": "p",
            "text": "The signature pose post. Post your strongest pose from your top five, with a caption about how you discovered it works best for you."
          },
          {
            "type": "p",
            "text": "The range carousel. Show three different looks, like commercial, fashion, and glam, in one post. This shows brands what you can do."
          },
          {
            "type": "p",
            "text": "The behind-the-scenes post. Share a clip of you practicing your walk, setting up your self-shoot, or running your last adjustment check. People connect with the work behind the result."
          },
          {
            "type": "p",
            "text": "The milestone post. Celebrate wins: thirty days of posting, completing a course, your first test shoot, your first event. Every milestone shows your commitment."
          },
          {
            "type": "p",
            "text": "The lesson post. Share one thing you learned, like a lighting tip or a posing trick, with a photo that shows it. Teaching what you've learned shows confidence and expertise."
          },
          {
            "type": "p",
            "text": "Write captions that feel like the new you. Confident, positive, and honest. Instead of \"Not sure about this one lol,\" write, \"Working on my three-quarter angle in natural light.\" Speak about yourself the way a professional would. Avoid putting yourself down, even as a joke."
          },
          {
            "type": "p",
            "text": "Keep your story consistent. Your posts, captions, bio, and behavior should all match the person you're becoming. When brands look at your profile, they should see someone confident, professional, and growing."
          },
          {
            "type": "p",
            "text": "Post consistently. You already built a daily posting habit on your Model Me Pro feed. Keep it going here, because consistency is how a public audience grows. Use a content bank so you always have something ready. Batch your self-shoots, editing, and captions to make daily posting easy."
          },
          {
            "type": "p",
            "text": "Every time you post, you're making a public statement: this is who I am now. That's a powerful act of self-belief. Each post builds your portfolio, your presence, and your confidence."
          },
          {
            "type": "p",
            "text": "Your practice: create one transformation post and one range carousel this week, using the guidance from this lesson. Write captions that sound like the confident, professional new you. Post them and tag our program page."
          }
        ]
      },
      {
        "slug": "your-portfolio-on-the-model-me-pro-platform",
        "title": "Your Portfolio on the Model Me Pro Platform",
        "minutes": 3,
        "dek": "Your professional home base, built with our coaching.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're building your portfolio on the Model Me Pro platform. Our private platform is where your coaching happens, your progress is tracked, and your growth is seen by our team and by the agents and industry professionals in our community. Your portfolio here is your professional home base."
          },
          {
            "type": "p",
            "text": "A portfolio, often called your book, is a short, current collection of your best work. It's not an archive of every photo you've ever taken. It's a clear argument for how you look and what you can do."
          },
          {
            "type": "p",
            "text": "What belongs in your platform portfolio? Start with one strong headshot that shows your face clearly as it looks today. Add a full-length shot so people can see your proportions. Include range: a commercial image with a natural smile, a fashion or editorial image with a strong expression, and if it fits your goals, a fitness, swim, or beauty image. Add one or two images with movement or personality. And include your best work from test shoots, events, or projects."
          },
          {
            "type": "p",
            "text": "Keep it to about ten to fifteen strong images. Ten great photos beat thirty average ones. Every weak image makes your strong images look weaker."
          },
          {
            "type": "p",
            "text": "Order matters. Lead with your strongest, most current headshot. Follow with a full-length shot. Then show your main style, then your range, and end with another very strong image. Strong first, strong last, clear story in between."
          },
          {
            "type": "p",
            "text": "Add short, accurate captions. \"Commercial self-shoot, natural light.\" \"Test shoot with photographer Maria Lopez.\" \"Model Me Pro event, Las Vegas.\" Never exaggerate. Accuracy builds trust."
          },
          {
            "type": "p",
            "text": "Add your digitals. Digitals are simple, unedited photos in natural light, with minimal makeup and basic fitted clothing. Include a straight-on headshot, profile headshots, a straight-on full-length shot, and a profile full-length shot. Retake them whenever your look changes."
          },
          {
            "type": "p",
            "text": "Use your coaching. Our coaches can review your portfolio and help you choose and order your images. Ask for feedback, listen with an open mind, and make adjustments. Coaching is one of the biggest advantages of being on our platform. It helps you see what others see."
          },
          {
            "type": "p",
            "text": "Show your progress. The platform lets our team and community see how you're growing. Update your portfolio as you create stronger images. Keep your posting streak alive. Professionals notice models who keep improving."
          },
          {
            "type": "p",
            "text": "Keep it current. Review your portfolio every month or two. Replace older or weaker images with new ones. Update your stats and digitals whenever anything changes."
          },
          {
            "type": "p",
            "text": "Match your public account. Your platform portfolio and your public social media should look like the same person: current, recognizable, and professional. When someone moves from one to the other, everything should line up."
          },
          {
            "type": "p",
            "text": "Your practice: build or update your portfolio on the Model Me Pro platform with ten to fifteen of your strongest images in a clear order, each with an accurate caption, plus a current set of digitals. Ask a coach for feedback on your selection. Then post your strongest portfolio image publicly and tag our program page."
          }
        ]
      },
      {
        "slug": "shout-us-out-and-tag-model-me-pro",
        "title": "Shout Us Out and Tag Model Me Pro",
        "minutes": 3,
        "dek": "Tag the program page on your new public Instagram to show where the new you came from.",
        "blocks": [
          {
            "type": "p",
            "text": "In this lesson, we're talking about shouting us out and tagging Model Me Pro on your new public Instagram. During the program, you posted on your private Model Me Pro feed. Now that you're taking the newer version of you public, tagging us connects your new account to the program that helped you build it."
          },
          {
            "type": "p",
            "text": "First, tagging shows where your transformation came from. People will see the confident, polished model on your new account. The tag tells them how you got there: through real training, coaching, and work."
          },
          {
            "type": "p",
            "text": "Second, tagging gets you seen. When you tag our page, your post can be discovered by our team, our community, and the industry professionals who follow us. Strong posts may be reposted or featured on our page, putting your work in front of a much bigger audience. Being featured isn't guaranteed, but you can only be considered if we can see your work."
          },
          {
            "type": "p",
            "text": "Third, tagging connects you to the community. Other Model Me Pro models find you through the tag. They comment, follow, and support your posts, and you can do the same for them. A strong community lifts everyone."
          },
          {
            "type": "p",
            "text": "Fourth, tagging tells your story. When people see \"Model Me Pro\" on your posts, they understand that you're training, growing, and serious about your career. It shows brands you're investing in yourself."
          },
          {
            "type": "p",
            "text": "Here's how to tag every time."
          },
          {
            "type": "p",
            "text": "Tag the program page in the photo itself and mention it in your caption."
          },
          {
            "type": "p",
            "text": "Use the program hashtag on every post."
          },
          {
            "type": "p",
            "text": "For Stories, add the program page tag as a mention so it's visible."
          },
          {
            "type": "p",
            "text": "Keep your account public, and follow the program page, so your tags come through."
          },
          {
            "type": "p",
            "text": "Double-check before you post. Make it part of your routine, like checking your lighting."
          },
          {
            "type": "p",
            "text": "Now, the shout out. Beyond the tag, share your journey. Tell your audience what you're learning and how the coaching is helping. A simple caption works: \"Working on my three-quarter angle with my Model Me Pro coaching. Loving how my confidence is growing.\" Shout outs show gratitude, they help other aspiring models discover the program, and they show brands you're committed to growth."
          },
          {
            "type": "p",
            "text": "Describe your connection accurately. You're a Model Me Pro model, a member of the Model Me Pro program, or training with Model Me Pro. You're not an employee, and you don't speak on the company's behalf."
          },
          {
            "type": "p",
            "text": "Celebrate others too. Tag other Model Me Pro models when you shoot together, and share their wins. When everyone shows up for each other, the whole community grows."
          },
          {
            "type": "p",
            "text": "Every tagged post is proof of the newer version of you: the work you've done, the discipline you've built, and the confidence you've earned. Share it proudly."
          },
          {
            "type": "p",
            "text": "Your practice: review the posts on your new account and make sure each one tags the program page. This week, post one shout out about your Model Me Pro journey, sharing one thing the coaching has helped you improve. Tag our program page and use the program hashtag."
          }
        ]
      }
    ]
  }
];

export function getCourse(slug: string | undefined): Course | undefined {
  const course = orderedCourses(courses).find((item) => item.slug === slug);
  if (!course) return undefined;
  return { ...course, lessons: lessonsForCourse(course) };
}

export function getLesson(course: Course, slug: string | undefined): Lesson | undefined {
  return course.lessons.find((lesson) => lesson.slug === slug);
}

export function nextCourse(slug: string): Course | undefined {
  const list = orderedCourses(courses);
  const index = list.findIndex((course) => course.slug === slug);
  if (index < 0 || index >= list.length - 1) return undefined;
  return list[index + 1];
}
