ANAT.lesson({
  id: 'h28',
  hour: 28,
  module: 'lowerlimb',
  title: 'Front and medial thigh, femoral triangle, gluteal region',
  hook: 'One triangle in the groin, one canal under sartorius and one muscle in the buttock. Fix those three landmarks and the whole upper half of the limb falls into place.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Think of the lower limb as a tall building with one steel pillar, the femur. Everything the building needs comes in through two doors. The <b>front door</b> is the groin: a small triangular porch under the inguinal ligament where the nerve, artery, vein and lymph enter side by side. The <b>back door</b> is the buttock: a single muscle, piriformis, hangs in the doorway like a curtain rod, and everything leaving the pelvis passes either above it or below it.</p><p>From the front porch the big vessels slip into a narrow corridor under sartorius, the <b>adductor canal</b>, and come out behind the knee. Learn the porch (femoral triangle), the corridor (Hunter's canal) and the curtain rod (piriformis). The rest of this hour is detail hung on those three pegs.</p>` },

    { t: 'fig', title: 'The femoral triangle and NAVEL',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Right femoral triangle, front view</text>
<text x="700" y="26" text-anchor="end" class="t-s t-soft">lateral ← → medial</text>
<g data-hs="iliacus"><polygon points="120,100 312,136 420,440" class="f-muscle k-ink w1"/><rect x="172" y="493" width="14" height="14" class="f-muscle k-ink w1"/><text x="192" y="505" class="lbl t-s">Iliacus</text></g>
<g data-hs="psoas"><polygon points="312,136 398,152 420,440" class="f-muscle2 k-ink w1"/><rect x="262" y="493" width="14" height="14" class="f-muscle2 k-ink w1"/><text x="282" y="505" class="lbl t-s">Psoas major</text></g>
<g data-hs="pectineus"><polygon points="398,152 504,172 420,440" class="f-c k-ink w1"/><rect x="382" y="493" width="14" height="14" class="f-c k-ink w1"/><text x="402" y="505" class="lbl t-s">Pectineus</text></g>
<g data-hs="addl"><polygon points="504,172 600,190 420,440" class="f-e k-ink w1"/><rect x="482" y="493" width="14" height="14" class="f-e k-ink w1"/><text x="502" y="505" class="lbl t-s">Adductor longus</text><text x="510" y="395" class="lbl">Adductor longus</text><text x="510" y="411" class="lbl t-s">(medial border + floor)</text></g>
<text x="20" y="505" class="t-s t-b">Floor, lateral → medial:</text>
<g data-hs="sart"><polygon points="120,100 420,440 390,466 90,126" class="f-a k-muscle w2"/><text x="255" y="326" text-anchor="end" class="lbl">Sartorius</text><text x="255" y="342" text-anchor="end" class="lbl t-s">(its medial border = lateral wall)</text></g>
<g data-hs="nerve"><path d="M306 80 L312 136 L318 200" class="f-none k-nerve w6 rnd"/><path d="M318 200 L288 262 M318 200 L308 276 M318 200 L328 276 M318 200 L346 262" class="f-none k-nerve w3 rnd"/><text x="298" y="72" text-anchor="end" class="lbl t-nerve">Femoral nerve</text></g>
<g data-hs="artery"><path d="M354 60 L360 145 L414 436" class="f-none k-art w8 rnd"/><text x="355" y="52" text-anchor="middle" class="lbl t-art">Femoral artery</text></g>
<g data-hs="vein"><path d="M398 80 L404 153 L426 436" class="f-none k-vein w8 rnd"/><path d="M585 340 C545 290 480 245 410 228" class="f-none k-vein w4 rnd"/><text x="408" y="72" class="lbl t-vein">Femoral vein</text><text x="596" y="336" class="lbl t-s t-vein">Great saphenous</text><text x="596" y="350" class="lbl t-s t-vein">vein joins here</text></g>
<g data-hs="canal"><ellipse cx="441" cy="182" rx="11" ry="22" class="f-lymph k-ink w2"/><line x1="449" y1="166" x2="476" y2="124" class="lead"/><text x="470" y="118" class="lbl t-lymph">Femoral canal</text></g>
<g data-hs="inglig"><line x1="120" y1="100" x2="600" y2="190" class="f-none k-B w8 rnd"/><text transform="translate(150,96) rotate(10.6)" class="lbl">Inguinal ligament (base)</text></g>
<circle cx="120" cy="100" r="7" class="f-bone k-ink w2"/><text x="108" y="92" text-anchor="end" class="t-s">ASIS</text>
<circle cx="600" cy="190" r="7" class="f-bone k-ink w2"/><text x="612" y="186" class="t-s">Pubic tubercle</text>
<circle cx="420" cy="440" r="6" class="f-ink k-none"/><text x="440" y="452" class="t-s">Apex: leads into</text><text x="440" y="466" class="t-s">the adductor canal</text>
</svg>`,
      hotspots: [
        { id: 'inglig', label: 'Inguinal ligament (base)', text: 'Stretches from the ASIS to the pubic tubercle. The femoral artery enters behind it at the midinguinal point, midway between the ASIS and the pubic symphysis.' },
        { id: 'sart', label: 'Sartorius (lateral boundary)', text: 'The medial border of sartorius is the lateral boundary. Lower down sartorius crosses over to roof the adductor canal. Femoral nerve.' },
        { id: 'addl', label: 'Adductor longus', text: 'Its medial border is the medial boundary, so the muscle itself lies in the floor. Anterior division of the obturator nerve.' },
        { id: 'nerve', label: 'Femoral nerve (L2,3,4)', text: 'Most lateral content. It lies in the groove between iliacus and psoas, OUTSIDE the femoral sheath, and breaks into a spray of branches about 2.5 cm below the ligament.' },
        { id: 'artery', label: 'Femoral artery', text: 'Continuation of the external iliac. Lies on the psoas tendon, which separates it from the head of the femur: the pulse is felt here and the head can be compressed against.' },
        { id: 'vein', label: 'Femoral vein', text: 'Medial to the artery at the base, behind it at the apex. Receives the great saphenous vein through the saphenous opening. Site for femoral venous access: just medial to the pulse.' },
        { id: 'canal', label: 'Femoral canal', text: 'The medial, empty compartment of the femoral sheath. Holds fat, lymphatics and the lymph node of Cloquet. It is dead space for the vein to expand, and the path of a femoral hernia.' },
        { id: 'iliacus', label: 'Iliacus', text: 'Most lateral muscle of the floor. Supplied by the femoral nerve in the abdomen. Joins psoas to insert on the lesser trochanter.' },
        { id: 'psoas', label: 'Psoas major', text: 'Its tendon lies directly behind the femoral artery and in front of the hip joint capsule. A psoas abscess can track along it and point in the femoral triangle.' },
        { id: 'pectineus', label: 'Pectineus', text: 'A hybrid (composite) muscle: femoral nerve, and sometimes the obturator or accessory obturator nerve. The femoral vein and canal lie on it.' }
      ],
      caption: 'Front view of the right groin. Read the contents from lateral to medial as N, A, V, then the empty canal; the nerve is the only one outside the sheath.' },

    { t: 'mnemonic', title: 'Contents from lateral to medial',
      text: 'NAVEL',
      expand: `<p><b>N</b>erve, <b>A</b>rtery, <b>V</b>ein, <b>E</b>mpty space (femoral canal), <b>L</b>ymphatics (node of Cloquet). Start at the ASIS side and walk towards the navel.</p><p>Floor, also lateral to medial: <b>I</b>liacus, <b>P</b>soas, <b>P</b>ectineus, <b>A</b>dductor longus. The roof is skin, superficial fascia with the superficial inguinal nodes, and the fascia lata with the saphenous opening.</p>` },

    { t: 'facts', title: 'Bony landmarks and the fascia of the thigh',
      items: [
        `<b>ASIS</b>: sartorius and the lateral end of the inguinal ligament. <b>AIIS</b>: <mark>straight head of rectus femoris</mark> and the upper end of the iliofemoral ligament. The reflected head arises from the groove above the acetabulum.`,
        `<b>Ischial tuberosity</b>, upper quadrilateral part: upper lateral <mark>semimembranosus</mark>, lower medial semitendinosus with the long head of biceps. Lower part: lateral adductor magnus, medial part bears weight in sitting.`,
        `<b>Femur</b>: neck-shaft angle (angle of inclination) about <mark>125 degrees</mark>, less in coxa vara and more in coxa valga. Angle of anteversion about <mark>15 degrees</mark>.`,
        `<b>Fascia lata</b> thickens laterally as the <mark>iliotibial tract</mark>. It receives three quarters of gluteus maximus and all of tensor fasciae latae, and inserts on <mark>Gerdy's tubercle</mark> on the lateral condyle of the tibia.`,
        `<b>Saphenous opening</b>: <mark>4 cm below and lateral to the pubic tubercle</mark>. Covered by the cribriform fascia, pierced by the great saphenous vein, superficial epigastric and superficial external pudendal vessels and lymphatics.`,
        `<b>Superficial inguinal nodes</b> form a T. Vertical group: the lower limb along the great saphenous vein. Horizontal group: abdominal wall below the umbilicus, gluteal region, perineum, external genitalia, <mark>anal canal below the pectinate line</mark>, lower vagina. Not the testis (para-aortic) or the glans (node of Cloquet).`,
        `<b>Lateral cutaneous nerve of thigh</b> (L2,3) passes behind or through the inguinal ligament just medial to the ASIS. Compression there gives burning over the outer thigh: <mark>meralgia paraesthetica</mark>.`
      ] },

    { t: 'fig', title: 'Femoral sheath and the femoral ring',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Section just below the inguinal ligament (right side)</text>
<text x="20" y="48" class="t-s t-soft">lateral ← → medial, anterior is up</text>
<path d="M60 345 H660 V395 H60 Z" class="f-bone k-ink w2"/><text x="80" y="376" class="t-s">Hip bone (superior pubic ramus medially)</text>
<g data-hs="inglig"><rect x="60" y="80" width="600" height="20" class="f-bone2 k-ink w2"/><text x="60" y="72" class="lbl">Inguinal ligament (anterior)</text></g>
<g data-hs="iliopsoas"><ellipse cx="175" cy="205" rx="95" ry="80" class="f-muscle k-ink w2"/><text x="80" y="310" class="lbl">Iliopsoas</text><text x="80" y="326" class="lbl t-s">(lateral, muscular compartment)</text></g>
<g data-hs="nerve"><circle cx="252" cy="160" r="13" class="f-nerve k-ink w2"/><line x1="150" y1="122" x2="241" y2="155" class="lead"/><text x="62" y="120" class="lbl t-nerve">Femoral nerve</text></g>
<line x1="290" y1="100" x2="298" y2="345" class="f-none k-ink w2 dash"/>
<rect x="310" y="130" width="235" height="170" rx="30" class="f-a k-ink w3"/>
<line x1="400" y1="130" x2="400" y2="300" class="f-none k-ink w2"/><line x1="475" y1="130" x2="475" y2="300" class="f-none k-ink w2"/>
<g data-hs="artery"><circle cx="355" cy="240" r="27" class="f-art k-ink w2"/><text x="355" y="152" text-anchor="middle" class="lbl t-s t-art">Femoral</text><text x="355" y="165" text-anchor="middle" class="lbl t-s t-art">artery</text></g>
<g data-hs="gfn"><circle cx="328" cy="198" r="7" class="f-nerve k-ink w2"/><line x1="318" y1="126" x2="326" y2="190" class="lead"/><text x="296" y="122" class="lbl t-s">Femoral br. of genitofemoral n.</text></g>
<g data-hs="vein"><circle cx="437" cy="240" r="27" class="f-vein k-ink w2"/><text x="437" y="152" text-anchor="middle" class="lbl t-s t-vein">Femoral</text><text x="437" y="165" text-anchor="middle" class="lbl t-s t-vein">vein</text></g>
<g data-hs="canal"><ellipse cx="510" cy="238" rx="14" ry="21" class="f-lymph k-ink w2"/><circle cx="498" cy="278" r="5" class="f-fat k-ink w1"/><circle cx="520" cy="282" r="5" class="f-fat k-ink w1"/><circle cx="510" cy="200" r="5" class="f-fat k-ink w1"/><text x="510" y="152" text-anchor="middle" class="lbl t-s t-lymph">Femoral</text><text x="510" y="165" text-anchor="middle" class="lbl t-s t-lymph">canal</text></g>
<g data-hs="lacunar"><path d="M552 100 Q580 222 552 342 L650 342 L650 100 Z" class="f-b k-ink w2"/><text x="608" y="212" text-anchor="middle" class="lbl">Lacunar</text><text x="608" y="228" text-anchor="middle" class="lbl">ligament</text><text x="608" y="244" text-anchor="middle" class="lbl t-s">(medial)</text></g>
<g data-hs="abob"><path d="M549 106 Q575 222 549 336" class="f-none k-art w3 dash"/><line x1="566" y1="66" x2="560" y2="140" class="lead"/><text x="500" y="62" class="lbl t-s t-art">Abnormal obturator artery</text></g>
<g data-hs="pectineal"><path d="M400 343 H650" class="f-none k-B w6 rnd"/><line x1="500" y1="348" x2="500" y2="408" class="lead"/><text x="380" y="422" class="lbl">Pectineal ligament of Cooper (posterior)</text></g>
</svg>`,
      hotspots: [
        { id: 'inglig', label: 'Inguinal ligament', text: 'Anterior boundary of the femoral ring. The neck of a femoral hernia lies below and lateral to the pubic tubercle, an inguinal hernia above and medial to it.' },
        { id: 'iliopsoas', label: 'Iliopsoas in the muscular compartment', text: 'The space under the inguinal ligament is split by the iliopectineal arch (dashed line) into a lateral muscular and a medial vascular compartment.' },
        { id: 'nerve', label: 'Femoral nerve', text: 'Runs with iliopsoas in the muscular compartment, so it is NOT inside the femoral sheath. A femoral nerve block is given lateral to the arterial pulse.' },
        { id: 'artery', label: 'Lateral compartment: femoral artery', text: 'The sheath is a funnel of fascia transversalis in front and fascia iliaca behind, 3 to 4 cm long. Its lateral compartment holds the artery and the femoral branch of the genitofemoral nerve.' },
        { id: 'gfn', label: 'Femoral branch of genitofemoral nerve (L1)', text: 'Travels in the lateral compartment and pierces the anterior wall of the sheath to supply skin over the femoral triangle.' },
        { id: 'vein', label: 'Intermediate compartment: femoral vein', text: 'The vein forms the lateral boundary of the femoral ring. It is the structure pressed on by a femoral hernia and the reason the canal exists: room to swell when venous return rises.' },
        { id: 'canal', label: 'Medial compartment: femoral canal', text: 'About 1.25 cm long. Its upper opening is the femoral ring, closed by the femoral septum. Contains fat, lymphatics and the node of Cloquet (Rosenmuller), which drains the glans.' },
        { id: 'lacunar', label: 'Lacunar (Gimbernat) ligament', text: 'Medial boundary of the ring, with a sharp crescentic lateral edge. It is the edge that strangulates a femoral hernia and the one divided to release it.' },
        { id: 'abob', label: 'Abnormal obturator artery', text: 'An enlarged pubic branch of the inferior epigastric replacing the obturator artery. If it runs along the free edge of the lacunar ligament it is cut when the ligament is divided.' },
        { id: 'pectineal', label: 'Pectineal ligament (Cooper)', text: 'Lies on the pecten pubis and forms the posterior boundary of the ring, with pectineus and its fascia. Used to anchor sutures in femoral hernia repair.' }
      ],
      caption: 'Cross-section under the inguinal ligament seen from the thigh. Three rigid walls and one soft wall (the vein) surround the ring, which is why a femoral hernia strangulates so easily.' },

    { t: 'photo', title: 'The sheath laid open',
      file: 'Gray545.png',
      caption: `Find the three compartments from lateral to medial: artery, vein and the small medial canal. Notice that the <b>femoral nerve is not inside the sheath</b> and that the lacunar ligament guards the medial side of the ring.`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of the femoral sheath laid open to show its three compartments' },

    { t: 'steps', title: 'Femoral artery: course and branches',
      items: [
        { h: 'Starts at the midinguinal point', p: 'Continuation of the external iliac artery behind the inguinal ligament, midway between the ASIS and the pubic symphysis. It lies on the psoas tendon in front of the head of the femur.' },
        { h: 'Three superficial branches', p: 'Superficial epigastric, superficial circumflex iliac and superficial external pudendal. All arise just below the ligament and their veins end in the great saphenous vein.' },
        { h: 'Deep external pudendal', p: 'Runs medially deep to the fascia lata, in front of pectineus, to the scrotum or labium majus.' },
        { h: 'Profunda femoris', p: 'The largest branch, from the lateral side about 4 cm below the ligament. It gives the medial and lateral circumflex femoral arteries and four perforating arteries. The second perforator usually gives the nutrient artery to the femur. It is the chief artery of the thigh.' },
        { h: 'Adductor canal', p: 'The artery leaves the apex of the triangle and runs under sartorius. Here it gives the descending genicular artery, its last branch, which joins the anastomosis around the knee.' },
        { h: 'Adductor hiatus', p: 'It passes through the opening in adductor magnus, at the junction of the middle and lower thirds of the thigh, and becomes the popliteal artery.' }
      ] },

    { t: 'steps', title: 'Femoral nerve in five taps',
      items: [
        { h: 'Roots', p: 'Posterior divisions of the ventral rami of L2, L3, L4. It is the largest branch of the lumbar plexus and the nerve of the anterior compartment of the thigh.' },
        { h: 'Entry', p: 'Emerges at the lateral border of psoas, supplies iliacus, and enters the thigh behind the inguinal ligament in the groove between iliacus and psoas, lateral to the femoral sheath.' },
        { h: 'Nerve to pectineus', p: 'Arises near the ligament and passes medially behind the femoral sheath to reach the muscle.' },
        { h: 'Anterior division', p: 'One muscular branch, the nerve to sartorius, and two cutaneous branches: the intermediate and medial cutaneous nerves of the thigh.' },
        { h: 'Posterior division', p: 'Muscular branches to the four parts of quadriceps and one cutaneous branch, the saphenous nerve, the longest cutaneous nerve of the body. Branches to the vasti also supply the knee joint; the nerve to rectus femoris supplies the hip.' },
        { h: 'Injury', p: 'Weak hip flexion, loss of knee extension so the knee buckles on stairs, lost knee jerk (L2 to L4), and sensory loss over the front of the thigh and the medial leg and foot.' }
      ] },

    { t: 'table', title: 'Front and medial thigh muscles',
      head: ['Muscle', 'Nerve', 'What the examiner asks'],
      rows: [
        ['Sartorius', 'Femoral', 'Longest muscle, the tailor muscle. Flexes, abducts and laterally rotates the hip, flexes the knee'],
        ['Rectus femoris', 'Femoral', 'Only part of quadriceps that crosses two joints: flexes the hip, extends the knee'],
        ['Vastus medialis', 'Femoral', 'Lowest oblique fibres hold the patella medially and resist lateral dislocation'],
        ['Articularis genu', 'Femoral', 'Slips of vastus intermedius that pull the suprapatellar bursa up in extension'],
        ['Pectineus', 'Femoral, sometimes obturator', 'Hybrid muscle in the floor of the triangle'],
        ['Adductor longus and brevis', 'Obturator', 'Brevis lies between the two divisions of the obturator nerve'],
        ['Adductor magnus', 'Obturator + tibial part of sciatic', 'Hybrid: adductor part and hamstring part. Hiatus transmits the femoral vessels'],
        ['Gracilis', 'Obturator', 'Only medial muscle crossing the knee. Pes anserinus = Sartorius, Gracilis, semiTendinosus (Say Grace before Tea): one muscle per compartment and per nerve'],
        ['Obturator externus', 'Obturator (posterior division)', 'Lateral rotator. Its tendon grooves the back of the neck of the femur']
      ] },

    { t: 'facts', title: 'Adductor canal, patella and the obturator nerve',
      items: [
        `<b>Adductor (subsartorial, Hunter's) canal</b>: an intermuscular tunnel from the <mark>apex of the femoral triangle to the adductor hiatus</mark>, in the middle third of the thigh.`,
        `Walls: anterolateral <b>vastus medialis</b>; posterior <b>adductor longus above, adductor magnus below</b>; roof (anteromedial) a strong fascia under <b>sartorius</b>, with the subsartorial plexus on it.`,
        `Contents: femoral artery, femoral vein, <mark>saphenous nerve</mark>, nerve to vastus medialis, descending genicular artery and the terminal part of the obturator nerve.`,
        `The <b>saphenous nerve crosses the artery in front from lateral to medial</b>. It does not go through the hiatus: it pierces the roof and becomes cutaneous between sartorius and gracilis.`,
        `The femoral vein is posterior to the artery in the upper canal and lateral to it below.`,
        `<b>Subsartorial plexus</b>: medial cutaneous nerve of the thigh, saphenous nerve and the anterior division of the obturator nerve.`,
        `<b>Patella</b>: largest sesamoid bone, in the quadriceps tendon. <b>Q angle</b>: between the line from the ASIS to the centre of the patella and the line from there to the tibial tuberosity, about 15 degrees and larger in females. A large angle favours lateral dislocation.`,
        `<b>Obturator nerve</b>: <mark>anterior divisions of L2,3,4</mark>. It leaves through the obturator canal and splits around adductor brevis. Anterior division: longus, brevis, gracilis and the hip joint. Posterior division: obturator externus, adductor magnus and the knee joint.`,
        `Because it supplies both joints, <mark>hip disease can present as knee pain</mark>. It lies on the lateral pelvic wall beside the ovary, so ovarian disease can refer pain to the medial thigh.`
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'A surgeon passes a catheter into the femoral vein. Using only the pulse as a guide, where does the needle go, and what lies on each side of the vein?',
      a: 'Just medial to the femoral pulse, below the inguinal ligament. Lateral to the vein is the artery, then the nerve. Medial to it is the femoral canal with fat and the node of Cloquet. NAVEL, read from the lateral side.' },

    { t: 'fig', title: 'Blood supply of the head of the femur',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Head of the right femur: where the blood comes from</text>
<path d="M240 520 L240 290 C212 258 200 200 216 150 C232 108 288 104 312 144 L400 110 A72 72 0 1 1 420 228 L332 284 C338 305 322 318 322 340 L322 520 Z" class="f-bone k-ink w2"/>
<text x="258" y="200" class="t-s t-soft">GT</text><text x="462" y="172" text-anchor="middle" class="t-s t-soft">Head</text>
<g data-hs="nutrient"><path d="M281 518 L281 330" class="f-none k-art w3 dash"/><line x1="196" y1="436" x2="277" y2="436" class="lead"/><text x="20" y="432" class="lbl t-s">Nutrient artery of the shaft</text><text x="20" y="446" class="lbl t-s">(from the 2nd perforator)</text></g>
<g data-hs="ring"><path d="M312 142 L336 286" class="f-none k-art w6 rnd"/><line x1="150" y1="226" x2="320" y2="214" class="lead"/><text x="20" y="224" class="lbl t-s">Arterial ring at the</text><text x="20" y="238" class="lbl t-s">base of the neck</text></g>
<g data-hs="retin"><path d="M316 150 L398 119 L442 124 M326 212 L400 172 L440 166 M334 274 L416 224 L446 216" class="f-none k-art w3 rnd"/><text x="200" y="84" class="lbl t-art">Retinacular arteries (chief supply)</text></g>
<g data-hs="fracture"><path d="M372 108 L393 256" class="f-none k-ink w4 dash"/><text x="400" y="274" class="lbl t-s t-b">Intracapsular fracture:</text><text x="400" y="288" class="lbl t-s">retinacular vessels torn</text></g>
<g data-hs="teres"><path d="M700 150 C640 150 580 160 526 168" class="f-none k-art w4 rnd"/><circle cx="524" cy="168" r="5" class="f-art k-ink w1"/><text x="545" y="118" class="lbl t-s t-art">Artery of ligamentum teres</text><text x="545" y="132" class="lbl t-s">(from the obturator artery)</text></g>
<g data-hs="profunda"><path d="M650 300 V520" class="f-none k-art w8 rnd o50"/><path d="M650 350 C640 400 610 460 590 518" class="f-none k-art w6 rnd"/><text x="612" y="290" class="t-s t-soft">Femoral a.</text><text x="580" y="500" text-anchor="end" class="lbl t-art">Profunda femoris</text></g>
<g data-hs="mcfa"><path d="M642 372 C560 350 450 330 340 290" class="f-none k-art w4 rnd dash"/><line x1="470" y1="374" x2="470" y2="336" class="lead"/><text x="400" y="387" class="lbl t-art">Medial circumflex femoral a.</text></g>
<g data-hs="lcfa"><path d="M632 400 C540 425 420 425 300 385 C275 360 268 300 280 235" class="f-none k-art w4 rnd"/><text x="380" y="448" class="lbl t-art">Lateral circumflex femoral a.</text></g>
</svg>`,
      hotspots: [
        { id: 'retin', label: 'Retinacular arteries', text: 'Ascending cervical branches that run along the neck under the synovial retinacula, mainly posterosuperiorly, and enter the head as lateral epiphyseal arteries. Chief supply of the adult head, derived mainly from the medial circumflex femoral artery.' },
        { id: 'mcfa', label: 'Medial circumflex femoral artery', text: 'From profunda femoris. Winds round the back of the neck (dashed, behind the bone). The single most important source of blood to the femoral head.' },
        { id: 'lcfa', label: 'Lateral circumflex femoral artery', text: 'Passes laterally in front of the neck. Its ascending branch joins the ring and the trochanteric anastomosis; its descending branch runs to the knee.' },
        { id: 'ring', label: 'Extracapsular arterial ring', text: 'Formed at the base of the neck by the two circumflex arteries, with gluteal contributions (trochanteric anastomosis). The retinacular arteries spring from it and pierce the capsule.' },
        { id: 'teres', label: 'Artery of the ligamentum teres', text: 'Acetabular branch of the obturator artery (sometimes the medial circumflex). Enters at the fovea. Important in the child, a minor and unreliable supply in the adult.' },
        { id: 'fracture', label: 'Intracapsular fracture of the neck', text: 'A subcapital or transcervical break tears the retinacular vessels, so the head depends on the small foveal artery. Result: avascular necrosis and non-union. Extracapsular (trochanteric) fractures spare the supply.' },
        { id: 'profunda', label: 'Profunda femoris', text: 'Arises from the lateral side of the femoral artery about 4 cm below the inguinal ligament. Parent of both circumflex arteries and the four perforators.' },
        { id: 'nutrient', label: 'Nutrient artery', text: 'Usually from the second perforating artery. Runs upwards in the shaft, away from the growing (knee) end, and adds a little blood to the neck from below.' }
      ],
      caption: 'Schematic front view of the right proximal femur. Every important vessel reaches the head by climbing the neck, so a fracture across the neck cuts the supply.' },

    { t: 'photo', title: 'Hip joint from the front',
      file: 'Gray342.png',
      caption: `The strong inverted Y is the <b>iliofemoral ligament of Bigelow</b>, running from the AIIS to the intertrochanteric line. Below and medial to it is the pubofemoral ligament. Between them the capsule is thin and the psoas bursa may communicate with the joint.`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of the right hip joint from the front showing the iliofemoral ligament' },

    { t: 'fig', title: 'Gluteal region: piriformis is the key',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Right gluteal region from behind, gluteus maximus removed</text>
<text x="700" y="48" text-anchor="end" class="t-s t-soft">medial ← → lateral</text>
<path d="M120 140 C200 50 470 45 585 100" class="f-none k-bone w6 rnd"/><text x="150" y="72" class="t-s t-soft">Iliac crest</text>
<polygon points="30,110 110,125 120,260 85,320 45,290" class="f-bone k-ink w2"/><text x="50" y="215" class="t-s">Sacrum</text>
<polygon points="72,300 100,288 182,368 160,384" class="f-grey k-ink w1 o50"/><text x="22" y="372" class="t-s t-soft">Sacrotuberous lig.</text>
<polygon points="120,243 120,266 212,300 218,286" class="f-grey k-ink w1 o50"/>
<rect x="562" y="285" width="62" height="110" class="f-bone k-ink w2"/>
<ellipse cx="592" cy="245" rx="40" ry="52" class="f-bone k-ink w2"/><text x="592" y="242" text-anchor="middle" class="t-s">Greater</text><text x="592" y="256" text-anchor="middle" class="t-s">trochanter</text>
<ellipse cx="190" cy="400" rx="44" ry="36" class="f-bone k-ink w2"/><text x="190" y="398" text-anchor="middle" class="t-s">Ischial</text><text x="190" y="412" text-anchor="middle" class="t-s">tuberosity</text>
<g data-hs="obtint"><polygon points="228,292 228,332 560,292 560,262" class="f-c k-muscle w2"/><text transform="translate(425,297) rotate(-6)" class="lbl t-s">Obt. internus + gemelli</text></g>
<g data-hs="quadfem"><polygon points="232,372 232,428 560,378 560,322" class="f-c k-muscle w2"/><text transform="translate(430,375) rotate(-8.5)" class="lbl t-s">Quadratus femoris</text></g>
<g data-hs="pirif"><polygon points="112,160 112,225 575,203 575,186" class="f-muscle k-ink w2"/><text x="440" y="171" class="lbl t-b">Piriformis (the key)</text></g>
<g data-hs="supglut"><path d="M300 170 C308 135 350 115 430 110" class="f-none k-nerve w4 rnd"/><path d="M311 171 C319 143 356 125 430 121" class="f-none k-art w2 rnd"/><text x="345" y="148" class="lbl">Superior gluteal n. &amp; vessels</text></g>
<g data-hs="pin"><path d="M240 218 C240 250 226 272 206 296" class="f-none k-nerve w4 rnd"/><path d="M206 296 L186 322" class="f-none k-nerve w4 rnd dot"/><circle cx="237" cy="255" r="9" class="f-white k-ink w2"/><text x="237" y="259" text-anchor="middle" class="t-s t-b">1</text><text x="440" y="438" class="lbl t-s">1  Pudendal n., internal pudendal</text><text x="440" y="452" class="lbl t-s">    vessels, n. to obturator internus</text></g>
<g data-hs="infglut"><path d="M318 215 C316 235 308 248 298 258 M298 258 L282 270 M298 258 L298 276 M298 258 L314 270" class="f-none k-nerve w3 rnd"/><circle cx="336" cy="244" r="9" class="f-white k-ink w2"/><text x="336" y="248" text-anchor="middle" class="t-s t-b">2</text><text x="440" y="470" class="lbl t-s">2  Inferior gluteal n. &amp; vessels</text></g>
<g data-hs="pcn"><path d="M362 213 C366 300 374 400 366 510" class="f-none k-nerve2 w3 rnd"/><circle cx="370" cy="452" r="9" class="f-white k-ink w2"/><text x="370" y="456" text-anchor="middle" class="t-s t-b">3</text><text x="440" y="488" class="lbl t-s">3  Posterior cutaneous n. of thigh</text></g>
<g data-hs="sciatic"><path d="M385 212 C392 300 405 400 400 510" class="f-none k-nerve w8 rnd"/><circle cx="403" cy="420" r="9" class="f-white k-ink w2"/><text x="403" y="424" text-anchor="middle" class="t-s t-b">4</text><text x="440" y="506" class="lbl t-s">4  Sciatic nerve (L4 to S3)</text></g>
<text x="440" y="420" class="t-s t-b">Below piriformis, medial → lateral:</text>
<g data-hs="safe"><circle cx="628" cy="165" r="24" class="f-d k-D w2 dash"/><text x="628" y="134" text-anchor="middle" class="lbl t-s">Safe i.m. site</text></g>
</svg>`,
      hotspots: [
        { id: 'pirif', label: 'Piriformis', text: 'Arises from the front of the sacrum (S2 to S4 segments), leaves through the greater sciatic foramen and inserts on the top of the greater trochanter. Nerve to piriformis S1, S2. Everything is described as above or below it.' },
        { id: 'supglut', label: 'Superior gluteal nerve and vessels', text: 'The only structures above piriformis. Nerve L4, L5, S1: gluteus medius, minimus and tensor fasciae latae. Damage gives a positive Trendelenburg sign.' },
        { id: 'pin', label: 'Pudendal nerve, internal pudendal vessels, nerve to obturator internus', text: 'Most medial. They cross the ischial spine and sacrospinous ligament and re-enter through the lesser sciatic foramen. Pudendal block: needle aimed at the ischial spine.' },
        { id: 'infglut', label: 'Inferior gluteal nerve and vessels', text: 'Nerve L5, S1, S2. The only supply of gluteus maximus. Injury: difficulty rising from a chair and climbing stairs, but level walking is nearly normal.' },
        { id: 'pcn', label: 'Posterior cutaneous nerve of thigh', text: 'S1, S2, S3. Runs down on the sciatic nerve deep to the fascia. Supplies the back of the thigh, the lower buttock and, by its perineal branch, part of the perineum.' },
        { id: 'sciatic', label: 'Sciatic nerve', text: 'Thickest nerve in the body, L4 to S3. Emerges below piriformis and descends midway between the greater trochanter and the ischial tuberosity. The nerve to quadratus femoris lies deep to it.' },
        { id: 'obtint', label: 'Obturator internus and the gemelli', text: 'The tendon leaves through the lesser sciatic foramen with a gemellus above and below. Nerve to obturator internus also supplies the superior gemellus. Part of the bed of the sciatic nerve.' },
        { id: 'quadfem', label: 'Quadratus femoris', text: 'From the ischial tuberosity to the quadrate tubercle. Its nerve (L4, L5, S1) also supplies the inferior gemellus and the hip joint. The cruciate anastomosis lies at its lower border.' },
        { id: 'safe', label: 'Upper outer quadrant', text: 'Injections go into gluteus medius here, well above and lateral to the sciatic nerve and away from the main superior gluteal trunk. The ventrogluteal site is safer still.' }
      ],
      caption: 'Posterior view of the right buttock with gluteus maximus removed. One nerve and one set of vessels pass above piriformis; everything else passes below.' },

    { t: 'table', title: 'Gluteal muscles and short rotators',
      head: ['Muscle', 'Nerve', 'Main action', 'Exam point'],
      rows: [
        ['Gluteus maximus', 'Inferior gluteal (L5, S1, S2)', 'Extends the hip, lateral rotation', 'Used in rising and climbing, not quiet walking. Three quarters inserts into the iliotibial tract'],
        ['Gluteus medius, minimus', 'Superior gluteal (L4, L5, S1)', 'Abduct and medially rotate', 'Hold the pelvis level when the opposite foot is off the ground'],
        ['Tensor fasciae latae', 'Superior gluteal', 'Tightens the iliotibial tract', 'Lies in front, still a gluteal nerve'],
        ['Piriformis', 'Nerve to piriformis (S1, S2)', 'Lateral rotation', 'Key landmark of the region'],
        ['Obturator internus, superior gemellus', 'Nerve to obturator internus (L5, S1, S2)', 'Lateral rotation', 'Tendon turns round the lesser sciatic notch'],
        ['Quadratus femoris, inferior gemellus', 'Nerve to quadratus femoris (L4, L5, S1)', 'Lateral rotation', 'Nerve runs deep to the sciatic']
      ] },

    { t: 'facts', title: 'Trendelenburg, the sciatic nerve and the needle',
      items: [
        `When you stand on the right leg, the <b>right</b> gluteus medius and minimus pull the pelvis down onto the right femur, so the left side of the pelvis stays up.`,
        `<mark>Trendelenburg sign</mark>: the pelvis drops on the <b>unsupported</b> side. The lesion is on the <b>stance</b> side: superior gluteal nerve palsy, dislocation of the hip, or a fractured neck that shortens the lever.`,
        `One side affected: lurching gait, the trunk leans to the weak side. Both sides: <mark>waddling gait</mark>.`,
        `<b>Sciatic nerve</b>: tibial part from anterior divisions of L4 to S3, common peroneal part from posterior divisions of L4 to S2. Surface marking: from midway between the PSIS and ischial tuberosity, through the midpoint between the tuberosity and greater trochanter.`,
        `Bed of the sciatic nerve from above down: body of the ischium, superior gemellus, obturator internus tendon, inferior gemellus, quadratus femoris, adductor magnus.`,
        `Its lateral side is the <b>safe side</b>: all muscular branches to the hamstrings leave from the medial side, except the nerve to the short head of biceps.`,
        `Common variation: the nerve divides high and the <mark>common peroneal part pierces piriformis</mark> or passes above it. Piriformis syndrome is buttock pain and sciatica from compression by the muscle.`,
        `Under cover of gluteus maximus: three bursae (trochanteric, ischial, gluteofemoral), three ligaments, the short rotators, origins of the hamstrings, and all the nerves and vessels of the region.`
      ] },

    { t: 'reveal', title: 'Which side is weak?',
      q: 'A man stands on his left leg and his right hip sinks. Which nerve is damaged, and on which side?',
      a: 'The left superior gluteal nerve (L4, L5, S1). The left abductors, on the stance side, cannot hold the pelvis, so the unsupported right side drops. An injection placed too far up and in is one cause.' },

    { t: 'facts', title: 'Hip joint and its bedside lines',
      items: [
        `Synovial <b>ball and socket</b> joint. The capsule covers the whole neck in front but only its medial half behind.`,
        `<b>Iliofemoral ligament (Bigelow)</b>: inverted Y, <mark>strongest ligament of the body</mark>, limits extension and lets you stand without muscle effort. <b>Pubofemoral</b> limits abduction. <b>Ischiofemoral</b> is the weakest and lies behind.`,
        `Position of greatest capacity, taken up in effusion: <b>flexion, abduction and lateral rotation</b>.`,
        `<b>Posterior dislocation</b> is the commonest, typically a dashboard injury with the hip flexed. The limb lies <mark>flexed, adducted and medially rotated</mark> and short; the <mark>sciatic nerve</mark> is at risk.`,
        `<b>Anterior dislocation</b>: abducted and laterally rotated; the femoral nerve and vessels are at risk. Central dislocation drives the head through the acetabulum.`,
        `Nerve supply follows <b>Hilton's law</b>: femoral (through the nerve to rectus femoris), obturator, nerve to quadratus femoris and superior gluteal.`,
        `<b>Nelaton's line</b> joins the ASIS to the ischial tuberosity; the tip of the greater trochanter normally lies on or below it. <b>Bryant's triangle</b> is drawn in the supine patient from the ASIS and the tip of the trochanter; its base shortens when the trochanter rides up.`,
        `<b>Shenton's line</b> is the smooth radiographic arch along the lower border of the superior pubic ramus and the medial side of the neck; it breaks in fracture or dislocation.`,
        `<b>Trochanteric anastomosis</b>: superior gluteal, medial and lateral circumflex femoral, often inferior gluteal; it feeds the head. <b>Cruciate anastomosis</b>: transverse branches of both circumflex arteries, inferior gluteal and the <mark>first perforating</mark> artery.`
      ] },

    { t: 'photo', title: 'A fracture outside the capsule',
      file: 'Cdm hip fracture 343.jpg',
      caption: `Radiograph of an <b>intertrochanteric</b> fracture: the break runs between the two trochanters, lateral to the attachment of the capsule. The retinacular vessels on the neck are spared, so these fractures unite well. Now imagine the line moved up to just below the head: that is the intracapsular fracture that kills the head.`,
      credit: 'Booyabazooka, CC BY-SA 3.0, via Wikimedia Commons',
      alt: 'Radiograph of the hip showing an intertrochanteric fracture of the femur' },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Femoral hernia', p: 'Passes through the femoral ring into the canal and bulges at the saphenous opening, below and lateral to the pubic tubercle. Commoner in females because of the wider pelvis. The ring is rigid on three sides, so it strangulates readily.' },
        { h: 'Fracture neck of femur and avascular necrosis', p: 'An intracapsular fracture in an elderly person tears the retinacular branches of the medial circumflex femoral artery. The foveal artery cannot keep the head alive, hence replacement of the head rather than fixation in displaced fractures.' },
        { h: 'Gluteal injection palsy', p: 'A needle in the lower medial quadrant can hit the sciatic nerve, most often its common peroneal fibres, giving foot drop. The upper outer quadrant lies clear of the nerve.' },
        { h: 'Posterior dislocation of the hip', p: 'The head leaves through the weak posterior capsule and comes to lie on the ilium beside the sciatic nerve. The short, flexed, adducted and medially rotated limb is the opposite of the short, laterally rotated limb of a neck fracture.' }
      ] }
  ],
  cards: [
    { q: 'Contents of the femoral triangle from lateral to medial?', a: 'Femoral nerve, artery, vein, canal with lymphatics (NAVEL).' },
    { q: 'Floor of the femoral triangle from lateral to medial?', a: 'Iliacus, psoas major, pectineus, adductor longus.' },
    { q: 'Which content of the femoral triangle lies outside the femoral sheath?', a: 'The femoral nerve.' },
    { q: 'Boundaries of the femoral ring?', a: 'Anterior inguinal ligament, medial lacunar ligament, posterior pectineal ligament, lateral femoral vein.' },
    { q: 'Position of the saphenous opening?', a: '4 cm below and lateral to the pubic tubercle.' },
    { q: 'Chief blood supply of the adult femoral head?', a: 'Retinacular branches of the medial circumflex femoral artery.' },
    { q: 'Root value of the femoral and obturator nerves?', a: 'Both L2, L3, L4: femoral posterior divisions, obturator anterior divisions.' },
    { q: 'Longest cutaneous nerve of the body?', a: 'Saphenous nerve, from the posterior division of the femoral nerve.' },
    { q: 'Muscles of the pes anserinus?', a: 'Sartorius, gracilis, semitendinosus.' },
    { q: 'Why is adductor magnus a hybrid muscle?', a: 'Adductor part by the obturator nerve, hamstring part by the tibial part of the sciatic.' },
    { q: 'Which nerve crosses the femoral artery in the adductor canal?', a: 'Saphenous nerve, from lateral to medial, in front of the artery.' },
    { q: 'The only structures passing above piriformis?', a: 'Superior gluteal nerve and vessels.' },
    { q: 'Nerve supply of gluteus maximus?', a: 'Inferior gluteal nerve, L5, S1, S2.' },
    { q: 'In a positive Trendelenburg sign, which side is the lesion?', a: 'The stance (supported) side; the pelvis drops on the opposite side.' },
    { q: 'Strongest ligament of the hip, and its shape?', a: 'Iliofemoral ligament of Bigelow, an inverted Y.' },
    { q: 'Attitude of the limb in posterior dislocation of the hip?', a: 'Flexed, adducted, medially rotated and shortened.' },
    { q: 'Insertion of the iliotibial tract?', a: `Gerdy's tubercle on the lateral condyle of the tibia.` },
    { q: 'Which perforating artery usually gives the nutrient artery of the femur?', a: 'The second perforating branch of profunda femoris.' }
  ],
  quiz: [
    { q: 'The femoral ring is bounded laterally by the:', opts: ['Femoral artery', 'Lacunar ligament', 'Femoral vein', 'Pectineal ligament'], ans: 2,
      why: 'The femoral vein, in the intermediate compartment of the sheath, is the lateral boundary. The lacunar ligament is medial and the pectineal ligament posterior.' },
    { q: 'All of the following lie inside the femoral sheath EXCEPT:', opts: ['Femoral nerve', 'Femoral artery', 'Femoral branch of the genitofemoral nerve', 'Lymph node of Cloquet'], ans: 0,
      why: 'The femoral nerve lies lateral to the sheath in the groove between iliacus and psoas. The genitofemoral branch travels with the artery in the lateral compartment.' },
    { q: 'A 70-year-old woman falls and has a subcapital fracture of the neck of the femur. The head is at risk of necrosis mainly because of damage to branches of the:', opts: ['Obturator artery', 'Medial circumflex femoral artery', 'Inferior gluteal artery', 'First perforating artery'], ans: 1,
      why: 'Retinacular arteries, chiefly from the medial circumflex femoral, climb the neck and are torn by an intracapsular fracture. The obturator contributes only the small artery of the ligamentum teres.' },
    { q: 'While releasing a strangulated femoral hernia the surgeon divides the lacunar ligament and meets brisk bleeding. The vessel injured is most likely the:', opts: ['Deep external pudendal artery', 'Inferior epigastric artery', 'Superficial epigastric artery', 'Abnormal obturator artery'], ans: 3,
      why: 'An abnormal obturator artery arising from the inferior epigastric may run along the free edge of the lacunar ligament and is cut when the ligament is divided.' },
    { q: 'The saphenous nerve leaves the adductor canal by:', opts: ['Passing through the adductor hiatus with the femoral artery', 'Piercing the fibrous roof of the canal', 'Passing between vastus medialis and rectus femoris', 'Piercing adductor magnus'], ans: 1,
      why: 'It crosses the artery from lateral to medial, pierces the roof and emerges between sartorius and gracilis. Only the femoral vessels go through the hiatus.' },
    { q: 'A patient walks with a lurch. When he stands on his right leg the left side of the pelvis drops. The nerve injured is the:', opts: ['Left superior gluteal', 'Right inferior gluteal', 'Right superior gluteal', 'Left obturator'], ans: 2,
      why: 'The abductors of the stance limb hold the pelvis level. Dropping of the left side means the right gluteus medius and minimus, supplied by the right superior gluteal nerve, have failed.' },
    { q: 'Which muscle is NOT supplied by the superior gluteal nerve?', opts: ['Gluteus medius', 'Gluteus minimus', 'Tensor fasciae latae', 'Piriformis'], ans: 3,
      why: 'Piriformis has its own nerve from S1 and S2. The superior gluteal nerve supplies the two smaller glutei and tensor fasciae latae.' },
    { q: 'After a dashboard injury the right lower limb is short, flexed, adducted and medially rotated. The nerve most likely to be injured is the:', opts: ['Sciatic', 'Femoral', 'Obturator', 'Superior gluteal'], ans: 0,
      why: 'This is the attitude of posterior dislocation of the hip. The head lies behind the acetabulum against the sciatic nerve.' },
    { q: 'A boy with a diseased hip complains only of pain in the knee. The nerve responsible for the referred pain is most often the:', opts: ['Femoral', 'Obturator', 'Sciatic', 'Lateral cutaneous nerve of thigh'], ans: 1,
      why: 'The obturator nerve supplies the hip by its anterior division and the knee by its posterior division, so hip pain is referred to the knee.' },
    { q: 'Regarding the femoral triangle, which statement is correct?', opts: ['Its lateral boundary is the lateral border of sartorius', 'Its medial boundary is the medial border of adductor longus', 'Its floor is formed medially by adductor magnus', 'The femoral vein is lateral to the artery at the base'], ans: 1,
      why: 'The medial border of adductor longus is the medial boundary, so the muscle lies in the floor. The lateral boundary is the medial border of sartorius and the vein is medial to the artery.' },
    { q: 'A woman has burning pain and numbness over the outer side of the thigh after wearing a tight belt. There is no weakness. The nerve is compressed:', opts: ['In the adductor canal', 'At the obturator canal', 'Under the inguinal ligament near the ASIS', 'Below piriformis'], ans: 2,
      why: 'Meralgia paraesthetica is entrapment of the lateral cutaneous nerve of the thigh (L2,3) where it passes behind or through the lateral end of the inguinal ligament. It is purely sensory.' },
    { q: 'Lymph from which of the following does NOT drain to the superficial inguinal nodes?', opts: ['Skin of the scrotum', 'Anal canal below the pectinate line', 'Testis', 'Skin of the gluteal region'], ans: 2,
      why: 'The testis drains along its vessels to the para-aortic nodes. The scrotal skin, lower anal canal and buttock drain to the superficial inguinal nodes.' },
    { q: 'Which structure passes through both the greater and the lesser sciatic foramen?', opts: ['Sciatic nerve', 'Inferior gluteal artery', 'Nerve to quadratus femoris', 'Pudendal nerve'], ans: 3,
      why: 'The pudendal nerve, internal pudendal vessels and nerve to obturator internus leave below piriformis, cross the ischial spine and re-enter through the lesser sciatic foramen.' },
    { q: 'The ligament of the hip joint that prevents the trunk from falling backwards in the erect posture is the:', opts: ['Iliofemoral', 'Ischiofemoral', 'Pubofemoral', 'Ligament of the head of the femur'], ans: 0,
      why: 'The line of weight falls behind the hip, tending to extend it. The iliofemoral ligament becomes taut in extension and resists this without muscular effort.' }
  ]
});
