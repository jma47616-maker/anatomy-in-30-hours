ANAT.lesson({
  id: 'h09',
  hour: 9,
  module: 'neuro',
  title: 'Ventricles, CSF, meninges and the venous sinuses',
  hook: 'The brain floats in water it makes itself, wrapped in three sheets, and drains its blood through channels hidden in the toughest sheet. Follow the water, then the blood.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Think of the brain as a <b>soft jelly packed inside a hard box</b>. To stop the jelly being bruised, the box is lined with a tough canvas sheet (dura), a cling film (arachnoid) and a skin painted on the jelly itself (pia). Between the cling film and the skin there is water, so the jelly floats.</p>
<p>The water (CSF) is made by small taps called <b>choroid plexuses</b> inside four rooms within the jelly, the ventricles. It flows from room to room down narrow corridors, leaves through three holes in the last room, runs over the outside of the brain and finally drains into a big vein in the roof.</p>
<p>That big vein is not a normal vein. It is a <b>channel inside the canvas</b>, a dural venous sinus. So this hour has two stories: <mark>block a corridor and the rooms swell (hydrocephalus); tear a vessel and blood collects between two layers (haematoma)</mark>.</p>` },

    { t: 'fig', title: 'The ventricles and the route of CSF',
      svg: `<svg viewBox="0 0 720 440">
<text x="530" y="30" class="t-s t-soft">dashed line: subarachnoid space</text>
<text x="84" y="144" class="t-s t-soft">front</text>
<text x="60" y="250" class="t-s t-art">red wavy line: choroid plexus</text>
<text x="20" y="424" class="t-h">Ventricles from the left side</text>
<path d="M506 378 C690 380,700 160,560 80 C520 58,450 50,398 50" class="f-none k-B w3 dash"/><path d="M392 50 L406 43 L406 57 Z" class="f-B k-none"/>
<g data-hs="gran"><rect x="250" y="22" width="260" height="18" rx="9" class="f-vein k-ink w1"/><text x="430" y="35" text-anchor="middle" class="t-inv t-s">Superior sagittal sinus</text><circle cx="380" cy="44" r="8" class="f-csf k-ink w2"/><text x="366" y="60" text-anchor="end" class="lbl">Arachnoid granulation</text></g>
<g data-hs="ant"><path d="M255 128 C210 130,170 150,130 140 C150 95,210 88,255 88 Z" class="f-csf k-none"/><line x1="150" y1="78" x2="172" y2="105" class="lead"/><text x="100" y="72" class="lbl">Anterior horn</text></g>
<g data-hs="body"><path d="M255 88 C320 88,420 100,470 135 L445 170 C400 135,320 125,255 128 Z" class="f-b k-none"/><text x="330" y="109" text-anchor="middle" class="lbl">Body</text></g>
<g data-hs="post"><path d="M470 135 C505 160,570 160,600 185 C560 187,520 182,490 188 L445 170 Z" class="f-csf k-none"/><line x1="545" y1="134" x2="545" y2="166" class="lead"/><text x="596" y="128" text-anchor="end" class="lbl">Posterior horn</text></g>
<g data-hs="inf"><path d="M445 170 L490 188 C490 235,455 275,400 285 C350 292,290 290,262 280 C290 268,350 270,395 262 C430 252,448 215,445 170 Z" class="f-b k-none"/><text x="320" y="310" text-anchor="middle" class="lbl">Inferior horn</text></g>
<path d="M255 128 C210 130,170 150,130 140 C150 95,210 88,255 88 C320 88,420 100,470 135 C505 160,570 160,600 185 C560 187,520 182,490 188 C490 235,455 275,400 285 C350 292,290 290,262 280 C290 268,350 270,395 262 C430 252,448 215,445 170 C400 135,320 125,255 128 Z" class="f-none k-ink w2"/>
<path d="M275 122 q12 -9 24 0 t24 0 t24 0 t24 0 t24 0 t24 0" class="f-none k-art w3 rnd"/>
<path d="M300 280 q12 -8 24 0 t24 0 t24 0 t24 0" class="f-none k-art w3 rnd"/>
<g data-hs="third"><path d="M262 165 C290 150,335 158,348 185 C355 205,345 225,325 232 C300 240,275 235,265 220 C255 205,255 180,262 165 Z" class="f-csf k-ink w2"/><text x="305" y="195" text-anchor="middle" class="lbl">Third</text><text x="305" y="211" text-anchor="middle" class="lbl">ventricle</text></g>
<g data-hs="monro"><path d="M256 127 L274 127 L284 158 L266 164 Z" class="f-A k-ink w2"/><line x1="252" y1="168" x2="266" y2="150" class="lead"/><text x="250" y="174" text-anchor="end" class="lbl">Foramen of Monro</text></g>
<g data-hs="aq"><path d="M342 224 L452 318" class="f-none k-B w6 rnd"/><path d="M406 279 L393 274 L399 266 Z" class="f-ink k-none"/><text x="432" y="326" text-anchor="end" class="lbl">Aqueduct</text></g>
<g data-hs="fourth"><path d="M450 316 C470 325,515 340,522 352 C505 362,485 385,480 402 C465 375,452 345,450 316 Z" class="f-csf k-ink w2"/><path d="M480 402 L485 434" class="f-none k-B w3 rnd"/><text x="440" y="368" text-anchor="end" class="lbl">Fourth ventricle</text></g>
<g data-hs="apert"><circle cx="500" cy="378" r="6" class="f-A k-ink w2"/><circle cx="472" cy="346" r="6" class="f-A k-ink w2"/><line x1="518" y1="412" x2="476" y2="352" class="lead"/><text x="520" y="402" class="lbl">Magendie: median</text><text x="520" y="418" class="lbl">Luschka: two lateral</text></g>
</svg>`,
      hotspots: [
        { id: 'ant', label: 'Anterior horn', text: 'Lies in the frontal lobe in front of the interventricular foramen. Head of the caudate in its floor, septum pellucidum on its medial side. It has no choroid plexus.' },
        { id: 'body', label: 'Body (central part)', text: 'Runs from the interventricular foramen to the splenium, under the trunk of the corpus callosum. Its floor holds the caudate, thalamostriate vein, thalamus and choroid plexus.' },
        { id: 'post', label: 'Posterior horn', text: 'Extends into the occipital lobe. Its medial wall shows two bulges: the bulb (forceps major) above and the calcar avis (calcarine sulcus) below. No choroid plexus.' },
        { id: 'inf', label: 'Inferior horn', text: 'The largest horn, curving down and forwards into the temporal lobe. Floor: hippocampus and collateral eminence. Roof: tail of the caudate, ending at the amygdala. Contains choroid plexus.' },
        { id: 'monro', label: 'Interventricular foramen (Monro)', text: 'Joins each lateral ventricle to the third ventricle. Bounded in front by the column of the fornix and behind by the anterior end of the thalamus. A colloid cyst here blocks it.' },
        { id: 'third', label: 'Third ventricle', text: 'A midline slit between the two thalami and the two halves of the hypothalamus. Its roof carries a choroid plexus beneath the fornix.' },
        { id: 'aq', label: 'Cerebral aqueduct (of Sylvius)', text: 'Narrow channel through the midbrain, with no choroid plexus. It is the narrowest part of the system and the commonest site of obstruction.' },
        { id: 'fourth', label: 'Fourth ventricle', text: 'Tent-shaped cavity between the pons and medulla in front and the cerebellum behind. Its floor is the rhomboid fossa. It continues below as the central canal.' },
        { id: 'apert', label: 'Apertures of the fourth ventricle', text: 'One median aperture (Magendie) opens into the cerebellomedullary cistern. Two lateral apertures (Luschka) open at the ends of the lateral recesses into the pontine cistern. These three holes are the only exits for CSF.' },
        { id: 'gran', label: 'Arachnoid granulation', text: 'Tufts of arachnoid that push through the dura into the superior sagittal sinus and its lacunae. They act as one-way valves returning CSF to venous blood.' }
      ],
      caption: 'A cast of the ventricles seen from the left, front on the left. The inferior horn lies further out to the side, so in this view the aqueduct only appears to cross it. Notice that choroid plexus is absent from the anterior and posterior horns.' },

    { t: 'table', title: 'Walls of the lateral ventricle',
      head: ['Part', 'Roof', 'Floor', 'Medial wall'],
      rows: [
        ['Anterior horn', 'Corpus callosum (genu forms the anterior wall)', 'Head of caudate, rostrum', 'Septum pellucidum, column of fornix'],
        ['Body', 'Trunk of corpus callosum', 'Caudate, thalamostriate vein, thalamus, choroid plexus, fornix', 'Septum pellucidum, body of fornix'],
        ['Posterior horn', 'Tapetum (also lateral wall)', 'Not a named structure', 'Bulb above, calcar avis below'],
        ['Inferior horn', 'Tapetum, tail of caudate, amygdala at the tip', 'Hippocampus, collateral eminence', 'Choroid fissure and plexus']
      ] },

    { t: 'photo', title: 'A real cast of the ventricles',
      file: 'Gray736.png',
      caption: 'A cast of the ventricular cavities seen from the side, the same view as your diagram. Pick out the <b>C-shaped lateral ventricle</b> with its three horns, the small <b>third ventricle</b> tucked inside the curve with its pointed recesses, and the <b>fourth ventricle</b> hanging below by the thin aqueduct.',
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), after Retzius, public domain',
      alt: 'Drawing of a cast of the ventricles of the brain viewed from the side' },

    { t: 'facts', title: 'Third and fourth ventricle: the walls',
      items: [
        '<b>Third ventricle, anterior wall:</b> <mark>lamina terminalis, anterior commissure, columns of the fornix</mark>.',
        '<b>Floor</b>, front to back: optic chiasma, tuber cinereum with infundibulum, mammillary bodies, posterior perforated substance, tegmentum of midbrain.',
        '<b>Roof:</b> ependyma, with the tela choroidea and its choroid plexus above it, all lying beneath the fornix. <b>Posterior wall:</b> pineal body, posterior and habenular commissures.',
        '<b>Lateral wall:</b> thalamus above, hypothalamus below, separated by the <mark>hypothalamic sulcus</mark> running from the interventricular foramen to the aqueduct.',
        'Recesses of the third ventricle: <b>optic, infundibular, pineal and suprapineal</b>.',
        '<b>Fourth ventricle roof:</b> superior medullary velum above, inferior medullary velum and tela choroidea below. <b>Floor:</b> the rhomboid fossa (back of pons and upper medulla).',
        'On the floor, the <b>facial colliculus</b> is the abducent nucleus with facial nerve fibres looping over it. The <b>area postrema</b> lies at the lower end.',
        'Easy pairing: <mark><b>M</b>agendie is <b>M</b>edian, <b>L</b>uschka is <b>L</b>ateral</mark>.'
      ] },

    { t: 'steps', title: 'One drop of CSF, start to finish',
      items: [
        { h: '1. Made', p: 'Choroid plexus of the lateral ventricles (body and inferior horn) secretes most of it. Smaller plexuses lie in the roofs of the third and fourth ventricles.' },
        { h: '2. Lateral to third', p: 'Through the interventricular foramen of Monro on each side.' },
        { h: '3. Third to fourth', p: 'Down the cerebral aqueduct through the midbrain.' },
        { h: '4. Out of the brain', p: 'Through the median aperture of Magendie and the two lateral apertures of Luschka into the subarachnoid space (cerebellomedullary and pontine cisterns).' },
        { h: '5. Around the brain and cord', p: 'It flows up through the tentorial notch over the hemispheres, and down around the spinal cord.' },
        { h: '6. Absorbed', p: 'Through arachnoid villi and granulations into the superior sagittal sinus.' }
      ] },

    { t: 'facts', title: 'CSF numbers, barriers and cisterns',
      items: [
        'Total CSF volume is about <mark>150 ml</mark>. About <mark>500 ml is made each day</mark>, so it is renewed several times daily.',
        '<b>Obstructive (non-communicating) hydrocephalus:</b> a block inside the ventricular system. The <mark>commonest site is the aqueduct</mark>, which dilates both lateral ventricles and the third.',
        '<b>Communicating hydrocephalus:</b> ventricles open into the subarachnoid space but flow or absorption fails, for example after meningitis or subarachnoid haemorrhage.',
        '<b>Blood-brain barrier:</b> non-fenestrated capillary endothelium joined by <mark>tight junctions</mark>, a continuous basement membrane and the foot processes of astrocytes.',
        '<b>Blood-CSF barrier:</b> tight junctions between choroid plexus epithelial cells (the capillaries there are fenestrated).',
        '<b>Circumventricular organs lack a blood-brain barrier:</b> <mark>area postrema</mark> (vomiting trigger zone), OVLT, subfornical organ, median eminence, neurohypophysis and pineal.',
        '<b>Cisterns:</b> cerebellomedullary (cisterna magna, the largest), pontine (basilar artery), interpeduncular (circle of Willis), chiasmatic, and the ambient cistern round the midbrain leading to the cistern of the great cerebral vein.'
      ] },

    { t: 'photo', title: 'Hydrocephalus on CT',
      file: 'Hydrocephalus (cropped).jpg',
      caption: 'Axial CT of the head. CSF is black. The two <b>lateral ventricles are hugely dilated</b> and their walls are rounded, squeezing the brain against the skull. When you see this, ask which corridor is blocked: if the third ventricle is also large and the fourth is small, the block is at the aqueduct.',
      credit: 'Lucien Monfils, Wikimedia Commons, CC BY-SA 3.0',
      alt: 'CT scan of the brain showing markedly enlarged lateral ventricles in hydrocephalus' },

    { t: 'fig', title: 'Three spaces, three bleeds',
      svg: `<svg viewBox="0 0 720 520">
<rect x="30" y="40" width="530" height="36" class="f-skin k-ink w2"/>
<rect x="30" y="76" width="530" height="52" class="f-bone k-ink w2"/>
<path d="M36 102 H554" class="f-none k-bone w4 dash"/>
<text x="570" y="63" class="t-s t-soft">Scalp</text><text x="570" y="106" class="t-s t-soft">Skull</text>
<g data-hs="arach"><rect x="30" y="152" width="530" height="48" class="f-csf k-none"/><rect x="277" y="200" width="36" height="220" class="f-csf k-none"/><path d="M30 152 H268 M322 152 H560" class="f-none k-D w3"/><line x1="568" y1="162" x2="556" y2="153" class="lead"/><text x="570" y="166" class="lbl">Arachnoid</text><line x1="568" y1="180" x2="556" y2="178" class="lead"/><text x="570" y="184" class="lbl">Subarachnoid space</text><line x1="568" y1="199" x2="558" y2="201" class="lead"/><text x="570" y="203" class="lbl">Pia mater</text></g>
<path d="M30 420 V215 Q30 200 45 200 H262 Q277 200 277 215 V420 Z" class="f-organ k-ink w2"/>
<path d="M313 420 V215 Q313 200 328 200 H545 Q560 200 560 215 V420 Z" class="f-organ k-ink w2"/>
<g data-hs="dura"><rect x="30" y="128" width="530" height="10" class="f-e k-ink w1"/><rect x="30" y="138" width="530" height="10" class="f-E k-ink w1"/><line x1="568" y1="126" x2="556" y2="133" class="lead"/><text x="570" y="130" class="lbl">Endosteal dura</text><line x1="568" y1="144" x2="556" y2="143" class="lead"/><text x="570" y="148" class="lbl">Meningeal dura</text></g>
<g data-hs="emis"><path d="M295 138 V58" class="f-none k-vein w4 rnd"/><circle cx="295" cy="55" r="6" class="f-vein k-ink w1"/><line x1="252" y1="26" x2="291" y2="56" class="lead"/><text x="250" y="28" text-anchor="end" class="lbl">Emissary vein</text></g>
<g data-hs="sss"><path d="M265 138 L325 138 L295 190 Z" class="f-vein k-E w4 rnd"/><line x1="378" y1="30" x2="302" y2="150" class="lead"/><text x="380" y="28" class="lbl">Superior sagittal sinus</text></g>
<g data-hs="falx"><path d="M295 190 V330" class="f-none k-E w6 rnd"/><circle cx="295" cy="338" r="9" class="f-vein k-E w3"/><line x1="323" y1="296" x2="299" y2="296" class="lead"/><text x="325" y="300" class="lbl">Falx cerebri</text><line x1="323" y1="338" x2="305" y2="338" class="lead"/><text x="325" y="342" class="lbl t-s">inferior sagittal sinus</text></g>
<g data-hs="gran"><circle cx="272" cy="162" r="9" class="f-csf k-D w2"/><line x1="264" y1="380" x2="270" y2="172" class="lead"/><text x="270" y="394" text-anchor="end" class="lbl">Arachnoid granulation</text></g>
<g data-hs="bridge"><path d="M400 204 C385 185,350 165,318 152" class="f-none k-vein w4 rnd"/><line x1="372" y1="214" x2="380" y2="188" class="lead"/><text x="325" y="228" class="lbl">Bridging vein</text></g>
<g data-hs="edh"><path d="M45 128 Q115 188 185 128 Z" class="f-art k-art w2 o50"/><circle cx="115" cy="126" r="6" class="f-art k-ink w1"/><line x1="100" y1="32" x2="113" y2="120" class="lead"/><text x="16" y="28" class="lbl t-s">middle meningeal artery</text><line x1="115" y1="244" x2="115" y2="150" class="lead"/><text x="40" y="258" class="lbl">Extradural haematoma</text><text x="40" y="274" class="lbl t-s">skull to dura, arterial</text></g>
<g data-hs="sdh"><path d="M360 149 H548 Q454 180 360 149 Z" class="f-vein k-vein w2 o50"/><line x1="460" y1="244" x2="460" y2="158" class="lead"/><text x="400" y="258" class="lbl">Subdural haematoma</text><text x="400" y="274" class="lbl t-s">dura to arachnoid, venous</text></g>
<g data-hs="sah"><ellipse cx="220" cy="182" rx="38" ry="12" class="f-art k-none o50"/><circle cx="190" cy="182" r="6" class="f-art k-ink w1"/><line x1="215" y1="294" x2="215" y2="192" class="lead"/><text x="60" y="308" class="lbl">Subarachnoid haemorrhage</text><text x="60" y="324" class="lbl t-s">blood mixes with CSF</text></g>
<text x="20" y="455" class="t-h">Coronal cut at the vertex: three spaces, three bleeds</text>
<text x="20" y="478" class="t-s t-soft">Extradural and subdural spaces are only potential spaces until blood opens them.</text>
</svg>`,
      hotspots: [
        { id: 'dura', label: 'Dura mater: two layers', text: 'The outer endosteal layer is the periosteum of the skull and stops at the foramen magnum. The inner meningeal layer is the true dura: it forms the folds and continues as the spinal dura. The venous sinuses lie where the two layers separate.' },
        { id: 'sss', label: 'Superior sagittal sinus', text: 'Triangular in section, in the attached margin of the falx cerebri. It receives the superior cerebral veins and the CSF from arachnoid granulations, and usually turns into the right transverse sinus.' },
        { id: 'falx', label: 'Falx cerebri', text: 'Sickle-shaped fold of meningeal dura between the hemispheres, attached in front to the crista galli. The inferior sagittal sinus runs in its free lower margin.' },
        { id: 'arach', label: 'Arachnoid, subarachnoid space and pia', text: 'The subarachnoid space lies between arachnoid and pia. It contains CSF and the cerebral arteries and veins, which is why a ruptured berry aneurysm bleeds into the CSF.' },
        { id: 'gran', label: 'Arachnoid granulation', text: 'A tuft of arachnoid herniating through the meningeal dura into the sinus. It returns CSF to blood. Large ones pit the inner table of the skull.' },
        { id: 'bridge', label: 'Bridging (superior cerebral) vein', text: 'Leaves the brain surface and crosses the subdural space to reach the sinus. It is fixed at the sinus end, so it tears when the brain shifts: the source of a subdural haematoma.' },
        { id: 'emis', label: 'Emissary vein', text: 'Valveless vein passing through a skull foramen to link a dural sinus with veins outside the skull. It can carry scalp infection inwards to the sinus.' },
        { id: 'edh', label: 'Extradural (epidural) haematoma', text: 'Arterial blood from the middle meningeal artery strips the dura off the bone. It is biconvex and limited by the sutures, where the dura is firmly fixed. Classic lucid interval.' },
        { id: 'sdh', label: 'Subdural haematoma', text: 'Venous blood from torn bridging veins spreads between dura and arachnoid. It is crescent-shaped, crosses suture lines but is stopped by the falx. Common in the elderly and in alcoholics.' },
        { id: 'sah', label: 'Subarachnoid haemorrhage', text: 'Usually a ruptured berry aneurysm of the circle of Willis. Sudden thunderclap headache with neck stiffness, and blood in the CSF on lumbar puncture.' }
      ],
      caption: 'A schematic coronal slice through the top of the head. Count the layers from scalp to brain, then notice that each haematoma sits in a different plane and comes from a different vessel.' },

    { t: 'table', title: 'The three haemorrhages compared',
      head: ['Feature', 'Extradural', 'Subdural', 'Subarachnoid'],
      rows: [
        ['Plane', 'Skull and dura', 'Dura and arachnoid', 'Arachnoid and pia'],
        ['Vessel', 'Middle meningeal artery', 'Bridging cerebral veins', 'Berry aneurysm'],
        ['Typical patient', 'Young, blow to the temple', 'Elderly, alcoholic, minor fall', 'Sudden, often no trauma'],
        ['CT shape', 'Biconvex (lens)', 'Crescent', 'Blood in sulci and cisterns'],
        ['Crosses sutures', 'No', 'Yes', 'Not applicable'],
        ['Clue', 'Lucid interval', 'Slow, fluctuating confusion', 'Thunderclap headache, stiff neck']
      ] },

    { t: 'photo', title: 'Extradural haematoma on CT',
      file: 'EpiduralHematoma.jpg',
      caption: 'Axial CT. Fresh blood is white. On the right of the image (the patient\'s left) there is a <b>lens-shaped, biconvex</b> white collection pressed against the inner skull: an extradural haematoma. It bulges inwards because the dura is pinned at the sutures and cannot peel any further. A subdural collection would be a thin crescent following the brain surface.',
      credit: 'James Heilman, MD, Wikimedia Commons, CC BY-SA 4.0',
      alt: 'CT scan of the head showing a biconvex epidural haematoma with an associated skull fracture' },

    { t: 'facts', title: 'Dura: folds, nerves and arteries',
      items: [
        '<b>Falx cerebri:</b> <mark>superior sagittal sinus in the attached margin, inferior sagittal sinus in the free margin, straight sinus where it meets the tentorium</mark>.',
        '<b>Tentorium cerebelli:</b> a tent over the cerebellum. <mark>Transverse sinus</mark> in its posterior attached margin, <mark>superior petrosal sinus</mark> along the petrous ridge.',
        'The free margin of the tentorium bounds the <b>tentorial notch</b>, which holds the midbrain. Attached margin ends at the posterior clinoid process, free margin at the anterior clinoid process.',
        '<b>Falx cerebelli</b> contains the <mark>occipital sinus</mark>. <b>Diaphragma sellae</b> roofs the pituitary fossa and is pierced by the infundibulum.',
        '<b>Nerve supply:</b> above the tentorium mainly the <mark>trigeminal nerve</mark> (all three divisions); below it the <mark>upper cervical nerves and the vagus</mark>.',
        'The dura is pain-sensitive, the brain is not. Supratentorial pain is referred to the forehead and face, infratentorial pain to the back of the head and neck.',
        '<b>Blood supply:</b> mainly the <mark>middle meningeal artery</mark>, a branch of the first part of the maxillary artery that enters through the <b>foramen spinosum</b>.'
      ] },

    { t: 'fig', title: 'Map of the dural venous sinuses',
      svg: `<svg viewBox="0 0 720 440">
<path d="M105 300 C100 120,280 22,405 22 C560 22,650 150,632 310 C625 370,580 395,545 392" class="f-none k-soft w2 dash"/>
<path d="M105 300 C160 340,230 336,280 334" class="f-none k-soft w2 dash"/>
<path d="M130 262 C140 120,300 50,400 50 C520 50,610 150,605 300 L470 248 C400 180,280 180,220 235 Z" class="f-e k-none"/>
<path d="M470 248 L603 298 L482 312 Z" class="f-d k-none"/>
<text x="350" y="130" text-anchor="middle" class="t-s t-soft">falx cerebri</text>
<text x="60" y="250" class="t-s t-soft">front</text>
<text x="20" y="424" class="t-h">Dural venous sinuses: side view</text>
<path d="M278 300 C262 285,255 270,250 252" class="f-none k-vein w4 rnd"/><text x="246" y="258" text-anchor="end" class="t-s t-vein">sphenoparietal</text>
<path d="M274 306 L222 306" class="f-none k-vein w4 rnd"/><text x="218" y="310" text-anchor="end" class="t-s t-vein">ophthalmic veins</text>
<g data-hs="sss"><path d="M130 262 C140 120,300 50,400 50 C520 50,610 150,605 300" class="f-none k-vein w8 rnd"/><text x="380" y="84" text-anchor="middle" class="lbl">Superior sagittal sinus</text></g>
<g data-hs="iss"><path d="M220 235 C280 180,400 180,470 248" class="f-none k-vein w4 rnd"/><text x="335" y="232" text-anchor="middle" class="lbl">Inferior sagittal sinus</text></g>
<g data-hs="galen"><path d="M420 262 C440 262,455 258,470 248" class="f-none k-vein w6 rnd"/><text x="414" y="266" text-anchor="end" class="lbl">Great cerebral vein</text></g>
<g data-hs="straight"><path d="M470 248 L603 298" class="f-none k-vein w6 rnd"/><line x1="530" y1="206" x2="540" y2="270" class="lead"/><text x="520" y="200" text-anchor="middle" class="lbl">Straight sinus</text></g>
<g data-hs="trans"><path d="M604 300 C570 312,520 316,482 312" class="f-none k-vein w8 rnd"/><text x="528" y="337" text-anchor="middle" class="lbl">Transverse</text></g>
<g data-hs="sigmoid"><path d="M482 312 C455 315,470 350,445 362 C430 370,432 380,430 392 L424 436" class="f-none k-vein w8 rnd"/><text x="442" y="345" text-anchor="end" class="lbl">Sigmoid</text><text x="440" y="432" class="lbl">Internal jugular vein</text></g>
<g data-hs="conf"><circle cx="604" cy="300" r="10" class="f-vein k-ink w2"/><line x1="640" y1="336" x2="612" y2="306" class="lead"/><text x="642" y="342" class="lbl">Confluence</text><text x="642" y="356" class="lbl t-s">of sinuses</text></g>
<g data-hs="occ"><path d="M600 310 C590 340,570 365,545 380" class="f-none k-vein w4 rnd"/><line x1="598" y1="408" x2="570" y2="364" class="lead"/><text x="600" y="414" class="lbl">Occipital sinus</text></g>
<g data-hs="petro"><path d="M325 302 C380 296,440 300,482 312" class="f-none k-vein w4 rnd"/><path d="M318 315 C360 345,400 372,430 388" class="f-none k-vein w4 rnd"/><text x="395" y="322" text-anchor="middle" class="lbl t-s">sup. petrosal</text><text x="385" y="386" text-anchor="end" class="lbl t-s">inf. petrosal</text></g>
<g data-hs="cav"><ellipse cx="300" cy="305" rx="26" ry="13" class="f-vein k-ink w2"/><text x="318" y="288" text-anchor="middle" class="lbl">Cavernous</text></g>
</svg>`,
      hotspots: [
        { id: 'sss', label: 'Superior sagittal sinus', text: 'Unpaired. Runs in the attached margin of the falx from the crista galli to the internal occipital protuberance, where it usually becomes the right transverse sinus. Thrombosis blocks CSF absorption and raises intracranial pressure.' },
        { id: 'iss', label: 'Inferior sagittal sinus', text: 'Unpaired. Runs in the free margin of the falx and joins the great cerebral vein to form the straight sinus.' },
        { id: 'galen', label: 'Great cerebral vein (of Galen)', text: 'Formed by the two internal cerebral veins below the splenium. It carries the deep venous drainage of the brain into the straight sinus.' },
        { id: 'straight', label: 'Straight sinus', text: 'Unpaired. Lies in the line where the falx cerebri meets the tentorium cerebelli. It usually turns into the left transverse sinus.' },
        { id: 'conf', label: 'Confluence of sinuses', text: 'Meeting point of the superior sagittal, straight, occipital and both transverse sinuses at the internal occipital protuberance.' },
        { id: 'trans', label: 'Transverse sinus', text: 'Paired. Runs in the attached margin of the tentorium. The right is usually larger because it receives the superior sagittal sinus.' },
        { id: 'sigmoid', label: 'Sigmoid sinus and internal jugular vein', text: 'The S-shaped continuation of the transverse sinus. It grooves the mastoid part of the temporal bone, close to the mastoid air cells, and becomes the internal jugular vein at the jugular foramen.' },
        { id: 'cav', label: 'Cavernous sinus', text: 'Paired, beside the body of the sphenoid. Drains the orbit and the superficial middle cerebral vein, and empties through the two petrosal sinuses.' },
        { id: 'petro', label: 'Superior and inferior petrosal sinuses', text: 'The superior runs along the petrous ridge to the transverse sinus. The inferior runs in the petro-occipital groove and leaves through the jugular foramen to join the internal jugular vein.' },
        { id: 'occ', label: 'Occipital sinus', text: 'Unpaired and the smallest. Lies in the falx cerebelli and connects the confluence with the vertebral venous plexuses around the foramen magnum.' }
      ],
      caption: 'The sinuses projected on a side view of the skull, front on the left, with the falx tinted violet and the tentorium green. Notice the two streams: a superficial one along the top of the falx and a deep one through the straight sinus, meeting at the confluence.' },

    { t: 'facts', title: 'Sinuses: lists and rules',
      items: [
        'Dural sinuses lie between the two layers of dura, are lined by endothelium, and have <mark>no valves and no muscle in their walls</mark>.',
        '<b>Unpaired:</b> superior sagittal, inferior sagittal, straight, occipital, anterior and posterior intercavernous, basilar plexus.',
        '<b>Paired:</b> transverse, sigmoid, cavernous, superior petrosal, inferior petrosal, sphenoparietal, petrosquamous.',
        'Usual pattern: <mark>superior sagittal → right transverse → right sigmoid → right internal jugular vein</mark>.',
        'Deep stream: <mark>inferior sagittal sinus + great cerebral vein → straight sinus → usually left transverse</mark>.',
        'The <b>sigmoid sinus</b> is separated from the mastoid antrum and air cells by a thin plate of bone, so middle ear infection can cause sigmoid sinus thrombosis.',
        '<b>Emissary veins</b> (parietal, mastoid, condylar, and those through the foramen ovale and foramen lacerum) are valveless links between sinuses and extracranial veins.',
        'Their importance: they equalise pressure, but they also carry infection from the scalp and face into the sinuses. This is why the loose areolar layer is the <mark>dangerous layer of the scalp</mark>.'
      ] },

    { t: 'fig', title: 'Cavernous sinus in coronal section',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="30" class="t-h">Cavernous sinus: coronal section</text>
<text x="20" y="424" class="t-s t-soft">Both sides are identical. Labels are on the right half of the picture only.</text>
<g transform="translate(0,-90)">
<path d="M150 215 C90 200,30 240,30 290 C30 345,90 365,150 355 C165 325,165 250,150 215 Z" class="f-organ k-ink w2"/><text x="95" y="292" text-anchor="middle" class="t-s">temporal lobe</text>
<text x="410" y="224" class="t-s t-soft">diaphragma sellae</text>
<g data-hs="sph"><path d="M318 296 H402 C420 320,440 345,470 352 V455 H250 V352 C280 345,300 320,318 296 Z" class="f-bone k-ink w2"/><rect x="290" y="340" width="140" height="95" rx="20" class="f-white k-ink w2"/><path d="M360 340 V380" class="f-none k-ink w2"/><text x="360" y="410" text-anchor="middle" class="lbl">Sphenoidal air sinus</text></g>
<g data-hs="sinus"><path d="M400 238 L505 232 C530 250,545 300,535 340 L452 350 C430 330,405 300,400 238 Z" class="f-vein k-vein w2 o50"/><path d="M320 238 L215 232 C190 250,175 300,185 340 L268 350 C290 330,315 300,320 238 Z" class="f-vein k-vein w2 o50"/><line x1="205" y1="386" x2="232" y2="337" class="lead"/><text x="200" y="400" text-anchor="end" class="lbl">Cavernous sinus</text></g>
<path d="M505 232 C530 250,545 300,535 340" class="f-none k-E w6 rnd"/><path d="M215 232 C190 250,175 300,185 340" class="f-none k-E w6 rnd"/>
<path d="M318 240 H346 M374 240 H402" class="f-none k-E w4 rnd"/>
<g data-hs="chiasma"><ellipse cx="360" cy="198" rx="50" ry="9" class="f-nerve k-ink w2"/><text x="360" y="180" text-anchor="middle" class="lbl">Optic chiasma</text></g>
<g data-hs="pit"><path d="M360 207 V244" class="f-none k-ink w4 rnd"/><ellipse cx="360" cy="268" rx="38" ry="26" class="f-organ k-ink w2"/><text x="360" y="272" text-anchor="middle" class="lbl t-s">Pituitary</text></g>
<g data-hs="ica"><circle cx="455" cy="290" r="22" class="f-art k-ink w2"/><circle cx="455" cy="290" r="27" class="f-none k-nerve w2 dot"/><circle cx="265" cy="290" r="22" class="f-art k-ink w2"/><circle cx="265" cy="290" r="27" class="f-none k-nerve w2 dot"/><text x="455" y="295" text-anchor="middle" class="lbl t-inv t-b">ICA</text></g>
<g data-hs="vi"><circle cx="482" cy="320" r="9" class="f-nerve k-ink w2"/><circle cx="238" cy="320" r="9" class="f-nerve k-ink w2"/><line x1="572" y1="368" x2="489" y2="325" class="lead"/><text x="575" y="374" class="lbl">VI abducent</text></g>
<g data-hs="iii"><circle cx="515" cy="242" r="9" class="f-nerve k-ink w2"/><circle cx="205" cy="242" r="9" class="f-nerve k-ink w2"/><line x1="572" y1="234" x2="525" y2="241" class="lead"/><text x="575" y="238" class="lbl">III oculomotor</text></g>
<g data-hs="iv"><circle cx="529" cy="267" r="7" class="f-nerve k-ink w2"/><circle cx="191" cy="267" r="7" class="f-nerve k-ink w2"/><line x1="572" y1="264" x2="537" y2="267" class="lead"/><text x="575" y="268" class="lbl">IV trochlear</text></g>
<g data-hs="v1"><circle cx="537" cy="296" r="9" class="f-nerve k-ink w2"/><circle cx="183" cy="296" r="9" class="f-nerve k-ink w2"/><line x1="572" y1="296" x2="547" y2="296" class="lead"/><text x="575" y="300" class="lbl">V1 ophthalmic</text></g>
<g data-hs="v2"><circle cx="537" cy="327" r="9" class="f-nerve k-ink w2"/><circle cx="183" cy="327" r="9" class="f-nerve k-ink w2"/><line x1="572" y1="330" x2="547" y2="328" class="lead"/><text x="575" y="334" class="lbl">V2 maxillary</text></g>
</g>
</svg>`,
      hotspots: [
        { id: 'sinus', label: 'Cavernous sinus', text: 'A venous space about 2 cm long on each side of the body of the sphenoid, from the superior orbital fissure to the apex of the petrous temporal bone. Its cavity is broken up by trabeculae, hence the name.' },
        { id: 'iii', label: 'Oculomotor nerve (III)', text: 'Highest structure in the lateral wall. The order from above down is III, IV, V1, V2.' },
        { id: 'iv', label: 'Trochlear nerve (IV)', text: 'Second in the lateral wall, just below the oculomotor. It is the thinnest cranial nerve.' },
        { id: 'v1', label: 'Ophthalmic nerve (V1)', text: 'Third in the lateral wall. Involvement explains the pain and numbness over the forehead in cavernous sinus disease.' },
        { id: 'v2', label: 'Maxillary nerve (V2)', text: 'Lowest in the lateral wall, leaving the skull through the foramen rotundum. The mandibular nerve (V3) is not related to the sinus.' },
        { id: 'ica', label: 'Internal carotid artery', text: 'Passes through the sinus itself, wrapped in its sympathetic plexus (dotted ring). It is the only artery in the body that runs through a venous channel, so a tear makes a carotico-cavernous fistula.' },
        { id: 'vi', label: 'Abducent nerve (VI)', text: 'Runs through the sinus inferolateral to the internal carotid artery, not in the lateral wall. It is therefore often the first nerve to suffer in cavernous sinus lesions.' },
        { id: 'pit', label: 'Pituitary gland', text: 'Sits in the hypophyseal fossa between the two sinuses, roofed by the diaphragma sellae. A lateral extension of a pituitary tumour invades the cavernous sinus.' },
        { id: 'sph', label: 'Body of sphenoid and its air sinus', text: 'Medial and inferior relation of the cavernous sinus. Surgeons reach the pituitary through this air sinus (trans-sphenoidal approach).' },
        { id: 'chiasma', label: 'Optic chiasma', text: 'Lies above the diaphragma sellae. Upward growth of a pituitary tumour presses on it and gives bitemporal hemianopia.' }
      ],
      caption: 'Coronal section through the pituitary fossa. Notice that four nerves lie in the lateral wall (violet line) while the internal carotid artery and the abducent nerve pass through the blood-filled space itself.' },

    { t: 'facts', title: 'Cavernous sinus: what comes in, what goes out',
      items: [
        '<b>In from the orbit:</b> <mark>superior ophthalmic vein</mark>, a branch of the inferior ophthalmic vein, and the central vein of the retina.',
        '<b>In from the brain:</b> <mark>superficial middle cerebral vein</mark> and inferior cerebral veins.',
        '<b>In from the meninges:</b> the <mark>sphenoparietal sinus</mark>.',
        '<b>Out, backwards:</b> <mark>superior petrosal sinus → transverse sinus</mark>; <mark>inferior petrosal sinus → internal jugular vein</mark>.',
        '<b>Out, downwards:</b> emissary veins through the foramen ovale and foramen lacerum to the <b>pterygoid venous plexus</b>.',
        '<b>Side to side:</b> anterior and posterior intercavernous sinuses in the diaphragma sellae.',
        'The <b>dangerous area of the face</b> (upper lip, nose) drains by the facial vein, which links to the cavernous sinus through the superior ophthalmic vein and through the deep facial vein and pterygoid plexus.'
      ] },

    { t: 'facts', title: 'Pituitary gland in brief',
      items: [
        '<b>Relations:</b> optic chiasma above, sphenoidal air sinus below, cavernous sinus with the internal carotid artery on each side.',
        '<b>Adenohypophysis</b> develops from <mark>Rathke pouch</mark>, an upgrowth of the ectodermal roof of the stomodeum.',
        '<b>Neurohypophysis</b> develops from a downgrowth of the floor of the diencephalon (neuroectoderm).',
        '<mark>Craniopharyngioma</mark> arises from remnants of Rathke pouch: a suprasellar, often calcified tumour of children that compresses the chiasma.',
        '<b>Superior hypophyseal arteries</b> (internal carotid) supply the median eminence and stalk. From there the <mark>hypophyseal portal veins</mark> carry releasing hormones to the anterior lobe.',
        '<b>Inferior hypophyseal arteries</b> (internal carotid, cavernous part) supply the posterior lobe. Veins drain to the cavernous and intercavernous sinuses.'
      ] },

    { t: 'table', title: 'Autonomic nervous system: the two wiring plans',
      head: ['Feature', 'Sympathetic', 'Parasympathetic'],
      rows: [
        ['Outflow', 'Thoracolumbar: T1 to L2, lateral horn', 'Craniosacral: cranial nerves III, VII, IX, X and S2 to S4'],
        ['Preganglionic fibre', 'Short', 'Long'],
        ['Ganglia', 'Sympathetic trunk and prevertebral ganglia', 'Ciliary, pterygopalatine, submandibular, otic; walls of organs'],
        ['Communicating rami', 'White rami only T1 to L2; grey rami to every spinal nerve', 'None. Sacral part runs as pelvic splanchnic nerves'],
        ['Transmitter at the target', 'Noradrenaline (acetylcholine at sweat glands)', 'Acetylcholine']
      ] },

    { t: 'reveal', title: 'Think first: nucleus or ganglion',
      q: 'What is the difference between a nucleus and a ganglion, and why does only a sympathetic chain ganglion have both a white and a grey ramus?',
      a: 'A <b>ganglion</b> is a collection of nerve cell bodies <b>outside</b> the central nervous system; a nucleus is the same thing inside it. Myelinated preganglionic fibres reach the chain through <b>white rami</b>, which exist only from T1 to L2 where the lateral horn is. Unmyelinated postganglionic fibres return to the spinal nerves through <b>grey rami</b>, and since every spinal nerve needs sympathetic supply for vessels and sweat glands, all 31 pairs receive one.' },

    { t: 'clinical', title: 'Where anatomy meets the ward',
      items: [
        { h: 'Uncal herniation', p: 'A swelling above the tentorium pushes the uncus of the temporal lobe down through the tentorial notch. It squeezes the oculomotor nerve against the free edge, so the first sign is a dilated pupil on the same side, followed by ptosis and an eye turned down and out.' },
        { h: 'Cavernous sinus thrombosis', p: 'Infection from the dangerous area of the face reaches the sinus through the facial and ophthalmic veins. The result is a swollen, protruding, painful eye with ophthalmoplegia (III, IV, VI) and sensory loss in V1 and V2.' },
        { h: 'Carotico-cavernous fistula', p: 'A tear of the internal carotid inside the sinus, usually after a skull base fracture, pumps arterial blood into the orbital veins. The eye shows pulsating exophthalmos with a bruit and marked conjunctival congestion.' },
        { h: 'Horner syndrome', p: 'Ptosis, miosis and anhidrosis from interruption of a three-neuron chain: hypothalamus to the lateral horn at T1, then up the sympathetic trunk to the superior cervical ganglion, then along the internal carotid artery through the cavernous sinus to the eye. Causes include lateral medullary syndrome, Pancoast tumour of the lung apex, Klumpke palsy and carotid dissection.' }
      ] }
  ],
  cards: [
    { q: 'Which parts of the lateral ventricle lack a choroid plexus?', a: 'Anterior horn and posterior horn.' },
    { q: 'Two bulges on the medial wall of the posterior horn?', a: 'Bulb of the posterior horn (forceps major) and calcar avis.' },
    { q: 'Anterior wall of the third ventricle?', a: 'Lamina terminalis, anterior commissure and columns of the fornix.' },
    { q: 'Commonest site of obstruction causing hydrocephalus?', a: 'Cerebral aqueduct.' },
    { q: 'Daily CSF production and total volume?', a: 'About 500 ml per day; about 150 ml total.' },
    { q: 'Median and lateral apertures of the fourth ventricle?', a: 'Magendie is median (one); Luschka are lateral (two).' },
    { q: 'Circumventricular organ that triggers vomiting?', a: 'Area postrema, in the floor of the fourth ventricle.' },
    { q: 'Which sinus lies in the free margin of the falx cerebri?', a: 'Inferior sagittal sinus.' },
    { q: 'What forms the straight sinus?', a: 'Inferior sagittal sinus joined by the great cerebral vein.' },
    { q: 'Superior sagittal sinus usually continues as?', a: 'Right transverse sinus.' },
    { q: 'Structures in the lateral wall of the cavernous sinus, top to bottom?', a: 'III, IV, V1, V2.' },
    { q: 'Structures passing through the cavernous sinus?', a: 'Internal carotid artery with sympathetic plexus, and the abducent nerve.' },
    { q: 'Vessel torn in subdural haematoma?', a: 'Bridging (superior cerebral) veins.' },
    { q: 'CT shape of an extradural haematoma?', a: 'Biconvex (lens-shaped), does not cross sutures.' },
    { q: 'Main sensory nerve of the supratentorial dura?', a: 'Trigeminal nerve.' },
    { q: 'Tumour arising from remnants of Rathke pouch?', a: 'Craniopharyngioma.' },
    { q: 'Which spinal segments have white rami communicantes?', a: 'T1 to L2 only.' },
    { q: 'First sign of uncal herniation?', a: 'Ipsilateral dilated pupil from oculomotor nerve compression.' }
  ],
  quiz: [
    { q: 'Choroid plexus is present in all of the following EXCEPT:',
      opts: ['Body of the lateral ventricle', 'Inferior horn of the lateral ventricle', 'Posterior horn of the lateral ventricle', 'Roof of the third ventricle'], ans: 2,
      why: 'The anterior and posterior horns have no choroid plexus. It is found in the body and inferior horn of the lateral ventricle and in the roofs of the third and fourth ventricles.' },
    { q: 'The calcar avis is an elevation in the wall of the:',
      opts: ['Posterior horn, produced by the calcarine sulcus', 'Inferior horn, produced by the collateral sulcus', 'Anterior horn, produced by the head of the caudate', 'Third ventricle, produced by the thalamus'], ans: 0,
      why: 'The calcarine sulcus is a complete sulcus that indents the medial wall of the posterior horn as the calcar avis. The collateral sulcus raises the collateral eminence in the inferior horn.' },
    { q: 'An infant has a large head. Imaging shows dilated lateral and third ventricles with a normal fourth ventricle. The block is at the:',
      opts: ['Interventricular foramen', 'Cerebral aqueduct', 'Median aperture of the fourth ventricle', 'Arachnoid granulations'], ans: 1,
      why: 'Everything upstream of the block dilates. Aqueduct stenosis enlarges both lateral ventricles and the third but spares the fourth. It is the commonest site of obstruction.' },
    { q: 'Which of the following does NOT form part of the floor of the third ventricle?',
      opts: ['Optic chiasma', 'Tuber cinereum', 'Mammillary bodies', 'Lamina terminalis'], ans: 3,
      why: 'The lamina terminalis is in the anterior wall, with the anterior commissure and columns of the fornix. The floor runs from the chiasma through the tuber cinereum and mammillary bodies to the midbrain tegmentum.' },
    { q: 'A blood-brain barrier is absent at the:',
      opts: ['Area postrema', 'Lateral geniculate body', 'Red nucleus', 'Dentate nucleus'], ans: 0,
      why: 'The area postrema is a circumventricular organ with fenestrated capillaries, which lets it sample blood for toxins and trigger vomiting.' },
    { q: 'A 75-year-old man on anticoagulants becomes gradually confused two weeks after a minor fall. CT shows a crescent-shaped collection over one hemisphere. The bleeding vessel is a:',
      opts: ['Middle meningeal artery', 'Berry aneurysm of the circle of Willis', 'Superior cerebral vein', 'Lenticulostriate artery'], ans: 2,
      why: 'A crescent that follows the brain surface is a subdural haematoma, from bridging superior cerebral veins torn where they enter the superior sagittal sinus. The middle meningeal artery gives a biconvex extradural clot.' },
    { q: 'The straight sinus is formed by the union of the:',
      opts: ['Superior sagittal sinus and occipital sinus', 'Two internal cerebral veins', 'Inferior sagittal sinus and great cerebral vein', 'Superior petrosal and transverse sinuses'], ans: 2,
      why: 'The inferior sagittal sinus (free margin of the falx) meets the great cerebral vein of Galen to form the straight sinus. The two internal cerebral veins form the great cerebral vein itself.' },
    { q: 'All of the following lie in the lateral wall of the cavernous sinus EXCEPT:',
      opts: ['Oculomotor nerve', 'Trochlear nerve', 'Ophthalmic nerve', 'Abducent nerve'], ans: 3,
      why: 'The abducent nerve passes through the sinus, inferolateral to the internal carotid artery. III, IV, V1 and V2 lie in the lateral wall.' },
    { q: 'After a skull base fracture a patient develops a pulsating, protruding eye with a bruit heard over the orbit. The most likely lesion is:',
      opts: ['Cavernous sinus thrombosis', 'Carotico-cavernous fistula', 'Superior sagittal sinus thrombosis', 'Extradural haematoma'], ans: 1,
      why: 'The internal carotid runs through the cavernous sinus. A tear shunts arterial blood into the sinus and back along the ophthalmic veins, giving pulsating exophthalmos.' },
    { q: 'The dura of the middle cranial fossa is supplied mainly by branches of the:',
      opts: ['Trigeminal nerve', 'Vagus nerve', 'Glossopharyngeal nerve', 'First cervical nerve'], ans: 0,
      why: 'Supratentorial dura is supplied by the trigeminal nerve; in the middle fossa by meningeal branches of the maxillary and mandibular divisions. The upper cervical nerves and vagus supply the posterior fossa.' },
    { q: 'Regarding dural venous sinuses, the FALSE statement is:',
      opts: ['They have no valves', 'Their walls contain a thick layer of smooth muscle', 'They are lined by endothelium', 'The superior sagittal sinus usually drains into the right transverse sinus'], ans: 1,
      why: 'Dural sinuses have neither valves nor muscle in their walls. They are endothelium-lined spaces between layers of dura.' },
    { q: 'The inferior petrosal sinus drains the cavernous sinus into the:',
      opts: ['Transverse sinus', 'Sigmoid sinus', 'Pterygoid venous plexus', 'Internal jugular vein'], ans: 3,
      why: 'The inferior petrosal sinus passes through the jugular foramen to join the internal jugular vein. The superior petrosal sinus is the one that ends in the transverse sinus.' },
    { q: 'A man with a tumour at the apex of the right lung has a drooping right eyelid and a small right pupil. The fibres interrupted are:',
      opts: ['Preganglionic sympathetic fibres ascending to the superior cervical ganglion', 'Postganglionic parasympathetic fibres from the ciliary ganglion', 'Preganglionic parasympathetic fibres in the oculomotor nerve', 'Postganglionic sympathetic fibres on the internal carotid artery'], ans: 0,
      why: 'A Pancoast tumour catches the sympathetic trunk and stellate ganglion, cutting the second (preganglionic) neuron from T1 on its way to the superior cervical ganglion. Carotid dissection would hit the postganglionic fibres.' },
    { q: 'A calcified suprasellar tumour in a 10-year-old with bitemporal hemianopia most likely arises from remnants of:',
      opts: ['The infundibulum', 'Rathke pouch', 'The notochord', 'The lamina terminalis'], ans: 1,
      why: 'Craniopharyngioma arises from remnants of Rathke pouch, the ectodermal outgrowth of the stomodeum that forms the adenohypophysis. Notochord remnants give a chordoma.' }
  ]
});
