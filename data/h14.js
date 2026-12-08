ANAT.lesson({
  id: 'h14',
  hour: 14,
  module: 'headneck',
  title: 'Orbit, nose and ear',
  hook: 'Three bony rooms next door to each other. Learn the walls and the doors of each room, and the nerve palsies, sinus drainage and ear questions answer themselves.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Picture three rooms carved into the skull. The <b>orbit</b> is an ice-cream cone lying on its side: wide mouth in front, pointed tip behind, and every wire and pipe enters through the tip. The eyeball sits in the mouth of the cone and is steered by <b>six reins</b>, like a horse.</p>
<p>The <b>nose</b> is a corridor with three shelves on its side wall. Under each shelf is a gutter, and the air sinuses are side rooms that drain into those gutters.</p>
<p>The <b>middle ear</b> is a tiny matchbox with six walls. Each wall has one dangerous neighbour: brain above, a big vein below, a big artery in front. Learn each room by its walls and its doors and <mark>you can predict what an infection or fracture will damage</mark>.</p>` },

    { t: 'fig', title: 'The tip of the cone: orbital apex',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">Apex of the right orbit, seen from the front</text>
<text x="20" y="44" class="t-s t-soft">lateral is on the left, the nose (medial) is on the right</text>
<g data-hs="roof"><path d="M120 72 Q310 54 500 72" class="f-none k-bone w8 rnd"/><text x="310" y="94" text-anchor="middle" class="lbl">Roof</text></g>
<g data-hs="med"><path d="M520 92 Q534 230 520 368" class="f-none k-bone w8 rnd"/><text x="510" y="350" text-anchor="end" class="lbl">Medial wall</text></g>
<g data-hs="lat"><path d="M100 92 Q86 230 100 368" class="f-none k-bone w8 rnd"/><text x="110" y="240" class="lbl">Lateral wall</text></g>
<g data-hs="floor"><path d="M120 388 Q310 406 500 388" class="f-none k-bone w8 rnd"/><text x="420" y="376" text-anchor="middle" class="lbl">Floor</text></g>
<g data-hs="sof"><path d="M150 100 Q210 130 280 190 Q330 230 340 262 Q330 290 300 285 Q270 250 220 190 Q170 135 150 100 Z" class="f-grey k-ink w2"/><path d="M262 120 L240 150" class="lead"/><text x="250" y="116" class="lbl">Superior orbital fissure</text></g>
<g data-hs="iof"><path d="M150 338 Q230 345 300 316 Q235 362 150 338 Z" class="f-grey k-ink w2"/><text x="128" y="374" class="lbl">Inferior orbital fissure</text></g>
<g data-hs="optic"><circle cx="378" cy="200" r="24" class="f-white k-ink w2"/><circle cx="383" cy="196" r="13" class="f-nerve k-ink w1"/><circle cx="364" cy="213" r="6" class="f-art k-ink w1"/><path d="M402 198 L544 182" class="lead"/><text x="548" y="180" class="lbl">Optic canal</text><text x="548" y="196" class="lbl t-s">optic nerve and</text><text x="548" y="210" class="lbl t-s">ophthalmic artery</text></g>
<g data-hs="ring"><ellipse cx="340" cy="225" rx="80" ry="62" class="f-none k-muscle w6"/><ellipse cx="340" cy="163" rx="22" ry="8" class="f-muscle k-ink w1"/><ellipse cx="340" cy="287" rx="22" ry="8" class="f-muscle k-ink w1"/><ellipse cx="420" cy="225" rx="8" ry="22" class="f-muscle k-ink w1"/><ellipse cx="260" cy="225" rx="8" ry="22" class="f-muscle k-ink w1"/><text x="340" y="150" text-anchor="middle" class="lbl t-s">SR</text><text x="340" y="308" text-anchor="middle" class="lbl t-s">IR</text><text x="434" y="246" class="lbl t-s">MR</text><text x="247" y="262" text-anchor="end" class="lbl t-s">LR</text><path d="M400 180 L544 112" class="lead"/><text x="548" y="110" class="lbl">Common tendinous ring</text><text x="548" y="126" class="lbl t-s">origin of the four recti</text></g>
<g data-hs="lft"><circle cx="183" cy="126" r="9" class="f-nerve k-ink w1"/><circle cx="211" cy="152" r="9" class="f-nerve k-ink w1"/><circle cx="239" cy="178" r="9" class="f-nerve k-ink w1"/><text x="183" y="131" text-anchor="middle" class="lbl t-b">L</text><text x="211" y="157" text-anchor="middle" class="lbl t-b">F</text><text x="239" y="183" text-anchor="middle" class="lbl t-b">T</text><text x="110" y="272" class="lbl t-s">Outside the ring:</text><text x="110" y="286" class="lbl t-s">Lacrimal, Frontal,</text><text x="110" y="300" class="lbl t-s">Trochlear</text></g>
<g data-hs="inring"><circle cx="296" cy="214" r="6" class="f-nerve k-ink w1"/><circle cx="308" cy="236" r="6" class="f-nerve k-ink w1"/><circle cx="312" cy="260" r="6" class="f-nerve k-ink w1"/><circle cx="286" cy="246" r="6" class="f-nerve k-ink w1"/><path d="M320 250 L544 298" class="lead"/><text x="548" y="300" class="lbl">Inside the ring</text><text x="548" y="316" class="lbl t-s">III (both divisions),</text><text x="548" y="330" class="lbl t-s">nasociliary, abducent</text></g>
</svg>`,
      hotspots: [
        { id: 'roof', label: 'Roof', text: 'Orbital plate of the frontal bone, with the lesser wing of the sphenoid behind. The anterior cranial fossa lies above. The lacrimal fossa is at its front and lateral corner.' },
        { id: 'med', label: 'Medial wall', text: 'From front to back: frontal process of maxilla, lacrimal bone, orbital plate of ethmoid (lamina papyracea) and body of sphenoid. The thinnest wall, so ethmoid infection spreads to the orbit.' },
        { id: 'lat', label: 'Lateral wall', text: 'Zygomatic bone and greater wing of sphenoid. The thickest and strongest wall. Whitnall tubercle on the zygomatic bone anchors the lateral check ligament.' },
        { id: 'floor', label: 'Floor', text: 'Orbital surface of maxilla, zygomatic bone and the orbital process of the palatine. Thin, with the infraorbital groove and canal. It gives way in a blow-out fracture.' },
        { id: 'sof', label: 'Superior orbital fissure', text: 'Between the greater and lesser wings of the sphenoid. The tendinous ring divides it into three parts. It leads to the middle cranial fossa.' },
        { id: 'iof', label: 'Inferior orbital fissure', text: 'Between the greater wing of the sphenoid and the maxilla. Transmits the infraorbital and zygomatic nerves (V2), infraorbital vessels and orbital branches of the pterygopalatine ganglion.' },
        { id: 'optic', label: 'Optic canal', text: 'In the lesser wing of the sphenoid. Transmits the optic nerve with its meninges and the ophthalmic artery, which lies below and lateral to the nerve.' },
        { id: 'ring', label: 'Common tendinous ring (annulus of Zinn)', text: 'Fibrous ring around the optic canal and the middle of the superior orbital fissure. All four recti arise from it. The two obliques and levator palpebrae do not.' },
        { id: 'lft', label: 'Structures outside the ring (LFT)', text: 'Lacrimal, Frontal and Trochlear nerves pass through the lateral part of the fissure above the ring, with the superior ophthalmic vein. They are spared by an injection into the muscle cone.' },
        { id: 'inring', label: 'Structures inside the ring', text: 'Upper division of III, nasociliary nerve, lower division of III and the abducent nerve pass through the ring within the fissure. With the optic nerve and ophthalmic artery they lie inside the muscle cone.' }
      ],
      caption: 'Schematic of the right orbital apex from the front. Notice which nerves pass inside the ring and which three pass outside it.' },

    { t: 'facts', title: 'Orbit one-liners',
      items: [
        'Seven bones form the orbit: frontal, sphenoid, zygomatic, maxilla, palatine, ethmoid and lacrimal.',
        '<mark>Weakest walls: the floor and the medial wall</mark>. Strongest: the lateral wall.',
        'Superior oblique arises from the body of the sphenoid above and medial to the ring. <b>Inferior oblique</b> is the only muscle arising from the front of the orbit (maxilla, lateral to the nasolacrimal groove).',
        'Recti insert in front of the equator, at increasing distance from the limbus: medial, inferior, lateral, superior (spiral of Tillaux). Obliques insert behind the equator.',
        '<mark>LR6, SO4, all the rest 3</mark>. The superior division of III supplies superior rectus and levator palpebrae. The inferior division supplies the rest.',
        'Levator palpebrae superioris (III) lifts the lid. Its smooth part, the superior tarsal (Muller) muscle, is sympathetic. III palsy gives <b>complete ptosis</b>, Horner syndrome gives <b>partial ptosis</b>.',
        '<b>Short ciliary nerves</b> (from the ciliary ganglion) carry parasympathetic fibres to sphincter pupillae and ciliaris. <b>Long ciliary nerves</b> (from the nasociliary) carry corneal sensation and sympathetic fibres to dilator pupillae.',
        'Fascial sheath of the eyeball (<b>Tenon capsule</b>) runs from the limbus to the optic nerve. Its thickened lower part is the <b>suspensory ligament of Lockwood</b>, a hammock for the eye.'
      ] },

    { t: 'table', title: 'Six reins: the extraocular muscles',
      head: ['Muscle', 'Nerve', 'Main action', 'Also', 'To test, look'],
      rows: [
        ['Medial rectus', 'III', 'Adduction', 'None', 'In'],
        ['Lateral rectus', 'VI', 'Abduction', 'None', 'Out'],
        ['Superior rectus', 'III', 'Elevation', 'Intorsion, adduction', 'Out, then up'],
        ['Inferior rectus', 'III', 'Depression', 'Extorsion, adduction', 'Out, then down'],
        ['Superior oblique', 'IV', 'Intorsion', 'Depression, abduction', 'In, then down'],
        ['Inferior oblique', 'III', 'Extorsion', 'Elevation, abduction', 'In, then up']
      ] },

    { t: 'fig', title: 'The H test for eye muscles',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">The H test: which muscle is working in each gaze</text>
<text x="20" y="44" class="t-s t-soft">You are facing the patient. The patient's right eye is on your left.</text>
<text x="190" y="92" text-anchor="middle" class="t-b t-soft">RIGHT EYE</text><text x="530" y="92" text-anchor="middle" class="t-b t-soft">LEFT EYE</text>
<path d="M360 150 Q346 255 338 288 Q360 304 382 288 Q374 255 360 150" class="f-skin k-ink w2"/><text x="360" y="328" text-anchor="middle" class="t-s t-soft">nose</text>
<path d="M110 140 V320 M270 140 V320 M110 230 H270" class="f-none k-soft w4 rnd"/>
<path d="M450 140 V320 M610 140 V320 M450 230 H610" class="f-none k-soft w4 rnd"/>
<ellipse cx="190" cy="230" rx="40" ry="24" class="f-white k-ink w2"/><circle cx="190" cy="230" r="13" class="f-B k-ink w1"/><circle cx="190" cy="230" r="5" class="f-ink k-none"/>
<ellipse cx="530" cy="230" rx="40" ry="24" class="f-white k-ink w2"/><circle cx="530" cy="230" r="13" class="f-B k-ink w1"/><circle cx="530" cy="230" r="5" class="f-ink k-none"/>
<g data-hs="sr"><circle cx="110" cy="140" r="25" class="f-a k-ink w2"/><text x="110" y="145" text-anchor="middle" class="lbl t-b">SR</text><circle cx="610" cy="140" r="25" class="f-a k-ink w2"/><text x="610" y="145" text-anchor="middle" class="lbl t-b">SR</text></g>
<g data-hs="lr"><circle cx="110" cy="230" r="25" class="f-b k-ink w2"/><text x="110" y="235" text-anchor="middle" class="lbl t-b">LR</text><circle cx="610" cy="230" r="25" class="f-b k-ink w2"/><text x="610" y="235" text-anchor="middle" class="lbl t-b">LR</text></g>
<g data-hs="ir"><circle cx="110" cy="320" r="25" class="f-a k-ink w2"/><text x="110" y="325" text-anchor="middle" class="lbl t-b">IR</text><circle cx="610" cy="320" r="25" class="f-a k-ink w2"/><text x="610" y="325" text-anchor="middle" class="lbl t-b">IR</text></g>
<g data-hs="io"><circle cx="270" cy="140" r="25" class="f-a k-ink w2"/><text x="270" y="145" text-anchor="middle" class="lbl t-b">IO</text><circle cx="450" cy="140" r="25" class="f-a k-ink w2"/><text x="450" y="145" text-anchor="middle" class="lbl t-b">IO</text></g>
<g data-hs="mr"><circle cx="270" cy="230" r="25" class="f-a k-ink w2"/><text x="270" y="235" text-anchor="middle" class="lbl t-b">MR</text><circle cx="450" cy="230" r="25" class="f-a k-ink w2"/><text x="450" y="235" text-anchor="middle" class="lbl t-b">MR</text></g>
<g data-hs="so"><circle cx="270" cy="320" r="25" class="f-c k-ink w2"/><text x="270" y="325" text-anchor="middle" class="lbl t-b">SO</text><circle cx="450" cy="320" r="25" class="f-c k-ink w2"/><text x="450" y="325" text-anchor="middle" class="lbl t-b">SO</text></g>
<text x="110" y="366" text-anchor="middle" class="t-s t-soft">eye turned OUT:</text><text x="110" y="380" text-anchor="middle" class="t-s t-soft">recti lift and lower</text>
<text x="270" y="366" text-anchor="middle" class="t-s t-soft">eye turned IN:</text><text x="270" y="380" text-anchor="middle" class="t-s t-soft">obliques lift and lower</text>
<text x="450" y="366" text-anchor="middle" class="t-s t-soft">eye turned IN:</text><text x="450" y="380" text-anchor="middle" class="t-s t-soft">obliques lift and lower</text>
<text x="610" y="366" text-anchor="middle" class="t-s t-soft">eye turned OUT:</text><text x="610" y="380" text-anchor="middle" class="t-s t-soft">recti lift and lower</text>
<rect x="150" y="400" width="14" height="14" rx="3" class="f-a k-ink w1"/><text x="170" y="412" class="t-s">oculomotor (III)</text><rect x="300" y="400" width="14" height="14" rx="3" class="f-c k-ink w1"/><text x="320" y="412" class="t-s">trochlear (IV)</text><rect x="440" y="400" width="14" height="14" rx="3" class="f-b k-ink w1"/><text x="460" y="412" class="t-s">abducent (VI)</text>
</svg>`,
      hotspots: [
        { id: 'sr', label: 'Superior rectus', text: 'Tested by looking out and then up. With the eye abducted 23 degrees its pull lines up with the visual axis, so it becomes a pure elevator. Oculomotor nerve, superior division.' },
        { id: 'lr', label: 'Lateral rectus', text: 'Pure abductor, supplied by the abducent nerve. Paralysis gives a convergent (medial) squint and horizontal diplopia, worst on looking to the affected side.' },
        { id: 'ir', label: 'Inferior rectus', text: 'Tested by looking out and then down. The muscle trapped in a blow-out fracture of the floor, which limits upward gaze. Oculomotor nerve, inferior division.' },
        { id: 'io', label: 'Inferior oblique', text: 'Tested by looking in and then up. Its anatomical actions are extorsion, elevation and abduction. Oculomotor nerve, inferior division, which also carries the parasympathetic root to the ciliary ganglion.' },
        { id: 'mr', label: 'Medial rectus', text: 'Pure adductor, oculomotor nerve. It inserts closest to the limbus. Both medial recti contract together in convergence.' },
        { id: 'so', label: 'Superior oblique', text: 'Tested by looking in and then down. Its tendon hooks through the trochlea. Trochlear nerve palsy gives vertical diplopia on reading or going downstairs, and a head tilt to the opposite shoulder.' }
      ],
      caption: 'Examiner-view chart of the six cardinal gaze positions. Notice that an oblique is tested with the eye turned in, although its own action is to turn the eye out.' },

    { t: 'table', title: 'Pupils the examiner loves',
      head: ['Condition', 'Pupil', 'Light reflex', 'Near reflex', 'Lesion'],
      rows: [
        ['Oculomotor palsy', 'Dilated, eye down and out', 'Absent', 'Absent', 'III with its parasympathetic fibres'],
        ['Horner syndrome', 'Small, partial ptosis', 'Present', 'Present', 'Sympathetic pathway'],
        ['Argyll Robertson', 'Small, irregular, both', 'Absent', 'Present', 'Pretectal region (neurosyphilis)'],
        ['Adie tonic pupil', 'Large, one side', 'Slow or absent', 'Slow, tonic', 'Ciliary ganglion'],
        ['Marcus Gunn (RAPD)', 'Equal at rest', 'Dilates when light swings to it', 'Normal', 'Optic nerve']
      ] },

    { t: 'photo', title: 'Nerves entering the orbit',
      file: 'Gray787.png',
      caption: `<p>This is the real thing behind the ring diagram: the back of the right orbit with the muscles cut at their origins. Find the <b>optic nerve</b> in its canal, the stumps of the four recti around it, and the nerves threading through the superior orbital fissure. Notice that the trochlear, frontal and lacrimal nerves enter above the muscle origins.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Dissection showing the origins of the right ocular muscles and the nerves entering by the superior orbital fissure' },

    { t: 'facts', title: 'Eyeball, artery and tears',
      items: [
        'Light reflex: optic nerve, chiasma, optic tract, <b>pretectal nucleus</b>, both Edinger-Westphal nuclei, III, ciliary ganglion, short ciliary nerves, sphincter pupillae. The fibres leave the tract before the lateral geniculate body.',
        'The <b>ophthalmic artery</b> is a branch of the internal carotid. It enters through the optic canal and crosses above the optic nerve from lateral to medial.',
        'The <mark>central artery of the retina is an end artery</mark>. Its block gives sudden painless blindness with a cherry-red spot at the macula.',
        'Cornea, five layers: epithelium, Bowman membrane, stroma, Descemet membrane, endothelium. It is avascular and supplied by the long ciliary nerves.',
        'Retina has ten layers, from the pigment epithelium outside to the internal limiting membrane inside. Light crosses all the inner layers to reach the rods and cones.',
        '<b>Blind spot</b> is the optic disc, medial to the macula, with no receptors. <b>Fovea centralis</b> in the macula has only cones and the sharpest vision.',
        'Lacrimal gland: orbital and palpebral parts, split by the aponeurosis of levator palpebrae. Tears pass puncta, canaliculi, lacrimal sac, nasolacrimal duct.',
        'The nasolacrimal duct opens into the <mark>inferior meatus</mark>, guarded by the lacrimal fold (<b>valve of Hasner</b>).'
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'A man with a posterior communicating artery aneurysm has a drooping lid and a dilated pupil. A diabetic with a III palsy has the drooping lid but a normal pupil. Why the difference?',
      a: 'The parasympathetic pupil fibres run on the surface of the oculomotor nerve, so outside pressure (an aneurysm or a herniating uncus) hits them first. Diabetic ischaemia damages the core of the nerve, supplied by the vasa nervorum, and spares the surface fibres. Hence a pupil-sparing palsy.' },

    { t: 'fig', title: 'Lateral wall of the nose: what opens where',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Lateral wall of the right nasal cavity</text>
<text x="20" y="44" class="t-s t-soft">nostril on the left, nasopharynx on the right, middle concha removed</text>
<path d="M70 420 L60 360 Q90 230 160 110 L330 100 Q420 120 480 200 Q540 250 540 330 L540 420 Z" class="f-c k-ink w2"/>
<path d="M500 256 V418" class="f-none k-soft w2 dash"/><text x="496" y="412" text-anchor="end" class="t-s t-soft">choana</text>
<text x="212" y="124" class="t-s t-soft">olfactory area</text>
<path d="M150 345 Q300 310 460 335 Q480 350 455 365 Q300 350 170 370 Q140 365 150 345 Z" class="f-organ k-ink w2"/><text x="310" y="350" text-anchor="middle" class="t-s">inferior concha</text>
<path d="M345 186 Q390 172 428 190 Q438 202 424 206 Q390 196 352 204 Q340 196 345 186 Z" class="f-organ k-ink w2"/>
<path d="M200 238 Q320 212 455 242" class="f-none k-ink w2 dash"/><text x="196" y="236" text-anchor="end" class="t-s t-soft">cut concha</text>
<g data-hs="fro"><ellipse cx="150" cy="80" rx="30" ry="22" class="f-b k-ink w2"/><path d="M158 100 Q190 200 266 254" class="f-none k-B w3 dash"/><circle cx="270" cy="260" r="6" class="f-B k-ink w1"/><text x="190" y="66" class="lbl">Frontal sinus</text><text x="190" y="82" class="lbl t-s">to the front of the hiatus</text></g>
<g data-hs="bulla"><ellipse cx="335" cy="262" rx="40" ry="14" class="f-bone k-ink w2"/><circle cx="335" cy="260" r="5" class="f-B k-ink w1"/><path d="M556 258 L376 262" class="lead"/><text x="560" y="256" class="lbl">Bulla ethmoidalis</text><text x="560" y="272" class="lbl t-s">middle ethmoidal cells</text></g>
<g data-hs="hiatus"><path d="M270 262 Q300 300 380 290" class="f-none k-ink w4 rnd"/><circle cx="312" cy="288" r="5" class="f-B k-ink w1"/><path d="M234 288 L274 270" class="lead"/><text x="100" y="292" class="lbl">Hiatus semilunaris</text><text x="100" y="308" class="lbl t-s">frontal, anterior ethmoidal</text><text x="100" y="322" class="lbl t-s">and maxillary open here</text></g>
<g data-hs="max"><circle cx="357" cy="292" r="7" class="f-B k-ink w2"/><path d="M360 300 L372 440" class="lead"/><text x="318" y="456" class="lbl">Maxillary ostium</text><text x="318" y="472" class="lbl t-s">back of the hiatus</text></g>
<g data-hs="pe"><circle cx="392" cy="214" r="6" class="f-B k-ink w1"/><path d="M556 196 L399 213" class="lead"/><text x="560" y="194" class="lbl">Posterior ethmoidal</text><text x="560" y="210" class="lbl t-s">superior meatus</text></g>
<g data-hs="sph"><ellipse cx="482" cy="118" rx="42" ry="28" class="f-b k-ink w2"/><path d="M468 142 L444 166" class="f-none k-B w3 dash"/><circle cx="440" cy="172" r="6" class="f-B k-ink w1"/><path d="M556 100 L524 112" class="lead"/><text x="560" y="96" class="lbl">Sphenoid sinus</text><text x="560" y="112" class="lbl t-s">sphenoethmoidal recess</text></g>
<g data-hs="nld"><circle cx="215" cy="388" r="7" class="f-B k-ink w2"/><path d="M215 396 V440" class="lead"/><text x="130" y="456" class="lbl">Nasolacrimal duct</text><text x="130" y="472" class="lbl t-s">inferior meatus</text></g>
<g data-hs="spf"><circle cx="468" cy="236" r="7" class="f-art k-ink w2"/><path d="M556 312 L474 240" class="lead"/><text x="560" y="316" class="lbl">Sphenopalatine</text><text x="560" y="332" class="lbl">foramen</text><text x="560" y="348" class="lbl t-s">artery of epistaxis</text></g>
<g data-hs="tube"><path d="M508 318 Q522 300 534 320" class="f-none k-ink w3 rnd"/><ellipse cx="521" cy="336" rx="8" ry="12" class="f-ink k-none"/><path d="M526 350 L572 440" class="lead"/><text x="530" y="456" class="lbl">Auditory tube opening</text><text x="530" y="472" class="lbl t-s">1.25 cm behind inferior concha</text></g>
</svg>`,
      hotspots: [
        { id: 'fro', label: 'Frontal sinus', text: 'Drains by the frontonasal duct into the anterior end of the hiatus semilunaris (ethmoidal infundibulum) in the middle meatus. Absent at birth. Supplied by the supraorbital nerve.' },
        { id: 'bulla', label: 'Bulla ethmoidalis', text: 'Rounded bulge in the middle meatus made by the middle ethmoidal air cells, which open on or just above it.' },
        { id: 'hiatus', label: 'Hiatus semilunaris', text: 'Curved gutter below the bulla. From front to back it receives the frontal sinus, the anterior ethmoidal cells and the maxillary sinus. Pus from the frontal sinus can run back along it into the maxillary ostium.' },
        { id: 'max', label: 'Maxillary ostium', text: 'Opens into the posterior part of the hiatus. It sits high on the medial wall of the sinus, far above its floor, so the sinus drains poorly when upright.' },
        { id: 'pe', label: 'Posterior ethmoidal cells', text: 'Open into the superior meatus, under the superior concha. The most posterior cell may extend beside the optic nerve (Onodi cell).' },
        { id: 'sph', label: 'Sphenoid sinus', text: 'Opens into the sphenoethmoidal recess, above and behind the superior concha. The pituitary lies above it, which is the basis of trans-sphenoidal surgery.' },
        { id: 'nld', label: 'Nasolacrimal duct', text: 'The only opening in the inferior meatus, in its anterior part, guarded by the valve of Hasner. This is why the nose runs when you cry.' },
        { id: 'spf', label: 'Sphenopalatine foramen', text: 'Behind the posterior end of the middle concha. It links the nose to the pterygopalatine fossa and transmits the sphenopalatine artery and the nasopalatine and posterior superior nasal nerves.' },
        { id: 'tube', label: 'Opening of the auditory tube', text: 'On the lateral wall of the nasopharynx, about 1.25 cm behind the posterior end of the inferior concha, with the tubal elevation above and behind it.' }
      ],
      caption: 'Sagittal view of the right lateral nasal wall with the middle concha cut away (dashed line). Notice that the middle meatus receives three sinuses and the inferior meatus receives only tears.' },

    { t: 'facts', title: 'Nose one-liners',
      items: [
        'External nose: nasal bones, frontal processes of the maxillae and nasal part of the frontal bone above. Septal, lateral and alar cartilages below.',
        'Septum: <b>perpendicular plate of ethmoid</b> above and behind, <b>vomer</b> below and behind, <b>septal cartilage</b> in front. A deviated septum is commonest at the junction of cartilage and bone.',
        'Superior and middle conchae are parts of the <b>ethmoid</b>. The inferior concha is a separate bone.',
        '<mark>Little area</mark> on the anteroinferior septum holds Kiesselbach plexus: anterior ethmoidal, septal branch of sphenopalatine, greater palatine and septal branch of superior labial arteries. It is the commonest site of epistaxis.',
        'The anterior ethmoidal artery comes from the ophthalmic (internal carotid). The other three come from the external carotid. So the nose is an internal to external carotid anastomosis.',
        '<mark>Sphenopalatine artery</mark> is the artery of epistaxis. <b>Woodruff plexus</b>, behind the inferior concha, is the source of posterior bleeds in the elderly.',
        'Nerves: olfactory to the roof. Anterior ethmoidal (V1) to the front and upper part. Branches of the maxillary nerve through the pterygopalatine ganglion (nasopalatine, posterior nasal, greater palatine) to the rest.',
        'Olfactory epithelium lines the roof, superior concha and upper septum. It has bipolar receptor neurons, supporting cells, basal cells and serous glands of Bowman.'
      ] },

    { t: 'photo', title: 'Sinuses on a coronal CT',
      file: 'CT of the ostiomeatal complex, coronal plane, with annotations.png',
      caption: `<p>Air is black, bone is white. Find the large <b>maxillary sinus</b> below each orbit and trace its opening, which sits high on the medial wall and leads up into the middle meatus. See how thin the bone is between the ethmoidal cells and the orbit, and between the orbit and the maxillary sinus (the floor that breaks in a blow-out fracture).</p>`,
      credit: 'Mikael Häggström, M.D., Wikimedia Commons, CC BY 4.0',
      alt: 'Coronal CT of the head through the ostiomeatal complex with the sinuses and their drainage labelled' },

    { t: 'table', title: 'Paranasal sinuses compared',
      head: ['Sinus', 'Drains into', 'At birth', 'Key relations'],
      rows: [
        ['Maxillary', 'Middle meatus (hiatus)', 'Present, first to develop', 'Orbit above, roots of upper premolars and molars below'],
        ['Ethmoidal, anterior and middle', 'Middle meatus', 'Present', 'Orbit through the thin lamina papyracea'],
        ['Ethmoidal, posterior', 'Superior meatus', 'Present', 'Optic nerve (Onodi cell)'],
        ['Sphenoid', 'Sphenoethmoidal recess', 'Rudimentary', 'Pituitary above, optic nerve and internal carotid lateral'],
        ['Frontal', 'Middle meatus', 'Absent, last to appear', 'Anterior cranial fossa behind, orbit below']
      ] },

    { t: 'facts', title: 'External ear and eardrum',
      items: [
        'The pinna forms from <mark>six hillocks of His</mark>, three from the first arch and three from the second. Failure of fusion leaves a preauricular sinus.',
        'External acoustic meatus: <b>24 mm</b> long. Outer one third cartilaginous (with hair and wax glands), inner two thirds bony. Pull the adult pinna up and back to straighten it.',
        'Pinna nerves: great auricular (most of the back and the lobule), auriculotemporal (tragus and front upper part), lesser occipital (upper back), auricular branch of vagus and a twig of facial (concha).',
        'Meatus: front wall and roof by the auriculotemporal nerve, back wall and floor by the <mark>auricular branch of the vagus (Arnold nerve)</mark>. Syringing the ear can cause cough or fainting.',
        'Tympanic membrane, three layers: outer skin (ectoderm), middle fibrous (mesoderm), inner mucosa (endoderm).',
        '<b>Pars flaccida</b> (Shrapnell membrane) is the small slack part above the malleolar folds. The rest is the <b>pars tensa</b>. The umbo is at the tip of the handle of the malleus.',
        'The <mark>cone of light is anteroinferior</mark>, running from the umbo.',
        'Drum nerves: outer surface by auriculotemporal (front half) and auricular branch of vagus (back half). Inner surface by the tympanic branch of IX.',
        'Myringotomy avoids the posterosuperior quadrant, where the incus, stapes and chorda tympani lie. The posteroinferior quadrant is the classical safe site.'
      ] },

    { t: 'photo', title: 'A normal eardrum through the otoscope',
      file: 'TM RIGHT NORMAL.jpg',
      caption: `<p>A normal right eardrum, pearly grey and translucent. Find the <b>handle of the malleus</b> running down to the <b>umbo</b> at the centre, and the bright <b>cone of light</b> fanning forwards and downwards from it. The small slack area above the short process of the malleus is the pars flaccida.</p>`,
      credit: 'Michael Hawke MD, Wikimedia Commons, CC BY-SA 4.0',
      alt: 'Otoscopic photograph of a normal right tympanic membrane' },

    { t: 'fig', title: 'Middle ear: the six-walled box, unfolded',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Middle ear: the six-walled box, opened flat</text>
<text x="20" y="44" class="t-s t-soft">Right ear seen from outside. The lateral wall is swung away to the right.</text>
<g data-hs="roof"><rect x="200" y="56" width="220" height="68" rx="8" class="f-a k-ink w2"/><text x="310" y="78" text-anchor="middle" class="lbl t-b">ROOF</text><text x="310" y="96" text-anchor="middle" class="t-s">tegmen tympani</text><text x="310" y="112" text-anchor="middle" class="t-s">temporal lobe above</text></g>
<g data-hs="floor"><rect x="200" y="360" width="220" height="68" rx="8" class="f-b k-ink w2"/><text x="310" y="382" text-anchor="middle" class="lbl t-b">FLOOR</text><text x="310" y="400" text-anchor="middle" class="t-s">thin plate of bone</text><text x="310" y="416" text-anchor="middle" class="t-s t-vein">jugular bulb below</text></g>
<g data-hs="post"><rect x="20" y="132" width="170" height="220" rx="8" class="f-d k-ink w2"/><text x="105" y="154" text-anchor="middle" class="lbl t-b">POSTERIOR</text><ellipse cx="105" cy="182" rx="28" ry="12" class="f-ink k-none o50"/><text x="105" y="210" text-anchor="middle" class="t-s">aditus to mastoid antrum</text><polygon points="78,262 102,262 90,236" class="f-bone k-ink w2"/><text x="90" y="278" text-anchor="middle" class="t-s">pyramid: stapedius</text><path d="M166 226 V342" class="f-none k-nerve w6 rnd"/><text x="154" y="314" text-anchor="end" class="t-s">facial canal,</text><text x="154" y="328" text-anchor="end" class="t-s">vertical part</text></g>
<g data-hs="ant"><rect x="430" y="132" width="170" height="220" rx="8" class="f-c k-ink w2"/><text x="515" y="154" text-anchor="middle" class="lbl t-b">ANTERIOR</text><ellipse cx="515" cy="180" rx="22" ry="9" class="f-muscle k-ink w1"/><text x="515" y="204" text-anchor="middle" class="t-s">canal for tensor tympani</text><ellipse cx="515" cy="234" rx="26" ry="12" class="f-ink k-none o50"/><text x="515" y="262" text-anchor="middle" class="t-s">auditory tube</text><circle cx="515" cy="298" r="16" class="f-art k-ink w2"/><text x="515" y="334" text-anchor="middle" class="t-s t-art">carotid canal (ICA)</text></g>
<g data-hs="lat"><rect x="610" y="132" width="100" height="220" rx="8" class="f-e k-ink w2"/><text x="660" y="154" text-anchor="middle" class="lbl t-b">LATERAL</text><circle cx="660" cy="226" r="36" class="f-bone2 k-ink w2"/><path d="M664 196 L658 228" class="f-none k-ink w3 rnd"/><text x="660" y="286" text-anchor="middle" class="t-s">tympanic</text><text x="660" y="300" text-anchor="middle" class="t-s">membrane</text></g>
<rect x="200" y="132" width="220" height="220" rx="8" class="f-white k-ink w2"/>
<text x="372" y="344" text-anchor="middle" class="t-b t-soft">MEDIAL</text>
<g data-hs="fcanal"><rect x="210" y="140" width="200" height="18" rx="9" class="f-bone2 k-ink w1"/><text x="310" y="153" text-anchor="middle" class="lbl t-s">lateral semicircular canal</text><rect x="210" y="164" width="200" height="16" rx="8" class="f-nerve k-ink w1"/><text x="310" y="176" text-anchor="middle" class="lbl t-s">facial canal, horizontal part</text></g>
<g data-hs="oval"><ellipse cx="250" cy="206" rx="22" ry="12" class="f-b k-ink w2"/><text x="280" y="210" class="lbl t-s">oval window (stapes)</text></g>
<g data-hs="prom"><ellipse cx="322" cy="266" rx="72" ry="38" class="f-a k-ink w2"/><text x="322" y="262" text-anchor="middle" class="lbl t-s">promontory:</text><text x="322" y="276" text-anchor="middle" class="lbl t-s">basal turn of cochlea</text></g>
<g data-hs="round"><circle cx="232" cy="322" r="11" class="f-b k-ink w2"/><text x="250" y="326" class="lbl t-s">round window</text></g>
<text x="105" y="376" text-anchor="middle" class="t-s t-soft">towards the mastoid</text><text x="515" y="376" text-anchor="middle" class="t-s t-soft">towards the nasopharynx</text>
<text x="20" y="462" class="t-b">Dangerous neighbours:</text>
<text x="20" y="482" class="t-s">above, the brain. Below, the jugular vein. In front, the carotid artery.</text>
<text x="20" y="500" class="t-s">Behind, the mastoid air cells and facial nerve. Medially, the inner ear.</text>
</svg>`,
      hotspots: [
        { id: 'roof', label: 'Roof (tegmental wall)', text: 'Tegmen tympani, a thin plate of the petrous temporal bone that also roofs the mastoid antrum. Infection can cross it to the middle cranial fossa and temporal lobe.' },
        { id: 'floor', label: 'Floor (jugular wall)', text: 'Thin bone over the superior bulb of the internal jugular vein. The tympanic branch of IX enters through it.' },
        { id: 'post', label: 'Posterior (mastoid) wall', text: 'Above, the aditus leads to the mastoid antrum. Below it the pyramid gives passage to the tendon of stapedius, and the vertical part of the facial canal descends behind.' },
        { id: 'ant', label: 'Anterior (carotid) wall', text: 'From above down: canal for tensor tympani, bony part of the auditory tube, and a thin plate separating the cavity from the internal carotid artery.' },
        { id: 'lat', label: 'Lateral (membranous) wall', text: 'Mainly the tympanic membrane, with the bony outer wall of the attic above. The chorda tympani crosses its inner surface between the malleus and incus.' },
        { id: 'fcanal', label: 'Prominences of the facial and lateral semicircular canals', text: 'Above the oval window runs the horizontal (tympanic) part of the facial canal, and above that the bulge of the lateral semicircular canal. Both are at risk from cholesteatoma.' },
        { id: 'oval', label: 'Oval window (fenestra vestibuli)', text: 'Above and behind the promontory. Closed by the footplate of the stapes and the annular ligament. Leads to the scala vestibuli.' },
        { id: 'prom', label: 'Promontory', text: 'Rounded bulge made by the basal turn of the cochlea. The tympanic plexus lies on it.' },
        { id: 'round', label: 'Round window (fenestra cochleae)', text: 'Below and behind the promontory. Closed by the secondary tympanic membrane. Leads to the scala tympani and bulges out when the stapes pushes in.' }
      ],
      caption: 'The right middle ear opened out like a cardboard box, with the medial wall in the centre. Notice that the facial nerve appears twice: horizontal on the medial wall, vertical on the posterior wall.' },

    { t: 'facts', title: 'Middle ear one-liners',
      items: [
        'Ossicles from outside in: malleus, incus, stapes. They are adult size at birth. The stapes is the smallest bone.',
        'Joints: incudomalleolar is a <b>saddle</b> joint, incudostapedial is a <b>ball and socket</b> joint. Both are synovial.',
        '<b>Tensor tympani</b>: inserts on the handle of the malleus, mandibular nerve (V3), first arch. <b>Stapedius</b>: inserts on the neck of the stapes, facial nerve, second arch, the <mark>smallest skeletal muscle</mark>.',
        'Both muscles damp loud sound. Paralysis of stapedius gives <b>hyperacusis</b>.',
        'Auditory tube: <b>36 mm</b>. Lateral one third bony, medial two thirds cartilaginous. Opened mainly by <mark>tensor veli palatini</mark> during swallowing.',
        'In a child the tube is shorter, wider and more horizontal, so throat infection reaches the middle ear easily.',
        'The mastoid antrum is present at birth. It lies deep to the <b>suprameatal (Macewen) triangle</b>, about 12 to 15 mm from the surface in an adult.',
        '<b>Tympanic plexus</b> on the promontory: tympanic branch of IX (Jacobson nerve) plus sympathetic caroticotympanic nerves. It gives off the lesser petrosal nerve.',
        'Referred earache comes along V (teeth, temporomandibular joint), IX (tonsil, back of tongue), X (larynx, piriform fossa) and C2, C3 (cervical spine).'
      ] },

    { t: 'table', title: 'Inner ear: what sits where',
      head: ['Structure', 'Receptor or content', 'Detects or contains', 'Remember'],
      rows: [
        ['Cochlea', 'Organ of Corti on the basilar membrane', 'Sound', '2.75 turns, base high pitch, apex low pitch'],
        ['Utricle and saccule', 'Maculae with otoliths', 'Linear acceleration, gravity', 'They lie in the bony vestibule'],
        ['Semicircular ducts', 'Crista in each ampulla', 'Angular acceleration', 'Three ducts, five openings into the utricle'],
        ['Perilymph', 'Scala vestibuli and scala tympani', 'High sodium, like CSF', 'Joins CSF by the cochlear aqueduct'],
        ['Endolymph', 'Scala media and whole membranous labyrinth', 'High potassium', 'Made by stria vascularis, absorbed in endolymphatic sac'],
        ['Helicotrema', 'Gap at the apex of the cochlea', 'Joins scala vestibuli to scala tympani', 'Oval window in, round window out'],
        ['Nerve VIII', 'Spiral ganglion, vestibular (Scarpa) ganglion', 'Bipolar neurons', 'Spiral in the modiolus, Scarpa in the meatus']
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'From which embryonic structures do the three parts of the ear, the eardrum and the three ossicles arise?',
      a: 'Inner ear (membranous labyrinth): otic placode of surface ectoderm, which sinks in as the otic vesicle. Middle ear cavity and auditory tube: first pharyngeal pouch. External meatus: first pharyngeal cleft. The eardrum lies where cleft and pouch meet, so it has all three germ layers. Malleus and incus: first arch (Meckel cartilage). Stapes: second arch (Reichert cartilage).' },

    { t: 'clinical', title: 'Clinical correlates',
      items: [
        { h: 'Blow-out fracture', p: 'A blow to the eye raises orbital pressure and the thin floor gives way into the maxillary sinus. Inferior rectus is trapped (diplopia on looking up), the eye sinks back, and the cheek is numb from infraorbital nerve injury.' },
        { h: 'Maxillary sinusitis and teeth', p: 'The ostium is high on the medial wall, so the sinus cannot drain by gravity. Roots of the upper second premolar and first molar may project into its floor, so tooth infection or extraction can open into the sinus.' },
        { h: 'Otitis media and its spread', p: 'Infection climbs the short horizontal tube of a child. From the box it can spread up through the tegmen (meningitis, temporal lobe abscess), back through the aditus (mastoiditis), or to the facial nerve in its thin canal.' },
        { h: 'Nasal septal haematoma and epistaxis', p: 'Most nosebleeds are from Little area and stop with pinching of the soft nose. Posterior bleeds need control of the sphenopalatine artery at its foramen behind the middle concha.' }
      ] }
  ],
  cards: [
    { q: 'Which walls of the orbit are the weakest?', a: 'Floor and medial wall.' },
    { q: 'Which three nerves pass through the superior orbital fissure outside the tendinous ring?', a: 'Lacrimal, frontal and trochlear.' },
    { q: 'Only extraocular muscle arising from the front of the orbit?', a: 'Inferior oblique.' },
    { q: 'How do you test superior oblique clinically?', a: 'Ask the patient to look in, then down.' },
    { q: 'Position of the eye in complete oculomotor palsy?', a: 'Down and out, with ptosis and a dilated pupil.' },
    { q: 'Which nerves carry sympathetic fibres to dilator pupillae?', a: 'Long ciliary nerves, from the nasociliary.' },
    { q: 'Pupil with absent light reflex but preserved accommodation?', a: 'Argyll Robertson pupil.' },
    { q: 'Where does the nasolacrimal duct open?', a: 'Inferior meatus, guarded by the valve of Hasner.' },
    { q: 'Which sinus opens into the sphenoethmoidal recess?', a: 'Sphenoid sinus.' },
    { q: 'Which sinuses open into the superior meatus?', a: 'Posterior ethmoidal air cells.' },
    { q: 'Name the artery of epistaxis.', a: 'Sphenopalatine artery.' },
    { q: 'Which sinus is absent at birth?', a: 'Frontal sinus.' },
    { q: 'Nerve responsible for cough on cleaning the ear canal?', a: 'Auricular branch of the vagus (Arnold nerve).' },
    { q: 'In which quadrant of the eardrum is the cone of light?', a: 'Anteroinferior.' },
    { q: 'What forms the promontory of the middle ear?', a: 'Basal turn of the cochlea.' },
    { q: 'Nerve supply of tensor tympani and of stapedius?', a: 'Tensor tympani: mandibular (V3). Stapedius: facial.' },
    { q: 'Which muscle opens the auditory tube?', a: 'Tensor veli palatini.' },
    { q: 'Where is endolymph produced?', a: 'Stria vascularis of the cochlear duct.' }
  ],
  quiz: [
    { q: 'All of the following pass through the common tendinous ring EXCEPT:',
      opts: ['Nasociliary nerve', 'Abducent nerve', 'Trochlear nerve', 'Optic nerve'], ans: 2,
      why: 'Lacrimal, frontal and trochlear nerves pass through the superior orbital fissure outside the ring. Both divisions of III, the nasociliary, the abducent and the optic nerve pass inside it.' },
    { q: 'A patient has vertical double vision that is worst when reading and walking downstairs, and holds his head tilted to the left. The nerve affected is the:',
      opts: ['Right trochlear', 'Left trochlear', 'Right abducent', 'Left oculomotor'], ans: 0,
      why: 'Superior oblique palsy removes intorsion and depression in adduction. The patient tilts the head to the opposite shoulder to compensate, so a left tilt points to the right trochlear nerve.' },
    { q: 'To test the right inferior oblique in isolation, the patient is asked to look:',
      opts: ['To the right and up', 'To the right and down', 'To the left and down', 'To the left and up'], ans: 3,
      why: 'With the eye adducted (right eye looking left) the obliques act as the vertical movers, and the inferior oblique elevates.' },
    { q: 'After a blow from a cricket ball a boy has double vision on looking up and numbness of the cheek. The wall fractured and the muscle trapped are:',
      opts: ['Medial wall, medial rectus', 'Floor, inferior rectus', 'Roof, superior rectus', 'Lateral wall, lateral rectus'], ans: 1,
      why: 'A blow-out fracture breaks the thin floor. Inferior rectus is tethered, limiting upgaze, and the infraorbital nerve in the floor is bruised.' },
    { q: 'Both pupils are small and irregular. They do not react to light but constrict on looking at a near object. The lesion is in the:',
      opts: ['Ciliary ganglion', 'Optic nerve', 'Pretectal region of the midbrain', 'Superior cervical ganglion'], ans: 2,
      why: 'This is the Argyll Robertson pupil of neurosyphilis. Light reflex fibres relaying in the pretectal region are lost while the near pathway is spared. A ciliary ganglion lesion gives a large tonic (Adie) pupil.' },
    { q: 'The central artery of the retina is a branch of the:',
      opts: ['Ophthalmic artery', 'Lacrimal artery', 'Maxillary artery', 'Anterior cerebral artery'], ans: 0,
      why: 'It is the first and most important branch of the ophthalmic artery and an end artery, so its occlusion causes sudden blindness.' },
    { q: 'All of the following open into the middle meatus EXCEPT:',
      opts: ['Frontal sinus', 'Maxillary sinus', 'Anterior ethmoidal cells', 'Posterior ethmoidal cells'], ans: 3,
      why: 'Posterior ethmoidal cells open into the superior meatus. Frontal, maxillary, anterior and middle ethmoidal sinuses all drain to the middle meatus.' },
    { q: 'Which artery of Kiesselbach plexus is derived from the internal carotid system?',
      opts: ['Sphenopalatine', 'Anterior ethmoidal', 'Greater palatine', 'Superior labial'], ans: 1,
      why: 'The anterior ethmoidal is a branch of the ophthalmic artery. Sphenopalatine and greater palatine come from the maxillary, and superior labial from the facial artery.' },
    { q: 'The maxillary sinus drains poorly in the upright position because its ostium:',
      opts: ['Opens into the inferior meatus', 'Is guarded by the valve of Hasner', 'Lies high on its medial wall', 'Is closed by the bulla ethmoidalis'], ans: 2,
      why: 'The opening is near the roof of the sinus, well above the floor, so secretions must be lifted by cilia against gravity. The valve of Hasner belongs to the nasolacrimal duct.' },
    { q: 'During trans-sphenoidal surgery the surgeon enters a posterior ethmoidal cell that lies close to the optic nerve. This cell is the:',
      opts: ['Onodi cell', 'Haller cell', 'Agger nasi cell', 'Bulla ethmoidalis'], ans: 0,
      why: 'The Onodi (sphenoethmoidal) cell is a posterior ethmoidal cell extending beside or above the sphenoid sinus, next to the optic nerve. A Haller cell lies in the floor of the orbit.' },
    { q: 'The medial surface of the tympanic membrane is supplied by the:',
      opts: ['Auriculotemporal nerve', 'Auricular branch of the vagus', 'Great auricular nerve', 'Tympanic branch of the glossopharyngeal nerve'], ans: 3,
      why: 'Jacobson nerve (IX) supplies the mucosa of the middle ear through the tympanic plexus. The outer surface is shared by the auriculotemporal nerve and the auricular branch of the vagus.' },
    { q: 'A child with chronic ear discharge develops a temporal lobe abscess. Infection most likely spread through the:',
      opts: ['Floor of the middle ear', 'Tegmen tympani', 'Promontory', 'Anterior wall'], ans: 1,
      why: 'The roof (tegmen tympani) separates the middle ear and antrum from the middle cranial fossa and temporal lobe. The floor is related to the jugular bulb.' },
    { q: 'Which pairing of ossicle and embryological origin is correct?',
      opts: ['Malleus: second arch', 'Incus: second arch', 'Stapes: second arch', 'Stapes: first arch'], ans: 2,
      why: 'Malleus and incus come from Meckel cartilage of the first arch. The stapes comes from Reichert cartilage of the second arch, which matches its muscle, stapedius, and its nerve, VII.' },
    { q: 'Regarding the fluids of the inner ear, which statement is correct?',
      opts: ['Perilymph fills the scala media', 'Endolymph is rich in sodium', 'Perilymph is produced by the stria vascularis', 'Endolymph is rich in potassium and is absorbed in the endolymphatic sac'], ans: 3,
      why: 'Endolymph resembles intracellular fluid, is made by the stria vascularis and is absorbed in the endolymphatic sac. Perilymph resembles CSF and fills the scala vestibuli and scala tympani.' }
  ]
});
