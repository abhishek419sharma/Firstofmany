# Svastha in Hindi: style guide and word list

This is the reference for every Hindi string in the app: the interface (`src/i18n/hi/ui.json`) and the course text
(`src/i18n/hi/core.json`, `glossary.json`, `m01.json` …). How the files work is in `src/i18n/hindi.ts`; what they
must cover, and the markup they must keep, is checked by `src/i18n/hindi.test.ts`.

## 1. Who we are writing for

A Hindi reader in India who is curious about Ayurveda and has no medical training: the same reader as the English
course, reading on a phone. The Hindi should read as if it were written in Hindi, not translated from English.

- **Standard, everyday Hindi** (मानक हिंदी) of the kind used by good Hindi newspapers and BBC Hindi: clear, warm,
  plain. Not heavily Sanskritised, and not Hinglish.
- **Ayurveda's own words stay in their Sanskrit form**, in Devanagari: वात, पित्त, कफ, दोष, अग्नि, आम, धातु, ओज,
  प्रकृति, विकृति, रस, गुण, दिनचर्या, ऋतुचर्या. These are the words Hindi readers already meet in books and clinics.
- **Common English loanwords are fine** where Hindi speakers use them: ऐप, ब्राउज़र, डेटा, बैकअप, लिंक, पेज, बटन,
  मोबाइल, डॉक्टर, कप.
- Address the reader as **आप**, always. Instructions and buttons use the polite imperative: पढ़ें, चुनें, देखें,
  आज़माएँ, शुरू करें, जारी रखें.
- Keep sentences short. Split a long English sentence where Hindi reads better as two.
- Keep the course's voice: careful, kind, no hype. Never claim a cure: no इलाज करता है, ठीक कर देता है, चमत्कारी,
  रामबाण, गारंटी.

## 2. Spelling and punctuation

- End a sentence with the danda **।**. Question and exclamation marks as usual. Commas, colons and quotation
  marks (“ ” ‘ ’) as in the English.
- Use the nukta in loanwords where standard Hindi does: ज़रूरी, ज़्यादा, फ़्लैशकार्ड, इंटरफ़ेस.
- Use chandrabindu where it belongs: साँस, आँख, हाँ, पाँच, जाँचें, आज़माएँ.
- Numbers in ordinary digits (0–9), never Devanagari digits. Times as people say them: सुबह 6 बजे, रात 10 बजे.
  Durations: 5 मिनट, 3 दिन.
- Measures: एक चुटकी (a pinch), एक छोटा चम्मच (a teaspoon), एक कप, एक गिलास.
- Foods by their Hindi names: हल्दी, अदरक, जीरा, धनिया, सौंफ़, घी, मूँग दाल, खिचड़ी, तिल का तेल, तुलसी.
- Text must be Unicode NFC, with no double spaces and no space before the danda.
- The app's name is ‘स्वस्थ’; put it in quotes where it could be read as the adjective “healthy”.

## 3. Markup: keep it exactly

Course text uses a small markup (`src/engine/richtext.ts`). The test fails if a translation drops or changes it.

| Markup | What to do in Hindi |
|---|---|
| `[[term-id]]` | Keep it, in the place where the Sanskrit word goes in the Hindi sentence. In Hindi it **shows the word in Devanagari** (for `[[ayus]]`, आयुस्), so do not write the word again beside it. English “the body ([[sharira]])” becomes Hindi “[[sharira]]”, not “शरीर ([[sharira]])”. |
| `[[term-id\|label]]` | Keep the id; translate the label, inflected as the sentence needs: `[[dosha\|दोषों]]`. You may add a label where Hindi grammar needs an inflected form. |
| `[^reference-id]` | Keep it exactly, at the end of the same claim. |
| `[label](/path)` | Keep the path exactly; translate the label. |
| `**bold**` | Keep the same number of bold spans, around the same idea. |
| `*emphasis*` | Optional. |
| `{sa\|IAST}` | **Do not keep.** Write the Sanskrit in Devanagari as plain text: `{sa\|āyus}` → आयुस्. No IAST letters (ā ī ū ṛ ṃ ḥ ś ṣ ṇ ṭ ḍ) may appear in Hindi text. |
| `{deva\|…}`, `{hi\|…}` | Write the Devanagari as plain text (the markup is optional). |
| `{hi-Latn\|haldi doodh}` | Write it in Devanagari: हल्दी दूध. |
| `{name}`, `{{name}}` | Placeholders filled in by the app. Keep each one exactly, spelled the same; move it wherever Hindi word order needs it. |

English pronunciation respellings (“say AA-yoor-VAY-duh”) are for English readers: leave them out of the Hindi.

## 4. Word list

Use these words everywhere, so the interface, the outline and the lessons agree.

| English | Hindi |
|---|---|
| Ayurveda, Ayurvedic | आयुर्वेद, आयुर्वेदिक |
| course | पाठ्यक्रम |
| level | स्तर |
| module | मॉड्यूल |
| lesson | पाठ |
| page (of a lesson) | पन्ना |
| quiz | प्रश्नोत्तरी |
| question, answer, option | प्रश्न, उत्तर, विकल्प |
| correct, not quite | सही, पूरी तरह सही नहीं |
| flashcards | फ़्लैशकार्ड |
| glossary | शब्दावली |
| cheat sheet | सार-पत्र |
| badge | बैज |
| certificate | प्रमाणपत्र |
| final exam | अंतिम परीक्षा |
| practice (section), tool | अभ्यास, साधन |
| habit, plan, progress | आदत, योजना, प्रगति |
| settings | सेटिंग्स |
| search | खोज, खोजें |
| sources, reference | स्रोत, संदर्भ |
| For you | आपके लिए |
| Try it today | आज आज़माएँ |
| Tradition and evidence | परंपरा और प्रमाण |
| takeaways | मुख्य बातें |
| objectives | आप क्या सीखेंगे |
| diagram | चित्र |
| interactive (activity) | गतिविधि |
| classical (texts), tradition | शास्त्रीय, परंपरा |
| yoga and tantra traditions | योग और तंत्र परंपरा |
| modern, research, evidence | आधुनिक, शोध, प्रमाण |
| health, healthy | स्वास्थ्य, स्वस्थ |
| disease, illness | रोग, बीमारी |
| doctor | डॉक्टर |
| qualified Ayurvedic practitioner | योग्य आयुर्वेदिक वैद्य |
| safety note | सुरक्षा सूचना |
| pregnancy | गर्भावस्था |
| medicine, medication | दवा |
| body, mind, senses, self | शरीर, मन, इंद्रियाँ, आत्मा |
| digestion | पाचन |
| digestive fire | पाचक अग्नि |
| constitution (prakriti) | प्रकृति |
| current state (vikriti) | विकृति |
| balance, imbalance | संतुलन, असंतुलन |
| element (the five) | महाभूत (पंचमहाभूत) |
| quality (guna) | गुण |
| taste (rasa) | रस |
| season | ऋतु |
| daily routine | दिनचर्या |
| seasonal routine | ऋतुचर्या |
| herb, spice | जड़ी-बूटी, मसाला |
| breath, breathing | श्वास, साँस |
| meditation | ध्यान |
| sleep | नींद |
| warm water | गुनगुना पानी |
| sesame oil | तिल का तेल |
| tongue scraper | जीभी |
| Quick Dosha Quiz | झटपट दोष प्रश्नोत्तरी |
| full assessment | पूरा आकलन |
| Me (the page and tab) | मेरा (‘मेरा’ पेज) |
| streak; mastered | सिलसिला; महारत हासिल |
| rejuvenation (rasayana, as a branch) | कायाकल्प |
| surgery; internal medicine | शल्य चिकित्सा; आंतरिक चिकित्सा |
| mandala; stool, leg (of the stool) | मंडल; स्टूल, पाया |
| channels of the body (srotas) | नलिकाएँ (संस्कृत: स्रोतस्) |
| BCE, CE | ईसा पूर्व, ईसवी (in a tight diagram: ई.पू., ई.) |
| the five senses, paired with the elements (2.1) | शब्द, स्पर्श, रूप, रस, गंध; sight in the sense of vision: दृष्टि |
| the twenty qualities | भारी / हल्का, धीमा / तीक्ष्ण, ठंडा / गर्म, तैलीय / रूखा, चिकना / खुरदरा, घना / तरल, नरम / कठोर, स्थिर / चलायमान, सूक्ष्म / स्थूल, स्वच्छ / चिपचिपा |
| like increases like, opposites balance | समान से वृद्धि, विपरीत से संतुलन |
| sub-dosha | उपदोष; names bare in tables and lists (पाचक, अवलम्बक), in full in running text (पाचक पित्त) |
| seat, main seat (of a dosha) | स्थान, मुख्य स्थान |
| leading dosha; X leads in you | प्रधान दोष; आपमें X प्रधान है |
| too much X; too little X; X in balance | X की अधिकता (बढ़ा हुआ X); X की कमी; संतुलित X |
| builds, flares, settles (a dosha) | जमा होता है, भड़कता है, शांत होता है |
| remedy | उपाय |
| warmth, hot | गर्माहट, गर्म |
| crackers; cheese; fudge | सूखे बिस्कुट; पनीर; बर्फ़ी |
| type (of constitution); Vata type; dual type; three-dosha type | प्रकृति; वात प्रकृति; दो-दोष प्रकृति; त्रिदोष प्रकृति (in a name: त्रिदोष) |
| assessment; questionnaire; result | आकलन; प्रश्नावली; परिणाम |
| score, points; share (of a dosha); portrait (of a type) | अंक; हिस्सा; चित्रण |
| build, frame | कद-काठी |
| a quiz prompt that ends in "…" | a full question (आम तौर पर आपकी नींद कैसी होती है?), and each option a whole answer |
| the four states of agni | संतुलित (समाग्नि), अनियमित (विषमाग्नि), तीक्ष्ण (तीक्ष्णाग्नि), मंद (मंदाग्नि); अग्नि is feminine |
| ama; undigested residue; waste (of the body) | आम; बिना पचा अवशेष; मल (अपशिष्ट where मल would read as stool) |
| fennel; dry ginger; long pepper | सौंफ़; सोंठ; पिप्पली |
| stamina | दम-ख़म |
| tissue, dhatu (feminine) | धातु: सात धातुएँ; modern “tissue” ऊतक |
| the seven tissues | रस (प्लाज़्मा), रक्त, मांस, मेद (वसा), अस्थि (हड्डी), मज्जा, शुक्र (प्रजनन धातु) |
| secondary tissue; by-product | उपधातु; उप-उत्पाद |
| waste, mala; stool; urine; sweat | मल (अपशिष्ट); मल, पुरीष; मूत्र (पेशाब in everyday sentences); पसीना, स्वेद |
| natural urge; to hold back an urge | प्राकृतिक वेग; वेग रोकना |
| channel (srotas) | नलिका, नलिकाएँ; स्रोतस् where the Sanskrit is meant; an irrigation channel नाली |
| vessels; tendons; sinews | वाहिकाएँ; कंडराएँ; स्नायु |
| ojas, tejas, prana | ओज (not ओजस् in running text), तेजस्, प्राण; vitality जीवनी-शक्ति |
| the six stages | संचय, प्रकोप, प्रसर, स्थानसंश्रय, व्यक्ति, भेद; stage चरण; weak spot कमज़ोर स्थान |
| early signs; red flags | पूर्वरूप, शुरुआती संकेत; ख़तरे के संकेत |
| practitioner; examination; pulse; the three fingers | वैद्य (आयुर्वेदिक चिकित्सक in safety text); परीक्षा, जाँच; नाड़ी; तर्जनी, मध्यमा, अनामिका |
| self-care; professional care | स्व-देखभाल; पेशेवर देखभाल |
| “Choose all that apply” | सभी सही विकल्प चुनें |
| the six tastes | मीठा, खट्टा, नमकीन, तीखा, कड़वा, कसैला; the Sanskrit names (मधुर, अम्ल, लवण, कटु, तिक्त, कषाय) only where the Sanskrit is meant |
| taste (rasa); flavour | रस; स्वाद |
| potency (virya); heating, cooling | वीर्य; गर्म, ठंडा (a food's nature: तासीर) |
| post-digestive effect (vipaka); special action (prabhava); effect in general | विपाक (पाचन के बाद का प्रभाव); प्रभाव (विशेष प्रभाव); असर |
| energetics | गुण-धर्म |
| favour; in moderation; go easy on; avoid | ज़्यादा लें; संयम से; कम लें; से बचें |
| dish; plate, thali; bowl; a food item | व्यंजन; थाली; कटोरी; खाद्य पदार्थ |
| family pot; My Foods (the sheet) | परिवार का पतीला; मेरी भोजन-सूची |
| millets; beans | मोटे अनाज; फलियाँ, दलहन |
| food names | the Hindi name in the food database (`src/content/foods`) |
| dosha clock; a period of it; Kapha morning | दोष-घड़ी; कालखंड; सुबह कफ का कालखंड |
| second wind | दूसरी ऊर्जा-लहर (explained once where it appears) |
| circadian science; body clock | जैविक घड़ी का विज्ञान; शरीर की घड़ी |
| blood sugar, blood glucose; blood pressure | ब्लड शुगर; ब्लड प्रेशर |
| Charaka's eight factors (names) | स्वभाव, तैयारी, संयोग, मात्रा, स्थान, समय, भोजन के नियम, खाने वाला; rules of eating → भोजन के नियम |
| a strike (against a meal); clash (of foods) | गड़बड़ (in the wheel), चूक (in prose); टकराव |
| incompatible foods; lightening therapy; fasting; mindful eating; mouthful | विरुद्ध आहार; लंघन; उपवास; सजग भोजन; कौर |
| tongue scraping; oil pulling; nasal drops; self-massage | जीभ साफ़ करना; तेल का कुल्ला; नाक में बूँदें; तेल मालिश / अभ्यंग |
| brahma muhurta (in running text) | ब्रह्म मुहूर्त (the glossary heading keeps the classical ब्राह्म मुहूर्त) |
| wind-down; practice (in the routine) | शांत होने का समय; नित्यकर्म |
| the six seasons (beside or for the Sanskrit) | शिशिर, वसंत, ग्रीष्म, वर्षा, शरद, हेमंत; ऋतु, ऋतुएँ; ऋतुसंधि (in running text), ऋतु-संधि in the activity's name |
| the half-years of taking and giving back | आदान काल, विसर्ग काल (लेने / लौटाने का समय when explained) |
| build-up, flare, settling (of a dosha) | संचय, प्रकोप, प्रशम in diagrams; जमा होना, भड़कना, शांत होना in sentences |
| moonlit water (hamsodaka); dry powder rub (udvartana) | चाँदनी में रखा पानी; उबटन |
| sattva, rajas, tamas; sattvic, rajasic, tamasic | सत्त्व, रजस्, तमस्; सात्त्विक, राजसिक, तामसिक |
| strength of mind, graded superior, medium, inferior | सत्त्व बल (मन का बल in plain wording); उत्तम, मध्यम, हीन |
| modern / traditional / classical teaching | आधुनिक / पारंपरिक / शास्त्रीय मत |
| rung (of the practice ladder); bowl (Three Bowls) | पायदान; कटोरा |
| the five vayus (masculine) | प्राण, उदान, समान, अपान, व्यान; वायुओं |
| ida, pingala, sushumna (in running text) | इड़ा, पिंगला, सुषुम्ना (the glossary keeps इडा, पिङ्गला, सुषुम्णा) |
| vessel; ligament; pulse (to keep it apart from नाड़ी) | वाहिका; स्नायु; नब्ज़ |
| seed syllable, seed sound (bija) | बीज मंत्र; the syllables themselves in Devanagari: लं, वं, रं, यं, हं, ॐ |
| crimson; deep red; vermilion; indigo; violet | सुर्ख़ लाल; गहरा लाल; सिंदूरी; जामुनी; बैंगनी |
| left, right (sides, not “correct”) | बायाँ, दायाँ (written into the content: “Right” elsewhere is सही) |
| pose names | the Sanskrit-based name: ताड़ासन, बालासन, भुजंगासन, वीरभद्रासन 2, पर्वतासन; Sun Salutation सूर्य नमस्कार, a round / half-round चक्र / आधा चक्र |
| breathe in, breathe out (steps); breath practices (feminine) | साँस भरें, साँस छोड़ें; अनुलोम-विलोम, भ्रामरी, शीतली, उज्जायी, कपालभाति |
| nostril (in steps filled in by code) | नासिका (it does not change form after से) |
| herb names | the everyday Hindi name (हल्दी, सोंठ, आँवला, हरड़, मुलेठी, गिलोय), with the Sanskrit (हरीतकी, यष्टिमधु, गुडूची) where the text means it as Sanskrit; fennel सौंफ़ |
| blood; blood thinners; mucus | ख़ून; ख़ून पतला करने वाली दवाएँ; बलगम |
| formula; vehicle; side effect; red flag | नुस्खा; अनुपान; दुष्प्रभाव; ख़तरे का संकेत |
| spice box (the activity) | मसाला डब्बा: छूकर जानें; the lesson and the box itself: मसालदानी |
| cleansing; palliation; rejuvenation | शोधन (शुद्धि in titles); शमन; कायाकल्प, with रसायन where the text means the Sanskrit |
| the five actions of panchakarma | पंचकर्म: वमन, विरेचन, बस्ति, नस्य, रक्तमोक्षण; preparation and after-care पूर्वकर्म, पश्चात्कर्म |
| a home reset (the kitchari day) | विराम: खिचड़ी का विराम (never रीसेट, and never शोधन, which is the clinic's work) |
| ojas jar (Lesson 6.4, and again in 18.4) | जार |
| habit; streak (days in a row); step | आदत; सिलसिला (masculine: टूटा हुआ सिलसिला); क़दम, with the nukta |
| final exam; certificate; it is certified that | अंतिम परीक्षा; प्रमाणपत्र; प्रमाणित किया जाता है कि |

The three doshas: **वात, पित्त, कफ** (never वाता, पिट्टा). Dosha pairs: वात-पित्त, पित्त-कफ, वात-कफ.

## 5. Names of texts

Cite texts by name, exactly as below. Add chapter or verse only where the English has them.

| English | Hindi |
|---|---|
| Charaka Samhita | चरक संहिता |
| Sushruta Samhita | सुश्रुत संहिता |
| Ashtanga Hridayam | अष्टांग हृदयम् |
| Ashtanga Sangraha | अष्टांग संग्रह |
| Bhavaprakasha | भावप्रकाश |
| Madhava Nidana | माधव निदान |
| Sharngadhara Samhita | शार्ङ्गधर संहिता |
| Shat-chakra-nirupana | षट्चक्र निरूपण |
| Hatha Yoga Pradipika | हठयोग प्रदीपिका |
| Yoga Sutra | योगसूत्र |
| Atharvaveda | अथर्ववेद |
| Bhagavad Gita | भगवद्गीता |
| Sutrasthana, Nidanasthana, Vimanasthana | सूत्रस्थान, निदानस्थान, विमानस्थान |
| Sharirasthana, Indriyasthana, Chikitsasthana | शारीरस्थान, इंद्रियस्थान, चिकित्सास्थान |
| Kalpasthana, Siddhisthana, Kalpasiddhisthana | कल्पस्थान, सिद्धिस्थान, कल्पसिद्धिस्थान |
| Uttarasthana, Uttaratantra | उत्तरस्थान, उत्तरतंत्र |
| ch. (chapter) | अध्याय |
| verse, verses | श्लोक |

Charaka, Sushruta, Vagbhata as people: चरक, सुश्रुत, वाग्भट.

## 6. Verses and safety text

- **Verses**: the Sanskrit is shown as it is; only its translation is translated. Translate from the meaning of the
  Sanskrit, using the English rendering as the guide; keep it plain. The note under it, “Plain-English rendering
  for this course”, becomes “इस पाठ्यक्रम के लिए सरल हिंदी अनुवाद”.
- **Safety notes and medical cautions**: translate exactly. Keep every condition, every “stop if”, every “see a
  doctor” and every dose or time. Do not soften or strengthen them, and add nothing.
- **Quiz questions**: keep the meaning of every option exact, so the right answer stays right and the explanations
  still match.

## 7. Type

Hindi body text is set in Noto Sans Devanagari beside Source Sans 3, and headings in Noto Serif Devanagari beside
Literata. Lines are taller in Hindi (1.8) because vowel signs reach above and below the line; letter-spacing is
off, because it would break the headline that joins Devanagari letters; and emphasis is set in a heavier weight,
because Devanagari has no italic (`src/styles/index.css`, Hindi section).

## 8. Review

A fluent Hindi reader with some Ayurveda background should review the translations, the safety notes first. The
test checks that nothing is missing and that the markup is intact; it cannot judge the Hindi itself.
