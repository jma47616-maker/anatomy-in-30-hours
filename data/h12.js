ANAT.lesson({
  id: 'h12',
  hour: 12,
  module: 'headneck',
  title: 'Trigeminal nerve, chewing muscles and the parotid',
  hook: 'One nerve feels the whole face and moves the jaw. Follow its third division down and you meet every structure of the deep face on the way.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Picture a <b>three-pronged fork</b> pushed forward out of the skull. The handle is the trigeminal ganglion, resting in a little pocket of dura. The top prong goes to the eye and forehead, the middle prong to the cheek and upper teeth, and the bottom prong to the lower jaw. Only the bottom prong, the <b>mandibular nerve</b>, carries motor wires, and those wires run the chewing muscles.</p>
<p>The deep face is a small, busy workshop behind the jaw. The <b>lateral pterygoid</b> muscle is the workbench in the middle. The maxillary artery crosses the bench, the mandibular nerve splits just above it, and a venous plexus surrounds it. Beside the workshop sits the <b>parotid gland</b>, with the facial nerve threaded through it like wire through a sponge.</p>` },

    { t: 'fig', title: 'The mandibular nerve as a tree',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Mandibular nerve (V3): one trunk, two divisions</text>
<text x="40" y="52" class="t-s t-soft">anterior</text><text x="690" y="52" text-anchor="end" class="t-s t-soft">posterior</text>
<ellipse cx="360" cy="56" rx="34" ry="10" class="f-bone2 k-ink w2"/><text x="318" y="52" text-anchor="end" class="t-s t-soft">foramen ovale</text>
<path d="M360 56 V130" class="f-none k-nerve w8 rnd"/>
<path d="M360 130 L220 180 M360 130 L500 180" class="f-none k-nerve w6 rnd"/>
<text x="205" y="168" text-anchor="end" class="t-b">Anterior division</text><text x="520" y="146" text-anchor="middle" class="t-b">Posterior division</text>
<g data-hs="nmp"><path d="M360 104 L236 84" class="f-none k-nerve w4 rnd"/><circle cx="300" cy="94" r="9" class="f-A k-ink w2"/><text x="230" y="82" text-anchor="end" class="lbl">N. to medial pterygoid</text></g>
<text x="262" y="122" class="t-s t-soft">otic ganglion</text>
<g data-hs="spin"><path d="M360 92 L470 70" class="f-none k-nerve w4 rnd"/><text x="476" y="74" class="lbl">Nervus spinosus</text></g>
<g data-hs="antm"><path d="M220 180 L70 262 M220 180 L140 296 M220 180 L228 326" class="f-none k-nerve w4 rnd"/><text x="70" y="280" text-anchor="middle" class="lbl t-s">Masseteric</text><text x="132" y="314" text-anchor="middle" class="lbl t-s">Deep temporal</text><text x="228" y="344" text-anchor="middle" class="lbl t-s">N. to lateral</text><text x="228" y="357" text-anchor="middle" class="lbl t-s">pterygoid</text></g>
<g data-hs="buccal"><path d="M220 180 L320 296" class="f-none k-nerve2 w4 rnd dash"/><text x="330" y="314" text-anchor="middle" class="lbl">Buccal nerve</text><text x="330" y="328" text-anchor="middle" class="t-s t-soft">(sensory)</text></g>
<circle cx="220" cy="180" r="8" class="f-nerve k-ink w2"/><circle cx="500" cy="180" r="8" class="f-nerve k-ink w2"/>
<g data-hs="atn"><path d="M500 180 C535 160 580 160 612 184 M500 180 C535 204 580 206 612 184 M612 184 L690 150" class="f-none k-nerve w4 rnd"/><circle cx="556" cy="183" r="9" class="f-art k-ink w1"/><text x="596" y="214" class="lbl">Auriculotemporal</text></g>
<text x="546" y="226" class="t-s t-art">MMA</text>
<g data-hs="lingual"><path d="M500 180 C490 260 470 330 440 400" class="f-none k-nerve w6 rnd"/><text x="432" y="404" text-anchor="end" class="lbl">Lingual nerve</text></g>
<g data-hs="ian"><path d="M500 180 C530 240 550 290 560 330 L606 426" class="f-none k-nerve w6 rnd"/><text x="574" y="338" class="lbl">Inferior alveolar</text><text x="606" y="392" class="t-s t-soft">in mandibular canal</text></g>
<g data-hs="chorda"><path d="M650 258 L486 270" class="f-none k-nerve2 w4 rnd dash"/><text x="566" y="290" class="lbl">Chorda tympani (VII)</text></g>
<g data-hs="myl"><path d="M556 318 L506 392" class="f-none k-nerve w4 rnd"/><text x="500" y="410" text-anchor="middle" class="lbl">N. to mylohyoid</text></g>
<g data-hs="mental"><circle cx="610" cy="434" r="8" class="f-nerve k-ink w2"/><text x="610" y="460" text-anchor="middle" class="lbl">Mental nerve</text></g>
<text x="20" y="490" class="t-s t-soft">Anterior division: all motor except the buccal nerve.</text>
<text x="20" y="506" class="t-s t-soft">Posterior division: all sensory except the nerve to mylohyoid.</text>
</svg>`,
      hotspots: [
        { id: 'nmp', label: 'Nerve to medial pterygoid', text: 'From the trunk. It passes through the otic ganglion without relay and also supplies tensor veli palatini and tensor tympani.' },
        { id: 'spin', label: 'Nervus spinosus', text: 'Meningeal branch of the trunk. It re-enters the skull through the foramen spinosum with the middle meningeal artery to supply the dura of the middle cranial fossa.' },
        { id: 'antm', label: 'Motor branches of the anterior division', text: 'Masseteric nerve to masseter, two deep temporal nerves to temporalis and the nerve to lateral pterygoid. The masseteric nerve also supplies the temporomandibular joint.' },
        { id: 'buccal', label: 'Buccal nerve', text: 'The only sensory branch of the anterior division. It pierces buccinator without supplying it and carries sensation from the skin and mucosa of the cheek and the buccal gum of the lower molars.' },
        { id: 'atn', label: 'Auriculotemporal nerve', text: 'Arises by two roots that encircle the middle meningeal artery. It supplies the temporomandibular joint, auricle, external meatus and temple, and carries secretomotor fibres from the otic ganglion to the parotid.' },
        { id: 'lingual', label: 'Lingual nerve', text: 'General sensation from the anterior two thirds of the tongue, floor of mouth and lingual gum. It lies against the mandible beside the third molar and then loops under the submandibular duct.' },
        { id: 'chorda', label: 'Chorda tympani', text: 'Branch of the facial nerve that joins the lingual nerve from behind. It carries taste from the anterior two thirds of the tongue and preganglionic fibres for the submandibular ganglion.' },
        { id: 'ian', label: 'Inferior alveolar nerve', text: 'Enters the mandibular foramen and runs in the mandibular canal to supply the lower teeth. It is the nerve blocked at the lingula for dental work.' },
        { id: 'myl', label: 'Nerve to mylohyoid', text: 'The only motor branch of the posterior division, given off just before the inferior alveolar nerve enters the mandibular foramen. It supplies mylohyoid and the anterior belly of digastric.' },
        { id: 'mental', label: 'Mental nerve', text: 'Terminal branch of the inferior alveolar nerve. It leaves by the mental foramen, below the second premolar, to supply the skin of the chin and the lower lip.' }
      ],
      caption: 'Schematic of the right mandibular nerve seen from the side. Notice the two roots of the auriculotemporal nerve looping round the middle meningeal artery.' },

    { t: 'photo', title: 'The real branches',
      file: 'Gray781.png',
      caption: 'Gray\'s dissection of the mandibular division. Find the <b>lingual nerve</b> running forward in front of the <b>inferior alveolar nerve</b>, and the buccal nerve passing forward to the cheek. The auriculotemporal nerve turns back behind the neck of the mandible.',
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of the mandibular division of the trigeminal nerve and its branches' },

    { t: 'facts', title: 'Ganglion, nuclei and the first two divisions',
      items: [
        'The trigeminal ganglion lies in Meckel\'s cave. The motor root passes under the ganglion and joins only the mandibular division.',
        'Four nuclei: <b>mesencephalic</b> (proprioception), <b>principal sensory</b> in the pons (touch), <b>spinal</b> (pain and temperature, reaching down to C2) and the <b>motor</b> nucleus in the pons.',
        'Ophthalmic division, <mark>NFL</mark>: Nasociliary, Frontal, Lacrimal. All three enter the orbit through the superior orbital fissure.',
        'Nasociliary branches: sensory root to the ciliary ganglion, long ciliary nerves, posterior ethmoidal, anterior ethmoidal and infratrochlear.',
        '<mark>Corneal reflex</mark>: afferent is the nasociliary branch of V1 through the long ciliary nerves, efferent is the facial nerve to orbicularis oculi.',
        'The maxillary nerve leaves by the foramen rotundum, crosses the pterygopalatine fossa, enters the orbit through the inferior orbital fissure and emerges on the face as the <mark>infraorbital nerve</mark>.',
        'Maxillary branches: meningeal, two ganglionic, zygomatic, posterior superior alveolar, middle and anterior superior alveolar, then palpebral, nasal and superior labial branches on the face.',
        'Upper teeth are supplied by the three superior alveolar nerves (V2). Lower teeth are supplied by the inferior alveolar nerve (V3).'
      ] },

    { t: 'table', title: 'Pterygopalatine fossa: seven doors',
      head: ['Opening', 'Leads to', 'What passes'],
      rows: [
        ['Foramen rotundum', 'Middle cranial fossa', 'Maxillary nerve'],
        ['Pterygoid canal', 'Foramen lacerum', 'Nerve and artery of the pterygoid canal'],
        ['Palatovaginal canal', 'Nasopharynx', 'Pharyngeal nerve and artery'],
        ['Sphenopalatine foramen', 'Nasal cavity', 'Sphenopalatine artery, nasopalatine and posterior superior nasal nerves'],
        ['Inferior orbital fissure', 'Orbit', 'Infraorbital nerve and vessels, zygomatic nerve'],
        ['Pterygomaxillary fissure', 'Infratemporal fossa', 'Maxillary artery, posterior superior alveolar nerve'],
        ['Greater palatine canal', 'Palate', 'Greater and lesser palatine nerves and vessels']
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'A dentist injects local anaesthetic beside the lingula of the mandible. Why does half of the tongue often go numb as well as the lower teeth and lip?',
      a: 'The inferior alveolar nerve is blocked as it enters the mandibular foramen, which numbs the lower teeth and, through the mental nerve, the lower lip and chin. The lingual nerve lies just in front and medial to it, so the anaesthetic usually reaches it too and the anterior two thirds of the tongue lose sensation.' },

    { t: 'table', title: 'Four muscles of mastication',
      head: ['Muscle', 'From', 'To', 'Action on the mandible'],
      rows: [
        ['Masseter', 'Zygomatic arch', 'Lateral surface of ramus and angle', 'Elevates'],
        ['Temporalis', 'Temporal fossa and fascia', 'Coronoid process, anterior border of ramus', 'Elevates. Posterior fibres retract'],
        ['Medial pterygoid', 'Medial surface of lateral pterygoid plate', 'Medial surface of angle', 'Elevates, helps protrude'],
        ['Lateral pterygoid', 'Greater wing of sphenoid and lateral surface of lateral pterygoid plate', 'Pterygoid fovea on the neck, capsule and disc', 'Depresses and protrudes']
      ] },

    { t: 'facts', title: 'Jaw movements and the joint',
      items: [
        'All four muscles develop from the <mark>first pharyngeal arch</mark> and are supplied by the <mark>mandibular nerve</mark>.',
        'The <mark>lateral pterygoid is the only muscle of mastication that opens the mouth</mark>. It pulls the head and disc forward on to the articular tubercle. Digastric, mylohyoid and geniohyoid assist.',
        'Side-to-side grinding: the medial and lateral pterygoids of one side push the chin to the opposite side, and the two sides alternate.',
        'If one mandibular nerve is paralysed, the jaw <mark>deviates towards the paralysed side</mark> on opening, pushed across by the healthy lateral pterygoid.',
        'The temporomandibular joint is a <b>synovial condylar</b> joint. Its articular surfaces are covered by fibrocartilage, not hyaline cartilage.',
        'A fibrocartilaginous disc divides it: the <mark>upper compartment allows gliding</mark> (protrusion and retraction), the <mark>lower allows hinge rotation</mark>.',
        'Ligaments: lateral (temporomandibular), <mark>sphenomandibular</mark> from the spine of the sphenoid to the lingula, a remnant of Meckel\'s cartilage, and stylomandibular, a band of deep cervical fascia.',
        'The joint is supplied by the auriculotemporal and masseteric nerves.'
      ] },

    { t: 'photo', title: 'Inside the jaw joint',
      file: 'Gray311.png',
      caption: 'Sagittal section of the temporomandibular joint from Gray. See the <b>articular disc</b> splitting the cavity into upper and lower compartments, and the <b>articular tubercle</b> in front. When the mouth opens wide, the head and disc slide forward on to that tubercle.',
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of a sagittal section through the temporomandibular joint showing the articular disc' },

    { t: 'fig', title: 'Maxillary artery in three parts',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Maxillary artery: three parts, cut by lateral pterygoid</text>
<text x="40" y="62" class="t-s t-soft">posterior</text><text x="690" y="62" text-anchor="end" class="t-s t-soft">anterior</text>
<g data-hs="p1"><rect x="40" y="72" width="240" height="300" class="f-a k-none"/><text x="160" y="94" text-anchor="middle" class="lbl">1st part: mandibular</text></g>
<g data-hs="p2"><rect x="280" y="72" width="160" height="300" class="f-b k-none"/><text x="360" y="94" text-anchor="middle" class="lbl">2nd part: pterygoid</text></g>
<g data-hs="p3"><rect x="440" y="72" width="250" height="300" class="f-d k-none"/><text x="565" y="94" text-anchor="middle" class="lbl">3rd part: pterygopalatine</text></g>
<g data-hs="latpt"><polygon points="300,150 420,132 420,330 300,312" class="f-muscle2 k-ink w2"/><text x="360" y="296" text-anchor="middle" class="lbl t-s t-inv">Lateral pterygoid</text></g>
<path d="M70 220 V176 M100 220 V164 M240 220 V160" class="f-none k-art w2 rnd"/>
<path d="M320 220 V140 M352 220 V136 M308 220 V276 M340 220 V270 M400 220 L414 282" class="f-none k-art w2 rnd"/>
<path d="M520 220 L502 166 M548 220 L536 158" class="f-none k-art w2 rnd"/>
<path d="M475 220 V292" class="f-none k-art w3 rnd"/>
<path d="M40 220 H600" class="f-none k-art w8 rnd"/>
<g data-hs="mma"><path d="M190 220 V130" class="f-none k-art w6 rnd"/><text x="190" y="122" text-anchor="middle" class="lbl">Middle meningeal</text></g>
<g data-hs="ia"><path d="M130 220 V302" class="f-none k-art w6 rnd"/><text x="130" y="320" text-anchor="middle" class="lbl">Inferior alveolar</text></g>
<g data-hs="infra"><path d="M600 220 L686 172" class="f-none k-art w6 rnd"/><text x="690" y="160" text-anchor="end" class="lbl">Infraorbital</text></g>
<g data-hs="spheno"><path d="M600 220 L686 266" class="f-none k-art w8 rnd"/><text x="690" y="292" text-anchor="end" class="lbl">Sphenopalatine</text><text x="690" y="306" text-anchor="end" class="t-s t-soft">artery of epistaxis</text></g>
<g data-hs="gpal"><path d="M580 220 V316" class="f-none k-art w6 rnd"/><text x="590" y="334" text-anchor="middle" class="lbl">Greater palatine</text><text x="590" y="348" text-anchor="middle" class="t-s t-soft">(descending palatine)</text></g>
<text x="50" y="342" class="t-s t-soft">thin twigs: deep auricular,</text><text x="50" y="355" class="t-s t-soft">anterior tympanic,</text><text x="50" y="368" class="t-s t-soft">accessory meningeal</text>
<text x="360" y="350" text-anchor="middle" class="t-s t-soft">masseteric, deep temporal,</text><text x="360" y="363" text-anchor="middle" class="t-s t-soft">pterygoid, buccal</text>
<text x="446" y="306" class="t-s t-soft">posterior superior</text><text x="446" y="319" class="t-s t-soft">alveolar</text>
<text x="452" y="122" class="t-s t-soft">pharyngeal,</text><text x="452" y="135" class="t-s t-soft">artery of pterygoid canal</text>
<text x="40" y="398" class="t-s t-soft">Starts from the external carotid behind the neck of the mandible. Ends in the nose as the sphenopalatine artery.</text>
</svg>`,
      hotspots: [
        { id: 'p1', label: 'First (mandibular) part', text: 'From the neck of the mandible to the lower border of lateral pterygoid. Five branches, all entering bony openings: deep auricular, anterior tympanic, middle meningeal, accessory meningeal, inferior alveolar.' },
        { id: 'mma', label: 'Middle meningeal artery', text: 'Ascends between the two roots of the auriculotemporal nerve and enters the skull through the foramen spinosum. Its anterior branch lies under the pterion and is the usual source of an extradural haematoma.' },
        { id: 'ia', label: 'Inferior alveolar artery', text: 'Runs with the inferior alveolar nerve into the mandibular foramen to supply the lower teeth, and ends as the mental artery.' },
        { id: 'p2', label: 'Second (pterygoid) part', text: 'Runs on or deep to the lower head of lateral pterygoid. It gives only muscular branches: masseteric, deep temporal, pterygoid and buccal.' },
        { id: 'latpt', label: 'Lateral pterygoid', text: 'The key muscle of the infratemporal fossa. It divides the maxillary artery into three parts and the pterygoid venous plexus lies around it.' },
        { id: 'p3', label: 'Third (pterygopalatine) part', text: 'Enters the pterygopalatine fossa through the pterygomaxillary fissure. Branches: posterior superior alveolar, infraorbital, descending palatine, pharyngeal, artery of the pterygoid canal and sphenopalatine.' },
        { id: 'infra', label: 'Infraorbital artery', text: 'Passes through the inferior orbital fissure and infraorbital canal with the nerve and gives the anterior superior alveolar artery.' },
        { id: 'gpal', label: 'Greater palatine artery', text: 'The descending palatine artery runs down the greater palatine canal. Its greater palatine branch runs forward on the hard palate and sends a twig up the incisive canal to the nasal septum.' },
        { id: 'spheno', label: 'Sphenopalatine artery', text: 'The terminal branch. It enters the nose through the sphenopalatine foramen and supplies most of the nasal mucosa. It is the artery of epistaxis and contributes to the Little area on the septum.' }
      ],
      caption: 'Schematic of the right maxillary artery from the side, back of the head to the left. Notice that the first and third parts enter bony holes while the second part feeds only muscles.' },

    { t: 'facts', title: 'Infratemporal fossa in brief',
      items: [
        '<b>Boundaries</b>: ramus of the mandible laterally, lateral pterygoid plate medially, back of the maxilla in front, greater wing of the sphenoid as roof.',
        '<b>Contents</b>: lateral and medial pterygoids, the lower part of temporalis, the maxillary artery, the pterygoid venous plexus, the mandibular nerve with its branches, the chorda tympani and the otic ganglion.',
        'First-part branches of the maxillary artery can be remembered as <mark>DAMIA</mark>: Deep auricular, Anterior tympanic, Middle meningeal, Inferior alveolar, Accessory meningeal.',
        'The <mark>pterygoid venous plexus</mark> drains into the maxillary vein. It connects with the facial vein through the deep facial vein and with the cavernous sinus through emissary veins.',
        'The lingual nerve lies in contact with the mandible medial to the root of the <mark>third molar</mark>, covered only by mucosa. It is at risk during extraction of a wisdom tooth.',
        'On hyoglossus the lingual nerve <mark>loops under the submandibular duct</mark>, crossing it from lateral to medial.'
      ] },

    { t: 'fig', title: 'How the parotid is told to secrete',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Secretomotor path to the parotid</text>
<path d="M230 88 H258 M460 88 H488 M590 116 V178 M490 208 H462 M260 208 H232 M130 236 V298 M230 328 H258" class="f-none k-ink w3"/>
<polygon points="250,82 260,88 250,94" class="f-ink k-none"/><polygon points="480,82 490,88 480,94" class="f-ink k-none"/><polygon points="584,170 590,180 596,170" class="f-ink k-none"/><polygon points="470,202 460,208 470,214" class="f-ink k-none"/><polygon points="240,202 230,208 240,214" class="f-ink k-none"/><polygon points="124,290 130,300 136,290" class="f-ink k-none"/><polygon points="250,322 260,328 250,334" class="f-ink k-none"/>
<g data-hs="nucleus"><rect x="30" y="60" width="200" height="56" rx="10" class="f-a k-ink w2"/><text x="130" y="84" text-anchor="middle" class="lbl">Inferior salivatory</text><text x="130" y="100" text-anchor="middle" class="lbl">nucleus</text></g>
<text x="130" y="134" text-anchor="middle" class="t-s t-soft">medulla</text>
<g data-hs="ix"><rect x="260" y="60" width="200" height="56" rx="10" class="f-a k-ink w2"/><text x="360" y="84" text-anchor="middle" class="lbl">Glossopharyngeal</text><text x="360" y="100" text-anchor="middle" class="lbl">nerve (IX)</text></g>
<g data-hs="jacobson"><rect x="490" y="60" width="200" height="56" rx="10" class="f-a k-ink w2"/><text x="590" y="84" text-anchor="middle" class="lbl">Tympanic branch</text><text x="590" y="100" text-anchor="middle" class="lbl">(Jacobson nerve)</text></g>
<text x="602" y="146" class="t-s t-soft">tympanic</text><text x="602" y="159" class="t-s t-soft">canaliculus</text>
<g data-hs="plexus"><rect x="490" y="180" width="200" height="56" rx="10" class="f-a k-ink w2"/><text x="590" y="204" text-anchor="middle" class="lbl">Tympanic plexus</text><text x="590" y="220" text-anchor="middle" class="lbl t-s">on the promontory</text></g>
<g data-hs="lpn"><rect x="260" y="180" width="200" height="56" rx="10" class="f-a k-ink w2"/><text x="360" y="204" text-anchor="middle" class="lbl">Lesser petrosal</text><text x="360" y="220" text-anchor="middle" class="lbl">nerve</text></g>
<text x="360" y="254" text-anchor="middle" class="t-s t-soft">leaves by the foramen ovale</text>
<g data-hs="otic"><rect x="30" y="180" width="200" height="56" rx="28" class="f-d k-ink w4"/><text x="130" y="213" text-anchor="middle" class="lbl t-b">Otic ganglion</text></g>
<text x="142" y="272" class="t-s t-soft">synapse here</text>
<g data-hs="atn"><rect x="30" y="300" width="200" height="56" rx="10" class="f-b k-ink w2"/><text x="130" y="324" text-anchor="middle" class="lbl">Auriculotemporal</text><text x="130" y="340" text-anchor="middle" class="lbl">nerve (V3)</text></g>
<g data-hs="parotid"><rect x="260" y="300" width="200" height="56" rx="10" class="f-organ k-ink w2"/><text x="360" y="333" text-anchor="middle" class="lbl t-b">Parotid gland</text></g>
<g data-hs="symp"><rect x="490" y="300" width="200" height="56" rx="10" class="f-e k-ink w2 dash"/><text x="590" y="324" text-anchor="middle" class="lbl">Sympathetic fibres</text><text x="590" y="340" text-anchor="middle" class="lbl t-s">pass through, no relay</text></g>
<text x="30" y="392" class="t-s t-soft">Yellow boxes are preganglionic, blue is postganglionic.</text>
<text x="30" y="408" class="t-s t-soft">The otic ganglion hangs on the mandibular nerve but works for the glossopharyngeal nerve.</text>
<text x="30" y="424" class="t-s t-soft">The nerve to medial pterygoid also passes through it without relay.</text>
</svg>`,
      hotspots: [
        { id: 'nucleus', label: 'Inferior salivatory nucleus', text: 'Preganglionic parasympathetic cell bodies in the medulla. Their fibres leave in the glossopharyngeal nerve.' },
        { id: 'ix', label: 'Glossopharyngeal nerve', text: 'Leaves the skull through the middle part of the jugular foramen. Its tympanic branch arises from the inferior ganglion just below the foramen.' },
        { id: 'jacobson', label: 'Tympanic branch (Jacobson nerve)', text: 'Enters the middle ear through the tympanic canaliculus, in the ridge between the jugular fossa and the carotid canal.' },
        { id: 'plexus', label: 'Tympanic plexus', text: 'Lies on the promontory of the medial wall of the middle ear. It supplies the mucosa of the middle ear, mastoid antrum and auditory tube and gives off the lesser petrosal nerve.' },
        { id: 'lpn', label: 'Lesser petrosal nerve', text: 'Runs across the floor of the middle cranial fossa and leaves through the foramen ovale to reach the otic ganglion.' },
        { id: 'otic', label: 'Otic ganglion', text: 'Lies just below the foramen ovale, medial to the mandibular trunk, lateral to tensor veli palatini and in front of the middle meningeal artery. Topographically it belongs to V3, functionally to IX.' },
        { id: 'atn', label: 'Auriculotemporal nerve', text: 'Carries the postganglionic fibres to the parotid. After parotid surgery these fibres may regrow into sweat glands of the skin, causing gustatory sweating (Frey syndrome).' },
        { id: 'parotid', label: 'Parotid gland', text: 'A purely serous gland. Parasympathetic stimulation gives a copious watery secretion.' },
        { id: 'symp', label: 'Sympathetic root', text: 'Postganglionic fibres from the superior cervical ganglion reach the otic ganglion along the middle meningeal artery and pass through without relay. They are vasomotor to the gland.' }
      ],
      caption: 'Flow diagram of the parasympathetic pathway to the parotid. Notice that the only synapse on the whole route is in the otic ganglion.' },

    { t: 'fig', title: 'Parotid gland in horizontal section',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Parotid bed, cut across</text>
<text x="700" y="26" text-anchor="end" class="t-s t-soft">front of face at the top, skin on the left</text>
<path d="M100 80 C60 220 60 340 110 480" class="f-none k-ink w3 rnd"/><text x="28" y="290" class="t-s t-soft">skin</text>
<g data-hs="gland"><path d="M135 135 C190 118 248 122 258 240 L345 245 C385 248 420 270 420 305 C395 345 345 362 300 378 C250 384 200 395 150 402 C108 330 105 215 135 135 Z" class="f-organ k-ink w2"/><text x="194" y="350" class="lbl t-b">Parotid gland</text></g>
<g data-hs="antmed"><ellipse cx="285" cy="170" rx="24" ry="62" class="f-muscle k-ink w2"/><ellipse cx="330" cy="172" rx="14" ry="62" class="f-bone k-bone w2"/><ellipse cx="378" cy="172" rx="24" ry="56" class="f-muscle2 k-ink w2"/><text transform="rotate(-90 289 170)" x="289" y="170" text-anchor="middle" class="lbl t-s t-inv">Masseter</text><text transform="rotate(-90 334 172)" x="334" y="172" text-anchor="middle" class="lbl t-s">Ramus</text><text transform="rotate(-90 382 172)" x="382" y="172" text-anchor="middle" class="lbl t-s t-inv">Medial pterygoid</text></g>
<g data-hs="postmed"><ellipse cx="305" cy="425" rx="52" ry="34" class="f-bone k-bone w2"/><ellipse cx="212" cy="440" rx="40" ry="26" class="f-muscle k-ink w2"/><ellipse cx="382" cy="400" rx="20" ry="15" class="f-muscle2 k-ink w2"/><text x="305" y="430" text-anchor="middle" class="lbl">Mastoid</text><text x="212" y="444" text-anchor="middle" class="lbl t-inv">SCM</text></g>
<g data-hs="deep"><circle cx="440" cy="328" r="9" class="f-bone k-bone w2"/><circle cx="492" cy="372" r="15" class="f-art k-ink w2"/><circle cx="455" cy="425" r="20" class="f-vein k-ink w2"/><line x1="546" y1="318" x2="450" y2="326" class="lead"/><text x="548" y="322" class="lbl">Styloid process</text><line x1="546" y1="372" x2="508" y2="372" class="lead"/><text x="548" y="376" class="lbl">Internal carotid</text><line x1="546" y1="426" x2="476" y2="426" class="lead"/><text x="548" y="430" class="lbl">Internal jugular v.</text></g>
<g data-hs="fn"><path d="M185 385 C172 310 180 230 205 150" class="f-none k-nerve w6 rnd"/><line x1="70" y1="68" x2="196" y2="168" class="lead"/><text x="16" y="62" class="lbl">Facial nerve</text></g>
<g data-hs="rmv"><circle cx="250" cy="278" r="12" class="f-vein k-ink w2"/><line x1="546" y1="221" x2="263" y2="275" class="lead"/><text x="548" y="225" class="lbl">Retromandibular vein</text></g>
<g data-hs="eca"><circle cx="315" cy="302" r="11" class="f-art k-ink w2"/><line x1="546" y1="281" x2="327" y2="300" class="lead"/><text x="548" y="285" class="lbl">External carotid</text></g>
<g data-hs="duct"><path d="M215 127 C222 100 240 86 300 80" class="f-none k-D w6 rnd"/><text x="308" y="78" class="lbl">Parotid duct</text><text x="308" y="92" class="t-s t-soft">turns in at the front of masseter</text></g>
<text x="20" y="504" class="t-s t-soft">From the surface inward: facial nerve, retromandibular vein, external carotid artery.</text>
</svg>`,
      hotspots: [
        { id: 'gland', label: 'Parotid gland', text: 'The largest salivary gland, wedged between the ramus and the mastoid. Its capsule comes from the investing fascia: the superficial layer is thick and unyielding, so swelling is very painful.' },
        { id: 'fn', label: 'Facial nerve', text: 'The most superficial structure in the gland. It enters from behind, divides into temporofacial and cervicofacial trunks and then into five terminal branches, the pes anserinus. It divides the gland into superficial and deep parts.' },
        { id: 'rmv', label: 'Retromandibular vein', text: 'Intermediate in depth. Formed inside the gland by the superficial temporal and maxillary veins.' },
        { id: 'eca', label: 'External carotid artery', text: 'The deepest of the three. It ends in the gland behind the neck of the mandible by dividing into the maxillary and superficial temporal arteries.' },
        { id: 'duct', label: 'Parotid duct (Stensen)', text: 'About 5 cm long. It crosses masseter, turns medially at its anterior border, pierces the buccal pad of fat, buccopharyngeal fascia and buccinator, and opens opposite the upper second molar.' },
        { id: 'antmed', label: 'Anteromedial relations', text: 'The gland is grooved by the posterior border of the ramus, with masseter on its lateral side and medial pterygoid on its medial side.' },
        { id: 'postmed', label: 'Posteromedial relations', text: 'The mastoid process with sternocleidomastoid and the posterior belly of digastric.' },
        { id: 'deep', label: 'Deep relations', text: 'The styloid process and its muscles separate the gland from the internal carotid artery and the internal jugular vein.' }
      ],
      caption: 'Horizontal section through the parotid region, front of the face at the top. Notice the order of the three structures inside the gland from the skin inward.' },

    { t: 'facts', title: 'Parotid facts',
      items: [
        'Secretomotor fibres reach the gland in the auriculotemporal nerve. Sensation from the gland is also auriculotemporal, but the <mark>capsule and overlying skin are supplied by the great auricular nerve</mark> (C2).',
        'The parotid duct can be rolled on the clenched masseter, about a finger\'s breadth below the zygomatic arch. An accessory parotid lobe and the transverse facial artery lie above it.',
        'Its oblique passage between buccinator and the mucosa acts as a valve, so the gland does not inflate when you blow.',
        'In <mark>mumps</mark> the gland swells inside its tight capsule. Pain is worse on chewing because the gland is squeezed between the ramus and the mastoid.',
        'A <mark>parotid abscess</mark> may not fluctuate under the thick fascia. It is drained through a horizontal incision so that branches of the facial nerve are not cut.',
        '<mark>Frey syndrome</mark>: sweating and flushing over the parotid area while eating, after parotid surgery or injury.',
        'Most parotid tumours lie in the superficial part. In superficial parotidectomy the facial nerve is the plane of dissection.'
      ] },

    { t: 'photo', title: 'A swollen parotid',
      file: 'Mumps PHIL 130 lores.jpg',
      caption: 'A child with <b>mumps</b>. The swelling fills the hollow between the jaw and the mastoid and hides the <b>angle of the mandible</b>, which tells you it is the parotid and not a lymph node. The ear lobe is often pushed outward.',
      credit: 'CDC Public Health Image Library (image 130), public domain',
      alt: 'Photograph of a child with bilateral parotid swelling due to mumps' },

    { t: 'facts', title: 'Submandibular and sublingual glands',
      items: [
        'The submandibular gland has a large <b>superficial part</b> in the digastric triangle and a small <b>deep part</b>, continuous round the posterior border of <mark>mylohyoid</mark>.',
        '<mark>Wharton duct</mark> leaves the deep part, runs forward on hyoglossus between the lingual nerve above and the hypoglossal nerve below, and opens on the sublingual papilla beside the frenulum.',
        'Secretomotor path: superior salivatory nucleus, nervus intermedius, facial nerve, <mark>chorda tympani</mark>, lingual nerve, relay in the <mark>submandibular ganglion</mark>, then to the submandibular and sublingual glands.',
        'The submandibular ganglion hangs from the lingual nerve on hyoglossus.',
        'Salivary stones are commonest in the submandibular duct. Its secretion is more viscous and the duct runs uphill.',
        'The sublingual gland is the smallest and mostly mucous. It raises the sublingual fold and opens by many small ducts on that fold.',
        '<mark>Hyoglossus is the key muscle</mark>. Superficial to it: lingual nerve, submandibular ganglion, deep part of the gland with its duct, and hypoglossal nerve. Deep to it: glossopharyngeal nerve, stylohyoid ligament and lingual artery.'
      ] },

    { t: 'table', title: 'Teeth in brief',
      head: ['Point', 'Deciduous', 'Permanent'],
      rows: [
        ['Number', '20', '32'],
        ['First to erupt', 'Lower central incisor, about 6 months', 'First molar, about 6 years'],
        ['Complete by', 'About 2 years', 'Third molar at 17 to 25 years'],
        ['Upper teeth nerve', 'Superior alveolar nerves (V2)', 'Superior alveolar nerves (V2)'],
        ['Lower teeth nerve', 'Inferior alveolar nerve (V3)', 'Inferior alveolar nerve (V3)']
      ] },

    { t: 'clinical', title: 'At the bedside',
      items: [
        { h: 'Dislocation of the jaw', p: 'On a wide yawn the head of the mandible slips forward over the articular tubercle into the infratemporal fossa, so dislocation is anterior and the mouth stays open. To reduce it, press down on the lower molars with the thumbs and then push the jaw backward while lifting the chin.' },
        { h: 'Trigeminal neuralgia', p: 'Bouts of severe stabbing pain in the territory of one division, most often the maxillary or mandibular, set off by touching a trigger zone. The ganglion can be reached by a needle passed through the foramen ovale.' },
        { h: 'Referred earache', p: 'A carious lower tooth or an ulcer on the tongue can be felt as pain in the ear, because the auriculotemporal nerve shares the mandibular division with the inferior alveolar and lingual nerves.' },
        { h: 'Lost corneal reflex', p: 'Touching the cornea gives no blink on either side when V1 is damaged. If the facial nerve is damaged instead, the patient feels the touch and only the opposite eye blinks.' }
      ] },

    { t: 'reveal', title: 'One last check',
      q: 'After a superficial parotidectomy a patient notices beads of sweat on the cheek every time he eats. Which fibres have gone astray, and where did they come from?',
      a: 'Postganglionic parasympathetic fibres from the otic ganglion, which travel in the auriculotemporal nerve to the parotid, were cut and have regrown into the sweat glands and vessels of the overlying skin. A stimulus to salivate now causes sweating and flushing: Frey syndrome.' }
  ],

  cards: [
    { q: 'Which division of the trigeminal nerve carries motor fibres?', a: 'Mandibular division only.' },
    { q: 'Which is the only sensory branch of the anterior division of V3?', a: 'Buccal nerve.' },
    { q: 'Which is the only motor branch of the posterior division of V3?', a: 'Nerve to mylohyoid.' },
    { q: 'Which muscles does the nerve to medial pterygoid supply?', a: 'Medial pterygoid, tensor veli palatini and tensor tympani.' },
    { q: 'Which artery passes between the two roots of the auriculotemporal nerve?', a: 'Middle meningeal artery.' },
    { q: 'Which muscles does the nerve to mylohyoid supply?', a: 'Mylohyoid and anterior belly of digastric.' },
    { q: 'Which muscle of mastication opens the mouth?', a: 'Lateral pterygoid.' },
    { q: 'To which side does the jaw deviate in unilateral mandibular nerve palsy?', a: 'Towards the paralysed side.' },
    { q: 'Which movement occurs in the upper compartment of the TMJ?', a: 'Gliding: protrusion and retraction.' },
    { q: 'Which ligament of the TMJ is a remnant of Meckel\'s cartilage?', a: 'Sphenomandibular ligament.' },
    { q: 'Which muscle divides the maxillary artery into three parts?', a: 'Lateral pterygoid.' },
    { q: 'Which artery is called the artery of epistaxis?', a: 'Sphenopalatine artery.' },
    { q: 'Where do parotid secretomotor fibres relay?', a: 'Otic ganglion.' },
    { q: 'Structures in the parotid from superficial to deep?', a: 'Facial nerve, retromandibular vein, external carotid artery.' },
    { q: 'Where does the parotid duct open?', a: 'Vestibule of the mouth opposite the upper second molar.' },
    { q: 'Which nerve supplies the parotid capsule?', a: 'Great auricular nerve (C2).' },
    { q: 'How does the lingual nerve cross the submandibular duct?', a: 'It loops under the duct from lateral to medial.' },
    { q: 'Which structures lie deep to hyoglossus?', a: 'Glossopharyngeal nerve, stylohyoid ligament, lingual artery.' }
  ],

  quiz: [
    { q: 'All of the following are branches of the posterior division of the mandibular nerve EXCEPT:',
      opts: ['Lingual nerve', 'Auriculotemporal nerve', 'Buccal nerve', 'Inferior alveolar nerve'], ans: 2,
      why: 'The buccal nerve is the sensory branch of the anterior division. The posterior division gives the auriculotemporal, lingual and inferior alveolar nerves.' },
    { q: 'Tensor tympani is supplied by a branch that arises from the:',
      opts: ['Trunk of the mandibular nerve', 'Anterior division of the mandibular nerve', 'Facial nerve in the middle ear', 'Tympanic plexus'], ans: 0,
      why: 'The nerve to medial pterygoid arises from the trunk and supplies tensor tympani and tensor veli palatini through the otic ganglion, without relay. The facial nerve supplies stapedius.' },
    { q: 'A patient with a lesion of the right mandibular nerve is asked to open the mouth. The chin will:',
      opts: ['Stay in the midline', 'Deviate to the left', 'Be pulled backward', 'Deviate to the right'], ans: 3,
      why: 'The intact left lateral pterygoid pushes the jaw across to the paralysed right side.' },
    { q: 'Which muscle of mastication depresses the mandible?',
      opts: ['Temporalis', 'Lateral pterygoid', 'Medial pterygoid', 'Masseter'], ans: 1,
      why: 'The lateral pterygoid pulls the condyle and disc forward and is the only muscle of mastication that opens the mouth. The other three elevate.' },
    { q: 'The sphenomandibular ligament is derived from:',
      opts: ['Reichert cartilage', 'The tendon of lateral pterygoid', 'Meckel cartilage', 'The deep cervical fascia'], ans: 2,
      why: 'It is a remnant of the first arch (Meckel) cartilage. The stylomandibular ligament is the band of deep cervical fascia.' },
    { q: 'Which artery is NOT a branch of the first part of the maxillary artery?',
      opts: ['Middle meningeal', 'Inferior alveolar', 'Deep auricular', 'Posterior superior alveolar'], ans: 3,
      why: 'The posterior superior alveolar artery arises from the third part. The first part gives deep auricular, anterior tympanic, middle meningeal, accessory meningeal and inferior alveolar.' },
    { q: 'Preganglionic fibres for the parotid gland travel in the:',
      opts: ['Lesser petrosal nerve', 'Greater petrosal nerve', 'Chorda tympani', 'Auriculotemporal nerve'], ans: 0,
      why: 'From the inferior salivatory nucleus through IX, its tympanic branch and the tympanic plexus to the lesser petrosal nerve. The auriculotemporal nerve carries the postganglionic fibres.' },
    { q: 'The otic ganglion is topographically related to the mandibular nerve but functionally related to which nerve?',
      opts: ['Facial', 'Glossopharyngeal', 'Vagus', 'Oculomotor'], ans: 1,
      why: 'Its parasympathetic root, the lesser petrosal nerve, comes from the glossopharyngeal nerve.' },
    { q: 'During superficial parotidectomy, the structure met first within the gland is the:',
      opts: ['External carotid artery', 'Retromandibular vein', 'Facial nerve', 'Auriculotemporal nerve'], ans: 2,
      why: 'From superficial to deep: facial nerve, retromandibular vein, external carotid artery.' },
    { q: 'The parotid duct pierces all of the following EXCEPT:',
      opts: ['Buccal pad of fat', 'Buccopharyngeal fascia', 'Buccinator', 'Masseter'], ans: 3,
      why: 'The duct runs across the surface of masseter and turns medially at its anterior border. It then pierces the buccal fat, buccopharyngeal fascia and buccinator.' },
    { q: 'A man has severe pain while chewing during an attack of mumps. The pain is carried mainly by the:',
      opts: ['Auriculotemporal and great auricular nerves', 'Facial nerve', 'Lesser petrosal nerve', 'Buccal branch of the mandibular nerve'], ans: 0,
      why: 'The gland is sensory through the auriculotemporal nerve and its tight capsule through the great auricular nerve. The facial nerve passes through the gland but does not supply it.' },
    { q: 'While removing an impacted lower third molar, the dentist injures a nerve lying against the inner surface of the mandible. The patient will lose:',
      opts: ['Sensation from the lower lip', 'General sensation and taste from the anterior two thirds of the tongue', 'Movement of the tongue on that side', 'Taste from the posterior third of the tongue'], ans: 1,
      why: 'The lingual nerve lies medial to the third molar. By this level it has been joined by the chorda tympani, so both general sensation and taste are lost. The lower lip is supplied by the mental nerve.' },
    { q: 'Which structure lies deep to hyoglossus?',
      opts: ['Hypoglossal nerve', 'Submandibular duct', 'Lingual artery', 'Lingual nerve'], ans: 2,
      why: 'The lingual artery, glossopharyngeal nerve and stylohyoid ligament pass deep to hyoglossus. The lingual nerve, duct and hypoglossal nerve lie on its superficial surface.' },
    { q: 'The afferent limb of the corneal reflex is carried by the:',
      opts: ['Lacrimal nerve', 'Frontal nerve', 'Optic nerve', 'Nasociliary nerve'], ans: 3,
      why: 'Corneal sensation travels in the long ciliary branches of the nasociliary nerve (V1). The efferent limb is the facial nerve to orbicularis oculi.' }
  ]
});
