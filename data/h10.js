ANAT.lesson({
  id: 'h10',
  hour: 10,
  module: 'headneck',
  title: 'Skull, its holes, the scalp and the face',
  hook: 'The skull is a strongbox with labelled holes. Know what passes through each hole and half of head and neck anatomy is already done.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Think of the skull as a <b>strongbox</b> that holds the brain. A box with no openings is useless, so the floor of this box is drilled with holes. Every hole is a doorway with a fixed guest list: one nerve goes out to the eye here, one artery comes in for the meninges there. Examiners simply ask you to read out the guest list.</p>
<p>Over the box lies the <b>scalp</b>, a five-layered carpet. Three layers are glued together and slide as one sheet over a slippery fourth layer. That slippery layer is where blood and pus travel.</p>
<p>In front hangs the <b>face</b>: thin muscles stitched into skin so that it can smile, all worked by one nerve (facial), and all felt by another (trigeminal).</p>` },

    { t: 'fig', title: 'The floor of the strongbox',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Skull base from above: the holes</text>
<text x="360" y="48" text-anchor="middle" class="t-s t-soft">anterior (front of head)</text>
<ellipse cx="360" cy="275" rx="215" ry="220" class="f-bone k-bone w4"/>
<path d="M162 361 L318 294 L402 294 L558 361 A215 220 0 0 1 162 361 Z" class="f-bone2 k-none"/>
<path d="M154 222 C230 186 300 195 328 200 M566 222 C490 186 420 195 392 200" class="f-none k-bone w3 rnd"/>
<path d="M162 361 L318 294 M558 361 L402 294" class="f-none k-bone w3 rnd"/>
<ellipse cx="360" cy="236" rx="22" ry="13" class="f-bone2 k-bone w2"/>
<text x="250" y="132" text-anchor="middle" class="t-s t-soft">ANTERIOR FOSSA</text>
<text x="213" y="268" text-anchor="middle" class="t-s t-soft">MIDDLE FOSSA</text>
<text x="360" y="474" text-anchor="middle" class="t-s t-soft">POSTERIOR FOSSA</text>
<g data-hs="crib"><rect x="347" y="88" width="26" height="70" rx="6" class="f-bone2 k-ink w2"/><path d="M354 98 V150 M366 98 V150" class="f-none k-ink w3 dot"/><line x1="586" y1="91" x2="374" y2="112" class="lead"/><text x="590" y="95" class="lbl">Cribriform plate</text></g>
<g data-hs="optic"><circle cx="328" cy="205" r="7" class="f-ink k-none"/><circle cx="392" cy="205" r="7" class="f-ink k-none"/><line x1="136" y1="146" x2="321" y2="203" class="lead"/><text x="132" y="150" text-anchor="end" class="lbl">Optic canal</text></g>
<g data-hs="sof"><ellipse cx="296" cy="221" rx="17" ry="5" transform="rotate(27 296 221)" class="f-ink k-none"/><ellipse cx="424" cy="221" rx="17" ry="5" transform="rotate(-27 424 221)" class="f-ink k-none"/><line x1="586" y1="163" x2="440" y2="214" class="lead"/><text x="590" y="160" class="lbl">Superior orbital</text><text x="590" y="175" class="lbl">fissure</text></g>
<g data-hs="rot"><circle cx="305" cy="250" r="5" class="f-ink k-none"/><circle cx="415" cy="250" r="5" class="f-ink k-none"/><line x1="136" y1="231" x2="300" y2="249" class="lead"/><text x="132" y="235" text-anchor="end" class="lbl">F. rotundum</text></g>
<g data-hs="ovale"><ellipse cx="288" cy="281" rx="9" ry="6" class="f-ink k-none"/><ellipse cx="432" cy="281" rx="9" ry="6" class="f-ink k-none"/><line x1="586" y1="264" x2="442" y2="280" class="lead"/><text x="590" y="268" class="lbl">F. ovale</text></g>
<g data-hs="spin"><circle cx="269" cy="297" r="4" class="f-ink k-none"/><circle cx="451" cy="297" r="4" class="f-ink k-none"/><line x1="136" y1="296" x2="264" y2="297" class="lead"/><text x="132" y="300" text-anchor="end" class="lbl">F. spinosum</text></g>
<g data-hs="lac"><polygon points="318,278 330,275 336,284 328,292 319,289" class="f-ink k-none"/><polygon points="402,278 390,275 384,284 392,292 401,289" class="f-ink k-none"/><line x1="586" y1="218" x2="400" y2="279" class="lead"/><text x="590" y="222" class="lbl">F. lacerum</text></g>
<g data-hs="iam"><ellipse cx="242" cy="340" rx="9" ry="5" class="f-ink k-none"/><ellipse cx="478" cy="340" rx="9" ry="5" class="f-ink k-none"/><line x1="136" y1="352" x2="233" y2="341" class="lead"/><text x="132" y="352" text-anchor="end" class="lbl">Internal acoustic</text><text x="132" y="367" text-anchor="end" class="lbl">meatus</text></g>
<g data-hs="jug"><ellipse cx="262" cy="368" rx="13" ry="7" transform="rotate(-25 262 368)" class="f-ink k-none"/><ellipse cx="458" cy="368" rx="13" ry="7" transform="rotate(25 458 368)" class="f-ink k-none"/><line x1="586" y1="368" x2="472" y2="368" class="lead"/><text x="590" y="372" class="lbl">Jugular foramen</text></g>
<g data-hs="magnum"><ellipse cx="360" cy="398" rx="36" ry="46" class="f-csf k-ink w3"/><line x1="136" y1="441" x2="326" y2="412" class="lead"/><text x="132" y="445" text-anchor="end" class="lbl">Foramen magnum</text></g>
<circle cx="318" cy="372" r="4" class="f-ink k-none"/><circle cx="402" cy="372" r="4" class="f-ink k-none"/>
<line x1="586" y1="416" x2="406" y2="374" class="lead"/><text x="590" y="420" class="t-s t-soft">Hypoglossal canal (XII)</text>
<text x="360" y="266" text-anchor="middle" class="t-s t-soft">sella</text>
</svg>`,
      hotspots: [
        { id: 'crib', label: 'Cribriform plate of ethmoid', text: 'About twenty olfactory nerve filaments pass through its sieve. A slit beside the crista galli carries the anterior ethmoidal nerve and vessels. Fracture here gives CSF rhinorrhoea and anosmia.' },
        { id: 'optic', label: 'Optic canal', text: 'In the lesser wing of sphenoid. Transmits the optic nerve with its meninges and the ophthalmic artery, which lies inferolateral to the nerve.' },
        { id: 'sof', label: 'Superior orbital fissure', text: 'Between the greater and lesser wings. Lateral part: lacrimal, frontal, trochlear. Inside the tendinous ring: both divisions of III, nasociliary, abducent. It also carries the ophthalmic veins.' },
        { id: 'rot', label: 'Foramen rotundum', text: 'Maxillary nerve (V2) only. It leads forward into the pterygopalatine fossa.' },
        { id: 'ovale', label: 'Foramen ovale', text: 'MALE: Mandibular nerve, Accessory meningeal artery, Lesser petrosal nerve, Emissary vein. It opens into the infratemporal fossa.' },
        { id: 'spin', label: 'Foramen spinosum', text: 'Middle meningeal artery and the nervus spinosus (meningeal branch of the mandibular nerve). It lies posterolateral to the foramen ovale.' },
        { id: 'lac', label: 'Foramen lacerum', text: 'Filled with cartilage in life. The internal carotid artery crosses its upper part. The greater petrosal nerve joins the deep petrosal nerve here to form the nerve of the pterygoid canal.' },
        { id: 'iam', label: 'Internal acoustic meatus', text: 'On the posterior surface of the petrous temporal. Facial nerve with nervus intermedius, vestibulocochlear nerve and the labyrinthine vessels.' },
        { id: 'jug', label: 'Jugular foramen', text: 'Three parts. Anterior: inferior petrosal sinus. Middle: IX, X, XI. Posterior: sigmoid sinus, which becomes the internal jugular vein.' },
        { id: 'magnum', label: 'Foramen magnum', text: 'Lower medulla with meninges, vertebral arteries, spinal roots of the accessory nerves, anterior and posterior spinal arteries. In front: apical ligament of dens and membrana tectoria.' }
      ],
      caption: 'Interior of the skull base seen from above, front of the head at the top. Notice how the holes of the middle fossa line up in a curve: superior orbital fissure, rotundum, ovale, spinosum.' },

    { t: 'table', title: 'Every hole and its guest list',
      head: ['Opening', 'Bone or site', 'What passes'],
      rows: [
        ['Optic canal', 'Lesser wing of sphenoid', 'Optic nerve, ophthalmic artery'],
        ['Foramen rotundum', 'Greater wing', 'Maxillary nerve (V2)'],
        ['Foramen ovale', 'Greater wing', 'MALE: mandibular n., accessory meningeal a., lesser petrosal n., emissary v.'],
        ['Foramen spinosum', 'Greater wing', 'Middle meningeal artery, nervus spinosus'],
        ['Internal acoustic meatus', 'Petrous temporal', 'VII, VIII, labyrinthine vessels'],
        ['Jugular foramen', 'Petrous and occipital', 'Inferior petrosal sinus; IX, X, XI; sigmoid sinus to IJV'],
        ['Hypoglossal canal', 'Occipital, above the condyle', 'Hypoglossal nerve, meningeal branch of ascending pharyngeal artery'],
        ['Stylomastoid foramen', 'Between styloid and mastoid', 'Facial nerve, stylomastoid artery'],
        ['Petrotympanic fissure', 'Behind the mandibular fossa', 'Chorda tympani, anterior tympanic artery']
      ] },

    { t: 'photo', title: 'A real skull base',
      file: 'Skull foramina labeled.svg',
      caption: 'A photograph of the interior of a dry skull with the main foramina marked. Find the <b>foramen ovale</b> first, then look just behind and lateral to it for the tiny <b>foramen spinosum</b>. The ragged gap medial to them is the foramen lacerum.',
      credit: 'Welleschik, labels by Mcs, CC BY-SA 3.0',
      alt: 'Photograph of the inner surface of the human skull base with foramina labelled' },

    { t: 'mnemonic', title: 'Superior orbital fissure, in order',
      text: 'Live Frankly To See Absolutely No Insult',
      expand: `<p>From lateral to medial: <b>L</b>acrimal, <b>F</b>rontal, <b>T</b>rochlear, <b>S</b>uperior division of oculomotor, <b>A</b>bducent, <b>N</b>asociliary, <b>I</b>nferior division of oculomotor.</p>
<ul><li><b>Lateral part, outside the common tendinous ring:</b> lacrimal, frontal, trochlear (LFT), with the superior ophthalmic vein.</li>
<li><b>Middle part, inside the ring:</b> superior and inferior divisions of III, nasociliary between them, and abducent.</li>
<li><b>Medial part, below the ring:</b> inferior ophthalmic vein.</li></ul>
<p>The optic nerve and ophthalmic artery also pass inside the ring, but through the optic canal.</p>` },

    { t: 'facts', title: 'Views, sutures, soft spots',
      items: [
        'The skull is studied by views called normae: frontalis (front), lateralis (side), occipitalis (back), verticalis (top) and basalis (below).',
        '<mark>Bregma</mark> is where the coronal and sagittal sutures meet. <mark>Lambda</mark> is where the sagittal and lambdoid sutures meet.',
        'The newborn skull has six fontanelles: anterior, posterior, two sphenoidal (anterolateral) and two mastoid (posterolateral).',
        'The <mark>anterior fontanelle</mark> is diamond shaped, lies at the bregma and closes by about <mark>18 months</mark>. The posterior fontanelle is triangular, lies at the lambda and closes by 2 to 3 months.',
        'A bulging anterior fontanelle suggests raised intracranial pressure. A sunken one suggests dehydration.',
        '<mark>Pterion</mark>: an H-shaped meeting of four bones, <b>frontal, parietal, greater wing of sphenoid and squamous temporal</b>.',
        'The pterion lies about 4 cm above the midpoint of the zygomatic arch and 2.5 cm behind the frontozygomatic suture. Deep to it runs the <mark>anterior (frontal) branch of the middle meningeal artery</mark>.',
        '<mark>Meckel\'s cave</mark> is a pocket of dura near the apex of the petrous temporal, in the middle cranial fossa. It houses the trigeminal ganglion.',
        'Hard palate: the incisive foramen carries the nasopalatine nerves and the ends of the greater palatine vessels. The greater and lesser palatine foramina carry the nerves and vessels of the same names.'
      ] },

    { t: 'photo', title: 'What a blow to the pterion does',
      file: 'EpiduralHematoma.jpg',
      caption: 'CT head showing an <b>extradural haematoma</b>: a bright, <b>lens-shaped (biconvex)</b> collection between bone and dura. The usual source is the middle meningeal artery torn under a fracture at the pterion. The clot is held in by the sutures, where dura is firmly attached, so it bulges inward.',
      credit: 'James Heilman, MD, CC BY-SA 4.0',
      alt: 'Axial CT of the head with a biconvex hyperdense extradural haematoma and skull fracture' },

    { t: 'reveal', title: 'Think first',
      q: 'The greater petrosal nerve and the lesser petrosal nerve sound like twins. Which hole does each one use, and which gland does each one serve?',
      a: 'The greater petrosal nerve (from VII) runs across the foramen lacerum, becomes part of the nerve of the pterygoid canal and serves the lacrimal gland through the pterygopalatine ganglion. The lesser petrosal nerve (from IX) leaves through the foramen ovale to the otic ganglion and serves the parotid.' },

    { t: 'fig', title: 'The five-layer carpet',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">Scalp in section: S, C, A, L, P</text>
<path d="M30 60 H22 V146 H30" class="f-none k-ink w2"/>
<text transform="rotate(-90 14 103)" x="14" y="103" text-anchor="middle" class="t-s t-soft">scalp proper</text>
<g data-hs="skin"><rect x="40" y="60" width="400" height="26" class="f-skin k-ink w2"/><path d="M80 60 L72 40 M150 60 L142 38 M230 60 L224 40 M310 60 L302 38 M390 60 L384 40" class="f-none k-ink w2 rnd"/><text x="470" y="78" class="lbl">S: Skin</text></g>
<g data-hs="ct"><rect x="40" y="86" width="400" height="46" class="f-fat k-ink w2"/><path d="M70 86 V132 M130 86 V132 M190 86 V132 M250 86 V132 M310 86 V132 M370 86 V132 M420 86 V132" class="f-none k-soft w2"/><circle cx="100" cy="109" r="7" class="f-art k-ink w1"/><circle cx="160" cy="109" r="7" class="f-vein k-ink w1"/><circle cx="280" cy="109" r="7" class="f-art k-ink w1"/><circle cx="340" cy="109" r="5" class="f-nerve k-ink w1"/><circle cx="396" cy="109" r="7" class="f-vein k-ink w1"/><text x="470" y="113" class="lbl">C: Connective tissue (dense)</text></g>
<g data-hs="apo"><rect x="40" y="132" width="400" height="14" class="f-grey k-ink w2"/><text x="470" y="144" class="lbl">A: Aponeurosis (galea)</text></g>
<g data-hs="loose"><rect x="40" y="146" width="400" height="36" class="f-a k-ink w2"/><path d="M60 158 H170 M310 158 H425 M60 172 H170 M310 172 H425" class="f-none k-soft w2 dot"/><text x="470" y="169" class="lbl">L: Loose areolar tissue</text></g>
<g data-hs="peri"><rect x="40" y="182" width="400" height="9" class="f-E k-ink w1"/><text x="470" y="194" class="lbl">P: Pericranium</text></g>
<g data-hs="bone"><rect x="40" y="191" width="400" height="64" class="f-bone k-ink w2"/><rect x="40" y="207" width="400" height="32" class="f-bone2 k-none"/><path d="M55 217 H225 M255 217 H425 M55 229 H225 M255 229 H425" class="f-none k-bone w3 dot"/><text x="470" y="228" class="lbl">Skull: two tables and diploe</text></g>
<rect x="40" y="255" width="400" height="9" class="f-grey k-ink w1"/>
<path d="M40 335 Q240 300 440 335 V385 H40 Z" class="f-c k-ink w2"/>
<line x1="240" y1="318" x2="240" y2="350" class="f-none k-ink w2"/>
<text x="90" y="368" class="t-s t-soft">brain</text><text x="52" y="280" class="t-s t-soft">dura</text>
<g data-hs="sinus"><polygon points="200,264 280,264 240,320" class="f-vein k-ink w2"/><line x1="466" y1="298" x2="266" y2="286" class="lead"/><text x="470" y="302" class="lbl">Superior sagittal sinus</text></g>
<g data-hs="emis"><path d="M185 164 H295" class="f-none k-vein w4 rnd"/><path d="M240 164 V272" class="f-none k-vein w6 rnd"/><line x1="466" y1="258" x2="246" y2="232" class="lead"/><text x="470" y="262" class="lbl">Emissary vein</text></g>
<text x="40" y="410" class="t-s t-soft">Vessels and nerves run in layer C, gripped by fibrous septa. Blood and pus spread in layer L.</text>
</svg>`,
      hotspots: [
        { id: 'skin', label: 'Skin', text: 'Thick, hairy and rich in sebaceous glands, so the scalp is the commonest site of sebaceous cysts.' },
        { id: 'ct', label: 'Dense connective tissue', text: 'Fibrous septa bind skin to aponeurosis and hold the vessels. Cut vessels cannot retract, so scalp wounds bleed profusely. The vessels and nerves of the scalp run in this layer.' },
        { id: 'apo', label: 'Epicranial aponeurosis', text: 'The galea aponeurotica, joining the frontal and occipital bellies of occipitofrontalis. A wound gapes only if this layer is cut, most widely when the cut is transverse (coronal).' },
        { id: 'loose', label: 'Loose areolar tissue', text: 'The dangerous layer of the scalp. Blood and pus spread freely here, and the emissary veins that cross it can carry infection to the intracranial venous sinuses.' },
        { id: 'peri', label: 'Pericranium', text: 'Periosteum of the skull. It is loosely attached to bone but firmly fixed at the sutures, so a subperiosteal bleed (cephalhaematoma) takes the shape of one bone.' },
        { id: 'bone', label: 'Skull vault', text: 'Outer table, diploe containing red marrow and diploic veins, and a thinner, more brittle inner table.' },
        { id: 'emis', label: 'Emissary vein', text: 'Valveless veins joining scalp veins to the dural sinuses through foramina, for example the parietal emissary vein to the superior sagittal sinus and the mastoid emissary vein to the sigmoid sinus.' },
        { id: 'sinus', label: 'Superior sagittal sinus', text: 'Lies between the two layers of dura along the attached margin of the falx cerebri. Scalp infection can reach it through emissary veins and cause sinus thrombosis.' }
      ],
      caption: 'Coronal section through the top of the head. Notice that the first three layers are bound together and move as one sheet over the loose fourth layer.' },

    { t: 'photo', title: 'The same section in Gray',
      file: 'Gray1196.png',
      caption: 'Gray\'s plate of the scalp, skull and meninges in coronal section. Trace a vein from the scalp through the bone into the <b>superior sagittal sinus</b>: that is the emissary route. Also note the arachnoid granulations pushing into the sinus.',
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of a coronal section showing layers of scalp, skull, meninges and superior sagittal sinus' },

    { t: 'facts', title: 'Scalp: nerves, arteries, bleeding',
      items: [
        'Each half of the scalp has <mark>ten nerves</mark>: five in front of the auricle and five behind. In each group four are sensory and one is motor.',
        'In front: supratrochlear and supraorbital (V1), zygomaticotemporal (V2), auriculotemporal (V3), and the temporal branch of the facial nerve (motor to frontalis).',
        'Behind: great auricular (C2, C3), lesser occipital (C2), greater occipital (C2, dorsal ramus), third occipital (C3, dorsal ramus), and the posterior auricular branch of the facial nerve (motor to occipitalis).',
        'Five arteries on each side. In front: supratrochlear and supraorbital (from the ophthalmic, so internal carotid) and superficial temporal. Behind: posterior auricular and occipital (external carotid).',
        'Scalp wounds <mark>bleed profusely</mark> because the vessels are held open by the dense connective tissue and anastomose freely. The same rich supply makes them heal well.',
        'Scalp wounds <mark>gape</mark> when the aponeurosis is divided, because the two bellies of occipitofrontalis pull the edges apart.',
        '<mark>Black eye</mark>: blood in the loose areolar layer tracks forward into the eyelids because frontalis has no bony attachment. It cannot pass backward or to the sides, where the occipitalis and aponeurosis are fixed to the superior nuchal and temporal lines.',
        '<mark>Cephalhaematoma</mark> is subperiosteal and stops at the sutures. <mark>Caput succedaneum</mark> is oedema in the superficial layers and crosses the sutures.'
      ] },

    { t: 'fig', title: 'Who feels the face',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Skin of face and scalp: who feels what</text>
<polygon points="215,385 320,362 375,350 430,330 450,335 455,470 305,470 300,400 270,392" class="f-skin k-none"/>
<text x="375" y="430" text-anchor="middle" class="t-s t-soft">neck: C2, C3</text>
<g data-hs="v1"><polygon points="166,252 188,225 204,185 208,150 218,105 245,72 290,52 340,48 400,56 335,120 290,170 268,198 228,204 200,232 190,256 192,266" class="f-a k-ink w1"/><text x="262" y="112" class="lbl t-h">V1</text><text x="246" y="128" class="lbl t-s">Ophthalmic</text></g>
<g data-hs="v2"><polygon points="190,256 200,232 228,204 268,198 290,170 318,165 322,205 300,245 262,285 215,296 192,300 186,285 192,266" class="f-b k-ink w1"/><text x="240" y="246" class="lbl t-h">V2</text><text x="228" y="262" class="lbl t-s">Maxillary</text></g>
<g data-hs="v3"><polygon points="192,300 215,296 262,285 300,245 322,205 318,165 290,170 335,120 400,56 425,69 400,150 420,190 412,235 380,262 345,305 320,362 215,385 192,360 196,335 186,316" class="f-c k-ink w1"/><text x="250" y="335" class="lbl t-h">V3</text><text x="236" y="351" class="lbl t-s">Mandibular</text></g>
<g data-hs="ga"><polygon points="380,262 412,235 420,190 438,262 430,330 375,350 320,362 345,305" class="f-d k-ink w1"/><line x1="526" y1="381" x2="398" y2="322" class="lead"/><text x="530" y="385" class="lbl">Great auricular</text><text x="530" y="400" class="lbl">(C2, C3)</text></g>
<g data-hs="occ"><polygon points="425,69 455,85 495,135 510,195 500,255 470,305 450,335 430,330 438,262 420,190 400,150" class="f-e k-ink w1"/><line x1="526" y1="163" x2="480" y2="180" class="lead"/><text x="530" y="160" class="lbl">Greater and lesser</text><text x="530" y="175" class="lbl">occipital (C2)</text></g>
<polyline points="305,470 300,400 270,392 215,385 192,360 196,335 186,316 192,300 186,285 192,266 166,252 188,225 204,185 208,150 218,105 245,72 290,52 340,48 400,56 455,85 495,135 510,195 500,255 470,305 450,335 455,470" class="f-none k-ink w3 rnd"/>
<ellipse cx="402" cy="222" rx="18" ry="34" class="f-skin k-ink w2"/><path d="M398 200 C410 205 410 235 400 244" class="f-none k-ink w2 rnd"/>
<ellipse cx="248" cy="201" rx="15" ry="6" class="f-white k-ink w2"/><circle cx="246" cy="201" r="4" class="f-ink k-none"/>
<line x1="192" y1="300" x2="215" y2="296" class="f-none k-ink w2"/>
<g data-hs="tip"><circle cx="178" cy="252" r="8" class="f-C k-ink w2"/><line x1="126" y1="244" x2="170" y2="251" class="lead"/><text x="20" y="240" class="lbl">External nasal</text><text x="20" y="255" class="lbl">nerve (V1)</text></g>
<line x1="526" y1="92" x2="388" y2="112" class="lead"/><text x="530" y="90" class="t-s t-soft">V3 climbs in front of the</text><text x="530" y="104" class="t-s t-soft">ear as far as the vertex</text>
<text x="20" y="500" class="t-s t-soft">Left lateral view. The angle of the jaw is the one patch of face that is not trigeminal.</text>
</svg>`,
      hotspots: [
        { id: 'v1', label: 'Ophthalmic division (V1)', text: 'Forehead and scalp up to the vertex, upper eyelid, conjunctiva, cornea, and the dorsum and tip of the nose. Branches on the face: supraorbital, supratrochlear, infratrochlear, lacrimal, external nasal.' },
        { id: 'v2', label: 'Maxillary division (V2)', text: 'Lower eyelid, cheek, side of nose, upper lip and a small patch of the temple. Branches on the face: infraorbital, zygomaticofacial, zygomaticotemporal.' },
        { id: 'v3', label: 'Mandibular division (V3)', text: 'Lower lip, chin, skin over the mandible except its angle, and a strip in front of the ear up to the temple. Branches on the face: mental, buccal, auriculotemporal.' },
        { id: 'ga', label: 'Great auricular nerve (C2, C3)', text: 'Supplies the skin over the angle of the mandible and the parotid gland, and the lower part of the auricle. This is the only part of the face not supplied by the trigeminal nerve.' },
        { id: 'occ', label: 'Occipital nerves', text: 'The greater occipital nerve (dorsal ramus of C2) supplies the back of the scalp up to the vertex. The lesser occipital nerve (C2, cervical plexus) supplies the skin behind the ear.' },
        { id: 'tip', label: 'External nasal nerve', text: 'The terminal branch of the anterior ethmoidal nerve (nasociliary, V1). It supplies the tip of the nose. Vesicles here in herpes zoster ophthalmicus warn of corneal involvement (Hutchinson sign).' }
      ],
      caption: 'Lateral view of the head with the sensory territories coloured. Notice that the three trigeminal zones meet at the eye and the mouth, and that V1 reaches the tip of the nose.' },

    { t: 'facts', title: 'Muscles of expression and their nerve',
      items: [
        'Muscles of facial expression develop from the <mark>second pharyngeal arch</mark>, lie in the superficial fascia and insert into skin. The face has no deep fascia.',
        'All are supplied by the <mark>facial nerve</mark>. The one muscle of the eyelid that is not is levator palpebrae superioris (oculomotor nerve).',
        '<b>Orbicularis oculi</b>: palpebral part closes the lids gently, orbital part screws them shut, lacrimal part helps to pump tears. Paralysis gives lagophthalmos and epiphora.',
        '<b>Orbicularis oris</b> closes and purses the lips. <b>Buccinator</b> presses the cheek against the teeth, keeps food out of the vestibule and helps in blowing and whistling.',
        'Five terminal branches leave the parotid: <mark>Temporal, Zygomatic, Buccal, Marginal mandibular, Cervical</mark>. The cervical branch supplies platysma.',
        'The buccal branch of the facial nerve is <b>motor</b> to buccinator. The buccal nerve of V3 is <b>sensory</b> and only pierces the muscle.',
        '<mark>Structures piercing buccinator</mark>: parotid duct, buccal branch of the mandibular nerve, and the ducts of the molar glands.',
        'Bell palsy (lower motor neuron lesion) paralyses the whole half of the face. An upper motor neuron lesion spares the forehead, which has bilateral cortical supply.'
      ] },

    { t: 'fig', title: 'Veins of the face and the dangerous area',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Facial veins: two back doors to the cavernous sinus</text>
<g data-hs="danger"><polygon points="30,170 95,150 120,215 60,245 25,225" class="f-C k-ink w2 o50"/><path d="M100 185 L140 181 M95 215 L150 205" class="f-none k-vein w3 rnd"/><text x="20" y="268" class="lbl">Dangerous area</text><text x="20" y="283" class="lbl t-s">upper lip, lower nose</text></g>
<g data-hs="facial"><path d="M110 110 L190 300 Q215 350 300 362 L440 372" class="f-none k-vein w6 rnd"/><circle cx="110" cy="110" r="6" class="f-vein k-ink w1"/><text x="102" y="98" text-anchor="end" class="lbl t-s">Angular vein</text><text x="165" y="312" text-anchor="end" class="lbl">Facial vein</text></g>
<g data-hs="sov"><path d="M110 110 C190 62 300 62 380 72" class="f-none k-vein w4 rnd dash"/><text x="170" y="54" class="lbl">Superior ophthalmic vein</text></g>
<g data-hs="deep"><path d="M158 224 C220 236 280 230 326 220" class="f-none k-vein w4 rnd"/><text x="205" y="254" class="lbl">Deep facial vein</text></g>
<g data-hs="plexus"><ellipse cx="380" cy="215" rx="56" ry="32" class="f-b k-vein w3"/><text x="380" y="212" text-anchor="middle" class="lbl t-s">Pterygoid</text><text x="380" y="226" text-anchor="middle" class="lbl t-s">venous plexus</text></g>
<g data-hs="emis"><path d="M388 183 L440 96" class="f-none k-vein w4 rnd dash"/><text x="432" y="142" class="lbl">Emissary veins</text><text x="432" y="157" class="lbl t-s">f. ovale, f. lacerum</text></g>
<g data-hs="cav"><rect x="380" y="50" width="160" height="44" rx="10" class="f-vein k-ink w2"/><text x="460" y="77" text-anchor="middle" class="lbl t-inv">Cavernous sinus</text></g>
<g data-hs="retro"><path d="M590 60 V230" class="f-none k-vein w4 rnd"/><path d="M436 218 L590 230" class="f-none k-vein w4 rnd"/><path d="M590 230 V290" class="f-none k-vein w8 rnd"/><path d="M590 290 L440 372 M590 290 L620 350" class="f-none k-vein w4 rnd"/><text x="600" y="90" class="t-s t-soft">Superficial</text><text x="600" y="104" class="t-s t-soft">temporal vein</text><text x="470" y="246" class="t-s t-soft">Maxillary vein</text><text x="580" y="268" text-anchor="end" class="lbl">Retromandibular vein</text><text x="530" y="372" class="lbl t-s">Anterior division</text></g>
<g data-hs="ejv"><path d="M690 240 L620 350" class="f-none k-vein w4 rnd"/><path d="M620 350 V430" class="f-none k-vein w8 rnd"/><text x="712" y="228" text-anchor="end" class="t-s t-soft">Posterior auricular v.</text><text x="634" y="400" class="lbl t-s">External</text><text x="634" y="414" class="lbl t-s">jugular vein</text></g>
<g data-hs="ijv"><path d="M440 372 V402" class="f-none k-vein w6 rnd"/><path d="M440 402 V436" class="f-none k-vein w12"/><text x="430" y="394" text-anchor="end" class="lbl t-s">Common facial vein</text><text x="454" y="426" class="lbl">Internal jugular vein</text></g>
</svg>`,
      hotspots: [
        { id: 'danger', label: 'Dangerous area of the face', text: 'The upper lip and lower part of the nose. Infection here can cause thrombosis of the facial vein, and the clot can spread to the cavernous sinus because these veins have no effective valves.' },
        { id: 'facial', label: 'Facial vein', text: 'Begins at the medial canthus as the angular vein, formed by the supratrochlear and supraorbital veins. It runs straight down behind the tortuous facial artery and ends by joining the anterior division of the retromandibular vein.' },
        { id: 'sov', label: 'Superior ophthalmic vein', text: 'Connects the angular vein, through the orbit and the superior orbital fissure, with the cavernous sinus. This is the first route of spread.' },
        { id: 'deep', label: 'Deep facial vein', text: 'Passes back over buccinator and deep to the ramus to join the pterygoid venous plexus. This is the second route of spread.' },
        { id: 'plexus', label: 'Pterygoid venous plexus', text: 'A network around the lateral pterygoid in the infratemporal fossa. It drains mainly into the maxillary vein and communicates with the cavernous sinus.' },
        { id: 'emis', label: 'Emissary veins', text: 'Join the pterygoid plexus to the cavernous sinus through the foramen ovale, the foramen lacerum and the emissary sphenoidal foramen.' },
        { id: 'cav', label: 'Cavernous sinus', text: 'Lies beside the body of the sphenoid. Thrombosis here gives a painful, swollen, protruding eye with ophthalmoplegia from involvement of III, IV, V1 and VI.' },
        { id: 'retro', label: 'Retromandibular vein', text: 'Formed in the parotid by the superficial temporal and maxillary veins. Its anterior division joins the facial vein to form the common facial vein. Its posterior division joins the posterior auricular vein.' },
        { id: 'ejv', label: 'External jugular vein', text: 'Formed by the posterior division of the retromandibular vein and the posterior auricular vein. It crosses sternocleidomastoid and ends in the subclavian vein.' },
        { id: 'ijv', label: 'Common facial and internal jugular veins', text: 'The common facial vein, formed by the facial vein and the anterior division of the retromandibular vein, drains into the internal jugular vein.' }
      ],
      caption: 'Schematic of the veins of the right side of the face, front of the face to the left. Notice the two dashed and solid routes that lead from the facial vein up to the cavernous sinus.' },

    { t: 'steps', title: 'The facial artery, start to finish',
      items: [
        { h: 'Origin', p: 'A branch of the external carotid artery in the carotid triangle, just above the tip of the greater cornu of the hyoid.' },
        { h: 'Cervical loop', p: 'Runs up deep to the posterior belly of digastric and grooves the posterior end of the submandibular gland. Here it gives the ascending palatine, tonsillar, glandular and submental branches.' },
        { h: 'Entering the face', p: 'Curls round the lower border of the mandible at the <mark>anteroinferior angle of masseter</mark>, where its pulse is felt and it can be compressed.' },
        { h: 'On the face', p: 'Runs a <mark>tortuous</mark> course to the angle of the mouth and the side of the nose, giving the inferior labial, superior labial and lateral nasal branches. The slack allows for movements of the jaw, lips and cheek.' },
        { h: 'Termination', p: 'Ends at the medial canthus as the angular artery. Here it meets the <mark>dorsal nasal branch of the ophthalmic artery</mark>: an anastomosis between the external and internal carotid systems.' }
      ] },

    { t: 'table', title: 'Lymph drainage of the face',
      head: ['Territory', 'Area drained', 'Nodes'],
      rows: [
        ['Upper', 'Most of forehead, lateral halves of eyelids, conjunctiva, lateral cheek, parotid region', 'Preauricular (parotid)'],
        ['Middle', 'Median strip of forehead, medial halves of eyelids, nose, upper lip, lateral lower lip, medial cheek', 'Submandibular'],
        ['Lower', 'Central part of lower lip and chin', 'Submental'],
        ['Scalp in front of auricle', 'Frontal and temporal scalp', 'Preauricular'],
        ['Scalp behind auricle', 'Parietal and occipital scalp', 'Mastoid and occipital']
      ] },

    { t: 'facts', title: 'Eyelids and tears',
      items: [
        'Layers of the eyelid from outside in: skin, loose areolar tissue, palpebral part of orbicularis oculi, tarsal plate with the orbital septum, and conjunctiva.',
        '<mark>Meibomian (tarsal) glands</mark> are modified sebaceous glands inside the tarsal plate. A chronic granuloma of one is a chalazion.',
        'Glands of <b>Zeis</b> are sebaceous glands of the lash follicles. Glands of <b>Moll</b> are modified sweat glands. Acute infection of a Zeis gland is a stye (external hordeolum).',
        'The upper lid is raised by levator palpebrae superioris (III) and by the smooth superior tarsal muscle of Muller (sympathetic). This is why Horner syndrome gives only a partial ptosis.',
        'The lacrimal gland has orbital and palpebral parts, separated by the aponeurosis of the levator. Its ducts open into the lateral part of the superior fornix.',
        'Tears pass: puncta, canaliculi, lacrimal sac, nasolacrimal duct. The duct opens into the <mark>inferior meatus</mark> of the nose, guarded by the lacrimal fold (valve of Hasner).'
      ] },

    { t: 'steps', title: 'How the lacrimal gland is told to weep',
      items: [
        { h: 'Lacrimatory nucleus', p: 'Preganglionic parasympathetic neurons lie in the pons, beside the superior salivatory nucleus. Fibres leave in the nervus intermedius of the facial nerve.' },
        { h: 'Greater petrosal nerve', p: 'Leaves the facial nerve at the geniculate ganglion without relaying and runs forward to the foramen lacerum.' },
        { h: 'Nerve of the pterygoid canal', p: 'At the foramen lacerum the greater petrosal is joined by the deep petrosal nerve (sympathetic). Together they form the Vidian nerve.' },
        { h: 'Pterygopalatine ganglion', p: 'The parasympathetic fibres <mark>relay here</mark>. Sympathetic fibres pass straight through.' },
        { h: 'Zygomatic nerve to lacrimal nerve', p: 'Postganglionic fibres join the maxillary nerve, travel in its zygomatic branch and the zygomaticotemporal nerve, then cross by a communicating twig to the lacrimal nerve (V1), which delivers them to the gland.' }
      ] },

    { t: 'clinical', title: 'At the bedside',
      items: [
        { h: 'Extradural haematoma', p: 'A blow to the temple fractures the thin bone at the pterion and tears the anterior branch of the middle meningeal artery. There is a lucid interval, then rising pressure. The burr hole is made at the pterion.' },
        { h: 'Cavernous sinus thrombosis from a boil on the lip', p: 'Squeezing a boil in the dangerous area can send infected clot along the facial vein to the cavernous sinus, by the superior ophthalmic vein or by the deep facial vein and pterygoid plexus.' },
        { h: 'Jugular foramen syndrome', p: 'A lesion at the jugular foramen paralyses IX, X and XI together: loss of gag, hoarseness and palatal droop, and weakness of sternocleidomastoid and trapezius. The hypoglossal nerve escapes because it has its own canal.' },
        { h: 'Bell palsy', p: 'Compression of the facial nerve in its canal paralyses all the muscles of expression on that side. The eye cannot close, food collects in the vestibule because buccinator is weak, and the mouth is pulled to the normal side.' }
      ] },

    { t: 'reveal', title: 'One last check',
      q: 'A newborn has a soft swelling over one parietal bone that appeared some hours after birth and does not cross the sagittal suture. Which layer holds the blood?',
      a: 'It lies between the pericranium and the bone: a cephalhaematoma. The pericranium is tied down at the sutures, so the swelling is limited to one bone. Caput succedaneum is present at birth, lies in the superficial layers and crosses sutures.' }
  ],

  cards: [
    { q: 'Which four bones meet at the pterion?', a: 'Frontal, parietal, greater wing of sphenoid, squamous temporal.' },
    { q: 'Which vessel lies deep to the pterion?', a: 'Anterior (frontal) branch of the middle meningeal artery.' },
    { q: 'When does the anterior fontanelle close?', a: 'By about 18 months.' },
    { q: 'Contents of the foramen ovale?', a: 'Mandibular nerve, accessory meningeal artery, lesser petrosal nerve, emissary vein (MALE).' },
    { q: 'Contents of the foramen spinosum?', a: 'Middle meningeal artery and nervus spinosus.' },
    { q: 'Which nerves pass through the middle part of the jugular foramen?', a: 'Glossopharyngeal, vagus and accessory nerves.' },
    { q: 'Which nerves pass through the superior orbital fissure outside the tendinous ring?', a: 'Lacrimal, frontal and trochlear.' },
    { q: 'Which nerve is formed at the foramen lacerum?', a: 'Nerve of the pterygoid canal: greater petrosal plus deep petrosal.' },
    { q: 'What lies in Meckel\'s cave?', a: 'The trigeminal ganglion.' },
    { q: 'Which is the dangerous layer of the scalp?', a: 'Loose areolar tissue, the fourth layer.' },
    { q: 'In which layer do scalp vessels and nerves run?', a: 'Dense connective tissue, the second layer.' },
    { q: 'Which nerve supplies skin over the angle of the mandible?', a: 'Great auricular nerve (C2, C3).' },
    { q: 'Which nerve supplies the tip of the nose?', a: 'External nasal nerve, from the anterior ethmoidal (V1).' },
    { q: 'Which branch of the facial nerve supplies platysma?', a: 'Cervical branch.' },
    { q: 'Name the structures piercing buccinator.', a: 'Parotid duct, buccal nerve of V3, ducts of molar glands.' },
    { q: 'Which veins form the external jugular vein?', a: 'Posterior division of retromandibular vein and posterior auricular vein.' },
    { q: 'Where does the nasolacrimal duct open?', a: 'Inferior meatus of the nose.' },
    { q: 'Where do secretomotor fibres to the lacrimal gland relay?', a: 'Pterygopalatine ganglion.' }
  ],

  quiz: [
    { q: 'A cricketer is struck on the side of the head, recovers, and collapses two hours later. CT shows a biconvex collection. The torn vessel entered the skull through the:',
      opts: ['Foramen ovale', 'Foramen spinosum', 'Foramen rotundum', 'Foramen lacerum'], ans: 1,
      why: 'This is an extradural haematoma from the middle meningeal artery, which enters through the foramen spinosum. The accessory meningeal artery, not the middle meningeal, uses the foramen ovale.' },
    { q: 'All of the following pass through the foramen ovale EXCEPT:',
      opts: ['Mandibular nerve', 'Lesser petrosal nerve', 'Accessory meningeal artery', 'Greater petrosal nerve'], ans: 3,
      why: 'MALE: mandibular nerve, accessory meningeal artery, lesser petrosal nerve, emissary vein. The greater petrosal nerve runs to the foramen lacerum.' },
    { q: 'Which structure passes through the superior orbital fissure within the common tendinous ring?',
      opts: ['Nasociliary nerve', 'Trochlear nerve', 'Frontal nerve', 'Lacrimal nerve'], ans: 0,
      why: 'The ring transmits both divisions of the oculomotor nerve, the nasociliary nerve and the abducent nerve. Lacrimal, frontal and trochlear pass lateral to the ring.' },
    { q: 'The sigmoid sinus leaves the skull through which part of the jugular foramen?',
      opts: ['Anterior part', 'Middle part', 'Posterior part', 'It leaves through the mastoid foramen'], ans: 2,
      why: 'Anterior: inferior petrosal sinus. Middle: IX, X, XI. Posterior: sigmoid sinus, continuing as the internal jugular vein.' },
    { q: 'The dangerous layer of the scalp is so called because:',
      opts: ['It contains the main arteries of the scalp', 'Emissary veins crossing it can carry infection to the dural sinuses', 'It is firmly attached to the sutures', 'Wounds limited to it gape widely'], ans: 1,
      why: 'Pus and blood spread easily in the loose areolar layer and the emissary veins in it open into intracranial sinuses. The arteries run in the dense connective tissue layer.' },
    { q: 'Profuse bleeding from a small scalp laceration is best explained by:',
      opts: ['Absence of venous valves', 'High pressure in the superficial temporal artery', 'Vessel walls held open by dense fibrous tissue', 'Lack of anastomoses between scalp arteries'], ans: 2,
      why: 'The vessels lie in dense connective tissue whose septa are attached to their walls, so the cut ends cannot retract and close. Anastomoses are in fact rich.' },
    { q: 'A blow to the forehead is followed next day by bruising of both eyelids. The blood has tracked in the:',
      opts: ['Subcutaneous dense connective tissue', 'Subperiosteal plane', 'Diploe', 'Loose areolar tissue deep to the aponeurosis'], ans: 3,
      why: 'Frontalis has no bony attachment in front, so blood in the loose areolar layer gravitates into the eyelids. The subperiosteal plane is closed at the sutures.' },
    { q: 'Sensation is lost over the angle of the mandible after a neck dissection. The nerve injured is the:',
      opts: ['Great auricular nerve', 'Auriculotemporal nerve', 'Buccal branch of mandibular nerve', 'Transverse cervical nerve'], ans: 0,
      why: 'Skin over the angle of the mandible and the parotid is supplied by the great auricular nerve (C2, C3), the only non-trigeminal cutaneous supply of the face.' },
    { q: 'Which of the following muscles is NOT supplied by the facial nerve?',
      opts: ['Buccinator', 'Platysma', 'Levator palpebrae superioris', 'Orbicularis oculi'], ans: 2,
      why: 'Levator palpebrae superioris is an extraocular muscle supplied by the oculomotor nerve. The others are second arch muscles supplied by the facial nerve.' },
    { q: 'A boil on the upper lip is squeezed. Three days later the patient has a painful proptosed eye with ophthalmoplegia. Infection most likely reached the cavernous sinus through the:',
      opts: ['Retromandibular vein', 'External jugular vein', 'Common facial vein', 'Deep facial vein and pterygoid plexus'], ans: 3,
      why: 'From the dangerous area the facial vein communicates with the cavernous sinus by the superior ophthalmic vein and by the deep facial vein, pterygoid plexus and emissary veins.' },
    { q: 'All of the following pierce the buccinator EXCEPT:',
      opts: ['Parotid duct', 'Buccal branch of facial nerve', 'Buccal branch of mandibular nerve', 'Ducts of molar glands'], ans: 1,
      why: 'The buccal branch of the facial nerve supplies buccinator from its outer surface and does not pierce it. The sensory buccal nerve of V3 pierces it to reach the mucosa.' },
    { q: 'The anastomosis at the medial angle of the eye is between the facial artery and a branch of the:',
      opts: ['Ophthalmic artery', 'Maxillary artery', 'Superficial temporal artery', 'Transverse facial artery'], ans: 0,
      why: 'The angular end of the facial artery (external carotid) meets the dorsal nasal branch of the ophthalmic artery (internal carotid).' },
    { q: 'Carcinoma of the central part of the lower lip spreads first to the:',
      opts: ['Preauricular nodes', 'Submandibular nodes', 'Submental nodes', 'Jugulodigastric node'], ans: 2,
      why: 'The central lower lip and chin drain to the submental nodes. The lateral parts of the lower lip drain to the submandibular nodes.' },
    { q: 'Preganglionic secretomotor fibres for the lacrimal gland travel in the:',
      opts: ['Lesser petrosal nerve', 'Deep petrosal nerve', 'Chorda tympani', 'Greater petrosal nerve'], ans: 3,
      why: 'They leave the facial nerve in the greater petrosal nerve and relay in the pterygopalatine ganglion. The deep petrosal nerve is sympathetic and the lesser petrosal serves the parotid.' }
  ]
});
