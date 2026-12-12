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
    slug: "goals",
    number: "01",
    title: "Goals",
    kicker: "What you want",
    summary:
      "Make a clear list of goals so you walk in knowing what you want.",
    lessons: [
      {
        slug: "write-the-list",
        title: "Write the list",
        minutes: 8,
        dek: "A goal you have not written down is still a wish. The list is how you find out what you actually want.",
        blocks: [
          {
            type: "p",
            text: "Before you can be confident in a room, you need a page that says what you are there for. Most people carry a fog of wants: a better book, a trip, a feeling of being taken seriously, a picture they saw and hoped was their future. Fog does not tell you what to practice on Tuesday. A list does. This lesson is only the writing. You are not choosing yet, and you are not performing a five-year plan.",
          },
          {
            type: "h",
            text: "Three kinds of goals, kept apart",
          },
          {
            type: "p",
            text: "Write in three short columns. Work: the photographs, events, and rooms you want to be in. Craft: the skills you want in your body, such as a walk you can repeat, a pose you can find, a sentence you can say. Self: how you want to operate while you do those things, including the way you want to feel when someone asks what you are pursuing. If a line could sit in two columns, put it where you would notice if it were missing. Do not write \"be successful.\" Write the thing you would recognize if it happened.",
          },
          {
            type: "h",
            text: "Make each line specific enough to test",
          },
          {
            type: "p",
            text: "\"Get seen\" cannot be checked. \"Have a current book I can hand someone without explaining it\" can. \"Be confident\" cannot. \"Walk into one event able to say what I want in a single sentence\" can. Give each goal a season if you know one, and leave the date off if you do not. A false date is a way of pretending the goal is more finished than it is. Truth is more useful than a tidy calendar.",
          },
          {
            type: "quote",
            text: "If you cannot tell whether it happened, it is not on the list yet.",
          },
          {
            type: "p",
            text: "Set a timer for twenty minutes and write without editing. Then read the page once and cross out anything you wrote because it sounded like a person you follow, not like you. What remains is the raw list. Keep it where you will see it: one note on your phone, or one page in a notebook. Do not spread it across five apps. You will choose a focus in the next lesson. Today the work is to have the whole want, in your own words, in one place.",
          },
          {
            type: "list",
            title: "A list you can use",
            items: [
              "Three columns: work, craft, and self.",
              "Each line names something you could recognize.",
              "Nothing is there only because it sounds impressive.",
              "The page lives in one place.",
              "You have not ranked it yet.",
            ],
          },
        ],
      },
      {
        slug: "goals-lesson-2",
        title: "Lesson 2 coming soon",
        minutes: 5,
        dek: "Lesson 2 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
      {
        slug: "goals-lesson-3",
        title: "Lesson 3 coming soon",
        minutes: 5,
        dek: "Lesson 3 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
      {
        slug: "goals-lesson-4",
        title: "Lesson 4 coming soon",
        minutes: 5,
        dek: "Lesson 4 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
      {
        slug: "goals-lesson-5",
        title: "Lesson 5 coming soon",
        minutes: 5,
        dek: "Lesson 5 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
    ],
  },
  {
    slug: "focus",
    number: "02",
    title: "Focus",
    kicker: "What comes first",
    summary:
      "Choose a focus for this season and turn it into work you can finish.",
    lessons: [
      {
        slug: "choose-a-focus",
        title: "Choose a focus",
        minutes: 7,
        dek: "The list can be long. The focus is the small part you are actually working this season.",
        blocks: [
          {
            type: "p",
            text: "A full list is honest. It is also too wide to practice. Goal focus is the decision to work one or two lines until they change how you show up, and to let the rest of the list wait without deleting it. People lose confidence when every day starts with twelve priorities. They feel authentic when the thing they are doing matches the thing they said mattered.",
          },
          {
            type: "h",
            text: "Pick what this season can hold",
          },
          {
            type: "p",
            text: "Read the list and mark the lines that would still matter if the next three months were ordinary: no surprise trip, no sudden feature, just the practice you can actually do. Choose one work goal and one craft or self goal. If you cannot choose, ask which line would make the others easier. A clear book makes the introduction easier. A sentence you trust makes the room easier. A walk you can repeat makes the photograph easier. Prefer the goal that opens the next honest action, not the one that flatters you most.",
          },
          {
            type: "h",
            text: "Write the focus as a job",
          },
          {
            type: "p",
            text: "Under the two lines, write what you will do in the next two weeks. Not the outcome. The work. \"Edit the book to eight frames and say why each one is there.\" \"Rehearse the introduction until it fits in one breath.\" \"Take the three poses again and keep only the ones I can repeat.\" A focus without a job is a wish you circled. The job is small enough to finish and close enough to the goal that finishing it teaches you whether the goal is real.",
          },
          {
            type: "p",
            text: "Look at the focus again in a month, not every morning. If a line has stopped being true, replace it and write down why. If it is still true and you have been avoiding the job, the focus is not the problem. Return to the job. The rest of the list stays written so you are not pretending those wants do not exist. They are simply not today's work.",
          },
          {
            type: "list",
            title: "A focus that can survive a month",
            items: [
              "One work goal and one craft or self goal.",
              "Each one has a job for the next two weeks.",
              "You can say the focus out loud in one sentence.",
              "The rest of the list is saved, not shredded.",
              "You will reread it in a month, not every hour.",
            ],
          },
        ],
      },
      {
        slug: "focus-lesson-2",
        title: "Lesson 2 coming soon",
        minutes: 5,
        dek: "Lesson 2 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
      {
        slug: "focus-lesson-3",
        title: "Lesson 3 coming soon",
        minutes: 5,
        dek: "Lesson 3 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
      {
        slug: "focus-lesson-4",
        title: "Lesson 4 coming soon",
        minutes: 5,
        dek: "Lesson 4 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
      {
        slug: "focus-lesson-5",
        title: "Lesson 5 coming soon",
        minutes: 5,
        dek: "Lesson 5 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
    ],
  },
  {
    slug: "self-work",
    number: "03",
    title: "Self Work",
    kicker: "Private practice",
    summary:
      "Do the private self work that builds usable confidence and repeatable authenticity.",
    lessons: [
      {
        slug: "do-the-self-work",
        title: "Do the self work",
        minutes: 8,
        dek: "Self work is the private practice that makes the public goal believable, including to you.",
        blocks: [
          {
            type: "p",
            text: "The list says what you want. Self work is how you become a person who can carry it without borrowing a personality. It is not a speech about your dream. It is the unglamorous hour: the practice you do when nobody is booking you, the edit you make when nobody is asking for the book, and the honest note you write about what you avoided. Confidence that skips this part is a costume. It comes off the first time someone asks a plain question.",
          },
          {
            type: "h",
            text: "What the hour is for",
          },
          {
            type: "p",
            text: "Give the self work a repeating hour you can keep. In that hour, do one piece of the focus and one piece of honesty. The piece of the focus might be the walk, the three poses, the digitals, the caption, or the follow-up you owe. The piece of honesty is a few lines: what you did, what you skipped, and whether the goal still sounds like you when you say it alone. If it only sounds like you when you are explaining it to someone else, it is not yours yet. Stay with that. Do not replace the goal in the same hour. Notice it, and come back on the monthly read.",
          },
          {
            type: "h",
            text: "Keep it physical and specific",
          },
          {
            type: "p",
            text: "Self work fails when it turns into a mood. \"Work on my confidence\" is a mood. \"Say my focus sentence into the phone, watch it once, and note the moment I look away\" is work. \"Be more authentic\" is a mood. \"Compare my introduction, my book, and my last post, and write the one place they disagree\" is work. The disagreement is useful. It shows you which version you are actually living. Choose that one, or change the practice until the versions match. Do not collect a fourth version for the occasion.",
          },
          {
            type: "quote",
            text: "The private hour is where the public sentence gets its spine.",
          },
          {
            type: "p",
            text: "Protect the hour the way you would protect a call time. Put the phone in another room unless it is the tool for the exercise. When you finish, stop. More self work than you planned becomes rumination, and rumination is not the same as knowing what you want. You are building a person who can walk into a room and operate, not a person who has thought about the room forever.",
          },
          {
            type: "list",
            title: "One hour, kept",
            items: [
              "A time you can repeat.",
              "One piece of the focus, done.",
              "A few lines on what you skipped.",
              "One check: does the goal still sound like you alone?",
              "A stop, so the hour does not become the whole day.",
            ],
          },
        ],
      },
      {
        slug: "confidence-you-can-use",
        title: "Confidence you can use",
        minutes: 7,
        dek: "Usable confidence is knowing the next action because you know what you want. It is not a performance of certainty.",
        blocks: [
          {
            type: "p",
            text: "People try to feel confident before they have decided anything. The feeling does not arrive on command. What you can build is a way of operating: you know the focus, you know the job in front of you, and you can say both without a speech. That is confidence another person can actually meet. A bright mood that collapses when the question is specific is not confidence. It is hope with good posture.",
          },
          {
            type: "h",
            text: "One sentence, then the next action",
          },
          {
            type: "p",
            text: "Before an event, a meeting, or a camera, write two lines. Line one is the focus, in the words from your list. Line two is the action you will take in that room: the introduction, the pose, the question, the follow-up you intend to send. Read them once. Then go do line two. If you feel unsteady, you do not need a new personality. You need to return to the two lines. Uncertainty is allowed. Forgetting what you came to do is what makes you look lost.",
          },
          {
            type: "h",
            text: "Do not borrow a louder version",
          },
          {
            type: "p",
            text: "Confidence gets cheap when you inflate the goal to match the room. If your focus is a clear book and a true introduction, do not announce a career you have not started. The quiet version, said cleanly, is stronger than a large version you have to defend. Practice the sentence at home until you can say it and stop. The stop is part of the confidence. People trust a person who knows when the answer is finished.",
          },
          {
            type: "p",
            text: "After the room, write what happened in three lines: what you did from the list, what you avoided, and whether you still want the same focus. Confidence grows when the record matches the intention often enough that you believe yourself. If the record is full of avoidance, the remedy is a smaller job, not a louder claim. You are training a person who can operate on an ordinary day, which is the only kind of confidence that lasts past the entrance.",
          },
          {
            type: "list",
            title: "Before you walk in",
            items: [
              "The focus fits in one sentence.",
              "You know the one action this room is for.",
              "You can say it and stop.",
              "You are not announcing a result you do not have.",
              "You know where you will write the three lines afterward.",
            ],
          },
        ],
      },
      {
        slug: "authenticity-you-can-repeat",
        title: "Authenticity you can repeat",
        minutes: 8,
        dek: "Authenticity is the match between what you want, what you show, and how you act. It has to be repeatable, not a mood.",
        blocks: [
          {
            type: "p",
            text: "Authenticity is not a style you put on for a caption. It is the agreement between the list, the focus, the book, the way you introduce yourself, and the way you behave when the day is ordinary. If those pieces describe different people, you will feel like a fraud even when everyone is being kind, because you can hear the seam. The work is to close the seam until you can repeat the same person.",
          },
          {
            type: "h",
            text: "Find the disagreement on purpose",
          },
          {
            type: "p",
            text: "Lay four things next to each other: the focus sentence, the first image in the book, the line on your profile, and the introduction you actually use. Read them as if you were a stranger. Where do they argue? A book that is all experiment and a sentence that asks for commercial work is an argument. A profile that claims a life the list does not mention is an argument. Choose the version that matches what you wrote when you were alone. Change the other pieces to meet it. Do not keep both and hope the room picks the one you prefer today.",
          },
          {
            type: "h",
            text: "Operate as that person",
          },
          {
            type: "p",
            text: "In the room, authenticity looks plain. You answer the question you were asked. You show the work you actually have. You follow up on the conversation you actually had. You do not invent a warmer, harder, or more successful edition of yourself because the lighting is good. The posing, the walk, and the clothes still matter. They are how this person is seen. They are not a replacement for the person. If a choice would impress the room and betray the list, do not make it and call it growth. Growth is a change you make on the list first, in writing, where you can see it.",
          },
          {
            type: "quote",
            text: "Be the same person in the notebook, the book, and the room.",
          },
          {
            type: "p",
            text: "Repeat it until it is boring. Boring is the point. A person who knows what they want does not need a new identity for each event. They need the list, the focus, the hour of self work, and the nerve to act like those things are true. That is confidence. That is authenticity. They are not feelings you wait for. They are the result of having decided, and of letting the decision show.",
          },
          {
            type: "list",
            title: "A check you can do before you leave",
            items: [
              "The focus sentence, the book, and the introduction agree.",
              "You can point to the goal without a new story.",
              "The action you planned is still the action you will take.",
              "Nothing you are about to say is a person you have not written down.",
              "You could do this version again next time.",
            ],
          },
        ],
      },
      {
        slug: "self-work-lesson-4",
        title: "Lesson 4 coming soon",
        minutes: 5,
        dek: "Lesson 4 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
      {
        slug: "self-work-lesson-5",
        title: "Lesson 5 coming soon",
        minutes: 5,
        dek: "Lesson 5 is coming soon.",
        blocks: [
          {
            type: "p",
            text: "This lesson is coming soon.",
          },
        ],
      },
    ],
  },
  {
    slug: "posing",
    number: "04",
    title: "Posing",
    kicker: "The still frame",
    summary:
      "How to hold a photograph when a set moves fast: weight, angle, hands, and eyes.",
    lessons: [
      {
        slug: "where-the-weight-sits",
        title: "Where the weight sits",
        minutes: 8,
        dek: "A photograph reads balance before it reads clothes. Put the weight where the camera can understand it.",
        blocks: [
          {
            type: "p",
            text: "Most people stand as if they are waiting for a bus: weight even, knees stiff, shoulders square to the lens. A camera makes that stance look smaller than the person wearing it. The first skill in posing is not a face. It is deciding which leg is holding you up, and committing to it.",
          },
          {
            type: "h",
            text: "One hip, not both",
          },
          {
            type: "p",
            text: "Shift your weight onto one leg until the other knee softens and the hip on the standing leg rises. That rise is the line. If you cannot feel the shift in the standing foot, you have not moved enough, and the picture will look undecided. Keep the standing knee from snapping all the way back. A stiff knee reads as strain, and strain shows up in the shoulder a second later.",
          },
          {
            type: "h",
            text: "Angle the body, leave the face available",
          },
          {
            type: "p",
            text: "Turn the torso about three-quarters away from the lens, then bring the eyes back toward the camera. The body gives the frame a side. The face gives it a person. Square both and you get a document photo. Turn both away and you disappear into profile. The useful picture lives between those two mistakes.",
          },
          {
            type: "h",
            text: "The jaw has a shadow. Use a small one.",
          },
          {
            type: "p",
            text: "Lengthen the back of the neck as if a string is tied an inch behind the crown. Drop the chin a fraction, not a bow. Too high and the nostrils run the picture. Too low and you fold the neck. The quiet place is a long neck, a released jaw, and eyes that are level with the lens rather than hunting for it.",
          },
          {
            type: "quote",
            text: "The pose is finished when you can breathe inside it.",
          },
          {
            type: "p",
            text: "On a Model Me Pro event shoot, frames happen while the room keeps moving. The founder is there to video and to host photographs for Fasheek magazine. You will not get a private hour to invent a pose from nothing. The work is finding this line on a short count, holding it for the shutter, and being able to find it again without a speech.",
          },
          {
            type: "list",
            title: "Ten minutes, on your own",
            items: [
              "Stand side-on to a mirror and shift your weight until one hip is clearly higher.",
              "Turn the chest away, then bring only the eyes back.",
              "Lift the chin too high, then too low, and stop in the middle.",
              "Take eight phone frames. Keep the two where the standing leg is obvious.",
              "Write one sentence about what you did, not about what you wish you looked like.",
            ],
          },
        ],
      },
      {
        slug: "hands-eyes-and-the-last-adjustment",
        title: "Hands, eyes, and the last adjustment",
        minutes: 7,
        dek: "The frame is usually lost in the fingers or the stare. Finish those, then stop moving.",
        blocks: [
          {
            type: "p",
            text: "A strong line can still fail in the last second. Hands curl into fists. Eyes lock so hard the face stops looking like a person. Shoulders creep up while you wait for the shutter. This lesson is the last ten percent, which is where most event photographs are won or wasted.",
          },
          {
            type: "h",
            text: "Hands tell on you",
          },
          {
            type: "p",
            text: "Fists, clawed fingers, and hands glued flat to the thighs all read as nerves. Give the fingers a job that is almost nothing: a light touch at the hip, one hand in a pocket with the thumb out, or the fingers relaxed along a lapel. Separate the fingers a little. If you can see tension in the tendons, shake the hand off-camera and replace it, do not negotiate with it in frame.",
          },
          {
            type: "h",
            text: "Eyes need a place to land",
          },
          {
            type: "p",
            text: "Pick a point, not a mood. If the direction is to look in the lens, look at the glass, not at the photographer's forehead and not past the camera into the room. Blink before the frame, not during your guess of it. A stare with no blink for thirty seconds photographs as alarm. Soften the lower lid. You are looking at someone, not proving you can hold still.",
          },
          {
            type: "h",
            text: "Stop adjusting out loud",
          },
          {
            type: "p",
            text: "When someone says you look good, believe the frame in front of you for one more exposure before you fix your hair. Endless micro-adjustments make every file a different person. Choose the pose, check the hands, set the eyes, and let three frames happen. Then change on purpose.",
          },
          {
            type: "p",
            text: "Event light is rarely a studio. You may be near a window, a practical lamp, or open shade outside a venue. Turn your face toward the brighter side unless you are asked not to. Do not wait for perfect light to practice the hands. The habit has to survive a busy room.",
          },
          {
            type: "list",
            title: "A last-pass checklist",
            items: [
              "Weight is on one leg.",
              "Shoulders are down, away from the ears.",
              "Fingers are separated and not gripping.",
              "Jaw is released. Neck is long.",
              "Eyes have one specific place to look.",
              "You can take a breath without breaking the line.",
            ],
          },
        ],
      },
      {
        slug: "the-brighter-side",
        title: "The brighter side",
        minutes: 7,
        dek: "Event light is whatever the room already has. Turn toward it before you build a pose the shadow will erase.",
        blocks: [
          {
            type: "p",
            text: "A studio can put a light where a photographer wants it. An event cannot. You will be near a window, under a chandelier, beside a step-and-repeat, or in open shade outside a door. The line from the first lesson still matters. It will not survive if your face is in the dark half of the frame and the bright half is a wall.",
          },
          {
            type: "h",
            text: "Find the light before you find the angle",
          },
          {
            type: "p",
            text: "Look for the brightest area that is not a bare bulb in your eyes. A window, a doorway, a white wall bouncing daylight, even a pale tablecloth. Put your face on that side. If you cannot move the group, turn your body so the brighter side hits the cheek you want the camera to read. Overhead light from a ceiling can dig shadows under the eyes. Lift the chin only a fraction, the way you already practiced, and if you can, step out from directly under the fixture.",
          },
          {
            type: "h",
            text: "Open shade is a tool",
          },
          {
            type: "p",
            text: "Direct sun on a sidewalk will squint you shut and blow out a white shirt. A step into the shade of a building, with the open sky still in front of you, is often the best light at an outdoor event. Face the open side, not the wall. If someone asks you to stand in full sun, do it for the frame they need, then ask whether a second frame in the shade is useful. You are cooperating. You are not hiding from the camera.",
          },
          {
            type: "quote",
            text: "Turn the face toward the light you have. Do not wait for the light you wanted.",
          },
          {
            type: "p",
            text: "Phone practice is enough. Stand by a window at home. Shoot one frame facing the glass and one facing the room. The difference is the lesson. At the event, make that choice in the first three seconds, then set your weight, hands, and eyes. Light first, then the pose. The other order wastes the shutter.",
          },
          {
            type: "list",
            title: "A light check you can do without a meter",
            items: [
              "Name the brightest soft source in the space before you pose.",
              "Put that source on the side of your face, not behind your head.",
              "If you are squinting, you are in harder light than the picture needs.",
              "Take one frame, look once, and move if the eyes have gone black.",
              "Then stop hunting and hold the pose.",
            ],
          },
        ],
      },
      {
        slug: "three-poses-on-purpose",
        title: "Three poses, on purpose",
        minutes: 8,
        dek: "A set moves faster than a new idea. Keep three poses you can find again without a conference.",
        blocks: [
          {
            type: "p",
            text: "People lose photographs in the gap between poses. They drop the shoulders, look at the floor, and invent something new while the shutter is still going. You do not need twenty poses. You need three you can repeat when someone says \"again,\" and a way to move from one to the next that does not collapse the line.",
          },
          {
            type: "h",
            text: "Name them so you can call them up",
          },
          {
            type: "p",
            text: "Pose one: weight on the back leg, front knee soft, hands light at the hip, eyes in the lens. Pose two: the same weight, torso turned a little farther, eyes just off the lens toward the brighter side of the room. Pose three: a seated or leaning version if the set has a chair or a wall, still with one hip higher than the other and the neck long. If you are standing the whole time, pose three can be a closer step toward the camera with the hands changed and nothing else. Write the three down in your own words. A pose you cannot describe, you cannot find again.",
          },
          {
            type: "h",
            text: "Change on a count, not on a feeling",
          },
          {
            type: "p",
            text: "Hold a pose for three frames, or for a slow count of four if nobody is counting for you. Then move one thing: the hands, or the angle of the chest, or which leg holds the weight. Not all three. The picture of you mid-change is usually the one you will hate, so move, arrive, and settle before you expect another frame. If the photographer is shooting continuously, they will still get the transition. Your job is to spend more time arrived than in transit.",
          },
          {
            type: "p",
            text: "At a Model Me Pro event the founder is there to video and to host photographs for Fasheek magazine. The count will be short. Rehearse the three poses at home until the order is boring. Boring is what you want. On the day you can spend your attention on the light and the other people, because the poses are already in your body.",
          },
          {
            type: "list",
            title: "Build the set this week",
            items: [
              "Photograph pose one, pose two, and pose three against a plain wall.",
              "Do them in that order, then in reverse, without looking at the phone between frames.",
              "Check that the standing leg is obvious in each one.",
              "Throw out any pose you cannot repeat on the second try.",
              "Keep the three. Stop collecting a fourth until these are reliable.",
            ],
          },
        ],
      },
      {
        slug: "the-group-frame",
        title: "The group frame",
        minutes: 7,
        dek: "A photograph with other people is still a picture of you. Stand where the lens can see your face, and leave room for theirs.",
        blocks: [
          {
            type: "p",
            text: "Event photographs are often groups. Two people, a lineup, a loose cluster after a conversation. The skills you practiced alone still apply, and a new problem shows up: someone else's shoulder, someone else's plan for the center, and your own urge to disappear or to shove forward.",
          },
          {
            type: "h",
            text: "See the lens, then place the shoulder",
          },
          {
            type: "p",
            text: "Find the camera before you lock arms with anyone. If you are on the end, angle your chest in and keep the near shoulder slightly back so it does not become a wall in front of the person beside you. If you are in the middle, stand half a step behind the people on either side only if they are shorter or the frame is tight. Otherwise stay on the same plane. A half-step that hides your face is not politeness. It is a wasted frame.",
          },
          {
            type: "h",
            text: "Hands in a group",
          },
          {
            type: "p",
            text: "Do not clamp a stranger's arm unless you know them and the picture is casual enough for it. A light hand at your own side, or hands lightly in front of you, keeps the frame clean. If the group links arms, match the pressure they use. A dead-fish hand and a grip both photograph badly. Your face still needs the long neck and the released jaw. A group is not permission to quit the pose.",
          },
          {
            type: "quote",
            text: "Leave a little air between shoulders. Faces need it more than the frame needs a crowd.",
          },
          {
            type: "p",
            text: "Look at the lens when the picture is a group picture, unless you are asked to look at one another. Mixed eyelines make a lineup look like six separate conversations. If you cannot see the lens because someone is in front of you, move. Say \"I can't see the camera\" once, and step. Do not narrate it. After the frame, step out so the next combination can happen. Lingering in the back of someone else's picture is how you end up as a blurry extra.",
          },
          {
            type: "list",
            title: "Before the group shutter",
            items: [
              "You can see the lens with both eyes.",
              "Your shoulder is not covering the person beside you.",
              "Weight is still on one leg, even in a lineup.",
              "You know where your hands are.",
              "You will step out when the frame is done.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "runway",
    number: "05",
    title: "Runway",
    kicker: "The line of the walk",
    summary:
      "Pace, posture, turns, and how to recover in public without announcing the mistake.",
    lessons: [
      {
        slug: "pace-and-posture",
        title: "Pace and posture",
        minutes: 8,
        dek: "The walk is a straight line, a steady tempo, and a body that does not apologize on the way.",
        blocks: [
          {
            type: "p",
            text: "Runway skill is not a costume. It is a way of crossing a distance so people can actually see you. You may use it on a literal runway. You will use the same posture when you cross a crowded event, because slouching through a room makes the coaching irrelevant.",
          },
          {
            type: "h",
            text: "The line is narrower than you think",
          },
          {
            type: "p",
            text: "Imagine a line on the floor the width of one shoe. Feet land on that line, one in front of the other, not on two parallel tracks. Hips stay level enough to be smooth, not so rigid that you waddle. Shoulders stay over the hips. If the shoulders sway to compensate, the feet are too far apart.",
          },
          {
            type: "h",
            text: "Tempo before drama",
          },
          {
            type: "p",
            text: "Pick a tempo you can repeat for the length of the room. Count a quiet four in your head and let each step take the same amount of time. Rushing reads as nerves. Dragging reads as a pose you cannot walk in. Arms swing from the shoulder, close to the body, hands relaxed. Do not glue the arms to the sides, and do not conduct an orchestra.",
          },
          {
            type: "h",
            text: "The face is along for the walk",
          },
          {
            type: "p",
            text: "Look toward the end of the line, not at your feet and not at every person you pass. A glance down to check a hem tells the whole room you are unsure. If you need to see the floor, do it before you start. Chin stays where the posing lesson left it: long neck, jaw easy. Expression can be calm. It does not need to be a performance of confidence.",
          },
          {
            type: "quote",
            text: "If you can walk the line twice the same way, you can walk it when someone is watching.",
          },
          {
            type: "list",
            title: "Practice in a hallway",
            items: [
              "Mark a straight line with tape, eight to twelve paces.",
              "Walk it at one tempo. Turn. Walk it back at the same tempo.",
              "Film from the side once and from the front once.",
              "Watch for feet missing the line, shoulders rocking, and eyes dropping.",
              "Repeat only the piece that broke. Do not restart the whole personality.",
            ],
          },
        ],
      },
      {
        slug: "turns-and-recovery",
        title: "Turns, stops, and recovery",
        minutes: 7,
        dek: "The turn is a small, clean change of direction. The recovery is what you do when it is not.",
        blocks: [
          {
            type: "p",
            text: "People remember the end of the walk more than the middle. A messy stop, a grabbed wall, or a laugh that apologizes for a stumble will erase eight good steps. Practice the turn as its own skill, then practice continuing after something goes wrong.",
          },
          {
            type: "h",
            text: "Stop, then turn",
          },
          {
            type: "p",
            text: "Arrive at the end of the line with your weight on the front foot. Hold for a breath so the picture, if there is one, can happen. Then pivot on the ball of the back foot, bring the hips around, and send the eyes down the new direction before the second step. Do not spin for effect unless you have rehearsed that spin until it is boring. A simple pivot that finishes is better than a flourish you hope works.",
          },
          {
            type: "h",
            text: "When the shoe or the floor fails",
          },
          {
            type: "p",
            text: "If you stumble, shorten the next step, find the line, and keep the tempo. Do not freeze, point at the shoe, or restart from the top of the room unless someone in charge tells you to. Most rooms will forget a hitch if you do not host a conversation about it. If a strap actually breaks, step off the line, fix it or change shoes, and come back. Safety beats a finished pass.",
          },
          {
            type: "p",
            text: "Heels change the geometry. Practice in the shoes you intend to wear, on a hard floor, before you wear them in front of people. If you cannot walk a hallway in them without clutching a wall, they are not your event shoes yet. Bring a pair you can trust.",
          },
          {
            type: "p",
            text: "At a networking event you may never be given a runway. You will still stop in front of a person, turn to include someone who joined the circle, and cross a dance floor or a sidewalk without watching your feet. That is the same skill, minus the music. Model Me Pro does not book you onto a runway. This lesson teaches the walk so you can use it when you cross a room.",
          },
          {
            type: "list",
            title: "Rehearse the bad version",
            items: [
              "Walk the line and deliberately clip one foot. Recover without looking down.",
              "Stop, hold a count of two, pivot, and leave.",
              "Do one pass much slower than you want to. Notice what collapses.",
              "Ask a friend to stand at the end so you practice arriving at a person, not a wall.",
            ],
          },
        ],
      },
      {
        slug: "arms-and-a-quiet-swing",
        title: "Arms and a quiet swing",
        minutes: 6,
        dek: "The arms should move because you are walking, not because you are showing the arms.",
        blocks: [
          {
            type: "p",
            text: "A walk falls apart in the arms more often than in the feet. People pin them to their sides, or they swing them like they are clearing a path. Either one pulls the shoulder off the hip and the line you built in the first runway lesson goes with it. The arm is a consequence of the step. It is not a second performance.",
          },
          {
            type: "h",
            text: "From the shoulder, close to the body",
          },
          {
            type: "p",
            text: "Let the arm hang from the shoulder socket before you take a step. The elbow is soft. The hand is heavy and slightly open, thumb relaxed, fingers not spread into a star and not curled into a fist. When you walk, the arm swings a short distance, brushing the side of the hip rather than crossing in front of the body. If the hand passes the center of your torso, the swing is too big. If the hand never moves, you are holding it.",
          },
          {
            type: "h",
            text: "What the hands do at the stop",
          },
          {
            type: "p",
            text: "When you arrive and hold, the arms finish the swing and settle. Do not strike a new hand pose in the last step unless you rehearsed it as part of the stop. A last-second hand on the hip, invented in public, usually looks like you remembered you had hands. Choose the finish at home: arms simply down, or one hand light at the thigh. Then use that finish every time until it is dull.",
          },
          {
            type: "p",
            text: "Film a side view. Watch the clip once for the hands and once for whether the shoulders stay level. Ignore your face on these two viewings. If the shoulder lifts as the arm swings, the arm is initiating the movement. Start again from the shoulder hanging, and walk slower until the swing is small enough to forget.",
          },
          {
            type: "list",
            title: "A short arm check",
            items: [
              "Hands are open and not starring.",
              "The swing stays beside the hip.",
              "Elbows are not rigid and not flared.",
              "Shoulders stay down for the whole pass.",
              "The stop does not invent a new gesture.",
            ],
          },
        ],
      },
      {
        slug: "crossing-a-room",
        title: "Crossing a room",
        minutes: 8,
        dek: "Most of the walking you will do is not on a runway. The same line still gets you through a crowd without looking lost.",
        blocks: [
          {
            type: "p",
            text: "Model Me Pro does not book you onto a runway. This lesson teaches the walk so you can use it when a room, a sidewalk, or a short stretch of floor is the only stage you get. People decide whether to talk to you while you are still crossing toward them. A hurried weave, eyes on the carpet, tells them you are passing through. A steady cross tells them you meant to arrive.",
          },
          {
            type: "h",
            text: "Pick the far point before you move",
          },
          {
            type: "p",
            text: "Choose the person or the doorway you are walking toward before the first step. Keep your eyes there. If you need to pass people, angle the shoulders and let the feet follow, then put the eyes back on the far point. Do not scan every face on the way as if you are taking attendance. You can greet someone without turning the whole walk into a tour. A small nod is enough. Stopping for every hello means you never arrive where you were going.",
          },
          {
            type: "h",
            text: "Pace in a crowd",
          },
          {
            type: "p",
            text: "Match the room enough that you are not shoving, and keep your own tempo enough that you are not shuffling with the slowest person. Shorten the step when the space gets tight. Do not rise up on your toes to see over heads, and do not drop the chin to watch for feet. If you cannot see the floor and you need to, pause at the edge of the space and look, then walk. A pause is cleaner than a stumble you explain.",
          },
          {
            type: "quote",
            text: "Cross as if you have a person to meet. You usually do.",
          },
          {
            type: "p",
            text: "Practice in a grocery aisle or a long hallway with other people in it, not only on an empty line of tape. The skill is keeping the posture when someone cuts across you. Recover the line, keep the eyes up, and finish the cross. Then you are ready for a gala floor, a hotel lobby, or the walk from a door to a photo setup.",
          },
          {
            type: "list",
            title: "One cross, on purpose",
            items: [
              "Name the point you are walking to.",
              "Start only when you can see a path, even a narrow one.",
              "Keep the chin where the posing work left it.",
              "If someone is in your way, wait one beat, then go around.",
              "Arrive and stop. Do not drift past the person you came to see.",
            ],
          },
        ],
      },
      {
        slug: "shoes-and-the-first-five-steps",
        title: "Shoes and the first five steps",
        minutes: 7,
        dek: "The shoe you have not walked in is a costume. The first five steps are where an unrehearsed shoe shows.",
        blocks: [
          {
            type: "p",
            text: "New shoes lie. They feel fine while you stand in a mirror and they fail on step three, when the heel slips or the toe catches. The first five steps of any walk are where balance is still a decision. If those five steps are honest, the rest of the room is available to you. If they are a negotiation with a strap, the room watches the negotiation.",
          },
          {
            type: "h",
            text: "Rehearse the shoe, not the idea of it",
          },
          {
            type: "p",
            text: "Wear the actual pair on a hard floor at home for longer than a lap. Walk, stop, turn, and stand for two minutes. If you need a wall, they are not event shoes yet. Bring the pair you can already walk in, even if it is plainer. A plain shoe you can move in will photograph better than a statement shoe you are surviving. Scuff the sole of a slick leather heel before you wear it on stone. A fresh sole on a polished lobby floor is how people fall.",
          },
          {
            type: "h",
            text: "The first five steps have a job",
          },
          {
            type: "p",
            text: "Use them to find the tempo and the line, not to pose. Step one places the standing foot. Step two confirms the line is narrow. Steps three through five should already look like the middle of the walk. If you are still adjusting the ankle by step five, you started too soon. Step off, fix the shoe, and begin again. Nobody needs a long walk that opens with a limp you hope will go away.",
          },
          {
            type: "p",
            text: "Pack a backup you have also walked in. Events run long. A broken strap is not a moral failure. Changing shoes and returning to the line is cleaner than finishing a pass in a shoe that is coming apart. Tell the person running the setup if you need a moment. Then take it, and come back ready.",
          },
          {
            type: "list",
            title: "Before you leave the house",
            items: [
              "Walk the pair on a hard floor, including a turn.",
              "Scuff a slick sole.",
              "Confirm you can stand still in them for two minutes.",
              "Put a trusted backup pair in the bag.",
              "Decide the first five steps are part of the walk, not a warm-up the camera should ignore.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "networking",
    number: "06",
    title: "Networking",
    kicker: "On the platform and in public",
    summary:
      "How to network with other models on the platform, with agencies that reach out, and with people you meet in public.",
    lessons: [
      {
        slug: "start-the-conversation",
        title: "Meet other models here",
        minutes: 9,
        dek: "The private platform is a place to know other models, not a scoreboard.",
        blocks: [
          {
            type: "p",
            text: "Model Me Pro LLC offers a lesson. It is not an agency. The private platform is where members see one another, post, and answer. Use it to meet other models who are doing the same lessons. A connection here can become a person you actually work with later.",
          },
          {
            type: "h",
            text: "Start with a real person",
          },
          {
            type: "p",
            text: "Read what someone posted before you write to them. Name one specific thing: a challenge they finished, a question they asked, a detail in a photograph. Then say who you are in one sentence and why you are writing. \"I liked the note you wrote about walking into a room already nervous. I'm in the same lessons. How did you practice that?\" That is a start. \"Love this, let's collab\" is not.",
          },
          {
            type: "quote",
            text: "Know one person well enough that you could introduce them without reading their profile again.",
          },
          {
            type: "p",
            text: "Peer support is the point of the feed. Encouragement is fine. A conversation is better. If you only leave a reaction and never speak, you have not networked. If you write to everyone the same way, people can tell. Keep a short list of the models you have actually talked with: name, what you talked about, and whether you owe a reply.",
          },
          {
            type: "list",
            title: "A useful first message",
            items: [
              "One detail that proves you read their post.",
              "Your name and the lesson you are in.",
              "One question that is easy to answer.",
              "No claim that you are already booked together.",
            ],
          },
        ],
      },
      {
        slug: "an-introduction-that-lands",
        title: "When another model writes back",
        minutes: 8,
        dek: "Answer the person in front of you. Then leave the door open without inventing a job.",
        blocks: [
          {
            type: "p",
            text: "A reply from another model is the second half of the introduction. Do not switch into a pitch because they were polite. Stay with what they actually said. If they asked a question, answer it. If they told you something specific, use that, not a speech you saved for strangers.",
          },
          {
            type: "h",
            text: "Keep the exchange going",
          },
          {
            type: "p",
            text: "Two or three messages are enough to know whether you want to keep talking. Offer one concrete next step only if it is true: look at each other's recent digitals, compare how you are practicing the same lesson, or agree to say hello if you are both invited to the same event. Do not invent a shoot, a brand, or a date. Model Me Pro does not assign you a partner.",
          },
          {
            type: "h",
            text: "What you may say about the lesson",
          },
          {
            type: "p",
            text: "You may say you are in the lesson. You may say the private platform is where members talk. You may not say the company signed you. If a feature in Fasheek magazine or a covered trip is only a possibility, call it a possibility. People on the platform are learning the same limits.",
          },
          {
            type: "quote",
            text: "A reply that uses their words is worth more than a faster one that could have gone to anyone.",
          },
          {
            type: "list",
            title: "Before you send the next note",
            items: [
              "You answered the thing they asked.",
              "The next step, if any, is something you can actually do.",
              "You did not announce a job, a cover, or a contract.",
              "You could explain this conversation out loud without exaggerating it.",
            ],
          },
        ],
      },
      {
        slug: "the-note-the-next-day",
        title: "When an agency reaches out",
        minutes: 8,
        dek: "An agency message is a conversation you answer yourself. It is not a contract because it arrived.",
        blocks: [
          {
            type: "p",
            text: "Approved agencies can read profiles that members choose to show, and they can contact you. There is no booking fee for that. Model Me Pro is still not an agency, and a message in the platform is not a job. Read it the way you would read a note from a person: what they asked, what they did not ask, and what you can answer without inflating your work.",
          },
          {
            type: "h",
            text: "Answer the request in front of you",
          },
          {
            type: "p",
            text: "If they ask for digitals, send the short set you would hand to anyone: daylight, recent, and labeled clearly. If they ask what you are pursuing, use the one sentence you can say in public. If they ask for a date you cannot make, say so. Thank them for the specific request. Do not attach your whole archive, a rate you invented, or a paragraph about how ready you are for a cover.",
          },
          {
            type: "h",
            text: "What a reply is not",
          },
          {
            type: "p",
            text: "Do not pay anyone who messages you asking for a fee to be submitted, featured, or \"kept on file.\" Do not tell other models you are signed because an agency wrote once. If you want a second opinion, ask a person you already know on the platform to read the message with you. You still send the reply yourself. The company will not take the meeting for you.",
          },
          {
            type: "quote",
            text: "Answer what they asked. Leave out the job you wish they had offered.",
          },
          {
            type: "list",
            title: "A reply you can send",
            items: [
              "Their question is answered in the first lines.",
              "Photographs are recent and described honestly.",
              "You did not pay a fee to answer.",
              "You did not call the message a contract.",
              "You kept a copy of what you sent.",
            ],
          },
        ],
      },
      {
        slug: "hear-the-person-in-front-of-you",
        title: "People you meet in public",
        minutes: 7,
        dek: "A room, a street, or an event is the same skill as the platform: one specific conversation.",
        blocks: [
          {
            type: "p",
            text: "Networking is not only online. You will meet people at events you are invited to, and you will meet people in ordinary public places. The introduction is the same shape. Your name, what you are pursuing, and one question that belongs to this person. Then listen long enough to have something true to write down.",
          },
          {
            type: "h",
            text: "Say it short",
          },
          {
            type: "p",
            text: "\"I'm [name]. I'm in [city], and I'm pursuing [the true lane: commercial, runway, or editorial]. I liked [something they actually did or said]. How did you start doing that?\" Then stop. If you need a speech, you are reciting. If you are invited to an event, you may say you are there because you bought the lesson. You may not say you were hired for the day unless you were.",
          },
          {
            type: "h",
            text: "Covered travel is not a credential",
          },
          {
            type: "p",
            text: "The lesson includes the possibility of a covered experience: first class flights, hotels, and food for events you are invited to attend, and the possibility of a feature in Fasheek magazine. Travel is an opportunity, not a promise. Do not introduce yourself as someone who flies for the company, or as someone who has a feature, unless that invitation already happened and you can describe it clearly. People can hear the difference.",
          },
          {
            type: "p",
            text: "Write the name and one detail before you start the next conversation. A public room moves on. The detail is what makes tomorrow's note possible.",
          },
          {
            type: "list",
            title: "While you are talking",
            items: [
              "One sentence for what you are pursuing.",
              "One question that is about them.",
              "Let the answer finish.",
              "No claim of a booking, a cover, or a contract.",
              "The name and one detail written down before you walk away.",
            ],
          },
        ],
      },
      {
        slug: "end-it-while-it-is-still-good",
        title: "Follow up in your own words",
        minutes: 6,
        dek: "The next day is part of the introduction, whether you met on the platform, through an agency, or in public.",
        blocks: [
          {
            type: "p",
            text: "A conversation counts when you can send a short note that only you could have written. That is true for another model, for an agency that reached out, and for a person you met in public. Model Me Pro will not send the note for you.",
          },
          {
            type: "h",
            text: "Three lines",
          },
          {
            type: "p",
            text: "Line one: their name, and where you talked, including the platform if that is where it happened. Line two: the particular thing they said. Line three: one next step, and only if a next step belongs. \"You asked for two digitals. They are attached.\" \"You mentioned the studio on Spring Street. If you are open to it, I can send two recent frames.\" If there is nothing to ask, thank them and stop.",
          },
          {
            type: "quote",
            text: "Three true lines beat a page of enthusiasm.",
          },
          {
            type: "p",
            text: "Send it the way they offered. Do not chase the same note across every account the next morning. If they do not answer, one clear follow-up later is enough, and only if the first note asked for something specific. Then let it be. Keep a list: name, detail, whether you sent it, whether they answered. Chasing is not the same as following up, and a silent reply is not a yes.",
          },
          {
            type: "list",
            title: "Before the note goes out",
            items: [
              "Their name is spelled the way they gave it.",
              "One detail proves you were in that conversation.",
              "The ask, if any, is a single yes or no.",
              "You did not announce a job you do not have.",
              "You sent it yourself, and you logged that you sent it.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "on-camera",
    number: "07",
    title: "On-camera presence",
    kicker: "Holding the lens",
    summary:
      "How to speak and stand when event video is rolling, without performing a biography.",
    lessons: [
      {
        slug: "speak-like-a-person",
        title: "Speak like a person",
        minutes: 7,
        dek: "The first sentence should be a complete thought. The second sentence should not be your life story.",
        blocks: [
          {
            type: "p",
            text: "Video at an event is usually short, loud, and less flattering than you hope. That is useful. It trains you to say one true thing clearly, which is the same skill you need in a casting room you get into on your own. It gives you practice under real noise.",
          },
          {
            type: "h",
            text: "Answer the question you were asked",
          },
          {
            type: "p",
            text: "If someone asks what you are working on, do not open with your hometown, your height, and a speech about your dream. Answer in one or two sentences. Then stop, so they can ask another question. Silence after a clean answer feels long to you and normal to everyone else. Fill it only when you actually have a second fact.",
          },
          {
            type: "h",
            text: "Where your eyes go",
          },
          {
            type: "p",
            text: "If you are speaking to a person, look at that person, not at the lens and not at yourself in a monitor. If the setup is a direct address and you are told to look in the lens, look at the lens for the whole thought, not just the first word. Flickering between the two reads as uncertainty. Ask which one they want before you start, once. Then commit.",
          },
          {
            type: "p",
            text: "Voice: speak slightly slower than conversation and aim your voice at the person or the microphone, not at the floor. Swallow, then start. Do not slap your own sentences with \"like\" and \"I don't know\" unless you want those to be the quote. You can be warm without being vague.",
          },
          {
            type: "quote",
            text: "Say the true, short version. Let them ask for the rest.",
          },
          {
            type: "list",
            title: "Three answers worth rehearsing",
            items: [
              "What are you pursuing right now?",
              "What kind of photograph do you think you are strongest in?",
              "What did you actually do at this event?",
            ],
          },
          {
            type: "p",
            text: "Record those three on your phone at home. Watch once for eyes, once for whether the first sentence makes sense with the sound off, and once for filler words. Then stop watching yourself. More than three reviews becomes vanity, not practice.",
          },
        ],
      },
      {
        slug: "video-at-the-event",
        title: "Video at the event",
        minutes: 8,
        dek: "Know what the camera is there to capture, and how to be useful in a loud room.",
        blocks: [
          {
            type: "p",
            text: "At popular events, the founder videos and hosts photo shoots for Fasheek magazine. You may be asked to walk, to hold a pose, to say your name, or to talk for less than a minute. Assume the take will be imperfect. Your job is to be clear, not to direct the film.",
          },
          {
            type: "h",
            text: "Be easy to use",
          },
          {
            type: "p",
            text: "Listen to the count. Hit the mark you are given, even if it feels slightly wrong, and say so only if you are unsafe or cannot get through. Between takes, step out of the frame instead of hovering in the background of someone else's shot. Keep your voice off while others are rolling. When it is your turn, start clean: shoulders down, name ready, one answer ready.",
          },
          {
            type: "h",
            text: "What this footage is, and is not",
          },
          {
            type: "p",
            text: "The footage is material for Fasheek magazine and for your own practice. Publication timing belongs to the person publishing the site. Do not tell people at the event that they will see you on a cover next month. You do not know that.",
          },
          {
            type: "p",
            text: "If you later want to send a clip, use only what you have the right to pass on. If an edit has not been given to you, do not rip it from a story and forward it as your campaign. Describe event video accurately: \"This was filmed at an event.\" Accuracy is more persuasive than a caption that overreaches.",
          },
          {
            type: "list",
            title: "Day-of video manners",
            items: [
              "Arrive ready: face, hair, and clothes finished enough that you are not building them on camera.",
              "Silence the phone. Take it off your hand if it will be in frame.",
              "Ask where to look if it is not obvious.",
              "Do a second take without complaining about the first.",
              "Thank the person who ran the camera, by name if you learned it.",
            ],
          },
        ],
      },
      {
        slug: "stillness-while-you-talk",
        title: "Stillness while you talk",
        minutes: 7,
        dek: "The words can be simple. The picture falls apart when the body keeps negotiating during the sentence.",
        blocks: [
          {
            type: "p",
            text: "On camera, extra movement reads louder than it feels. A sway, a hand that illustrates every clause, a chin that punctuates each word: any one of them can turn a clear sentence into a clip people cannot watch calmly. Stillness is not a freeze. It is choosing a place for your weight, your hands, and your eyes, and letting the sentence happen inside that choice.",
          },
          {
            type: "h",
            text: "Set the body before the first word",
          },
          {
            type: "p",
            text: "Before you answer, put your weight where the posing lesson put it. Drop the shoulders. Park the hands where they will not need a job mid-sentence: one in a pocket with the thumb out, or both resting, not gripping. Look at the person or the lens, whichever you were told, and take one breath you do not turn into a word. Then start. If you start talking while you are still finding your feet, the first sentence is spent on logistics the viewer can see.",
          },
          {
            type: "h",
            text: "Gesture less than you think you should",
          },
          {
            type: "p",
            text: "One gesture per answer is plenty. Make it small, and finish it. A hand that stays up in the frame after the point is over becomes the subject. If you do not trust your hands yet, leave them out of the gesture entirely and let the face do the work. Nodding along to your own sentence is the same problem. You can be warm with a still head.",
          },
          {
            type: "p",
            text: "Event video is short and the room is loud. The founder may ask for your name and one answer. You will not have a rehearsal mark on the floor every time. Practice the stillness at home while you say the three answers you already rehearsed. Watch whether the shoulders creep up on the second sentence. If they do, stop, reset, and say it again. The reset is the skill. Doing it in a hotel hallway is the same skill with worse acoustics.",
          },
          {
            type: "list",
            title: "Before you begin the sentence",
            items: [
              "Weight is settled.",
              "Hands have a place to stay.",
              "Eyes are committed to one target.",
              "The first word waits until the body is finished arriving.",
              "You have one gesture available, not five.",
            ],
          },
        ],
      },
      {
        slug: "clothes-on-a-moving-image",
        title: "Clothes on a moving image",
        minutes: 7,
        dek: "Video notices shine, pattern, and loose straps more than a still frame does. Dress for the clip you will actually be in.",
        blocks: [
          {
            type: "p",
            text: "A still photograph can forgive a busy print if the face is clear. Video is less generous. Pattern shimmers. A shiny lapel flares when you turn. A strap that was fine in the mirror ticks against a microphone you did not know was there. Choose clothes for the way they move, not only for the way they hang when you are standing still in your kitchen.",
          },
          {
            type: "h",
            text: "What stays readable",
          },
          {
            type: "p",
            text: "Solid colors near the face keep the eyes as the brightest point of interest. A texture is welcome if it does not strobe: a knit, a matte wool, a cotton shirt with the collar sitting flat. Avoid tight chevrons, tiny checks, and high-shine satin unless you have seen them on a camera in similar light. Necklines should let you drop your shoulders without rearranging the garment every ten seconds. If you have to tug it, it will tug itself on camera.",
          },
          {
            type: "h",
            text: "The practical layer",
          },
          {
            type: "p",
            text: "Event days run from daylight outside to warm bulbs inside. Bring a layer you can take off without destroying the outfit: a jacket that does not collapse into a wrinkled ball in your hand. Jewelry should not hit the mic or the collar. Earrings that chime will be in the audio even when they look delicate. Test the walk and a seated answer in the clothes. Sit, stand, turn your head. If a button gaps or a hem twists, fix it at home.",
          },
          {
            type: "quote",
            text: "If the clothes need your attention, the camera will give them the attention instead.",
          },
          {
            type: "p",
            text: "You are not building a costume for a character. You are showing up as the person the portfolio already argues for. Match the clip to the book closely enough that someone who sees both recognizes you. A video version of you that shares nothing with the photographs makes both harder to trust.",
          },
          {
            type: "list",
            title: "A camera check in the clothes",
            items: [
              "Film ten seconds of yourself turning and sitting.",
              "Watch for shine, strobing pattern, and a neckline you keep fixing.",
              "Clap once near the collar and listen for jewelry in the audio.",
              "Confirm you can walk a hallway without holding the hem.",
              "Pack the layer you can remove cleanly.",
            ],
          },
        ],
      },
      {
        slug: "watch-the-take-once",
        title: "Watch the take once",
        minutes: 6,
        dek: "Review the clip for one specific fault. Then stop reviewing it and do the fault again on purpose, correctly.",
        blocks: [
          {
            type: "p",
            text: "Watching yourself is useful for about one pass. After that it becomes a hunt for a face you have already decided to doubt. The practice is narrower. You record an answer, you watch for a single problem, you name it, and you record the answer again with that one change. You do not collect a mood about your chances.",
          },
          {
            type: "h",
            text: "Pick the fault before you press play",
          },
          {
            type: "p",
            text: "Choose one question in advance. Did the eyes leave the lens halfway through the sentence? Did the first three words get swallowed? Did the shoulders rise? Watch once, only for that. If the answer is yes, reset and record again. If the answer is no, stop. Do not reward yourself with a second viewing to look for a new problem. That second viewing is how a ten-minute practice becomes an evening.",
          },
          {
            type: "h",
            text: "What you do with event footage",
          },
          {
            type: "p",
            text: "A clip from an event is practice and, if the founder uses it, material for Fasheek magazine. It is not a verdict. Watch it once for whether you were clear. If you were given a file and you have the right to send it, describe it as event video. If you were not given a file, do not pull it off someone else's post and forward it. Accuracy is the whole rule: say what the clip is, and do not invent a campaign around it.",
          },
          {
            type: "p",
            text: "Between events, keep the three answers you rehearse. Replace one only when the old answer has stopped being true. A rotating set of speeches is not range. It is a way to avoid learning any of them well enough to say under noise.",
          },
          {
            type: "list",
            title: "One review, then the work",
            items: [
              "Name the fault before you watch.",
              "Watch once.",
              "Record again only if that fault showed up.",
              "Stop when the fault is gone.",
              "Describe any event clip as event video.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "portfolio",
    number: "08",
    title: "Portfolio prep",
    kicker: "The book you carry",
    summary:
      "What belongs in a working portfolio, how event photographs fit in the book, and how you keep a presence on social media.",
    lessons: [
      {
        slug: "what-belongs-in-the-book",
        title: "What belongs in the book",
        minutes: 8,
        dek: "A working portfolio is a short, current argument for how you look on purpose. It is not an archive.",
        blocks: [
          {
            type: "p",
            text: "People who hire models look at books quickly. They are asking a blunt question: do I understand this person in eight frames? Your portfolio should answer that. It should not document every shoot you have ever enjoyed. Model Me Pro does not assemble the book for you. The edit is part of the coaching because the edit is how you present yourself.",
          },
          {
            type: "h",
            text: "Three kinds of images, kept distinct",
          },
          {
            type: "p",
            text: "Digitals are plain, recent, and lightly made: full length, three-quarter, and a close frame of the face, in daylight or simple shade, hair off the face for at least one, no heavy filter. Produced images are the stronger photographs you actually want to be hired from. Event images are photographs made in public, including Model Me Pro event shoots. They can earn a place if they are sharp and honest. They are not campaigns, and the caption should not pretend otherwise.",
          },
          {
            type: "h",
            text: "What to leave out",
          },
          {
            type: "p",
            text: "Leave out blurry phone dumps, group photos where a stranger has to hunt for you, heavy beauty filters, old images that no longer look like your body or your hair, and anything that implies a cover or a job you do not have. If an image needs a long excuse, it does not belong. If you love it and it fights the rest of the book, save it somewhere else.",
          },
          {
            type: "quote",
            text: "Eight clear pictures beat thirty almosts.",
          },
          {
            type: "p",
            text: "Range still matters. Show more than one expression and more than one outfit, as long as the person stays recognizable. If every frame is a different hair color, a different face shape, and a different mood with no through-line, the viewer cannot tell who they would be hiring. Pick a point of view. You can change it later by changing the book, not by explaining it in the hallway.",
          },
          {
            type: "list",
            title: "A first edit",
            items: [
              "Pull every image you are considering into one folder. No favorites yet.",
              "Cut anything you would be embarrassed to explain in one honest sentence.",
              "Keep a maximum of twelve. If you cannot choose, you do not know the book yet.",
              "Make sure at least one frame is a clear, recent face and one is full length.",
              "Label event images as event images when you send them.",
            ],
          },
        ],
      },
      {
        slug: "sequence-and-context",
        title: "Sequence and context",
        minutes: 7,
        dek: "Order the book so a stranger understands you in under a minute. Say what each image is.",
        blocks: [
          {
            type: "p",
            text: "Sequence is an argument. Open with the clearest frame of your face, the one that looks like you on an ordinary good day. Follow with two or three images that show range of expression or wardrobe. Put a strong full-length image where the eye needs a reset. End on a frame you are willing to be remembered by. Do not open with your most experimental picture unless that is truly the only work you want.",
          },
          {
            type: "h",
            text: "Context is not a caption novel",
          },
          {
            type: "p",
            text: "When you send a PDF or a link, a short line under an image is enough: the year, and what the situation was. \"Event photograph, 2026.\" \"Digitals, natural light.\" \"Test, studio.\" Do not write \"Cover girl\" because you stood near a step-and-repeat. If a feature is actually published in Fasheek magazine, you may name that feature once it exists. Until then, do not advertise a page that is not up.",
          },
          {
            type: "h",
            text: "Update by swapping",
          },
          {
            type: "p",
            text: "After an event, look at the new files once as a person and once as an editor. If a new frame is better than the weakest frame in the book, swap them. If it is only newer, leave it out. A book that grows forever becomes a folder. Keep a separate archive for memory. The portfolio is a tool you carry into the rooms where you want to work.",
          },
          {
            type: "p",
            text: "Print is still useful in a room where phones die or links feel clumsy. A simple, clean print of the same edit is enough. Match the print to the file you send so you are not presenting two different people. Check skin tones before you print a stack. A green cast you ignored on a phone will be obvious on paper.",
          },
          {
            type: "list",
            title: "Before you send the book",
            items: [
              "The first image is a clear face.",
              "The file size is small enough to send without a lecture.",
              "Event images are described as event images.",
              "Nothing in the sequence claims a cover or a job you were not hired for.",
              "You can say, out loud, why each image is there.",
            ],
          },
        ],
      },
      {
        slug: "digitals-in-daylight",
        title: "Digitals in daylight",
        minutes: 8,
        dek: "Plain, recent digitals tell a booker what you look like on an ordinary day. They are not a second portfolio.",
        blocks: [
          {
            type: "p",
            text: "Digitals are the unstyled photographs that let someone see your face, your proportions, and your hair without a concept in the way. They go stale faster than produced images because your hair and your body change, and because bad light dates them immediately. You can make a useful set yourself. You do not need a new location. You need daylight, a plain background, and the discipline to look like yourself.",
          },
          {
            type: "h",
            text: "The setup is deliberately dull",
          },
          {
            type: "p",
            text: "Stand in open shade or facing a window, with a wall behind you that is not busy and not much darker than your skin. No beauty filter, no portrait mode that smears the ears, no color grade you would not want printed. Hair off the face for at least the close frame. Clothes that show the body without a logo shouting: a fitted tank or T-shirt, jeans or simple trousers, bare feet or the shoes you actually wear, depending on what the frame is for. Full length, a three-quarter, and a close frame of the face are the set. Add a smile and a neutral expression if you can do both without changing the light.",
          },
          {
            type: "h",
            text: "What \"recent\" means",
          },
          {
            type: "p",
            text: "If the digitals are more than a couple of months old, or your hair is different, make them again. People who look at books notice a face that does not match the person who walked in. A flattering old set is less useful than a plain new one. Take the pictures at the time of day when you are not rushed, so the jaw is released and the eyes are open. The posing lessons apply here too: one leg holding the weight, shoulders down, fingers quiet. Digitals are plain. They are not careless.",
          },
          {
            type: "quote",
            text: "If a filter is doing the work, the digital is not a digital.",
          },
          {
            type: "p",
            text: "Label them when you send them. \"Digitals, natural light, March.\" Do not mix them into a sequence of event photographs and hope the viewer sorts it out. Event images from a Model Me Pro shoot can live in the book when they are sharp and honest. They are not a substitute for digitals, and digitals are not a substitute for the stronger photographs you want to be hired from. Keep the three kinds distinct, the way the first portfolio lesson asked.",
          },
          {
            type: "list",
            title: "A set you can make this week",
            items: [
              "Daylight, plain wall, no filter.",
              "One full length, one three-quarter, one close face.",
              "Hair off the face in the close frame.",
              "Neutral and, if it is real, a smile.",
              "File names and a one-line description that says they are digitals.",
            ],
          },
        ],
      },
      {
        slug: "the-thing-you-hand-over",
        title: "The thing you hand over",
        minutes: 7,
        dek: "A portfolio has to survive a phone, a bad connection, and a person who will look for less than a minute.",
        blocks: [
          {
            type: "p",
            text: "The edit you love in a folder is not yet a portfolio. A portfolio is the thing a stranger can open. That means a file small enough to send, a link that works on a phone, or a print that matches the file. If they have to ask you which version is current, you have two portfolios, and neither one is doing the job.",
          },
          {
            type: "h",
            text: "One current edit",
          },
          {
            type: "p",
            text: "Keep a single PDF or a single link, with the images in the order you already chose: a clear face first, range in the middle, a frame you can stand being remembered by at the end. Compress it until it sends without a speech about file size. Check it on a phone, not only on the laptop where you built it. Skin tones shift. A crop that felt generous on a large screen can cut a hand oddly on a small one. Fix that before you call it done.",
          },
          {
            type: "h",
            text: "Print for the room, not for a fantasy",
          },
          {
            type: "p",
            text: "A thin, clean print of the same edit is worth carrying when you will be in a room where a link is clumsy. It should be the same pictures in the same order. Do not keep a print book that is three events behind the file you email. If you cannot afford a large run, print a short one well rather than a long one that curls and smears. Look at a proof in daylight before you print a stack. The green cast you ignored at midnight will be the first thing someone else sees.",
          },
          {
            type: "p",
            text: "When you hand it to someone, say what they are holding in one sentence. \"This is the current book. The second and fifth frames are event photographs.\" Then let them look. Do not narrate every image unless they ask. Narration is how people hide a sequence that does not make sense on its own. If the sequence needs you in the room to be understood, the sequence is not finished.",
          },
          {
            type: "list",
            title: "Before it leaves your hands",
            items: [
              "The file and the print are the same edit.",
              "It opens on a phone without a login maze.",
              "The first image is a clear, recent face.",
              "Event images are named as event images.",
              "You can be quiet while someone looks.",
            ],
          },
        ],
      },
      {
        slug: "a-presence-on-social-media",
        title: "A presence on social media",
        minutes: 8,
        dek: "The public grid should look like the same person as the book: current, recognizable, and specific about what each picture is.",
        blocks: [
          {
            type: "p",
            text: "A portfolio is what you hand someone. A social presence is what they find before you hand them anything. Treat the profile as the public version of the edit you already made. The face, the proportions, and the point of view should match the book. If the grid is a different person from the file you send, neither one is doing the job.",
          },
          {
            type: "h",
            text: "The profile is a front door",
          },
          {
            type: "p",
            text: "Use your name, the city you work from, and one line about what you are pursuing. Put a link to the current book if you have a link that opens on a phone. The picture on the profile should be a clear, recent face, the same standard as the first frame of the portfolio. Skip a slogan that claims a cover, a campaign, or a job you do not have. A plain line is easier to trust, and easier to remember.",
          },
          {
            type: "h",
            text: "Post the edit, not the whole card",
          },
          {
            type: "p",
            text: "Choose frames the way you choose the book. A new photograph goes on the grid when it is better than the weakest thing already there, or when it shows a side of you the grid does not have yet. Event photographs can go up when they are sharp and when the caption says what they are: event photograph, the year, and the credit you were actually given. A story can be looser. The grid should stay as considered as the book. If you would not put the frame in the portfolio, ask why it belongs on the profile people see first.",
          },
          {
            type: "quote",
            text: "Same person in the book and on the grid. That is the presence.",
          },
          {
            type: "h",
            text: "A rhythm you can keep",
          },
          {
            type: "p",
            text: "Pick a pace you will still be keeping in a month. One considered post a week will build a presence. A burst of twelve frames after an event, then silence, reads as a scrapbook. Write the caption before you post, in one or two sentences, and read it out loud. Name the picture. Thank people by name when they made it. Reply to a real comment like a person, not with a copied line. You do not need to be online all day. You need the page to look like you showed up on purpose.",
          },
          {
            type: "p",
            text: "When a feature is published, you can point to the real page. Until then, say the work was shot and is not published yet. Keep the grid current when your hair or your book changes. Archive old posts that no longer look like you instead of leaving them as the first thing a stranger scrolls into. The presence is the page a person understands in under a minute, which is the same test as the portfolio.",
          },
          {
            type: "list",
            title: "Before you post",
            items: [
              "The frame matches the person in the current book.",
              "The caption says what the picture is, including event photographs.",
              "The profile line matches what you would say out loud.",
              "You are not announcing a cover, a date, or a job you do not have.",
              "You could keep this pace next month.",
            ],
          },
        ],
      },
    ],
  },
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
