# Mental Strength: plan for approval

Draft 1, 10 December 2026. **Nothing is built yet.** Approve this plan, or tell me what to change, and I'll start building in phases (section 8).

**Contents**

0. Decisions for you
1. What "mental strength" means in this app
2. Research foundation
3. The 60-day journey (with one sample day written in full)
4. Screens
5. Data model
6. Safety
7. Tech stack and module design
8. Build plan
- Appendix A: Baseline check (draft items)
- Appendix B: References

---

## 0. Decisions for you

My recommended default is given first. If you just say "approved", I'll use the defaults.

1. **Stack.** *Default:* an installable web app (PWA) built as a drop-in Web Component, the same approach as the Meal Planner in this repo. It needs no server, no account and no build step. Your data stays on your phone, and lessons live in JSON files. *Alternatives:* React + Supabase, if you want sign-in and sync across devices; or Expo/Flutter, if you want App Store and Play Store apps from day one. See section 7.
2. **Reminders.** A web app can't reliably send a notification at a set time without a server. *Default for v1:* one-tap calendar reminders for morning and evening, plus prompts inside the app when you open it. *Later:* wrap the same code as an Android/iOS app (Capacitor) to get real notifications.
3. **Wellbeing check.** *Default: include it, optional and skippable.* It asks the 4 standard, free-to-use PHQ-2 and GAD-2 questions at the start, on Day 30 and on Day 60. They are used only to suggest professional support, and never shown as a diagnosis.
4. **Extra research.** Your list had 13 foundations. I've added 25 supporting research items (section 2.3), each tagged honestly with its evidence strength. *Default: keep them.* The other option is to use only your list.
5. **Day 34, cold water.** *Default: keep it,* with health warnings and a no-cold-water alternative. The other option is to replace the day.

**Other defaults:**
- English first, with content files laid out so Hindi can be added later.
- India is the default country for helplines.
- The module lives in `mental-strength/` in this repo and goes live on GitHub Pages next to the Meal Planner.
- One new lesson unlocks per day, and the Library shows every lesson.

**Not in v1:** accounts and sync, AI chat, push notifications, Hindi.

---

## 1. What "mental strength" means in this app

Mental strength is **not** suppressing feelings or "not caring". It means:
- feeling emotions fully without being controlled by them
- not taking criticism, rejection or other people's opinions personally
- staying steady under pressure and recovering fast from setbacks
- acting on your values even when it's uncomfortable

How every lesson reinforces this:
- Day 1 teaches the definition, and Day 60 returns to it.
- Every lesson ends with a one-line **strength note** that links the day's idea back to it. Example: *"Strength isn't not feeling anxious. It's knowing you're anxious and choosing your next step anyway."*
- The copy never says "man up", "don't let it bother you" or "just be positive".

**Tone examples** (calm, warm, direct):
- *Missed day:* "Welcome back. Missing a day doesn't undo your progress. A freeze covered yesterday, so let's pick up Day 14."
- *Challenge not done:* "Thanks for being honest. What got in the way? That's useful information, not a failure."
- *Rejection logged:* "You asked. That's the win. 7 asks so far, 3 no's collected."
- *Crisis message:* "It sounds like things are really heavy right now. You don't have to carry this alone. You can talk to someone right now, for free."

---

## 2. Research foundation

Every lesson carries a research card showing the idea, its key sources and an evidence tag. The Library has a Research section with an entry for each framework.

### 2.1 Evidence tags
- **Strong:** many controlled studies and meta-analyses agree.
- **Moderate:** good studies exist, but there are fewer of them, they are mostly lab-based or correlational, or some results are mixed.
- **Emerging:** early, limited or mixed evidence. Worth trying, but treat it as an experiment.

### 2.2 Your 13 foundations
1. **Mental Toughness 4C model.** Evidence: **Moderate.** Its four pillars are Control, Commitment, Challenge and Confidence, and it grew out of research on "hardiness". It is widely used, but the research is mostly correlational and experts still debate how to measure it. *Clough, Earle & Sewell 2002; Strycharczyk & Clough 2015; Kobasa 1979.* Days 1, 6, 30, 48, 60; also the baseline check and dashboard.
2. **CBT: thinking traps, thought records, rethinking unhelpful thoughts.** Evidence: **Strong.** Thoughts, feelings, body and actions feed each other, so spotting and testing unhelpful thoughts changes how you feel. It is one of the most-tested therapies. The app teaches its self-help skills; it is not therapy. *Beck 1976; Burns 1980; Greenberger & Padesky 2015; Hofmann et al. 2012.* Days 2, 3, 7, 22, 42; also the Thought Record tool.
3. **ACT: acceptance, defusion, values-based action.** Evidence: **Strong.** It teaches you to make room for feelings, see thoughts as thoughts, and act on your values. *Hayes, Strosahl & Wilson 2012; A-Tjak et al. 2015; Masuda et al. 2004.* Days 16, 17, 51, 52, 58; also the SOS "Unhook" tool.
4. **Stoicism: what you control, negative visualisation, reframing.** Evidence: **Emerging.** This is an ancient philosophy, and CBT's founders credited it as an influence. There are few direct trials, so it is tagged Emerging, although the related CBT techniques are Strong. *Epictetus, Enchiridion; Seneca, Letters; Marcus Aurelius, Meditations.* Stoic lines appear as marked paraphrases. Days 22, 23, 34, 47, 48, 56.
5. **Self-compassion (Kristin Neff).** Evidence: **Moderate.** Its three parts are kindness instead of self-judgment, remembering that everyone struggles, and noticing pain without drowning in it. It builds resilience without harsh self-criticism. *Neff 2003; Neff & Germer 2013; Ferrari et al. 2019; Breines & Chen 2012.* Days 4, 27, 45.
6. **Stress inoculation training and graded exposure.** Evidence: **Moderate** for stress inoculation and **Strong** for exposure. You face stress in small, manageable doses with coping skills, and face fears step by step. *Meichenbaum 1985; Saunders et al. 1996; Craske et al. 2014.* Days 31, 32, 37, 40; also the Discomfort Ladder.
7. **Affect labelling and emotional granularity (Lieberman, Feldman Barrett).** Evidence: **Moderate.** Naming feelings precisely helps you regulate them. Most of the evidence comes from lab studies. *Lieberman et al. 2007; Kircanski et al. 2012; Barrett et al. 2001; Kashdan, Barrett & McKnight 2015.* Days 11, 12; also feeling words in check-ins.
8. **Expressive writing (Pennebaker).** Evidence: **Moderate.** Writing about stress for 15–20 minutes on a few days gives a small average benefit. *Pennebaker & Beall 1986; Frattaroli 2006.* Day 9; also the journal.
9. **Implementation intentions (Gollwitzer).** Evidence: **Strong.** "If [situation], then I will [action]" plans close the gap between intending and doing. *Gollwitzer 1999; Gollwitzer & Sheeran 2006; Schweiger Gallo et al. 2009.* Days 5, 14, 20, 37, 47, 50, 53, 58; also an optional if-then plan on every challenge.
10. **Growth mindset (Dweck).** Evidence: **Emerging, with mixed results.** It holds that abilities can grow. Large studies find small average effects that are larger for some groups and absent for others, and the lesson says so plainly. *Dweck 2006; Sisk et al. 2018; Yeager et al. 2019; Burnette et al. 2023; Macnamara & Burgoyne 2023.* Day 44.
11. **Rejection and comfort-zone challenges.** Evidence: **Emerging.** Popular "rejection therapy" games have not been tested in trials. The principle behind them, exposure and deliberate practice of social mistakes, has good support. *Hofmann 2007; Fang et al. 2013; Craske et al. 2014.* Days 26, 39; also the Rejection Challenge tracker.
12. **Spotlight effect (Gilovich).** Evidence: **Moderate.** Other people notice us far less than we think. Two related findings: our nerves show less than we feel (the illusion of transparency), and people like us more than we guess (the liking gap). *Gilovich, Medvec & Savitsky 2000; Gilovich, Savitsky & Medvec 1998; Savitsky & Gilovich 2003; Boothby et al. 2018.* Day 24.
13. **Physical foundations.**
    - Sleep and emotion: **Strong**.
    - Exercise and mood: **Strong**.
    - Slow breathing: **Moderate**.
    - Cyclic sighing (the "physiological sigh") and box breathing: **Emerging**.

    *Yoo et al. 2007; Palmer et al. 2024; Watson et al. 2015; Singh et al. 2023; Noetel et al. 2024; Zaccaro et al. 2018; Balban et al. 2023.* Days 8, 13, 34, 35, 49; also SOS breathing.

### 2.3 Supporting research I propose to add (approve or remove)
Each finding fills a gap in the curriculum and is tagged honestly.
- **Reappraisal vs. bottling up** (Gross 1998; Gross & John 2003; Webb, Miles & Sheeran 2012). Evidence: **Strong**. This is the research behind your definition of mental strength. Days 1, 15.
- **Trying not to think about something tends to bring it back** (Wegner et al. 1987; Abramowitz et al. 2001). Evidence: **Moderate**. Day 17.
- **Self-distancing** (Kross et al. 2014; Mischkowski, Kross & Bushman 2012; Bruehlman-Senecal & Ayduk 2015). Evidence: **Moderate**. Days 18, 19, 46.
- **Venting increases anger** (Bushman 2002). Evidence: **Moderate**. Day 19.
- **Shame vs. guilt; self-worth that depends on approval** (Tangney, Stuewig & Mashek 2007; Crocker & Wolfe 2001). Evidence: **Moderate**. Days 21, 56.
- **Social pain and rejection sensitivity** (Eisenberger et al. 2003; Downey & Feldman 1996). Evidence: **Moderate**. Day 25.
- **Self-affirmation** (Cohen & Sherman 2014). Evidence: **Emerging**, because replications are mixed. Day 28.
- **Online disinhibition** (Suler 2004; Lapidot-Lefler & Barak 2012). Evidence: **Moderate**. Day 29.
- **Self-efficacy from mastery experiences** (Bandura 1977). Evidence: **Strong**. Days 30, 53, 54.
- **Reappraising stress as fuel** (Jamieson et al. 2010; Crum, Salovey & Achor 2013). Evidence: **Moderate**. Day 33.
- **Cold-water exposure** (Buijze et al. 2016). Evidence: **Emerging**. Day 34.
- **Self-talk and performance** (Hatzigeorgiadis et al. 2011). Evidence: **Moderate**. Day 35.
- **Urge surfing** (Bowen & Marlatt 2009). Evidence: **Emerging**. **The difficulty of doing nothing** (Wilson et al. 2014). Evidence: **Moderate**. Day 36.
- **Assertiveness training** (Speed, Goldstein & Goldfried 2018). Evidence: **Moderate**. Day 38.
- **Resilience is ordinary** (Masten 2001; Bonanno 2004; Infurna & Luthar 2016). Evidence: **Moderate**. Day 41.
- **Explanatory style** (Peterson & Seligman 1984). Evidence: **Moderate**. Day 42.
- **Debriefs improve performance** (Tannenbaum & Cerasoli 2013). Evidence: **Moderate**. Day 43.
- **Rumination vs. concrete thinking** (Nolen-Hoeksema, Wisco & Lyubomirsky 2008; Watkins 2008). Evidence: **Moderate**. Day 46.
- **Mental contrasting with if-then plans, called WOOP** (Oettingen 2014; Duckworth et al. 2011). Evidence: **Moderate**. Day 47.
- **Social support** (Holt-Lunstad, Smith & Layton 2010; Cohen & Wills 1985). Evidence: **Strong** and **Moderate**. Day 49.
- **Social comparison** (Festinger 1954; Vogel et al. 2014). Evidence: **Moderate**. Day 55.
- **Habit formation** (Lally et al. 2010). Evidence: **Moderate**. Days 5, 57. It is also the reason the app has streak freezes.
- **Learning by teaching** (Fiorella & Mayer 2013). Evidence: **Moderate**. Day 59.
- **Retrieval practice** (Roediger & Karpicke 2006). Evidence: **Strong**. The review days.
- **Standard wellbeing screeners** (PHQ-2, Kroenke et al. 2003; GAD-2, Kroenke et al. 2007). Used only to suggest professional support.

### 2.4 Accuracy rule
- Every source here is a real publication. I checked the ones I was least sure of.
- When I write the full lessons, I'll check each claim against its source and add DOIs. Anything I can't verify gets cut.
- There are no invented statistics or quotes.

---

## 3. The 60-day journey

### 3.1 How each day works
A day takes about 10 minutes, plus the real-world action.
- **Learn (2–4 min):** one idea, its research card with an evidence tag, and the strength note.
- **Reflect:** 1–2 journaling prompts. Answers are saved to your journal.
- **Act:** one real-world challenge with **Easy / Medium / Hard** versions. You pick the level each day; the default is set in Settings. You can add an optional if-then plan.
- **Evening check-in:**
  - Did you do it? (Yes / Partly / Not today)
  - What happened?
  - Mood 1–10 and confidence 1–10
  - Feeling words
  - One extra question tied to the day

**Rules**
- One new lesson unlocks per calendar day. Missing a day never skips a lesson: you pick up where you left off.
- A day counts as complete once the check-in is saved, even if you answer "Not today". Honest attempts are what the app celebrates.
- Every 10th day is a **review day** built from your own data.
- **Day 30 and Day 60** include the 4C retest. The letter you write on Day 1 opens on Day 60.
- "Hard" never means risky. Challenges are safe, legal and kind to others, and come with health notes where relevant.
- Each day trains mainly one pillar (Control, Commitment, Challenge or Confidence), and that pillar gets credit on the dashboard.

**Why this order**
1. **Awareness:** you can't change what you can't see.
2. **Emotional control:** you need tools to steady yourself before facing criticism and rejection on purpose.
3. **Thick skin:** you face criticism and rejection.
4. **Discomfort tolerance:** you widen your comfort zone more generally.
5. **Resilience:** you learn to bounce back when things go wrong.
6. **Unshakeable identity:** you make all of this part of who you are.

Challenges get harder within each phase and across the journey.

---

### Phase 1: Awareness (Days 1–10)
*Goal: see your patterns clearly before trying to change them.*

#### Day 1 · What mental strength really is · Control
- **Learn:** Strength means feeling emotions fully while choosing what you do. People who habitually bottle up feelings tend to have worse wellbeing and relationships than people who rethink situations *(Gross & John 2003 · Strong)*. The journey is built on the 4C model of mental toughness: Control, Commitment, Challenge, Confidence *(Clough et al. 2002 · Moderate)*.
- **Act: write to your Day-60 self** (the letter stays sealed until Day 60).
  - Easy: Three sentences on why you started and what you hope will be different.
  - Medium: Add one situation that knocks you off balance now, and how you'd like to handle it by Day 60.
  - Hard: Add someone you admire for their steadiness, and exactly what they do differently.

#### Day 2 · Anatomy of a reaction · Control
- **Learn:** Every reaction has five linked parts: the situation, your thoughts, your feelings, your body sensations and your actions. Pulling them apart is the first step to changing any one of them *(CBT five-part model: Greenberger & Padesky 2015 · Strong)*.
- **Act: break reactions into the five parts.**
  - Easy: One reaction today, any size.
  - Medium: Two, including one that involved another person.
  - Hard: Three, noting which part came first each time.

#### Day 3 · Map your triggers · Control
- **Learn:** Strong reactions follow predictable triggers: certain people, topics or times of day, or body states such as hunger and tiredness. Self-monitoring is a core CBT skill, because a pattern you can see is a pattern you can plan for *(J. S. Beck 2020 · Strong)*.
- **Act: build your trigger map.**
  - Easy: List 3 recent moments you felt hurt, angry or anxious, and what set each one off.
  - Medium: Group them (people, situations, body states) and rate each 1–10.
  - Hard: Find the trigger that repeats most, and predict when it will next show up.

#### Day 4 · Critic or coach? Your inner voice · Confidence
- **Learn:** Self-compassion means treating yourself the way you'd treat a good friend who's struggling. It is consistently linked with less anxiety, depression and stress *(Neff 2003; MacBeth & Gumley 2012 · Moderate, mostly correlational)*.
- **Act: audit your self-talk.**
  - Easy: Write down, word for word, one thing your inner critic said today.
  - Medium: Rewrite it the way a good coach would say it: honest, specific and kind.
  - Hard: Catch the critic 3 times today and answer each time in the coach's voice.

#### Day 5 · Make it automatic: if-then plans · Commitment
- **Learn:** Plans of the form "If [situation], then I will [action]" make you much more likely to follow through than intentions alone *(Gollwitzer 1999; Gollwitzer & Sheeran 2006 · Strong)*. In a real-world study, new habits took a median of about 66 days to feel automatic, and missing a single day didn't derail them *(Lally et al. 2010 · Moderate)*. That is why this app has streak freezes.
- **Act: plan your daily practice.**
  - Easy: Write one if-then plan for when you'll do the daily lesson.
  - Medium: Add one for the evening check-in, and set your reminders.
  - Hard: Add one for your likeliest obstacle, for example "If I'm exhausted, then I'll do the 2-minute version."

#### Day 6 · The 4Cs in your life · all pillars
- **Learn:** The 4C model grew out of research on "hardiness", which measured commitment, control and challenge *(Kobasa 1979)*. Confidence was added later *(Clough et al. 2002; Strycharczyk & Clough 2015)*. Each C is a set of skills you can practise, not a fixed trait. *Moderate:* the model is widely used, but the research is mostly correlational.
- **Act: spot the 4Cs.**
  - Easy: Look at your baseline results and pick the pillar you most want to grow.
  - Medium: Notice one moment today for each C, either where you showed it or where you wished you had.
  - Hard: Choose one small action for your lowest C and do it today.

#### Day 7 · Thinking traps · Control
- **Learn:** Under stress, the mind takes shortcuts:
  - mind-reading ("they think I'm useless")
  - catastrophising
  - all-or-nothing thinking
  - taking things personally
  - "should" statements

  Naming the trap loosens its grip *(Beck 1976; Burns 1980 · Strong)*.
- **Act: catch thinking traps** (this opens the Thought Record).
  - Easy: Spot one trap in your thinking today.
  - Medium: Spot three, and name the type of each.
  - Hard: Do a full Thought Record on the strongest one.

#### Day 8 · Body first: sleep, movement, breath · Control
- **Learn:** Your body sets the volume on your emotions. After a night without sleep, the brain's alarm system reacts more strongly to upsetting images *(Yoo et al. 2007)*. A review of more than 50 years of experiments found that losing sleep reduces positive emotion and raises anxiety *(Palmer et al. 2024 · Strong)*. Regular exercise reliably eases symptoms of depression and anxiety *(Singh et al. 2023 · Strong)*.
- **Act: check your foundations.**
  - Easy: Log last night's sleep and today's movement in your check-in.
  - Medium: Add a 10-minute brisk walk.
  - Hard: Set a bedtime for the next 7 nights that allows 7 or more hours of sleep *(Watson et al. 2015)*.

#### Day 9 · Write it out · Control
- **Learn:** Writing freely about something stressful for 15–20 minutes, on a few days, can modestly improve wellbeing *(Pennebaker & Beall 1986; Frattaroli 2006 · Moderate; the average effect is small)*. If it starts to feel overwhelming, stop and switch to something lighter.
- **Act: try expressive writing** (in your private journal).
  - Easy: 5 minutes on what's bothering you this week.
  - Medium: 15 minutes on a stress you haven't talked about.
  - Hard: 15 minutes today and on each of the next two days.

#### Day 10 · Review: your pattern profile · Control
- **Learn:** Recalling what you've learned makes it stick better than re-reading it *(retrieval practice: Roediger & Karpicke 2006 · Strong)*. The app builds a profile from your logs: your top triggers, thinking traps, inner-critic phrases and mood.
- **Act: read your pattern profile.**
  - Easy: Read it and star one insight.
  - Medium: Name the one pattern you most want to change, and why.
  - Hard: Write an if-then plan for the next time that pattern shows up.

---

### Phase 2: Emotional control (Days 11–20)
*Goal: feel it fully, then choose your response. Name it, breathe, pause, rethink, unhook.*

#### Day 11 · Name it to tame it · Control
- **Learn:** In lab studies, putting a feeling into words ("I'm feeling anxious") calms the brain's alarm response *(Lieberman et al. 2007)*. People who labelled their feelings while facing a fear had calmer body reactions a week later *(Kircanski et al. 2012 · Moderate)*.
- **Act: label your feelings.** (This day is written out in full in section 3.2.)
  - Easy: Once today, when something stirs you, say or write "I'm feeling ___".
  - Medium: Three times, rating each one 1–10.
  - Hard: Five times, including once out loud during a conversation.

#### Day 12 · Beyond "fine" and "stressed" · Control
- **Learn:** People who can tell their feelings apart precisely (irritated vs. disappointed vs. embarrassed) use more ways of regulating strong emotions *(emotional granularity: Barrett et al. 2001; Kashdan, Barrett & McKnight 2015 · Moderate)*.
- **Act: grow your emotion vocabulary** (using the feeling-word list in the app).
  - Easy: Learn 3 new feeling words and use one today.
  - Medium: Replace every "stressed", "bad" or "fine" today with a more precise word.
  - Hard: Pick two feelings you often mix up, such as embarrassment and shame, and note how each one shows up.

#### Day 13 · Your breath is a remote control · Control
- **Learn:** Breathing slowly, at fewer than 10 breaths a minute, shifts the body towards calm *(Zaccaro et al. 2018 · Moderate)*. In a month-long trial, 5 minutes a day of "cyclic sighing" (two inhales through the nose, then one long exhale) lifted positive mood more than mindfulness meditation did *(Balban et al. 2023 · Emerging, one trial)*. Box breathing is another option: breathe in for 4, hold for 4, breathe out for 4, hold for 4.
- **Act: practise the physiological sigh.**
  - Easy: Do 3 sighs when you notice tension.
  - Medium: 5 minutes of cyclic sighing.
  - Hard: 1 minute of slow breathing just before a stressful moment, such as a call, a meeting or a hard message.

#### Day 14 · The pause · Control
- **Learn:** You can't always stop the first feeling, but you can build a gap before you act. In experiments, if-then plans made in advance reduced people's fear and disgust reactions *(Schweiger Gallo et al. 2009 · Moderate)*. An example: "If I feel my face get hot, then I'll breathe out slowly and wait."
- **Act: build your pause.**
  - Easy: Write a pause plan: "If ___, then I'll ___."
  - Medium: Use it once today.
  - Hard: Use it in the hardest situation you face regularly.

#### Day 15 · Rethink it · Control
- **Learn:** Changing how you read a situation ("he's rushed, not rude") changes how you feel. This is one of the best-supported ways to manage emotion *(meta-analysis: Webb, Miles & Sheeran 2012 · Strong)*. People who habitually rethink situations rather than bottle up their feelings report better wellbeing and relationships *(Gross & John 2003)*. Rethinking isn't excusing real wrongs. It's checking your first story.
- **Act: find other explanations.**
  - Easy: For one annoyance today, write two other possible explanations.
  - Medium: Do the same for a frustration that keeps coming back.
  - Hard: Do it for something someone said that hurt you.

#### Day 16 · You are not your thoughts · Control
- **Learn:** Thoughts are mental events, not facts or orders. Two "defusion" techniques from ACT help you step back from a harsh thought *(Hayes et al. 2012 · ACT Strong; these techniques Moderate)*:
  - saying "I'm having the thought that I'm not good enough"
  - repeating a harsh word until it sounds odd. In small single-case studies, repeating a word for about 30 seconds made harsh thoughts about yourself less believable and less upsetting *(Masuda et al. 2004)*.

  *Corrected in Phase 2: Masuda et al. tested word repetition only; "I'm having the thought that…" is an ACT exercise (Hayes et al. 2012).*
- **Act: unhook from a sticky thought.**
  - Easy: Put "I'm having the thought that…" in front of one harsh thought.
  - Medium: Say a one-word version of the thought out loud for 30 seconds.
  - Hard: Name your three most common stories (for example, "the 'not enough' story"), and greet each by name when it shows up.

#### Day 17 · Make room for the feeling · Control
- **Learn:** Trying not to think about something tends to bring it back; this is known as the "white bear" effect *(Wegner et al. 1987; Abramowitz et al. 2001 · Moderate)*. *(Corrected in Phase 2: these studies looked at thoughts, not feelings, and the rebound is modest.)* ACT teaches willingness instead: let the feeling be there while you keep doing what matters *(Hayes et al. 2012 · Strong)*.
- **Act: sit with a feeling.**
  - Easy: Notice where an uncomfortable feeling sits in your body, and breathe around it for 60 seconds.
  - Medium: Stay with a difficult feeling for 3 minutes without trying to fix it.
  - Hard: Do something that matters while the feeling is still there, and note what happens.

#### Day 18 · Coach yourself by name · Control
- **Learn:** People who silently coached themselves by name or as "you" ("You've prepared for this"), rather than "I", stayed calmer and performed better under social stress *(Kross et al. 2014 · Moderate)*. Picturing how you'll feel about it years from now also eases distress *(Bruehlman-Senecal & Ayduk 2015)*. *(Corrected in Phase 2: the studies looked at the distant future in general, not specifically "in a year".)*
- **Act: practise distanced self-talk.**
  - Easy: Use your own name in self-talk once, before a tricky moment.
  - Medium: Write about a current problem for 5 minutes in the third person.
  - Hard: Also ask "How will I see this in a year?" and write the answer.

#### Day 19 · Anger without damage · Control
- **Learn:** In experiments, venting by hitting a punching bag while thinking about the person increased anger and aggression rather than releasing them *(Bushman 2002 · Moderate)*. Stepping back to a "fly on the wall" view cooled anger and aggression *(Mischkowski, Kross & Bushman 2012 · Moderate)*.
- **Act: cool down before you respond.**
  - Easy: Notice your earliest anger signal (jaw, heat or voice) once today.
  - Medium: Delay one irritated reply by at least 20 minutes.
  - Hard: Raise a frustration calmly: "When ___ happened, I felt ___. Could we ___?"

#### Day 20 · Review: build your SOS plan · Control
- **Learn:** In heated moments your thinking narrows, so decide your moves in advance *(if-then planning · Strong)*. Your SOS toolkit gathers the tools from this phase: breathe, ground and unhook.
- **Act: set up your SOS toolkit.**
  - Easy: Pick your go-to tool for breathing, for grounding and for unhooking.
  - Medium: Add 2 plans: "If ___, then I'll open SOS and ___."
  - Hard: Practise the full SOS sequence once while you're calm, so it's familiar when you need it.

---

### Phase 3: Thick skin (Days 21–30)
*Goal: take in criticism, rejection and judgment without taking them personally. Your worth is not up for review.*

#### Day 21 · About what you did, not who you are · Confidence
- **Learn:** "I did a bad thing" is guilt, and it tends to lead to repair. "I am bad" is shame, and it tends to lead to hiding, defensiveness and anger *(Tangney, Stuewig & Mashek 2007 · Moderate)*. When your self-worth depends on others' approval, your self-esteem tends to rise and fall with what they say *(Crocker & Wolfe 2001 · Moderate)*.
- **Act: separate the deed from the self.**
  - Easy: Rewrite one past criticism so it's only about behaviour.
  - Medium: Add what it does *not* say about you as a person.
  - Hard: The next time you get feedback, tell yourself "This is about the work, not my worth", and notice the difference.

#### Day 22 · The Criticism Decoder · Confidence
- **Learn:** Even harsh criticism can contain something useful. Four questions move you from defending to deciding:
  - Is any of it true?
  - What's useful?
  - What's theirs, and what's mine?
  - What will I do?

  This combines CBT's weighing of evidence *(Strong)* with the Stoic focus on what's in your control *(Emerging)*.
- **Act: decode criticism** (this opens the Criticism Decoder).
  - Easy: An old, mild criticism.
  - Medium: A recent one that still stings.
  - Hard: Ask someone for honest feedback on something small, then decode it.

#### Day 23 · Their stuff, your stuff · Confidence
- **Learn:** Criticism carries information about you, and about the critic: their mood, standards, pressures and history. Epictetus opens his handbook by splitting the world into what is up to us (our judgments and actions) and what isn't, which includes other people's opinions *(Enchiridion 1, paraphrased · Emerging)*.
- **Act: sort criticism into two columns.**
  - Easy: Sort one criticism into "about them" and "about me".
  - Medium: From "about me", pick one thing to act on and let the rest go.
  - Hard: Reply to a critic with curiosity: "What would you like to see instead?"

#### Day 24 · People notice you less, and like you more, than you think · Confidence
- **Learn:** Three related findings *(all Moderate)*:
  - The *spotlight effect:* we overestimate how much others notice our appearance and slip-ups *(Gilovich, Medvec & Savitsky 2000)*.
  - The *illusion of transparency:* our nerves show less than we feel, and knowing this helped people give better speeches *(Savitsky & Gilovich 2003)*.
  - The *liking gap:* after a conversation, the other person likes us more than we guess *(Boothby et al. 2018)*.
- **Act: test the spotlight.**
  - Easy: Next time you think "everyone noticed", guess how many people did, then check.
  - Medium: Wear something slightly unusual for a day, and count the comments.
  - Hard: In a group or meeting, ask a "basic" question you'd normally keep to yourself.

#### Day 25 · Why rejection stings · Confidence
- **Learn:** Rejection really hurts. Being left out activates brain regions that are also involved in physical pain *(Eisenberger et al. 2003 · Moderate; how much they overlap is debated)*. People high in "rejection sensitivity" anxiously expect rejection and see it in ambiguous signals *(Downey & Feldman 1996 · Moderate)*. Feeling the sting is normal. Treating it as a verdict on you is optional.
- **Act: re-read a rejection.**
  - Easy: Recall a past rejection and write 3 things it didn't prove about you.
  - Medium: Add other reasons for the "no" that had nothing to do with your worth.
  - Hard: Write what you'd say to a friend who got the same "no".

#### Day 26 · Go for "no" · Challenge
- **Learn:** Asking for small, safe things that might get a "no" is a form of exposure: repeated contact with what you fear teaches you it's survivable *(Craske et al. 2014 · Strong)*. Therapists use planned social mistakes to show that awkward moments cost less than we predict *(Hofmann 2007; Fang et al. 2013 · Moderate)*. "Rejection challenge" games are popular but haven't been tested in trials *(Emerging)*. You win by asking, whatever the answer.
- **Act: start your Rejection Challenge log.**
  - Easy: Ask for something small that might get a no, such as a discount, something extra, or a different table.
  - Medium: Ask a stranger or acquaintance for a small favour or a recommendation.
  - Hard: Make 3 asks today, and aim to collect at least one "no".
  - *Ground rules:* respectful asks only, accept "no" gracefully, and don't pressure, deceive or burden anyone.

#### Day 27 · Be on your own side · Confidence
- **Learn:** Self-compassion has three parts:
  - kindness instead of harsh judgment
  - remembering that everyone struggles
  - noticing pain without drowning in it *(Neff 2003)*

  It can be learned. In randomised trials, self-compassion training improved stress, depression and wellbeing *(Neff & Germer 2013; Ferrari et al. 2019 · Moderate)*.
- **Act: take a self-compassion break.**
  - Easy: After a sting today, tell yourself: "This is hard. Everyone struggles sometimes. Let me be kind to myself."
  - Medium: Write yourself a short letter about a criticism, the way a wise, kind friend would.
  - Hard: Tell a trusted person about a mistake you've been hiding, and notice how they respond.

#### Day 28 · Anchor in your values before feedback · Confidence
- **Learn:** Reflecting on what matters most to you before hearing threatening information can make you less defensive and more open to it *(self-affirmation: Cohen & Sherman 2014 · Emerging; results vary between studies)*.
- **Act: affirm your values, then ask for feedback.**
  - Easy: Write for 5 minutes about a value you care about, and why.
  - Medium: Then ask someone, "What's one thing I could do better?" about something small.
  - Hard: Ask someone whose view matters for honest feedback on something important.

#### Day 29 · Criticism online and from strangers · Confidence
- **Learn:** People write harsher things online than they would say face to face. Being anonymous and unseen lowers the brakes, and above all the lack of eye contact does *(online disinhibition: Suler 2004; Lapidot-Lefler & Barak 2012 · Moderate)*. A harsh comment tells you a lot about the medium and about the writer.
- **Act: build thick skin online.**
  - Easy: Decode one harsh online comment (about you or anyone). What's signal and what's noise?
  - Medium: Mute or unfollow 3 accounts that reliably leave you feeling worse.
  - Hard: Share something you care about, knowing not everyone will like it, and don't check the reactions for 3 hours.

#### Day 30 · Midpoint: retest and reflect · all pillars
- **Learn:** Confidence grows most from "mastery experiences": seeing yourself do hard things *(Bandura 1977 · Strong)*. Today you look at your own evidence.
- **Act: retake the 4C check** (your results are compared with your baseline).
  - Easy: Retake it and read your comparison.
  - Medium: Write 3 things you did in these 30 days that you wouldn't have done before.
  - Hard: Pick your level for Phase 4, and the rung of your ladder you'll aim for.

---

### Phase 4: Discomfort tolerance (Days 31–40)
*Goal: widen your comfort zone step by step, choosing discomfort on purpose and safely.*

#### Day 31 · Your discomfort ladder · Challenge
- **Learn:** Facing what you fear, repeatedly and on purpose, is one of the best-supported tools for anxiety *(exposure: Craske et al. 2014 · Strong)*. A common way to start is graded exposure: small steps, from easier to harder. *(Corrected in Phase 2: Craske et al. support exposure in general and suggest varying the order, so they're no longer cited for easy-to-hard.)* Stress inoculation applies the same idea to everyday stress: small, manageable doses build capacity *(Meichenbaum 1985; Saunders et al. 1996 · Moderate)*.
- **Act: build your ladder** (rate each rung 0–10 for how uncomfortable you expect it to be; before each climb, note what you fear will happen, and afterwards what actually happened).
  - Easy: 5 rungs.
  - Medium: 10 rungs across two areas, for example social and work.
  - Hard: Climb rung 1 today.

#### Day 32 · Coping statements · Challenge
- **Learn:** In stress inoculation, you rehearse short coping statements for three moments *(Meichenbaum 1985 · Moderate)*:
  - before a stressful moment ("I have a plan")
  - during it ("One step at a time; breathe")
  - after it ("I did it, nerves and all")
- **Act: write and use coping statements.**
  - Easy: Write one for before, one for during and one for after.
  - Medium: Use them for one mildly stressful task today.
  - Hard: Use them while you climb your next rung.

#### Day 33 · Stress can be fuel · Challenge
- **Learn:** In one experiment, people taught to read their nerves as their body getting ready, rather than as a sign of danger, did better on a test *(Jamieson et al. 2010)*. Short videos can shift people towards seeing stress as something that can help, and people who see it that way tend to have more moderate stress-hormone responses *(Crum, Salovey & Achor 2013 · Moderate)*. *(Corrected in Phase 2: the two papers tested different things.)* The message isn't "stress is good". It's "this energy can help me".
- **Act: reappraise the nerves.**
  - Easy: Before one stressful moment, tell yourself, "This is my body getting ready."
  - Medium: Write about a time when stress helped you rise to something.
  - Hard: Take on one stressful but worthwhile task today, and use the reappraisal during it.

#### Day 34 · Cold starts · Challenge
- **Learn:** The Stoics practised small, chosen hardships so that unchosen ones would frighten them less *(Seneca, Letter 18 · Emerging)*. Ending a shower with cold water is a modern version. In one trial, people who did it took fewer sick days, though they weren't ill any less often *(Buijze et al. 2016)*. Evidence for mental benefits is limited *(Emerging)*. The skill you're practising is staying calm and breathing slowly while uncomfortable.
- **Act: choose your cold start.**
  - *Safety:* skip the cold water if you have a heart condition, high blood pressure or Raynaud's, are pregnant, or feel unwell.
  - *No-cold-water alternative:* start your most-avoided task first thing, before you feel ready.
  - Easy: 15 seconds of cool water at the end of your shower, breathing slowly, or 5 minutes on the avoided task.
  - Medium: 30–45 seconds, or 10 minutes on the task.
  - Hard: 60–90 seconds, or 25 minutes on the task.

#### Day 35 · Physical challenge, mental training · Challenge
- **Learn:** Large reviews of trials find that exercise eases symptoms of depression and anxiety *(Singh et al. 2023)*, and of depression in particular *(Noetel et al. 2024 · Strong)*. On average, self-talk improves sports performance *(Hatzigeorgiadis et al. 2011 · Moderate)*. *(Corrected in Phase 2: Noetel et al. covers depression only, and the meta-analysis doesn't single out endurance.)* A hard workout is a safe place to practise staying steady when it's uncomfortable.
- **Act: train the last hard minute** (within your health limits).
  - Easy: A 10-minute brisk walk, using one self-talk phrase in the last minute.
  - Medium: 20 minutes of moderate exercise, pushing a little harder in the last 2 minutes with self-talk.
  - Hard: Intervals (for example, 6 × 1 minute hard), coaching yourself through the last one.

#### Day 36 · Urges and boredom: let them pass · Challenge
- **Learn:** Many people find doing nothing surprisingly hard. In one set of studies, many people gave themselves mild electric shocks rather than sit quietly with their thoughts for 15 minutes *(Wilson et al. 2014 · Moderate)*. Urges often rise, peak and fade if you don't act on them. In one small trial, smokers who were taught to "surf" their urges went on to smoke somewhat fewer cigarettes, even though their urges were no weaker *(Bowen & Marlatt 2009 · Emerging)*.
- **Act: surf the urge.**
  - Easy: When an urge hits, wait 10 minutes before acting on it.
  - Medium: Go phone-free for one hour.
  - Hard: Take a 30-minute walk with no phone, music or podcast.

#### Day 37 · Hard conversations, part 1: prepare and have one · Challenge
- **Learn:** Avoiding a conversation keeps the fear alive, and preparing for it lowers the fear. If-then plans for tough moments ("If they raise their voice, then I'll slow down") help you stay on course under pressure *(Gollwitzer & Sheeran 2006 · Strong)*. Rehearsal is a core part of stress inoculation *(Meichenbaum 1985 · Moderate)*.
- **Act: prepare the conversation you've been avoiding.** *Not with anyone who has been abusive or threatening; get support for that instead.*
  - Easy: Name the conversation and write your opening sentence.
  - Medium: Add your goal, their likely reaction and 2 if-then plans, then rehearse it out loud once.
  - Hard: Have the conversation this week.

#### Day 38 · Hard conversations, part 2: saying no · Confidence
- **Learn:** Assertiveness means saying what you need clearly and respectfully, without aggression or over-apologising. It is a learnable skill. A lack of assertiveness is linked with anxiety, depression and poorer relationships *(Speed, Goldstein & Goldfried 2018 · Moderate)*. Saying no to a request isn't rejecting the person.
- **Act: practise saying no.**
  - Easy: Decline one small request without over-explaining.
  - Medium: Decline something you'd normally accept out of guilt.
  - Hard: State a boundary in an important relationship, with someone you feel safe with.

#### Day 39 · Survive awkward · Challenge
- **Learn:** In therapy for social anxiety, people make small social mistakes on purpose. They learn that the social cost is far smaller than they predicted *(Hofmann 2007; Fang et al. 2013 · Moderate)*.
- **Act: have one harmless awkward moment** (never at anyone's expense).
  - Easy: Ask a stranger for the time, or for directions you don't really need.
  - Medium: Hum or sing quietly for a minute while walking in a public place.
  - Hard: Be first to speak up in a group: tell a short story, give a toast, or ask a question at a talk.

#### Day 40 · Review: climb higher · Challenge
- **Learn:** A key part of how exposure works is noticing the gap between what your fear predicted would happen and what actually happened *(inhibitory learning: Craske et al. 2014 · Strong)*. *(Corrected in Phase 2: the gap that matters is about the feared outcome, not how uncomfortable it felt.)*
- **Act: compare your predictions with reality.**
  - Easy: Review your ladder: for each rung you climbed, compare what you feared with what happened.
  - Medium: Climb the next rung.
  - Hard: Climb the highest rung you feel ready for.

---

### Phase 5: Resilience (Days 41–50)
*Goal: bounce back faster, and learn from setbacks without being defined by them.*

#### Day 41 · Resilience is ordinary · Challenge
- **Learn:** Resilience is built from ordinary resources such as relationships, skills and meaning, not from superhuman traits *(Masten 2001)*. After loss or other very hard events, many people stay fairly steady, with only brief upset *(Bonanno 2004)*. *(Corrected in Phase 2: Bonanno describes resilience as distinct from recovery.)* *Moderate:* researchers debate exactly how common resilience is *(Infurna & Luthar 2016)*.
- **Act: gather your comeback evidence.**
  - Easy: List 3 hard things you've already come through.
  - Medium: For each, add what helped: people, actions or beliefs.
  - Hard: Write one comeback story in full, as you'd tell it to someone who is struggling now.

#### Day 42 · How you explain setbacks · Challenge
- **Learn:** Some ways of explaining setbacks are linked with low mood and giving up: seeing them as permanent ("always"), pervasive ("ruins everything") or personal ("all my fault"). Specific, temporary explanations are linked with better mood *(explanatory style: Peterson & Seligman 1984 · Moderate)*. *(Corrected in Phase 2: the research is correlational.)*
- **Act: rewrite the three Ps.**
  - Easy: Rewrite one explanation of a setback so it's specific and temporary.
  - Medium: Catch 2 "always", "never" or "everything" thoughts today and rewrite them.
  - Hard: Do a Thought Record on your biggest current setback.

#### Day 43 · Failure as data · Challenge
- **Learn:** Structured debriefs improve future performance *(meta-analysis: Tannenbaum & Cerasoli 2013 · Moderate)*. A debrief asks four questions:
  - What was supposed to happen?
  - What happened?
  - Why?
  - What will I do next time?
- **Act: run a debrief.**
  - Easy: On a small recent mistake.
  - Medium: On a bigger failure that still bothers you.
  - Hard: Share the debrief with someone who was involved, and ask what they'd add.

#### Day 44 · Growth mindset, honestly · Challenge
- **Learn:** The idea that abilities grow with effort and good strategies is appealing *(Dweck 2006)*. However, large studies find that mindset interventions have small average effects: larger for some groups, and none for others *(Sisk et al. 2018; Yeager et al. 2019; Macnamara & Burgoyne 2023 · Emerging, mixed)*. The useful core is that skills improve with practice, feedback and better strategies. Slogans alone do little.
- **Act: practise, don't preach.**
  - Easy: Add "yet" to one "I can't", then name a strategy you haven't tried.
  - Medium: Plan 3 short practice sessions for one skill this week.
  - Hard: Ask someone more skilled for one specific tip, and use it today.

#### Day 45 · Kind after failure, and still ambitious · Confidence
- **Learn:** After failing a test, people who were prompted to be self-compassionate studied longer for a retest than people who were given a self-esteem boost *(Breines & Chen 2012 · Moderate)*. Being kind to yourself after failure doesn't lower the bar. It makes trying again feel safer.
- **Act: offer yourself compassion, then take a next step.**
  - Easy: Write 2 kind sentences about a recent failure, and one next step.
  - Medium: Take that step today.
  - Hard: Try again at the thing you failed at, or at a smaller version of it.

#### Day 46 · Stop the replay · Control
- **Learn:** Replaying "Why did this happen to me?" keeps distress going and is linked with depression *(Nolen-Hoeksema, Wisco & Lyubomirsky 2008)*. Switching to concrete "how" questions is more helpful *(Watkins 2008)*: what exactly happened, and what's my next step? *(Both Moderate.)*
- **Act: switch from "why" to "how".**
  - Easy: When you catch yourself replaying, ask, "What's one thing I can do?"
  - Medium: Give your worries a 15-minute slot today. Outside that slot, note them down for later.
  - Hard: For your biggest worry, ask "How will I see this years from now?" and write the answer *(Bruehlman-Senecal & Ayduk 2015)*.

#### Day 47 · Expect the storm · Challenge
- **Learn:** The Stoics rehearsed possible setbacks in advance so they'd be less shaken by them *(premeditatio malorum · Emerging)*. Research supports a related routine called WOOP, or mental contrasting with implementation intentions *(Oettingen 2014; Duckworth et al. 2011 · Moderate)*:
  - picture the goal
  - then picture the main obstacle
  - then plan "If [obstacle], then I'll [response]"
- **Act: WOOP a goal** (Wish, Outcome, Obstacle, Plan).
  - Easy: For one small goal tomorrow.
  - Medium: For a goal that matters this month.
  - Hard: For the top 3 risks in a challenge coming up.

#### Day 48 · Control what you can · Control
- **Learn:** "Some things are up to us and some are not" *(Epictetus, Enchiridion 1, paraphrased · Emerging)*. Sorting a setback into "mine", "not mine" and "partly mine" puts your energy where it can make a difference. A sense of control is central to both hardiness and mental toughness *(Kobasa 1979; Clough et al. 2002 · Moderate)*.
- **Act: draw your circle of control.**
  - Easy: Sort one current problem into "mine", "not mine" and "partly mine".
  - Medium: Take one action from "mine" today.
  - Hard: Each time a "not mine" worry comes back today, unhook from it (Day 16) and refocus.

#### Day 49 · Recovery is part of strength · Commitment
- **Learn:** Strong people rest and ask for help.
  - Social support softens the impact of stress *(Cohen & Wills 1985 · Moderate)*.
  - Strong social ties are linked with a longer life *(Holt-Lunstad, Smith & Layton 2010 · Strong)*.
  - Adults need 7 or more hours of sleep a night *(Watson et al. 2015)*.
- **Act: recharge and reach out.**
  - Easy: Protect a sleep window of 7 or more hours tonight.
  - Medium: Contact one person you trust, just to connect.
  - Hard: Ask for help with something you'd normally carry alone.

#### Day 50 · Review: your resilience plan · all pillars
- **Learn:** A plan made in a calm moment is easier to use in a hard one *(if-then planning · Strong)*.
- **Act: build your Resilience Plan card.** It covers early warning signs, what helps, who to contact, your if-then plans, and where to get professional help.
  - Easy: Your warning signs, and 2 things that help.
  - Medium: Add 2 people to contact and 2 if-then plans.
  - Hard: Share the plan with someone you trust.

---

### Phase 6: Unshakeable identity (Days 51–60)
*Goal: a sense of self that doesn't depend on approval. Know your values, trust yourself and act consistently.*

#### Day 51 · Values: your compass · Commitment
- **Learn:** In ACT, values are directions you choose, such as being honest or being a caring friend. They aren't goals you tick off. Acting on your values even when it's uncomfortable is at the heart of ACT, which is supported by many trials *(Hayes et al. 2012; A-Tjak et al. 2015 · Strong)*.
- **Act: find your top values** (using a values card sort in the app).
  - Easy: Pick your top 3 values.
  - Medium: Rate how fully you lived each one this week, from 1 to 10.
  - Hard: Do one small action today for your lowest-rated value.

#### Day 52 · Willing to feel it · Commitment
- **Learn:** You don't have to feel confident to act with courage. ACT's "committed action" means doing what matters and taking the discomfort along with you *(Hayes et al. 2012 · Strong)*.
- **Act: do one uncomfortable, valued action.**
  - Easy: A 5-minute valued action you've been putting off.
  - Medium: A valued action that involves another person.
  - Hard: The valued action you've avoided the longest.

#### Day 53 · Self-trust: keep promises to yourself · Commitment
- **Learn:** Self-belief grows most from mastery experiences, which means doing things and seeing that you can *(Bandura 1977 · Strong)*. Every small promise you keep is evidence that you can rely on yourself.
- **Act: make a promise and keep it.**
  - Easy: Make and keep one tiny promise today.
  - Medium: Make and keep three.
  - Hard: Make a 7-day promise with an if-then plan, and track it in the app.

#### Day 54 · Your courage log · Confidence
- **Learn:** Belief in yourself grows most from mastery experiences: doing hard things and seeing that you can *(Bandura 1977 · Strong)*. Rereading your own record is a simple way to bring that evidence to mind. *(Corrected in Phase 2: Bandura didn't test reviewing a record.)* The app gathers your completed challenges, rejection attempts and decoded criticism into one log.
- **Act: read your courage log.**
  - Easy: Read it and star the 3 entries that mean the most.
  - Medium: For each of those, write what it says about who you're becoming.
  - Hard: Choose the next-hardest challenge you now believe you can do.

#### Day 55 · Run your own race · Confidence
- **Learn:** We judge ourselves by comparing ourselves with others *(Festinger 1954)*. Frequent upward comparison on social media is linked with lower self-esteem *(Vogel et al. 2014 · Moderate)*. Comparing yourself with your past self is a fairer measure.
- **Act: change the comparison.**
  - Easy: Notice 3 comparisons today and label each one ("comparing again").
  - Medium: Compare yourself with you 50 days ago, using your own data.
  - Hard: Take a 3-day break from the app or feed that triggers the most comparison.

#### Day 56 · Whose opinion counts? · Confidence
- **Learn:** When your self-worth depends on approval, your self-esteem tends to rise and fall with what others say *(Crocker & Wolfe 2001 · Moderate)*. Decide in advance whose feedback you'll weigh, and on what. Then you can take in useful input without being ruled by everyone's views *(Stoic dichotomy of control · Emerging)*.
- **Act: write your "opinions that count" list.**
  - Easy: List whose opinion you'll weigh for work, for relationships and for your life choices.
  - Medium: Do one thing you've held back from because of "what will people think".
  - Hard: Share an honest opinion in a group where some people may disagree.

#### Day 57 · Consistency over intensity · Commitment
- **Learn:** Habits form through repetition in the same situation, and a missed day here and there doesn't undo them *(Lally et al. 2010 · Moderate)*. What you do on most days matters more than what you do once.
- **Act: design your routine for after Day 60.**
  - Easy: One daily practice, with an if-then plan.
  - Medium: Three practices: one each for body, mind and courage.
  - Hard: Add a weekly review in which you re-read your check-ins and plan one challenge.

#### Day 58 · Your personal code · Commitment
- **Learn:** Clear personal rules tied to your values mean your future self doesn't have to decide in the heat of the moment *(ACT values with if-then plans · Strong)*.
- **Act: write your code.** For example: "When I'm criticised, I listen first and decide later."
  - Easy: 3 lines.
  - Medium: 5 lines, covering criticism, rejection, setbacks, anger and fear.
  - Hard: Live by your code deliberately for a full day, and review it tonight.

#### Day 59 · Teach it to own it · Confidence
- **Learn:** Explaining something to others deepens your own understanding of it *(learning by teaching: Fiorella & Mayer 2013 · Moderate)*.
- **Act: share one tool.**
  - Easy: Explain one tool, such as the pause or the decoder, to a friend.
  - Medium: Help someone decode a criticism or prepare for a hard conversation.
  - Hard: Invite someone to do a rejection challenge with you.

#### Day 60 · Unshakeable, not unfeeling · all pillars
- **Learn:** This returns to Day 1: strength is feeling fully and acting on your values anyway. Looking back over the whole journey consolidates what you've learned *(retrieval practice · Strong)*.
- **Act: retest, open your Day-1 letter and plan your next 60 days.**
  - Easy: Retake the check and read your comparison.
  - Medium: Open your Day-1 letter and write a reply.
  - Hard: Choose your next challenge: repeat the journey at a harder level, or focus on your lowest C.

**After Day 60**, the tools, journal and Library stay available. You can take an optional monthly 4C check, or restart the journey at a harder level.

---

### 3.2 Sample day, written in full: Day 11 · Name it to tame it
This shows the depth and tone of every lesson.

**Learn (3 min)**
> When a feeling hits hard, most of us do one of two things: push it away, or act on it straight away. There's a third option that sounds too simple to work: name it.
>
> In brain-imaging studies, people looked at photos of faces showing strong emotions. When they picked a word for the emotion ("angry", "scared"), the amygdala reacted less than when they simply matched the face to another face with the same expression. The amygdala is part of the brain's alarm system (Lieberman et al., 2007).
>
> It helps outside the scanner too. People who were afraid of spiders described their feelings out loud while approaching one. A week later, their bodies reacted less to a spider than the bodies of people who had tried to talk themselves out of the fear or to distract themselves (Kircanski et al., 2012).
>
> Labelling doesn't delete the feeling. It can turn the volume down enough for you to choose what to do next.
>
> **How to do it:**
> 1. Pause.
> 2. Say or write "I'm feeling ___".
> 3. Be as specific as you can.
> 4. Notice the intensity, from 1 to 10.
>
> **Strength note:** Strength isn't not feeling anxious. It's knowing you're anxious and choosing your next step anyway.
>
> **Research card:** Affect labelling · **Moderate** · Lieberman et al. (2007); Kircanski, Lieberman & Craske (2012); Torre & Lieberman (2018). Most of the evidence comes from lab studies, so treat this as a useful habit to test, not a cure.

**Reflect**
1. When did you last say "I'm fine" when you weren't? What were you actually feeling?
2. Which feelings are hardest for you to name, even to yourself? Why do you think that is?

**Act: label your feelings**
- Easy: Once today, when something stirs you, say or write "I'm feeling ___".
- Medium: Three times today, rating each feeling's intensity from 1 to 10.
- Hard: Five times, including once out loud in a conversation ("I'm feeling a bit frustrated. Give me a second.").
- *If-then idea:* "If I notice my jaw or shoulders tighten, then I'll name what I'm feeling."

**Evening check-in**
- Did you do it? (Yes / Partly / Not today)
- What happened?
- Mood 1–10
- Confidence 1–10
- Today's question: Did naming a feeling change its intensity at all?

---

## 4. Screens

**Navigation**
- A bottom bar with five tabs: **Today · Journal · Tools · Progress · Library**.
- An **SOS** button in the top bar on every screen.
- **Settings** behind a gear icon.

Each screen has one main action (shown after the arrow).

**First run (onboarding, about 6 minutes)**
1. **Welcome:** what mental strength means here. → *Begin*
2. **Before you start:**
   - This is an educational tool, not therapy.
   - Where to get urgent help.
   - Choose your country, for helplines.

   → *I understand*
3. **How it works:** 60 days, 6 phases, about 10 minutes a day, streak freezes, and your data stays on your phone. → *Continue*
4. **Baseline check:** 20 statements, one per screen, each answered 1–5 (about 3 minutes). → *Next*
5. **Wellbeing check** (optional): 4 standard questions. → *Next* or *Skip*
6. **Your starting point:** your 4C scores, with a note that this is a mirror, not a diagnosis. → *Continue*
7. **Your daily rhythm:** morning and evening times, an if-then plan, and reminders added to your calendar. → *Start Day 1*

**Today**

8. **Today:** the Day N card (Learn → Reflect → Act → Check-in), your streak and freezes, and phase progress. → *Continue* (opens the next step)
9. **Learn:** the lesson, its key idea, the research card and the strength note. → *Done*
10. **Reflect:** 1–2 prompts; answers are saved to your journal. → *Save*
11. **Act:** the challenge, with Easy / Medium / Hard, why it works, an optional if-then plan, and safety notes where needed. → *I'll do it*
12. **Evening check-in:**
    - Did you do it? (Yes / Partly / Not today)
    - What happened?
    - Mood and confidence (1–10)
    - Feeling words
    - Today's question

    → *Save check-in*
13. **Day complete:** celebrates the attempt, updates your streak and shows tomorrow's title. → *Done*
14. **Phase start and phase complete:** what the phase is for; at the end, your phase summary. → *Continue*
15. **Retest (Days 30 and 60):** the baseline check again, then a before-and-after comparison. → *See my progress*
16. **Journey map:** all 60 days, grouped by phase, with their status. You can reopen any completed day.
17. **Welcome back** (after missed days): no guilt. It says whether a freeze was used or the streak restarted, and the journey continues. → *Continue Day N*

**Journal**

18. **Journal:** entries by date, a filter (reflections, free writing, letters) and search. → *New entry*
19. **Write:** pick a prompt or write freely; your text saves automatically. → *Save*
20. **Entry:** read, edit or delete it. → *Edit*

**Tools**

21. **Tools:** Criticism Decoder, Rejection Challenge, Thought Record, Discomfort Ladder, and My plans.
22. **Criticism Decoder**, in six steps:
    1. The feedback, and how much it stings (0–10)
    2. Is any of it true?
    3. What's useful?
    4. What's theirs and what's mine?
    5. What will I do?
    6. How much it stings now

    → *Save*
23. **Rejection Challenge:** your asks, the "no"s you've collected, your fear before compared with how it felt after, and an idea bank sorted by boldness. → *Log an ask*
24. **Log an ask:** what you asked, the area of life, how bold it was, fear before, the outcome, and how it felt. → *Save*
25. **Thought Record**, in seven steps:
    1. Situation
    2. Feelings (0–100)
    3. Automatic thought
    4. Thinking traps
    5. Evidence for and against
    6. Balanced thought
    7. Re-rate the feelings

    → *Save*
26. **Discomfort Ladder:** your rungs, each with expected discomfort. Climbing one asks what you fear will happen, then what actually happened and how uncomfortable it was. → *Climb next rung*
27. **My plans:** cards made during the journey, such as your SOS plan, pattern profile, resilience plan, values and personal code. → *Edit*

**SOS (one tap from anywhere)**

28. **SOS:** a calm, full-screen menu with four options: Breathe, Ground, Unhook, and Talk to someone.
29. **Breathe:** 60 seconds of guided cyclic sighing or box breathing, with an animation. It vibrates on Android, and offers a text-only option if you've turned on reduced motion. → *Start*
30. **Ground:** the 5-4-3-2-1 senses exercise, step by step. → *Next*
31. **Unhook**, in four steps:
    1. Notice the thought.
    2. Say "I'm having the thought that…"
    3. Say "I notice I'm having the thought that…"
    4. Choose your next action.

    → *Next*
32. **Get help now:** helplines for your country (tap to call), the emergency number, your trusted contact, and "I'm safe for now". → *Call*

*Built in Phase 3, with these changes:*
- *My plans* is called *Plan cards*. New cards can be made from the Tools tab as well as from the journey, and a day that asks for a card links straight to it.
- The SOS menu lists Breathe, Ground and Unhook, then a separate *Get help now* button. Before setup is finished, SOS goes straight to *Get help now*.
- Breathe runs for 1, 3 or 5 minutes (1 by default). Vibration can be turned off. With reduced motion the circle stays still, and the words and count guide you.
- The Decoder and Thought Record save a draft at every step, and the journal keeps unsaved writing if the page closes.
- Until Progress arrives in Phase 4, the tab bar has four tabs.

**Progress**

33. **Progress:**
    - 4C scores at baseline, Day 30 and Day 60
    - mood and confidence trends
    - challenges completed, by level
    - rejection asks
    - your streak and journey progress
34. **Courage log:** every challenge, ask and decoded criticism in one list.
35. **Professional support card** (shown only when patterns suggest it): a gentle message, and options for getting help. → *See options*

*Built in Phase 4, with these changes:*
- The tab bar now has all five tabs.
- Progress shows the journey (days done, current and longest run, freezes), the 4C scores (the first check alone until Day 30, then a before-and-after comparison, with a link when a check is due), mood and confidence, challenges by level, *practice by area* (for each 4C area, the days you did the challenge out of the journey's days that train it; review days count for all four), Rejection Challenge totals once there's an ask, the courage log, and *I've been struggling*.
- Mood and confidence are two small charts on one 1–10 scale: a dot for each day's check-in and a line for the 7-day average (the mean of the check-ins in the 7 days up to that day). The line breaks across gaps of more than 7 days. Pointer, touch and arrow keys read any day, both charts follow the same day, and there's a table view. A *Last 4 weeks / Everything* switch appears once check-ins span more than 4 weeks.
- The courage log also includes ladder climbs, and only challenges done fully or partly. Entries are grouped by month and can be filtered. Any entry can be starred, and starred entries can carry a note on what they say about who you're becoming (Day 54 opens the log).
- *See options* opens a new screen, *Finding support*: a doctor, a counsellor or psychologist, or support through work or study, then the helplines, the trusted contact and *Get help now*. It works before setup is finished. *I've been struggling* opens it and keeps the support card on Today for 2 weeks (`strugglingDays` in `safety.json`), and the person can remove the card sooner.

**Library**

36. **Library:** all 60 lessons plus the research, searchable by topic, with filters for phase, pillar and evidence.
37. **Lesson:** read any lesson; future ones are marked "coming up".
38. **Research:** for each framework, a plain summary, the key researchers, its evidence tag and caveats, and its references.

**Settings**

39. **Settings:** reminders, default challenge level, country and helplines, trusted contact, theme and text size.
40. **Privacy & data:** what is stored and where, the app lock, export (full backup or readable text), import, and *delete everything*. → *Export*
41. **About:** this is not therapy, how the content is sourced, and what the evidence tags mean.
42. **Lock screen** (only if the app lock is on). → *Unlock*

*Built in Phase 5, with these changes:*
- **Settings** is a list of parts, each showing its current setting: *Reminders*, *Your journey* (default challenge level, and going again after Day 60), *Country and trusted contact*, *Display*, *App lock*, *Your data* and *About*. *Testing tools* appear only when the page asks for them (the standalone page does until release; embedded copies don't).
- **Reminders:** a web app can't send a notification at a set time without a server, so the phone's calendar does the reminding. *Add to my calendar* saves a calendar file with the morning and evening reminders, each repeating daily with an alert, for the days left in the journey plus a week (at least 2 weeks). Each reminder keeps the same id, which some calendar apps use to update it rather than add a copy; after changing the times, the app still suggests deleting the old reminders first. Google Calendar on Android often can't open calendar files, so there's a link to add each reminder on Google Calendar's website; the links carry the reminder's name, times and the app's address, never anything the person wrote. In the app, Today shows a gentle line after the evening time if the day isn't finished. The daily rhythm step in setup points to *Settings → Reminders*. An evening time after midnight gets no in-app line.
- **Privacy & data** is called *Your data*. Export is *Save a backup* (one JSON file with everything) and *Save a readable copy* (the journal, check-ins and tool entries as a Markdown text file). Import is *Restore from a backup*: it shows when the file was saved and what it holds, then replaces everything after a confirmation. It's also on the welcome screen, for a new phone. Settings shows when the last backup was saved.
- **App lock:** everything the app stores is sealed, not only free text. Each record is encrypted whole with AES-GCM; only its key (an id, day id or date) stays readable. The data key is sealed with the passphrase (PBKDF2, SHA-256, 600,000 iterations), so changing the passphrase rewrites one record. Readable while locked: the lock record (with the auto-lock time and the country, so the lock screen's helplines are right) and the display settings. The passphrase must be 8 characters or more. The app locks as soon as you leave it, or after 1, 5 or 15 minutes away (5 by default). While locked, SOS opens *Get help now*, without the trusted contact, which is sealed. *Forgot your passphrase?* explains that it can't be recovered, and offers *Delete everything and start again*.
- **Display** has colours (match the device, light or dark), text size (standard, large or larger) and reduced motion. The person's choice wins over the device and the host's `theme`.
- **After Day 60** (new): the tools, journal and Library stay. Today offers a monthly check once a month has passed since the last check, compared with where you started, and *Go again, one level harder*. Going again starts round 2 at Day 1 with the default level one step harder (Easy to Medium, Medium to Hard; Hard stays Hard), a fresh streak, and the Day 30 and Day 60 checks compared with the start of the round. The first time through stays in the journal, the courage log and Progress.

---

## 5. Data model

There are two kinds of data:
- **Content:** lessons, research and lists. These are JSON files you can edit without touching code, and the app only reads them.
- **Your data:** everything you write or log. It is stored only on your device, in IndexedDB (the browser's built-in database). You can export or delete it.

### 5.1 Content files

```
content/en/
  phases/phase-1.json … phase-6.json   10 days each
  frameworks.json    Research library entries
  sources.json       every reference, cited by id
  assessment.json    baseline/retest items + optional wellbeing questions
  distortions.json   thinking traps (Thought Record)
  emotions.json      feeling words by family and intensity
  values.json        values for the card sort
  asks.json          Rejection Challenge idea bank, by boldness
  sos.json           breathing patterns, grounding and unhooking scripts
  plans.json         every kind of plan card and its questions (added in Phase 3)
  prompts.json       journal prompts (added in Phase 3)
  helplines.json     helplines by country, with a "last verified" date
  safety.json        crisis phrases, messages, professional-support rules
  ui.json            interface text (so Hindi can be added later)
```

```ts
type Evidence = "strong" | "moderate" | "emerging";
type Pillar   = "control" | "commitment" | "challenge" | "confidence";
type Level    = "easy" | "medium" | "hard";

interface Source {                  // sources.json
  id: string;                       // "lieberman-2007"
  authors: string; year: number; title: string; outlet: string;
  doi?: string; url?: string;
}

interface Framework {               // frameworks.json
  id: string;                       // "affect-labelling"
  name: string;
  summary: string;                  // 2–4 plain-language sentences
  people: string[];                 // key researchers
  evidence: Evidence;
  evidenceNote: string;             // honest caveats
  sourceIds: string[];
  topics: string[];
}

interface Phase {                   // phases/phase-N.json
  phase: number;                    // 1–6
  title: string; goal: string;
  intro: string; outro: string;     // shown at the start and end of the phase
  days: Day[];                      // 10 per phase
}

interface Day {
  day: number;                      // 1–60, order in the journey
  id: string;                       // stable slug; your progress is keyed to it
  title: string;
  pillars: Pillar[];                // credited on the dashboard
  topics: string[];                 // Library search and filters
  kind?: "review" | "retest";
  learn: {
    minutes: number;                // 2–4
    keyIdea: string;                // one line
    body: string;                   // Markdown, ~250–450 words
    strengthNote: string;           // links back to the definition
    researchNote?: string;          // the day's caveat, shown on the research card (added in Phase 2)
    frameworkIds: string[];
    sourceIds: string[];
  };
  reflect: string[];                // 1–2 prompts
  act: {
    title: string;
    why: string;
    levels: Record<Level, string>;
    ifThenIdea?: string;
    tool?: "decoder" | "rejections" | "thought-record" | "ladder" | "sos"
         | "emotions" | "values" | "plan" | "letter"
         | "journal" | "courage" | "retest" | "review" | "results";   // the last five added in Phase 2
    planKind?: string;              // with tool "plan" (or "review" on Day 10): a kind from plans.json
    exercise?: "breathe" | "ground" | "unhook";   // with tool "sos": opens that exercise (added in Phase 3)
    safety?: string;                // shown before starting (e.g. cold water)
  };
  checkinQuestion?: string;         // the day's extra evening question
}

interface Assessment {              // assessment.json
  version: number;
  prompt: string;                   // "How much is this like you?"
  scale: { value: number; label: string }[];      // 1 "Not like me" … 5 "Very like me"
  pillars: Record<Pillar, { name: string; summary: string }>;
  pillarOrder: Pillar[];
  bands: { id: string; min: number; label: string }[];   // "Room to grow" from 0, …
  items: { id: string; pillar: Pillar; text: string; reverse: boolean }[];
  wellbeing: {
    stem: string;                   // "Over the last 2 weeks, how often …"
    scale: { value: number; label: string }[];    // 0–3
    screens: { id: "phq2" | "gad2"; flagAt: number; items: { id: string; text: string }[] }[];
  };
}

interface Helplines {               // helplines.json
  verifiedOn: string;               // "2026-12-10"
  defaultRegion: string;            // "IN"
  regions: {
    region: string;                 // "IN", "US", …, "OTHER"
    name: string;
    emergency: Dial | null;         // { dial: "112", label: "112" }
    lines: { name: string; about?: string; hours?: string;
             phone?: Dial; altPhone?: Dial; sms?: Dial; url?: string }[];
  }[];
}
type Dial = { dial: string; label: string };   // dial goes in tel:/sms: links

interface SafetyConfig {            // safety.json
  patterns: { id: string; level: "crisis" | "distress"; lang: string; regex: string }[];  // added in Phase 2
  messages: Record<string, string>;
  supportRules: { lowMood: number; lowMoodDays: number; windowDays: number;
                  crisisRepeats: number; crisisWindowDays: number;
                  strugglingDays: number };   // strugglingDays added in Phase 4
  // The PHQ-2/GAD-2 cut-off (flagAt) lives with the questions in assessment.json.
}
```

A day in the content files (shortened):

```json
{
  "day": 11,
  "id": "name-it-to-tame-it",
  "title": "Name it to tame it",
  "pillars": ["control"],
  "topics": ["emotions", "affect labelling", "anxiety"],
  "learn": {
    "minutes": 3,
    "keyIdea": "Putting a feeling into words can turn its volume down.",
    "body": "When a feeling hits hard, most of us …",
    "strengthNote": "Strength isn't not feeling anxious. It's knowing you're anxious and choosing your next step anyway.",
    "frameworkIds": ["affect-labelling"],
    "sourceIds": ["lieberman-2007", "kircanski-2012", "torre-2018"]
  },
  "reflect": [
    "When did you last say \"I'm fine\" when you weren't? What were you actually feeling?",
    "Which feelings are hardest for you to name, even to yourself?"
  ],
  "act": {
    "title": "Label your feelings",
    "why": "Naming a feeling gives you a moment to choose.",
    "levels": {
      "easy": "Once today, say or write \"I'm feeling ___\" when something stirs you.",
      "medium": "Three times today, rating each feeling 1–10.",
      "hard": "Five times, including once out loud in a conversation."
    },
    "ifThenIdea": "If my jaw or shoulders tighten, then I'll name what I'm feeling.",
    "tool": "emotions"
  },
  "checkinQuestion": "Did naming a feeling change its intensity at all?"
}
```

A small checker script validates every content file before it goes live. It confirms that each day has 3 levels and 1–2 prompts, and that every framework and source id it uses exists.

### 5.2 Your data (on your device)

```ts
type Text = string | Sealed;        // Sealed = { iv, data }: encrypted when the app lock is on

interface Profile {                 // one record
  startedOn: string; region: string; timeZone: string;
  defaultLevel: Level;
  reminders: { morning?: string; evening?: string; via: "calendar" | "in-app" };
  ifThen?: Text;                    // the daily-rhythm plan: "After I make my tea, I'll open the app"
  disclaimerAcceptedAt: string;
  contentVersion: string;
  trustedContact?: { name: string; phone: string };
  strugglingOn?: string;            // the day "I've been struggling" was tapped (added in Phase 4)
  lock?: { salt: string; check: Sealed; autoLockMinutes: number };
}

interface AssessmentResult {
  id: string; takenAt: string; date: string;   // date: the local calendar day
  kind: "baseline" | "day30" | "day60" | "extra";
  version: number;
  answers: Record<string, number>;          // item id → 1–5
  scores: Record<Pillar, number>;           // 0–100
  overall: number;                          // 0–100
  wellbeing?: { phq2: number; gad2: number };   // 0–6 each, only if answered
}

interface DayProgress {                     // one per journey day
  dayId: string; day: number; unlockedOn: string;
  learnedAt?: string; reflectedAt?: string;
  level?: Level; ifThen?: Text; committedAt?: string;
  checkInId?: string; completedAt?: string;
}

interface CheckIn {
  id: string; date: string; day?: number;
  didIt: "yes" | "partly" | "no";
  whatHappened?: Text; answer?: Text;       // answer = the day's extra question
  mood: number; confidence: number;         // 1–10
  feelings?: string[];
  sleepHours?: number; moved?: boolean;     // optional body check, from Day 8
}

interface JournalEntry {
  id: string; createdAt: string; updatedAt: string;
  kind: "reflection" | "free" | "expressive" | "letter";
  day?: number; prompt?: string;
  body: Text; tags?: string[];
  opensOnDay?: number;                      // the Day-1 letter opens on Day 60
}

interface ThoughtRecord {
  id: string; createdAt: string;
  situation: Text;
  feelings: { word: string; before: number; after?: number }[];   // 0–100
  thought: Text; beliefBefore: number; beliefAfter?: number;      // 0–100
  trapIds: string[];
  evidenceFor?: Text; evidenceAgainst?: Text;
  balancedThought: Text; nextStep?: Text;
}

interface CriticismDecode {
  id: string; createdAt: string;
  feedback: Text; from?: string;            // a role ("manager"), optional
  stingBefore: number; stingAfter?: number; // 0–10
  feelings?: string[];
  truePart?: Text; useful?: Text; theirs?: Text; mine?: Text;
  action?: Text; ifThen?: Text;
}

interface RejectionAsk {
  id: string; createdAt: string; day?: number;
  ask: Text;
  area: "social" | "work" | "shopping" | "creative" | "other";
  boldness: number;                         // 1–5
  fearBefore: number; feltAfter?: number;   // 0–10
  outcome: "yes" | "no" | "partly" | "no-reply" | "pending";
  learned?: Text;
}

interface Plan {                            // cards made during the journey
  id: string; day?: number; createdAt: string; updatedAt: string;
  kind: "if-then" | "sos" | "pattern-profile" | "ladder" | "coping" | "woop"
      | "resilience" | "values" | "opinions" | "code" | "routine"
      | "conversation" | "promise"           // added in Phase 3 (Days 37 and 53)
      | "courage";                           // added in Phase 4; one record, not listed with the plan cards
  data: object;   // e.g. ladder: { rungs: { text, expected, pending?, climbs: { fear, outcome, actual, doneOn }[] }[] }
                  // promise: { promise, when, plans, days: string[] }   (the dates kept, for the 7-day tracker)
                  // courage: { stars: { [entryKey]: { at } }, notes: { [entryKey]: { text: Text, at } } }
                  //   entryKey: "day.<dayId>" | "ask.<id>" | "decode.<id>" | "climb.<climbId>"
}

interface StreakDay { date: string; status: "done" | "frozen" | "missed" }
interface FreezeBank { available: number; earnedTotal: number; usedTotal: number }

interface SosSession {                      // never stores what you typed in Unhook
  id: string; at: string; date: string; tool: "breathe" | "ground" | "unhook";
  seconds: number; before?: number; after?: number;   // distress 0–10, optional
}

interface SafetyEvent {                     // never stores what you wrote
  id: string; at: string;
  source: "journal" | "check-in" | "decoder" | "thought-record" | "ask" | "mood"
        | "plan" | "ladder" | "sos"       // added in Phase 3
        | "courage";                      // added in Phase 4
  level: "crisis" | "distress";
  response?: "called" | "viewed-help" | "opened-sos" | "continued";
}
```

The IndexedDB database `mental-strength` has these stores:
- `profile`, `assessments`, `dayProgress`, `checkIns`, `journal`
- `thoughtRecords`, `decodes`, `asks`, `plans`
- `streak`, `sos`, `safety`
- `meta`, which holds the schema version and the date of the last export, plus (from Phase 3) unfinished Decoder and Thought Record drafts, unsaved journal writing and SOS preferences, and (from Phase 5) the app lock, display settings and the date of the last backup

*Added in Phase 5:*
- **Rounds.** `profile` gains `round` (1 until the person goes again), `roundStartedOn`, `roundStartId` (the check the round is compared with) and `calendarId` (so calendar reminders keep the same id). Progress records from round 2 on are keyed `<dayId>@<round>` and carry `round`; the first round's keep their plain day id, so nothing written before Phase 5 changes. Check-ins, reflections, the letter, plan cards and checks made in round 2 or later carry `round` too.
- **Monthly checks** are assessments with `kind: "extra"`.
- **Backups** are one JSON file: `{ format: "mental-strength-backup", version: 1, appVersion, exportedAt, data }`, where `data` holds every store. The app lock and the testing clock belong to the device, so they're left out, and a restore keeps the device's own.
- **App lock.** With the lock on, each record is stored as `{ <key>: …, sealed: { v, iv, data } }`.

### 5.3 Rules and calculations
- **Day complete:** the evening check-in is saved, even if the answer is "Not today".
- **Unlocking:** the next lesson unlocks on the calendar day after a completed day, so at most one new lesson a day.
- **Streak:**
  - The streak counts consecutive calendar days with a completed day.
  - You start with **2 freezes** and earn 1 more for every 7 completed days, up to 3 banked.
  - A missed day uses a freeze automatically.
  - With no freezes left the streak restarts at zero, but your place in the journey never resets.
- **4C scores:**
  - Each pillar's score is the average of its 5 items (reverse-worded items flipped first), scaled to 0–100.
  - The overall score is the average of the four pillars.
  - The check is taken at baseline, on Day 30 and on Day 60.
  - Changes come with a reminder that small shifts can be noise.
- **Practice per pillar:** completed challenges credited to each pillar. This is shown as "practice", separate from the scores.
- **Trends:** daily mood and confidence, each with a 7-day average line.
- **Courage log:** completed challenges (with their level), rejection asks, decoded criticisms and ladder rungs.
- **Search:** runs on the device, across lesson titles, key ideas, text and topics.

### 5.4 Privacy and security
- **Data stays on this device.** There is no account, server, analytics, advertising or third-party request. Fonts and libraries are bundled with the app.
- **App lock (optional):**
  - A passphrase unlocks a key that encrypts all free text, using the browser's built-in Web Crypto (PBKDF2 and AES-GCM).
  - The app locks itself after a few minutes in the background.
  - A forgotten passphrase can't be recovered. The app says so clearly and suggests you export first.
- **Export:** a full JSON backup that you can import on a new phone, plus a readable Markdown copy of your journal and tool entries.
- **Delete:** delete any single entry, or *Delete everything* (the database, settings and cached copies) after a confirmation step.
- **Inside a bigger app:** the host app can provide its own storage, for example to sync. Encryption still happens on the device.
- *Built in Phase 5:* the lock seals every record, not only free text, and the backup and lock work as described in sections 4 and 5.2. [EMBEDDING.md](EMBEDDING.md) explains what a host sees.

---

## 6. Safety
- **Disclaimer:**
  - shown during onboarding, where you must acknowledge it
  - repeated in About
  - shown as a one-line footer on SOS and the tools: *"An educational tool, not therapy or medical advice. If you're in danger, call 112 (India) or your local emergency number."*
- **Crisis check (on your device only).** The app checks for signs of crisis, self-harm or severe distress:
  - **When:** when you save any free text (journal, reflections, check-ins, decoder, thought records, ask notes), or rate your mood 1–2.
  - **How:** against an editable list of phrases in English, plus a starter list in Hindi and Hinglish that a native speaker should review.
  - **What you see** if it finds something: a calm, full-screen message with
    - your country's helplines (tap to call)
    - the emergency number
    - your trusted contact, if you've set one
    - the SOS tools
    - an *"I'm safe for now, continue"* button
  - **Limits:** it never blocks saving or shames you, and nothing leaves your device. The app records only that the message was shown, never what you wrote, so it can notice patterns.
- **Helplines** (stored as data, and verified again before release):
  - *India:* **Tele-MANAS 14416** or 1-800-891-4416 (free, 24×7, in 20 languages); emergency number **112**.
  - *Also at launch:* US and Canada 988; UK and Ireland Samaritans 116 123; Australia Lifeline 13 11 14; New Zealand 1737.
  - *Other countries:* findahelpline.com.
  - You can change your country at any time.
- **Professional support suggestions (non-urgent).** A gentle card appears when patterns suggest more than self-help can cover:
  - a PHQ-2 or GAD-2 score of 3 or more (the standard screening cut-off)
  - mood of 3 or lower on 5 of the last 7 check-ins
  - the crisis message shown twice within 14 days
  - you tapping *"I've been struggling"* (the card then stays for 2 weeks, or until you remove it)

  The card says: *"Talking to a professional isn't a failure of strength. It's using a stronger tool."* The thresholds live in `safety.json`.
- **Safe challenges:**
  - No challenge risks your health, involves deceiving or pressuring others, or asks you to confront someone abusive.
  - The cold-water and exercise days carry health notes.
  - Expressive writing says to stop if it feels overwhelming.
- **Honest limits:** checking for phrases misses some things and sometimes flags the wrong ones. The app never presents itself as monitoring you, or as a crisis service.

---

## 7. Tech stack and module design

### Recommended: an installable web app (PWA), built as a drop-in Web Component
This is the same approach as the Meal Planner.

- **UI:** Standard Web Components plus one small, well-known library (Lit), kept in the repo. There is no build step, and npm isn't needed to run it.
- **Data:** IndexedDB on the device, with the optional app lock (Web Crypto).
- **Content:** JSON files loaded when the app runs and cached for offline use.
- **Offline and install:** a service worker and manifest, so it works offline and installs from the browser.
- **Hosting:** GitHub Pages at `…/Firstofmany/mental-strength/`, next to the Meal Planner.
- **Tests:**
  - Node's built-in test runner for the logic: scores, streaks, crisis detection and export.
  - Playwright on phone-sized screens.
  - A content checker for the JSON files.

**Why this stack:**
- It costs nothing to run, and it's private by default.
- You can edit lessons in GitHub's web editor.
- The module drops into any web app, whether plain HTML, React or Vue.

**Module contract (how it plugs into a bigger app)**
- **Drop-in:** add `<script type="module" src="mental-strength/ms.js"></script>` and `<mental-strength-app base-path="#/mind" region="IN"></mental-strength-app>`. From code, use `mount(element, { basePath, region, storage })`, and `unmount()` to remove it.
- **Its own routes:** `#/ms/today`, `#/ms/tools/decoder` and so on, under a prefix you choose. It can also route in memory if the host controls the URL.
- **Its own state and storage:** its own IndexedDB database. A host can pass in a storage adapter.
- **Its own styles:** Shadow DOM, so styles don't leak in or out. The host can theme it through `--ms-*` CSS variables.
- **Events for the host:** `ms:ready`, `ms:navigate` and `ms:day-complete`. These events never include your text.

**Folder layout**
```
mental-strength/
  index.html            standalone app page (installable)
  ms.js                 the module: <mental-strength-app> + mount()
  manifest.webmanifest  sw.js  icons/
  src/core/             router, store, db, crypto, dates, scoring, streaks,
                        safety, export, reminders
  src/screens/          onboarding, today, journal, tools, sos, progress,
                        library, settings
  src/ui/               shared components, styles, SVG charts
  vendor/lit.js         the one small library, kept in the repo
  content/en/           lessons, research and lists (JSON)
  tests/                logic tests, phone-size end-to-end tests, content checker
  docs/                 this plan, how to edit lessons, how to embed
```

**Reminders in v1**
- *Calendar reminders:* one tap adds a daily morning "Learn" and evening "Check-in" to iPhone Calendar or Google Calendar.
- *In-app prompts:* shown when you open the app.

**Alternatives**
- **React + Vite + Supabase:** for sign-in and sync across devices. This adds a build pipeline and a hosted database, and journal text would need encrypting on the device to stay private.
- **Expo (React Native) or Flutter:** for store apps with native reminders from day one. These are slower to iterate on, and publishing needs developer accounts: Google Play charges a one-time $25, and Apple charges $99 a year.
- **Suggested upgrade later:** wrap this web app with Capacitor to ship Android and iOS apps with native notifications, using the same code.

---

## 8. Build plan (after approval)
After each phase I'll summarise what's done and give you a checklist of what to test on your phone.

*All five phases are built. The embedding guide is [EMBEDDING.md](EMBEDDING.md) and the guide to editing lessons is [CONTENT-GUIDE.md](CONTENT-GUIDE.md).*

1. **Onboarding and assessment**
   - Build: the module skeleton (component, routes, storage, PWA, offline); welcome screen; disclaimer; country and helplines; baseline check and optional wellbeing questions; results; daily rhythm; the SOS button and the *Get help now* screen. Safety is in place from the first build.
   - You test: the first-run flow on your phone, the baseline scores, tap-to-call on helplines, and installing to the home screen.
2. **Daily journey**
   - Build: the content engine; all 60 days written in JSON with references; the Today, Learn, Reflect, Act and Check-in screens; streaks and freezes; the journey map; phase screens; the Day 30 and Day 60 retests; the Day-1 letter; and the crisis check on all text.
   - You test: a few days of the real flow, using a test switch that simulates the next day; what happens after missed days; and the crisis message.
3. **Journal and tools**
   - Build: the journal, Criticism Decoder, Rejection Challenge, Thought Record, Discomfort Ladder, SOS (breathe, ground, unhook) and plan cards.
4. **Dashboard**
   - Build: 4C scores over time, mood and confidence trends, challenges by level, rejection stats, the courage log and the professional support card.
5. **Reminders and polish**
   - Build:
     - calendar reminders and in-app prompts
     - export, import and delete
     - the app lock
     - accessibility (screen readers, contrast, text size, reduced motion)
     - dark mode
     - an embedding demo and guide
     - a guide to editing lessons

---

## Appendix A: Baseline check (draft items)
These items were written for this app, inspired by the 4C model. They are not taken or adapted from the MTQ48 or any other questionnaire, and they are not a validated psychological test. The app presents results as a mirror for reflection.

**Scale:** 1 Not like me · 2 A little like me · 3 Somewhat like me · 4 Mostly like me · 5 Very like me. Items marked (R) are reverse-scored.

**Control**
1. When something upsets me, I can still choose how I respond.
2. One harsh comment can ruin my whole day. (R)
3. Under pressure, I can slow down enough to think clearly.
4. I can feel angry or hurt without acting on it straight away.
5. I often feel my life is steered by things outside my control. (R)

**Commitment**

6. When something matters to me, I follow through even when it gets boring or hard.
7. I tend to drop goals after the first real setback. (R)
8. I keep the promises I make to myself.
9. I know what I stand for, and it guides my choices.
10. I put things off when they make me uncomfortable. (R)

**Challenge**

11. I see difficult situations as a chance to grow.
12. I avoid situations where I might be turned down or rejected. (R)
13. After a failure, I can look at what went wrong without tearing myself apart.
14. Setbacks knock me off course for a long time. (R)
15. I'm willing to feel uncomfortable to do something worthwhile.

**Confidence**

16. I trust myself to handle whatever the day brings.
17. I can say what I think in a group, even if others might disagree.
18. Other people's opinions of me decide how I feel about myself. (R)
19. I find it hard to ask for what I want. (R)
20. When someone criticises my work, I can keep it separate from my worth as a person.

**Optional wellbeing check:**
- The questions are PHQ-2 and GAD-2, with two items each, asking: "Over the last 2 weeks, how often have you been bothered by…?" Each item is answered 0–3.
- Both are free to use without permission.
- A score of 3 or more on either one shows the professional support card. It is never shown as a diagnosis.

---

## Appendix B: References
These are the sources cited above. DOIs will be added, and each source will be checked against the claim it supports, while the full lessons are written.

- A-Tjak, J. G. L., et al. (2015). A meta-analysis of the efficacy of acceptance and commitment therapy for clinically relevant mental and physical health problems. *Psychotherapy and Psychosomatics.*
- Abramowitz, J. S., Tolin, D. F., & Street, G. P. (2001). Paradoxical effects of thought suppression: A meta-analysis of controlled studies. *Clinical Psychology Review.*
- Balban, M. Y., et al. (2023). Brief structured respiration practices enhance mood and reduce physiological arousal. *Cell Reports Medicine.*
- Bandura, A. (1977). Self-efficacy: Toward a unifying theory of behavioral change. *Psychological Review.*
- Barrett, L. F., Gross, J., Christensen, T. C., & Benvenuto, M. (2001). Knowing what you're feeling and knowing what to do about it: Mapping the relation between emotion differentiation and emotion regulation. *Cognition and Emotion.*
- Beck, A. T. (1976). *Cognitive Therapy and the Emotional Disorders.* International Universities Press.
- Beck, J. S. (2020). *Cognitive Behavior Therapy: Basics and Beyond* (3rd ed.). Guilford Press.
- Bonanno, G. A. (2004). Loss, trauma, and human resilience: Have we underestimated the human capacity to thrive after extremely aversive events? *American Psychologist.*
- Boothby, E. J., Cooney, G., Sandstrom, G. M., & Clark, M. S. (2018). The liking gap in conversations: Do people like us more than we know? *Psychological Science.*
- Bowen, S., & Marlatt, A. (2009). Surfing the urge: Brief mindfulness-based intervention for college student smokers. *Psychology of Addictive Behaviors.*
- Breines, J. G., & Chen, S. (2012). Self-compassion increases self-improvement motivation. *Personality and Social Psychology Bulletin.*
- Bruehlman-Senecal, E., & Ayduk, Ö. (2015). This too shall pass: Temporal distance and the regulation of emotional distress. *Journal of Personality and Social Psychology.*
- Buijze, G. A., et al. (2016). The effect of cold showering on health and work: A randomized controlled trial. *PLOS ONE.*
- Burnette, J. L., et al. (2023). A systematic review and meta-analysis of growth mindset interventions: For whom, how, and why might such interventions work? *Psychological Bulletin.*
- Burns, D. D. (1980). *Feeling Good: The New Mood Therapy.* William Morrow.
- Bushman, B. J. (2002). Does venting anger feed or extinguish the flame? Catharsis, rumination, distraction, anger, and aggressive responding. *Personality and Social Psychology Bulletin.*
- Clough, P., Earle, K., & Sewell, D. (2002). Mental toughness: The concept and its measurement. In I. Cockerill (Ed.), *Solutions in Sport Psychology.* Thomson.
- Cohen, G. L., & Sherman, D. K. (2014). The psychology of change: Self-affirmation and social psychological intervention. *Annual Review of Psychology.*
- Cohen, S., & Wills, T. A. (1985). Stress, social support, and the buffering hypothesis. *Psychological Bulletin.*
- Craske, M. G., Treanor, M., Conway, C. C., Zbozinek, T., & Vervliet, B. (2014). Maximizing exposure therapy: An inhibitory learning approach. *Behaviour Research and Therapy.*
- Crocker, J., & Wolfe, C. T. (2001). Contingencies of self-worth. *Psychological Review.*
- Crum, A. J., Salovey, P., & Achor, S. (2013). Rethinking stress: The role of mindsets in determining the stress response. *Journal of Personality and Social Psychology.*
- Downey, G., & Feldman, S. I. (1996). Implications of rejection sensitivity for intimate relationships. *Journal of Personality and Social Psychology.*
- Duckworth, A. L., Grant, H., Loew, B., Oettingen, G., & Gollwitzer, P. M. (2011). Self-regulation strategies improve self-discipline in adolescents: Benefits of mental contrasting and implementation intentions. *Educational Psychology.*
- Dweck, C. S. (2006). *Mindset: The New Psychology of Success.* Random House.
- Eisenberger, N. I., Lieberman, M. D., & Williams, K. D. (2003). Does rejection hurt? An fMRI study of social exclusion. *Science.*
- Epictetus. *Enchiridion* (Handbook), chapter 1.
- Fang, A., Sawyer, A. T., Asnaani, A., & Hofmann, S. G. (2013). Social mishap exposures for social anxiety disorder: An important treatment ingredient. *Cognitive and Behavioral Practice.*
- Ferrari, M., et al. (2019). Self-compassion interventions and psychosocial outcomes: A meta-analysis of RCTs. *Mindfulness.*
- Festinger, L. (1954). A theory of social comparison processes. *Human Relations.*
- Fiorella, L., & Mayer, R. E. (2013). The relative benefits of learning by teaching and teaching expectancy. *Contemporary Educational Psychology.*
- Frattaroli, J. (2006). Experimental disclosure and its moderators: A meta-analysis. *Psychological Bulletin.*
- Gilovich, T., Medvec, V. H., & Savitsky, K. (2000). The spotlight effect in social judgment: An egocentric bias in estimates of the salience of one's own actions and appearance. *Journal of Personality and Social Psychology.*
- Gilovich, T., Savitsky, K., & Medvec, V. H. (1998). The illusion of transparency: Biased assessments of others' ability to read one's emotional states. *Journal of Personality and Social Psychology.*
- Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. *American Psychologist.*
- Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis of effects and processes. *Advances in Experimental Social Psychology.*
- Greenberger, D., & Padesky, C. A. (2015). *Mind Over Mood* (2nd ed.). Guilford Press.
- Gross, J. J. (1998). The emerging field of emotion regulation: An integrative review. *Review of General Psychology.*
- Gross, J. J., & John, O. P. (2003). Individual differences in two emotion regulation processes: Implications for affect, relationships, and well-being. *Journal of Personality and Social Psychology.*
- Hatzigeorgiadis, A., Zourbanos, N., Galanis, E., & Theodorakis, Y. (2011). Self-talk and sports performance: A meta-analysis. *Perspectives on Psychological Science.*
- Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). *Acceptance and Commitment Therapy: The Process and Practice of Mindful Change* (2nd ed.). Guilford Press.
- Hofmann, S. G. (2007). Cognitive factors that maintain social anxiety disorder: A comprehensive model and its treatment implications. *Cognitive Behaviour Therapy.*
- Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T., & Fang, A. (2012). The efficacy of cognitive behavioral therapy: A review of meta-analyses. *Cognitive Therapy and Research.*
- Holt-Lunstad, J., Smith, T. B., & Layton, J. B. (2010). Social relationships and mortality risk: A meta-analytic review. *PLOS Medicine.*
- Infurna, F. J., & Luthar, S. S. (2016). Resilience to major life stressors is not as common as thought. *Perspectives on Psychological Science.*
- Jamieson, J. P., Mendes, W. B., Blackstock, E., & Schmader, T. (2010). Turning the knots in your stomach into bows: Reappraising arousal improves performance on the GRE. *Journal of Experimental Social Psychology.*
- Kashdan, T. B., Barrett, L. F., & McKnight, P. E. (2015). Unpacking emotion differentiation: Transforming unpleasant experience by perceiving distinctions in negativity. *Current Directions in Psychological Science.*
- Kircanski, K., Lieberman, M. D., & Craske, M. G. (2012). Feelings into words: Contributions of language to exposure therapy. *Psychological Science.*
- Kobasa, S. C. (1979). Stressful life events, personality, and health: An inquiry into hardiness. *Journal of Personality and Social Psychology.*
- Kroenke, K., Spitzer, R. L., & Williams, J. B. W. (2003). The Patient Health Questionnaire-2: Validity of a two-item depression screener. *Medical Care.*
- Kroenke, K., Spitzer, R. L., Williams, J. B. W., Monahan, P. O., & Löwe, B. (2007). Anxiety disorders in primary care: Prevalence, impairment, comorbidity, and detection. *Annals of Internal Medicine.*
- Kross, E., et al. (2014). Self-talk as a regulatory mechanism: How you do it matters. *Journal of Personality and Social Psychology.*
- Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., & Wardle, J. (2010). How are habits formed: Modelling habit formation in the real world. *European Journal of Social Psychology.*
- Lapidot-Lefler, N., & Barak, A. (2012). Effects of anonymity, invisibility, and lack of eye-contact on toxic online disinhibition. *Computers in Human Behavior.*
- Lieberman, M. D., et al. (2007). Putting feelings into words: Affect labeling disrupts amygdala activity in response to affective stimuli. *Psychological Science.*
- MacBeth, A., & Gumley, A. (2012). Exploring compassion: A meta-analysis of the association between self-compassion and psychopathology. *Clinical Psychology Review.*
- Macnamara, B. N., & Burgoyne, A. P. (2023). Do growth mindset interventions impact students' academic achievement? A systematic review and meta-analysis with recommendations for best practices. *Psychological Bulletin.*
- Marcus Aurelius. *Meditations.*
- Masten, A. S. (2001). Ordinary magic: Resilience processes in development. *American Psychologist.*
- Masuda, A., Hayes, S. C., Sackett, C. F., & Twohig, M. P. (2004). Cognitive defusion and self-relevant negative thoughts: Examining the impact of a ninety year old technique. *Behaviour Research and Therapy.*
- Meichenbaum, D. (1985). *Stress Inoculation Training.* Pergamon Press.
- Mischkowski, D., Kross, E., & Bushman, B. J. (2012). Flies on the wall are less aggressive: Self-distancing "in the heat of the moment" reduces aggressive thoughts, angry feelings and aggressive behavior. *Journal of Experimental Social Psychology.*
- Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself. *Self and Identity.*
- Neff, K. D., & Germer, C. K. (2013). A pilot study and randomized controlled trial of the mindful self-compassion program. *Journal of Clinical Psychology.*
- Noetel, M., et al. (2024). Effect of exercise for depression: Systematic review and network meta-analysis of randomised controlled trials. *BMJ.*
- Nolen-Hoeksema, S., Wisco, B. E., & Lyubomirsky, S. (2008). Rethinking rumination. *Perspectives on Psychological Science.*
- Oettingen, G. (2014). *Rethinking Positive Thinking: Inside the New Science of Motivation.* Current.
- Palmer, C. A., et al. (2024). Sleep loss and emotion: A systematic review and meta-analysis of over 50 years of experimental research. *Psychological Bulletin.*
- Pennebaker, J. W., & Beall, S. K. (1986). Confronting a traumatic event: Toward an understanding of inhibition and disease. *Journal of Abnormal Psychology.*
- Peterson, C., & Seligman, M. E. P. (1984). Causal explanations as a risk factor for depression: Theory and evidence. *Psychological Review.*
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science.*
- Saunders, T., Driskell, J. E., Johnston, J. H., & Salas, E. (1996). The effect of stress inoculation training on anxiety and performance. *Journal of Occupational Health Psychology.*
- Savitsky, K., & Gilovich, T. (2003). The illusion of transparency and the alleviation of speech anxiety. *Journal of Experimental Social Psychology.*
- Schweiger Gallo, I., Keil, A., McCulloch, K. C., Rockstroh, B., & Gollwitzer, P. M. (2009). Strategic automation of emotion regulation. *Journal of Personality and Social Psychology.*
- Seneca. *Letters to Lucilius* (Moral Letters), Letter 18.
- Singh, B., et al. (2023). Effectiveness of physical activity interventions for improving depression, anxiety and distress: An overview of systematic reviews. *British Journal of Sports Medicine.*
- Sisk, V. F., Burgoyne, A. P., Sun, J., Butler, J. L., & Macnamara, B. N. (2018). To what extent and under which circumstances are growth mind-sets important to academic achievement? Two meta-analyses. *Psychological Science.*
- Speed, B. C., Goldstein, B. L., & Goldfried, M. R. (2018). Assertiveness training: A forgotten evidence-based treatment. *Clinical Psychology: Science and Practice.*
- Strycharczyk, D., & Clough, P. (2015). *Developing Mental Toughness* (2nd ed.). Kogan Page.
- Suler, J. (2004). The online disinhibition effect. *CyberPsychology & Behavior.*
- Tangney, J. P., Stuewig, J., & Mashek, D. J. (2007). Moral emotions and moral behavior. *Annual Review of Psychology.*
- Tannenbaum, S. I., & Cerasoli, C. P. (2013). Do team and individual debriefs enhance performance? A meta-analysis. *Human Factors.*
- Torre, J. B., & Lieberman, M. D. (2018). Putting feelings into words: Affect labeling as implicit emotion regulation. *Emotion Review.*
- Vogel, E. A., Rose, J. P., Roberts, L. R., & Eckles, K. (2014). Social comparison, social media, and self-esteem. *Psychology of Popular Media Culture.*
- Watkins, E. R. (2008). Constructive and unconstructive repetitive thought. *Psychological Bulletin.*
- Watson, N. F., et al. (2015). Recommended amount of sleep for a healthy adult: A joint consensus statement of the American Academy of Sleep Medicine and Sleep Research Society. *Sleep.*
- Webb, T. L., Miles, E., & Sheeran, P. (2012). Dealing with feeling: A meta-analysis of the effectiveness of strategies derived from the process model of emotion regulation. *Psychological Bulletin.*
- Wegner, D. M., Schneider, D. J., Carter, S. R., & White, T. L. (1987). Paradoxical effects of thought suppression. *Journal of Personality and Social Psychology.*
- Wilson, T. D., et al. (2014). Just think: The challenges of the disengaged mind. *Science.*
- Yeager, D. S., et al. (2019). A national experiment reveals where a growth mindset improves achievement. *Nature.*
- Yoo, S.-S., Gujar, N., Hu, P., Jolesz, F. A., & Walker, M. P. (2007). The human emotional brain without sleep: A prefrontal amygdala disconnect. *Current Biology.*
- Zaccaro, A., et al. (2018). How breath-control can change your life: A systematic review on psycho-physiological correlates of slow breathing. *Frontiers in Human Neuroscience.*
