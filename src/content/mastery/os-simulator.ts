// The simulator on the Mastery OS page. Everything here is written in advance
// and labelled so on screen: no model is called, nothing is sent, and no line
// may look like a DSP result. Names, phone numbers and prices are left as
// blanks in [brackets], because in real work the AI Brain fills them from the
// owner's own files. `who` must be a name from ai-brain.json (checked at build).
export type Sheet =
  | { kind: 'ad'; title: string; headline: string; body: string; button: string }
  | { kind: 'chat'; title: string; them: string; us: string; lang?: string; channel?: 'review' }
  | { kind: 'site'; title: string; url: string; brand: string; nav: string[]; headline: string; facts: [string, string][]; pick: string; slots: string[]; button: string; done: string }
  | { kind: 'plan'; title: string; rows: [string, string][]; note?: string }
  | { kind: 'schedule'; title: string; rows: [string, string][]; note?: string }
  | { kind: 'proposal'; title: string; rows: [string, string][]; note?: string }
export type Step = { who: string; does: string; sheet?: Sheet }
export type Task = { id: string; ask: string; steps: Step[]; check: string; revise: { step: number; note: string; sheet: Sheet } }
export type Business = { id: string; name: string; tasks: Task[] }

export const BUSINESSES: Business[] = [
  { id: 'property', name: 'Property Agency', tasks: [
    { id: 'listing', ask: 'Launch my new listing this week', check: 'Is the plot size right, and is the school really within walking distance?',
      steps: [
        { who: 'Brand Strategist', does: 'Reads your brand file: calm, exact, no pressure' },
        { who: 'Content Creator', does: 'Writes the advert in your voice', sheet: { kind: 'ad', title: 'Facebook and Instagram advert', headline: 'Ten marla, corner, park-facing.', body: 'Three bedrooms, a sunny front lawn and a school within walking distance. See it this weekend, with no obligation.', button: 'Book a visit' } },
        { who: 'Software Engineer', does: 'Puts the listing on a page people can book from', sheet: { kind: 'site', title: 'Listing page', url: '[your-site].com/corner-house', brand: '[Your agency]', nav: ['Homes', 'Visits', 'Contact'], headline: 'Ten marla, corner, park-facing.', facts: [['Plot', '10 marla'], ['Bedrooms', '3'], ['School', 'On foot']], pick: 'Choose a time', slots: ['Sat 11:00', 'Sat 4:00', 'Sun 11:00'], button: 'Book a visit', done: 'This is an example page. On a real one, the request comes to you first and you confirm it.' } },
        { who: 'Social Growth Strategist', does: 'Plans the week around the viewing days', sheet: { kind: 'plan', title: 'Five-day campaign', rows: [['Mon', 'Photo post: the front lawn at 5 pm'], ['Tue', 'Reel: gate to rooftop in 30 seconds'], ['Wed', 'Answer the three most-asked questions'], ['Thu', 'Story: two viewing slots still open'], ['Fri', 'Message everyone who asked for the location']] } },
        { who: 'Follow-up Manager', does: 'Drafts the message for people who asked before', sheet: { kind: 'chat', title: 'Follow-up on WhatsApp', them: 'Is there anything near the park?', us: 'Assalam o Alaikum [name], you asked about a home near the park. One has just come to us, on a corner. Would Saturday or Sunday suit you for a visit?' } },
      ],
      revise: { step: 1, note: 'You said: shorter, and mention the school first.', sheet: { kind: 'ad', title: 'Facebook and Instagram advert, version 2', headline: 'Walk to school. Come home to a park.', body: 'Ten marla corner house, three bedrooms. Visits this weekend.', button: 'Book a visit' } } },
    { id: 'enquiries', ask: 'Answer tonight’s enquiries and book the visits', check: 'Are you free at these times tomorrow?',
      steps: [
        { who: 'Customer Support', does: 'Answers from your listings file, in the customer’s own language', sheet: { kind: 'chat', title: 'Reply to a new enquiry', them: 'Bhai 5 marla ka ghar chahiye, budget thora tight hai', us: 'Ji bilkul. Do ghar aap ke budget ke qareeb hain, dono 5 marla. Kal 4 baje ya 6 baje dekhna munasib rahega?', lang: 'ur-Latn' } },
        { who: 'Personal Assistant', does: 'Fits the visits into your day, by area', sheet: { kind: 'schedule', title: 'Tomorrow’s visits', rows: [['4:00', 'Visit 1, 5 marla, Street 12'], ['4:40', 'Visit 2, 5 marla, Street 19'], ['5:15', 'Travel'], ['6:00', 'Second family, same two houses']], note: 'Nothing is in your calendar until you approve.' } },
        { who: 'Follow-up Manager', does: 'Prepares the message for after the visit', sheet: { kind: 'chat', title: 'Follow-up for the next morning', them: '(no reply since the visit)', us: 'Thank you for coming yesterday. Which of the two suited your family better? If neither did, tell me why and I will look again.' } },
      ],
      revise: { step: 1, note: 'You said: keep 5 pm free for prayers and tea.', sheet: { kind: 'schedule', title: 'Tomorrow’s visits, version 2', rows: [['4:00', 'Visit 1, 5 marla, Street 12'], ['4:30', 'Visit 2, 5 marla, Street 19'], ['5:00', 'Kept free'], ['6:00', 'Second family, same two houses']] } } },
  ] },
  { id: 'clinic', name: 'Medical Clinic', tasks: [
    { id: 'slots', ask: 'Fill the two slots that were cancelled tomorrow', check: 'Appointment times only. Does any message mention a condition? It must not.',
      steps: [
        { who: 'Personal Assistant', does: 'Reads tomorrow’s list and finds the gaps', sheet: { kind: 'schedule', title: 'Tomorrow, Dr [name]', rows: [['10:00', 'Booked'], ['10:20', 'Open: offered to patient on waiting list'], ['10:40', 'Booked'], ['11:00', 'Open: offered to patient on waiting list'], ['11:20', 'Booked']], note: 'Names stay in your own sheet.' } },
        { who: 'Customer Support', does: 'Writes to the waiting list, one person per slot', sheet: { kind: 'chat', title: 'Message to the waiting list', them: '(waiting for an earlier appointment)', us: 'Assalam o Alaikum, this is [clinic]. A place has opened tomorrow at 10:20. Reply 1 to take it, or 2 to keep your present appointment.' } },
        { who: 'Follow-up Manager', does: 'Prepares reminders for everyone who confirms', sheet: { kind: 'chat', title: 'Reminder, two hours before', them: '1', us: 'Confirmed for 10:20 tomorrow. Please bring your previous reports. To change the time, reply here.' } },
      ],
      revise: { step: 1, note: 'You said: write it in Roman Urdu.', sheet: { kind: 'chat', title: 'Message to the waiting list, version 2', them: '(waiting for an earlier appointment)', us: 'Assalam o Alaikum, [clinic] se. Kal 10:20 par aik jagah khali hui hai. Lena chahein to 1 likhein, apna purana waqt rakhna ho to 2.', lang: 'ur-Latn' } } },
    { id: 'reviews', ask: 'Reply to this week’s reviews and plan our posts', check: 'A review reply is public. Is it true, and is it kind?',
      steps: [
        { who: 'PR & Reputation Manager', does: 'Drafts a reply to the hardest review first', sheet: { kind: 'chat', channel: 'review', title: 'Reply to a two-star review', them: 'Good doctor but we waited over an hour.', us: 'You are right, and an hour is too long. We are changing how we book the evening clinic. Please message us so that your next visit starts on time.' } },
        { who: 'Social Growth Strategist', does: 'Turns the week’s questions into posts', sheet: { kind: 'plan', title: 'This week’s posts', rows: [['Mon', 'Evening clinic: the quietest times to come'], ['Wed', 'What to bring to a first visit'], ['Fri', 'Meet the team at the front desk']], note: 'No medical advice in posts: that is a rule in your Brain.' } },
        { who: 'Content Creator', does: 'Writes the first post', sheet: { kind: 'ad', title: 'Monday’s post', headline: 'You told us the wait was too long.', body: 'Tell us before you come, and we will tell you the quietest time.', button: 'Message the clinic' } },
      ],
      revise: { step: 0, note: 'You said: do not promise a change we have not made yet.', sheet: { kind: 'chat', channel: 'review', title: 'Reply to a two-star review, version 2', them: 'Good doctor but we waited over an hour.', us: 'You are right, and an hour is too long. We are sorry. Please message us before your next visit and we will tell you the quietest time to come.' } } },
  ] },
  { id: 'tuition', name: 'Tuition Centre', tasks: [
    { id: 'admissions', ask: 'Open admissions for the new term', check: 'Are the fee and the start date the same everywhere?',
      steps: [
        { who: 'Competitor Analyst', does: 'Compares what nearby centres promise' },
        { who: 'Content Creator', does: 'Writes an advert parents can check', sheet: { kind: 'ad', title: 'Admissions advert', headline: 'Sit in on a class before you pay.', body: 'Classes 8 to 10, evening batches, small groups. Bring your child to one lesson this week, then decide together.', button: 'Reserve a trial class' } },
        { who: 'Software Engineer', does: 'Builds the page where parents reserve a seat', sheet: { kind: 'site', title: 'Admissions page', url: '[your-centre].com/trial', brand: '[Your centre]', nav: ['Classes', 'Timing', 'Contact'], headline: 'Sit in on a class before you pay.', facts: [['Classes', '8 to 10'], ['Batches', 'Evening'], ['Groups', 'Small']], pick: 'Choose a class', slots: ['Class 8', 'Class 9', 'Class 10'], button: 'Reserve a trial', done: 'This is an example page. On a real one, the reservation comes to you first and you confirm it.' } },
        { who: 'Social Growth Strategist', does: 'Builds the two-week plan', sheet: { kind: 'plan', title: 'Two-week admissions plan', rows: [['Days 1–3', 'Trial class invitation, every evening'], ['Days 4–7', 'One teacher, one topic, 60 seconds'], ['Days 8–11', 'Parents’ questions, answered'], ['Days 12–14', 'Last seats, only if it is true']] } },
        { who: 'Customer Support', does: 'Answers parents from your fee sheet', sheet: { kind: 'chat', title: 'Reply to a parent', them: 'Fees kitni hai aur timing?', us: 'Class 9 ki fee [fee sheet se] hai, timing 5 se 7 baje. Pehli class free hai. Kal bacha saath la sakte hain?', lang: 'ur-Latn' } },
      ],
      revise: { step: 1, note: 'You said: speak to the student, not only the parent.', sheet: { kind: 'ad', title: 'Admissions advert, version 2', headline: 'One class. Then you decide.', body: 'Classes 8 to 10. Come to a lesson, ask the question you never asked at school, and see if it makes sense here.', button: 'Reserve a trial class' } } },
    { id: 'proposal', ask: 'Write a proposal to a school for exam coaching', check: 'Can your teachers really cover these hours?',
      steps: [
        { who: 'Proposal Writer', does: 'Turns your call notes into a scoped offer', sheet: { kind: 'proposal', title: 'Proposal: exam coaching for [school]', rows: [['Need', 'Class 10 results in maths and physics'], ['Offer', 'Two sessions a week for ten weeks, on site'], ['Measured by', 'A test in week 1 and the same test in week 10'], ['Not included', 'Printing, transport, Sunday classes'], ['Fee', '[from your price list]']] } },
        { who: 'Presentation Designer', does: 'Outlines the slides for the meeting', sheet: { kind: 'plan', title: 'Six slides for the principal', rows: [['1', 'What you told us'], ['2', 'Ten weeks on one page'], ['3', 'Who will teach'], ['4', 'How we will both know it worked'], ['5', 'Fee and what is not included'], ['6', 'A start date']] } },
        { who: 'Follow-up Manager', does: 'Writes the message for three days later', sheet: { kind: 'chat', title: 'Follow-up to the principal', them: '(proposal opened, no reply yet)', us: 'Respected [name], did the proposal answer your question about timing? If mornings suit the school better, we can move both sessions.' } },
      ],
      revise: { step: 0, note: 'You said: start smaller, with one subject.', sheet: { kind: 'proposal', title: 'Proposal: a four-week trial for [school]', rows: [['Need', 'Class 10 results in maths'], ['Offer', 'Two sessions a week for four weeks, on site'], ['Measured by', 'The same test before and after'], ['Then', 'Continue, add physics, or stop'], ['Fee', '[from your price list]']] } } },
  ] },
]
