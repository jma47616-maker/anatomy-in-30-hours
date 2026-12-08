ANAT.lesson({
  id: 'h02',
  hour: 2,
  module: 'embryology',
  title: 'Arches, heart tube and fetal plumbing',
  hook: 'Five arches build the face and neck, one tube folds into a heart, and three bypasses keep a fetus alive without lungs. Each leaves a named scar in the adult.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Picture the neck of a 4-week embryo as a <b>stack of five bolsters</b>, one below the other. Each bolster is a kit: it comes with <mark>its own nerve, its own artery, its own bar of cartilage and its own block of muscle</mark>. Wherever those muscles wander later, they drag their nerve with them. So if you know the nerve of an arch, you know everything it built.</p>
<p>Between the bolsters are grooves: <b>clefts</b> on the outside (skin side) and <b>pouches</b> on the inside (throat side). Meanwhile, just below, a straight tube starts to beat, bends on itself and is partitioned into a four-chambered heart. Because the fetus breathes through the placenta, the blood takes <b>three short cuts</b> that close at birth.</p>` },

    { t: 'fig', title: 'The arches and their nerves',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Pharyngeal arches: left side of the embryo</text>
<text x="20" y="46" class="t-s t-soft">head end on the left; every arch carries its own cranial nerve</text>
<path d="M95 262 C40 205 58 118 140 105 C260 88 450 95 610 126" class="f-none k-B w12 rnd o50"/>
<circle cx="104" cy="196" r="9" class="f-ink k-none"/>
<text x="330" y="78" text-anchor="middle" class="t-s t-soft">brainstem</text>
<g data-hs="a1"><ellipse cx="150" cy="184" rx="26" ry="19" class="f-c k-ink w2"/><rect x="150" y="165" width="70" height="200" rx="30" class="f-c k-ink w2"/><path d="M185 104 V285" class="f-none k-nerve w4 rnd"/><text x="185" y="348" text-anchor="middle" class="lbl t-h">1</text><text x="185" y="390" text-anchor="middle" class="lbl t-b">V3</text><text x="185" y="405" text-anchor="middle" class="lbl t-s">mandibular n.</text></g>
<g data-hs="cleft1"><rect x="223" y="190" width="14" height="130" rx="7" class="f-B k-none"/><path d="M230 322 V358" class="lead"/><text x="230" y="371" text-anchor="middle" class="lbl t-s">1st cleft</text></g>
<g data-hs="a2"><rect x="240" y="165" width="68" height="180" rx="30" class="f-a k-ink w2"/><path d="M274 97 V270" class="f-none k-nerve w4 rnd"/><text x="274" y="328" text-anchor="middle" class="lbl t-h">2</text><text x="282" y="390" text-anchor="middle" class="lbl t-b">VII</text><text x="282" y="405" text-anchor="middle" class="lbl t-s">facial n.</text></g>
<g data-hs="a3"><rect x="328" y="170" width="64" height="150" rx="28" class="f-d k-ink w2"/><path d="M360 97 V250" class="f-none k-nerve w4 rnd"/><text x="360" y="304" text-anchor="middle" class="lbl t-h">3</text><text x="372" y="390" text-anchor="middle" class="lbl t-b">IX</text><text x="372" y="405" text-anchor="middle" class="lbl t-s">glossopharyngeal n.</text></g>
<g data-hs="a4"><rect x="412" y="178" width="60" height="122" rx="26" class="f-e k-ink w2"/><path d="M442 103 V240" class="f-none k-nerve w4 rnd"/><text x="442" y="285" text-anchor="middle" class="lbl t-h">4</text><path d="M556 158 L470 186" class="lead"/><text x="560" y="155" class="lbl">Vagus (X):</text><text x="560" y="170" class="lbl">superior laryngeal</text></g>
<g data-hs="a6"><rect x="492" y="192" width="56" height="84" rx="24" class="f-b k-ink w2 dash"/><path d="M520 113 V232" class="f-none k-nerve w4 rnd"/><text x="520" y="264" text-anchor="middle" class="lbl t-h">6</text><text x="560" y="235" class="lbl">Vagus (X):</text><text x="560" y="250" class="lbl">recurrent laryngeal</text></g>
<text x="560" y="292" class="t-s t-soft">5th arch: disappears</text>
<g data-hs="sinus"><path d="M300 337 C340 374 440 358 484 300" class="f-none k-ink w8 o25 rnd"/><path d="M300 337 C340 374 440 358 484 300" class="f-none k-ink w2 dash"/><path d="M556 328 L474 322" class="lead"/><text x="560" y="332" class="lbl">Cervical sinus</text><text x="560" y="347" class="lbl t-s">arch 2 buries clefts 2 to 4</text></g>
</svg>`,
      hotspots: [
        { id: 'a1', label: 'First (mandibular) arch', text: 'Nerve: mandibular division of trigeminal (V3). Muscles of mastication, mylohyoid, anterior belly of digastric, tensor tympani and tensor veli palatini. Meckel cartilage gives the malleus, incus and sphenomandibular ligament.' },
        { id: 'a2', label: 'Second (hyoid) arch', text: 'Nerve: facial (VII). Muscles of facial expression, stapedius, stylohyoid and posterior belly of digastric. Reichert cartilage gives the stapes, styloid process, stylohyoid ligament and lesser cornu of the hyoid.' },
        { id: 'a3', label: 'Third arch', text: 'Nerve: glossopharyngeal (IX). Only one muscle: stylopharyngeus. Skeleton: greater cornu and lower body of the hyoid. Artery: common carotid and first part of the internal carotid.' },
        { id: 'a4', label: 'Fourth arch', text: 'Nerve: superior laryngeal branch of the vagus. Cricothyroid, pharyngeal constrictors and levator veli palatini. Thyroid cartilage. Artery: arch of aorta on the left, proximal right subclavian on the right.' },
        { id: 'a6', label: 'Sixth arch', text: 'Nerve: recurrent laryngeal branch of the vagus. All intrinsic muscles of the larynx except cricothyroid. Cricoid and arytenoid cartilages. Artery: pulmonary arteries, and the ductus arteriosus on the left.' },
        { id: 'cleft1', label: 'First pharyngeal cleft', text: 'The only cleft that persists: it becomes the external acoustic meatus. The membrane between it and the first pouch becomes the tympanic membrane.' },
        { id: 'sinus', label: 'Cervical sinus', text: 'The second arch grows down over clefts 2, 3 and 4, enclosing a temporary space. If it persists, a branchial cyst forms at the anterior border of sternocleidomastoid.' }
      ],
      caption: 'Schematic lateral view at about week 5. Notice that the arches get smaller towards the tail and that there is no fifth arch.' },

    { t: 'table', title: 'What each arch builds',
      head: ['Arch', 'Nerve', 'Muscles', 'Skeleton', 'Artery'],
      rows: [
        ['1', '<mark>V3</mark>', 'Mastication, mylohyoid, anterior digastric, <b>two tensors</b> (tympani, veli palatini)', 'Malleus, incus, sphenomandibular ligament (Meckel)', 'Part of maxillary'],
        ['2', '<mark>VII</mark>', 'Facial expression, stapedius, stylohyoid, posterior digastric', 'Stapes, styloid, stylohyoid ligament, lesser cornu (Reichert)', 'Stapedial'],
        ['3', '<mark>IX</mark>', 'Stylopharyngeus', 'Greater cornu of hyoid', 'Common and internal carotid'],
        ['4', '<mark>Superior laryngeal</mark>', 'Cricothyroid, constrictors, levator palati', 'Thyroid cartilage', 'L: arch of aorta. R: subclavian'],
        ['6', '<mark>Recurrent laryngeal</mark>', 'Intrinsic laryngeal muscles (not cricothyroid)', 'Cricoid, arytenoids', 'Pulmonary arteries, ductus arteriosus']
      ] },

    { t: 'fig', title: 'The pouches and their glands',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Pharyngeal pouches: where each one ends up</text>
<text x="20" y="46" class="t-s t-soft">pharynx from the front, one side shown; endoderm in yellow</text>
<path d="M50 70 H150 V470 L100 490 L50 470 Z" class="f-a k-A w2"/>
<path d="M146 88 H240 a22 22 0 0 1 0 44 H146" class="f-a k-A w2"/><text x="200" y="116" text-anchor="middle" class="t-h">1</text>
<path d="M146 178 H240 a22 22 0 0 1 0 44 H146" class="f-a k-A w2"/><text x="200" y="206" text-anchor="middle" class="t-h">2</text>
<path d="M146 268 H240 a22 22 0 0 1 0 44 H146" class="f-a k-A w2"/><text x="200" y="296" text-anchor="middle" class="t-h">3</text>
<path d="M146 358 H240 a22 22 0 0 1 0 44 H146" class="f-a k-A w2"/><text x="200" y="386" text-anchor="middle" class="t-h">4</text>
<g data-hs="thyroid"><circle cx="100" cy="150" r="7" class="f-ink k-none"/><text x="100" y="175" text-anchor="middle" class="lbl t-s">Foramen</text><text x="100" y="188" text-anchor="middle" class="lbl t-s">caecum</text><path d="M100 196 V402" class="f-none k-ink w2 dash"/><ellipse cx="88" cy="425" rx="12" ry="20" class="f-organ k-ink w2"/><ellipse cx="112" cy="425" rx="12" ry="20" class="f-organ k-ink w2"/><text x="100" y="463" text-anchor="middle" class="lbl t-s">Thyroid</text></g>
<g data-hs="p1"><path d="M264 110 H324" class="f-none k-ink w2"/><ellipse cx="385" cy="110" rx="58" ry="14" class="f-csf k-ink w2"/><text x="460" y="106" class="lbl">Tubotympanic recess</text><text x="460" y="121" class="lbl t-s">middle ear, auditory tube</text></g>
<g data-hs="p2"><path d="M264 200 H332" class="f-none k-ink w2"/><ellipse cx="365" cy="200" rx="30" ry="20" class="f-lymph k-ink w2"/><text x="460" y="196" class="lbl">Palatine tonsil</text><text x="460" y="211" class="lbl t-s">crypt epithelium</text></g>
<text x="440" y="262" class="t-s t-soft">the paths cross: pouch 3 glands travel</text>
<text x="440" y="276" class="t-s t-soft">further and finish below those of pouch 4</text>
<g data-hs="p4d"><path d="M262 373 C320 373 330 335 386 335" class="f-none k-C w3"/><circle cx="400" cy="335" r="13" class="f-C k-ink w2"/><text x="425" y="332" class="lbl">Superior parathyroid</text><text x="425" y="347" class="lbl t-s">pouch 4, dorsal wing</text></g>
<g data-hs="p3d"><path d="M262 283 C330 283 335 400 386 400" class="f-none k-C w3"/><circle cx="400" cy="400" r="13" class="f-C k-ink w2"/><text x="425" y="397" class="lbl">Inferior parathyroid</text><text x="425" y="412" class="lbl t-s">pouch 3, dorsal wing</text></g>
<g data-hs="p3v"><path d="M262 297 C305 300 310 458 366 458" class="f-none k-D w3"/><ellipse cx="400" cy="458" rx="32" ry="20" class="f-D k-ink w2"/><text x="445" y="455" class="lbl">Thymus</text><text x="445" y="470" class="lbl t-s">pouch 3, ventral wing</text></g>
<g data-hs="p4v"><path d="M215 402 V432" class="f-none k-E w3"/><circle cx="215" cy="444" r="10" class="f-E k-ink w2"/><path d="M215 456 V486" class="lead"/><text x="165" y="502" class="lbl">Ultimobranchial body → C cells</text></g>
</svg>`,
      hotspots: [
        { id: 'p1', label: 'First pouch', text: 'Elongates as the tubotympanic recess: the lining of the middle ear cavity, mastoid antrum and auditory (Eustachian) tube. Its tip meets the first cleft to form the tympanic membrane.' },
        { id: 'p2', label: 'Second pouch', text: 'Epithelium of the palatine tonsil and its crypts; the remainder is the tonsillar fossa. A second-arch fistula opens here internally.' },
        { id: 'p3d', label: 'Third pouch, dorsal wing', text: 'Inferior parathyroid gland. It is dragged down by the thymus, so it ends up lower than the gland from the fourth pouch. It may be found as low as the superior mediastinum.' },
        { id: 'p3v', label: 'Third pouch, ventral wing', text: 'Thymus. The two sides descend and fuse in the superior mediastinum.' },
        { id: 'p4d', label: 'Fourth pouch, dorsal wing', text: 'Superior parathyroid gland. It travels little and is the more constant in position.' },
        { id: 'p4v', label: 'Fourth pouch, ventral wing', text: 'Ultimobranchial body, which fuses with the thyroid and gives the parafollicular C cells that secrete calcitonin.' },
        { id: 'thyroid', label: 'Thyroid diverticulum', text: 'A midline endodermal downgrowth from the floor of the pharynx at the foramen caecum. It descends in front of the hyoid along the thyroglossal duct. It is not a pouch derivative.' }
      ],
      caption: 'Schematic of the pouches on one side. Notice the crossing lines: the third pouch gives the inferior parathyroid, the fourth gives the superior.' },

    { t: 'facts', title: 'Clefts, pouches and the tongue: one-liners',
      items: [
        'Only the <mark>first cleft</mark> survives, as the <mark>external acoustic meatus</mark>.',
        '<b>Branchial cyst</b>: persistent cervical sinus, at the anterior border of sternocleidomastoid near the angle of the mandible. <b>Branchial fistula</b>: second cleft joined to second pouch; its track runs between the internal and external carotids to the tonsillar fossa.',
        '<mark>DiGeorge syndrome</mark> (22q11 deletion): failure of the <b>third and fourth pouches</b>. No thymus (T-cell deficiency), no parathyroids (hypocalcaemic tetany), plus outflow tract heart defects.',
        'Tongue, anterior two thirds: <mark>two lateral lingual swellings and the tuberculum impar</mark> (first arch). General sensation: lingual nerve (V3). Taste: chorda tympani (VII).',
        'Tongue, posterior third: the <mark>hypobranchial eminence</mark> (third arch) overgrows the <b>copula</b> (second arch). Both taste and general sensation: glossopharyngeal (IX).',
        'Root of tongue and epiglottis: fourth arch, so internal laryngeal nerve (X).',
        'Tongue muscles migrate in from the <mark>occipital myotomes</mark> and bring the hypoglossal nerve (XII). Exception: palatoglossus (pharyngeal plexus).',
        'The <b>thyroid</b> is the first endocrine gland to develop. It starts at the <mark>foramen caecum</mark>, the apex of the sulcus terminalis.',
        'Thyroglossal duct remnants: <b>pyramidal lobe</b>, levator glandulae thyroideae, thyroglossal cyst. Commonest ectopic thyroid: <mark>lingual thyroid</mark>.'
      ] },

    { t: 'photo', title: 'Thyroglossal cyst: a midline lump',
      file: 'Thyroglossal cyst.jpg',
      caption: 'A swelling in the <b>midline of the neck</b>, typically just below the hyoid. Because the duct runs from the foramen caecum of the tongue through the hyoid region, the classical cyst <mark>moves up on protruding the tongue</mark> as well as on swallowing. Surgery (Sistrunk) removes the track with the central part of the hyoid.',
      credit: 'Alborz Fallah, Wikimedia Commons, CC BY-SA 4.0',
      alt: 'Clinical photograph of a young girl with a midline neck swelling due to a thyroglossal cyst' },

    { t: 'photo', title: 'Which process makes which part of the face',
      file: 'Gray48.png',
      caption: 'The face is assembled from <b>five processes</b> around the primitive mouth: one frontonasal, two maxillary, two mandibular. Trace the upper lip: its middle (philtrum) comes from the fused <b>medial nasal processes</b>, its sides from the <b>maxillary processes</b>. The seam between them is where a cleft lip occurs.',
      credit: 'Gray\'s Anatomy (1918), fig. 48, public domain',
      alt: 'Diagram of the adult face and neck shaded to show the regions derived from the frontonasal process and the pharyngeal arches' },

    { t: 'facts', title: 'Face and palate: one-liners',
      items: [
        'Five facial primordia: <b>frontonasal process</b> (1), <b>maxillary processes</b> (2), <b>mandibular processes</b> (2). Nasal placodes split the frontonasal process into medial and lateral nasal processes.',
        'Fused medial nasal processes form the <mark>intermaxillary segment</mark>: philtrum, premaxilla with the four incisors, and the <b>primary palate</b>.',
        'Common (lateral) <mark>cleft lip</mark>: maxillary process fails to fuse with the <mark>medial nasal process</mark>.',
        '<mark>Oblique facial cleft</mark>: maxillary process fails to fuse with the <mark>lateral nasal process</mark>; the nasolacrimal duct lies open.',
        'Median cleft of the upper lip: the two medial nasal processes fail to merge. Median cleft of the lower lip: the two mandibular processes fail to merge.',
        'Too little fusion of maxillary and mandibular processes gives <b>macrostomia</b>; too much gives microstomia.',
        '<b>Secondary palate</b>: the two palatal shelves of the maxillary processes, fusing with each other, the primary palate and the nasal septum.',
        'The <mark>incisive foramen</mark> is the dividing landmark: clefts in front of it involve lip and alveolus, clefts behind it involve hard and soft palate and uvula.'
      ] },

    { t: 'photo', title: 'Cleft lip and palate',
      file: 'Cleftlipandpalate.JPG',
      caption: 'Look at <b>where the gap sits</b>: to one side of the midline, between the philtrum (medial nasal process) and the lateral lip (maxillary process). When the gap continues back past the incisive foramen, the palatal shelves have also failed to fuse.',
      credit: 'James Heilman, MD, Wikimedia Commons, CC BY-SA 3.0',
      alt: 'Clinical photograph of an infant with a cleft of the upper lip and palate' },

    { t: 'table', title: 'The heart tube: five swellings and their fates',
      head: ['Part of the tube (outflow to inflow)', 'Adult derivative'],
      rows: [
        ['Truncus arteriosus', 'Ascending aorta and pulmonary trunk'],
        ['Bulbus cordis (conus)', 'Smooth outflow tracts: infundibulum of right ventricle, aortic vestibule of left ventricle'],
        ['Bulbus cordis (proximal part)', 'Trabeculated part of <b>right</b> ventricle'],
        ['Primitive ventricle', 'Trabeculated part of <b>left</b> ventricle'],
        ['Primitive atrium', 'Rough parts of both atria (auricles, pectinate muscles)'],
        ['Sinus venosus, <mark>right horn</mark>', '<mark>Smooth part of right atrium</mark> (sinus venarum)'],
        ['Sinus venosus, <mark>left horn</mark>', '<mark>Coronary sinus</mark> and oblique vein of left atrium'],
        ['Absorbed pulmonary veins', 'Smooth part of left atrium']
      ] },

    { t: 'fig', title: 'Dividing the atrium',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Atrial septation: two curtains, two holes</text>
<text x="20" y="46" class="t-s t-soft">each panel shows the atrial septum from the front, right atrium on the left</text>
<g transform="translate(30,90)">
<text x="100" y="-12" text-anchor="middle" class="t-s t-b">1. First curtain grows down</text>
<rect x="0" y="0" width="200" height="230" rx="28" class="f-c k-ink w2"/><text x="16" y="24" class="t-s t-soft">RA</text><text x="168" y="24" class="t-s t-soft">LA</text>
<g data-hs="sp"><path d="M100 0 V140" class="f-none k-B w8 rnd"/><path d="M58 74 L94 80" class="lead"/><text x="14" y="70" class="lbl t-s">Septum</text><text x="14" y="83" class="lbl t-s">primum</text></g>
<g data-hs="fp"><rect x="85" y="146" width="30" height="68" class="f-white k-none o50"/><path d="M72 190 H124" class="f-none k-art w3"/><polygon points="124,184 134,190 124,196" class="f-art k-none"/><text x="122" y="160" class="lbl t-s">Foramen</text><text x="122" y="173" class="lbl t-s">primum</text></g>
<g data-hs="cushion"><ellipse cx="100" cy="230" rx="34" ry="14" class="f-A k-ink w2"/><text x="100" y="262" text-anchor="middle" class="lbl t-s">Endocardial cushion</text></g>
</g>
<g transform="translate(260,90)">
<text x="100" y="-12" text-anchor="middle" class="t-s t-b">2. A hole opens at the top</text>
<rect x="0" y="0" width="200" height="230" rx="28" class="f-c k-ink w2"/><text x="16" y="24" class="t-s t-soft">RA</text><text x="168" y="24" class="t-s t-soft">LA</text>
<path d="M100 0 V22 M100 74 V216" class="f-none k-B w8 rnd"/>
<ellipse cx="100" cy="230" rx="34" ry="14" class="f-A k-ink w2"/>
<g data-hs="fs"><rect x="85" y="26" width="30" height="44" class="f-white k-none o50"/><path d="M72 48 H124" class="f-none k-art w3"/><polygon points="124,42 134,48 124,54" class="f-art k-none"/><text x="118" y="92" class="lbl t-s">Foramen</text><text x="118" y="105" class="lbl t-s">secundum</text></g>
<text x="100" y="262" text-anchor="middle" class="t-s t-soft">foramen primum now closed</text>
</g>
<g transform="translate(490,90)">
<text x="100" y="-12" text-anchor="middle" class="t-s t-b">3. Second curtain, on the right</text>
<rect x="0" y="0" width="200" height="230" rx="28" class="f-c k-ink w2"/><text x="16" y="24" class="t-s t-soft">RA</text><text x="168" y="24" class="t-s t-soft">LA</text>
<path d="M108 0 V22" class="f-none k-B w8 rnd"/>
<ellipse cx="100" cy="230" rx="34" ry="14" class="f-A k-ink w2"/>
<g data-hs="ss"><path d="M90 0 V112 M90 178 V216" class="f-none k-D w8 rnd"/><path d="M60 64 L84 64" class="lead"/><text x="10" y="60" class="lbl t-s">Septum</text><text x="10" y="73" class="lbl t-s">secundum</text></g>
<g data-hs="fo"><rect x="78" y="116" width="24" height="58" class="f-white k-none o50"/><path d="M52 146 L80 146" class="lead"/><text x="10" y="142" class="lbl t-s">Foramen</text><text x="10" y="155" class="lbl t-s">ovale</text></g>
<g data-hs="valve"><path d="M108 74 V216" class="f-none k-B w8 rnd"/><text x="122" y="150" class="lbl t-s">Flap valve</text><text x="122" y="163" class="lbl t-s">(primum)</text></g>
<path d="M30 190 C70 170 88 160 99 130 C99 80 100 45 150 40" class="f-none k-art w3"/><polygon points="147,31 161,38 149,48" class="f-art k-none"/>
</g>
<text x="30" y="390" class="t-s">Before birth: blood goes RA → foramen ovale → foramen secundum → LA.</text>
<text x="30" y="410" class="t-s">After birth: left atrial pressure rises and presses the flap shut. The floor of the fossa ovalis is septum primum.</text>
</svg>`,
      hotspots: [
        { id: 'sp', label: 'Septum primum', text: 'A thin crescent that grows from the roof of the common atrium down towards the endocardial cushions. It later becomes the floor of the fossa ovalis and the valve of the foramen ovale.' },
        { id: 'fp', label: 'Foramen (ostium) primum', text: 'The temporary gap between the free edge of septum primum and the endocardial cushions. It closes when the two meet. Persistence gives an ostium primum ASD, an endocardial cushion defect seen in Down syndrome.' },
        { id: 'cushion', label: 'Endocardial cushions', text: 'Swellings of cardiac jelly in the atrioventricular canal. They divide the canal, complete both the atrial and ventricular septa and form the mitral and tricuspid valves.' },
        { id: 'fs', label: 'Foramen (ostium) secundum', text: 'Perforations in the upper part of septum primum, formed by cell death before the foramen primum closes, so the right-to-left flow is never interrupted.' },
        { id: 'ss', label: 'Septum secundum', text: 'A thicker, muscular crescent that grows on the right of septum primum. It never becomes complete. Its free edge is the limbus of the fossa ovalis.' },
        { id: 'fo', label: 'Foramen ovale', text: 'The oval opening left in septum secundum. Blood from the inferior vena cava is directed through it. After birth it becomes the fossa ovalis.' },
        { id: 'valve', label: 'Valve of the foramen ovale', text: 'The lower part of septum primum. It opens only towards the left atrium, like a one-way flap. Failure to fuse leaves a probe-patent foramen ovale.' }
      ],
      caption: 'Three stages of atrial septation, schematic. Notice that the two holes are not opposite each other, which is what makes the arrangement a one-way valve.' },

    { t: 'facts', title: 'Septa and their defects: one-liners',
      items: [
        'The heart tubes form in the splanchnic mesoderm of the cardiogenic area in week 3 and begin to beat early in week 4. <b>Cardiac jelly</b> lies between endocardium and myocardium and forms the endocardial cushions.',
        'Commonest ASD: <mark>ostium secundum type</mark>, at the fossa ovalis, from excessive resorption of septum primum or a short septum secundum.',
        '<b>Ostium primum ASD</b> lies low, next to the AV valves, and comes with a cleft mitral leaflet. <b>Sinus venosus ASD</b> lies high, near the SVC opening, with anomalous pulmonary venous drainage.',
        'The <b>interventricular septum</b> has a muscular part growing up from the floor and a <mark>membranous part formed by the endocardial cushions and the right and left bulbar (conotruncal) ridges</mark>.',
        'Commonest congenital heart defect overall: <mark>membranous VSD</mark>.',
        'The <mark>aorticopulmonary (spiral) septum</mark> is built by <mark>neural crest</mark> cells. It twists through 180 degrees, which is why the aorta and pulmonary trunk wind round each other.',
        '<b>Tetralogy of Fallot</b>: the septum is displaced anteriorly, dividing the outflow unequally. Pulmonary stenosis, VSD, overriding aorta, right ventricular hypertrophy.',
        '<b>Transposition of the great arteries</b>: the septum forms but fails to spiral. <b>Persistent truncus arteriosus</b>: the septum fails to form; a VSD is always present.'
      ] },

    { t: 'fig', title: 'Aortic arch arteries',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Aortic arches: what stays, what goes</text>
<text x="120" y="56" text-anchor="middle" class="t-s t-soft">patient's RIGHT</text>
<text x="610" y="56" text-anchor="middle" class="t-s t-soft">patient's LEFT</text>
<text x="290" y="88" text-anchor="middle" class="t-s t-soft">to larynx</text><text x="430" y="88" text-anchor="middle" class="t-s t-soft">to larynx</text>
<path d="M360 100 V400" class="f-none k-art w6 o50"/><text x="360" y="420" text-anchor="middle" class="t-s t-soft">aortic sac</text>
<path d="M250 200 V260 M470 200 V260 M250 360 H305 M250 400 C250 455 400 440 470 455" class="f-none k-soft w3 dash"/>
<text x="20" y="505" class="t-s t-soft">grey dashes: segments that disappear. No 5th arch.</text>
<g data-hs="a12"><path d="M250 100 H470 M250 145 H470" class="f-none k-soft w8 o25"/><path d="M250 100 H470 M250 145 H470" class="f-none k-soft w3 dash"/><text x="190" y="118" text-anchor="end" class="lbl">1st and 2nd arches</text><text x="190" y="133" text-anchor="end" class="lbl t-s">mostly regress</text></g>
<g data-hs="a3"><path d="M250 70 V200 H470 V70" class="f-none k-art w8 rnd"/><text x="530" y="195" class="lbl">3rd arch: common and</text><text x="530" y="210" class="lbl">internal carotid</text></g>
<g data-hs="r4"><path d="M360 260 H250 V400 H192" class="f-none k-art w8 rnd"/><text x="190" y="250" text-anchor="end" class="lbl">Right 4th arch:</text><text x="190" y="265" text-anchor="end" class="lbl">right subclavian</text></g>
<g data-hs="l4"><path d="M360 260 H470" class="f-none k-art w12"/><text x="530" y="255" class="lbl">Left 4th arch:</text><text x="530" y="270" class="lbl">arch of aorta</text></g>
<g data-hs="desc"><path d="M470 260 V488" class="f-none k-art w12"/><path d="M470 410 H532" class="f-none k-art w6"/><text x="538" y="414" class="lbl t-s">left subclavian (7th)</text><text x="486" y="498" class="lbl">Descending aorta</text></g>
<g data-hs="p6"><path d="M305 360 H415" class="f-none k-vein w8"/><path d="M194 436 L318 366" class="lead"/><text x="190" y="440" text-anchor="end" class="lbl">6th arch, proximal:</text><text x="190" y="455" text-anchor="end" class="lbl">pulmonary arteries</text></g>
<g data-hs="da"><path d="M415 360 H470" class="f-none k-E w8"/><path d="M528 354 L474 359" class="lead"/><text x="530" y="350" class="lbl">Left 6th, distal:</text><text x="530" y="365" class="lbl">ductus arteriosus</text></g>
<g data-hs="rrln"><path d="M205 70 V275 C205 305 290 305 290 275 V95" class="f-none k-nerve w4 rnd"/><text x="190" y="320" text-anchor="end" class="lbl t-nerve">Right recurrent</text><text x="190" y="335" text-anchor="end" class="lbl t-nerve">laryngeal nerve</text></g>
<g data-hs="lrln"><path d="M515 70 V375 C515 405 430 405 430 375 V95" class="f-none k-nerve w4 rnd"/><path d="M528 438 L500 402" class="lead"/><text x="530" y="442" class="lbl t-nerve">Left recurrent</text><text x="530" y="457" class="lbl t-nerve">laryngeal nerve</text></g>
</svg>`,
      hotspots: [
        { id: 'a12', label: 'First and second arch arteries', text: 'Largely disappear. The first leaves part of the maxillary artery; the second leaves the stapedial (and hyoid) artery.' },
        { id: 'a3', label: 'Third arch artery', text: 'Common carotid and the first part of the internal carotid on both sides. The rest of the internal carotid is the cranial dorsal aorta. The external carotid sprouts from the third arch.' },
        { id: 'l4', label: 'Left fourth arch', text: 'Forms the part of the arch of the aorta between the left common carotid and left subclavian arteries.' },
        { id: 'r4', label: 'Right fourth arch', text: 'Forms the proximal right subclavian artery, completed by a piece of right dorsal aorta and the right seventh intersegmental artery. If it regresses, an aberrant right subclavian passes behind the oesophagus.' },
        { id: 'p6', label: 'Sixth arch, proximal parts', text: 'Proximal parts on both sides become the right and left pulmonary arteries. The distal part on the right disappears.' },
        { id: 'da', label: 'Ductus arteriosus', text: 'Distal part of the left sixth arch. It joins the left pulmonary artery to the aorta just beyond the left subclavian. After birth: ligamentum arteriosum.' },
        { id: 'desc', label: 'Left dorsal aorta', text: 'Persists as the descending aorta. The left subclavian is formed by the left seventh intersegmental artery alone. The right dorsal aorta beyond the subclavian disappears.' },
        { id: 'rrln', label: 'Right recurrent laryngeal nerve', text: 'On the right the fifth arch and distal sixth arch vanish, so the nerve slides up and hooks under the fourth arch: the right subclavian artery.' },
        { id: 'lrln', label: 'Left recurrent laryngeal nerve', text: 'On the left the distal sixth arch persists as the ductus arteriosus, so the nerve stays hooked under it (the ligamentum arteriosum) and the arch of the aorta, with a longer thoracic course.' }
      ],
      caption: 'Ladder diagram of the aortic arches seen from the front. Notice the asymmetry: the left side keeps its fourth and distal sixth arches as the great vessels.' },

    { t: 'reveal', title: 'Think first',
      q: 'Both recurrent laryngeal nerves start by hooking under the sixth arch artery. Why does the right one end up under the subclavian artery, while the left stays down in the chest?',
      a: '<p>The nerves supply sixth-arch muscles, so each loops under its sixth arch artery as the heart descends. On the <b>right</b>, the distal sixth arch and the fifth arch disappear, so nothing holds the nerve until it meets the fourth arch: the <mark>right subclavian artery</mark>. On the <b>left</b>, the distal sixth arch persists as the <mark>ductus arteriosus</mark>, which keeps the nerve hooked under the ligamentum arteriosum and aortic arch.</p><p>Bonus: with an aberrant right subclavian there is no right fourth arch, and the right nerve is <b>non-recurrent</b>.</p>' },

    { t: 'fig', title: 'Fetal circulation and its three shunts',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Fetal circulation: three bypasses</text>
<text x="20" y="46" class="t-s t-soft">red: oxygen-rich. blue: oxygen-poor. violet: the shunts</text>
<rect x="230" y="150" width="125" height="80" rx="14" class="f-b k-ink w2"/><rect x="355" y="150" width="125" height="80" rx="14" class="f-c k-ink w2"/>
<rect x="230" y="250" width="120" height="90" rx="14" class="f-b k-ink w2"/><rect x="360" y="250" width="120" height="90" rx="14" class="f-c k-ink w2"/>
<text x="244" y="216" class="t-b">RA</text><text x="436" y="216" class="t-b">LA</text><text x="250" y="305" class="t-b">RV</text><text x="430" y="305" class="t-b">LV</text>
<path d="M265 60 V150" class="f-none k-vein w8"/><text x="232" y="105" class="t-s t-soft">SVC</text>
<path d="M400 250 V105 C400 55 540 55 540 105 V130" class="f-none k-art w8"/>
<path d="M470 67 V42" class="f-none k-art w4"/><text x="480" y="48" class="t-s t-soft">to head and arms</text>
<path d="M430 96 L452 128" class="f-none k-vein w3 dash"/><text x="458" y="142" class="t-s t-soft">to lungs</text>
<ellipse cx="105" cy="335" rx="58" ry="40" class="f-organ k-ink w2"/><text x="58" y="352" class="t-s">Liver</text>
<path d="M540 410 L575 450" class="f-none k-art w4"/><text x="582" y="462" class="t-s t-soft">to legs</text>
<text x="190" y="436" class="t-s t-soft">from legs</text>
<g data-hs="fo"><path d="M335 190 H375" class="f-none k-E w6"/><polygon points="375,181 392,190 375,199" class="f-E k-none"/><path d="M355 144 V184" class="lead"/><text x="355" y="140" text-anchor="middle" class="lbl t-s">Foramen ovale</text></g>
<g data-hs="pt"><path d="M310 250 V118 C310 92 350 92 430 96" class="f-none k-vein w8 rnd"/><text x="285" y="76" class="lbl t-s">Pulmonary trunk</text></g>
<g data-hs="da"><path d="M430 96 L540 118" class="f-none k-E w8 rnd"/><path d="M550 106 L500 110" class="lead"/><text x="554" y="102" class="lbl">Ductus arteriosus</text></g>
<g data-hs="aorta"><path d="M540 130 V410" class="f-none k-art w8"/><text x="554" y="262" class="lbl">Descending aorta</text></g>
<g data-hs="ivc"><path d="M180 440 V292" class="f-none k-vein w8"/><path d="M180 292 V195 H230" class="f-none k-art w8 o50"/><text x="192" y="250" class="lbl t-s">IVC</text></g>
<g data-hs="uv"><path d="M105 470 V374" class="f-none k-art w8"/><text x="20" y="418" class="lbl t-s">Umbilical</text><text x="20" y="432" class="lbl t-s">vein (left)</text></g>
<g data-hs="dv"><path d="M105 374 C105 325 150 300 180 292" class="f-none k-E w8 rnd"/><path d="M72 274 L128 318" class="lead"/><text x="20" y="268" class="lbl">Ductus venosus</text></g>
<g data-hs="ua"><path d="M540 410 C540 462 420 450 290 488" class="f-none k-vein w6 rnd"/><text x="345" y="509" class="lbl">Umbilical arteries (2)</text></g>
<g data-hs="placenta"><rect x="40" y="470" width="250" height="36" rx="14" class="f-C k-ink w2"/><text x="165" y="494" text-anchor="middle" class="lbl t-b">Placenta</text></g>
</svg>`,
      hotspots: [
        { id: 'placenta', label: 'Placenta', text: 'Does the work of the fetal lungs, gut and kidneys. Blood leaving it in the umbilical vein is the best oxygenated in the fetus (about 80 percent saturated).' },
        { id: 'uv', label: 'Umbilical vein', text: 'One vein, the left, carries oxygenated blood to the liver. After birth it becomes the ligamentum teres hepatis in the free edge of the falciform ligament.' },
        { id: 'dv', label: 'Ductus venosus (shunt 1)', text: 'Bypasses the liver sinusoids, linking the umbilical vein (through the left branch of the portal vein) to the inferior vena cava. Remnant: ligamentum venosum.' },
        { id: 'ivc', label: 'Inferior vena cava', text: 'Above the ductus venosus it carries well-oxygenated blood into the right atrium, where the valve of the IVC and the crista dividens aim it at the foramen ovale.' },
        { id: 'fo', label: 'Foramen ovale (shunt 2)', text: 'Passes IVC blood from right atrium to left atrium, bypassing the lungs. The best blood therefore reaches the left ventricle, coronaries and brain. Remnant: fossa ovalis.' },
        { id: 'pt', label: 'Pulmonary trunk', text: 'Carries mainly SVC blood from the right ventricle. Because the collapsed lungs have a high resistance, most of it is diverted through the ductus arteriosus.' },
        { id: 'da', label: 'Ductus arteriosus (shunt 3)', text: 'Joins the left pulmonary artery to the aorta beyond the left subclavian, so poorer blood goes to the lower body. Kept open by prostaglandin E; closed by indomethacin. Remnant: ligamentum arteriosum.' },
        { id: 'aorta', label: 'Descending aorta', text: 'Carries mixed blood to the trunk and legs, and through the internal iliac arteries to the umbilical arteries.' },
        { id: 'ua', label: 'Umbilical arteries', text: 'Two arteries, branches of the internal iliacs, return deoxygenated blood to the placenta. Distal parts become the medial umbilical ligaments; proximal parts persist as the superior vesical arteries.' }
      ],
      caption: 'Circuit diagram of the fetal circulation, heart seen from the front. Notice that each shunt skips one organ: liver, then lungs twice.' },

    { t: 'table', title: 'Fetal structure and adult remnant',
      head: ['Fetal structure', 'Adult remnant'],
      rows: [
        ['<mark>Left umbilical vein</mark>', '<mark>Ligamentum teres hepatis</mark>'],
        ['Ductus venosus', 'Ligamentum venosum'],
        ['Foramen ovale', 'Fossa ovalis'],
        ['Ductus arteriosus', 'Ligamentum arteriosum'],
        ['Umbilical arteries, distal', '<mark>Medial umbilical ligaments</mark>'],
        ['Umbilical arteries, proximal', 'Superior vesical arteries'],
        ['Urachus (allantois)', '<mark>Median umbilical ligament</mark>'],
        ['Trap: lateral umbilical fold', 'Not a remnant: it covers the inferior epigastric vessels']
      ] },

    { t: 'facts', title: 'Veins and the diaphragm: one-liners',
      items: [
        '<b>SVC</b>: right common cardinal vein plus the proximal right anterior cardinal vein.',
        '<b>Left brachiocephalic vein</b>: the oblique anastomosis between the two anterior cardinal veins.',
        '<b>Persistent left SVC</b>: the left anterior cardinal vein persists and drains into the <mark>coronary sinus</mark>.',
        '<b>Left renal vein</b>: from the anastomosis between the two subcardinal veins (with part of the left subcardinal), which is why it crosses in front of the aorta and receives the left gonadal and suprarenal veins.',
        'The <b>azygos vein</b> comes from the right supracardinal vein. The portal vein comes from the vitelline veins.',
        'The diaphragm has <mark>four sources</mark>: septum transversum (central tendon), pleuroperitoneal membranes, dorsal mesentery of the oesophagus (crura), and muscle from the body wall.',
        'Its muscle arises from C3 to C5 myotomes, so the <b>phrenic nerve</b> (C3, 4, 5) follows it down.',
        '<mark>Bochdalek hernia</mark>: posterolateral, usually left, from failure of the pleuroperitoneal membrane to close the pericardioperitoneal canal. Commonest congenital diaphragmatic hernia.',
        '<mark>Morgagni hernia</mark>: anterior, retrosternal, more often right, through the sternocostal gap that transmits the superior epigastric vessels.'
      ] },

    { t: 'clinical', title: 'Clinical correlates',
      items: [
        { h: 'First arch syndromes', p: 'Neural crest cells fail to populate the first arch. Treacher Collins syndrome gives hypoplastic zygoma and mandible with malformed ears; Pierre Robin sequence gives a small mandible, a tongue that falls back and a cleft palate.' },
        { h: 'Patent ductus arteriosus', p: 'The distal left sixth arch fails to close, giving a continuous machinery murmur. It is common in prematurity and congenital rubella. Coarctation of the aorta typically lies opposite the ductus, just beyond the left subclavian.' },
        { h: 'Congenital diaphragmatic hernia', p: 'A newborn with respiratory distress, a scaphoid abdomen and bowel sounds in the left chest has a Bochdalek hernia. Bowel occupying the thorax during development leaves the lung hypoplastic, which determines the outcome.' },
        { h: 'Ectopic parathyroid and thymus', p: 'Because the inferior parathyroids descend with the thymus from the third pouch, a missing inferior gland is searched for along that track, down to the superior mediastinum and within the thymus.' }
      ] }
  ],

  cards: [
    { q: 'Nerve of the second pharyngeal arch?', a: 'Facial nerve (VII).' },
    { q: 'Only muscle derived from the third arch?', a: 'Stylopharyngeus (nerve IX).' },
    { q: 'Nerve of the sixth arch?', a: 'Recurrent laryngeal branch of vagus.' },
    { q: 'Which ossicles come from Meckel cartilage?', a: 'Malleus and incus.' },
    { q: 'What does the first pharyngeal cleft become?', a: 'External acoustic meatus.' },
    { q: 'Derivatives of the third pouch?', a: 'Inferior parathyroid (dorsal) and thymus (ventral).' },
    { q: 'Source of parafollicular C cells?', a: 'Ultimobranchial body, fourth pouch (ventral wing).' },
    { q: 'Which pouches fail in DiGeorge syndrome?', a: 'Third and fourth.' },
    { q: 'Tongue muscles develop from?', a: 'Occipital myotomes (hypoglossal nerve).' },
    { q: 'Usual cleft lip: failure of fusion between?', a: 'Maxillary process and medial nasal process.' },
    { q: 'Oblique facial cleft: failure of fusion between?', a: 'Maxillary process and lateral nasal process.' },
    { q: 'Landmark between primary and secondary palate?', a: 'Incisive foramen.' },
    { q: 'Fate of the left horn of sinus venosus?', a: 'Coronary sinus (and oblique vein of left atrium).' },
    { q: 'Commonest type of ASD?', a: 'Ostium secundum.' },
    { q: 'Cells forming the aorticopulmonary septum?', a: 'Neural crest cells.' },
    { q: 'Derivative of the left fourth aortic arch?', a: 'Part of the arch of the aorta.' },
    { q: 'Adult remnant of the left umbilical vein?', a: 'Ligamentum teres hepatis.' },
    { q: 'Median umbilical ligament is a remnant of?', a: 'Urachus (allantois).' }
  ],

  quiz: [
    { q: 'Which muscle is NOT derived from the first pharyngeal arch?',
      opts: ['Tensor tympani', 'Anterior belly of digastric', 'Mylohyoid', 'Stapedius'],
      ans: 3,
      why: 'Stapedius is a second arch muscle supplied by the facial nerve. The two tensors, mylohyoid and anterior belly of digastric belong to the first arch (V3).' },
    { q: 'The inferior parathyroid glands develop from the:',
      opts: ['Dorsal wing of the third pouch', 'Ventral wing of the third pouch', 'Dorsal wing of the fourth pouch', 'Ventral wing of the fourth pouch'],
      ans: 0,
      why: 'The third pouch gives the inferior parathyroid (dorsal) and thymus (ventral). They descend together and come to lie below the superior parathyroid from the fourth pouch.' },
    { q: 'A neonate has tetany, recurrent infections, a truncus arteriosus and absent thymic shadow. The structures that failed to develop are the:',
      opts: ['First and second pharyngeal arches', 'Third and fourth pharyngeal pouches', 'Second and third pharyngeal clefts', 'Fourth and sixth aortic arches'],
      ans: 1,
      why: 'DiGeorge syndrome (22q11 deletion): third and fourth pouch failure gives absent parathyroids and thymus, with neural crest related outflow tract defects.' },
    { q: 'General sensation from the posterior third of the tongue is carried by the:',
      opts: ['Lingual nerve', 'Chorda tympani', 'Glossopharyngeal nerve', 'Hypoglossal nerve'],
      ans: 2,
      why: 'The posterior third arises from the third arch (hypobranchial eminence), so the glossopharyngeal nerve carries both general sensation and taste. The hypoglossal nerve is purely motor.' },
    { q: 'A child has a unilateral cleft of the upper lip lateral to the philtrum. This results from failure of fusion of the:',
      opts: ['Two medial nasal processes', 'Maxillary and lateral nasal processes', 'Maxillary and mandibular processes', 'Maxillary and medial nasal processes'],
      ans: 3,
      why: 'The lateral lip is maxillary and the philtrum is medial nasal. Maxillary with lateral nasal failure gives an oblique facial cleft, not a cleft lip.' },
    { q: 'The smooth part of the right atrium (sinus venarum) is derived from the:',
      opts: ['Right horn of sinus venosus', 'Primitive atrium', 'Left horn of sinus venosus', 'Bulbus cordis'],
      ans: 0,
      why: 'The right horn is absorbed into the right atrium as the sinus venarum. The primitive atrium forms the rough auricles; the left horn forms the coronary sinus.' },
    { q: 'In the adult heart, the floor of the fossa ovalis is formed by the:',
      opts: ['Septum secundum', 'Septum primum', 'Endocardial cushions', 'Septum spurium'],
      ans: 1,
      why: 'Septum primum is the flap valve that fuses to close the foramen ovale and forms the floor. The margin (limbus) of the fossa is the edge of septum secundum.' },
    { q: 'Failure of the aorticopulmonary septum to spiral results in:',
      opts: ['Persistent truncus arteriosus', 'Tetralogy of Fallot', 'Transposition of the great arteries', 'Coarctation of the aorta'],
      ans: 2,
      why: 'A straight septum connects the aorta to the right ventricle and the pulmonary trunk to the left. Absent septum gives persistent truncus; unequal division gives Fallot.' },
    { q: 'The right recurrent laryngeal nerve hooks around the right subclavian artery because:',
      opts: ['The right fourth arch disappears', 'The right third arch persists', 'The right dorsal aorta persists completely', 'The right fifth and distal sixth arches disappear'],
      ans: 3,
      why: 'With the fifth and distal sixth arches gone on the right, the nerve rises to the fourth arch, which forms the proximal right subclavian. On the left the distal sixth persists as the ductus arteriosus.' },
    { q: 'All of the following pairs are correctly matched EXCEPT:',
      opts: ['Urachus: medial umbilical ligament', 'Ductus venosus: ligamentum venosum', 'Left umbilical vein: ligamentum teres hepatis', 'Ductus arteriosus: ligamentum arteriosum'],
      ans: 0,
      why: 'The urachus forms the median (single, midline) umbilical ligament. The medial umbilical ligaments are the obliterated umbilical arteries.' },
    { q: 'In the fetus, blood with the highest oxygen saturation is found in the:',
      opts: ['Ascending aorta', 'Umbilical vein', 'Umbilical arteries', 'Ductus arteriosus'],
      ans: 1,
      why: 'The umbilical vein carries blood straight from the placenta. It is diluted by venous blood in the IVC and right atrium before reaching the aorta.' },
    { q: 'A persistent left superior vena cava usually drains into the:',
      opts: ['Left atrium', 'Azygos vein', 'Coronary sinus', 'Left brachiocephalic vein'],
      ans: 2,
      why: 'It is a persistent left anterior cardinal vein that continues into the left horn of the sinus venosus, which is the coronary sinus.' },
    { q: 'A newborn has severe respiratory distress, a scaphoid abdomen and bowel loops in the left hemithorax. The defect is due to failure of the:',
      opts: ['Septum transversum to form', 'Sternal and costal slips to fuse', 'Oesophageal mesentery to form the crura', 'Pleuroperitoneal membrane to close the canal'],
      ans: 3,
      why: 'A Bochdalek hernia is a posterolateral defect, usually left, from a persistent pericardioperitoneal canal. The sternocostal defect is the anterior Morgagni hernia.' },
    { q: 'The central tendon of the diaphragm develops from the:',
      opts: ['Septum transversum', 'Pleuroperitoneal membranes', 'Dorsal mesentery of the oesophagus', 'Body wall mesoderm'],
      ans: 0,
      why: 'The septum transversum forms the central tendon. The oesophageal mesentery forms the crura and the body wall contributes the peripheral muscle.' }
  ]
});
