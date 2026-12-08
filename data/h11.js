ANAT.lesson({
  id: 'h11',
  hour: 11,
  module: 'headneck',
  title: 'The neck: wrapping, triangles and the thyroid',
  hook: 'The neck is a crowded corridor between head and chest. Three fascial sleeves and one slanting muscle turn the crowd into an orderly map.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Imagine a <b>thick cable</b> joining a house to a power station. Inside the outer rubber coat there are smaller insulated bundles, each with its own job. The neck is that cable. The outer coat is the <b>investing fascia</b>. Inside it sit three bundles: a front one for the food and air pipes with the thyroid (<b>pretracheal</b>), a back one for the spine and its muscles (<b>prevertebral</b>), and on each side a slim tube for the great vessels (<b>carotid sheath</b>).</p>
<p>On the surface, one slanting muscle, the <b>sternocleidomastoid</b>, cuts each side of the neck into a front triangle and a back triangle. Learn the walls and the contents of each triangle and you can place every nerve and vessel of the neck.</p>` },

    { t: 'fig', title: 'The cable in cross-section',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="24" class="t-h">Neck at C6: three sleeves and a sheath</text>
<text x="700" y="24" text-anchor="end" class="t-s t-soft">front of neck at the top</text>
<ellipse cx="360" cy="270" rx="215" ry="205" class="f-skin k-ink w2"/>
<ellipse cx="360" cy="270" rx="200" ry="190" class="f-white k-none"/>
<g data-hs="investing"><ellipse cx="360" cy="270" rx="200" ry="190" class="f-none k-A w12 o25"/><ellipse cx="360" cy="270" rx="200" ry="190" class="f-none k-A w4"/><line x1="140" y1="108" x2="198" y2="154" class="lead"/><text x="138" y="112" text-anchor="end" class="lbl">Investing layer</text></g>
<g data-hs="scm"><ellipse cx="205" cy="205" rx="26" ry="55" transform="rotate(20 205 205)" class="f-muscle k-A w3"/><ellipse cx="515" cy="205" rx="26" ry="55" transform="rotate(-20 515 205)" class="f-muscle k-A w3"/><line x1="140" y1="208" x2="180" y2="206" class="lead"/><text x="138" y="212" text-anchor="end" class="lbl t-s">Sternocleidomastoid</text></g>
<ellipse cx="290" cy="425" rx="62" ry="14" transform="rotate(22 290 425)" class="f-muscle k-A w3"/><ellipse cx="430" cy="425" rx="62" ry="14" transform="rotate(-22 430 425)" class="f-muscle k-A w3"/>
<text transform="rotate(22 290 429)" x="290" y="429" text-anchor="middle" class="t-s t-inv">Trapezius</text>
<ellipse cx="336" cy="101" rx="22" ry="6" class="f-muscle k-ink w1"/><ellipse cx="384" cy="101" rx="22" ry="6" class="f-muscle k-ink w1"/>
<g data-hs="prevert"><ellipse cx="360" cy="330" rx="130" ry="78" class="f-none k-B w12 o25"/><ellipse cx="360" cy="330" rx="130" ry="78" class="f-none k-B w4"/><line x1="140" y1="396" x2="246" y2="367" class="lead"/><text x="138" y="396" text-anchor="end" class="lbl">Prevertebral</text><text x="138" y="411" text-anchor="end" class="lbl">fascia</text></g>
<ellipse cx="318" cy="370" rx="34" ry="22" class="f-muscle2 k-ink w1"/><ellipse cx="402" cy="370" rx="34" ry="22" class="f-muscle2 k-ink w1"/>
<ellipse cx="275" cy="318" rx="18" ry="13" class="f-muscle k-ink w1"/><ellipse cx="445" cy="318" rx="18" ry="13" class="f-muscle k-ink w1"/>
<ellipse cx="338" cy="263" rx="13" ry="7" class="f-muscle k-ink w1"/><ellipse cx="382" cy="263" rx="13" ry="7" class="f-muscle k-ink w1"/>
<ellipse cx="308" cy="298" rx="16" ry="9" class="f-bone k-bone w2"/><ellipse cx="412" cy="298" rx="16" ry="9" class="f-bone k-bone w2"/>
<circle cx="308" cy="298" r="5" class="f-art k-none"/><circle cx="412" cy="298" r="5" class="f-art k-none"/>
<path d="M334 305 Q322 345 354 354 M386 305 Q398 345 366 354" class="f-none k-bone w6 rnd"/>
<polygon points="353,352 367,352 364,392 356,392" class="f-bone k-bone w2"/>
<ellipse cx="360" cy="292" rx="38" ry="23" class="f-bone k-bone w2"/><text x="360" y="297" text-anchor="middle" class="t-b">C6</text>
<circle cx="360" cy="335" r="15" class="f-csf k-bone w2"/><circle cx="360" cy="335" r="8" class="f-grey k-ink w1"/>
<g data-hs="retro"><ellipse cx="360" cy="243" rx="50" ry="6" class="f-a k-none"/><path d="M312 243 H408" class="f-none k-ink w1 dash"/><line x1="140" y1="290" x2="312" y2="245" class="lead"/><text x="138" y="290" text-anchor="end" class="lbl">Retropharyngeal</text><text x="138" y="305" text-anchor="end" class="lbl">space</text></g>
<g data-hs="pretrach"><ellipse cx="360" cy="172" rx="62" ry="60" class="f-none k-D w12 o25"/><ellipse cx="360" cy="172" rx="62" ry="60" class="f-none k-D w4"/><line x1="285" y1="56" x2="318" y2="127" class="lead"/><text x="150" y="52" class="lbl">Pretracheal fascia</text></g>
<ellipse cx="360" cy="204" rx="20" ry="10" class="f-muscle2 k-ink w2"/><text x="360" y="208" text-anchor="middle" class="t-s t-inv">Oes</text>
<g data-hs="thyroid"><ellipse cx="322" cy="162" rx="14" ry="27" class="f-organ k-ink w2"/><ellipse cx="398" cy="162" rx="14" ry="27" class="f-organ k-ink w2"/><rect x="334" y="124" width="52" height="11" rx="5" class="f-organ k-ink w2"/><line x1="583" y1="116" x2="410" y2="152" class="lead"/><text x="585" y="120" class="lbl">Thyroid gland</text></g>
<g data-hs="trachea"><circle cx="360" cy="158" r="24" class="f-white k-ink w3"/><text x="360" y="162" text-anchor="middle" class="lbl t-s">Trachea</text></g>
<g data-hs="rln"><circle cx="337" cy="188" r="4" class="f-nerve k-ink w1"/><circle cx="383" cy="188" r="4" class="f-nerve k-ink w1"/><line x1="140" y1="160" x2="332" y2="187" class="lead"/><text x="138" y="158" text-anchor="end" class="lbl t-s">Recurrent laryngeal</text><text x="138" y="171" text-anchor="end" class="lbl t-s">nerve</text></g>
<g data-hs="sheath"><ellipse cx="268" cy="218" rx="30" ry="28" class="f-c k-C w3"/><circle cx="255" cy="214" r="13" class="f-vein k-ink w1"/><circle cx="283" cy="216" r="10" class="f-art k-ink w1"/><circle cx="270" cy="236" r="4" class="f-nerve k-ink w1"/><ellipse cx="452" cy="218" rx="30" ry="28" class="f-c k-C w3"/><circle cx="465" cy="214" r="13" class="f-vein k-ink w1"/><circle cx="437" cy="216" r="10" class="f-art k-ink w1"/><circle cx="450" cy="236" r="4" class="f-nerve k-ink w1"/><line x1="462" y1="58" x2="456" y2="189" class="lead"/><text x="420" y="52" class="lbl">Carotid sheath</text></g>
<text x="255" y="218" text-anchor="middle" class="t-s t-inv">V</text><text x="283" y="220" text-anchor="middle" class="t-s t-inv">A</text><text x="465" y="218" text-anchor="middle" class="t-s t-inv">V</text><text x="437" y="220" text-anchor="middle" class="t-s t-inv">A</text>
<g data-hs="symp"><circle cx="447" cy="259" r="5" class="f-nerve k-ink w2"/><line x1="583" y1="281" x2="453" y2="260" class="lead"/><text x="585" y="285" class="lbl t-s">Sympathetic chain</text></g>
<text x="20" y="506" class="t-s t-soft">A = common carotid artery (medial). V = internal jugular vein (lateral). Yellow dot behind and between = vagus.</text>
</svg>`,
      hotspots: [
        { id: 'investing', label: 'Investing layer of deep cervical fascia', text: 'The outer collar. Rule of two: it splits to enclose 2 muscles (sternocleidomastoid, trapezius) and 2 glands (parotid, submandibular), forms 2 spaces (suprasternal and supraclavicular) and roofs 2 triangles.' },
        { id: 'scm', label: 'Sternocleidomastoid', text: 'Enclosed by the investing layer. It overlaps the carotid sheath and divides the side of the neck into anterior and posterior triangles. Supplied by the spinal accessory nerve.' },
        { id: 'pretrach', label: 'Pretracheal fascia', text: 'Encloses the thyroid, trachea and oesophagus. It is attached above to the hyoid, thyroid cartilage and cricoid, so the thyroid moves up on swallowing. Below it blends with the fibrous pericardium.' },
        { id: 'prevert', label: 'Prevertebral fascia', text: 'Covers the vertebral column and its muscles and forms the floor of the posterior triangle. It is drawn out over the subclavian artery and brachial plexus as the axillary sheath.' },
        { id: 'sheath', label: 'Carotid sheath', text: 'Contains the common and internal carotid arteries medially, the internal jugular vein laterally and the vagus behind and between. The ansa cervicalis is embedded in its anterior wall.' },
        { id: 'retro', label: 'Retropharyngeal space', text: 'Lies behind the pharynx and oesophagus. The alar fascia divides it: the part between alar and prevertebral fascia is the danger space, which runs from the skull base to the diaphragm.' },
        { id: 'thyroid', label: 'Thyroid gland', text: 'Two lobes clasp the trachea and the isthmus crosses the 2nd to 4th tracheal rings. The pretracheal fascia forms its false capsule.' },
        { id: 'trachea', label: 'Trachea', text: 'Begins at the lower border of the cricoid cartilage at C6. The oesophagus begins at the same level behind it.' },
        { id: 'rln', label: 'Recurrent laryngeal nerve', text: 'Runs up in the groove between trachea and oesophagus, close to the back of the thyroid lobe and the inferior thyroid artery. It supplies all intrinsic muscles of the larynx except cricothyroid.' },
        { id: 'symp', label: 'Cervical sympathetic chain', text: 'Lies behind the carotid sheath, on the prevertebral fascia in front of longus colli. It is outside the sheath.' }
      ],
      caption: 'Transverse section of the neck at C6, front at the top. Notice that the sympathetic chain is behind the carotid sheath, not inside it.' },

    { t: 'photo', title: 'The same level in Gray',
      file: 'Gray384.png',
      caption: 'Gray\'s section of the neck at about the sixth cervical vertebra. Trace the <b>investing layer</b> all the way round, then find the visceral compartment in front of the vertebral compartment. The <b>carotid sheath</b> sits in the gutter between the two, under cover of sternocleidomastoid.',
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of a cross-section of the neck at C6 showing fascial layers, muscles, thyroid, trachea and vessels' },

    { t: 'facts', title: 'Fascia facts examiners like',
      items: [
        'The <mark>suprasternal space of Burns</mark> contains the sternal heads of sternocleidomastoid, the jugular venous arch, the interclavicular ligament and sometimes a lymph node.',
        'The <mark>ligament of Berry</mark> is a thickening of pretracheal fascia tying each thyroid lobe to the cricoid cartilage. It is why the gland follows the larynx on swallowing.',
        'The cervical plexus, the trunks of the brachial plexus, the phrenic nerve and the sympathetic chain lie <b>deep</b> to the prevertebral fascia. The spinal accessory nerve lies <b>superficial</b> to it.',
        'The carotid sheath is thick over the artery and thin over the vein, so the vein can expand.',
        'A retropharyngeal abscess in front of the alar fascia can track to the superior mediastinum. Pus in the danger space can reach the posterior mediastinum down to the diaphragm.',
        '<mark>Ludwig angina</mark> is a spreading cellulitis of the submandibular space, usually from an infected lower molar. The tongue is pushed up and back and the airway is at risk.',
        'Sternocleidomastoid acting alone tilts the head to its own side and turns the face to the opposite side. In <mark>torticollis</mark> the head is bent to the affected side and the chin points away.'
      ] },

    { t: 'fig', title: 'Triangles of the neck',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">Side of the neck: one muscle, two triangles</text>
<text x="700" y="26" text-anchor="end" class="t-s t-soft">front of neck is to the left</text>
<polygon points="112,84 325,62 345,88 128,114" class="f-bone k-bone w2"/><text x="185" y="97" class="t-s t-soft">mandible</text>
<circle cx="408" cy="62" r="15" class="f-bone k-bone w2"/><text x="430" y="52" class="t-s t-soft">mastoid</text>
<polygon points="190,398 600,388 600,404 190,414" class="f-bone k-bone w2"/><text x="610" y="402" class="t-s t-soft">clavicle</text>
<line x1="120" y1="112" x2="190" y2="400" class="f-none k-ink w2"/>
<g data-hs="submental"><polygon points="124,116 204,186 140,186" class="f-a k-ink w1"/><line x1="84" y1="146" x2="150" y2="170" class="lead"/><text x="14" y="150" class="lbl">Submental</text></g>
<g data-hs="digastric"><polygon points="128,114 345,88 396,74 215,185 205,185" class="f-b k-ink w1"/><text x="175" y="126" class="lbl">Digastric</text><text x="175" y="140" class="lbl t-s">(submandibular)</text></g>
<g data-hs="carotid"><polygon points="205,190 378,82 253,301" class="f-c k-ink w1"/><text x="246" y="214" class="lbl">Carotid</text></g>
<g data-hs="muscular"><polygon points="140,188 204,190 252,302 197,400 190,400" class="f-d k-ink w1"/><text x="170" y="302" class="lbl">Muscular</text></g>
<g data-hs="occipital"><polygon points="436,78 452,72 517,372 306,346" class="f-e k-ink w1"/><text x="345" y="308" class="lbl">Occipital triangle</text></g>
<g data-hs="subclav"><polygon points="306,346 517,372 520,390 283,398" class="f-b k-ink w1"/><text x="335" y="386" class="lbl t-s">Subclavian triangle</text></g>
<g data-hs="scm"><polygon points="388,62 436,78 277,404 197,400" class="f-muscle2 k-ink w2"/><text transform="rotate(-62 326 243)" x="326" y="243" text-anchor="middle" class="lbl t-inv">Sternocleidomastoid</text></g>
<g data-hs="trap"><polygon points="452,72 560,66 592,392 520,392" class="f-muscle k-ink w2"/><text x="531" y="234" text-anchor="middle" class="lbl t-inv">Trapezius</text></g>
<rect x="158" y="181" width="60" height="10" rx="5" class="f-bone k-bone w2"/><text x="92" y="194" class="t-s t-soft">hyoid</text>
<path d="M400 72 L216 184 M206 184 L126 116" class="f-none k-muscle w6 rnd"/>
<path d="M204 192 L252 300 M306 346 L517 372" class="f-none k-muscle w6 rnd"/>
<g data-hs="xi"><path d="M386 180 L505 318" class="f-none k-nerve w6 rnd"/><text x="408" y="162" class="lbl t-s">XI nerve</text></g>
<g data-hs="npoint"><circle cx="357" cy="240" r="7" class="f-nerve k-ink w2"/><text x="368" y="264" class="lbl t-s">Nerve point</text></g>
<text x="20" y="432" class="t-s t-soft">Brown lines: digastric (two bellies, above the hyoid) and omohyoid (two bellies, below it).</text>
</svg>`,
      hotspots: [
        { id: 'scm', label: 'Sternocleidomastoid', text: 'From the manubrium and medial third of the clavicle to the mastoid process and superior nuchal line. Everything in front of it is anterior triangle, everything behind is posterior triangle.' },
        { id: 'trap', label: 'Trapezius', text: 'Its anterior border is the posterior boundary of the posterior triangle. Supplied by the spinal accessory nerve, with C3 and C4 carrying proprioception.' },
        { id: 'submental', label: 'Submental triangle', text: 'Between the two anterior bellies of digastric with the hyoid as base. Floor: mylohyoid. Contains the submental lymph nodes and small veins that begin the anterior jugular vein.' },
        { id: 'digastric', label: 'Digastric (submandibular) triangle', text: 'Between the two bellies of digastric and the base of the mandible. Floor: mylohyoid and hyoglossus. Contains the submandibular gland and nodes, facial artery and vein, and the hypoglossal nerve.' },
        { id: 'carotid', label: 'Carotid triangle', text: 'Posterior belly of digastric above, superior belly of omohyoid in front, sternocleidomastoid behind. Contains the carotid bifurcation, internal jugular vein, X, XI, XII and the ansa cervicalis.' },
        { id: 'muscular', label: 'Muscular triangle', text: 'Midline, superior belly of omohyoid and lower sternocleidomastoid. Contains the infrahyoid strap muscles, with the thyroid, larynx and trachea deep to them.' },
        { id: 'occipital', label: 'Occipital triangle', text: 'The larger upper part of the posterior triangle, above the inferior belly of omohyoid. The spinal accessory nerve and the cutaneous branches of the cervical plexus cross it.' },
        { id: 'subclav', label: 'Subclavian (supraclavicular) triangle', text: 'The small lower part of the posterior triangle. Contains the third part of the subclavian artery, the trunks of the brachial plexus, the suprascapular and transverse cervical vessels and the end of the external jugular vein.' },
        { id: 'xi', label: 'Spinal accessory nerve', text: 'Emerges a little above the middle of the posterior border of sternocleidomastoid, runs down and back on levator scapulae and enters trapezius about 5 cm above the clavicle. It is very superficial here.' },
        { id: 'npoint', label: 'Nerve point of the neck', text: 'At the middle of the posterior border of sternocleidomastoid. Four cutaneous nerves emerge: lesser occipital (C2), great auricular (C2, C3), transverse cervical (C2, C3) and supraclavicular (C3, C4).' }
      ],
      caption: 'Lateral view of the neck with the triangles coloured. Notice that the posterior belly of digastric and the superior belly of omohyoid carve the anterior triangle into its smaller parts.' },

    { t: 'facts', title: 'Posterior triangle',
      items: [
        '<b>Boundaries</b>: posterior border of sternocleidomastoid in front, anterior border of trapezius behind, middle third of the clavicle as base. Roof: investing fascia. Floor: prevertebral fascia.',
        '<mark>Floor muscles from above down</mark>: semispinalis capitis, splenius capitis, levator scapulae, scalenus medius.',
        '<b>Nerves</b>: spinal accessory, four cutaneous branches of the cervical plexus, trunks of the brachial plexus, and nerves to levator scapulae, rhomboids and serratus anterior.',
        '<b>Vessels</b>: third part of subclavian artery, transverse cervical and suprascapular vessels, occipital artery at the apex, and the external jugular vein.',
        'The supraclavicular nerves (C3, C4) supply skin over the clavicle and shoulder down to the level of the second rib. This is why diaphragmatic irritation is felt at the shoulder tip.',
        '<mark>Injury to the spinal accessory nerve</mark> in the triangle, for example during a lymph node biopsy, paralyses trapezius only: the shoulder droops, shrugging is weak and the arm cannot be raised above the head. Sternocleidomastoid is spared.'
      ] },

    { t: 'table', title: 'Anterior triangle, piece by piece',
      head: ['Triangle', 'Boundaries', 'Floor', 'Key contents'],
      rows: [
        ['Submental', 'Anterior bellies of both digastrics, body of hyoid', 'Mylohyoid', 'Submental nodes'],
        ['Digastric', 'Both bellies of digastric, base of mandible', 'Mylohyoid, hyoglossus', 'Submandibular gland, facial vessels, XII, nerve to mylohyoid'],
        ['Carotid', 'Posterior belly of digastric, superior belly of omohyoid, sternocleidomastoid', 'Thyrohyoid, hyoglossus, middle and inferior constrictors', 'Carotid arteries, IJV, X, XI, XII, ansa cervicalis'],
        ['Muscular', 'Midline, superior belly of omohyoid, sternocleidomastoid', 'Sternohyoid, sternothyroid', 'Strap muscles over thyroid, larynx, trachea']
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'The carotid sinus and the carotid body sit at the same fork. What does each one measure, and which nerve reports for both?',
      a: 'The carotid sinus is a dilatation at the end of the common carotid and start of the internal carotid. It is a baroreceptor. The carotid body is a small chemoreceptor behind the bifurcation that senses low oxygen. Both are supplied mainly by the glossopharyngeal nerve (sinus nerve), with a contribution from the vagus.' },

    { t: 'table', title: 'Muscles above and below the hyoid',
      head: ['Muscle', 'Group', 'Nerve'],
      rows: [
        ['Digastric, anterior belly', 'Suprahyoid', 'Nerve to mylohyoid (V3)'],
        ['Digastric, posterior belly', 'Suprahyoid', 'Facial nerve'],
        ['Stylohyoid', 'Suprahyoid', 'Facial nerve'],
        ['Mylohyoid', 'Suprahyoid', 'Nerve to mylohyoid (V3)'],
        ['Geniohyoid', 'Suprahyoid', 'C1 fibres through hypoglossal'],
        ['Thyrohyoid', 'Infrahyoid', 'C1 fibres through hypoglossal'],
        ['Sternohyoid, sternothyroid, omohyoid', 'Infrahyoid', 'Ansa cervicalis (C1, C2, C3)']
      ] },

    { t: 'fig', title: 'The external carotid tree',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">External carotid artery: eight branches</text>
<text x="40" y="60" class="t-s t-soft">anterior</text><text x="680" y="60" text-anchor="end" class="t-s t-soft">posterior</text>
<path d="M360 500 V400" class="f-none k-art w12"/><text x="376" y="482" class="t-s t-soft">Common carotid</text>
<g data-hs="ica"><path d="M360 400 C400 380 445 300 450 60" class="f-none k-art w8 rnd o50"/><text x="462" y="84" class="lbl">Internal carotid</text><text x="462" y="99" class="t-s t-soft">no branches in the neck</text></g>
<path d="M360 400 C345 330 335 200 330 110" class="f-none k-art w8 rnd"/>
<g data-hs="sta"><path d="M354 366 C320 360 270 400 225 440" class="f-none k-art w4 rnd"/><text x="218" y="450" text-anchor="end" class="lbl">Superior thyroid</text></g>
<g data-hs="apa"><path d="M356 380 C372 330 384 250 388 162" class="f-none k-art w3 rnd"/><text x="366" y="140" class="lbl t-s">Ascending</text><text x="366" y="153" class="lbl t-s">pharyngeal</text></g>
<g data-hs="lin"><path d="M348 324 C310 300 260 345 200 330" class="f-none k-art w4 rnd"/><text x="192" y="334" text-anchor="end" class="lbl">Lingual</text></g>
<g data-hs="fac"><path d="M344 292 C300 280 240 290 185 240" class="f-none k-art w4 rnd"/><text x="178" y="238" text-anchor="end" class="lbl">Facial</text></g>
<g data-hs="occ"><path d="M345 298 C400 290 480 280 545 250" class="f-none k-art w4 rnd"/><text x="552" y="254" class="lbl">Occipital</text></g>
<g data-hs="pau"><path d="M336 205 C400 200 470 180 525 150" class="f-none k-art w4 rnd"/><text x="532" y="154" class="lbl">Posterior auricular</text></g>
<g data-hs="max"><path d="M330 110 C290 110 240 115 200 122" class="f-none k-art w6 rnd"/><text x="192" y="126" text-anchor="end" class="lbl">Maxillary</text></g>
<g data-hs="st"><path d="M330 110 V45" class="f-none k-art w6 rnd"/><text x="342" y="52" class="lbl">Superficial temporal</text></g>
<g data-hs="bif"><circle cx="360" cy="400" r="10" class="f-A k-ink w2"/><text x="384" y="414" class="lbl">Bifurcation: C3 to C4</text><text x="384" y="429" class="t-s t-soft">upper border of thyroid cartilage</text></g>
<text x="40" y="490" class="t-s t-soft">Three go forward, two go back,</text><text x="40" y="504" class="t-s t-soft">one goes up deep, two end it.</text>
</svg>`,
      hotspots: [
        { id: 'bif', label: 'Carotid bifurcation', text: 'The common carotid divides at the upper border of the thyroid cartilage, opposite the disc between C3 and C4. The carotid sinus and carotid body lie here.' },
        { id: 'ica', label: 'Internal carotid artery', text: 'Lies posterolateral to the external carotid at first and gives no branches in the neck. The styloid process, styloglossus, stylopharyngeus, glossopharyngeal nerve and pharyngeal branch of the vagus pass between the two arteries.' },
        { id: 'sta', label: 'Superior thyroid artery', text: 'First anterior branch. Runs down to the upper pole of the thyroid with the external laryngeal nerve and gives the superior laryngeal artery.' },
        { id: 'apa', label: 'Ascending pharyngeal artery', text: 'The only medial branch and the smallest. It climbs on the pharynx to the skull base and sends meningeal branches through the jugular foramen and hypoglossal canal.' },
        { id: 'lin', label: 'Lingual artery', text: 'Arises opposite the tip of the greater cornu of the hyoid and makes a loop crossed by the hypoglossal nerve. It then passes deep to hyoglossus to supply the tongue.' },
        { id: 'fac', label: 'Facial artery', text: 'Arises just above the lingual, grooves the submandibular gland, and winds round the mandible at the front of masseter. Its tonsillar branch is the main artery of the tonsil.' },
        { id: 'occ', label: 'Occipital artery', text: 'Arises from the back of the external carotid opposite the facial. The hypoglossal nerve hooks round its origin. It ends in the back of the scalp with the greater occipital nerve.' },
        { id: 'pau', label: 'Posterior auricular artery', text: 'Arises above the posterior belly of digastric. Its stylomastoid branch enters the stylomastoid foramen to supply the facial nerve and middle ear.' },
        { id: 'max', label: 'Maxillary artery', text: 'The larger terminal branch, given off behind the neck of the mandible inside the parotid. It supplies the deep face and ends as the sphenopalatine artery.' },
        { id: 'st', label: 'Superficial temporal artery', text: 'The smaller terminal branch. It crosses the root of the zygoma in front of the tragus, where its pulse is felt, with the auriculotemporal nerve behind it.' }
      ],
      caption: 'Schematic of the right carotid arteries seen from the side. Notice that the internal carotid, despite its name, starts behind and lateral to the external carotid.' },

    { t: 'mnemonic', title: 'External carotid branches in order',
      text: 'Some Anatomists Like Freaking Out Poor Medical Students',
      expand: `<p><b>S</b>uperior thyroid, <b>A</b>scending pharyngeal, <b>L</b>ingual, <b>F</b>acial, <b>O</b>ccipital, <b>P</b>osterior auricular, <b>M</b>axillary, <b>S</b>uperficial temporal.</p>
<p>Group them by direction: anterior (superior thyroid, lingual, facial), posterior (occipital, posterior auricular), medial (ascending pharyngeal), terminal (maxillary, superficial temporal).</p>
<p>For the subclavian artery use <b>VIT C and D</b>: <b>V</b>ertebral, <b>I</b>nternal thoracic, <b>T</b>hyrocervical trunk from the first part, <b>C</b>ostocervical trunk from the second, <b>D</b>orsal scapular from the third.</p>` },

    { t: 'facts', title: 'Root of the neck: vessels and nerves',
      items: [
        '<mark>Scalenus anterior</mark> divides the subclavian artery into three parts: medial to it, behind it and lateral to it. The subclavian vein passes in front of the muscle.',
        'The thyrocervical trunk gives the inferior thyroid, transverse cervical and suprascapular arteries. The costocervical trunk gives the deep cervical and superior intercostal arteries.',
        'The <mark>scalene triangle</mark> lies between scalenus anterior, scalenus medius and the first rib. It transmits the subclavian artery and the brachial plexus, but not the vein.',
        'The <mark>phrenic nerve (C3, C4, C5)</mark> runs down on the front of scalenus anterior, deep to the prevertebral fascia, crossing it from lateral to medial.',
        'The internal jugular vein begins at the jugular foramen as the continuation of the sigmoid sinus. Tributaries: inferior petrosal sinus, pharyngeal, common facial, lingual, superior thyroid and middle thyroid veins.',
        'The ansa cervicalis has a superior root of C1 fibres that hitch a ride on the hypoglossal nerve and an inferior root from C2 and C3.',
        'Sympathetic ganglia: superior (opposite C2, C3), middle (opposite C6) and inferior. The inferior often fuses with the first thoracic to form the <mark>stellate ganglion</mark> on the neck of the first rib.',
        'Damage to the cervical sympathetic chain gives Horner syndrome: partial ptosis, miosis, anhidrosis and apparent enophthalmos.'
      ] },

    { t: 'photo', title: 'A rib that should not be there',
      file: 'CervicalRibs.png',
      caption: 'Radiograph showing <b>bilateral cervical ribs</b> arising from C7. Count down from them to the first true ribs. A cervical rib narrows the scalene triangle and lifts the <b>lower trunk (C8, T1)</b> and the subclavian artery, so symptoms run along the ulnar side of the forearm and hand.',
      credit: 'Huntsville Hospital Imaging, public domain',
      alt: 'Chest radiograph showing fully formed cervical ribs on both sides' },

    { t: 'fig', title: 'Thyroid: arteries, veins and the nerves at risk',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="24" class="t-h">Thyroid from the front</text>
<rect x="336" y="200" width="48" height="285" class="f-white k-bone w2"/>
<path d="M336 222 H384 M336 244 H384 M336 266 H384 M336 288 H384 M336 310 H384 M336 332 H384 M336 354 H384 M336 376 H384 M336 398 H384 M336 420 H384 M336 442 H384 M336 464 H384" class="f-none k-bone w2"/>
<polygon points="325,85 395,85 405,150 360,170 315,150" class="f-bone2 k-bone w2"/><text x="360" y="115" text-anchor="middle" class="t-s t-soft">Thyroid</text><text x="360" y="128" text-anchor="middle" class="t-s t-soft">cartilage</text>
<rect x="330" y="178" width="60" height="22" rx="8" class="f-bone2 k-bone w2"/><text x="360" y="193" text-anchor="middle" class="t-s t-soft">Cricoid</text>
<ellipse cx="305" cy="245" rx="36" ry="78" class="f-organ k-ink w2"/><ellipse cx="415" cy="245" rx="36" ry="78" class="f-organ k-ink w2"/>
<polygon points="348,246 356,246 356,202 352,198" class="f-organ k-ink w1"/>
<g data-hs="isth"><rect x="332" y="244" width="56" height="38" rx="10" class="f-organ k-ink w2"/><text x="360" y="267" text-anchor="middle" class="lbl t-s">Isthmus</text></g>
<g data-hs="ita"><path d="M165 485 V345 C165 300 235 322 322 296" class="f-none k-art w4 rnd"/><line x1="152" y1="400" x2="162" y2="400" class="lead"/><text x="148" y="400" text-anchor="end" class="lbl">Inferior thyroid</text><text x="148" y="415" text-anchor="end" class="lbl">artery</text></g>
<path d="M210 485 V150" class="f-none k-art w8"/><path d="M210 150 C210 122 230 100 232 58 M210 150 C210 122 190 100 188 58" class="f-none k-art w6 rnd"/>
<text x="240" y="66" class="t-s t-soft">ECA</text><text x="160" y="66" class="t-s t-soft">ICA</text><text x="220" y="472" class="t-s t-soft">CCA</text>
<g data-hs="sta"><path d="M226 108 C255 108 280 135 296 172" class="f-none k-art w4 rnd"/><line x1="154" y1="112" x2="240" y2="110" class="lead"/><text x="150" y="112" text-anchor="end" class="lbl">Superior thyroid</text><text x="150" y="127" text-anchor="end" class="lbl">artery</text></g>
<g data-hs="eln"><path d="M300 56 C296 100 302 140 326 180" class="f-none k-nerve w4 rnd"/><text x="240" y="46" class="lbl">External laryngeal nerve</text></g>
<g data-hs="rln"><path d="M326 485 V310" class="f-none k-nerve w4 rnd"/><path d="M326 310 V205" class="f-none k-nerve w4 dash"/><text x="318" y="420" text-anchor="end" class="lbl t-s">Recurrent</text><text x="318" y="433" text-anchor="end" class="lbl t-s">laryngeal n.</text></g>
<path d="M560 485 V58" class="f-none k-vein w12"/><text x="574" y="472" class="t-s t-soft">IJV</text>
<g data-hs="supmid"><path d="M430 172 C470 140 520 128 556 118" class="f-none k-vein w4 rnd"/><path d="M450 250 H556" class="f-none k-vein w4 rnd"/><text x="440" y="126" class="lbl t-s">Sup. thyroid vein</text><text x="452" y="243" class="lbl t-s">Middle thyroid v.</text></g>
<g data-hs="itv"><path d="M345 282 V470 M375 282 V470" class="f-none k-vein w4 rnd"/><text x="392" y="395" class="lbl t-s">Inferior thyroid</text><text x="392" y="408" class="lbl t-s">veins</text></g>
<g data-hs="ima"><path d="M360 490 V284" class="f-none k-art w3 dash"/><text x="360" y="508" text-anchor="middle" class="lbl">Thyroidea ima artery</text></g>
<g data-hs="para"><circle cx="430" cy="218" r="6" class="f-A k-ink w1"/><circle cx="428" cy="296" r="6" class="f-A k-ink w1"/><circle cx="290" cy="218" r="6" class="f-A k-ink w1"/><line x1="460" y1="297" x2="436" y2="297" class="lead"/><text x="462" y="301" class="lbl t-s">Parathyroids</text></g>
<text x="590" y="330" class="t-s t-soft">arteries and nerves</text><text x="590" y="344" class="t-s t-soft">drawn on one side,</text><text x="590" y="358" class="t-s t-soft">veins on the other</text>
</svg>`,
      hotspots: [
        { id: 'isth', label: 'Isthmus', text: 'Joins the two lobes in front of the 2nd, 3rd and 4th tracheal rings. A pyramidal lobe may rise from it, tied to the hyoid by the levator glandulae thyroideae.' },
        { id: 'sta', label: 'Superior thyroid artery', text: 'First branch of the external carotid. The external laryngeal nerve runs with it but leaves it near the upper pole, so the artery is ligated close to the gland.' },
        { id: 'eln', label: 'External laryngeal nerve', text: 'Branch of the superior laryngeal nerve (vagus). Supplies cricothyroid, the tensor of the vocal cord. Injury weakens the voice and loses high pitch.' },
        { id: 'ita', label: 'Inferior thyroid artery', text: 'From the thyrocervical trunk. It arches medially behind the carotid sheath at C6. The recurrent laryngeal nerve is tangled with its branches close to the gland, so it is ligated away from the gland.' },
        { id: 'rln', label: 'Recurrent laryngeal nerve', text: 'Ascends in the tracheo-oesophageal groove and enters the larynx behind the cricothyroid joint. The right hooks the subclavian artery, the left hooks the arch of the aorta. Injury gives hoarseness.' },
        { id: 'supmid', label: 'Superior and middle thyroid veins', text: 'Both drain into the internal jugular vein. The middle thyroid vein is short and wide and has no accompanying artery, so it is tied first at thyroidectomy.' },
        { id: 'itv', label: 'Inferior thyroid veins', text: 'Leave the isthmus and lower poles, run down in front of the trachea and end in the brachiocephalic veins, mainly the left. They are at risk in a low tracheostomy.' },
        { id: 'ima', label: 'Thyroidea ima artery', text: 'An inconstant artery from the brachiocephalic trunk or arch of the aorta that climbs in front of the trachea to the isthmus. It can bleed during tracheostomy.' },
        { id: 'para', label: 'Parathyroid glands', text: 'Lie on the back of the lobes. The superior pair (fourth pouch) is constant, at the level of the cricoid. The inferior pair (third pouch) is variable. Both are supplied mainly by the inferior thyroid artery.' }
      ],
      caption: 'Anterior view of the thyroid, larynx and trachea. Notice that each thyroid artery travels with a laryngeal nerve, which decides where the surgeon ties it.' },

    { t: 'photo', title: 'The gland and its vessels in Gray',
      file: 'Gray1174.png',
      caption: 'Gray\'s plate of the thyroid and its relations. Pick out the <b>isthmus</b> across the upper trachea, the superior thyroid vessels entering the upper poles, and the <b>inferior thyroid veins</b> running straight down in front of the trachea.',
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of the thyroid gland from the front with its blood vessels' },

    { t: 'facts', title: 'Thyroid, parathyroids and trachea',
      items: [
        'Each lobe extends from the oblique line of the thyroid cartilage to the 5th or 6th tracheal ring. The gland spans C5 to T1.',
        'The <b>true capsule</b> is the condensed connective tissue of the gland. The <b>false capsule</b> is pretracheal fascia. The <mark>venous plexus lies deep to the true capsule</mark>, so the thyroid is removed with its capsule. In the prostate the plexus lies between the true and false capsules.',
        'Three veins on each side: superior and middle to the internal jugular vein, inferior to the brachiocephalic vein.',
        'The thyroid develops from a midline endodermal diverticulum at the <mark>foramen caecum</mark> of the tongue and descends along the thyroglossal duct.',
        'A <mark>thyroglossal cyst</mark> is a midline swelling that moves up on swallowing and on protruding the tongue. The commonest site is just below the hyoid.',
        'A lingual thyroid is a gland that failed to descend. It may be the only thyroid tissue the patient has.',
        'Parafollicular C cells come from the ultimobranchial body and secrete calcitonin.',
        'Elective <mark>tracheostomy</mark> opens the trachea at the 2nd and 3rd rings after retracting or dividing the isthmus. The first ring is spared to avoid subglottic stenosis.'
      ] },

    { t: 'facts', title: 'Lymph nodes and landmark levels',
      items: [
        'Cervical node levels: I submental and submandibular, II upper jugular, III middle jugular, IV lower jugular, V posterior triangle, VI anterior compartment.',
        'The <mark>jugulodigastric node</mark> (level II) lies below the posterior belly of digastric and is the main node of the palatine tonsil.',
        'The jugulo-omohyoid node lies where omohyoid crosses the internal jugular vein and receives lymph from the tongue.',
        'The <mark>Delphian node</mark> is the prelaryngeal node on the cricothyroid membrane (level VI). It enlarges in carcinoma of the larynx and thyroid.',
        '<mark>Virchow node</mark> is a left supraclavicular node near the end of the thoracic duct. Its enlargement in abdominal cancer, classically gastric, is the Troisier sign.',
        'Vertebral levels: hyoid C3, thyroid cartilage C4 to C5, cricoid cartilage C6.',
        '<mark>At C6</mark>: larynx becomes trachea, pharynx becomes oesophagus, the vertebral artery enters the foramen transversarium, the inferior thyroid artery arches medially, and the middle cervical ganglion lies here.',
        'The <mark>carotid tubercle of Chassaignac</mark> is the large anterior tubercle of the transverse process of C6. The common carotid artery can be compressed against it.'
      ] },

    { t: 'table', title: 'Cervical vertebrae and the top two joints',
      head: ['Structure', 'Key feature', 'Remember'],
      rows: [
        ['Typical (C3 to C6)', 'Foramen transversarium, bifid spine, uncinate processes', 'Large triangular vertebral canal'],
        ['Atlas (C1)', 'No body, no spine', 'A ring with two lateral masses'],
        ['Axis (C2)', 'Dens (odontoid process)', 'Dens is the lost body of the atlas'],
        ['C7', 'Long spine that is not bifid', 'Vertebra prominens. Its foramen carries only veins'],
        ['Atlanto-occipital joint', 'Synovial, ellipsoid', 'Nodding: the yes joint'],
        ['Median atlantoaxial joint', 'Synovial, pivot', 'Rotation: the no joint'],
        ['Transverse ligament of atlas', 'Holds the dens against the anterior arch', 'Rupture lets the dens crush the cord'],
        ['Alar ligaments', 'Dens to occipital condyles', 'Limit rotation of the head']
      ] },

    { t: 'clinical', title: 'At the bedside',
      items: [
        { h: 'Thoracic outlet syndrome', p: 'A cervical rib or a tight scalene triangle compresses the lower trunk of the brachial plexus and the subclavian artery. There is tingling along the medial forearm and hand, wasting of the small muscles of the hand, and a weak radial pulse on some arm positions. The vein is spared because it passes in front of scalenus anterior.' },
        { h: 'Hoarseness after thyroidectomy', p: 'One recurrent laryngeal nerve has been caught near the inferior thyroid artery. Bilateral injury can leave both cords near the midline and obstruct the airway. Tetany a day or two later means the parathyroids were removed or lost their blood supply.' },
        { h: 'Stellate ganglion block', p: 'The needle is guided by the carotid tubercle of C6, with the carotid sheath pushed laterally. A successful block produces Horner syndrome and a warm, dry hand.' },
        { h: 'Central venous access', p: 'The internal jugular vein is reached in the small triangle between the sternal and clavicular heads of sternocleidomastoid. The right side is preferred because it runs straight to the right atrium and avoids the thoracic duct.' }
      ] },

    { t: 'reveal', title: 'One last check',
      q: 'A midline neck swelling moves up when the patient swallows. How do you decide at the bedside between a thyroid nodule and a thyroglossal cyst, and why does the test work?',
      a: 'Ask the patient to put out the tongue. A thyroglossal cyst rises because the remnant of the thyroglossal duct ties it to the foramen caecum of the tongue. A thyroid nodule moves only on swallowing, because the pretracheal fascia ties the gland to the larynx.' }
  ],

  cards: [
    { q: 'Which two muscles does the investing fascia enclose?', a: 'Sternocleidomastoid and trapezius.' },
    { q: 'Where is the danger space of the neck?', a: 'Between alar and prevertebral fascia, skull base to diaphragm.' },
    { q: 'Contents of the carotid sheath?', a: 'Common and internal carotid arteries, internal jugular vein, vagus nerve.' },
    { q: 'Which nerve loop is embedded in the anterior wall of the carotid sheath?', a: 'Ansa cervicalis.' },
    { q: 'Floor muscles of the posterior triangle from above down?', a: 'Semispinalis capitis, splenius capitis, levator scapulae, scalenus medius.' },
    { q: 'On which muscle does the spinal accessory nerve cross the posterior triangle?', a: 'Levator scapulae.' },
    { q: 'At what level does the common carotid artery bifurcate?', a: 'Upper border of thyroid cartilage, C3 to C4.' },
    { q: 'Which infrahyoid muscle is not supplied by the ansa cervicalis?', a: 'Thyrohyoid: C1 fibres through the hypoglossal nerve.' },
    { q: 'Which muscle divides the subclavian artery into three parts?', a: 'Scalenus anterior.' },
    { q: 'Which structures pass through the scalene triangle?', a: 'Subclavian artery and the brachial plexus.' },
    { q: 'On which muscle does the phrenic nerve descend in the neck?', a: 'Scalenus anterior.' },
    { q: 'Which tracheal rings does the thyroid isthmus cover?', a: 'Second, third and fourth.' },
    { q: 'Which nerve runs with the superior thyroid artery?', a: 'External laryngeal nerve.' },
    { q: 'Where is the inferior thyroid artery ligated, and why?', a: 'Away from the gland, to spare the recurrent laryngeal nerve.' },
    { q: 'Into which vein do the inferior thyroid veins drain?', a: 'Brachiocephalic vein, mainly the left.' },
    { q: 'Which artery supplies the parathyroid glands?', a: 'Mainly the inferior thyroid artery.' },
    { q: 'What is the carotid tubercle?', a: 'Anterior tubercle of the transverse process of C6 (Chassaignac).' },
    { q: 'Which node is the main node of the tonsil?', a: 'Jugulodigastric node.' }
  ],

  quiz: [
    { q: 'A cervical lymph node is removed from the posterior triangle. Afterwards the patient cannot shrug the shoulder or comb the hair on that side. The injured nerve lay on which muscle?',
      opts: ['Scalenus anterior', 'Levator scapulae', 'Scalenus medius', 'Splenius capitis'], ans: 1,
      why: 'The spinal accessory nerve crosses the posterior triangle on levator scapulae, superficial to the prevertebral fascia. The phrenic nerve is the one on scalenus anterior.' },
    { q: 'All of the following are enclosed by the investing layer of deep cervical fascia EXCEPT:',
      opts: ['Trapezius', 'Parotid gland', 'Thyroid gland', 'Submandibular gland'], ans: 2,
      why: 'The thyroid is enclosed by the pretracheal fascia. The investing layer encloses two muscles and two salivary glands.' },
    { q: 'Which structure lies outside the carotid sheath?',
      opts: ['Vagus nerve', 'Internal jugular vein', 'Common carotid artery', 'Sympathetic chain'], ans: 3,
      why: 'The sympathetic chain lies behind the sheath on the prevertebral fascia. The ansa cervicalis is in the anterior wall of the sheath.' },
    { q: 'The thyroid gland moves on swallowing because:',
      opts: ['The pretracheal fascia is attached to the hyoid and laryngeal cartilages', 'The strap muscles are inserted into its capsule', 'It is enclosed in the investing layer', 'The isthmus is fused to the tracheal rings'], ans: 0,
      why: 'The pretracheal fascia, including the ligament of Berry, ties the gland to the larynx, which rises during swallowing.' },
    { q: 'Which muscle is supplied by C1 fibres travelling in the hypoglossal nerve rather than by the ansa cervicalis?',
      opts: ['Sternohyoid', 'Sternothyroid', 'Geniohyoid', 'Inferior belly of omohyoid'], ans: 2,
      why: 'Geniohyoid and thyrohyoid receive C1 fibres directly through the hypoglossal nerve. The other strap muscles are supplied by the ansa cervicalis.' },
    { q: 'All of the following pass between the external and internal carotid arteries EXCEPT:',
      opts: ['Stylopharyngeus', 'Glossopharyngeal nerve', 'Pharyngeal branch of vagus', 'Hypoglossal nerve'], ans: 3,
      why: 'The hypoglossal nerve crosses superficial to both arteries. The styloid process, styloglossus, stylopharyngeus, IX and the pharyngeal branch of X pass between them.' },
    { q: 'Which is NOT a branch of the first part of the subclavian artery?',
      opts: ['Vertebral artery', 'Dorsal scapular artery', 'Internal thoracic artery', 'Thyrocervical trunk'], ans: 1,
      why: 'VIT C and D: vertebral, internal thoracic and thyrocervical trunk from the first part, costocervical from the second, dorsal scapular from the third.' },
    { q: 'A woman has tingling along the medial side of the forearm and wasting of the interossei. A radiograph shows a cervical rib. Which structure is NOT compressed in the scalene triangle?',
      opts: ['Subclavian vein', 'Subclavian artery', 'Lower trunk of brachial plexus', 'T1 fibres to the hand'], ans: 0,
      why: 'The subclavian vein passes in front of scalenus anterior and is not in the scalene triangle. The artery and the plexus pass through it.' },
    { q: 'During thyroidectomy the surgeon ligates the superior thyroid artery close to the upper pole in order to protect the:',
      opts: ['Recurrent laryngeal nerve', 'Internal laryngeal nerve', 'External laryngeal nerve', 'Ansa cervicalis'], ans: 2,
      why: 'The external laryngeal nerve accompanies the artery but diverges from it near the gland. It supplies cricothyroid. The recurrent nerve is related to the inferior thyroid artery.' },
    { q: 'The middle thyroid vein drains into the:',
      opts: ['External jugular vein', 'Internal jugular vein', 'Left brachiocephalic vein', 'Anterior jugular vein'], ans: 1,
      why: 'Superior and middle thyroid veins end in the internal jugular vein. The inferior thyroid veins end in the brachiocephalic veins.' },
    { q: 'Which event does NOT occur at the level of the sixth cervical vertebra?',
      opts: ['Pharynx becomes oesophagus', 'Larynx becomes trachea', 'Vertebral artery enters the foramen transversarium', 'Common carotid artery bifurcates'], ans: 3,
      why: 'The common carotid bifurcates higher, at the upper border of the thyroid cartilage (C3 to C4). The other three are C6 events.' },
    { q: 'A hard left supraclavicular node is found in a man with weight loss and epigastric pain. This node lies close to the termination of the:',
      opts: ['Thoracic duct', 'Right lymphatic duct', 'External jugular vein', 'Vertebral vein'], ans: 0,
      why: 'Virchow node lies near the entry of the thoracic duct into the left venous angle, which is how abdominal malignancy reaches it.' },
    { q: 'The floor of the carotid triangle is formed by all of the following EXCEPT:',
      opts: ['Hyoglossus', 'Mylohyoid', 'Thyrohyoid', 'Middle constrictor'], ans: 1,
      why: 'The floor is thyrohyoid, hyoglossus and the middle and inferior constrictors. Mylohyoid forms the floor of the submental and digastric triangles.' },
    { q: 'Rotation of the head, as in saying no, takes place mainly at the:',
      opts: ['Atlanto-occipital joint', 'Joints between C2 and C3', 'Median atlantoaxial joint', 'Uncovertebral joints'], ans: 2,
      why: 'The atlas with the skull pivots around the dens at the median atlantoaxial joint. Nodding occurs at the atlanto-occipital joints.' }
  ]
});
