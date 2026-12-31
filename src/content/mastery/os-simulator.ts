// The simulator on the Mastery OS page. Everything here is written in advance
// and labeled on screen. No model is called and nothing is sent. The three
// businesses, their people, listings, phone numbers and prices are fictional,
// and the photographs are AI-generated for these examples (public/mastery/os).
// `who` must be a name from ai-brain.json.
const pic = (name: string) => `/mastery/os/sim/${name}.webp`
const thumb = (name: string) => pic(name + '-thumb')

export type Post = { day: string; time: string; on: string[]; img: string; text: string }
export type Slide = { kicker: string; head: string; points?: string[]; rows?: [string, string][]; img?: string; alt?: string; big?: string; foot?: string }
export type Sheet =
  | { kind: 'ad'; title: string; where: string; poster: string; size: [number, number]; alt: string; file: string; body: string }
  | { kind: 'chat'; title: string; with: string; via: string; time: string; them: string; us: string; card?: { img: string; title: string; sub: string } }
  | { kind: 'review'; title: string; where: string; stars: number; them: string; us: string }
  | { kind: 'email'; title: string; from: string; to: string; subject: string; lines: string[]; sign: string }
  | { kind: 'site'; title: string; url: string; nav: string[]; img: string; alt: string; name: string; sub: string; facts: [string, string][]; pick: string; slots: string[]; button: string; done: string }
  | { kind: 'calendar'; title: string; span: string; posts: Post[]; note?: string }
  | { kind: 'schedule'; title: string; day: string; rows: [string, string][]; note?: string }
  | { kind: 'proposal'; title: string; to: string; ref: string; rows: [string, string][]; fee: [string, string]; note?: string }
  | { kind: 'slides'; title: string; slides: Slide[] }
/** `tab` names the draft in the simulator's tab row; within one task every tab must be different. */
export type Step = { who: string; does: string; tab?: string; sheet?: Sheet }
export type Task = { id: string; ask: string; steps: Step[]; check: string; revise: { step: number; note: string; sheet: Sheet } }
export type Business = { id: 'property' | 'clinic' | 'tuition'; name: string; brand: string; where: string; tasks: Task[] }

const maple = { img: thumb('maple-house'), title: 'Maple House', sub: '3 beds · 2 baths · 1,850 sq ft' }
const mapleAlt = 'Juniper Realty. Maple House, 214 Maple Bend, Austin, TX. 3 beds, 2 baths, 1,850 sq ft. Saturday tours at 11 am and 4 pm Central.'

export const BUSINESSES: Business[] = [
  { id: 'property', name: 'Real Estate Agency', brand: 'Juniper Realty', where: 'Austin, TX', tasks: [
    { id: 'listing', ask: 'Launch my Austin listing this week', check: 'Do the square footage and Saturday tour times match the listing?',
      steps: [
        { who: 'Brand Strategist', does: 'Checks the Juniper Realty brief and the Austin listing' },
        { who: 'Content Creator', does: 'Designs the ad for Maple House', tab: 'Ad', sheet: {
          kind: 'ad', title: 'Facebook and Instagram ad', where: 'Facebook · Instagram', poster: '/mastery/os/maple-poster.webp', size: [1122, 1402], alt: mapleAlt, file: 'Maple-House-Austin.webp',
          body: 'Three bedrooms, two baths and 1,850 sq ft near a park. Tour 214 Maple Bend this Saturday at 11 am or 4 pm Central.',
        } },
        { who: 'Software Engineer', does: 'Adds a tour request form to the listing', tab: 'Page', sheet: {
          kind: 'site', title: 'Austin listing page', url: 'juniper.example/maple-house', nav: ['Homes', 'Tours'],
          img: '/mastery/os/maple-house.webp', alt: 'Maple House, a limestone home with a shaded front porch under an Austin live oak', name: 'Maple House', sub: '214 Maple Bend, Austin, TX',
          facts: [['Beds', '3'], ['Baths', '2'], ['Sq ft', '1,850']],
          pick: 'Choose a tour time', slots: ['Sat 11 am CT', 'Sat 4 pm CT'], button: 'Request tour',
          done: 'A Juniper Realty agent would confirm your tour of 214 Maple Bend. This is a sample request.',
        } },
        { who: 'Social Growth Strategist', does: 'Plans five posts before the Saturday tours', tab: 'Week plan', sheet: {
          kind: 'calendar', title: 'Maple House launch week', span: 'Mon to Fri', posts: [
            { day: 'Mon', time: '9:00 am', on: ['Instagram', 'Facebook'], img: thumb('maple-house'), text: 'Introduce 214 Maple Bend in Austin, TX' },
            { day: 'Tue', time: '12:30 pm', on: ['Instagram'], img: thumb('maple-bedroom'), text: 'Walk through all three bedrooms in 30 seconds' },
            { day: 'Wed', time: '9:00 am', on: ['Facebook'], img: thumb('maple-living'), text: 'Show the 1,850 sq ft layout, room by room' },
            { day: 'Thu', time: '5:30 pm', on: ['Instagram'], img: thumb('maple-park'), text: 'Share a photo of the nearby park' },
            { day: 'Fri', time: '9:00 am', on: ['Instagram', 'Facebook'], img: thumb('maple-house'), text: 'Post the remaining Saturday times in Central Time' },
          ], note: 'Drafts only. Nothing is scheduled until you approve.',
        } },
        { who: 'Follow-up Manager', does: 'Drafts a reply for an interested buyer', tab: 'Follow-up', sheet: {
          kind: 'chat', title: 'Follow-up with a buyer', with: 'Sara', via: 'Instagram message', time: 'Thu 6:42 pm', them: 'Do you have a three-bedroom home near a park?',
          us: 'Yes. Maple House in Austin is near a park. Would you like to tour it Saturday at 11 am or 4 pm Central?', card: maple,
        } },
      ],
      revise: { step: 1, note: 'Revised: the park comes first, with fewer words.', sheet: {
        kind: 'ad', title: 'Revised listing ad', where: 'Facebook · Instagram', poster: pic('maple-poster-park'), size: [1080, 1350], file: 'Maple-House-Park.webp',
        alt: 'Juniper Realty. The park is around the corner. Tour Maple House, 214 Maple Bend, Austin, TX. 3 beds, 2 baths. Saturday tours at 11 am and 4 pm Central.',
        body: 'Near the park in Austin, TX. Three beds, two baths. Saturday tours at 11 am or 4 pm Central.',
      } },
    },
    { id: 'enquiries', ask: 'Answer buyers and schedule Saturday tours', check: 'Are both Saturday times still available in the Austin calendar?',
      steps: [
        { who: 'Customer Support', does: 'Checks the property details and local tour times', tab: 'First reply', sheet: {
          kind: 'chat', title: 'Reply to a buyer', with: 'Sara', via: 'Text message', time: 'Wed 8:05 pm', them: 'Can I tour Maple House this Saturday? Where is it?',
          us: 'It’s at 214 Maple Bend in Austin, TX. We have 11 am and 4 pm Central. Which should I ask the agent to confirm?', card: maple,
        } },
        { who: 'Personal Assistant', does: 'Sets aside time for each tour and follow-up', tab: 'Day plan', sheet: {
          kind: 'schedule', title: 'Saturday in Austin', day: 'Saturday · Central Time', rows: [
            ['11 am', 'First tour at 214 Maple Bend'], ['Noon', 'Send the floor plan'], ['4 pm', 'Second tour at Maple House'], ['5 pm', 'Call both buyers'],
          ], note: 'Draft only. The agent confirms each tour.',
        } },
        { who: 'Follow-up Manager', does: 'Prepares a text for the day after the tour', tab: 'Follow-up', sheet: {
          kind: 'chat', title: 'Sunday follow-up', with: 'Sara', via: 'Text message', time: 'Sun 10:00 am', them: '(after the Saturday tour)',
          us: 'Thanks for touring Maple House yesterday. How did the layout work for you? I can arrange a second visit if that helps.',
        } },
      ],
      revise: { step: 1, note: 'Revised: 5 pm is kept free and the calls move to Monday.', sheet: {
        kind: 'schedule', title: 'Revised Saturday', day: 'Saturday · Central Time', rows: [
          ['11 am', 'First tour at 214 Maple Bend'], ['Noon', 'Send the floor plan'], ['4 pm', 'Second tour at Maple House'], ['5 pm', 'Kept free'],
        ], note: 'Call both buyers on Monday. The agent still confirms each tour.',
      } },
    },
  ] },
  { id: 'clinic', name: 'Medical Clinic', brand: 'Lantern Hill Family Clinic', where: 'Boston, MA', tasks: [
    { id: 'slots', ask: 'Offer tomorrow’s two openings to the waitlist', check: 'Do the messages contain only appointment details?',
      steps: [
        { who: 'Personal Assistant', does: 'Checks the Boston office calendar for openings', tab: 'Tomorrow', sheet: {
          kind: 'schedule', title: 'Tomorrow morning', day: 'Tomorrow · Eastern Time', rows: [
            ['10:00', 'Booked'], ['10:20', 'Open for waitlist'], ['10:40', 'Booked'], ['11:00', 'Open for waitlist'], ['11:20', 'Booked'],
          ], note: 'Patient names stay in the clinic system.',
        } },
        { who: 'Customer Support', does: 'Drafts one private invitation per opening', tab: 'Waitlist', sheet: {
          kind: 'chat', title: 'Offer an earlier time', with: 'Waitlist patient', via: 'Text message', time: 'Today 4:30 pm', them: '(waiting for an earlier appointment)',
          us: 'Hi, this is Lantern Hill Family Clinic. We have an opening tomorrow at 10:20 am Eastern in our Boston office. Reply 1 to accept or 2 to keep your current time.',
        } },
        { who: 'Follow-up Manager', does: 'Prepares a reminder for patients who accept', tab: 'Reminder', sheet: {
          kind: 'chat', title: 'Confirmation text', with: 'Waitlist patient', via: 'Text message', time: 'Today 4:36 pm', them: '1',
          us: 'Your appointment is set for tomorrow at 10:20 am Eastern. Reply here if you need to reschedule.',
        } },
      ],
      revise: { step: 1, note: 'Revised: shorter, with both choices kept.', sheet: {
        kind: 'chat', title: 'Shorter waitlist text', with: 'Waitlist patient', via: 'Text message', time: 'Today 4:30 pm', them: '(waiting for an earlier appointment)',
        us: 'Lantern Hill Family Clinic, Boston. Tomorrow at 10:20 am ET is open. Reply 1 to switch or 2 to keep your time.',
      } },
    },
    { id: 'reviews', ask: 'Reply to reviews and plan this week’s posts', check: 'Does the public reply protect privacy and avoid promises?',
      steps: [
        { who: 'PR & Reputation Manager', does: 'Drafts a public response to a long wait', tab: 'Review reply', sheet: {
          kind: 'review', title: 'Reply to a two-star review', where: 'Public review', stars: 2, them: 'Good doctor but we waited over an hour.',
          us: 'We’re sorry for the long wait. Thank you for raising this. Please call our front desk if you’d like to speak with the office manager.',
        } },
        { who: 'Social Growth Strategist', does: 'Turns common questions into three posts', tab: 'Week plan', sheet: {
          kind: 'calendar', title: 'This week’s posts', span: 'Mon, Wed, Fri', posts: [
            { day: 'Mon', time: '8:00 am', on: ['Facebook', 'Instagram'], img: thumb('clinic-desk'), text: 'How to check for delays before you leave' },
            { day: 'Wed', time: '12:00 pm', on: ['Facebook'], img: thumb('clinic-waiting'), text: 'What to bring to a first visit' },
            { day: 'Fri', time: '8:00 am', on: ['Instagram'], img: thumb('clinic-reception'), text: 'Meet the front desk team' },
          ], note: 'Keep medical advice and patient details out of public posts.',
        } },
        { who: 'Content Creator', does: 'Designs Monday’s post', tab: 'First post', sheet: {
          kind: 'ad', title: 'Monday’s post', where: 'Facebook · Instagram', poster: pic('clinic-poster'), size: [1080, 1350], file: 'Lantern-Hill-Call-First.webp',
          alt: 'Lantern Hill Family Clinic. Before you head out, call us. We’ll tell you if the day is running late, so you can plan your trip. Front desk, Boston, MA, 617 555 0142.',
          body: 'Coming to our Boston office today? Call the front desk before you leave to check for delays.',
        } },
      ],
      revise: { step: 0, note: 'Revised: the apology stays, and the conversation moves to a private call.', sheet: {
        kind: 'review', title: 'Shorter public reply', where: 'Public review', stars: 2, them: 'Good doctor but we waited over an hour.',
        us: 'We’re sorry for the wait. Our office manager is available by phone to hear more.',
      } },
    },
  ] },
  { id: 'tuition', name: 'Tutoring Center', brand: 'Seattle Math', where: 'Seattle, WA', tasks: [
    { id: 'admissions', ask: 'Open enrollment for the new term', check: 'Do the grade levels and class times match the schedule?',
      steps: [
        { who: 'Competitor Analyst', does: 'Compares trial classes at nearby tutoring centers' },
        { who: 'Content Creator', does: 'Designs a trial class poster for parents', tab: 'Ad', sheet: {
          kind: 'ad', title: 'Enrollment ad', where: 'Facebook · Instagram', poster: pic('math-poster'), size: [1080, 1350], file: 'Seattle-Math-Trial-Class.webp',
          alt: 'Seattle Math. Enrollment open. Try a class first. Grades 8 to 10. Free trial this week. Starts 5 pm Pacific.',
          body: 'Small math groups for grades 8–10 in Seattle. Join us for a free class this week at 5 pm Pacific.',
        } },
        { who: 'Software Engineer', does: 'Builds a trial class signup page', tab: 'Page', sheet: {
          kind: 'site', title: 'Trial class signup', url: 'seattlemath.example/trial', nav: ['Classes', 'Contact'],
          img: pic('math-class'), alt: 'Four students and a tutor working at one table in a bright classroom', name: 'Try a class first', sub: 'Small math groups in Seattle, WA',
          facts: [['Grades', '8–10'], ['Starts', '5 pm PT'], ['Trial', 'Free']],
          pick: 'Choose a grade', slots: ['Grade 8', 'Grade 9', 'Grade 10'], button: 'Request a trial', done: 'Seattle Math would confirm a class time with you. This is a sample request.',
        } },
        { who: 'Social Growth Strategist', does: 'Plans two weeks of enrollment posts', tab: 'Two weeks', sheet: {
          kind: 'calendar', title: 'Enrollment calendar', span: 'Two weeks', posts: [
            { day: 'Days 1–3', time: '4:00 pm', on: ['Instagram', 'Facebook'], img: thumb('math-class'), text: 'Invite families to a free class' },
            { day: 'Days 4–7', time: '7:00 pm', on: ['Instagram'], img: thumb('math-tutor'), text: 'Show a tutor solving one math problem' },
            { day: 'Days 8–11', time: '12:00 pm', on: ['Facebook'], img: thumb('math-hands'), text: 'Answer parents’ questions' },
            { day: 'Days 12–14', time: '4:00 pm', on: ['Instagram', 'Facebook'], img: thumb('math-class'), text: 'Share the next available classes' },
          ], note: 'Drafts only. Nothing is scheduled until you approve.',
        } },
        { who: 'Customer Support', does: 'Checks tuition and times before replying', tab: 'Parent reply', sheet: {
          kind: 'chat', title: 'Reply to a parent', with: 'Parent of a 9th grader', via: 'Text message', time: 'Tue 7:18 pm', them: 'How much is ninth-grade math? When does it start?',
          us: 'We start at 5 pm Pacific. The trial class is free, then it’s $35 per session. Would you like a spot this week?',
        } },
      ],
      revise: { step: 1, note: 'Revised: the poster now speaks to the student.', sheet: {
        kind: 'ad', title: 'Revised enrollment ad', where: 'Facebook · Instagram', poster: pic('math-poster-question'), size: [1080, 1350], file: 'Seattle-Math-Bring-A-Question.webp',
        alt: 'Seattle Math. Bring a math question. In grades 8 to 10? Bring one tricky problem. We’ll work through it together. Free trial class this week at 5 pm Pacific.',
        body: 'In grades 8–10? Bring one tricky problem to a free trial class in Seattle this week at 5 pm Pacific.',
      } },
    },
    { id: 'proposal', ask: 'Pitch an exam prep program to a school', check: 'Can your tutors cover the proposed hours and subjects?',
      steps: [
        { who: 'Proposal Writer', does: 'Turns the school’s request into a proposal', tab: 'Proposal', sheet: {
          kind: 'proposal', title: 'Exam prep pilot', to: 'Alder Creek School, Seattle', ref: 'Draft 1',
          rows: [['Need', 'Tenth-grade math and physics practice'], ['Offer', 'Two sessions a week for ten weeks at school'], ['Measure', 'Compare quizzes in weeks 1 and 10'], ['Not included', 'Printing, travel and weekend classes']],
          fee: ['Example fee', '$2,400 for 20 sessions'],
        } },
        { who: 'Presentation Designer', does: 'Designs six slides for the school', tab: 'Slides', sheet: {
          kind: 'slides', title: 'Six slides for the principal', slides: [
            { kicker: 'Exam prep pilot · Alder Creek School', head: 'What students need', img: pic('math-class'), alt: 'Students and a tutor at one table', points: ['Steady practice on exam-style problems', 'Feedback in the same session', 'Small groups, so every student is heard'] },
            { kicker: 'Ten weeks, at school', head: 'The weekly plan', rows: [['Session 1', 'Math practice'], ['Session 2', 'Physics practice'], ['Each week', 'One short quiz']] },
            { kicker: 'Your tutors', head: 'Who will teach', img: pic('math-tutor'), alt: 'A tutor helping one student with a worksheet', points: ['Seattle Math tutors, on site', 'Topics agreed with your teachers'] },
            { kicker: 'No promised scores', head: 'How we measure progress', big: 'Week 1 → Week 10', foot: 'The same quiz format, compared student by student.' },
            { kicker: 'Example fee', head: 'Price and exclusions', big: '$2,400', foot: '20 sessions. Printing, travel and weekend classes are not included.' },
            { kicker: 'Next step', head: 'A proposed start date', points: ['Start the week after you approve', 'A 20-minute call to set the two days'] },
          ],
        } },
        { who: 'Follow-up Manager', does: 'Drafts an email for three days later', tab: 'Follow-up', sheet: {
          kind: 'email', title: 'Follow-up to the principal', from: 'Seattle Math', to: 'Principal Bennett, Alder Creek School', subject: 'Morning or afternoon sessions?',
          lines: ['Hi Principal Bennett,', 'Thank you for reading our exam prep proposal. Would a morning or an afternoon session work better for your students?', 'I can send a sample schedule for either one.'], sign: 'The Seattle Math team',
        } },
      ],
      revise: { step: 0, note: 'Revised: a smaller first step, four weeks of math only.', sheet: {
        kind: 'proposal', title: 'Four-week math pilot', to: 'Alder Creek School, Seattle', ref: 'Draft 2',
        rows: [['Need', 'Tenth-grade math practice'], ['Offer', 'Two sessions a week for four weeks at school'], ['Measure', 'Compare the first and last quizzes'], ['Next step', 'Extend, add physics or stop']],
        fee: ['Example fee', '$960 for 8 sessions'],
      } },
    },
  ] },
]
