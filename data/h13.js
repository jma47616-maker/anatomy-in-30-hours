ANAT.lesson({
  id: 'h13',
  hour: 13,
  module: 'headneck',
  title: 'Facial nerve, four ganglia, pharynx, larynx, tongue',
  hook: 'One nerve drops its wires in a fixed order, four ganglia share one wiring plan, and three tubes of muscle each have one exception to their nerve rule.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Think of the facial nerve as an <b>electric cable running through a house wall</b>. Wires leave the cable one after another, each to a different room: first the wire for tears, then the wire for a tiny ear muscle, then the wire for taste and saliva, and at the end the thick bundle that moves the face.</p>
<p>If a mouse chews the cable near the meter, every room goes dark. If it chews near the far end, only the last room does. So to find the damage you simply ask which rooms still have light.</p>
<p>The rest of this hour uses the same trick. The four head ganglia are four identical junction boxes. The pharynx, the soft palate, the larynx and the tongue each obey <mark>one nerve rule with one exception</mark>.</p>` },

    { t: 'fig', title: 'Facial nerve: the cable and its wires',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Facial nerve: one cable, wires leave in order</text>
<text x="20" y="48" class="t-s t-soft">Schematic, not to scale. A cut loses everything that leaves beyond it.</text>
<ellipse cx="525" cy="455" rx="125" ry="60" class="f-fat k-soft w1"/>
<text x="406" y="482" class="t-s t-soft">in the parotid</text>
<path d="M266 135 H428 Q440 135 440 147 V425" class="f-none k-nerve w6 rnd"/>
<text x="330" y="126" class="t-s t-soft">tympanic segment</text>
<text x="450" y="130" class="t-s t-soft">second genu</text>
<text x="450" y="250" class="t-s t-soft">mastoid</text><text x="450" y="264" class="t-s t-soft">segment</text>
<g data-hs="nuclei"><rect x="20" y="78" width="112" height="112" rx="16" class="f-grey k-ink w2"/><text x="76" y="130" text-anchor="middle" class="lbl">Pons:</text><text x="76" y="148" text-anchor="middle" class="lbl">four nuclei</text></g>
<g data-hs="iam"><rect x="150" y="116" width="76" height="38" rx="6" class="f-bone k-bone w2"/><path d="M132 135 H238" class="f-none k-nerve w6 rnd"/><text x="138" y="174" class="lbl">Internal acoustic</text><text x="138" y="190" class="lbl">meatus</text></g>
<g data-hs="gen"><circle cx="252" cy="135" r="14" class="f-nerve k-ink w2"/><text x="262" y="164" class="lbl">Geniculate ganglion</text></g>
<g data-hs="gspn"><path d="M258 122 Q290 70 440 62" class="f-none k-nerve w4 rnd"/><rect x="440" y="46" width="200" height="32" rx="8" class="f-b k-ink w1"/><text x="540" y="66" text-anchor="middle" class="t-s">Pterygopalatine ganglion</text><text x="296" y="110" class="lbl">Greater petrosal n.</text><text x="540" y="96" text-anchor="middle" class="lbl t-s">tears, nasal and palatal glands</text></g>
<g data-hs="stap"><path d="M440 210 H352" class="f-none k-nerve w4 rnd"/><circle cx="342" cy="210" r="9" class="f-bone k-ink w2"/><text x="326" y="214" text-anchor="end" class="lbl">Nerve to stapedius</text></g>
<g data-hs="chorda"><path d="M440 300 Q390 250 330 262 Q240 280 172 315" class="f-none k-nerve w4 rnd"/><ellipse cx="100" cy="322" rx="72" ry="28" class="f-c k-ink w2"/><text x="100" y="326" text-anchor="middle" class="lbl t-s">taste, anterior 2/3</text><text x="222" y="250" class="lbl">Chorda tympani</text><text x="28" y="372" class="lbl t-s">+ submandibular and sublingual glands</text></g>
<g data-hs="smf"><rect x="372" y="380" width="56" height="16" class="f-bone k-bone w2"/><rect x="452" y="380" width="56" height="16" class="f-bone k-bone w2"/><text x="364" y="393" text-anchor="end" class="lbl">Stylomastoid foramen</text></g>
<g data-hs="post"><path d="M440 410 Q400 428 356 432" class="f-none k-nerve w4 rnd"/><text x="348" y="432" text-anchor="end" class="lbl">Posterior auricular,</text><text x="348" y="448" text-anchor="end" class="lbl t-s">digastric (posterior belly), stylohyoid</text></g>
<g data-hs="term"><path d="M440 425 L600 405 M440 425 L618 432 M440 425 L622 458 M440 425 L606 484 M440 425 L580 506" class="f-none k-nerve w4 rnd"/><text x="608" y="409" class="lbl t-s">Temporal</text><text x="626" y="436" class="lbl t-s">Zygomatic</text><text x="630" y="462" class="lbl t-s">Buccal</text><text x="614" y="488" class="lbl t-s">Marginal mand.</text><text x="588" y="511" class="lbl t-s">Cervical</text></g>
</svg>`,
      hotspots: [
        { id: 'nuclei', label: 'Four nuclei in the pons', text: 'Motor nucleus (face muscles, 2nd arch), superior salivatory and lacrimatory nuclei (parasympathetic), and the nucleus tractus solitarius (taste). The last three travel in the nervus intermedius of Wrisberg.' },
        { id: 'iam', label: 'Internal acoustic meatus', text: 'Motor root and nervus intermedius enter with the vestibulocochlear nerve and labyrinthine vessels. A lesion here adds deafness and vertigo to a complete facial palsy.' },
        { id: 'gen', label: 'Geniculate ganglion (first genu)', text: 'Sensory ganglion of VII, sitting at the first bend after the short, narrow labyrinthine segment. Herpes zoster here gives Ramsay Hunt syndrome.' },
        { id: 'gspn', label: 'Greater petrosal nerve', text: 'First branch, from the geniculate ganglion. Joins the deep petrosal nerve to form the nerve of the pterygoid canal (Vidian), relays in the pterygopalatine ganglion. A cut above it gives a dry eye.' },
        { id: 'stap', label: 'Nerve to stapedius', text: 'Leaves in the mastoid (vertical) segment. Stapedius damps loud sound, so a lesion above this branch gives hyperacusis.' },
        { id: 'chorda', label: 'Chorda tympani', text: 'Leaves about 6 mm above the stylomastoid foramen, crosses the middle ear between malleus and incus, exits by the petrotympanic fissure and joins the lingual nerve. Taste from the anterior two thirds (not the vallate papillae) and secretomotor to submandibular and sublingual glands.' },
        { id: 'smf', label: 'Stylomastoid foramen', text: 'Exit from the skull. A lesion here gives pure LMN facial palsy with normal tears, hearing and taste. In the newborn the mastoid process is absent, so the nerve is exposed to forceps.' },
        { id: 'post', label: 'Branches just below the foramen', text: 'Posterior auricular nerve (occipital belly of occipitofrontalis and auricular muscles), nerve to posterior belly of digastric and nerve to stylohyoid.' },
        { id: 'term', label: 'Five terminal branches', text: 'Temporal, zygomatic, buccal, marginal mandibular and cervical, formed in the parotid from temporofacial and cervicofacial divisions (pes anserinus). The nerve gives nothing to the parotid itself.' }
      ],
      caption: 'Schematic of the right facial nerve from brainstem to face. Notice the fixed order: greater petrosal, stapedius, chorda tympani, then the motor branches.' },

    { t: 'steps', title: 'Course, one segment at a time',
      items: [
        { h: '1. Brainstem to meatus', p: 'Motor fibres loop around the abducent nucleus (internal genu, forming the facial colliculus) and leave at the pontomedullary junction with the nervus intermedius. Both enter the internal acoustic meatus with VIII.' },
        { h: '2. Labyrinthine segment', p: 'From the fundus of the meatus to the geniculate ganglion. It is the <mark>shortest and narrowest</mark> part of the facial canal, with the poorest blood supply, so swelling here strangles the nerve in Bell palsy.' },
        { h: '3. First genu', p: 'At the geniculate ganglion the nerve turns sharply backwards. The <b>greater petrosal nerve</b> leaves here and runs forwards to the foramen lacerum.' },
        { h: '4. Tympanic segment', p: 'Runs backwards in the medial wall of the middle ear, above the oval window and below the lateral semicircular canal. The bony canal is often thin or dehiscent here.' },
        { h: '5. Mastoid segment', p: 'At the second genu it turns down in the posterior wall. It gives the <b>nerve to stapedius</b> and then the <b>chorda tympani</b>.' },
        { h: '6. Outside the skull', p: 'Exits the stylomastoid foramen, gives the posterior auricular, digastric and stylohyoid branches, enters the parotid and splits into five terminal branches.' }
      ] },

    { t: 'table', title: 'Where is the lesion? Ask what is lost',
      head: ['Site of lesion', 'Tears', 'Stapedius', 'Taste ant. 2/3', 'Face'],
      rows: [
        ['Cortex or internal capsule (UMN)', 'Normal', 'Normal', 'Normal', 'Opposite lower face only'],
        ['Meatus or geniculate ganglion', 'Dry eye', 'Hyperacusis', 'Lost', 'Whole half, same side'],
        ['Tympanic segment (below ganglion)', 'Normal', 'Hyperacusis', 'Lost', 'Whole half'],
        ['Between stapedius and chorda', 'Normal', 'Normal', 'Lost', 'Whole half'],
        ['Stylomastoid foramen', 'Normal', 'Normal', 'Normal', 'Whole half'],
        ['Inside parotid', 'Normal', 'Normal', 'Normal', 'Selected branches']
      ] },

    { t: 'photo', title: 'The classic plan of the facial nerve',
      file: 'Gray788.png',
      caption: `<p>Find the <b>geniculate ganglion</b> and follow the greater petrosal nerve forwards to the pterygopalatine (sphenopalatine) ganglion. Then find the <b>chorda tympani</b> dropping down to join the lingual nerve. Every connection in the lesion table is drawn here.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Diagram of the facial and intermediate nerves and their communications with other nerves' },

    { t: 'facts', title: 'Facial nerve one-liners',
      items: [
        'The <mark>nervus intermedius (nerve of Wrisberg)</mark> carries taste, secretomotor and a little skin sensation (concha of the auricle).',
        'The upper part of the motor nucleus (forehead) gets <b>bilateral</b> corticonuclear fibres. The lower part gets only <b>contralateral</b> fibres. So a UMN lesion spares the forehead.',
        'Greater petrosal (parasympathetic) + deep petrosal (sympathetic, from the internal carotid plexus) = <mark>nerve of the pterygoid canal (Vidian nerve)</mark>.',
        'Chorda tympani carries taste from the anterior two thirds <b>except the vallate papillae</b>, which belong to IX.',
        'The facial nerve is the nerve of the <b>second pharyngeal arch</b>: muscles of facial expression, stapedius, stylohyoid, posterior belly of digastric.',
        'Blood supply: labyrinthine artery in the meatus, superficial petrosal branch of the middle meningeal at the ganglion, stylomastoid branch of the posterior auricular in the mastoid segment.',
        'Order of terminal branches from above down: Temporal, Zygomatic, Buccal, Marginal mandibular, Cervical.',
        'Buccinator is supplied by the buccal branch of VII. The buccal nerve of V3 is purely sensory.'
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'A patient cannot smile on the left but wrinkles both sides of the forehead normally. Where is the lesion?',
      a: 'Right-sided upper motor neuron lesion (cortex or internal capsule). The forehead part of the facial nucleus receives fibres from both hemispheres, so it is spared. In an LMN lesion such as Bell palsy the whole half of the face, forehead included, is paralysed on the same side.' },

    { t: 'fig', title: 'Four ganglia, one wiring plan',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Four parasympathetic ganglia, one wiring plan</text>
<text x="20" y="50" class="t-s t-soft">BRAINSTEM NUCLEUS</text><text x="256" y="50" text-anchor="middle" class="t-s t-soft">PREGANGLIONIC ROUTE</text><text x="467" y="50" text-anchor="middle" class="t-s t-soft">POSTGANGLIONIC</text><text x="622" y="50" text-anchor="middle" class="t-s t-soft">TARGET</text>
<g data-hs="cil" transform="translate(0,104)"><rect x="16" y="-22" width="150" height="44" rx="8" class="f-e k-ink w2"/><text x="91" y="-3" text-anchor="middle" class="lbl t-s">Edinger-Westphal</text><text x="91" y="12" text-anchor="middle" class="lbl t-s">nucleus (III)</text><path d="M166 0 H346" class="f-none k-nerve w4"/><text x="256" y="-8" text-anchor="middle" class="lbl t-s">III, nerve to inferior oblique</text><circle cx="370" cy="0" r="24" class="f-nerve k-ink w2"/><text x="370" y="-30" text-anchor="middle" class="lbl t-b">Ciliary</text><text x="370" y="48" text-anchor="middle" class="lbl t-s">sits on nasociliary n. (V1)</text><path d="M394 0 H540" class="f-none k-nerve w3 dash"/><text x="467" y="-8" text-anchor="middle" class="lbl t-s">short ciliary nerves</text><rect x="540" y="-22" width="164" height="44" rx="8" class="f-d k-ink w2"/><text x="622" y="-3" text-anchor="middle" class="t-s">Sphincter pupillae,</text><text x="622" y="12" text-anchor="middle" class="t-s">ciliaris</text></g>
<g data-hs="ppg" transform="translate(0,208)"><rect x="16" y="-22" width="150" height="44" rx="8" class="f-e k-ink w2"/><text x="91" y="-3" text-anchor="middle" class="lbl t-s">Lacrimatory, superior</text><text x="91" y="12" text-anchor="middle" class="lbl t-s">salivatory (VII)</text><path d="M166 0 H346" class="f-none k-nerve w4"/><text x="256" y="-8" text-anchor="middle" class="lbl t-s">greater petrosal, Vidian n.</text><circle cx="370" cy="0" r="24" class="f-nerve k-ink w2"/><text x="370" y="-30" text-anchor="middle" class="lbl t-b">Pterygopalatine</text><text x="370" y="48" text-anchor="middle" class="lbl t-s">hangs from maxillary n. (V2)</text><path d="M394 0 H540" class="f-none k-nerve w3 dash"/><text x="467" y="-8" text-anchor="middle" class="lbl t-s">with branches of V2</text><rect x="540" y="-22" width="164" height="44" rx="8" class="f-d k-ink w2"/><text x="622" y="-3" text-anchor="middle" class="t-s">Lacrimal, nasal and</text><text x="622" y="12" text-anchor="middle" class="t-s">palatal glands</text></g>
<g data-hs="smg" transform="translate(0,312)"><rect x="16" y="-22" width="150" height="44" rx="8" class="f-e k-ink w2"/><text x="91" y="-3" text-anchor="middle" class="lbl t-s">Superior salivatory</text><text x="91" y="12" text-anchor="middle" class="lbl t-s">nucleus (VII)</text><path d="M166 0 H346" class="f-none k-nerve w4"/><text x="256" y="-8" text-anchor="middle" class="lbl t-s">chorda tympani, lingual n.</text><circle cx="370" cy="0" r="24" class="f-nerve k-ink w2"/><text x="370" y="-30" text-anchor="middle" class="lbl t-b">Submandibular</text><text x="370" y="48" text-anchor="middle" class="lbl t-s">hangs from lingual n. (V3)</text><path d="M394 0 H540" class="f-none k-nerve w3 dash"/><text x="467" y="-8" text-anchor="middle" class="lbl t-s">direct twigs, lingual n.</text><rect x="540" y="-22" width="164" height="44" rx="8" class="f-d k-ink w2"/><text x="622" y="-3" text-anchor="middle" class="t-s">Submandibular and</text><text x="622" y="12" text-anchor="middle" class="t-s">sublingual glands</text></g>
<g data-hs="otic" transform="translate(0,416)"><rect x="16" y="-22" width="150" height="44" rx="8" class="f-e k-ink w2"/><text x="91" y="-3" text-anchor="middle" class="lbl t-s">Inferior salivatory</text><text x="91" y="12" text-anchor="middle" class="lbl t-s">nucleus (IX)</text><path d="M166 0 H346" class="f-none k-nerve w4"/><text x="256" y="-8" text-anchor="middle" class="lbl t-s">tympanic n., lesser petrosal</text><circle cx="370" cy="0" r="24" class="f-nerve k-ink w2"/><text x="370" y="-30" text-anchor="middle" class="lbl t-b">Otic</text><text x="370" y="48" text-anchor="middle" class="lbl t-s">medial to mandibular n. (V3)</text><path d="M394 0 H540" class="f-none k-nerve w3 dash"/><text x="467" y="-8" text-anchor="middle" class="lbl t-s">auriculotemporal n.</text><rect x="540" y="-22" width="164" height="44" rx="8" class="f-d k-ink w2"/><text x="622" y="4" text-anchor="middle" class="t-s">Parotid gland</text></g>
<g data-hs="symp"><path d="M345 140 L357 126 M345 244 L357 230 M345 348 L357 334 M345 452 L357 438" class="f-none k-art w4 rnd"/><path d="M40 490 H82" class="f-none k-art w4 rnd"/><text x="90" y="494" class="lbl">Sympathetic root</text><text x="90" y="510" class="t-s t-soft">from the plexus on a nearby artery, no relay</text></g>
<g data-hs="sens"><path d="M395 140 L383 126 M395 244 L383 230 M395 348 L383 334 M395 452 L383 438" class="f-none k-B w4 rnd"/><path d="M400 490 H442" class="f-none k-B w4 rnd"/><text x="450" y="494" class="lbl">Sensory root</text><text x="450" y="510" class="t-s t-soft">trigeminal fibres, no relay</text></g>
</svg>`,
      hotspots: [
        { id: 'cil', label: 'Ciliary ganglion', text: 'Near the orbital apex between the optic nerve and lateral rectus. Topographically on the nasociliary nerve, functionally oculomotor. Edinger-Westphal fibres relay here and reach sphincter pupillae and ciliaris in the short ciliary nerves.' },
        { id: 'ppg', label: 'Pterygopalatine ganglion', text: 'The largest of the four, in the pterygopalatine fossa, hanging from the maxillary nerve. Functionally facial. Secretomotor to the lacrimal gland (via zygomatic then lacrimal nerve) and to nasal, palatal and pharyngeal glands.' },
        { id: 'smg', label: 'Submandibular ganglion', text: 'On hyoglossus, hanging from the lingual nerve by two roots. Functionally facial through the chorda tympani. Supplies the submandibular and sublingual glands.' },
        { id: 'otic', label: 'Otic ganglion', text: 'Just below the foramen ovale, medial to the mandibular nerve and lateral to tensor veli palatini. Functionally glossopharyngeal: tympanic nerve, tympanic plexus, lesser petrosal nerve, relay, then auriculotemporal nerve to the parotid.' },
        { id: 'symp', label: 'Sympathetic root', text: 'Postganglionic fibres from the superior cervical ganglion pass straight through. Sources: internal carotid plexus (ciliary), deep petrosal nerve (pterygopalatine), plexus on the facial artery (submandibular), plexus on the middle meningeal artery (otic).' },
        { id: 'sens', label: 'Sensory root', text: 'Trigeminal fibres pass through without relay: nasociliary (ciliary), two ganglionic branches of maxillary (pterygopalatine), lingual (submandibular), auriculotemporal (otic).' }
      ],
      caption: 'Comparison chart of the four ganglia. Notice that only the parasympathetic wire (solid yellow) relays in the ganglion, and that each ganglion hangs from a trigeminal branch that is not its functional parent.' },

    { t: 'facts', title: 'Ganglia: what the examiner asks',
      items: [
        'Every ganglion is <b>topographically trigeminal</b> but functionally III, VII, VII and IX in that order.',
        'All glands of the head and neck get their secretomotor supply from <mark>VII, except the parotid (IX)</mark>.',
        'The pterygopalatine ganglion is the <b>largest</b> parasympathetic ganglion and is called the ganglion of hay fever.',
        'The otic ganglion has an extra <b>motor root</b>: the nerve to medial pterygoid passes through it to supply tensor tympani and tensor veli palatini.',
        'The lesser petrosal nerve leaves the skull through the <b>foramen ovale</b> (or the canaliculus innominatus when present).',
        'Sympathetic fibres to the dilator pupillae mostly bypass the ciliary ganglion and travel in the <b>long ciliary nerves</b>.'
      ] },

    { t: 'facts', title: 'Pharynx and tonsil basics',
      items: [
        'The pharynx is a muscular tube about 12 to 14 cm long from the <b>base of the skull to the lower border of the cricoid (C6)</b>, where it becomes the oesophagus.',
        'Three parts: nasopharynx (ciliated columnar, respiratory epithelium), oropharynx and laryngopharynx (stratified squamous non-keratinised).',
        'The auditory tube opens on the lateral wall of the nasopharynx <mark>about 1.25 cm behind the inferior concha</mark>. Its cartilage raises the tubal elevation.',
        'Behind the tubal elevation lies the pharyngeal recess, the <mark>fossa of Rosenmuller</mark>, the commonest site of nasopharyngeal carcinoma.',
        'Waldeyer ring: nasopharyngeal tonsil (adenoids), tubal tonsils, palatine tonsils and lingual tonsil.',
        'Palatine tonsil bed: pharyngobasilar fascia, <b>superior constrictor</b>, buccopharyngeal fascia. Styloglossus and the glossopharyngeal nerve lie deep to it below.',
        'Main artery of the tonsil: <mark>tonsillar branch of the facial artery</mark>. Bleeding after tonsillectomy usually comes from the <b>paratonsillar (external palatine) vein</b>.',
        'Tonsil nerves: glossopharyngeal and lesser palatine. Pain is referred to the ear through the <b>tympanic branch of IX</b>. Lymph drains to the jugulodigastric node.',
        'The <b>piriform fossa</b> lies on each side of the laryngeal inlet. The internal laryngeal nerve runs under its mucosa, and fish bones lodge here.'
      ] },

    { t: 'fig', title: 'Pharynx from behind: the four gaps',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Pharynx from behind: three constrictors, four gaps</text>
<rect x="140" y="50" width="300" height="18" class="f-bone k-bone w2"/>
<text x="290" y="45" text-anchor="middle" class="t-s t-soft">base of skull</text>
<g data-hs="g1"><path d="M150 68 L290 68 Q240 75 180 110 Z" class="f-a k-ink w1"/><path d="M430 68 L290 68 Q340 75 400 110 Z" class="f-a k-ink w1"/><circle cx="388" cy="86" r="11" class="f-white k-ink w2"/><text x="388" y="91" text-anchor="middle" class="t-b">1</text><path d="M399 86 H464" class="lead"/><text x="470" y="84" class="lbl">Sinus of Morgagni</text><text x="470" y="100" class="lbl t-s">auditory tube, levator veli palatini,</text><text x="470" y="114" class="lbl t-s">ascending palatine artery</text></g>
<g data-hs="sup"><path d="M290 68 Q240 75 180 110 L190 205 Q290 225 390 205 L400 110 Q340 75 290 68 Z" class="f-muscle k-ink w2"/><path d="M152 146 L190 150" class="lead"/><text x="8" y="150" class="lbl">Superior constrictor</text></g>
<g data-hs="mid"><path d="M190 235 Q240 180 290 170 Q340 180 390 235 Q340 290 290 310 Q240 290 190 235 Z" class="f-muscle2 k-ink w2"/><ellipse cx="182" cy="235" rx="10" ry="6" class="f-bone k-ink w1"/><ellipse cx="398" cy="235" rx="10" ry="6" class="f-bone k-ink w1"/><path d="M140 232 L172 235" class="lead"/><text x="8" y="236" class="lbl">Middle constrictor</text><text x="8" y="252" class="lbl t-s">from the hyoid horns</text></g>
<g data-hs="inf"><path d="M185 300 Q240 255 290 245 Q340 255 395 300 L385 420 Q290 440 195 420 Z" class="f-muscle k-ink w2"/><path d="M146 336 L190 340" class="lead"/><text x="8" y="340" class="lbl">Inferior constrictor</text><text x="8" y="356" class="lbl t-s">thyropharyngeus (oblique)</text></g>
<g data-hs="crico"><path d="M196 398 Q290 414 384 398 L385 424 Q290 442 195 424 Z" class="f-muscle2 k-ink w2"/><path d="M126 412 L196 412" class="lead"/><text x="8" y="416" class="lbl">Cricopharyngeus</text><text x="8" y="432" class="lbl t-s">horizontal sphincter</text></g>
<path d="M290 70 V394" class="f-none k-soft w2 dash"/>
<rect x="240" y="438" width="100" height="70" rx="12" class="f-organ k-ink w2"/><text x="290" y="478" text-anchor="middle" class="t-s">oesophagus</text>
<g data-hs="kill"><ellipse cx="290" cy="394" rx="17" ry="9" class="f-A k-ink w2"/><path d="M307 392 L464 376" class="lead"/><text x="470" y="374" class="lbl">Killian's dehiscence</text><text x="470" y="390" class="lbl t-s">weak spot: Zenker's diverticulum</text></g>
<g data-hs="g2"><circle cx="410" cy="220" r="11" class="f-white k-ink w2"/><text x="410" y="225" text-anchor="middle" class="t-b">2</text><path d="M421 218 L464 196" class="lead"/><text x="470" y="194" class="lbl">Superior to middle gap</text><text x="470" y="210" class="lbl t-s">stylopharyngeus, glossopharyngeal n.,</text><text x="470" y="224" class="lbl t-s">stylohyoid ligament</text></g>
<g data-hs="g3"><circle cx="410" cy="272" r="11" class="f-white k-ink w2"/><text x="410" y="277" text-anchor="middle" class="t-b">3</text><path d="M421 274 L464 284" class="lead"/><text x="470" y="282" class="lbl">Middle to inferior gap</text><text x="470" y="298" class="lbl t-s">internal laryngeal nerve,</text><text x="470" y="312" class="lbl t-s">superior laryngeal vessels</text></g>
<g data-hs="g4"><circle cx="402" cy="442" r="11" class="f-white k-ink w2"/><text x="402" y="447" text-anchor="middle" class="t-b">4</text><path d="M413 444 L464 452" class="lead"/><text x="470" y="450" class="lbl">Below inferior constrictor</text><text x="470" y="466" class="lbl t-s">recurrent laryngeal nerve,</text><text x="470" y="480" class="lbl t-s">inferior laryngeal vessels</text></g>
</svg>`,
      hotspots: [
        { id: 'g1', label: 'Sinus of Morgagni', text: 'Gap between the skull base and the upper border of the superior constrictor, closed by pharyngobasilar fascia. PALE: Palatine branch of ascending pharyngeal artery, Ascending palatine artery, Levator veli palatini, Eustachian (auditory) tube.' },
        { id: 'sup', label: 'Superior constrictor', text: 'From the pterygoid hamulus, pterygomandibular raphe and mandible to the pharyngeal raphe and tubercle. Forms the bed of the tonsil. Its upper fibres with palatopharyngeus raise Passavant ridge.' },
        { id: 'mid', label: 'Middle constrictor', text: 'Fans out from the greater and lesser horns of the hyoid and the stylohyoid ligament. The pharyngeal plexus lies on its outer surface.' },
        { id: 'inf', label: 'Inferior constrictor (thyropharyngeus)', text: 'Oblique upper part from the thyroid lamina. It is propulsive. Each constrictor overlaps the one above from outside, like stacked flower pots.' },
        { id: 'crico', label: 'Cricopharyngeus', text: 'Horizontal lower part from the cricoid. It is the upper oesophageal sphincter, at C6, about 15 cm from the incisors.' },
        { id: 'kill', label: 'Killian dehiscence', text: 'Weak area in the posterior midline between thyropharyngeus and cricopharyngeus. Mucosa bulges through it as a pharyngeal pouch (Zenker diverticulum), a pulsion diverticulum.' },
        { id: 'g2', label: 'Between superior and middle', text: 'Stylopharyngeus slips in here with the glossopharyngeal nerve, which curls around it. The stylohyoid ligament also passes.' },
        { id: 'g3', label: 'Between middle and inferior', text: 'The internal laryngeal nerve and superior laryngeal vessels pierce the thyrohyoid membrane here to reach the piriform fossa.' },
        { id: 'g4', label: 'Below the inferior constrictor', text: 'The recurrent laryngeal nerve and inferior laryngeal vessels pass up under the lower border, just behind the cricothyroid joint.' }
      ],
      caption: 'Posterior view of the pharynx with the gaps numbered on the right. Notice that each lower constrictor overlaps the one above, and the gaps are at the sides.' },

    { t: 'table', title: 'Soft palate: five muscles, one exception',
      head: ['Muscle', 'Main action', 'Nerve'],
      rows: [
        ['Tensor veli palatini', 'Tightens the palate, opens the auditory tube', 'V3 (nerve to medial pterygoid)'],
        ['Levator veli palatini', 'Lifts the palate, shuts off the nasopharynx', 'Pharyngeal plexus'],
        ['Palatoglossus', 'Closes the oropharyngeal isthmus', 'Pharyngeal plexus'],
        ['Palatopharyngeus', 'Lifts pharynx and larynx, forms Passavant ridge', 'Pharyngeal plexus'],
        ['Musculus uvulae', 'Shortens and lifts the uvula', 'Pharyngeal plexus'],
        ['Stylopharyngeus (pharynx)', 'Lifts the pharynx in swallowing', 'IX, the pharyngeal exception']
      ] },

    { t: 'photo', title: 'A real larynx seen from above',
      file: 'Larynx endo 2.jpg',
      caption: `<p>A real endoscopic view looking down on the laryngeal inlet. Find the two pale <b>vocal cords</b> forming a V, with the dark airway between them: that gap is the rima glottidis. The recess beside the larynx is the <b>piriform fossa</b>, where the internal laryngeal nerve lies and where fish bones lodge.</p>`,
      credit: 'Samir, Wikimedia Commons, CC BY-SA 3.0',
      alt: 'Endoscopic photograph of the larynx from above showing the vocal cords and piriform fossa' },

    { t: 'fig', title: 'Larynx from above: who moves the cords',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">Larynx from above: who moves the cords</text>
<text x="240" y="58" text-anchor="middle" class="t-s t-soft">ANTERIOR</text><text x="240" y="440" text-anchor="middle" class="t-s t-soft">POSTERIOR</text>
<ellipse cx="240" cy="285" rx="80" ry="80" class="f-bone2 k-ink w2"/><ellipse cx="240" cy="276" rx="56" ry="58" class="f-white k-ink w1"/>
<text x="318" y="356" class="t-s t-soft">cricoid ring</text>
<path d="M240 72 L128 262 L146 270 L240 108 L334 270 L352 262 Z" class="f-bone k-ink w2"/>
<text x="288" y="128" class="t-s t-soft">thyroid lamina</text>
<polygon points="240,114 226,282 254,282" class="f-b k-none"/>
<g data-hs="lca"><polygon points="166,246 178,240 202,292 194,300" class="f-muscle2 k-ink w1"/><polygon points="314,246 302,240 278,292 286,300" class="f-muscle2 k-ink w1"/><path d="M112 272 L172 256" class="lead"/><text x="8" y="270" class="lbl">Lateral</text><text x="8" y="286" class="lbl">cricoarytenoid</text><text x="8" y="302" class="t-s t-soft">adducts</text></g>
<g data-hs="pca"><polygon points="196,302 206,310 238,358 222,362" class="f-muscle k-ink w1"/><polygon points="284,302 274,310 242,358 258,362" class="f-muscle k-ink w1"/><path d="M186 384 L226 352" class="lead"/><text x="8" y="388" class="lbl">Posterior cricoarytenoid</text><text x="8" y="404" class="t-s t-soft">the ONLY abductor</text></g>
<g data-hs="voc"><path d="M232 120 L204 290 M248 120 L276 290" class="f-none k-muscle w8 rnd"/><path d="M122 190 L218 196" class="lead"/><text x="8" y="186" class="lbl">Thyroarytenoid</text><text x="8" y="202" class="lbl">and vocalis</text><text x="8" y="218" class="t-s t-soft">relax the cord</text></g>
<g data-hs="cord"><path d="M240 112 L224 284 M240 112 L256 284" class="f-none k-A w6 rnd"/><path d="M250 204 L354 204" class="lead"/><text x="358" y="208" class="lbl">Vocal cord</text><text x="358" y="224" class="t-s t-soft">stratified squamous</text></g>
<polygon points="224,280 232,300 210,310 196,300 208,288" class="f-bone k-ink w2"/><polygon points="256,280 248,300 270,310 284,300 272,288" class="f-bone k-ink w2"/>
<text x="366" y="290" class="t-s t-soft">arytenoid</text><path d="M362 286 L282 296" class="lead"/>
<g data-hs="ta"><rect x="222" y="304" width="36" height="12" class="f-muscle2 k-ink w1"/><path d="M300 394 L250 316" class="lead"/><text x="300" y="408" class="lbl">Transverse arytenoid</text><text x="300" y="424" class="t-s t-soft">adducts, closes the back</text></g>
<rect x="484" y="50" width="226" height="340" rx="12" class="f-none k-soft w1"/>
<text x="492" y="74" class="t-b">Side view: the tensor</text><text x="492" y="92" class="t-s t-soft">front is to the left</text>
<polygon points="520,120 620,110 650,130 650,232 560,242 520,196" class="f-bone k-ink w2"/><text x="572" y="150" class="t-s t-soft">thyroid</text>
<path d="M535 264 L535 292 L668 292 L668 215 L640 215 L625 258 Z" class="f-bone2 k-ink w2"/><text x="566" y="284" class="t-s t-soft">cricoid</text>
<polygon points="640,215 664,215 655,188" class="f-bone k-ink w2"/>
<path d="M532 184 L643 205" class="f-none k-A w3 dash"/>
<path d="M506 150 Q494 200 508 244" class="f-none k-ink w2"/><polygon points="508,252 500,238 514,238" class="f-ink k-none"/>
<g data-hs="ct"><polygon points="540,262 585,260 642,234 596,240" class="f-muscle k-ink w2"/><path d="M560 322 L590 254" class="lead"/><text x="492" y="338" class="lbl">Cricothyroid</text><text x="492" y="354" class="t-s t-soft">the ONLY tensor, tilts the</text><text x="492" y="368" class="t-s t-soft">thyroid forwards</text></g>
<g data-hs="iln"><path d="M20 472 H66" class="f-none k-nerve w6 rnd"/><text x="76" y="470" class="lbl">Internal laryngeal nerve</text><text x="76" y="486" class="t-s t-soft">sensation above the cords</text></g>
<g data-hs="eln"><path d="M270 472 H316" class="f-none k-nerve w6 rnd"/><text x="326" y="470" class="lbl">External laryngeal</text><text x="326" y="486" class="t-s t-soft">cricothyroid only</text></g>
<g data-hs="rln"><path d="M478 472 H524" class="f-none k-nerve w6 rnd"/><text x="534" y="470" class="lbl">Recurrent laryngeal</text><text x="534" y="486" class="t-s t-soft">below cords, all other</text><text x="534" y="500" class="t-s t-soft">muscles</text></g>
</svg>`,
      hotspots: [
        { id: 'pca', label: 'Posterior cricoarytenoid', text: 'From the back of the cricoid lamina to the muscular process of the arytenoid. It swings the vocal process outwards. The only abductor, hence the safety muscle of the larynx. Recurrent laryngeal nerve.' },
        { id: 'lca', label: 'Lateral cricoarytenoid', text: 'From the cricoid arch to the muscular process. Pulls it forwards, so the vocal process swings in: adduction. Recurrent laryngeal nerve.' },
        { id: 'ta', label: 'Transverse arytenoid', text: 'The only unpaired intrinsic muscle. Pulls the two arytenoids together and closes the posterior (intercartilaginous) part of the glottis. Recurrent laryngeal nerve.' },
        { id: 'voc', label: 'Thyroarytenoid and vocalis', text: 'Run beside the vocal ligament from the thyroid angle to the arytenoid. They shorten and relax the cord. Vocalis adjusts fine tension. Recurrent laryngeal nerve.' },
        { id: 'cord', label: 'Vocal cord (fold)', text: 'Vocal ligament, the free upper edge of the conus elasticus, covered by stratified squamous epithelium. It has almost no lymphatics and no submucosa (Reinke space), so it is a lymphatic watershed.' },
        { id: 'ct', label: 'Cricothyroid', text: 'The only intrinsic muscle on the outside of the larynx. Tilts the thyroid forwards on the cricoid, lengthening and tensing the cords. The only muscle supplied by the external laryngeal nerve. Fourth arch.' },
        { id: 'iln', label: 'Internal laryngeal nerve', text: 'Branch of the superior laryngeal nerve (4th arch). Pierces the thyrohyoid membrane. Sensory to the larynx above the vocal cords and to the piriform fossa. Afferent limb of the cough reflex.' },
        { id: 'eln', label: 'External laryngeal nerve', text: 'Runs with the superior thyroid artery, close to it near the upper pole of the thyroid. Supplies cricothyroid (and part of the inferior constrictor). Injury lowers the pitch and tires the voice.' },
        { id: 'rln', label: 'Recurrent laryngeal nerve', text: 'Nerve of the 6th arch. Sensory below the cords and motor to every intrinsic muscle except cricothyroid. Left hooks under the arch of the aorta, right under the subclavian artery.' }
      ],
      caption: 'Superior view of the glottis with a side-view inset for cricothyroid. Notice that every muscle here acts by moving the arytenoid, except cricothyroid, which moves the thyroid cartilage.' },

    { t: 'table', title: 'Vocal cord position in nerve palsies',
      head: ['Nerve lost', 'Cord position', 'Voice and airway'],
      rows: [
        ['External laryngeal (one side)', 'Normal position, slack and wavy', 'Weak voice, cannot reach high pitch'],
        ['Recurrent laryngeal, one side', 'Median or paramedian', 'Hoarse at first, later compensated'],
        ['Recurrent laryngeal, both sides', 'Both median or paramedian', 'Voice fair, but stridor and dyspnoea'],
        ['Superior + recurrent, one side', 'Cadaveric (intermediate)', 'Hoarse, aspiration'],
        ['Superior + recurrent, both sides', 'Both cadaveric', 'Aphonia, aspiration, no cough']
      ] },

    { t: 'facts', title: 'Larynx one-liners',
      items: [
        'The adult larynx lies opposite <b>C3 to C6</b>. It is higher in children.',
        'Cartilages: three unpaired (thyroid, cricoid, epiglottis) and three paired (arytenoid, corniculate, cuneiform). The <b>cricoid is the only complete ring</b>.',
        '<mark>Hyaline</mark>: thyroid, cricoid and most of the arytenoid (they can ossify). <mark>Elastic</mark>: epiglottis, corniculate, cuneiform and the apex and vocal process of the arytenoid.',
        'Quadrangular membrane: its lower free edge is the <b>vestibular ligament</b> (false cord). Conus elasticus: its upper free edge is the <b>vocal ligament</b> (true cord).',
        'Cavity from above down: vestibule, ventricle (sinus) between the false and true cords, infraglottic cavity. The <b>saccule</b> off the ventricle lubricates the cords: the oil can of the larynx.',
        '<b>Rima glottidis</b> is the narrowest part of the adult larynx. In a child the narrowest part is the subglottis at the cricoid.',
        'Lymph above the cords drains to upper deep cervical nodes. Below, to prelaryngeal, pretracheal and lower deep cervical nodes. The cords themselves are the watershed.',
        '<mark>Semon law</mark>: in a progressive recurrent laryngeal lesion the abductors fail before the adductors, so the cord first lies near the midline.',
        'Emergency airway: <b>cricothyrotomy</b> goes through the median cricothyroid ligament. Tracheostomy is made at the 2nd and 3rd tracheal rings.',
        'Arteries: superior laryngeal (from superior thyroid) with the internal laryngeal nerve. Inferior laryngeal (from inferior thyroid) with the recurrent laryngeal nerve.'
      ] },

    { t: 'table', title: 'Tongue: nerve supply by region',
      head: ['Region', 'General sensation', 'Taste', 'Arch'],
      rows: [
        ['Anterior two thirds', 'Lingual nerve (V3)', 'Chorda tympani (VII)', '1st'],
        ['Vallate papillae', 'Glossopharyngeal (IX)', 'Glossopharyngeal (IX)', '3rd'],
        ['Posterior one third', 'Glossopharyngeal (IX)', 'Glossopharyngeal (IX)', '3rd'],
        ['Posterior-most part, vallecula', 'Internal laryngeal (X)', 'Internal laryngeal (X)', '4th'],
        ['All muscles', 'Motor: hypoglossal (XII)', 'Except palatoglossus: pharyngeal plexus', 'Occipital myotomes']
      ] },

    { t: 'facts', title: 'Tongue one-liners',
      items: [
        'Papillae: <b>filiform</b> (most numerous, keratinised, no taste buds), <b>fungiform</b> (tip and edges), <b>circumvallate</b> (8 to 12, just in front of the sulcus terminalis, with serous glands of von Ebner), <b>foliate</b> (posterolateral, rudimentary).',
        'The V-shaped <b>sulcus terminalis</b> separates the anterior two thirds from the posterior third. Its apex is the <mark>foramen caecum</mark>, where the thyroid began its descent.',
        'Intrinsic muscles (superior and inferior longitudinal, transverse, vertical) change shape. Extrinsic muscles (genioglossus, hyoglossus, styloglossus, palatoglossus) change position.',
        '<mark>Genioglossus</mark> protrudes the tongue and stops it falling back: the safety muscle of the tongue.',
        'LMN lesion of XII: on protrusion the tongue <b>deviates to the side of the lesion</b>, with wasting and fasciculation on that side.',
        'Lymph: tip to <b>submental</b> nodes of both sides. Sides of the anterior two thirds to <b>submandibular</b> nodes. Posterior third to upper deep cervical nodes of <b>both sides</b>. All finally reach the <mark>jugulo-omohyoid</mark> node.',
        'Lymph from the central part and posterior third crosses the midline, so a tumour there can spread to both sides of the neck.',
        'Lingual artery: three parts by <b>hyoglossus</b>. The second part lies deep to the muscle. The lingual nerve, submandibular duct and hypoglossal nerve lie superficial to it. The third part is the deep artery of the tongue.',
        'Palate: greater palatine artery and nerve to the hard palate, lesser palatine vessels and nerves to the soft palate. Soft palate taste travels in the lesser palatine and greater petrosal nerves.'
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'You ask a patient with a left vagus lesion to say "aah". Which way does the uvula move, and why?',
      a: 'To the right, away from the lesion. Levator veli palatini (pharyngeal plexus, vagus) works only on the healthy right side and pulls the palate and uvula towards it. The left palatal arch hangs lower and does not rise. Compare the tongue, which deviates towards the side of an LMN hypoglossal lesion because the healthy genioglossus pushes it across.' },

    { t: 'clinical', title: 'Clinical correlates',
      items: [
        { h: 'Bell palsy', p: 'Idiopathic LMN facial palsy from oedema of the nerve in the narrow labyrinthine part of the facial canal. Whole half of the face is weak, the eye cannot close, and the eyeball rolls up on attempted closure (Bell phenomenon).' },
        { h: 'Crocodile tears', p: 'After a lesion at or above the geniculate ganglion, regenerating salivary fibres stray into the greater petrosal nerve and reach the lacrimal gland. The patient weeps while eating.' },
        { h: 'Ramsay Hunt syndrome', p: 'Herpes zoster of the geniculate ganglion. LMN facial palsy with ear pain and vesicles on the concha and external meatus, the small skin area supplied by the nervus intermedius.' },
        { h: 'Thyroid surgery and the voice', p: 'The external laryngeal nerve is at risk when the superior thyroid artery is tied (ligate close to the gland). The recurrent laryngeal nerve is at risk near the inferior thyroid artery (ligate away from the gland).' }
      ] }
  ],
  cards: [
    { q: 'First branch of the facial nerve, and where does it arise?', a: 'Greater petrosal nerve, from the geniculate ganglion.' },
    { q: 'Which two nerves form the nerve of the pterygoid canal?', a: 'Greater petrosal (parasympathetic) and deep petrosal (sympathetic).' },
    { q: 'Through which fissure does the chorda tympani leave the middle ear?', a: 'Petrotympanic fissure.' },
    { q: 'Narrowest part of the facial canal?', a: 'Labyrinthine segment.' },
    { q: 'Which salivary gland is not supplied by the facial nerve?', a: 'Parotid: glossopharyngeal nerve through the otic ganglion.' },
    { q: 'Largest parasympathetic ganglion of the head?', a: 'Pterygopalatine ganglion.' },
    { q: 'Commonest site of nasopharyngeal carcinoma?', a: 'Fossa of Rosenmuller (pharyngeal recess).' },
    { q: 'Main artery of the palatine tonsil?', a: 'Tonsillar branch of the facial artery.' },
    { q: 'Which pharyngeal muscle is supplied by the glossopharyngeal nerve?', a: 'Stylopharyngeus.' },
    { q: 'Which palatal muscle is not supplied by the pharyngeal plexus?', a: 'Tensor veli palatini: mandibular nerve.' },
    { q: 'Killian dehiscence lies between which two muscles?', a: 'Thyropharyngeus and cricopharyngeus.' },
    { q: 'Only abductor of the vocal cords?', a: 'Posterior cricoarytenoid.' },
    { q: 'Only laryngeal muscle supplied by the external laryngeal nerve?', a: 'Cricothyroid.' },
    { q: 'Epithelium of the true vocal cords?', a: 'Stratified squamous non-keratinised.' },
    { q: 'Which nerve lies under the mucosa of the piriform fossa?', a: 'Internal laryngeal nerve.' },
    { q: 'Which tongue muscle is not supplied by the hypoglossal nerve?', a: 'Palatoglossus: pharyngeal plexus.' },
    { q: 'Taste from the vallate papillae travels in which nerve?', a: 'Glossopharyngeal nerve.' },
    { q: 'Lymph from the tip of the tongue drains first to which nodes?', a: 'Submental nodes, on both sides.' }
  ],
  quiz: [
    { q: 'A patient has right LMN facial palsy with hyperacusis and loss of taste on the anterior tongue, but lacrimation is normal. The lesion is most likely:',
      opts: ['At the stylomastoid foramen', 'In the tympanic segment, below the geniculate ganglion', 'In the internal acoustic meatus', 'In the parotid gland'], ans: 1,
      why: 'Tears are spared, so the greater petrosal nerve has already left. Stapedius and chorda tympani are lost, so the cut is above both: between the geniculate ganglion and the nerve to stapedius.' },
    { q: 'The chorda tympani carries all of the following EXCEPT:',
      opts: ['Taste from fungiform papillae', 'Preganglionic fibres for the submandibular gland', 'Taste from circumvallate papillae', 'Preganglionic fibres for the sublingual gland'], ans: 2,
      why: 'The vallate papillae lie in front of the sulcus terminalis but are supplied by the glossopharyngeal nerve.' },
    { q: 'Secretomotor fibres to the lacrimal gland relay in the:',
      opts: ['Pterygopalatine ganglion', 'Ciliary ganglion', 'Geniculate ganglion', 'Otic ganglion'], ans: 0,
      why: 'Lacrimatory nucleus, greater petrosal nerve, Vidian nerve, relay in the pterygopalatine ganglion, then zygomatic and lacrimal nerves. The geniculate ganglion is sensory and has no synapses.' },
    { q: 'Which of these correctly pairs a ganglion with its functional (parasympathetic) nerve?',
      opts: ['Ciliary: trigeminal', 'Submandibular: glossopharyngeal', 'Pterygopalatine: maxillary', 'Otic: glossopharyngeal'], ans: 3,
      why: 'The otic ganglion receives the lesser petrosal nerve from IX. The trigeminal branches are only topographical supports. Submandibular and pterygopalatine are facial, ciliary is oculomotor.' },
    { q: 'All of the following pass through the sinus of Morgagni EXCEPT:',
      opts: ['Auditory tube', 'Levator veli palatini', 'Stylopharyngeus', 'Ascending palatine artery'], ans: 2,
      why: 'Stylopharyngeus enters between the superior and middle constrictors with the glossopharyngeal nerve. PALE lists the contents of the sinus of Morgagni.' },
    { q: 'After tonsillectomy a patient complains of pain in the ear with a normal eardrum. The nerve responsible is the:',
      opts: ['Auricular branch of the vagus', 'Glossopharyngeal nerve', 'Auriculotemporal nerve', 'Great auricular nerve'], ans: 1,
      why: 'IX supplies the tonsil and, through its tympanic branch, the middle ear. Pain from the tonsil bed is referred along it.' },
    { q: 'A 70-year-old has regurgitation of undigested food and a gurgling swelling in the neck. The pouch has herniated through:',
      opts: ['The sinus of Morgagni', 'The thyrohyoid membrane', 'The gap between middle and inferior constrictors', 'The gap between thyropharyngeus and cricopharyngeus'], ans: 3,
      why: 'Zenker diverticulum is a pulsion diverticulum through Killian dehiscence, the posterior midline weak spot between the two parts of the inferior constrictor.' },
    { q: 'On saying "aah", the uvula of a patient moves to the right. The lesion is of the:',
      opts: ['Left vagus nerve', 'Right vagus nerve', 'Left mandibular nerve', 'Right glossopharyngeal nerve'], ans: 0,
      why: 'The uvula is pulled to the normal side by the intact levator veli palatini, so it points away from the paralysed (left) side.' },
    { q: 'Which muscle opens the rima glottidis?',
      opts: ['Lateral cricoarytenoid', 'Cricothyroid', 'Posterior cricoarytenoid', 'Transverse arytenoid'], ans: 2,
      why: 'Posterior cricoarytenoid is the only abductor. Lateral cricoarytenoid and transverse arytenoid adduct, and cricothyroid tenses.' },
    { q: 'After thyroidectomy a singer finds her voice weak and she cannot reach high notes. The cords move normally. The nerve injured runs with the:',
      opts: ['Inferior thyroid artery', 'Superior thyroid artery', 'Superior laryngeal artery', 'Thyroidea ima artery'], ans: 1,
      why: 'Loss of cricothyroid (the tensor) follows injury to the external laryngeal nerve, which accompanies the superior thyroid artery. The internal laryngeal nerve runs with the superior laryngeal artery and is sensory.' },
    { q: 'Bilateral complete recurrent laryngeal nerve palsy is dangerous mainly because:',
      opts: ['Both cords lie near the midline and the airway is narrowed', 'Both cords lie fully abducted and food is aspirated', 'The cricothyroid is paralysed', 'Sensation above the cords is lost'], ans: 0,
      why: 'With both abductors lost and cricothyroid still adducting, the cords sit median or paramedian. The voice may be fair but the patient has stridor and may need a tracheostomy.' },
    { q: 'Which laryngeal cartilage is made of elastic cartilage?',
      opts: ['Thyroid', 'Cricoid', 'Body of arytenoid', 'Epiglottis'], ans: 3,
      why: 'Epiglottis, corniculate, cuneiform and the tips of the arytenoid are elastic and do not ossify. Thyroid, cricoid and most of the arytenoid are hyaline.' },
    { q: 'A patient protrudes the tongue and it deviates to the left, with wasting of the left half. The lesion is:',
      opts: ['Right hypoglossal nerve', 'Left hypoglossal nerve', 'Right corticonuclear fibres', 'Left lingual nerve'], ans: 1,
      why: 'In an LMN lesion the healthy right genioglossus pushes the tongue towards the paralysed, wasted side. A UMN lesion gives deviation without wasting.' },
    { q: 'Carcinoma of the tip of the tongue first spreads to the:',
      opts: ['Jugulodigastric nodes of the same side', 'Submandibular nodes of the same side', 'Submental nodes of both sides', 'Retropharyngeal nodes'], ans: 2,
      why: 'The tip drains to the submental nodes bilaterally. The lateral margins drain to the submandibular nodes, and the posterior third to the upper deep cervical nodes.' }
  ]
});
