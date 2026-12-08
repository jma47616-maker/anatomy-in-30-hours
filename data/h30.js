ANAT.lesson({
  id: 'h30',
  hour: 30,
  module: 'lowerlimb',
  title: 'Ankle, foot, arches, veins and the walking wounded',
  hook: 'The foot is a sprung bridge that carries your whole weight on a keystone with no muscle attached to it. Learn what holds the bridge up and what drains the limb, then read every limp at a glance.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Stand on wet sand and look at your footprint: heel, outer edge, ball of the foot, and a gap on the inner side. That gap is an <b>arch</b>. The foot is built like a stone bridge: the heel and the heads of the metatarsals are the two piers, and the talus sits on top as the keystone, taking the weight of the body from the tibia.</p><p>A stone bridge would crack if it had to walk, so this one is sprung. Ligaments staple the stones together underneath, the plantar aponeurosis ties the two piers like a bowstring, and long tendons from the leg sling the arch up from above. Under the bridge run two nerves that copy the median and ulnar of the hand. Alongside, two long veins climb the limb, pushed uphill by the calf pump.</p>` },

    { t: 'fig', title: 'The lateral ligament of the ankle',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Right ankle, lateral view</text>
<text x="700" y="48" text-anchor="end" class="t-s t-soft">posterior ← → anterior</text>
<rect x="300" y="60" width="85" height="172" class="f-bone k-ink w2 o50"/><text x="342" y="100" text-anchor="middle" class="t-s t-soft">Tibia</text>
<g data-hs="talus"><path d="M210 262 C205 235 230 228 300 228 L390 232 C420 236 445 246 460 262 L455 292 L215 292 Z" class="f-bone2 k-ink w2"/><text x="385" y="276" class="lbl">Talus</text></g>
<g data-hs="calc"><path d="M128 296 L440 298 C452 330 448 365 430 390 L165 394 C125 388 108 340 128 296 Z" class="f-bone k-ink w2"/><text x="300" y="380" class="lbl">Calcaneus</text></g>
<rect x="466" y="250" width="40" height="46" class="f-bone k-ink w1 o50"/><rect x="452" y="318" width="66" height="70" class="f-bone k-ink w1 o50"/><text x="485" y="358" text-anchor="middle" class="t-s t-soft">Cuboid</text>
<polygon points="525,345 690,372 690,388 522,388" class="f-bone k-ink w2"/>
<g data-hs="fib"><path d="M248 60 H298 V225 C298 250 285 268 273 268 C261 268 248 250 248 225 Z" class="f-bone k-ink w2"/><text x="273" y="100" text-anchor="middle" class="lbl t-s">Fibula</text><text x="273" y="200" text-anchor="middle" class="lbl t-s">Lateral</text><text x="273" y="213" text-anchor="middle" class="lbl t-s">malleolus</text></g>
<g data-hs="ptfl"><line x1="255" y1="250" x2="214" y2="262" class="f-none k-D w6 rnd"/><line x1="187" y1="222" x2="232" y2="252" class="lead"/><text x="40" y="225" class="lbl">Posterior talofibular</text></g>
<g data-hs="cfl"><line x1="270" y1="266" x2="225" y2="335" class="f-none k-B w6 rnd"/><line x1="128" y1="278" x2="243" y2="304" class="lead"/><text x="20" y="280" class="lbl">Calcaneofibular</text></g>
<g data-hs="atfl"><line x1="290" y1="248" x2="372" y2="258" class="f-none k-C w6 rnd"/><line x1="408" y1="196" x2="345" y2="252" class="lead"/><text x="410" y="190" class="lbl t-b">Anterior talofibular</text><text x="410" y="206" class="lbl t-s">(sprained most often)</text></g>
<g data-hs="peronei"><path d="M240 120 C236 230 250 290 300 318 C380 350 470 366 514 370" class="f-none k-muscle w4 rnd"/><path d="M228 120 C222 240 240 305 300 336 C360 362 420 372 462 386" class="f-none k-muscle w4 rnd o50"/><line x1="205" y1="148" x2="226" y2="150" class="lead"/><text x="40" y="152" class="lbl">Peroneus longus + brevis</text></g>
<g data-hs="mt5"><circle cx="522" cy="374" r="10" class="f-bone2 k-ink w2"/><line x1="540" y1="406" x2="526" y2="384" class="lead"/><text x="530" y="418" class="lbl t-s">Tuberosity of the 5th metatarsal</text><text x="530" y="432" class="lbl t-s">(peroneus brevis)</text></g>
</svg>`,
      hotspots: [
        { id: 'atfl', label: 'Anterior talofibular ligament', text: 'A flat weak band from the front of the lateral malleolus to the neck of the talus. It is taut in plantar flexion and inversion, so it is the first and most commonly torn ligament in an ankle sprain.' },
        { id: 'cfl', label: 'Calcaneofibular ligament', text: 'A round cord from the tip of the malleolus down and back to the calcaneus, crossed by the peroneal tendons. Torn second in a severe inversion sprain.' },
        { id: 'ptfl', label: 'Posterior talofibular ligament', text: 'The strongest of the three, running horizontally from the malleolar fossa to the posterior process of the talus. Rarely torn.' },
        { id: 'fib', label: 'Lateral malleolus', text: 'Lies lower and further back than the medial malleolus. With the tibia and the inferior transverse tibiofibular ligament it forms the mortise that grips the talus.' },
        { id: 'talus', label: 'Talus', text: 'No muscle or tendon is attached to it. Its trochlea is wider in front, so the joint is most stable in dorsiflexion and loosest in plantar flexion, when sprains happen.' },
        { id: 'calc', label: 'Calcaneus', text: 'Largest tarsal bone and the first to ossify. The tendo calcaneus inserts on the middle of its posterior surface; the sustentaculum tali projects from its medial side.' },
        { id: 'peronei', label: 'Peroneus longus and brevis', text: 'Evertors, superficial peroneal nerve. Brevis ends on the fifth metatarsal; longus turns under the cuboid and crosses the sole to the medial cuneiform and first metatarsal.' },
        { id: 'mt5', label: 'Tuberosity of the fifth metatarsal', text: 'Insertion of peroneus brevis. Sudden inversion can avulse it, a fracture that is easily mistaken for a simple sprain. Peroneus tertius inserts on the dorsum of the same base.' }
      ],
      caption: 'Lateral view of the right ankle. Three separate bands fan out from the lateral malleolus; the weak anterior one fails first when the plantar flexed foot rolls inwards.' },

    { t: 'facts', title: 'Ankle joint and tarsal bones',
      items: [
        `The ankle (talocrural) joint is a <b>hinge</b>: dorsiflexion and plantar flexion only. It is <mark>most stable in dorsiflexion</mark>, when the wide front of the trochlea fills the mortise.`,
        `<b>Deltoid (medial) ligament</b>: very strong, triangular. Superficial part: tibionavicular, tibiocalcaneal and posterior tibiotalar bands. Deep part: anterior tibiotalar. It is crossed by tibialis posterior and flexor digitorum longus.`,
        `Eversion injuries therefore pull off the medial malleolus rather than tear the ligament. <b>Pott's fracture-dislocation</b>: forced eversion breaks the malleoli in sequence and may shear off the posterior margin of the tibia.`,
        `<b>Talus</b>: <mark>no muscular attachment</mark>, mostly covered by cartilage. Blood enters through the neck and runs backwards, so a fracture of the neck causes avascular necrosis of the body.`,
        `<b>Calcaneus</b>: largest tarsal, <mark>first to ossify</mark>. The <b>sustentaculum tali</b> supports the head of the talus, gives attachment to the spring ligament and is grooved below by flexor hallucis longus.`,
        `<b>Cuboid</b> is grooved by the tendon of peroneus longus. The <b>navicular</b> tuberosity is the main insertion of tibialis posterior.`,
        `Joints: <b>subtalar</b> (talocalcanean, plane); <b>talocalcaneonavicular</b> (ball and socket); <b>calcaneocuboid</b> (saddle). The last two together form the <mark>midtarsal joint of Chopart</mark>; the tarsometatarsal line is the joint of <mark>Lisfranc</mark>.`,
        `<b>Inversion and eversion</b> take place at the subtalar and midtarsal joints, not at the ankle. Invertors: tibialis anterior and posterior. Evertors: peroneus longus, brevis and tertius.`
      ] },

    { t: 'photo', title: 'Medial side: the deltoid and its neighbours',
      file: 'Gray354.png',
      caption: `The fan from the medial malleolus is the <b>deltoid ligament</b>. Below the head of the talus, between the sustentaculum tali and the navicular, look for the <b>plantar calcaneonavicular (spring) ligament</b>, and further back the long plantar ligament under the calcaneus.`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Engraving of the ligaments on the medial side of the ankle and foot' },

    { t: 'table', title: 'Tendon insertions that are asked',
      head: ['Tendon', 'Insertion', 'Remember'],
      rows: [
        ['Tibialis anterior', 'Medial cuneiform and base of the 1st metatarsal, medial side', 'Dorsiflexes and inverts; sling of the medial arch'],
        ['Peroneus longus', 'Same two bones, lateral side, after crossing the sole', 'Everts; with tibialis anterior it shares the same bones from opposite sides'],
        ['Tibialis posterior', 'Navicular tuberosity; slips to all tarsals except the talus and to metatarsals 2 to 4', 'Chief invertor and main dynamic support of the medial arch'],
        ['Peroneus brevis', 'Tuberosity on the base of the 5th metatarsal', 'Avulsion fracture in inversion injury'],
        ['Peroneus tertius', 'Dorsum of the base of the 5th metatarsal', 'Dorsiflexes and everts; deep peroneal nerve'],
        ['Tendo calcaneus', 'Middle of the posterior surface of the calcaneus', 'Thickest, strongest tendon'],
        ['Flexor hallucis longus', 'Base of the distal phalanx of the great toe', 'Runs under the sustentaculum tali; push-off in walking']
      ] },

    { t: 'fig', title: 'Medial longitudinal arch and its supports',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">The medial arch, seen from the medial side</text>
<text x="470" y="140" class="t-s t-soft">Medial arch: calcaneus, talus,</text><text x="470" y="155" class="t-s t-soft">navicular, three cuneiforms,</text><text x="470" y="170" class="t-s t-soft">medial three metatarsals</text>
<line x1="50" y1="382" x2="690" y2="382" class="f-none k-soft w2"/>
<rect x="188" y="84" width="70" height="112" rx="8" class="f-bone k-ink w2 o50"/><text x="232" y="130" class="t-s t-soft">Tibia</text>
<g data-hs="calc"><path d="M92 372 C80 325 105 280 160 272 L262 268 L270 308 L195 372 Z" class="f-bone k-ink w2"/><text x="120" y="332" class="lbl">Calcaneus</text></g>
<g data-hs="talus"><path d="M172 262 C165 215 210 190 250 200 L302 220 C316 232 316 258 302 266 L262 264 Z" class="f-bone2 k-ink w2"/><text x="256" y="230" class="lbl t-s t-b">Talus</text><text x="256" y="243" class="lbl t-s">keystone</text></g>
<g data-hs="nav"><polygon points="316,224 350,228 350,276 314,272" class="f-bone k-ink w2"/><text transform="translate(337,274) rotate(-90)" class="lbl t-s">Navicular</text></g>
<polygon points="355,232 400,244 397,290 353,278" class="f-bone k-ink w2"/><text x="412" y="238" class="t-s t-soft">medial cuneiform</text>
<polygon points="405,248 545,322 556,368 528,374 401,292" class="f-bone k-ink w2"/><text transform="translate(432,282) rotate(28)" class="t-s t-soft">1st metatarsal</text>
<polygon points="560,350 650,362 650,376 560,374" class="f-bone k-ink w2"/>
<g data-hs="apo"><line x1="118" y1="375" x2="532" y2="377" class="f-none k-D w6 rnd"/><text x="250" y="404" class="lbl">Plantar aponeurosis (tie beam)</text></g>
<g data-hs="spring"><line x1="268" y1="300" x2="318" y2="276" class="f-none k-B w6 rnd"/><line x1="300" y1="345" x2="295" y2="290" class="lead"/><text x="270" y="358" class="lbl">Spring ligament</text></g>
<g data-hs="fhl"><path d="M176 100 C165 240 210 318 275 322 C350 326 420 348 480 360 L645 370" class="f-none k-C w3 rnd"/><text x="186" y="54" text-anchor="end" class="lbl">Flexor hallucis longus</text><text x="186" y="68" text-anchor="end" class="lbl t-s">(bowstring)</text><line x1="176" y1="74" x2="176" y2="98" class="lead"/></g>
<g data-hs="tp"><path d="M205 100 C200 190 245 262 322 268" class="f-none k-muscle w4 rnd"/><text x="196" y="78" class="lbl">Tibialis posterior</text></g>
<g data-hs="ta"><path d="M335 100 C335 170 370 230 398 284" class="f-none k-A w4 rnd"/><text x="345" y="94" class="lbl">Tibialis anterior (sling)</text></g>
</svg>`,
      hotspots: [
        { id: 'talus', label: 'Talus: the keystone', text: 'Summit of the medial arch. Its head rests on the spring ligament between the sustentaculum tali and the navicular. In flat foot the head sinks downwards and medially.' },
        { id: 'calc', label: 'Calcaneus: posterior pillar', text: 'The short posterior pillar of both longitudinal arches. The medial tubercle of the tuberosity gives origin to the plantar aponeurosis and is the tender spot in plantar fasciitis.' },
        { id: 'nav', label: 'Navicular', text: 'Receives the head of the talus behind and the three cuneiforms in front. Its tuberosity takes the main insertion of tibialis posterior.' },
        { id: 'spring', label: 'Spring (plantar calcaneonavicular) ligament', text: 'From the sustentaculum tali to the navicular. It completes the socket for the head of the talus and is the most important ligament of the medial arch. It is supported from below by the tibialis posterior tendon.' },
        { id: 'apo', label: 'Plantar aponeurosis', text: 'Ties the two ends of the arch together like the string of a bow. Dorsiflexing the toes winds it round the metatarsal heads and raises the arch: the windlass effect.' },
        { id: 'tp', label: 'Tibialis posterior', text: 'Passes behind the medial malleolus to the navicular and fans out under the tarsus. Chief dynamic support of the medial arch; its failure is the usual cause of acquired flat foot in adults.' },
        { id: 'ta', label: 'Tibialis anterior', text: 'Suspends the arch from above like a sling by pulling up the medial cuneiform and first metatarsal.' },
        { id: 'fhl', label: 'Flexor hallucis longus', text: 'Runs the whole length of the arch like a bowstring, passing under the sustentaculum tali. With flexor digitorum longus it is the most powerful tie during push-off.' }
      ],
      caption: 'Medial side of the foot, heel on the left. Ligaments hold the arch from below, a tie beam joins its ends, and tendons sling it from above.' },

    { t: 'table', title: 'Three arches compared',
      head: ['Arch', 'Bones', 'Keystone', 'Main supports'],
      rows: [
        ['Medial longitudinal', 'Calcaneus, talus, navicular, 3 cuneiforms, metatarsals 1 to 3', 'Talus', 'Spring ligament, plantar aponeurosis, tibialis posterior, tibialis anterior, flexor hallucis longus'],
        ['Lateral longitudinal', 'Calcaneus, cuboid, metatarsals 4 and 5', 'Cuboid', 'Long and short plantar ligaments, peroneus longus, lateral part of the plantar aponeurosis'],
        ['Transverse', 'Bases of the metatarsals, cuboid, cuneiforms', 'Half dome, completed by the other foot', 'Peroneus longus and tibialis posterior as a stirrup; transverse head of adductor hallucis; dorsal interossei'],
        ['Flat foot (pes planus)', 'Medial arch collapsed', 'Head of the talus drops medially', 'Stretched spring ligament, weak tibialis posterior'],
        ['Pes cavus', 'Arch too high', 'Clawed toes', 'Often neurological, with muscle imbalance']
      ] },

    { t: 'photo', title: 'The arch on a radiograph',
      file: 'X-ray of normal right foot by lateral projection.jpg',
      caption: `A weight-bearing lateral film of a normal foot. Trace the medial arch from the calcaneal tuberosity up to the <b>talus</b>, then forwards through the navicular and cuneiform down to the head of the first metatarsal. The line through the talus and first metatarsal is straight; in flat foot it sags at the talonavicular joint.`,
      credit: 'Mikael Häggström, CC0, via Wikimedia Commons',
      alt: 'Lateral weight-bearing radiograph of a normal right foot' },

    { t: 'reveal', title: 'Think first',
      q: 'In common peroneal palsy the foot hangs down and turns inwards. Tibialis anterior, an invertor, is paralysed. So which muscle is turning the foot in?',
      a: 'Tibialis posterior. It is supplied by the tibial nerve, so it survives and inverts the foot unopposed by the paralysed peronei, while gravity and the calf plantar flex it: the equinovarus posture of foot drop.' },

    { t: 'table', title: 'Sole of the foot: four layers',
      head: ['Layer', 'Contents', 'Nerve'],
      rows: [
        ['First', 'Abductor hallucis, flexor digitorum brevis, abductor digiti minimi', 'Medial plantar for the first two; lateral plantar for abductor digiti minimi'],
        ['Second', 'Tendons of FHL and FDL, quadratus plantae (flexor accessorius), four lumbricals', 'First lumbrical medial plantar; the rest lateral plantar'],
        ['Third', 'Flexor hallucis brevis, adductor hallucis, flexor digiti minimi brevis', 'FHB medial plantar; the other two lateral plantar'],
        ['Fourth', 'Three plantar and four dorsal interossei; tendons of peroneus longus and tibialis posterior', 'Lateral plantar (deep branch)'],
        ['Between 1st and 2nd', 'Trunks of the plantar nerves and arteries', 'Superficial neurovascular plane'],
        ['Between 3rd and 4th', 'Plantar arterial arch, deep branch of the lateral plantar nerve', 'Deep neurovascular plane']
      ] },

    { t: 'facts', title: 'Plantar nerves, arteries and pulses',
      items: [
        `<b>Medial plantar nerve</b> is the median nerve of the foot: <mark>abductor hallucis, flexor digitorum brevis, flexor hallucis brevis and the first lumbrical</mark>, and skin of the medial three and a half toes.`,
        `<b>Lateral plantar nerve</b> is the ulnar nerve of the foot: all the remaining intrinsic muscles, and skin of the lateral one and a half toes.`,
        `Interossei act about the <b>second toe</b>: plantar adduct, dorsal abduct (PAD, DAB). In the hand the axis is the middle finger.`,
        `<b>Morton's neuroma</b>: thickening of the common plantar digital nerve in the <mark>third web space</mark>, between the heads of the third and fourth metatarsals, where branches of the two plantar nerves join.`,
        `<b>Baxter's nerve</b>: the first branch of the lateral plantar nerve (inferior calcaneal nerve), to abductor digiti minimi; its entrapment is a cause of heel pain.`,
        `<b>Plantar arch</b>: the lateral plantar artery curves medially and is <mark>completed by the deep plantar branch of the dorsalis pedis</mark> in the first intermetatarsal space.`,
        `<b>Dorsalis pedis pulse</b>: on the dorsum, <mark>just lateral to the tendon of extensor hallucis longus</mark>, against the tarsal bones. The deep peroneal nerve lies on its lateral side.`,
        `<b>Posterior tibial pulse</b>: midway between the medial malleolus and the medial border of the tendo calcaneus.`,
        `<b>Plantar aponeurosis</b>: thick central part of the deep fascia, from the medial tubercle of the calcaneus to five slips for the toes. <b>Plantar fasciitis</b> gives heel pain that is worst on the first steps of the morning.`
      ] },

    { t: 'fig', title: 'Skin nerves of the foot',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Cutaneous nerves of the right foot</text>
<text x="188" y="52" text-anchor="middle" class="t-s t-b">Dorsum</text><text x="535" y="52" text-anchor="middle" class="t-s t-b">Sole (big toe on the right)</text>
<g data-hs="spn"><polygon points="130,400 118,330 112,250 105,180 105,120 110,95 150,88 190,96 220,108 245,124 262,145 268,200 262,280 250,350 230,400" class="f-a k-none"/><text x="190" y="250" text-anchor="middle" class="lbl t-s">Superficial</text><text x="190" y="264" text-anchor="middle" class="lbl t-s">peroneal n.</text></g>
<g data-hs="saph"><polygon points="130,400 118,330 112,250 106,185 134,190 140,260 146,330 152,400" class="f-b k-ink w1"/><line x1="96" y1="262" x2="118" y2="262" class="lead"/><text x="22" y="266" class="lbl t-s">Saphenous n.</text></g>
<g data-hs="sural"><polygon points="230,400 250,350 262,280 268,200 262,145 245,150 240,205 236,280 226,350 208,400" class="f-d k-ink w1"/><text x="280" y="294" class="lbl t-s">Sural n.</text></g>
<g data-hs="dpn"><polygon points="136,92 166,92 164,170 138,170" class="f-C k-ink w1"/><line x1="160" y1="78" x2="154" y2="96" class="lead"/><text x="118" y="74" class="lbl t-s">Deep peroneal n.</text></g>
<polygon points="130,400 118,330 112,250 105,180 105,120 110,95 150,88 190,96 220,108 245,124 262,145 268,200 262,280 250,350 230,400" class="f-none k-ink w3"/>
<path d="M150 88 L147 150 M190 96 L188 150 M220 108 L217 156 M245 124 L241 166" class="f-none k-ink w2"/>
<text x="180" y="420" text-anchor="middle" class="t-s t-soft">ankle</text>
<g data-hs="medplant"><polygon points="600,345 608,250 615,180 615,120 610,95 570,88 530,96 500,108 487,116 492,200 500,280 505,345" class="f-c k-ink w1"/><text x="555" y="226" text-anchor="middle" class="lbl t-s">Medial</text><text x="555" y="240" text-anchor="middle" class="lbl t-s">plantar n.</text></g>
<g data-hs="latplant"><polygon points="505,345 500,280 492,200 487,116 475,124 458,145 452,200 458,280 470,345" class="f-e k-ink w1"/><line x1="440" y1="246" x2="466" y2="250" class="lead"/><text x="345" y="250" class="lbl t-s">Lateral plantar n.</text></g>
<g data-hs="medcalc"><polygon points="470,345 600,345 590,400 580,415 540,422 500,415 490,400" class="f-bone2 k-ink w1"/><text x="537" y="382" text-anchor="middle" class="lbl t-s">Medial calcaneal</text><text x="537" y="396" text-anchor="middle" class="lbl t-s">branches</text></g>
<polygon points="590,400 602,330 608,250 615,180 615,120 610,95 570,88 530,96 500,108 475,124 458,145 452,200 458,280 470,350 490,400 500,415 540,422 580,415" class="f-none k-ink w3"/>
<path d="M570 88 L573 150 M530 96 L532 150 M500 108 L503 156 M475 124 L479 166" class="f-none k-ink w2"/>
<g data-hs="morton"><circle cx="501" cy="150" r="8" class="f-A k-ink w2"/><line x1="436" y1="104" x2="496" y2="144" class="lead"/><text x="345" y="100" class="lbl t-s">Morton's neuroma</text></g>
</svg>`,
      hotspots: [
        { id: 'spn', label: 'Superficial peroneal nerve', text: 'Supplies most of the dorsum of the foot and toes, except the first web space and the lateral border. It becomes cutaneous in the lower third of the leg.' },
        { id: 'dpn', label: 'Deep peroneal nerve', text: 'Skin of the first web space only: the adjacent sides of the great and second toes. Testing this patch is the quickest check of the nerve in anterior compartment syndrome.' },
        { id: 'saph', label: 'Saphenous nerve', text: 'From the femoral nerve (L3, L4). Runs with the great saphenous vein in front of the medial malleolus and supplies the medial border of the foot as far as the ball of the great toe.' },
        { id: 'sural', label: 'Sural nerve', text: 'From the tibial nerve with a communicating branch of the common peroneal. Runs with the small saphenous vein behind the lateral malleolus to the lateral border of the foot and little toe. S1.' },
        { id: 'medplant', label: 'Medial plantar nerve', text: 'Larger terminal branch of the tibial nerve. Skin of the medial part of the sole and the medial three and a half toes, including their nail beds.' },
        { id: 'latplant', label: 'Lateral plantar nerve', text: 'Skin of the lateral part of the sole and the lateral one and a half toes. Its deep branch supplies most of the small muscles of the foot.' },
        { id: 'medcalc', label: 'Medial calcaneal branches', text: 'Branches of the tibial nerve that pierce the flexor retinaculum to supply the skin of the heel. They may be spared in tarsal tunnel syndrome.' },
        { id: 'morton', label: 'Morton\'s neuroma', text: 'Common plantar digital nerve to the third cleft, pinched between the third and fourth metatarsal heads. Burning pain in the adjacent sides of the third and fourth toes.' }
      ],
      caption: 'Dorsal and plantar surfaces of the right foot. Five nerves share the skin: remember the small first web patch for the deep peroneal nerve.' },

    { t: 'fig', title: 'Saphenous veins and perforators',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Veins of the right lower limb, medial view</text>
<text x="700" y="48" text-anchor="end" class="t-s t-soft">anterior ← → posterior</text>
<path d="M250 50 C245 150 262 220 270 262 C275 330 280 400 285 438 L160 482 C140 490 145 506 165 506 L335 506 C362 506 362 470 338 440 C345 400 400 350 392 310 C385 280 372 270 370 255 C390 180 410 120 420 50 Z" class="f-skin k-ink w2"/>
<ellipse cx="268" cy="258" rx="9" ry="18" class="f-bone k-ink w1"/><text x="204" y="262" class="t-s t-soft">patella</text>
<circle cx="306" cy="448" r="10" class="f-bone k-ink w1"/><line x1="370" y1="450" x2="318" y2="449" class="lead"/><text x="374" y="454" class="t-s t-soft">medial malleolus</text>
<g data-hs="deep"><path d="M372 50 C368 150 360 220 352 262 C350 330 330 400 322 438" class="f-none k-vein w8 rnd o50"/><text x="440" y="110" class="lbl t-vein">Deep veins</text><text x="440" y="126" class="lbl t-s">(femoral, popliteal, tibial)</text><line x1="436" y1="112" x2="376" y2="118" class="lead"/></g>
<g data-hs="ssv"><path d="M345 470 C350 440 385 380 380 320 C376 290 362 280 356 270" class="f-none k-vein w4 rnd dash"/><line x1="436" y1="346" x2="386" y2="346" class="lead"/><text x="440" y="344" class="lbl t-vein">Small saphenous vein</text><text x="440" y="360" class="lbl t-s">(behind the lateral malleolus,</text><text x="440" y="374" class="lbl t-s">with the sural nerve)</text></g>
<g data-hs="gsv"><path d="M225 472 C262 462 284 452 292 436 C296 380 300 330 328 262 C336 200 318 140 330 100" class="f-none k-vein w4 rnd"/><line x1="182" y1="211" x2="328" y2="205" class="lead"/><text x="30" y="215" class="lbl t-vein">Great saphenous vein</text></g>
<g data-hs="sfj"><path d="M330 100 C335 85 350 80 368 82" class="f-none k-vein w4 rnd"/><path d="M330 104 L302 72 M330 104 L290 112 M331 100 L318 62" class="f-none k-vein w2 rnd"/><circle cx="368" cy="82" r="7" class="f-B k-ink w2"/><line x1="200" y1="92" x2="322" y2="98" class="lead"/><text x="30" y="96" class="lbl">Saphenofemoral junction</text></g>
<g data-hs="saphn"><path d="M322 270 C300 330 295 380 288 436" class="f-none k-nerve w2 rnd"/><line x1="145" y1="346" x2="298" y2="346" class="lead"/><text x="30" y="350" class="lbl t-nerve">Saphenous nerve</text></g>
<g data-hs="dodd"><line x1="334" y1="175" x2="364" y2="175" class="f-none k-C w4 rnd"/><line x1="436" y1="176" x2="368" y2="176" class="lead"/><text x="440" y="180" class="lbl">Dodd (Hunterian) perforator</text></g>
<g data-hs="boyd"><line x1="312" y1="300" x2="349" y2="300" class="f-none k-C w4 rnd"/><line x1="436" y1="298" x2="353" y2="300" class="lead"/><text x="440" y="302" class="lbl">Boyd perforator</text></g>
<g data-hs="cockett"><path d="M298 375 L332 375 M296 395 L329 395 M294 415 L326 415" class="f-none k-C w4 rnd"/><line x1="436" y1="408" x2="334" y2="396" class="lead"/><text x="440" y="412" class="lbl">Cockett perforators</text></g>
<g data-hs="arch"><path d="M175 480 C190 470 210 468 226 472" class="f-none k-vein w4 rnd"/><line x1="122" y1="460" x2="188" y2="472" class="lead"/><text x="20" y="456" class="lbl t-s">Dorsal venous arch</text></g>
</svg>`,
      hotspots: [
        { id: 'arch', label: 'Dorsal venous arch', text: 'Lies over the heads of the metatarsals. Its medial end continues as the great saphenous vein and its lateral end as the small saphenous vein.' },
        { id: 'gsv', label: 'Great (long) saphenous vein', text: 'Longest vein in the body. Passes in front of the medial malleolus, up the medial leg, a hand\'s breadth behind the medial border of the patella, then up the medial thigh. Constant in position at the ankle: the site for a cut-down.' },
        { id: 'saphn', label: 'Saphenous nerve', text: 'Accompanies the great saphenous vein below the knee. It can be caught in a ligature at cut-down or damaged in vein stripping, giving pain or numbness along the medial leg and foot.' },
        { id: 'sfj', label: 'Saphenofemoral junction', text: 'The vein pierces the cribriform fascia of the saphenous opening, 4 cm below and lateral to the pubic tubercle, and enters the femoral vein. Just before this it receives the superficial epigastric, superficial circumflex iliac and superficial external pudendal veins.' },
        { id: 'ssv', label: 'Small (short) saphenous vein', text: 'Runs behind the lateral malleolus with the sural nerve, up the middle of the calf, pierces the popliteal fascia and ends in the popliteal vein. Drawn dashed because it lies on the back of the leg.' },
        { id: 'deep', label: 'Deep veins', text: 'Accompany the arteries inside the deep fascia. Muscle contraction squeezes them, and valves let blood move only upwards and only from superficial to deep.' },
        { id: 'dodd', label: 'Dodd perforator', text: 'Thigh perforator in the adductor (Hunter) canal, joining the great saphenous to the femoral vein.' },
        { id: 'boyd', label: 'Boyd perforator', text: 'Just below the knee on the medial side, joining the great saphenous system to the posterior tibial veins.' },
        { id: 'cockett', label: 'Cockett perforators', text: 'Three perforators about 5, 10 and 15 cm above the medial malleolus. They join the posterior arch vein, a tributary of the great saphenous, to the posterior tibial veins. Their failure causes the venous ulcer of the gaiter area.' }
      ],
      caption: 'Medial view of the right limb. Superficial veins drain into deep veins at two junctions and through perforators, whose valves normally allow flow inwards only.' },

    { t: 'facts', title: 'Veins and lymph: what to remember',
      items: [
        `The great saphenous vein has many valves, more below the knee than above. The most important guards the <mark>saphenofemoral junction</mark>.`,
        `<b>Calf pump</b>: contraction of soleus and gastrocnemius inside the tight deep fascia drives blood up the deep veins; on relaxation blood is sucked in from the superficial veins through the perforators.`,
        `<b>Varicose veins</b>: incompetent valves let blood flow from deep to superficial, so the superficial veins dilate and become tortuous.`,
        `<b>Trendelenburg test</b>: empty the veins by raising the leg, occlude the saphenofemoral junction, then stand the patient. Rapid filling from above on release means saphenofemoral incompetence; filling with the tourniquet on means incompetent perforators.`,
        `The great saphenous vein is the usual conduit for <mark>coronary artery bypass</mark>. It is <b>reversed</b> so that its valves do not block arterial flow.`,
        `Lymph follows the veins. Medial side with the great saphenous vein: <mark>vertical group of the superficial inguinal nodes</mark>. Lateral foot and back of the leg with the small saphenous vein: <mark>popliteal nodes</mark>, then deep inguinal nodes.`,
        `All lymph of the limb finally passes through the deep inguinal nodes to the external iliac nodes.`
      ] },

    { t: 'reveal', title: 'Read the infection',
      q: 'A thorn pricks the skin of the heel on its lateral side and the wound becomes infected. Which lymph nodes enlarge first? What if the prick were on the great toe?',
      a: 'The lateral heel drains with the small saphenous vein to the popliteal nodes. The great toe drains with the great saphenous vein to the vertical group of the superficial inguinal nodes.' },

    { t: 'table', title: 'Lower limb nerves: the summary table',
      head: ['Nerve', 'Roots', 'Motor loss', 'Sensory loss', 'Gait or deformity'],
      rows: [
        ['Femoral', 'L2,3,4', 'Knee extension, weak hip flexion', 'Front of thigh, medial leg and foot', 'Knee buckles; hand pressed on the thigh'],
        ['Obturator', 'L2,3,4', 'Adduction of the thigh', 'Small patch, medial thigh', 'Leg swings outwards'],
        ['Superior gluteal', 'L4,5,S1', 'Abduction, medial rotation', 'None', 'Trendelenburg sign, lurching; waddling if bilateral'],
        ['Inferior gluteal', 'L5,S1,2', 'Powerful hip extension', 'None', 'Difficulty rising and climbing stairs'],
        ['Common peroneal', 'L4 to S2', 'Dorsiflexion, eversion', 'Lateral leg, dorsum of the foot', 'Foot drop, equinovarus, high-stepping gait'],
        ['Tibial', 'L4 to S3', 'Plantar flexion, intrinsic muscles', 'Sole', 'Calcaneovalgus, no push-off, shuffling gait'],
        ['Sciatic', 'L4 to S3', 'Hamstrings and everything below the knee', 'All below the knee except the saphenous area', 'Flail foot, foot drop']
      ] },

    { t: 'photo', title: 'Club foot',
      file: 'Pied bot, varus équin (bilateral).jpg',
      caption: `Bilateral congenital talipes equinovarus. Pick out the four components, remembered as <b>CAVE</b>: <b>C</b>avus of the midfoot, <b>A</b>dduction of the forefoot, <b>V</b>arus (inversion) of the heel and <b>E</b>quinus (plantar flexion) at the ankle. The soles face each other.`,
      credit: 'Brachet Youri, CC BY-SA 3.0, via Wikimedia Commons',
      alt: 'Photograph of feet with bilateral club foot (talipes equinovarus)' },

    { t: 'facts', title: 'Ossification and one-liners',
      items: [
        `The centre for the <mark>lower end of the femur appears just before birth</mark> (ninth month of intrauterine life). Its presence is medicolegal evidence of a full-term fetus.`,
        `The <b>knee end is the growing end</b> of the femur, tibia and fibula. Nutrient arteries run away from it: towards the elbow I go, from the knee I flee.`,
        `Longest muscle: <b>sartorius</b>. Largest sesamoid bone: <b>patella</b>. Largest joint: <b>knee</b>.`,
        `Thickest nerve: <b>sciatic</b>. Longest cutaneous nerve: <b>saphenous</b>. Most commonly injured nerve of the limb: <b>common peroneal</b>.`,
        `Longest vein: <b>great saphenous</b>. Chief artery of the thigh: <b>profunda femoris</b>.`,
        `Strongest ligament: <b>iliofemoral</b>. Thickest and strongest tendon: <b>tendo calcaneus</b>.`,
        `Peripheral heart: <b>soleus</b>. Key that unlocks the knee: <b>popliteus</b>. Keystone of the medial arch: <b>talus</b>.`,
        `Hybrid muscles: <b>pectineus, adductor magnus, biceps femoris</b>.`
      ] },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Inversion sprain', p: 'The plantar flexed foot rolls inwards and the anterior talofibular ligament tears, then the calcaneofibular. Tenderness is in front of and below the lateral malleolus. The same force can avulse the tuberosity of the fifth metatarsal through peroneus brevis.' },
        { h: 'Fracture of the neck of the talus', p: 'Forced dorsiflexion drives the neck against the tibia. Because the vessels enter through the neck and run backwards, the body is cut off and may undergo avascular necrosis.' },
        { h: 'Varicose ulcer', p: 'Incompetent perforators above the medial malleolus transmit calf-pump pressure to the skin. The gaiter area becomes pigmented and breaks down, close to the great saphenous vein and saphenous nerve.' },
        { h: 'Saphenous cut-down', p: 'The great saphenous vein is found in front of the medial malleolus even in a collapsed patient. The saphenous nerve lies beside it and must not be tied in.' }
      ] }
  ],
  cards: [
    { q: 'Position in which the ankle joint is most stable?', a: 'Dorsiflexion, when the wider anterior part of the talus fills the mortise.' },
    { q: 'Most commonly sprained ligament of the ankle?', a: 'Anterior talofibular ligament.' },
    { q: 'Which tarsal bone has no muscle attachments?', a: 'Talus.' },
    { q: 'At which joints do inversion and eversion occur?', a: 'Subtalar and midtarsal (transverse tarsal) joints.' },
    { q: 'Keystone of the medial longitudinal arch?', a: 'Talus.' },
    { q: 'Most important ligament supporting the medial arch?', a: 'Spring (plantar calcaneonavicular) ligament.' },
    { q: 'Main insertion of tibialis posterior?', a: 'Tuberosity of the navicular.' },
    { q: 'Insertion of peroneus brevis?', a: 'Tuberosity on the base of the fifth metatarsal.' },
    { q: 'Muscles supplied by the medial plantar nerve?', a: 'Abductor hallucis, flexor digitorum brevis, flexor hallucis brevis, first lumbrical.' },
    { q: 'Site of Morton\'s neuroma?', a: 'Third web space, between the third and fourth metatarsal heads.' },
    { q: 'What completes the plantar arterial arch medially?', a: 'Deep plantar branch of the dorsalis pedis artery.' },
    { q: 'Where is the dorsalis pedis pulse felt?', a: 'Lateral to the extensor hallucis longus tendon on the dorsum of the foot.' },
    { q: 'Nerve to the skin of the first web space?', a: 'Deep peroneal nerve.' },
    { q: 'Relation of the great saphenous vein to the medial malleolus?', a: 'In front of it, with the saphenous nerve.' },
    { q: 'Where does the small saphenous vein end?', a: 'In the popliteal vein, after passing behind the lateral malleolus.' },
    { q: 'Position of Cockett perforators?', a: 'About 5, 10 and 15 cm above the medial malleolus.' },
    { q: 'Lymph from the lateral side of the foot drains first to?', a: 'Popliteal lymph nodes.' },
    { q: 'Which ossification centre indicates a full-term fetus?', a: 'Lower end of the femur.' }
  ],
  quiz: [
    { q: 'A basketball player lands on a plantar flexed, inverted foot and has tenderness just in front of the lateral malleolus. The ligament most likely torn is the:', opts: ['Calcaneofibular', 'Anterior talofibular', 'Posterior talofibular', 'Deltoid'], ans: 1,
      why: 'The anterior talofibular ligament is the weakest band of the lateral ligament and is taut in plantar flexion with inversion. The calcaneofibular tears next in more severe injuries.' },
    { q: 'The ankle joint is most stable in:', opts: ['Plantar flexion', 'Inversion', 'Dorsiflexion', 'Eversion'], ans: 2,
      why: 'The trochlea of the talus is wider in front, so in dorsiflexion it is wedged tightly between the malleoli. Inversion and eversion are not ankle movements.' },
    { q: 'Which bone forms the keystone of the medial longitudinal arch?', opts: ['Talus', 'Navicular', 'Calcaneus', 'Medial cuneiform'], ans: 0,
      why: 'The talus sits at the summit, receiving the body weight from the tibia. Its head is supported by the spring ligament.' },
    { q: 'The spring ligament extends between the:', opts: ['Calcaneus and cuboid', 'Talus and navicular', 'Talus and calcaneus', 'Sustentaculum tali and navicular'], ans: 3,
      why: 'It is the plantar calcaneonavicular ligament, running from the sustentaculum tali of the calcaneus to the navicular under the head of the talus. The calcaneocuboid ligaments are the long and short plantar ligaments.' },
    { q: 'All of the following muscles are supplied by the medial plantar nerve EXCEPT:', opts: ['Abductor hallucis', 'Flexor digitorum brevis', 'Adductor hallucis', 'First lumbrical'], ans: 2,
      why: 'Adductor hallucis is supplied by the deep branch of the lateral plantar nerve. The medial plantar nerve supplies only four muscles.' },
    { q: 'A runner has burning pain between the third and fourth toes, worse in tight shoes. The nerve involved is a branch of the:', opts: ['Sural nerve', 'Deep peroneal nerve', 'Superficial peroneal nerve', 'Plantar nerves'], ans: 3,
      why: 'Morton\'s neuroma affects the common plantar digital nerve of the third web space, formed where branches of the medial and lateral plantar nerves communicate.' },
    { q: 'The tendon that grooves the under surface of the sustentaculum tali is:', opts: ['Flexor hallucis longus', 'Flexor digitorum longus', 'Tibialis posterior', 'Peroneus longus'], ans: 0,
      why: 'Flexor hallucis longus runs below the sustentaculum. Tibialis posterior passes above it and peroneus longus grooves the cuboid.' },
    { q: 'The great saphenous vein at the ankle lies:', opts: ['Behind the medial malleolus with the tibial nerve', 'In front of the medial malleolus with the saphenous nerve', 'Behind the lateral malleolus with the sural nerve', 'In front of the lateral malleolus with the superficial peroneal nerve'], ans: 1,
      why: 'It is constant in front of the medial malleolus, accompanied by the saphenous nerve. The small saphenous vein runs behind the lateral malleolus with the sural nerve.' },
    { q: 'A patient has an abscess on the lateral border of the foot. The first lymph nodes to enlarge will be the:', opts: ['Vertical group of superficial inguinal nodes', 'Horizontal group of superficial inguinal nodes', 'Popliteal nodes', 'External iliac nodes'], ans: 2,
      why: 'Lymphatics from the lateral side of the foot and back of the leg follow the small saphenous vein to the popliteal nodes.' },
    { q: 'Regarding the talus, which statement is FALSE?', opts: ['It has no muscular attachments', 'It is the first tarsal bone to ossify', 'Fracture of its neck may cause avascular necrosis of the body', 'It takes part in the ankle, subtalar and talocalcaneonavicular joints'], ans: 1,
      why: 'The calcaneus is the first tarsal bone to ossify. The other statements are correct.' },
    { q: 'A patient walks by lifting the right knee high and the foot slaps the ground. Which nerve is injured?', opts: ['Tibial', 'Femoral', 'Superior gluteal', 'Common peroneal'], ans: 3,
      why: 'Loss of the dorsiflexors gives foot drop; the limb is lifted high to clear the toes. Tibial injury abolishes push-off, and femoral injury makes the knee buckle.' },
    { q: 'The dorsalis pedis pulse is best felt:', opts: ['Lateral to the tendon of extensor hallucis longus', 'Medial to the tendon of tibialis anterior', 'Lateral to the tendon of extensor digitorum longus', 'Behind the medial malleolus'], ans: 0,
      why: 'The artery lies between extensor hallucis longus medially and extensor digitorum longus laterally, on the tarsal bones. The posterior tibial pulse is the one behind the medial malleolus.' },
    { q: 'In congenital talipes equinovarus the foot is:', opts: ['Dorsiflexed and everted', 'Plantar flexed and everted', 'Plantar flexed, inverted and adducted', 'Dorsiflexed, inverted and abducted'], ans: 2,
      why: 'Equinus is plantar flexion at the ankle, varus is inversion of the heel, and the forefoot is adducted with a cavus midfoot.' },
    { q: 'During saphenous vein stripping a patient develops numbness along the medial side of the leg and foot. The nerve injured arises from the:', opts: ['Obturator nerve', 'Femoral nerve', 'Tibial nerve', 'Common peroneal nerve'], ans: 1,
      why: 'The saphenous nerve is the cutaneous branch of the posterior division of the femoral nerve and accompanies the great saphenous vein below the knee.' }
  ]
});
