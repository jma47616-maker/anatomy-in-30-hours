ANAT.lesson({
  id: 'h29',
  hour: 29,
  module: 'lowerlimb',
  title: 'Back of thigh, popliteal fossa, knee and leg',
  hook: 'A diamond behind the knee, two crossed ropes inside it and four muscle boxes below it. Almost every question on the knee and leg comes from those three pictures.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Picture the knee as a door hinge that also has to twist a little. A plain hinge would wobble, so the body ties it with two crossed ropes in the middle (the <b>cruciates</b>), a strap on each side (the <b>collaterals</b>) and two rubber washers that deepen the flat tibial table (the <b>menisci</b>). To stand without effort the hinge screws itself shut in full extension; a small muscle, popliteus, is the key that unscrews it.</p><p>Behind the hinge is a diamond-shaped cupboard, the <b>popliteal fossa</b>, where the nerve and vessels are stacked like shelves. Below it the leg is packed into four boxes, each with its own job and its own nerve. Hit the nerve that winds round the neck of the fibula and the foot drops. That is the whole hour.</p>` },

    { t: 'fig', title: 'Popliteal fossa: the diamond',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Right popliteal fossa from behind</text>
<text x="20" y="46" class="t-s t-soft">medial ← → lateral</text>
<polygon points="360,60 485,200 235,200" class="f-bone k-ink w1"/><text x="262" y="192" class="t-s">Femur</text>
<g data-hs="opl"><polygon points="235,200 485,200 530,250 494,290 226,290 190,250" class="f-b k-ink w1"/><text x="204" y="252" class="lbl t-s">Capsule + oblique</text><text x="204" y="266" class="lbl t-s">popliteal ligament</text></g>
<g data-hs="popliteus"><polygon points="226,290 494,290 360,440" class="f-c k-ink w1"/><text x="266" y="322" class="lbl t-s">Popliteus</text></g>
<g data-hs="semis"><polygon points="356,62 192,246 156,218 305,50" class="f-muscle k-ink w2"/><text x="18" y="120" class="lbl">Semimembranosus +</text><text x="18" y="136" class="lbl">semitendinosus</text></g>
<g data-hs="biceps"><polygon points="364,62 528,246 564,218 415,50" class="f-muscle k-ink w2"/><text x="585" y="170" class="lbl">Biceps femoris</text></g>
<g data-hs="medgast"><polygon points="190,256 354,440 354,505 250,505 150,300" class="f-muscle2 k-ink w2"/><text x="185" y="400" text-anchor="end" class="lbl">Medial head of</text><text x="185" y="416" text-anchor="end" class="lbl">gastrocnemius</text></g>
<g data-hs="latgast"><polygon points="530,256 366,440 366,505 470,505 570,300" class="f-muscle2 k-ink w2"/><text x="545" y="400" class="lbl">Lateral head of</text><text x="545" y="416" class="lbl t-s">gastrocnemius + plantaris</text></g>
<g data-hs="artery"><path d="M326 75 C326 200 380 300 392 438" class="f-none k-art w6 rnd"/><circle cx="381" cy="359" r="9" class="f-white k-ink w2"/><text x="381" y="363" text-anchor="middle" class="t-s t-b">3</text><text x="556" y="116" class="lbl t-s t-art">3  Popliteal artery (deepest)</text></g>
<g data-hs="vein"><path d="M354 75 C354 200 360 300 366 438" class="f-none k-vein w6 rnd"/><circle cx="355" cy="165" r="9" class="f-white k-ink w2"/><text x="355" y="169" text-anchor="middle" class="t-s t-b">2</text><text x="556" y="98" class="lbl t-s t-vein">2  Popliteal vein</text></g>
<g data-hs="tibial"><path d="M374 34 L374 66" class="f-none k-nerve w8 rnd"/><path d="M384 70 C384 200 348 300 336 438" class="f-none k-nerve w6 rnd"/><circle cx="383" cy="119" r="9" class="f-white k-ink w2"/><text x="383" y="123" text-anchor="middle" class="t-s t-b">1</text><text x="556" y="80" class="lbl t-s t-nerve">1  Tibial nerve</text></g>
<g data-hs="cpn"><path d="M374 66 C420 125 480 195 522 250 C535 268 548 280 558 292" class="f-none k-nerve2 w4 rnd"/><text x="584" y="296" class="lbl t-s">Common peroneal nerve</text></g>
<text x="556" y="62" class="t-s t-b">Superficial → deep:</text>
<text x="388" y="44" class="t-s t-soft">Sciatic nerve divides</text>
</svg>`,
      hotspots: [
        { id: 'semis', label: 'Semimembranosus and semitendinosus', text: 'Superomedial boundary. Semitendinosus is the cord you feel, lying on the fleshy semimembranosus. Both are true hamstrings supplied by the tibial part of the sciatic.' },
        { id: 'biceps', label: 'Biceps femoris', text: 'Superolateral boundary, inserting on the head of the fibula. The common peroneal nerve runs along its medial border and can be rolled against the fibula.' },
        { id: 'medgast', label: 'Medial head of gastrocnemius', text: 'Inferomedial boundary. The bursa between it and semimembranosus is the usual seat of a Baker cyst.' },
        { id: 'latgast', label: 'Lateral head of gastrocnemius and plantaris', text: 'Inferolateral boundary. A sesamoid bone, the fabella, may lie in the lateral head.' },
        { id: 'tibial', label: 'Tibial nerve', text: 'Most superficial of the three midline structures. Crosses behind the vessels from lateral to medial. Gives genicular branches, muscular branches and the sural nerve here.' },
        { id: 'vein', label: 'Popliteal vein', text: 'Always lies between the nerve and the artery. Receives the small saphenous vein, which pierces the roof of the fossa.' },
        { id: 'artery', label: 'Popliteal artery', text: 'Deepest structure, lying directly on the femur, capsule and popliteus. That is why its pulse is the hardest to feel and why it is torn in supracondylar fractures and knee dislocation.' },
        { id: 'cpn', label: 'Common peroneal nerve', text: 'L4 to S2. Follows the biceps tendon to the head of the fibula, then winds round the neck, where it divides into superficial and deep branches. Gives the lateral cutaneous nerve of the calf and the sural communicating nerve in the fossa.' },
        { id: 'opl', label: 'Capsule and oblique popliteal ligament', text: 'Middle part of the floor. The oblique popliteal ligament is an expansion of semimembranosus and is pierced by the middle genicular vessels and the genicular branch of the obturator nerve.' },
        { id: 'popliteus', label: 'Popliteus and its fascia', text: 'Lowest part of the floor. The popliteal artery ends at its lower border by dividing into the anterior and posterior tibial arteries.' }
      ],
      caption: 'Posterior view of the right knee. From the skin inwards the order is nerve, vein, artery, so the artery lies deepest, against the bone.' },

    { t: 'facts', title: 'Hamstrings and the back of the thigh',
      items: [
        `A true hamstring has four marks: origin from the <mark>ischial tuberosity</mark>, insertion below the knee, supply by the <mark>tibial part of the sciatic nerve</mark>, and action of extending the hip and flexing the knee.`,
        `True hamstrings: <b>semitendinosus, semimembranosus, long head of biceps femoris</b>, plus the ischial (hamstring) part of adductor magnus, which stops at the adductor tubercle.`,
        `The <b>short head of biceps</b> is not a hamstring: it arises from the linea aspera and is supplied by the <mark>common peroneal part</mark> of the sciatic. Biceps femoris is therefore a hybrid muscle.`,
        `Semimembranosus inserts into the groove on the back of the medial tibial condyle and sends three expansions: the <mark>oblique popliteal ligament</mark>, the fascia over popliteus, and a slip to the tibial collateral ligament.`,
        `With the knee semiflexed, semimembranosus and semitendinosus rotate the leg medially and biceps rotates it laterally.`,
        `The <b>sciatic nerve</b> descends on adductor magnus, crossed by the long head of biceps, and divides at the upper angle of the popliteal fossa. The level of division varies and may be as high as the pelvis.`,
        `The back of the thigh has no artery of its own: it is fed by the <b>perforating branches of profunda femoris</b>, which link the cruciate anastomosis above with the popliteal branches below.`
      ] },

    { t: 'facts', title: 'Popliteal vessels and things that swell',
      items: [
        `Roof of the fossa: skin, superficial fascia and the popliteal fascia, pierced by the <mark>small saphenous vein</mark> and the posterior cutaneous nerve of the thigh.`,
        `The popliteal artery runs from the <b>adductor hiatus to the lower border of popliteus</b>, where it ends as the anterior and posterior tibial arteries.`,
        `Five genicular branches: superior medial and lateral, inferior medial and lateral, and the <mark>middle genicular</mark>, which pierces the oblique popliteal ligament to supply the cruciate ligaments and synovial membrane.`,
        `<b>Anastomosis around the knee</b>: the genicular arteries join the descending genicular (femoral), the descending branch of the lateral circumflex femoral, the anterior and posterior tibial recurrent and the circumflex fibular arteries.`,
        `The popliteal pulse is felt with the knee flexed to relax the fascia, pressing forwards against the femur.`,
        `<b>Popliteal aneurysm</b>: the commonest peripheral aneurysm. It stretches the tibial nerve and compresses the vein, giving pain, oedema and a pulsatile swelling.`,
        `<b>Baker's cyst</b>: distension of the <mark>semimembranosus bursa</mark>, often communicating with the joint, presenting as a swelling on the medial side of the fossa that is tense in extension.`,
        `Popliteal lymph nodes lie beside the vessels and receive the lymph that travels with the small saphenous vein.`
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'A football player has an isolated injury to the short head of biceps femoris with its nerve. Is knee flexion lost, and which nerve was it?',
      a: 'No. The three true hamstrings still flex the knee through the tibial part of the sciatic. The short head is supplied by the common peroneal part, the only muscular branch that leaves the lateral side of the sciatic nerve in the thigh.' },

    { t: 'fig', title: 'Tibial plateau from above',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Upper surface of the right tibia</text>
<text x="300" y="66" text-anchor="middle" class="t-s t-soft">ANTERIOR</text><text x="300" y="428" text-anchor="middle" class="t-s t-soft">POSTERIOR</text>
<text x="20" y="244" class="t-s t-soft">medial</text><text x="536" y="330" class="t-s t-soft">lateral</text>
<ellipse cx="300" cy="240" rx="230" ry="165" class="f-bone k-ink w2"/>
<polygon points="282,248 290,228 298,248" class="f-bone2 k-ink w1"/><polygon points="304,248 312,228 320,248" class="f-bone2 k-ink w1"/>
<g data-hs="medmen"><path d="M282 110 C90 95 90 380 278 334 L281 300 C150 325 140 140 284 134 Z" class="f-b k-B w2"/><text x="212" y="236" text-anchor="middle" class="lbl">Medial meniscus</text><text x="212" y="252" text-anchor="middle" class="lbl t-s">(C-shaped, wider behind)</text></g>
<g data-hs="latmen"><path d="M322 188 C350 100 510 110 510 240 C510 370 350 380 322 290 L336 276 C366 325 470 325 470 240 C470 155 366 150 336 200 Z" class="f-d k-D w2"/><text x="405" y="236" text-anchor="middle" class="lbl">Lateral meniscus</text><text x="405" y="252" text-anchor="middle" class="lbl t-s">(nearly a ring)</text></g>
<g data-hs="a1"><circle cx="288" cy="122" r="10" class="f-white k-ink w2"/><text x="288" y="126" text-anchor="middle" class="t-s t-b">1</text><text x="540" y="132" class="lbl t-s">1  Ant. horn, medial meniscus</text></g>
<g data-hs="acl"><ellipse cx="300" cy="160" rx="17" ry="12" class="f-c k-ink w2"/><text x="300" y="164" text-anchor="middle" class="t-s t-b">2</text><text x="540" y="152" class="lbl t-s t-b">2  ACL</text></g>
<g data-hs="a3"><circle cx="328" cy="194" r="10" class="f-white k-ink w2"/><text x="328" y="198" text-anchor="middle" class="t-s t-b">3</text><text x="540" y="172" class="lbl t-s">3  Ant. horn, lateral meniscus</text></g>
<g data-hs="a4"><circle cx="328" cy="283" r="10" class="f-white k-ink w2"/><text x="328" y="287" text-anchor="middle" class="t-s t-b">4</text><text x="540" y="192" class="lbl t-s">4  Post. horn, lateral meniscus</text></g>
<g data-hs="a5"><circle cx="280" cy="317" r="10" class="f-white k-ink w2"/><text x="280" y="321" text-anchor="middle" class="t-s t-b">5</text><text x="540" y="212" class="lbl t-s">5  Post. horn, medial meniscus</text></g>
<g data-hs="pcl"><ellipse cx="300" cy="362" rx="17" ry="12" class="f-e k-ink w2"/><text x="300" y="366" text-anchor="middle" class="t-s t-b">6</text><text x="540" y="232" class="lbl t-s t-b">6  PCL</text></g>
<text x="540" y="110" class="t-s t-b">Front → back:</text>
</svg>`,
      hotspots: [
        { id: 'medmen', label: 'Medial meniscus', text: 'C-shaped (semicircular), larger, wider behind. Its edge is fixed to the capsule and the deep part of the tibial collateral ligament, so it cannot escape a twisting force and is torn far more often.' },
        { id: 'latmen', label: 'Lateral meniscus', text: 'Nearly circular with horns close together. Mobile: the popliteus tendon separates it from the fibular collateral ligament and pulls it back in flexion. Gives off the meniscofemoral ligaments.' },
        { id: 'a1', label: 'Anterior horn of the medial meniscus', text: 'Most anterior attachment on the intercondylar area. The transverse ligament joins it to the front of the lateral meniscus.' },
        { id: 'acl', label: 'Anterior cruciate ligament', text: 'From the anterior intercondylar area it runs upwards, backwards and laterally to the medial surface of the lateral femoral condyle. Stops the tibia sliding forwards; taut in extension.' },
        { id: 'a3', label: 'Anterior horn of the lateral meniscus', text: 'Attached just in front of the intercondylar eminence, behind and lateral to the ACL, with which it blends.' },
        { id: 'a4', label: 'Posterior horn of the lateral meniscus', text: 'Attached just behind the intercondylar eminence. Both horns of the lateral meniscus lie inside the two horns of the medial meniscus.' },
        { id: 'a5', label: 'Posterior horn of the medial meniscus', text: 'Attached between the posterior horn of the lateral meniscus and the PCL. The posterior horn is the part most often torn.' },
        { id: 'pcl', label: 'Posterior cruciate ligament', text: 'From the posterior intercondylar area it runs upwards, forwards and medially to the lateral surface of the medial femoral condyle. Stronger and shorter; stops the tibia sliding backwards; taut in flexion.' }
      ],
      caption: 'Right tibia seen from above, front at the top. The medial meniscus brackets everything: its two horns are the first and the fifth attachments, with the PCL last.' },

    { t: 'photo', title: 'The crossed ropes, front view',
      file: 'Gray347.png',
      caption: `The knee is flexed and the patella removed. The <b>anterior cruciate</b> passes up and laterally to the lateral condyle; the <b>posterior cruciate</b> is the thicker band behind it going to the medial condyle. Note the transverse ligament joining the front of the two menisci.`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of the right knee joint from the front showing the cruciate ligaments and menisci' },

    { t: 'table', title: 'ACL versus PCL',
      head: ['Feature', 'Anterior cruciate', 'Posterior cruciate'],
      rows: [
        ['Named by', 'Anterior tibial attachment', 'Posterior tibial attachment'],
        ['Direction', 'Upwards, backwards, laterally', 'Upwards, forwards, medially'],
        ['Femoral attachment', 'Medial surface of the lateral condyle', 'Lateral surface of the medial condyle'],
        ['Prevents', 'Anterior displacement of the tibia, hyperextension', 'Posterior displacement of the tibia'],
        ['Taut in', 'Extension', 'Flexion'],
        ['Strength', 'Weaker, torn more often', 'Stronger; main stabiliser when walking downhill on a flexed knee'],
        ['Tests', 'Anterior drawer, Lachman (most sensitive)', 'Posterior drawer, posterior sag'],
        ['Both', 'Intracapsular but extrasynovial; blood from the middle genicular artery', 'Same']
      ] },

    { t: 'facts', title: 'Menisci, ligaments, bursae',
      items: [
        `The knee is the <b>largest synovial joint</b>: a compound joint with two condylar (modified hinge) femorotibial parts and a <mark>saddle</mark> patellofemoral part. The capsule is deficient in front, where the patella and quadriceps tendon replace it.`,
        `Menisci are fibrocartilage, wedge-shaped, vascular only at the periphery. <b>Coronary ligaments</b> tie their edges to the tibia.`,
        `<b>Meniscofemoral ligaments</b> run from the posterior horn of the lateral meniscus to the medial femoral condyle: <mark>Humphrey in front of the PCL, Wrisberg behind it</mark>.`,
        `<b>Tibial collateral ligament</b>: broad flat band, attached to the medial meniscus, crossed by the pes anserinus. <b>Fibular collateral ligament</b>: a round cord to the head of the fibula, free of the capsule and the meniscus, with the popliteus tendon deep to it.`,
        `<mark>Unhappy triad</mark>: a blow on the lateral side of the planted knee tears the tibial collateral ligament, the medial meniscus and the ACL.`,
        `<b>Ligamentum patellae</b> is the continuation of the quadriceps tendon from the apex of the patella to the tibial tuberosity; it is tapped for the knee jerk.`,
        `Bursae: the <mark>suprapatellar</mark> always communicates with the joint. <b>Prepatellar</b> bursitis is housemaid's knee; <b>subcutaneous infrapatellar</b> bursitis is clergyman's knee. The anserine bursa lies under the pes anserinus; the semimembranosus bursa becomes a Baker cyst.`,
        `Ligaments regarded as <b>degenerated tendons</b>: tibial collateral (adductor magnus), fibular collateral (peroneus longus), oblique popliteal (semimembranosus), sacrotuberous (long head of biceps femoris), sacrospinous (coccygeus).`,
        `Nerve supply: femoral (through the nerves to the vasti), tibial and common peroneal genicular branches, and the posterior division of the obturator.`
      ] },

    { t: 'steps', title: 'Locking and unlocking the knee',
      items: [
        { h: 'Why lock at all', p: 'In full extension the joint becomes a rigid pillar so you can stand with almost no quadriceps effort.' },
        { h: 'The medial condyle is longer', p: 'The lateral femoral condyle runs out of articular surface first. The medial condyle still has some left, so the femur must swivel to use it up.' },
        { h: 'Locking', p: 'During the last 30 degrees of extension the femur rotates medially on the fixed tibia (or the tibia rotates laterally if the foot is free). The movement is produced by quadriceps, chiefly vastus medialis. All the main ligaments become taut.' },
        { h: 'Unlocking', p: 'Popliteus begins flexion by rotating the femur laterally on the fixed tibia (or the tibia medially on the femur). It also pulls the lateral meniscus backwards out of the way.' },
        { h: 'Popliteus in one line', p: 'Arises inside the capsule from the lateral femoral condyle, inserts above the soleal line, supplied by the tibial nerve: the key that unlocks the knee.' }
      ] },

    { t: 'photo', title: 'A torn ACL on MRI',
      file: 'MRT VKB-Riss PDW.jpg',
      caption: `MRI of a knee with a ruptured anterior cruciate ligament. A normal ACL is a dark, straight band running from the front of the tibial plateau up and back to the femur; here that band is interrupted and replaced by bright signal. The injury follows a twist on a planted foot.`,
      credit: 'Hellerhoff, CC BY-SA 3.0, via Wikimedia Commons',
      alt: 'Proton density weighted MRI of the knee showing rupture of the anterior cruciate ligament' },

    { t: 'fig', title: 'Four boxes of the leg',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Cross-section, middle of the right leg</text>
<text x="330" y="62" text-anchor="middle" class="t-s t-soft">ANTERIOR</text><text x="20" y="150" class="t-s t-soft">medial</text><text x="640" y="150" class="t-s t-soft">lateral</text>
<ellipse cx="330" cy="250" rx="232" ry="178" class="f-fat k-ink w2"/>
<ellipse cx="330" cy="250" rx="210" ry="158" class="f-white k-ink w2"/>
<g data-hs="ant"><path d="M245 106 L280 205 L456 238 L488 222 L517 178 A210 158 0 0 0 245 106 Z" class="f-b k-ink w2"/><text x="340" y="140" class="lbl t-b">ANTERIOR</text><text x="340" y="156" class="lbl t-s">TA, EHL, EDL, peroneus tertius</text></g>
<g data-hs="lat"><path d="M517 178 L488 222 L484 262 L530 298 A210 158 0 0 0 517 178 Z" class="f-d k-ink w2"/><line x1="576" y1="218" x2="530" y2="222" class="lead"/><text x="580" y="215" class="lbl t-b">LATERAL</text><text x="580" y="231" class="lbl t-s">Peroneus longus, brevis</text></g>
<g data-hs="deep"><path d="M170 180 L280 205 L456 238 L482 262 C420 340 200 330 172 184 Z" class="f-e k-ink w2"/><text x="238" y="238" class="lbl t-b">DEEP POSTERIOR</text><text x="238" y="254" class="lbl t-s">TP, FDL, FHL, popliteus</text></g>
<g data-hs="sup"><path d="M172 184 C200 330 420 340 482 262 L530 298 A210 158 0 1 1 143 178 L170 180 Z" class="f-c k-ink w2"/><text x="240" y="366" class="lbl t-b">SUPERFICIAL POSTERIOR</text><text x="240" y="382" class="lbl t-s">Gastrocnemius, soleus, plantaris</text></g>
<polygon points="245,106 170,180 280,205" class="f-bone k-ink w2"/><text x="232" y="170" text-anchor="middle" class="t-s">Tibia</text>
<polygon points="452,236 492,218 486,266" class="f-bone k-ink w2"/><line x1="584" y1="296" x2="486" y2="246" class="lead"/><text x="588" y="300" class="t-s">Fibula</text>
<line x1="280" y1="205" x2="454" y2="237" class="f-none k-ink w3"/>
<g data-hs="antb"><circle cx="336" cy="198" r="7" class="f-art k-ink w1"/><circle cx="353" cy="203" r="6" class="f-nerve k-ink w1"/><text x="372" y="190" class="lbl t-s">Deep peroneal n. +</text><text x="372" y="204" class="lbl t-s">anterior tibial a.</text></g>
<g data-hs="spn"><circle cx="512" cy="240" r="7" class="f-nerve k-ink w1"/><line x1="576" y1="258" x2="520" y2="242" class="lead"/><text x="580" y="262" class="lbl t-s">Superficial peroneal n.</text></g>
<g data-hs="postb"><circle cx="300" cy="284" r="7" class="f-art k-ink w1"/><circle cx="317" cy="287" r="6" class="f-nerve k-ink w1"/><line x1="300" y1="318" x2="306" y2="294" class="lead"/><text x="232" y="330" class="lbl t-s">Tibial n. + posterior tibial a.</text></g>
<g data-hs="pera"><circle cx="446" cy="264" r="6" class="f-art k-ink w1"/><text x="372" y="280" class="lbl t-s">Peroneal a.</text></g>
<g data-hs="gsv"><circle cx="109" cy="258" r="8" class="f-vein k-ink w1"/><circle cx="111" cy="240" r="4" class="f-nerve k-ink w1"/><line x1="62" y1="332" x2="106" y2="268" class="lead"/><text x="8" y="346" class="lbl t-s">Great saphenous v.</text><text x="8" y="360" class="lbl t-s">+ saphenous n.</text></g>
<g data-hs="ssv"><circle cx="330" cy="418" r="7" class="f-vein k-ink w1"/><circle cx="346" cy="417" r="4" class="f-nerve k-ink w1"/><line x1="398" y1="431" x2="352" y2="420" class="lead"/><text x="402" y="436" class="lbl t-s">Small saphenous v. + sural n.</text></g>
</svg>`,
      hotspots: [
        { id: 'ant', label: 'Anterior compartment', text: 'Tibialis anterior, extensor hallucis longus, extensor digitorum longus, peroneus tertius. Dorsiflexors of the ankle and extensors of the toes. Deep peroneal nerve, anterior tibial artery. Tight, unyielding walls: the classic site of compartment syndrome.' },
        { id: 'lat', label: 'Lateral compartment', text: 'Peroneus longus and brevis, the evertors. Superficial peroneal nerve. It has no artery of its own: blood comes from perforating branches of the peroneal artery.' },
        { id: 'deep', label: 'Deep posterior compartment', text: 'Tibialis posterior (deepest, on the interosseous membrane), flexor digitorum longus on the tibial side, flexor hallucis longus on the fibular side, and popliteus above. Tibial nerve.' },
        { id: 'sup', label: 'Superficial posterior compartment', text: 'Gastrocnemius, soleus and plantaris, joining as the tendo calcaneus. Plantar flexors, tibial nerve. Soleus with its venous sinuses is the peripheral heart.' },
        { id: 'antb', label: 'Deep peroneal nerve and anterior tibial artery', text: 'Lie on the front of the interosseous membrane. The nerve supplies the compartment and the skin of the first web space only.' },
        { id: 'spn', label: 'Superficial peroneal nerve', text: 'Supplies both peronei, then pierces the deep fascia in the lower third of the leg to supply most of the dorsum of the foot.' },
        { id: 'postb', label: 'Tibial nerve and posterior tibial artery', text: 'Run on tibialis posterior under the deep transverse fascia that separates the two posterior groups. The artery gives the largest nutrient artery in the body, to the tibia.' },
        { id: 'pera', label: 'Peroneal (fibular) artery', text: 'Largest branch of the posterior tibial artery. Runs beside the fibula under flexor hallucis longus, feeds the lateral compartment and gives the nutrient artery to the fibula.' },
        { id: 'gsv', label: 'Great saphenous vein and saphenous nerve', text: 'Superficial, on the medial side. The medial surface of the tibia beside them is subcutaneous, which is why tibial fractures are so often open.' },
        { id: 'ssv', label: 'Small saphenous vein and sural nerve', text: 'Superficial in the midline of the calf. The sural nerve (tibial with a communicating peroneal branch) is the usual donor for nerve grafts.' }
      ],
      caption: 'Transverse section of the right leg seen from above. The tibia, fibula, interosseous membrane and two septa from the fibula divide the leg into its boxes.' },

    { t: 'table', title: 'Leg compartments at a glance',
      head: ['Compartment', 'Muscles', 'Nerve', 'Artery', 'Action'],
      rows: [
        ['Anterior', 'Tibialis anterior, EHL, EDL, peroneus tertius', 'Deep peroneal', 'Anterior tibial', 'Dorsiflexion, toe extension'],
        ['Lateral', 'Peroneus longus, brevis', 'Superficial peroneal', 'Branches of the peroneal', 'Eversion'],
        ['Superficial posterior', 'Gastrocnemius, soleus, plantaris', 'Tibial', 'Posterior tibial', 'Plantar flexion'],
        ['Deep posterior', 'Popliteus, FDL, FHL, tibialis posterior', 'Tibial', 'Posterior tibial, peroneal', 'Toe flexion, inversion']
      ] },

    { t: 'fig', title: 'Tendons around the ankle',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Section through the right ankle, from above</text>
<text x="20" y="50" class="t-s t-soft">anterior is up, medial is left</text>
<path d="M262 165 H402 Q432 165 432 195 V262 Q432 292 402 292 H258 C235 300 205 280 205 240 C205 200 225 170 262 165 Z" class="f-bone k-ink w2"/>
<text x="345" y="234" text-anchor="middle" class="t-s">Tibia</text><text x="250" y="226" text-anchor="middle" class="t-s t-soft">Medial</text><text x="250" y="239" text-anchor="middle" class="t-s t-soft">malleolus</text>
<ellipse cx="476" cy="262" rx="32" ry="38" class="f-bone k-ink w2"/><text x="476" y="258" text-anchor="middle" class="t-s t-soft">Lateral</text><text x="476" y="271" text-anchor="middle" class="t-s t-soft">malleolus</text>
<g data-hs="ta"><ellipse cx="262" cy="138" rx="15" ry="11" class="f-a k-ink w2"/><text x="250" y="114" text-anchor="end" class="lbl">Tibialis anterior</text></g>
<g data-hs="ehl"><ellipse cx="308" cy="132" rx="11" ry="9" class="f-a k-ink w2"/><line x1="300" y1="96" x2="306" y2="122" class="lead"/><text x="335" y="92" text-anchor="end" class="lbl">Ext. hallucis longus</text></g>
<g data-hs="antb"><circle cx="343" cy="130" r="7" class="f-art k-ink w1"/><circle cx="362" cy="130" r="6" class="f-nerve k-ink w1"/><line x1="352" y1="76" x2="352" y2="121" class="lead"/><text x="345" y="70" class="lbl">Anterior tibial a. + deep peroneal n.</text></g>
<g data-hs="edl"><ellipse cx="404" cy="134" rx="20" ry="9" class="f-a k-ink w2"/><ellipse cx="444" cy="142" rx="9" ry="7" class="f-a k-ink w2"/><text x="388" y="114" class="lbl">Ext. digitorum longus + peroneus tertius</text></g>
<g data-hs="tp"><ellipse cx="222" cy="318" rx="13" ry="10" class="f-c k-ink w2"/><text x="200" y="322" text-anchor="end" class="lbl">Tibialis posterior</text></g>
<g data-hs="fdl"><ellipse cx="240" cy="345" rx="11" ry="9" class="f-c k-ink w2"/><text x="220" y="350" text-anchor="end" class="lbl">Flexor digitorum longus</text></g>
<g data-hs="postb"><circle cx="262" cy="366" r="7" class="f-art k-ink w1"/><circle cx="282" cy="380" r="7" class="f-nerve k-ink w1"/><text x="264" y="408" text-anchor="end" class="lbl">Posterior tibial a. + tibial n.</text></g>
<g data-hs="fhl"><ellipse cx="318" cy="385" rx="13" ry="10" class="f-c k-ink w2"/><text x="338" y="390" class="lbl">Flexor hallucis longus</text></g>
<g data-hs="per"><ellipse cx="492" cy="312" rx="11" ry="8" class="f-d k-ink w2"/><ellipse cx="500" cy="333" rx="12" ry="9" class="f-d k-ink w2"/><text x="522" y="316" class="lbl">Peroneus brevis (in front)</text><text x="522" y="338" class="lbl">Peroneus longus (behind)</text></g>
<g data-hs="tc"><ellipse cx="372" cy="455" rx="42" ry="15" class="f-grey k-ink w2"/><text x="424" y="460" class="lbl">Tendo calcaneus</text></g>
<text x="20" y="490" class="t-s t-soft">Front: read medial to lateral. Medial side: read from front to back.</text>
</svg>`,
      hotspots: [
        { id: 'ta', label: 'Tibialis anterior', text: 'Most medial tendon at the front, the first structure under the extensor retinaculum. Dorsiflexes and inverts. Deep peroneal nerve, L4.' },
        { id: 'ehl', label: 'Extensor hallucis longus', text: 'Second from the medial side. Its tendon is the guide to the dorsalis pedis pulse, which lies just lateral to it. Tests L5.' },
        { id: 'antb', label: 'Anterior tibial artery and deep peroneal nerve', text: 'Lie between extensor hallucis longus and extensor digitorum longus, midway between the malleoli, where the artery becomes the dorsalis pedis.' },
        { id: 'edl', label: 'Extensor digitorum longus and peroneus tertius', text: 'Most lateral at the front, sharing a synovial sheath. Peroneus tertius is the detached lateral part of the extensor, inserted on the fifth metatarsal.' },
        { id: 'tp', label: 'Tibialis posterior', text: 'Immediately behind the medial malleolus, the most anterior structure under the flexor retinaculum. Chief invertor and support of the medial arch.' },
        { id: 'fdl', label: 'Flexor digitorum longus', text: 'Second tendon behind the medial malleolus. It has crossed tibialis posterior in the leg and will cross flexor hallucis longus in the sole.' },
        { id: 'postb', label: 'Posterior tibial artery and tibial nerve', text: 'Artery in front, nerve behind. Pulse: midway between the medial malleolus and the tendo calcaneus. The nerve is compressed here in tarsal tunnel syndrome.' },
        { id: 'fhl', label: 'Flexor hallucis longus', text: 'Most posterior and lateral in the tunnel. Grooves the back of the talus and then the under surface of the sustentaculum tali.' },
        { id: 'per', label: 'Peroneal tendons', text: 'Behind the lateral malleolus in a common sheath under the superior peroneal retinaculum, brevis in contact with the bone. Superficial peroneal nerve.' },
        { id: 'tc', label: 'Tendo calcaneus (Achilles)', text: 'Thickest and strongest tendon, inserted on the middle of the posterior surface of the calcaneus. Ankle jerk S1, S2. Ruptures about 5 cm above its insertion.' }
      ],
      caption: 'Transverse section just above the right ankle joint. The two mnemonics simply read this picture: across the front, and backwards behind the medial malleolus.' },

    { t: 'mnemonic', title: 'Two retinacula, two sentences',
      text: 'Tom Has A Nice Dog Peter. Tom, Dick And Nervous Harry.',
      expand: `<p><b>Under the extensor retinaculum, medial to lateral:</b> <b>T</b>ibialis anterior, extensor <b>H</b>allucis longus, anterior tibial <b>A</b>rtery, deep peroneal <b>N</b>erve, extensor <b>D</b>igitorum longus, <b>P</b>eroneus tertius.</p><p><b>Under the flexor retinaculum, front to back:</b> <b>T</b>ibialis posterior, flexor <b>D</b>igitorum longus, posterior tibial <b>A</b>rtery (with veins), tibial <b>N</b>erve, flexor <b>H</b>allucis longus.</p>` },

    { t: 'table', title: 'Nerve injuries below the knee',
      head: ['Nerve', 'Motor loss', 'Sensory loss', 'Picture'],
      rows: [
        ['Common peroneal (L4 to S2)', 'Dorsiflexion and eversion', 'Lateral leg and dorsum of the foot', 'Foot drop, foot plantar flexed and inverted, high-stepping gait'],
        ['Deep peroneal', 'Dorsiflexion, toe extension', 'First web space only', 'Foot drop, eversion spared'],
        ['Superficial peroneal', 'Eversion', 'Lower lateral leg and most of the dorsum', 'Foot inverted, no foot drop'],
        ['Tibial', 'Plantar flexion, toe flexion, intrinsic muscles', 'Sole of the foot', 'Calcaneovalgus foot, cannot stand on tiptoe, lost ankle jerk'],
        ['Tibial in the tarsal tunnel', 'Intrinsic muscles of the sole', 'Sole, sparing the heel at times', 'Burning sole, worse at night']
      ] },

    { t: 'reveal', title: 'One nerve, one bone',
      q: 'A plaster cast is applied tightly below the knee. A week later the patient cannot lift the foot and has numbness on the dorsum. Where exactly was the pressure?',
      a: 'On the common peroneal nerve where it winds round the lateral side of the neck of the fibula, covered only by skin and fascia. It is the most commonly injured nerve of the lower limb.' },

    { t: 'photo', title: 'Foot drop',
      file: 'Foot drop.jpg',
      caption: `The patient is asked to lift both feet. One foot stays hanging because the dorsiflexors of the anterior compartment are paralysed. To clear the toes while walking the knee must be lifted high and the foot slaps down: the <b>high-stepping gait</b> of common peroneal palsy.`,
      credit: 'Pagemaker787, CC BY-SA 4.0, via Wikimedia Commons',
      alt: 'Photograph of a patient with right foot drop unable to dorsiflex the foot' },

    { t: 'facts', title: 'Bones, calf, dermatomes and reflexes',
      items: [
        `The <b>fibula violates the law of ossification</b>: its lower end ossifies first and also fuses first, although the upper end is the growing end. It bears no weight but anchors muscles and forms the lateral malleolus.`,
        `Tibia: the tuberosity takes the ligamentum patellae, the soleal line gives origin to soleus, and the medial surface is subcutaneous. Gerdy's tubercle on the lateral condyle takes the iliotibial tract.`,
        `<b>Soleus</b> is the <mark>peripheral heart</mark>: a multipennate postural muscle whose venous sinuses are emptied by each contraction. Gastrocnemius crosses the knee and gives the push for running and jumping.`,
        `<b>Plantaris</b> has a small belly and a long thin tendon, easily mistaken for a nerve, and is used as a tendon graft.`,
        `Dermatomes: <mark>L3 front of the knee, L4 medial leg and medial malleolus, L5 dorsum of the foot and great toe, S1 lateral foot, little toe and sole, S2 back of the thigh</mark>.`,
        `Myotomes: hip flexion L2,3; knee extension L3,4; dorsiflexion L4,5; great toe extension L5; knee flexion L5,S1; plantar flexion S1,2.`,
        `Reflexes: <b>knee jerk L2 to L4</b> (femoral nerve), <b>ankle jerk S1, S2</b> (tibial nerve).`,
        `A disc prolapse at L4/5 usually catches the L5 root: weak extension of the great toe and numbness over the dorsum. At L5/S1 it catches S1: lost ankle jerk and numbness of the lateral foot.`
      ] },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Anterior compartment syndrome', p: 'Swelling inside the rigid anterior box after a fracture or heavy exercise compresses the deep peroneal nerve and anterior tibial vessels. Pain on passive plantar flexion of the toes comes first; numbness of the first web space follows. Treatment is fasciotomy.' },
        { h: 'Meniscal tear', p: 'Rotation on a flexed, weight-bearing knee traps the fixed medial meniscus between the condyles. A bucket-handle fragment can lodge in the joint and block full extension: true locking of the knee.' },
        { h: 'ACL rupture', p: 'Sudden twist or hyperextension, often with a pop and a rapid haemarthrosis because the ligament has its own vessels. The tibia can be drawn forwards on the femur; the Lachman test at 20 to 30 degrees of flexion is the most sensitive.' },
        { h: 'Tarsal tunnel syndrome', p: 'The tibial nerve is compressed under the flexor retinaculum between the medial malleolus and the calcaneus. Burning pain and tingling in the sole, reproduced by tapping behind the malleolus.' }
      ] }
  ],
  cards: [
    { q: 'Contents of the popliteal fossa from superficial to deep?', a: 'Tibial nerve, popliteal vein, popliteal artery.' },
    { q: 'Which head of biceps femoris is not a hamstring, and what is its nerve?', a: 'Short head; common peroneal part of the sciatic nerve.' },
    { q: 'Which artery supplies the cruciate ligaments?', a: 'Middle genicular artery, a branch of the popliteal.' },
    { q: 'Femoral attachment of the ACL?', a: 'Medial surface of the lateral femoral condyle.' },
    { q: 'Which cruciate ligament is taut in flexion?', a: 'Posterior cruciate ligament.' },
    { q: 'Which muscle unlocks the knee?', a: 'Popliteus, by laterally rotating the femur on the fixed tibia.' },
    { q: 'Why is the medial meniscus torn more often?', a: 'It is fixed to the tibial collateral ligament and capsule, so it is less mobile.' },
    { q: 'Meniscofemoral ligament in front of the PCL?', a: 'Ligament of Humphrey (Wrisberg lies behind).' },
    { q: 'Components of the unhappy triad?', a: 'Tibial collateral ligament, medial meniscus, anterior cruciate ligament.' },
    { q: 'Which bursa always communicates with the knee joint?', a: 'Suprapatellar bursa.' },
    { q: 'Housemaid\'s knee is inflammation of which bursa?', a: 'Prepatellar bursa.' },
    { q: 'Most commonly injured nerve in the lower limb, and where?', a: 'Common peroneal nerve at the neck of the fibula.' },
    { q: 'Skin supplied by the deep peroneal nerve?', a: 'First web space of the foot.' },
    { q: 'Structures behind the medial malleolus from front to back?', a: 'Tibialis posterior, flexor digitorum longus, posterior tibial artery, tibial nerve, flexor hallucis longus.' },
    { q: 'Which muscle is called the peripheral heart?', a: 'Soleus.' },
    { q: 'Root value of the ankle jerk?', a: 'S1, S2.' },
    { q: 'Baker\'s cyst arises from which bursa?', a: 'Semimembranosus bursa, between semimembranosus and the medial head of gastrocnemius.' },
    { q: 'Dermatome of the great toe?', a: 'L5.' }
  ],
  quiz: [
    { q: 'The deepest structure in the popliteal fossa is the:', opts: ['Tibial nerve', 'Popliteal vein', 'Common peroneal nerve', 'Popliteal artery'], ans: 3,
      why: 'From superficial to deep the order is tibial nerve, popliteal vein, popliteal artery. The artery lies on the floor, which is why its pulse is difficult to feel.' },
    { q: 'The anterior cruciate ligament is attached to the femur on the:', opts: ['Medial surface of the lateral condyle', 'Lateral surface of the medial condyle', 'Lateral surface of the lateral condyle', 'Intercondylar line'], ans: 0,
      why: 'The ACL runs upwards, backwards and laterally to the posterior part of the medial surface of the lateral femoral condyle. The lateral surface of the medial condyle takes the PCL.' },
    { q: 'Unlocking of the knee joint from full extension is brought about by:', opts: ['Vastus medialis', 'Popliteus', 'Biceps femoris', 'Gastrocnemius'], ans: 1,
      why: 'Popliteus laterally rotates the femur on the fixed tibia to begin flexion. Locking is produced by quadriceps in the final phase of extension.' },
    { q: 'All of the following are true hamstring muscles EXCEPT:', opts: ['Semitendinosus', 'Semimembranosus', 'Short head of biceps femoris', 'Ischial part of adductor magnus'], ans: 2,
      why: 'The short head arises from the linea aspera and is supplied by the common peroneal part of the sciatic nerve, so it fails two of the four criteria.' },
    { q: 'A footballer is struck on the lateral side of the knee while the foot is planted. Which combination of structures is classically injured?', opts: ['Fibular collateral ligament, lateral meniscus, PCL', 'Tibial collateral ligament, lateral meniscus, PCL', 'Fibular collateral ligament, medial meniscus, ACL', 'Tibial collateral ligament, medial meniscus, ACL'], ans: 3,
      why: 'A valgus force opens the medial side: the tibial collateral ligament tears, takes the attached medial meniscus with it, and the ACL follows. This is the unhappy triad.' },
    { q: 'After a fracture of the neck of the fibula a patient has foot drop. Sensation is most likely to be lost over the:', opts: ['Sole of the foot', 'Dorsum of the foot and lateral side of the leg', 'Medial side of the leg', 'Heel'], ans: 1,
      why: 'The common peroneal nerve supplies the anterolateral leg and the dorsum of the foot through its two terminal branches. The medial leg is saphenous and the sole is tibial.' },
    { q: 'Which structure passes deep to the flexor retinaculum immediately behind the medial malleolus?', opts: ['Tibialis posterior', 'Flexor hallucis longus', 'Tibial nerve', 'Flexor digitorum longus'], ans: 0,
      why: 'From front to back: tibialis posterior, flexor digitorum longus, posterior tibial artery, tibial nerve, flexor hallucis longus.' },
    { q: 'A patient can evert the foot normally but cannot dorsiflex it, and has numbness confined to the cleft between the first and second toes. The nerve involved is the:', opts: ['Common peroneal', 'Superficial peroneal', 'Deep peroneal', 'Sural'], ans: 2,
      why: 'The deep peroneal nerve supplies the anterior compartment and only the first web space. Preserved eversion shows the superficial peroneal nerve is intact, so the lesion is below the division.' },
    { q: 'The oblique popliteal ligament is an expansion from the tendon of:', opts: ['Popliteus', 'Semimembranosus', 'Biceps femoris', 'Semitendinosus'], ans: 1,
      why: 'It runs upwards and laterally from the semimembranosus insertion across the back of the capsule and is pierced by the middle genicular vessels.' },
    { q: 'Regarding the menisci of the knee, which statement is FALSE?', opts: ['The medial meniscus is C-shaped', 'The lateral meniscus is attached to the fibular collateral ligament', 'The popliteus tendon is related to the lateral meniscus', 'The medial meniscus is injured more often'], ans: 1,
      why: 'The lateral meniscus is separated from the fibular collateral ligament by the popliteus tendon, which keeps it mobile. It is the medial meniscus that is tied to its collateral ligament.' },
    { q: 'Inability to stand on tiptoe with loss of sensation over the sole follows injury to the:', opts: ['Tibial nerve', 'Deep peroneal nerve', 'Superficial peroneal nerve', 'Saphenous nerve'], ans: 0,
      why: 'The tibial nerve supplies all plantar flexors and, through the plantar nerves, the skin of the sole. The unopposed dorsiflexors and evertors pull the foot into calcaneovalgus.' },
    { q: 'A carpet layer has a painful swelling in front of the patella. The bursa inflamed is the:', opts: ['Suprapatellar', 'Subcutaneous infrapatellar', 'Prepatellar', 'Anserine'], ans: 2,
      why: 'Prepatellar bursitis (housemaid\'s knee) follows kneeling with the trunk leaning forwards. Kneeling upright presses on the subcutaneous infrapatellar bursa: clergyman\'s knee.' },
    { q: 'On the upper surface of the tibia, the structure attached most posteriorly in the intercondylar area is the:', opts: ['Posterior horn of the medial meniscus', 'Posterior horn of the lateral meniscus', 'Anterior cruciate ligament', 'Posterior cruciate ligament'], ans: 3,
      why: 'From front to back: anterior horn of the medial meniscus, ACL, anterior horn of the lateral meniscus, posterior horn of the lateral meniscus, posterior horn of the medial meniscus, PCL.' },
    { q: 'Loss of the ankle jerk with numbness of the little toe and lateral border of the foot points to a lesion of which root?', opts: ['L4', 'L5', 'S1', 'S2'], ans: 2,
      why: 'S1 carries the ankle jerk and supplies the lateral foot. L5 lesions give weak great toe extension and numbness of the dorsum without a reflex change.' }
  ]
});
