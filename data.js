/* ============================================================
   BLOOM — Data
   Curated reference content for a pregnancy companion.
   Sources: NHS, ACOG, WHO, NICE. Always check with your midwife.
   ============================================================ */

const WEEKS = [
  // Each entry: week, size comparison, length cm, weight g, development, mother
  { w: 1, size: "Poppy seed", len: "0.1 mm", wt: "—",
    baby: "Conception hasn't happened yet — week 1 is counted from your last period.",
    mother: "Your body begins the cycle that may end with a baby. Drink water, take folic acid, rest.",
    tip: "Begin a daily 400 µg folic acid supplement — even before a positive test."
  },
  { w: 2, size: "Poppy seed", len: "0.2 mm", wt: "—",
    baby: "Ovulation. The egg meets sperm in the fallopian tube — a tiny constellation begins.",
    mother: "You may feel ovulation: clear stretchy cervical mucus, a soft twinge.",
    tip: "Keep folic acid going. Iodine matters now too — try fortified milk or seaweed."
  },
  { w: 3, size: "Poppy seed", len: "0.15 mm", wt: "—",
    baby: "A ball of cells called the blastocyst burrows gently into the lining of your womb.",
    mother: "Implantation can cause a small amount of pink spotting. Most women feel nothing at all.",
    tip: "Avoid alcohol and tobacco entirely from now on."
  },
  { w: 4, size: "Poppy seed", len: "1 mm", wt: "<1 g",
    baby: "Three layers of cells form — they will become every part of your baby.",
    mother: "A positive test is possible. You may feel mildly bloated or notice tender breasts.",
    tip: "Book your first midwife appointment — many clinics will see you from 8 weeks."
  },
  { w: 5, size: "Sesame seed", len: "2 mm", wt: "<1 g",
    baby: "The heart begins to beat — though it's only a tube of cells, it pulses already.",
    mother: "Hormones surge. Fatigue and a heightened sense of smell can begin.",
    tip: "Eat little and often. Crackers by the bedside help morning queasiness."
  },
  { w: 6, size: "Lentil", len: "5 mm", wt: "<1 g",
    baby: "Arm and leg buds appear. Facial features begin: dark spots for eyes, a tiny nose.",
    mother: "Morning sickness often peaks now and over the next four weeks. Be kind to yourself.",
    tip: "Try ginger tea, vitamin B6 (10–25 mg), or acupressure bands for nausea."
  },
  { w: 7, size: "Blueberry", len: "1 cm", wt: "<1 g",
    baby: "Brain cells multiply at a hundred a minute. The intestines and pancreas begin forming.",
    mother: "Frequent urination begins — your kidneys are doing more work, and the uterus is growing.",
    tip: "Don't worry if food aversions strike. Even toast and butter is a complete answer this week."
  },
  { w: 8, size: "Raspberry", len: "1.6 cm", wt: "1 g",
    baby: "Tiny fingers and toes are beginning to form. Lungs start to develop their branches.",
    mother: "Your uterus is now the size of a grapefruit. Trousers may already feel tight at the waist.",
    tip: "Begin gentle daily walks — even ten minutes makes a difference to mood and sleep."
  },
  { w: 9, size: "Cherry", len: "2.3 cm", wt: "2 g",
    baby: "Essential body systems are in place. Your baby has earlobes and tiny eyelids.",
    mother: "Mood swings are real and chemical — hormones are doing extraordinary work.",
    tip: "Tell one or two people who'll hold space for you. The first trimester is heavy to carry alone."
  },
  { w: 10, size: "Strawberry", len: "3.1 cm", wt: "4 g",
    baby: "All major organs have formed. From here it's growth and refining detail.",
    mother: "Some women feel a small bump beginning to show — others not for weeks. Both are normal.",
    tip: "Schedule your first scan (dating scan, usually 10–14 weeks)."
  },
  { w: 11, size: "Lime", len: "4.1 cm", wt: "7 g",
    baby: "Tooth buds are forming under the gums. Your baby is practising sucking and swallowing.",
    mother: "Energy may begin to return for some. For others — patience, the second trimester is close.",
    tip: "Start a soft prenatal yoga or Pilates class if you feel up to it."
  },
  { w: 12, size: "Plum", len: "5.4 cm", wt: "14 g",
    baby: "Reflexes are forming. If you poke your belly, baby will move — though you can't feel it yet.",
    mother: "Risk of miscarriage drops sharply now. Many women begin to tell wider family this week.",
    tip: "Begin perineal massage research for later. Take your first bump photo if you want to remember."
  },
  { w: 13, size: "Peach", len: "7.4 cm", wt: "23 g",
    baby: "Vocal cords are forming. The placenta is now in full charge of nutrition.",
    mother: "Welcome to the second trimester. Nausea often eases. Appetite returns.",
    tip: "Increase calcium intake — baby's bones are hardening fast over the next six weeks."
  },
  { w: 14, size: "Lemon", len: "8.7 cm", wt: "43 g",
    baby: "Baby can make facial expressions — frowning, squinting, sucking a thumb.",
    mother: "Energy lifts. Many women describe these weeks as the most beautiful part of pregnancy.",
    tip: "Begin gentle pelvic floor exercises (Kegels) — three sets of ten a day."
  },
  { w: 15, size: "Apple", len: "10 cm", wt: "70 g",
    baby: "Tiny ears are positioned correctly now. Baby can sense light through your skin.",
    mother: "You may notice your skin glowing — more blood is flowing through it.",
    tip: "Talk to your baby. They can hear vibrations of your voice now, even before formal hearing."
  },
  { w: 16, size: "Avocado", len: "11.6 cm", wt: "100 g",
    baby: "Patterns of hair are forming on the scalp. Eyes can move slowly behind closed lids.",
    mother: "Some women feel the first flutter — quickening — like bubbles or a butterfly inside.",
    tip: "Sleep on your side from now on — preferably the left — it's best for circulation."
  },
  { w: 17, size: "Pomegranate", len: "13 cm", wt: "140 g",
    baby: "A waxy coating called vernix is forming on the skin to protect it in amniotic fluid.",
    mother: "Round ligament pain — sharp twinges in the lower belly — may begin. It's normal.",
    tip: "Stretch your hips daily. Cat-cow and pelvic tilts ease ligament discomfort."
  },
  { w: 18, size: "Bell pepper", len: "14.2 cm", wt: "190 g",
    baby: "Baby is yawning, hiccuping and kicking. You might feel hiccups as gentle rhythmic taps.",
    mother: "Your bump is clearly showing. Maternity wardrobe may start calling.",
    tip: "Anomaly scan is usually 18–22 weeks. Decide if you want to know the sex."
  },
  { w: 19, size: "Mango", len: "15.3 cm", wt: "240 g",
    baby: "Vernix and lanugo (fine hair) cover baby's body. Sensory areas of the brain are mapping fast.",
    mother: "Backache may begin. Strong glutes and a soft pelvic floor are your best friends.",
    tip: "Start a daily glute bridge habit — five sets of ten before bed."
  },
  { w: 20, size: "Banana", len: "16.4 cm", wt: "300 g",
    baby: "Halfway there. Baby is now measured head to toe rather than crown to rump.",
    mother: "You may feel definite kicks now — partners can sometimes feel them too.",
    tip: "Pelvic floor breathing: inhale, soften, exhale, gently lift. Twice daily."
  },
  { w: 21, size: "Carrot", len: "26.7 cm", wt: "360 g",
    baby: "Taste buds are forming. Baby is swallowing amniotic fluid — and tasting your dinner.",
    mother: "Stretch marks may appear on belly, breasts and thighs. Oil them — it helps comfort, not prevention.",
    tip: "Massage your bump with cold-pressed almond or rosehip oil. It feels like care."
  },
  { w: 22, size: "Spaghetti squash", len: "27.8 cm", wt: "430 g",
    baby: "Eyebrows and eyelashes are visible. Baby has a unique fingerprint pattern.",
    mother: "Braxton Hicks (practice contractions) may start — they should be irregular and painless.",
    tip: "Drink water when you feel a Braxton Hicks — dehydration brings them on."
  },
  { w: 23, size: "Large mango", len: "28.9 cm", wt: "501 g",
    baby: "Baby can hear your voice clearly now, plus traffic, music, and the sound of your heartbeat.",
    mother: "Linea nigra — a dark vertical line on your belly — may appear. It fades after birth.",
    tip: "Read aloud to your baby — they'll know the rhythm of your voice from before they were born."
  },
  { w: 24, size: "Ear of corn", len: "30 cm", wt: "600 g",
    baby: "Lungs are developing surfactant — the substance that will let them breathe air.",
    mother: "Glucose tolerance test usually happens around 24–28 weeks (gestational diabetes screen).",
    tip: "If you have heartburn, sip cold milk or chew almonds. Sleep propped up on pillows."
  },
  { w: 25, size: "Rutabaga", len: "34.6 cm", wt: "660 g",
    baby: "Baby is gaining baby fat. Skin starts to look less translucent and more like a newborn's.",
    mother: "Hair may feel thicker, nails may grow faster. The pregnancy glow is hormonal but real.",
    tip: "Take a deep belly photo every week or two — you'll treasure the series later."
  },
  { w: 26, size: "Scallion", len: "35.6 cm", wt: "760 g",
    baby: "Baby's eyes open. They blink, see light, and respond to sound with movement.",
    mother: "Welcome to the third trimester next week. Begin to think about birth preparation gently.",
    tip: "Read one good book on birth — like Ina May's Guide to Childbirth — before week 30."
  },
  { w: 27, size: "Cauliflower", len: "36.6 cm", wt: "875 g",
    baby: "Brain activity sharpens. Sleep–wake cycles begin to form.",
    mother: "Final week of the second trimester. Pace yourself — rest is now training, not laziness.",
    tip: "Begin a daily birth-preparation breath. Inhale 4, exhale 8. It will be your anchor."
  },
  { w: 28, size: "Eggplant", len: "37.6 cm", wt: "1 kg", isThirdTrimester: true,
    baby: "Baby weighs around a kilogram. They can taste, hear, see, and dream.",
    mother: "Third trimester begins. Begin daily kick counting — ten movements within two hours.",
    tip: "From now until birth, drink a cup of red raspberry leaf tea daily (one to start, build up)."
  },
  { w: 29, size: "Butternut squash", len: "38.6 cm", wt: "1.15 kg",
    baby: "Baby is forming white fat, which will help them regulate their temperature outside.",
    mother: "You may feel breathless climbing stairs. Your diaphragm is being pushed up — this passes.",
    tip: "Pelvic openings: butterfly stretches and deep squats, five minutes a day."
  },
  { w: 30, size: "Cabbage", len: "39.9 cm", wt: "1.32 kg",
    baby: "Baby's brain has more wrinkles — necessary for the work of learning to be human.",
    mother: "Sleep gets harder. A pregnancy pillow between the knees helps hips and back.",
    tip: "Begin writing your birth plan in this app. Read each option calmly. You have choices."
  },
  { w: 31, size: "Coconut", len: "41.1 cm", wt: "1.5 kg",
    baby: "Baby's irises are blue or grey for now — final eye colour may not appear until 6 months old.",
    mother: "Colostrum (early milk) may begin to leak in small amounts. Some women, not all.",
    tip: "Begin perineal massage (with almond oil, five minutes daily) from 34 weeks."
  },
  { w: 32, size: "Squash", len: "42.4 cm", wt: "1.7 kg",
    baby: "Most babies have turned head-down by now. If yours hasn't, there's still time.",
    mother: "Increase red raspberry leaf tea to two cups. Begin researching positions for labour.",
    tip: "Spinning Babies daily exercises help baby find optimal position for birth."
  },
  { w: 33, size: "Pineapple", len: "43.7 cm", wt: "1.92 kg",
    baby: "Bones are hardening, except for the skull — which stays soft to navigate the birth canal.",
    mother: "Pelvic pressure increases. Hip pain may be sharp. Side-sleeping with support helps.",
    tip: "Pack a draft hospital bag this week — you'll add to it. The list is in this app."
  },
  { w: 34, size: "Cantaloupe", len: "45 cm", wt: "2.15 kg",
    baby: "Baby's central nervous system is maturing. Lungs are nearly ready for air.",
    mother: "Begin perineal massage now — daily, five minutes — to reduce tearing risk.",
    tip: "Begin eating six Medjool dates a day. Studies suggest it shortens labour."
  },
  { w: 35, size: "Honeydew", len: "46.2 cm", wt: "2.38 kg",
    baby: "Most of baby's physical development is done. From here it's mostly weight and refinement.",
    mother: "You'll see the midwife more often now — every two weeks, then weekly from 36.",
    tip: "Finalise the birth plan. Print it, share it with whoever will be with you."
  },
  { w: 36, size: "Romaine lettuce", len: "47.4 cm", wt: "2.62 kg",
    baby: "Considered early term. If born now, baby would likely need minimal support.",
    mother: "Engagement: baby may begin to drop into the pelvis. You may breathe easier.",
    tip: "Start evening primrose oil (with midwife's blessing) — softens cervix, two capsules orally daily."
  },
  { w: 37, size: "Swiss chard", len: "48.6 cm", wt: "2.86 kg",
    baby: "Full term begins next week. Baby is rehearsing breathing movements.",
    mother: "Nesting may strike — a powerful urge to wash, fold, prepare. Honour it, but rest too.",
    tip: "Sleep as much as you can now. Banked rest serves you in early days postpartum."
  },
  { w: 38, size: "Leek", len: "49.8 cm", wt: "3.08 kg",
    baby: "Baby's grasp is strong. Their tiny fingernails reach past the fingertips.",
    mother: "You may lose your mucus plug — a sign labour may be near (but could still be weeks).",
    tip: "Re-read the BRAIN tool. Memorise it. It is your friend in the delivery room."
  },
  { w: 39, size: "Small watermelon", len: "50.7 cm", wt: "3.29 kg",
    baby: "Full term. Baby is ready. The body has prepared, and so have you.",
    mother: "Stay close to home if you wish. Slow walks may encourage things along.",
    tip: "Use the contraction timer if anything begins. Trust your body — it knows."
  },
  { w: 40, size: "Small pumpkin", len: "51.2 cm", wt: "3.46 kg",
    baby: "Due date. Only about 5% of babies arrive on it. Most come within two weeks either side.",
    mother: "Hold steady. Eat dates, drink tea, breathe deep. You are nearly there.",
    tip: "Anything that feels regular and intensifying — time it. Five-One-One is when you call."
  },
];

const TRIMESTERS = {
  first: { name: "first trimester", weeks: [1, 12] },
  second: { name: "second trimester", weeks: [13, 27] },
  third: { name: "third trimester", weeks: [28, 40] }
};

function trimesterFor(week) {
  if (week <= 12) return "first";
  if (week <= 27) return "second";
  return "third";
}

/* ============================================================
   NUTRITION
   ============================================================ */
const NUTRIENTS = {
  first: [
    { icon: "Fa", name: "Folate (folic acid)", foods: "Leafy greens, lentils, chickpeas, fortified grains, oranges. Take 400 µg daily — vital for neural-tube development." },
    { icon: "Fe", name: "Iron", foods: "Lean red meat, lentils, pumpkin seeds, spinach, fortified cereals. Pair with vitamin C to absorb." },
    { icon: "B6", name: "Vitamin B6", foods: "Bananas, chickpeas, potatoes, salmon. Helps morning sickness — 10–25 mg daily is well-tolerated." },
    { icon: "ω3", name: "Omega-3 (DHA)", foods: "Sardines, salmon, mackerel, walnuts, chia seeds, flaxseed. Crucial for baby's brain and eyes." },
    { icon: "I", name: "Iodine", foods: "Cow's milk, yogurt, eggs, white fish, seaweed (in moderation). Essential for thyroid and brain development." }
  ],
  second: [
    { icon: "Ca", name: "Calcium", foods: "Yogurt, milk, cheese (pasteurised), sardines, almonds, broccoli, sesame seeds. 1000 mg daily for bone growth." },
    { icon: "D", name: "Vitamin D", foods: "Oily fish, egg yolks, mushrooms, fortified milk. The UK NHS recommends 10 µg supplement daily, year-round." },
    { icon: "Pr", name: "Protein", foods: "Eggs, chicken, fish, Greek yogurt, lentils, beans, tofu. ~75 g a day for muscle and tissue growth." },
    { icon: "Ch", name: "Choline", foods: "Eggs (especially yolks), beef, salmon, soybeans, peanuts. Brain development and memory." },
    { icon: "Mg", name: "Magnesium", foods: "Dark chocolate, almonds, avocado, pumpkin seeds, oats. Eases cramps, helps sleep." }
  ],
  third: [
    { icon: "Fe", name: "Iron", foods: "Beef, lentils, dark chocolate, spinach, pumpkin seeds. Building baby's iron stores for the first six months." },
    { icon: "ω3", name: "Omega-3 (DHA)", foods: "Wild salmon, sardines, anchovies, walnuts, chia. Peak brain growth happens now." },
    { icon: "Ca", name: "Calcium", foods: "Sesame paste (tahini), almond butter, broccoli, tinned sardines. Baby is finishing bone development." },
    { icon: "K", name: "Vitamin K", foods: "Kale, spinach, broccoli, cabbage. Important for blood clotting at birth (yours and baby's)." },
    { icon: "Da", name: "Dates", foods: "From 36 weeks: six Medjool dates a day. Research suggests softer cervix, shorter labour." }
  ]
};

const FOODS_EAT = {
  first: [
    { name: "Wholemeal toast", why: "Steady carbs for the queasiness. Add nut butter for protein." },
    { name: "Greek yogurt with berries", why: "Calcium, protein, antioxidants — and folate from the berries." },
    { name: "Lentil soup", why: "Iron, folate and fibre in a gentle, warming bowl." },
    { name: "Bananas", why: "B6 for nausea, plus potassium for cramps." },
    { name: "Avocado on rye", why: "Healthy fats and folate. Easy to keep down on a bad day." },
    { name: "Boiled eggs", why: "Choline for baby's brain. Cook through, hard-boiled is safe." },
    { name: "Ginger tea", why: "Two to three cups a day eases nausea remarkably well." },
    { name: "Oats with cinnamon and almond milk", why: "Slow-release energy, magnesium, and warmth." }
  ],
  second: [
    { name: "Salmon fillet", why: "DHA, vitamin D, protein. Once or twice a week is ideal — choose wild." },
    { name: "Spinach and chickpea curry", why: "Iron, folate, fibre — and the curry helps absorb the iron." },
    { name: "Greek yogurt parfait", why: "Calcium, protein, and a sweet thing that does work." },
    { name: "Eggs (well-cooked)", why: "Choline, protein, vitamin D. Cook the yolk to be safe." },
    { name: "Almonds and Medjool dates", why: "Magnesium, calcium, natural energy — perfect mid-morning." },
    { name: "Roasted sweet potato", why: "Vitamin A (the safe carotene kind) and slow-release carbs." },
    { name: "Sardines on toast", why: "Calcium with the bones — the kindest way to bone up." },
    { name: "Tahini on apples", why: "Calcium, healthy fats, fibre. Beautiful afternoon snack." }
  ],
  third: [
    { name: "Six Medjool dates daily", why: "From 36 weeks. Linked to shorter labour and softer cervix." },
    { name: "Red raspberry leaf tea", why: "Tones the uterus. Build up from one cup at 32 weeks to three at 40." },
    { name: "Wild salmon", why: "Peak brain growth happens in these last weeks." },
    { name: "Bone broth", why: "Soothing minerals, gut-supporting collagen, easy on a tired body." },
    { name: "Coconut water", why: "Electrolytes for cramping and hydration. Keep some in the fridge." },
    { name: "Pineapple", why: "Mild uterine support after 38 weeks — and a treat besides." },
    { name: "Eggs scrambled in butter", why: "Easy protein, choline, vitamin D. Comforting." },
    { name: "Lentil dahl", why: "Iron and protein for blood-loss preparation. Make a big pot, freeze portions." }
  ]
};

const FOODS_AVOID = [
  "Raw or undercooked meat, eggs, fish (including rare steak and runny yolks)",
  "Pâté of any kind — including vegetable",
  "High-mercury fish: shark, swordfish, marlin, king mackerel (and limit tuna to two tins a week)",
  "Raw shellfish — sushi-grade or otherwise",
  "Unpasteurised dairy, juices, or honey",
  "Soft mould-ripened cheese (brie, camembert) and soft blue cheese — unless cooked through and piping hot",
  "Deli meats, unless heated until steaming",
  "Liver and liver products — high vitamin A",
  "More than 200 mg caffeine a day (one strong coffee, or two mugs of tea)",
  "All alcohol — there is no known safe amount",
  "Raw sprouts (alfalfa, mung, clover)",
  "Herbal teas not specifically labelled safe — avoid sage, parsley, liquorice, nettle in excess"
];

/* ============================================================
   SYMPTOMS
   ============================================================ */
const SYMPTOMS = {
  first: [
    { name: "Morning sickness", note: "Eat small amounts often. Ginger, B6 and acupressure bands all help. Call if you can't keep fluids down." },
    { name: "Fatigue", note: "Profound, sometimes shocking tiredness. Nap when you can. Your body is building a placenta." },
    { name: "Tender breasts", note: "Wear a soft, well-fitting bra. Skip the underwire for a while." },
    { name: "Frequent urination", note: "Drink water in the day, taper toward night. Don't skip fluids — kidneys need them." },
    { name: "Food aversions", note: "Smell-driven. Your body is protective. Eat what you can keep down — no guilt." },
    { name: "Mood swings", note: "Hormonal and real. Cry. Laugh. Both are okay. Tell one person you trust." },
    { name: "Constipation", note: "Water, fibre, prunes, magnesium glycinate before bed. Walking helps." },
    { name: "Bloating", note: "Loose clothes. Peppermint tea. Slow eating. It eases." },
    { name: "Heightened sense of smell", note: "Cooking smells overwhelming? Cold food is fine for now." },
    { name: "Headaches", note: "Hydrate. Magnesium can help. Paracetamol is safe — ibuprofen is not." }
  ],
  second: [
    { name: "Returning energy", note: "Yes — this is a symptom too. Many women feel like themselves again." },
    { name: "Round ligament pain", note: "Sharp twinges in lower belly when changing position. Slow your movements." },
    { name: "Heartburn", note: "Eat earlier in the evening, sleep propped up. Cold milk or yogurt soothes." },
    { name: "Quickening", note: "Those first kicks — like bubbles. Around 16–22 weeks." },
    { name: "Stretch marks beginning", note: "Genetics decide more than oils. Oil for comfort, not prevention." },
    { name: "Linea nigra", note: "A dark vertical line down your belly. Fades after birth." },
    { name: "Nasal congestion", note: "Pregnancy rhinitis — a humidifier and saline rinses help." },
    { name: "Braxton Hicks beginning", note: "Practice contractions — irregular, painless. Water if they come on." },
    { name: "Back pain", note: "Strong glutes, soft pelvic floor. Daily stretching is non-negotiable." },
    { name: "Leg cramps", note: "Often at night. Magnesium and a banana before bed work wonders." },
    { name: "Increased appetite", note: "Real hunger now. Eat well — fuelled, not deprived." }
  ],
  third: [
    { name: "Strong Braxton Hicks", note: "More noticeable but still irregular. Water, rest, reposition." },
    { name: "Pelvic pressure", note: "Baby is heavy. Side-lying with a pillow between knees helps." },
    { name: "Hip pain", note: "Loosened ligaments. Sleep with a pillow between thighs and knees." },
    { name: "Heartburn (intense)", note: "Smaller meals. No food two hours before bed. Sleep upright." },
    { name: "Shortness of breath", note: "Diaphragm is squashed. Posture helps. Eases when baby drops." },
    { name: "Swelling (edema)", note: "Feet up, drink more water (counterintuitively). Call if face or hands suddenly swell — could be preeclampsia." },
    { name: "Insomnia", note: "Body pillow. Magnesium. Read, don't scroll. Rest counts even if you're awake." },
    { name: "Nesting instinct", note: "A strong urge to prepare. Honour it — but rest too. It often peaks before labour." },
    { name: "Lightning crotch", note: "Sharp electric jolts in the pelvis. Baby's head on a nerve. It passes." },
    { name: "Colostrum leakage", note: "Early milk. Some women, not all. Soft breast pads are fine." },
    { name: "Mucus plug loss", note: "A jelly-like discharge, sometimes pink or brown. Can mean labour days or weeks away." },
    { name: "Frequent urination returns", note: "Baby is pressing on the bladder. Drink in the day, taper at night." }
  ]
};

/* ============================================================
   MOVEMENT
   ============================================================ */
const MOVEMENT = {
  first: [
    { name: "Walking", reps: "20–30 min daily", note: "The most underrated exercise of all. Outside if you can — mood, vitamin D, blood flow." },
    { name: "Gentle prenatal yoga", reps: "2–3× weekly", note: "Look for a teacher experienced with pregnancy. Avoid hot yoga and deep twists." },
    { name: "Pelvic tilts", reps: "10 reps, daily", note: "On hands and knees, tilt the pelvis forward and back. Loosens the lower back." },
    { name: "Kegels", reps: "3 sets of 10, daily", note: "Lift the pelvic floor — squeeze, hold five seconds, release. Crucial throughout." },
    { name: "Light swimming", reps: "2–3× weekly", note: "Weightless on the joints. Whole-body conditioning without strain." }
  ],
  second: [
    { name: "Cat–cow", reps: "10 cycles, daily", note: "On hands and knees, alternate arching and rounding the back. Eases back pain." },
    { name: "Side-lying leg lifts", reps: "15 each side", note: "Strengthens glutes and hips — they will hold you through the third trimester." },
    { name: "Squats (supported)", reps: "10–15 daily", note: "Holding a chair back, sink low and rise. Opens hips, strengthens legs for labour." },
    { name: "Modified side plank", reps: "20–30 sec each", note: "On a knee, lift the hip. Core support without crunching." },
    { name: "Pelvic floor breathing", reps: "5 cycles, 2× daily", note: "Inhale, soften the floor; exhale, gently lift. Connection, not gripping." },
    { name: "Glute bridges", reps: "10–15 daily", note: "Lying on your back (still safe in 2nd tri) lift hips. Builds the back's foundation." },
    { name: "Stationary cycling", reps: "20 min, 2–3×/wk", note: "Cardio without impact. Adjust the saddle so the bump has room." }
  ],
  third: [
    { name: "Deep squat (malasana)", reps: "1 min, 3×/day", note: "Open the pelvic outlet. Use a wall or chair for support. Build up time." },
    { name: "Cat–cow", reps: "10 cycles, daily", note: "Helps optimal fetal positioning — encourages baby's back to face your belly." },
    { name: "Birth ball circles", reps: "10 min daily", note: "Sit on a 65cm ball, rotate hips in slow figure-eights. Loosens the pelvis." },
    { name: "Hands-and-knees rest", reps: "10 min daily", note: "Encourages baby into anterior position. Brilliant after long sitting." },
    { name: "Butterfly stretch", reps: "1–2 min, daily", note: "Soles of feet together, knees out. Opens hips for labour." },
    { name: "Pelvic floor release", reps: "5 min daily", note: "Pelvic floor must learn to soften too — practice exhaling, dropping it." },
    { name: "Slow walking", reps: "20+ min daily", note: "Especially uphill once near term — gravity gently encourages baby down." }
  ]
};

/* ============================================================
   BIRTH PREP — FOODS, STRETCHES, BAG
   ============================================================ */
const BIRTH_FOODS = [
  { name: "Six Medjool dates per day", why: "Begin at week 36. Research shows softer cervix at term and a shorter active labour." },
  { name: "Red raspberry leaf tea", why: "Tones uterine muscle. Begin one cup daily at 32 weeks, build to three by 40." },
  { name: "Evening primrose oil (oral)", why: "From 36 weeks (with midwife approval). Two 500mg capsules orally daily — softens cervix." },
  { name: "Pineapple", why: "Bromelain has a very mild softening effect after 38 weeks. Mostly: it's a joy." },
  { name: "Coconut water", why: "Stock up. Excellent labour hydration — natural electrolytes." },
  { name: "Bone broth", why: "Sip during early labour — minerals, easy energy, comforting warmth." },
  { name: "Honey sticks / energy balls", why: "Pack for labour. Simple carbs you can take in a contraction break." },
  { name: "Iron-rich meals (lentils, beef, spinach)", why: "Build iron stores for the blood loss of birth." }
];

const BIRTH_STRETCHES = [
  { name: "Daily deep squat", reps: "3 sets of 1 min", note: "Use a wall or doorframe. Opens the pelvic outlet — the diameter baby's head must pass through." },
  { name: "Birth ball figure-eights", reps: "10 min daily", note: "Sit on a 65cm ball. Slow circles release the pelvis and encourage descent." },
  { name: "Hands-and-knees", reps: "10 min, twice daily", note: "After long sitting, especially after dinner. Encourages anterior (optimal) fetal position." },
  { name: "Side-lying release", reps: "Twice weekly", note: "Spinning Babies technique — lie on your side over a stack of pillows. Look it up." },
  { name: "Cat-cow with deep breath", reps: "10 cycles, daily", note: "Couples movement with breath. Practice for labour now." },
  { name: "Hip circles standing", reps: "5 min, 2× daily", note: "Hands on hips, slow wide circles. Loose hips = open pelvis." },
  { name: "Perineal massage", reps: "5 min daily from week 34", note: "Almond oil, gentle stretch with thumbs. Reduces tearing risk significantly." },
  { name: "Forward leaning inversion", reps: "30 sec, daily (after 30wk)", note: "Spinning Babies — kneel, lean down off a couch. Releases the lower uterine segment." }
];

const HOSPITAL_BAG = [
  "Your maternity notes and birth plan (three printed copies)",
  "ID and any insurance documents",
  "Phone, charger (extra long cable), and headphones",
  "Battery pack",
  "Loose, dark nightie or oversized t-shirt for labour",
  "Bathrobe (dark colour)",
  "Slip-on slippers — slippers you can kick off easily",
  "Flip-flops for the shower",
  "Two going-home outfits — soft, loose, stretchy",
  "Three pairs of high-waisted maternity knickers (size up)",
  "Maternity pads (large, overnight)",
  "Nursing bras and breast pads",
  "Lip balm — labour will dry your lips",
  "Hair ties and dry shampoo",
  "Toiletries: toothbrush, toothpaste, face wipes",
  "Snacks: dates, energy balls, oat bars, electrolyte drinks",
  "Water bottle with a straw (easier to drink in labour)",
  "Pillow from home (with a coloured pillowcase so it doesn't get lost)",
  "Eye mask and earplugs",
  "A small speaker or playlist for your labour soundtrack",
  "TENS machine if you've planned for one",
  "Massage oil and a tennis ball (back labour pressure)",
  "For baby: two sleepsuits, two vests, hat, mittens, socks",
  "Newborn nappies (one pack)",
  "Cotton wool pads or water wipes",
  "Muslin cloths (two)",
  "A soft baby blanket",
  "Car seat (installed, tested, in the car)"
];

/* ============================================================
   BIRTH PLAN
   ============================================================ */
const PLAN_SECTIONS = [
  {
    key: "environment",
    title: "The room",
    intro: "Small things in the room shape how a labour feels.",
    options: [
      { id: "env1", text: "I would like the lights dimmed during labour" },
      { id: "env2", text: "I would like my own music playing (I will bring it)" },
      { id: "env3", text: "Please use quiet voices and avoid unnecessary chatter" },
      { id: "env4", text: "I would like the room kept warm" },
      { id: "env5", text: "Please knock before entering" },
      { id: "env6", text: "I would like to be addressed by my name, not 'mum' or 'mummy'" }
    ]
  },
  {
    key: "monitoring",
    title: "Monitoring",
    intro: "How you and baby are watched during labour.",
    options: [
      { id: "mon1", text: "I would prefer intermittent fetal monitoring over continuous, if possible", right: true },
      { id: "mon2", text: "I would like to remain free to move around" },
      { id: "mon3", text: "I decline routine vaginal exams unless medically necessary", right: true },
      { id: "mon4", text: "I would like to be told the reason for any procedure before it begins", right: true }
    ]
  },
  {
    key: "pain",
    title: "Pain relief",
    intro: "There are no wrong answers. You can change your mind at any moment.",
    options: [
      { id: "pn1", text: "I would like to try natural pain relief first (breath, water, position)" },
      { id: "pn2", text: "I would like access to a birth pool / water" },
      { id: "pn3", text: "Please don't routinely offer me an epidural — I will ask if I want one" },
      { id: "pn4", text: "I am open to gas and air (Entonox)" },
      { id: "pn5", text: "I would like to discuss pethidine / diamorphine before it's offered" },
      { id: "pn6", text: "An epidural is part of my plan — please offer it when I say I'm ready" }
    ]
  },
  {
    key: "positions",
    title: "Position and movement",
    intro: "You are not required to give birth on your back. Most positions are open to you.",
    options: [
      { id: "ps1", text: "I would like to choose my own position throughout labour", right: true },
      { id: "ps2", text: "I prefer upright, hands-and-knees, or side-lying positions for pushing" },
      { id: "ps3", text: "I do not want to give birth on my back unless medically indicated", right: true },
      { id: "ps4", text: "I would like access to a birth ball and ropes if available" }
    ]
  },
  {
    key: "interventions",
    title: "Interventions",
    intro: "You have the right to refuse any intervention. You also have the right to accept any.",
    options: [
      { id: "iv1", text: "Please use the BRAIN tool with me before any intervention is begun", right: true },
      { id: "iv2", text: "I decline a routine episiotomy — I prefer to risk a natural tear", right: true },
      { id: "iv3", text: "I would like to avoid Pitocin / Syntocinon augmentation if possible", right: true },
      { id: "iv4", text: "If a caesarean is needed, I'd like it explained calmly and my partner with me" },
      { id: "iv5", text: "I would like a 'gentle caesarean' if surgery is required — slow lift, skin-to-skin in theatre", right: true },
      { id: "iv6", text: "Please do not break my waters routinely (no ARM) without discussing first", right: true }
    ]
  },
  {
    key: "birth",
    title: "At the moment of birth",
    intro: "How baby comes to you matters.",
    options: [
      { id: "bm1", text: "I would like delayed cord clamping (at least 1–3 minutes)", right: true },
      { id: "bm2", text: "My partner would like to cut the cord" },
      { id: "bm3", text: "I would like immediate skin-to-skin and uninterrupted golden hour", right: true },
      { id: "bm4", text: "Please do not bathe, weigh or measure baby for the first hour" },
      { id: "bm5", text: "I plan to breastfeed within the first hour" },
      { id: "bm6", text: "I would like to keep my placenta" }
    ]
  },
  {
    key: "newborn",
    title: "For baby",
    intro: "Routine newborn care — opt in, opt out, or decide later.",
    options: [
      { id: "nb1", text: "I would like baby to receive vitamin K by injection" },
      { id: "nb2", text: "I would prefer oral vitamin K (please discuss with me)" },
      { id: "nb3", text: "I do not want formula or pacifiers offered without my consent", right: true },
      { id: "nb4", text: "I would like baby to remain with me at all times, including during recovery" },
      { id: "nb5", text: "I plan to breastfeed exclusively — please do not offer top-ups" }
    ]
  },
  {
    key: "unexpected",
    title: "If things change",
    intro: "Sometimes plans bend. These notes still stand.",
    options: [
      { id: "ux1", text: "Whatever happens, I want clear communication before each step", right: true },
      { id: "ux2", text: "My partner is to remain with me as far as possible" },
      { id: "ux3", text: "Skin-to-skin with my partner if I am unable" },
      { id: "ux4", text: "I would still like delayed cord clamping if medically safe" },
      { id: "ux5", text: "Please continue using my name and speaking to me, even if I'm tired" }
    ]
  }
];

/* expose */
window.BLOOM = {
  WEEKS, TRIMESTERS, trimesterFor,
  NUTRIENTS, FOODS_EAT, FOODS_AVOID,
  SYMPTOMS, MOVEMENT,
  BIRTH_FOODS, BIRTH_STRETCHES, HOSPITAL_BAG,
  PLAN_SECTIONS
};
