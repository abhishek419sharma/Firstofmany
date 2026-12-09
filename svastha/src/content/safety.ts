/** Safety notes. They are shown in full wherever they apply, never hidden behind a click. */
import type { SafetyNote } from './schema';

export const SAFETY_NOTES: SafetyNote[] = [
  {
    id: 'educational',
    title: { en: 'Svastha is for learning, not medical advice' },
    text: { en: 'This course explains Ayurveda as a tradition and shows what research says. It cannot diagnose or treat you. For any health problem, see a qualified Ayurvedic doctor (BAMS) and your own doctor.' },
    placement: 'banner',
  },
  {
    id: 'see-a-doctor',
    title: { en: 'When to see a doctor first' },
    text: { en: 'Talk to your doctor and a qualified Ayurvedic doctor (BAMS) before changing your diet, routine or remedies if you are **pregnant or breastfeeding**, if the advice is for a **child**, if you have a **long-term illness**, or if you **take any medicines**. Never stop a prescribed medicine without your doctor’s advice.' },
    placement: 'inline',
  },
  {
    id: 'urgent-signs',
    title: { en: 'Get medical help straight away for' },
    text: { en: 'Chest pain, difficulty breathing, sudden weakness or numbness, confusion, a severe headache unlike any before, high fever, vomiting or passing blood, fainting, or thoughts of harming yourself. Call your local emergency number. These are not for home care, Ayurvedic or otherwise.' },
    placement: 'inline',
  },
  {
    id: 'herbal-products',
    title: { en: 'Herbal products need care too' },
    text: { en: '“Natural” does not mean safe for everyone. Some Ayurvedic products sold online have been found to contain lead, mercury or arsenic[^saper-2008], and herbs can interact with medicines. Buy from makers who publish independent test results, and tell your doctor what you take.' },
    placement: 'inline',
  },
  {
    id: 'digestive-red-flags',
    title: { en: 'Digestive warning signs' },
    text: { en: 'See a doctor promptly for **difficulty swallowing**, **weight loss you cannot explain**, **repeated vomiting**, **pain or heartburn that keeps coming back**, or **a lasting change in your bowel habit**. Get help the same day for **vomiting blood** or for **black, tarry or bloody stools**. Kitchen spices and habits are for everyday niggles, not for these.' },
    placement: 'inline',
  },
  {
    id: 'waste-changes',
    title: { en: 'When a change in stool, urine or sweat needs a doctor' },
    text: { en: 'See a doctor for **blood in your stool or urine**, even once[^nhs-blood-in-urine], for **a change in your bowel habit that lasts three weeks or more**[^nhs-bowel-symptoms], for **pale stools with dark urine or yellowing of the skin or eyes**, for **great thirst with much more urine than usual**, for **pain or burning when passing urine, with fever**, or for **night sweats that soak your bedding**. Get emergency help for **heavy bleeding from the bottom** or **black, tarry stools with dizziness**. Reading your wastes the Ayurvedic way is for everyday balance, not for these.' },
    placement: 'inline',
  },
  {
    id: 'persistent-signs',
    title: { en: 'Signs that need a doctor, not a diet change' },
    text: { en: 'Early signals are for gentle self-care. See a doctor instead when a symptom **lasts more than two or three weeks or keeps coming back**, gets **steadily worse**, or comes with **weight loss you cannot explain**, **a new lump**, **unusual bleeding**, **a fever that will not settle**, or **pain that wakes you at night**. Reading the doshas cannot rule out an illness that needs treatment.' },
    placement: 'inline',
  },
  {
    id: 'illustration-only',
    title: { en: 'Illustration only' },
    text: { en: 'Pulse and tongue reading take years of supervised training, and even trained practitioners often disagree. Nothing in this lesson can tell you what is wrong with you. For any symptom, see a qualified practitioner and your own doctor.' },
    placement: 'banner',
  },
  {
    id: 'food-first-aid',
    title: { en: 'Your body’s answer comes first' },
    text: { en: 'Food lists are guides, not rules. A **food allergy**, **coeliac disease** or a food that plainly disagrees with you outranks any dosha chart. If you have **diabetes, kidney disease, high blood pressure** or follow a diet your doctor or dietitian gave you, keep to it and ask before changing anything.' },
    placement: 'inline',
  },
  {
    id: 'food-worry',
    title: { en: 'If food feels stressful' },
    text: { en: 'No food is banned in Ayurveda, and these lessons are about adding good things, not cutting out whole groups. If you have, or have had, an **eating disorder**, or you notice yourself growing anxious or strict about food, put the food lists aside and talk to your doctor.' },
    placement: 'inline',
  },
  {
    id: 'iodised-salt',
    title: { en: 'Rock salt has no added iodine' },
    text: { en: 'Rock salt and most sea salts are not iodised, and iodised salt is a main source of iodine for many people. If you like rock salt, use it alongside iodised salt rather than instead of it, especially in **pregnancy** and for **children**.' },
    placement: 'inline',
  },
  {
    id: 'plant-diets',
    title: { en: 'Planning a vegan or Jain menu' },
    text: { en: 'Fully plant-based diets need a reliable source of **vitamin B12**, from fortified foods or a supplement, because plants do not provide it. Ask your doctor or a dietitian about B12, iron and iodine, especially for **children**, in **pregnancy** and in **older age**.' },
    placement: 'inline',
  },
  {
    id: 'blood-sugar-meds',
    title: { en: 'Medicines that lower blood sugar' },
    text: { en: 'If you take **insulin or other medicines for diabetes**, changing when or how much you eat can make your blood sugar fall too low. Plan any change to meal times, portions or fasting with your doctor first.' },
    placement: 'inline',
  },
  {
    id: 'fasting-safety',
    title: { en: 'Who should not fast' },
    text: { en: 'Do not fast, even gently, without your doctor’s advice if you are **pregnant or breastfeeding**, have **diabetes treated with medicines**, are **underweight**, are **under 18**, or have, or have had, an **eating disorder**. Stop and eat if you feel faint, shaky or unwell. No fasting in this course goes beyond a light day or an early dinner.' },
    placement: 'inline',
  },
  {
    id: 'abhyanga-safety',
    title: { en: 'When to skip oil massage' },
    text: { en: 'Skip it with a **fever**, a heavy cold or **indigestion**, straight after a meal, and on **broken, infected or inflamed skin**. Ask your doctor first if you are **pregnant** or have a heart, circulation or skin condition. Oily feet and floors are slippery: wipe your soles before you walk, and take care in the shower.' },
    placement: 'inline',
  },
  {
    id: 'nasya-safety',
    title: { en: 'Nasal drops: ask first' },
    text: { en: 'Learn nasal drops from an Ayurvedic doctor before you start. Do not use them straight after a meal, a drink or a bath, when **pregnant**, during a period, with a **fresh cold, fever or blocked nose**, or for **young children**. Stop if they sting or cause discomfort.' },
    placement: 'inline',
  },
  {
    id: 'oil-pulling',
    title: { en: 'Oil pulling is extra, not instead' },
    text: { en: 'Oil pulling does **not replace brushing** and flossing, or visits to the dentist. Spit the oil into a bin rather than the sink, and do not swallow it. It is not for children who cannot yet rinse and spit reliably.' },
    placement: 'inline',
  },
  {
    id: 'sleep-problems',
    title: { en: 'When sleep needs a doctor' },
    text: { en: 'See a doctor if poor sleep lasts more than a few weeks, if you **snore loudly and stop breathing** in your sleep, or if you struggle to stay awake in the day. These can be signs of treatable conditions such as insomnia or sleep apnoea.' },
    placement: 'inline',
  },
  {
    id: 'seasonal-cleansing',
    title: { en: 'Seasonal cleansing is medical treatment' },
    text: { en: 'The classical seasonal cleanses, such as therapeutic vomiting, purging and medicated enemas, are **medical procedures**. They need a qualified Ayurvedic doctor to judge whether you are fit for them and to supervise them. **Never try them at home.** Module 18 explains what they involve. The everyday seasonal advice in these lessons, about food, routine and sleep, is safe for most healthy adults.' },
    placement: 'inline',
  },
  {
    id: 'mental-health',
    title: { en: 'When the mind needs a doctor' },
    text: { en: 'If you feel low, hopeless or anxious **most days for two weeks or more**, or no longer enjoy things you used to, see a doctor: these can be signs of depression or an anxiety disorder, which are common and treatable. If you have **thoughts of harming yourself**, call a crisis line or your local emergency number now. The practices in this module can support treatment; they do not replace it.' },
    placement: 'inline',
  },
  {
    id: 'marma-self-care',
    title: { en: 'Gentle touch only' },
    text: { en: 'Touch marma points **lightly**, in slow circles, and never press hard or strike them. **Skip marma work in pregnancy** unless a qualified practitioner guides you, and leave out any area that is injured, swollen, inflamed or has broken skin. If you have a bleeding disorder, take blood thinners, or have numb hands or feet, ask your doctor first. Stop if anything hurts.' },
    placement: 'inline',
  },
  {
    id: 'meditation-care',
    title: { en: 'Go gently with meditation' },
    text: { en: 'Meditation is safe for most people, but it can sometimes stir up **anxiety, low mood or unusual experiences**. Start with short, gentle sessions, keep your eyes open or stop if you feel distressed, and come back to the breath or to your surroundings. **Forceful breath or kundalini practices need a qualified teacher.** If you have had psychosis, severe depression, panic attacks or trauma, talk to your doctor or therapist before you start, and practise with support.' },
    placement: 'inline',
  },
  {
    id: 'yoga-safety',
    title: { en: 'Practise yoga safely' },
    text: { en: 'Yoga is about as safe as other exercise, but it can still cause injury. **Never push into pain**: move within an easy range, and breathe through the nose without holding your breath. **Ask a doctor first** if you are pregnant or have high blood pressure, glaucoma, osteoporosis, a heart condition, or a recent injury or operation, and learn from a qualified teacher. Leave out headstands and other upside-down poses unless a teacher has shown you how.' },
    placement: 'inline',
  },
  {
    id: 'surya-care',
    title: { en: 'When to change or skip the Sun Salutation' },
    text: { en: '**With a back injury**, leave out the folds and the Cobra, or skip the sequence. **With high blood pressure or a heart condition**, ask your doctor first; move slowly and fold only halfway, keeping the head above the heart. **In pregnancy**, ask your midwife or doctor and practise with a qualified prenatal teacher: no lying on the belly, no long spells lying on the back after the first three months, and nothing hot or fast. Stop if you feel dizzy, short of breath or have pain in the chest.' },
    placement: 'inline',
  },
  {
    id: 'breath-care',
    title: { en: 'Breathe gently' },
    text: { en: 'Breathing practices should feel easy. **Never strain or force the breath**, and keep breath holds short or leave them out. **Stop and breathe normally** if you feel dizzy, light-headed, tingly or anxious. Skip forceful practices such as skull-shining breath if you are pregnant or have high blood pressure, heart disease, epilepsy, a hernia or recent surgery on the belly or chest, and ask a doctor first if you have asthma or another lung condition.' },
    placement: 'inline',
  },
  {
    id: 'herbs-and-medicines',
    title: { en: 'Herbs, medicines and pregnancy' },
    text: { en: 'Herbs act on the body, so they can interact with medicines. **Tell your doctor and pharmacist about every herb or supplement you take**, above all with blood thinners or with diabetes, thyroid or blood pressure medicines, and **ask before surgery**: you may be told to stop them two weeks before. **In pregnancy and while breastfeeding**, keep to kitchen amounts of spices and take no herbal supplement without your doctor or midwife. **Stop and see a doctor** if your eyes or skin turn yellow, your urine turns dark, or you notice a rash or an uneven heartbeat after starting one.' },
    placement: 'inline',
  },
  {
    id: 'no-home-purification',
    title: { en: 'Never try purification at home' },
    text: { en: 'Making yourself vomit, strong laxatives, home enemas, salt-water flushes and days of drinking ghee can cause **dehydration**, **dangerously low salts such as potassium**, injury and fainting. Purifying treatment belongs only with a **qualified Ayurvedic doctor** who has examined you. If you feel unwell after a laxative or a “detox” product, stop it and see a doctor.' },
    placement: 'inline',
  },
  {
    id: 'panchakarma-supervision',
    title: { en: 'An educational overview, not a guide' },
    text: { en: 'Panchakarma is a medical treatment. Have it **only under the supervision of a qualified Ayurvedic doctor** (BAMS or MD Ayurveda) in a properly run centre, after an examination and a word with your own doctor. **Nothing in this lesson is a guide to doing it yourself.**' },
    placement: 'banner',
  },
  {
    id: 'kitchari-reset',
    title: { en: 'Before a kitchari reset' },
    text: { en: 'Check with your doctor first if you are **pregnant or breastfeeding**, take **medicine for diabetes**, are **underweight**, or have had an **eating disorder**. Children, frail older people and anyone who is ill should eat kitchari as an ordinary meal, not as a reset. Stop and eat normally if you feel **faint, dizzy or unwell**.' },
    placement: 'inline',
  },
];

export const SAFETY_BY_ID: Record<string, SafetyNote> = Object.fromEntries(SAFETY_NOTES.map((s) => [s.id, s]));
