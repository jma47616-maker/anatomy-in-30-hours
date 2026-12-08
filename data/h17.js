ANAT.lesson({
  id: 'h17',
  hour: 17,
  module: 'upperlimb',
  title: 'Forearm, wrist and the three nerves on their way down',
  hook: 'The forearm is a puppeteer: the muscles sit near the elbow and pull strings that pass under two straps at the wrist. Know the straps and the strings and the wrist is solved.',
  blocks: [
    { t: 'story', title: 'The simple version: a puppeteer and two straps',
      html: `<p>Your fingers are <b>puppets</b>. The muscles that move them are not in the fingers at all; they sit up in the forearm, and long strings (tendons) run down to the hand. That keeps the hand slim and quick.</p>
<p>Loose strings would bowstring every time you bent the wrist, so two <b>straps</b> hold them down: a strong one in front (the flexor retinaculum, roofing the carpal tunnel) and a thinner one behind (the extensor retinaculum, with six little tunnels).</p>
<p>Three electric cables travel with the strings. The <b>median</b> runs down the middle of the front and goes under the front strap. The <b>ulnar</b> runs down the little finger side and goes over it. The <b>radial</b> runs behind and works everything that straightens the wrist and fingers.</p>` },

    { t: 'fig', title: 'Forearm in cross-section: colour shows the nerve',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Mid-forearm cut across: which nerve owns which muscle</text>
<text x="238" y="56" class="t-s t-soft">ANTERIOR</text><text x="270" y="424" class="t-s t-soft">POSTERIOR</text><text x="14" y="239" class="t-s t-soft">lateral</text><text x="578" y="356" class="t-s t-soft">medial</text>
<ellipse cx="320" cy="235" rx="250" ry="165" class="f-skin k-ink w2"/>
<circle cx="230" cy="250" r="30" class="f-bone k-ink w2"/><text x="230" y="254" text-anchor="middle" class="t-s">Radius</text>
<circle cx="415" cy="270" r="28" class="f-bone k-ink w2"/><text x="415" y="274" text-anchor="middle" class="t-s">Ulna</text>
<path d="M260 252 L387 266" class="f-none k-ink w3"/>
<g data-hs="br"><ellipse cx="128" cy="200" rx="36" ry="28" class="f-d k-ink w2"/><text x="128" y="204" text-anchor="middle" class="lbl t-s">BR</text></g>
<g data-hs="sup"><ellipse cx="215" cy="130" rx="38" ry="24" class="f-a k-ink w2"/><text x="215" y="134" text-anchor="middle" class="lbl t-s">FCR</text><ellipse cx="295" cy="98" rx="32" ry="13" class="f-a k-ink w2"/><text x="295" y="102" text-anchor="middle" class="lbl t-s">PL</text></g>
<g data-hs="fds"><ellipse cx="345" cy="144" rx="82" ry="26" class="f-a k-ink w2"/><text x="300" y="148" text-anchor="middle" class="lbl t-s">FDS</text></g>
<g data-hs="fcu"><ellipse cx="485" cy="180" rx="30" ry="42" class="f-b k-ink w2"/><text x="487" y="204" text-anchor="middle" class="lbl t-s">FCU</text></g>
<g data-hs="fpl"><ellipse cx="250" cy="200" rx="36" ry="20" class="f-a k-ink w2"/><text x="250" y="204" text-anchor="middle" class="lbl t-s">FPL</text></g>
<g data-hs="fdp"><path d="M380 188 A62 26 0 0 0 380 240 Z" class="f-a k-ink w2"/><path d="M380 188 A62 26 0 0 1 380 240 Z" class="f-b k-ink w2"/><text x="350" y="218" text-anchor="middle" class="lbl t-s">FDP</text><text x="410" y="218" text-anchor="middle" class="lbl t-s">FDP</text></g>
<g data-hs="ext"><ellipse cx="150" cy="265" rx="38" ry="30" class="f-d k-ink w2"/><text x="150" y="262" text-anchor="middle" class="lbl t-s">ECRL</text><text x="150" y="275" text-anchor="middle" class="lbl t-s">ECRB</text><ellipse cx="295" cy="308" rx="60" ry="13" class="f-d k-ink w2"/><text x="295" y="312" text-anchor="middle" class="lbl t-s">deep extensors</text><ellipse cx="295" cy="355" rx="85" ry="26" class="f-d k-ink w2"/><text x="295" y="359" text-anchor="middle" class="lbl t-s">ED, EDM</text><ellipse cx="422" cy="335" rx="38" ry="24" class="f-d k-ink w2"/><text x="422" y="339" text-anchor="middle" class="lbl t-s">ECU</text></g>
<g data-hs="median"><circle cx="338" cy="181" r="7" class="f-nerve k-ink w2"/><path d="M372 60 L340 173" class="lead"/><text x="350" y="56" class="lbl">Median nerve</text></g>
<g data-hs="ulnar"><circle cx="434" cy="184" r="6" class="f-art k-ink w1"/><circle cx="449" cy="187" r="6" class="f-nerve k-ink w2"/><path d="M583 150 L456 184" class="lead"/><text x="586" y="150" class="lbl t-s">Ulnar nerve</text><text x="586" y="163" class="lbl t-s">and artery</text></g>
<g data-hs="radial"><circle cx="183" cy="166" r="6" class="f-art k-ink w1"/><circle cx="167" cy="172" r="5" class="f-nerve k-ink w2"/><path d="M84 112 L166 166" class="lead"/><text x="14" y="96" class="lbl t-s">Radial artery and</text><text x="14" y="109" class="lbl t-s">superficial radial n.</text></g>
<g data-hs="ain"><circle cx="322" cy="246" r="5" class="f-nerve k-ink w2"/><circle cx="334" cy="248" r="5" class="f-art k-ink w1"/><path d="M583 244 L340 247" class="lead"/><text x="586" y="246" class="lbl t-s">Ant. interosseous</text><text x="586" y="259" class="lbl t-s">nerve and artery</text></g>
<g data-hs="pin"><circle cx="332" cy="282" r="5" class="f-nerve k-ink w2"/><circle cx="346" cy="284" r="5" class="f-art k-ink w1"/><path d="M583 296 L352 284" class="lead"/><text x="586" y="298" class="lbl t-s">Post. interosseous</text><text x="586" y="311" class="lbl t-s">nerve and artery</text></g>
<rect x="586" y="376" width="12" height="12" class="f-a k-ink w1"/><text x="604" y="387" class="t-s">median / AIN</text>
<rect x="586" y="394" width="12" height="12" class="f-b k-ink w1"/><text x="604" y="405" class="t-s">ulnar</text>
<rect x="586" y="412" width="12" height="12" class="f-d k-ink w1"/><text x="604" y="423" class="t-s">radial / PIN</text>
</svg>`,
      hotspots: [
        { id: 'sup', label: 'Flexor carpi radialis and palmaris longus', text: 'Superficial flexors from the common flexor origin on the medial epicondyle, with pronator teres higher up. All supplied by the median nerve. Palmaris longus is often absent.' },
        { id: 'fds', label: 'Flexor digitorum superficialis', text: 'The intermediate layer. Humeroulnar and radial heads with a fibrous arch between them, under which the median nerve and ulnar artery pass. Median nerve. Flexes the proximal interphalangeal joints.' },
        { id: 'fcu', label: 'Flexor carpi ulnaris', text: 'The one superficial flexor supplied by the ulnar nerve. The nerve enters the forearm between its humeral and ulnar heads. Its tendon contains the pisiform.' },
        { id: 'fpl', label: 'Flexor pollicis longus', text: 'Deep flexor arising from the radius. Supplied by the anterior interosseous nerve. Flexes the interphalangeal joint of the thumb.' },
        { id: 'fdp', label: 'Flexor digitorum profundus', text: 'A hybrid muscle: the lateral half (index and middle fingers) is supplied by the anterior interosseous nerve and the medial half (ring and little fingers) by the ulnar nerve. Flexes the distal interphalangeal joints.' },
        { id: 'br', label: 'Brachioradialis', text: 'Belongs to the extensor compartment and is supplied by the radial nerve, yet it flexes the elbow, best in the midprone position. With ECRL and ECRB it forms the mobile wad.' },
        { id: 'ext', label: 'Extensor muscles', text: 'Superficial group: ECRL, ECRB, extensor digitorum, extensor digiti minimi, ECU. Deep group: supinator, abductor pollicis longus, extensor pollicis brevis and longus, extensor indicis. All radial nerve or its posterior interosseous branch.' },
        { id: 'median', label: 'Median nerve', text: 'Runs down the midline stuck to the deep surface of flexor digitorum superficialis, between it and profundus.' },
        { id: 'ulnar', label: 'Ulnar nerve and artery', text: 'Run together on flexor digitorum profundus under cover of flexor carpi ulnaris, the nerve medial to the artery.' },
        { id: 'radial', label: 'Radial artery and superficial radial nerve', text: 'Lie under brachioradialis, the nerve lateral to the artery. The superficial branch is purely sensory.' },
        { id: 'ain', label: 'Anterior interosseous nerve and artery', text: 'Lie on the front of the interosseous membrane between flexor pollicis longus and flexor digitorum profundus. The nerve supplies those two (lateral half of FDP) and pronator quadratus.' },
        { id: 'pin', label: 'Posterior interosseous nerve and artery', text: 'Lie between the superficial and deep extensors. The nerve is the deep branch of the radial after it has pierced supinator; it is motor to the extensors and has no skin supply.' }
      ],
      caption: 'Schematic section through the middle of the forearm, front at the top, radius on the left. Yellow muscles are median, blue are ulnar, green are radial: notice that flexor digitorum profundus is half and half.' },

    { t: 'facts', title: 'Front of the forearm: nerves and arteries',
      items: [
        'Five muscles share the <b>common flexor origin</b> on the medial epicondyle: pronator teres, FCR, palmaris longus, FDS and FCU. FDS lies a little deeper and is often called the intermediate layer.',
        '<mark>All flexors are supplied by the median nerve or its anterior interosseous branch, except FCU and the medial half of FDP</mark>, which are ulnar.',
        '<b>Pronator teres</b> has two heads. The <mark>median nerve passes between them</mark>; the <mark>ulnar artery passes deep to the deep (ulnar) head</mark>. Compression here is the pronator syndrome.',
        '<b>Anterior interosseous nerve</b>: purely motor to <mark>FPL, the lateral half of FDP and pronator quadratus</mark>. Lesion: the tips of thumb and index cannot flex, so the patient <mark>cannot make the "OK" sign</mark>. No sensory loss.',
        '<b>Median nerve at the wrist</b>: lies between the tendons of FCR (lateral) and palmaris longus or FDS (medial), then enters the carpal tunnel. Its palmar cutaneous branch leaves above the wrist.',
        '<b>Ulnar nerve</b>: behind the medial epicondyle, <mark>between the two heads of FCU</mark>, down on FDP, then <mark>superficial to the flexor retinaculum</mark> in Guyon\'s canal, lateral to the pisiform.',
        'In the forearm the ulnar nerve supplies only one and a half muscles: FCU and the medial half of FDP (a hybrid muscle).',
        'The <mark>ulnar artery is the larger terminal branch</mark> of the brachial artery. It gives the <b>common interosseous artery</b> and crosses superficial to the flexor retinaculum.',
        'The <b>radial pulse</b> is felt on the distal radius <mark>lateral to the tendon of FCR</mark>. The <b>Allen test</b> checks that the ulnar artery and palmar arches can supply the hand alone before radial artery puncture.'
      ] },

    { t: 'steps', title: 'The radial nerve from axilla to hand',
      items: [
        { h: 'Origin', p: 'The continuation and largest branch of the posterior cord, C5 to T1. It is the nerve of every extensor in the limb.' },
        { h: 'In the axilla', p: 'Lies behind the axillary artery. Gives branches to the long and medial heads of triceps and the posterior cutaneous nerve of the arm. These leave before the spiral groove.' },
        { h: 'In the spiral groove', p: 'Passes through the lower triangular interval with the profunda brachii artery and runs between the lateral and medial heads of triceps. Gives branches to the lateral and medial heads and anconeus, the lower lateral cutaneous nerve of the arm and the posterior cutaneous nerve of the forearm.' },
        { h: 'Front of the arm', p: 'Pierces the lateral intermuscular septum to lie between brachialis and brachioradialis. Before dividing it supplies brachioradialis, extensor carpi radialis longus and the lateral part of brachialis.' },
        { h: 'Division', p: 'In front of the lateral epicondyle it divides into the superficial branch (sensory) and the deep branch, the posterior interosseous nerve.' },
        { h: 'Posterior interosseous nerve', p: 'Supplies ECRB and supinator, pierces supinator, and then supplies all the remaining extensors. It ends as a pseudoganglion on the back of the wrist in the fourth compartment. No skin supply.' },
        { h: 'Superficial branch', p: 'Runs under brachioradialis lateral to the radial artery, emerges above the wrist, crosses the roof of the snuffbox and supplies the lateral dorsum of the hand and the lateral three and a half digits as far as the distal interphalangeal joints.' }
      ] },

    { t: 'table', title: 'Radial nerve lesions by level',
      head: ['Level', 'Typical cause', 'Motor picture', 'Sensory loss'],
      rows: [
        ['Axilla', 'Crutch palsy', 'Triceps lost as well: no elbow extension, wrist drop, finger drop', 'Back of arm and forearm, lateral dorsum of hand'],
        ['Spiral groove', 'Saturday night palsy, midshaft fracture of humerus, misplaced injection', 'Wrist drop; triceps spared', 'Small area over the first dorsal web space'],
        ['Posterior interosseous nerve', 'Entrapment in supinator, radial head dislocation', 'Finger and thumb drop without wrist drop (ECRL spared); wrist deviates radially on extension', 'None'],
        ['Superficial branch at wrist', 'Tight watch strap or handcuffs', 'None', 'Pain and tingling over lateral dorsum: cheiralgia paraesthetica (Wartenberg syndrome)']
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'Why does a fracture of the shaft of the humerus cause wrist drop but leave elbow extension almost intact?',
      a: 'The branches to the long and medial heads of triceps leave the radial nerve in the axilla, above the spiral groove. A lesion in the groove therefore spares most of triceps but paralyses every extensor of the wrist and fingers below it.' },

    { t: 'photo', title: 'Gray\'s plate: the real cross-section',
      file: 'Gray417.png',
      caption: `<p>A section through the middle of the forearm. Find the two bones and the interosseous membrane first, then the <b>median nerve</b> between the superficial and deep flexors and the <b>ulnar nerve</b> beside its artery on the medial side.</p><p>Compare it with the coloured diagram above: the extensor mass lies behind the membrane and the mobile wad wraps the radial side.</p>`,
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of a transverse section through the middle of the forearm showing muscles, radius, ulna, nerves and vessels' },

    { t: 'fig', title: 'Six tunnels under the extensor retinaculum',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Back of the right wrist cut across: six compartments</text>
<text x="330" y="52" class="t-s t-soft">DORSAL</text><text x="20" y="430" class="t-s t-soft">← lateral (thumb)</text><text x="560" y="430" class="t-s t-soft">medial (little finger) →</text>
<path d="M160 300 Q150 245 195 232 L250 226 L262 206 L278 226 L420 236 Q432 290 420 330 Q290 356 175 334 Z" class="f-bone k-ink w2"/><text x="300" y="320" class="t-s t-soft">Radius</text>
<circle cx="505" cy="302" r="40" class="f-bone k-ink w2"/><text x="492" y="318" class="t-s t-soft">Ulna</text>
<g data-hs="ret"><path d="M104 300 Q100 215 175 178 Q300 150 430 186 Q540 192 548 270" class="f-none k-soft w6 rnd"/><text x="556" y="262" class="lbl t-s">Extensor</text><text x="556" y="275" class="lbl t-s">retinaculum</text></g>
<g data-hs="lister"><circle cx="262" cy="214" r="7" class="f-C k-ink w1"/><path d="M262 222 L262 270" class="lead"/><text x="220" y="284" class="lbl t-s">Lister's tubercle</text></g>
<g data-hs="c1"><rect x="112" y="240" width="46" height="64" rx="12" class="f-csf k-ink w2"/><circle cx="135" cy="258" r="10" class="f-white k-ink w2"/><circle cx="135" cy="286" r="10" class="f-white k-ink w2"/><text x="20" y="232" class="lbl t-b">I: APL, EPB</text></g>
<g data-hs="c2"><rect x="180" y="186" width="66" height="40" rx="12" class="f-csf k-ink w2"/><circle cx="198" cy="206" r="10" class="f-white k-ink w2"/><circle cx="228" cy="206" r="10" class="f-white k-ink w2"/><text x="120" y="140" class="lbl t-b">II: ECRL, ECRB</text></g>
<g data-hs="c3"><rect x="280" y="188" width="34" height="38" rx="12" class="f-csf k-ink w2"/><circle cx="297" cy="207" r="10" class="f-white k-ink w2"/><path d="M288 124 L296 186" class="lead"/><text x="258" y="116" class="lbl t-b">III: EPL</text></g>
<g data-hs="c4"><rect x="326" y="192" width="92" height="44" rx="12" class="f-csf k-ink w2"/><circle cx="342" cy="207" r="8" class="f-white k-ink w2"/><circle cx="362" cy="207" r="8" class="f-white k-ink w2"/><circle cx="382" cy="207" r="8" class="f-white k-ink w2"/><circle cx="402" cy="207" r="8" class="f-white k-ink w2"/><circle cx="350" cy="225" r="6" class="f-white k-ink w2"/><circle cx="388" cy="227" r="4" class="f-nerve k-ink w1"/><circle cx="400" cy="227" r="4" class="f-art k-ink w1"/><text x="334" y="140" class="lbl t-b">IV: ED, EI</text></g>
<g data-hs="c5"><rect x="432" y="206" width="36" height="36" rx="12" class="f-csf k-ink w2"/><circle cx="450" cy="224" r="10" class="f-white k-ink w2"/><text x="428" y="160" class="lbl t-b">V: EDM</text></g>
<g data-hs="c6"><rect x="486" y="226" width="40" height="36" rx="12" class="f-csf k-ink w2"/><circle cx="506" cy="244" r="10" class="f-white k-ink w2"/><text x="540" y="196" class="lbl t-b">VI: ECU</text></g>
<text x="20" y="386" class="t-s t-soft">Muscles per compartment, lateral to medial: 2, 2, 1, 2, 1, 1</text>
<text x="20" y="402" class="t-s t-soft">Yellow and red dots in IV: posterior interosseous nerve and anterior interosseous artery</text>
</svg>`,
      hotspots: [
        { id: 'c1', label: 'Compartment I', text: 'Abductor pollicis longus and extensor pollicis brevis, on the lateral side of the radial styloid. Inflamed in de Quervain tenosynovitis. They form the anterolateral edge of the snuffbox.' },
        { id: 'c2', label: 'Compartment II', text: 'Extensor carpi radialis longus and brevis, lateral to Lister\'s tubercle. They insert on the bases of the second and third metacarpals.' },
        { id: 'c3', label: 'Compartment III', text: 'Extensor pollicis longus alone. It hooks round the medial side of Lister\'s tubercle, which acts as its pulley. It can rupture after a Colles fracture or in rheumatoid arthritis.' },
        { id: 'c4', label: 'Compartment IV', text: 'Extensor digitorum (four tendons) and extensor indicis in one sheath. On its floor lie the end of the posterior interosseous nerve and the anterior interosseous artery.' },
        { id: 'c5', label: 'Compartment V', text: 'Extensor digiti minimi, lying over the inferior radioulnar joint.' },
        { id: 'c6', label: 'Compartment VI', text: 'Extensor carpi ulnaris, in the groove between the head and styloid process of the ulna.' },
        { id: 'lister', label: 'Lister\'s (dorsal) tubercle of the radius', text: 'Palpable bony ridge on the back of the distal radius. It separates compartment II from compartment III and turns the EPL tendon towards the thumb.' },
        { id: 'ret', label: 'Extensor retinaculum', text: 'Runs obliquely from the anterior border of the radius to the triquetral and pisiform. It is not attached to the ulna, so the radius can rotate freely. Septa from it create the six compartments.' }
      ],
      caption: 'Schematic section through the distal radius and ulna with the dorsal surface up. Notice that the single tendon in compartment III sits just medial to Lister\'s tubercle.' },

    { t: 'facts', title: 'Back of the forearm',
      items: [
        'Superficial extensors: brachioradialis, ECRL, ECRB, extensor digitorum, extensor digiti minimi, ECU and anconeus. Four of them share the <b>common extensor origin</b> on the lateral epicondyle.',
        'Deep extensors: supinator, abductor pollicis longus, extensor pollicis brevis, extensor pollicis longus, extensor indicis.',
        '<b>Mobile wad</b>: brachioradialis, ECRL and ECRB.',
        '<mark>Brachioradialis is an extensor-compartment muscle that flexes the elbow</mark>. Radial nerve; inserts at the base of the radial styloid.',
        'Nerve rule: radial nerve itself supplies brachioradialis, ECRL and anconeus; the <b>posterior interosseous nerve</b> supplies all the rest.',
        '<b>de Quervain tenosynovitis</b>: stenosing inflammation of <mark>compartment I (APL and EPB)</mark>. Pain over the radial styloid, reproduced by the <mark>Finkelstein test</mark>: thumb tucked in the fist, wrist pushed towards the ulnar side.',
        'Tennis elbow is at the common extensor origin, chiefly ECRB.'
      ] },

    { t: 'fig', title: 'Anatomical snuffbox',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Right anatomical snuffbox from the lateral side</text>
<text x="20" y="62" class="t-s t-soft">DORSAL</text><text x="20" y="430" class="t-s t-soft">PALMAR   ← proximal</text><text x="590" y="430" class="t-s t-soft">distal (thumb) →</text>
<g data-hs="floor"><path d="M30 160 L170 170 Q215 215 222 262 L160 300 L30 310 Z" class="f-bone k-ink w2"/><ellipse cx="365" cy="240" rx="36" ry="32" class="f-bone k-ink w2"/><path d="M408 215 Q400 240 410 268 L630 256 Q645 240 630 226 Z" class="f-bone k-ink w2"/><text x="58" y="222" class="lbl t-s">Radial styloid</text><text x="338" y="262" class="lbl t-s">Trapezium</text><text x="452" y="252" class="lbl t-s">Base of 1st metacarpal</text></g>
<rect x="648" y="224" width="60" height="32" rx="12" class="f-bone k-ink w2"/>
<g data-hs="scaphoid"><ellipse cx="275" cy="245" rx="42" ry="34" class="f-bone2 k-ink w2"/><text x="250" y="268" class="lbl t-s t-b">Scaphoid</text></g>
<g data-hs="artery"><path d="M250 420 Q262 330 300 270 Q350 215 470 160" class="f-none k-art w6 rnd"/><text x="272" y="412" class="lbl t-art">Radial artery</text></g>
<circle cx="150" cy="142" r="8" class="f-bone k-ink w2"/><text x="96" y="112" class="t-s t-soft">Lister's tubercle</text>
<g data-hs="epl"><path d="M40 128 L150 140 Q300 170 430 200 L700 216" class="f-none k-soft w8 rnd"/><text x="236" y="142" class="lbl t-s">EPL: posteromedial border</text></g>
<g data-hs="aplepb"><path d="M40 330 L200 300 Q330 290 412 268 M40 312 L200 284 Q400 272 650 260" class="f-none k-soft w6 rnd"/><text x="30" y="358" class="lbl t-s">APL and EPB: anterolateral border</text></g>
<g data-hs="roof"><path d="M560 130 Q400 190 300 225 Q180 245 40 235" class="f-none k-vein w6 rnd o50"/><path d="M40 262 Q200 262 300 240 Q420 200 560 160" class="f-none k-nerve w4 rnd"/><text x="472" y="100" class="lbl t-s">Roof: cephalic vein and</text><text x="472" y="114" class="lbl t-s">superficial radial nerve</text></g>
</svg>`,
      hotspots: [
        { id: 'epl', label: 'Extensor pollicis longus', text: 'Forms the posteromedial (ulnar) border of the snuffbox after hooking round Lister\'s tubercle. Supplied by the posterior interosseous nerve.' },
        { id: 'aplepb', label: 'Abductor pollicis longus and extensor pollicis brevis', text: 'Form the anterolateral (radial) border. They share the first extensor compartment, the site of de Quervain tenosynovitis.' },
        { id: 'scaphoid', label: 'Scaphoid', text: 'Lies in the floor. Tenderness here after a fall on the outstretched hand means a scaphoid fracture until proved otherwise. Blood enters distally, so the proximal pole is at risk of avascular necrosis.' },
        { id: 'floor', label: 'Floor of the snuffbox', text: 'From proximal to distal: radial styloid, scaphoid, trapezium and the base of the first metacarpal.' },
        { id: 'artery', label: 'Radial artery', text: 'The content of the snuffbox. It crosses the floor obliquely, deep to the three tendons, then dives between the two heads of the first dorsal interosseous to reach the palm.' },
        { id: 'roof', label: 'Roof', text: 'Skin and fascia containing the beginning of the cephalic vein and the terminal branches of the superficial radial nerve, which can be rolled against the EPL tendon.' }
      ],
      caption: 'Schematic lateral view of the right wrist with the thumb extended. Notice that the artery lies on the bones, under the tendons, while the vein and nerve lie in the roof.' },

    { t: 'photo', title: 'Radiograph: scaphoid fracture',
      file: 'X-ray of scaphoid fracture.png',
      caption: `<p>The arrow marks a fracture line across the <b>waist of the scaphoid</b>, the boat-shaped bone on the thumb side of the proximal row. This is the bone you press on in the snuffbox.</p><p>Because the nutrient vessels enter the distal half, the proximal fragment may lose its blood supply and undergo avascular necrosis or non-union.</p>`,
      credit: 'Gilo1969, CC BY 3.0',
      alt: 'Wrist radiograph with an arrow pointing to a fracture across the waist of the scaphoid bone' },

    { t: 'mnemonic', title: 'Carpal bones',
      text: 'She Looks Too Pretty, Try To Catch Her',
      expand: `<p>Proximal row, lateral to medial: <b>S</b>caphoid, <b>L</b>unate, <b>T</b>riquetral, <b>P</b>isiform.</p>
<p>Distal row, lateral to medial: <b>T</b>rapezium, <b>T</b>rapezoid, <b>C</b>apitate, <b>H</b>amate.</p>
<p>Trapezi<b>um</b> is under the th<b>um</b>b.</p>` },

    { t: 'facts', title: 'Carpus and wrist joint',
      items: [
        '<mark>Scaphoid</mark>: most commonly fractured carpal. <mark>Lunate</mark>: most commonly dislocated (forwards, into the carpal tunnel, compressing the median nerve).',
        '<mark>Pisiform</mark>: a sesamoid bone in the tendon of FCU, and the last carpal to ossify.',
        '<mark>Capitate</mark>: the largest carpal and the <mark>first to ossify</mark> (first year), followed by the hamate.',
        '<b>Wrist (radiocarpal) joint</b>: synovial <mark>ellipsoid</mark> joint. Proximally the <b>radius and the articular disc</b>; distally the <mark>scaphoid, lunate and triquetral</mark>.',
        'The <mark>ulna takes no part</mark>: the triangular articular disc separates it from the carpus.',
        'Movements: flexion, extension, abduction, adduction and circumduction; no rotation. Adduction is freer than abduction because the radial styloid reaches further down.',
        'A fall on the outstretched hand injures different structures with age: supracondylar fracture in a child, scaphoid fracture in a young adult, Colles fracture in the elderly.'
      ] },

    { t: 'fig', title: 'Carpal tunnel: one nerve, nine tendons',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Right carpal tunnel cut across, palm side up</text>
<text x="20" y="430" class="t-s t-soft">← lateral (thumb)</text><text x="640" y="430" class="t-s t-soft">medial →</text>
<g data-hs="bones"><path d="M110 180 Q170 170 185 215 L195 300 Q150 330 105 300 Z" class="f-bone k-ink w2"/><path d="M200 270 L275 284 L270 348 L195 338 Z" class="f-bone k-ink w2"/><path d="M282 286 L420 286 L425 368 L278 362 Z" class="f-bone k-ink w2"/><path d="M430 276 Q480 266 500 204 Q520 182 545 196 Q560 262 545 322 Q500 362 432 348 Z" class="f-bone k-ink w2"/><text x="116" y="290" class="lbl t-s">Trapezium</text><text x="208" y="318" class="lbl t-s">Trapezoid</text><text x="326" y="334" class="lbl t-s">Capitate</text><text x="462" y="322" class="lbl t-s">Hamate</text><text x="512" y="224" class="lbl t-s">hook</text></g>
<rect x="286" y="182" width="150" height="88" rx="26" class="f-csf k-vein w1"/><circle cx="225" cy="222" r="19" class="f-csf k-vein w1"/>
<g data-hs="ret"><path d="M120 176 Q330 140 540 188" class="f-none k-soft w8 rnd"/><text x="572" y="176" class="lbl">Flexor retinaculum</text></g>
<g data-hs="median"><ellipse cx="262" cy="186" rx="20" ry="9" class="f-nerve k-ink w2"/><path d="M98 148 L244 183" class="lead"/><text x="20" y="150" class="lbl">Median nerve</text></g>
<g data-hs="fpl"><circle cx="225" cy="222" r="13" class="f-white k-ink w2"/><text x="225" y="226" text-anchor="middle" class="lbl t-s">FPL</text></g>
<g data-hs="fds"><circle cx="330" cy="198" r="11" class="f-white k-ink w2"/><circle cx="376" cy="198" r="11" class="f-white k-ink w2"/><circle cx="316" cy="224" r="11" class="f-white k-ink w2"/><circle cx="390" cy="224" r="11" class="f-white k-ink w2"/><text x="330" y="202" text-anchor="middle" class="lbl t-s">S</text><text x="376" y="202" text-anchor="middle" class="lbl t-s">S</text><text x="316" y="228" text-anchor="middle" class="lbl t-s">S</text><text x="390" y="228" text-anchor="middle" class="lbl t-s">S</text></g>
<g data-hs="fdp"><circle cx="302" cy="252" r="11" class="f-grey k-ink w2"/><circle cx="342" cy="254" r="11" class="f-grey k-ink w2"/><circle cx="382" cy="254" r="11" class="f-grey k-ink w2"/><circle cx="420" cy="252" r="11" class="f-grey k-ink w2"/><text x="302" y="256" text-anchor="middle" class="lbl t-s">P</text><text x="342" y="258" text-anchor="middle" class="lbl t-s">P</text><text x="382" y="258" text-anchor="middle" class="lbl t-s">P</text><text x="420" y="256" text-anchor="middle" class="lbl t-s">P</text></g>
<g data-hs="fcr"><circle cx="160" cy="206" r="16" class="f-none k-soft w3"/><circle cx="160" cy="206" r="10" class="f-white k-ink w2"/><path d="M96 238 L148 212" class="lead"/><text x="20" y="236" class="lbl t-s">FCR: its own</text><text x="20" y="249" class="lbl t-s">compartment</text></g>
<g data-hs="guyon"><path d="M450 152 Q482 124 516 164" class="f-none k-soft w3 rnd"/><circle cx="470" cy="153" r="7" class="f-art k-ink w1"/><circle cx="490" cy="160" r="7" class="f-nerve k-ink w2"/><path d="M500 118 L484 144" class="lead"/><text x="452" y="98" class="lbl t-s">Ulnar nerve and artery</text><text x="452" y="111" class="lbl t-s">in Guyon's canal</text></g>
<g data-hs="superficial"><ellipse cx="330" cy="138" rx="22" ry="6" class="f-white k-ink w2"/><circle cx="290" cy="141" r="4" class="f-nerve k-ink w1"/><circle cx="430" cy="148" r="4" class="f-nerve k-ink w1"/><circle cx="215" cy="150" r="5" class="f-art k-ink w1"/><text x="130" y="72" class="lbl t-s">Above the roof: palmaris longus, palmar</text><text x="130" y="86" class="lbl t-s">cutaneous nerves, superficial palmar a.</text></g>
</svg>`,
      hotspots: [
        { id: 'ret', label: 'Flexor retinaculum', text: 'Attached medially to the pisiform and hook of the hamate, laterally to the tubercle of the scaphoid and crest of the trapezium. It turns the carpal arch into the carpal tunnel and gives origin to the thenar and hypothenar muscles.' },
        { id: 'median', label: 'Median nerve', text: 'The most superficial structure in the tunnel, just under the retinaculum, in front of the FDS tendons. It is the only nerve in the tunnel and is the structure squeezed in carpal tunnel syndrome.' },
        { id: 'fpl', label: 'Flexor pollicis longus', text: 'The most lateral tendon in the tunnel, in its own synovial sheath, the radial bursa.' },
        { id: 'fds', label: 'Four FDS tendons', text: 'Arranged two in front and two behind: the tendons for the middle and ring fingers lie in front of those for the index and little fingers. They share the ulnar bursa with FDP.' },
        { id: 'fdp', label: 'Four FDP tendons', text: 'Lie side by side in the deepest plane of the tunnel, within the common flexor sheath (ulnar bursa).' },
        { id: 'fcr', label: 'Flexor carpi radialis', text: 'Does not count as a content of the tunnel. It runs in a separate compartment formed by the split lateral attachment of the retinaculum, in the groove of the trapezium.' },
        { id: 'guyon', label: 'Ulnar nerve and artery', text: 'Pass superficial to the flexor retinaculum in Guyon\'s canal, lateral to the pisiform, with the nerve medial to the artery. They are therefore spared in carpal tunnel syndrome.' },
        { id: 'superficial', label: 'Other structures superficial to the retinaculum', text: 'Palmaris longus tendon, the palmar cutaneous branches of the median and ulnar nerves, and the superficial palmar branch of the radial artery.' },
        { id: 'bones', label: 'Carpal arch (distal row)', text: 'Trapezium, trapezoid, capitate and hamate form a gutter that is concave forwards. The hook of the hamate and the crest of the trapezium are its two distal pillars.' }
      ],
      caption: 'Schematic section through the distal row of carpal bones with the palmar surface up. Count the tunnel contents: one median nerve and nine tendons (S = superficialis, P = profundus, plus FPL).' },

    { t: 'facts', title: 'Flexor retinaculum and carpal tunnel',
      items: [
        'Attachments: medially <mark>pisiform and hook of hamate</mark>; laterally <mark>tubercle of scaphoid and crest of trapezium</mark>.',
        'Superficial to it, medial to lateral: <b>ulnar nerve, ulnar artery</b>, palmar cutaneous branch of ulnar, <b>palmaris longus</b>, palmar cutaneous branch of median, superficial palmar branch of the radial artery.',
        'Deep to it (the carpal tunnel): <mark>median nerve and nine tendons</mark>: 4 FDS, 4 FDP and FPL. <mark>FCR runs in its own compartment</mark>.',
        '<b>Carpal tunnel syndrome</b>: tingling and numbness in the lateral three and a half digits, worse at night, with thenar wasting later. Seen in pregnancy, hypothyroidism, rheumatoid arthritis, acromegaly and after lunate dislocation.',
        'The <mark>skin over the thenar eminence is spared</mark>, because the palmar cutaneous branch of the median nerve arises above the wrist and passes superficial to the retinaculum.',
        '<b>Phalen test</b>: holding the wrists fully flexed for a minute reproduces the tingling. <b>Tinel sign</b>: tapping over the retinaculum does the same.',
        '<b>Space of Parona</b>: a fascial space in the lower forearm in front of pronator quadratus and behind the long flexor tendons. The radial and ulnar bursae extend up into it, so hand infections can track there.',
        'Carpal tunnel release divides the retinaculum; the recurrent branch of the median nerve at its distal border is the structure to protect.'
      ] },

    { t: 'photo', title: 'Radiograph: Colles fracture',
      file: 'Colles fracture.JPG',
      caption: `<p>The distal end of the radius is broken about an inch above the wrist, and the distal fragment is <b>displaced and tilted backwards</b>. Seen from the side, the wrist takes the shape of a dinner fork.</p><p>Normally the radial styloid lies lower than the ulnar styloid; after this fracture they come to the same level.</p>`,
      credit: 'Ashish j29, CC BY 3.0',
      alt: 'Radiograph of a wrist showing a fracture of the distal radius with dorsal displacement and angulation' },

    { t: 'table', title: 'Colles versus Smith fracture',
      head: ['', 'Colles', 'Smith (reverse Colles)'],
      rows: [
        ['Mechanism', 'Fall on the outstretched hand, wrist extended', 'Fall on the back of the flexed wrist'],
        ['Distal fragment', 'Displaced and tilted dorsally, shifted radially, impacted', 'Displaced and tilted towards the palm'],
        ['Deformity', 'Dinner fork', 'Garden spade'],
        ['Typical patient', 'Elderly woman with osteoporosis', 'Younger adult'],
        ['Tendon at risk', 'Late rupture of extensor pollicis longus', 'Flexor tendons and median nerve']
      ] },

    { t: 'facts', title: 'Dermatomes and reflexes of the upper limb',
      items: [
        'C5: lateral side of the arm. <mark>C6: lateral forearm and thumb</mark>.',
        '<mark>C7: middle finger</mark>. <mark>C8: little finger</mark> and medial side of the hand.',
        '<mark>T1: medial side of the forearm, around the elbow</mark>. T2: medial side of the arm and the axilla.',
        'Biceps jerk: <mark>C5, C6</mark> (musculocutaneous nerve).',
        'Supinator (brachioradialis) jerk: <mark>C5, C6</mark> (radial nerve).',
        'Triceps jerk: <mark>C6, C7</mark>, mainly C7 (radial nerve).',
        'Myotomes move down the limb in step: shoulder abduction C5, elbow flexion C5 and C6, elbow extension C7, finger flexion C8, small muscles of the hand T1.'
      ] },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Anterior interosseous nerve syndrome', p: 'Loss of FPL and the index part of FDP. The patient pinches with the pulps instead of the tips and cannot form a circle for the "OK" sign. Sensation is normal because the nerve has no cutaneous branch.' },
        { h: 'Pronator syndrome', p: 'The median nerve is squeezed between the two heads of pronator teres. There is forearm pain with sensory change in the median territory, including the thenar skin, which distinguishes it from carpal tunnel syndrome.' },
        { h: 'Volkmann ischaemic contracture', p: 'Ischaemia of the deep flexors (FDP and FPL first) after brachial artery injury or a tight plaster. The fingers can be extended only when the wrist is flexed.' },
        { h: 'Cubital tunnel syndrome', p: 'The ulnar nerve is compressed behind the medial epicondyle or between the two heads of FCU, giving tingling of the little finger and weakness of the small muscles of the hand.' }
      ] },

    { t: 'reveal', title: 'One more',
      q: 'A patient with a posterior interosseous nerve lesion can still extend the wrist, but the hand swings towards the thumb side when he does. Why?',
      a: 'Extensor carpi radialis longus is supplied by the radial nerve before it divides, so it still works. Extensor carpi ulnaris (posterior interosseous nerve) is paralysed, so nothing balances the radial pull. There is no sensory loss because the nerve is purely motor and articular.' }
  ],

  cards: [
    { q: 'Which forearm flexors are NOT supplied by the median nerve or its branch?', a: 'Flexor carpi ulnaris and the medial half of flexor digitorum profundus (ulnar nerve).' },
    { q: 'Muscles supplied by the anterior interosseous nerve?', a: 'Flexor pollicis longus, lateral half of FDP, pronator quadratus.' },
    { q: 'Which nerve passes between the two heads of pronator teres?', a: 'Median nerve. The ulnar artery passes deep to the deep head.' },
    { q: 'Which is the larger terminal branch of the brachial artery?', a: 'Ulnar artery.' },
    { q: 'Where does the radial nerve divide?', a: 'In front of the lateral epicondyle, into superficial and deep (posterior interosseous) branches.' },
    { q: 'Posterior interosseous nerve palsy: wrist drop or not, and why?', a: 'No wrist drop: ECRL is supplied by the radial nerve before it divides.' },
    { q: 'Contents of the first extensor compartment?', a: 'Abductor pollicis longus and extensor pollicis brevis.' },
    { q: 'Which tendon hooks round Lister\'s tubercle?', a: 'Extensor pollicis longus (compartment III).' },
    { q: 'Test for de Quervain tenosynovitis?', a: 'Finkelstein test.' },
    { q: 'Boundaries of the anatomical snuffbox?', a: 'Anterolateral: APL and EPB. Posteromedial: EPL.' },
    { q: 'Content of the anatomical snuffbox?', a: 'Radial artery.' },
    { q: 'Most commonly fractured and most commonly dislocated carpal bones?', a: 'Scaphoid fractured; lunate dislocated.' },
    { q: 'First carpal bone to ossify?', a: 'Capitate.' },
    { q: 'Which carpal bones articulate with the radius at the wrist joint?', a: 'Scaphoid, lunate and triquetral (the triquetral with the articular disc).' },
    { q: 'How many structures pass through the carpal tunnel?', a: 'Ten: median nerve and nine tendons (4 FDS, 4 FDP, FPL).' },
    { q: 'Why is thenar skin spared in carpal tunnel syndrome?', a: 'The palmar cutaneous branch of the median passes superficial to the retinaculum.' },
    { q: 'Dermatomes of thumb, middle finger and little finger?', a: 'C6, C7 and C8.' },
    { q: 'Root values of biceps and triceps jerks?', a: 'Biceps C5, C6; triceps C6, C7.' }
  ],

  quiz: [
    { q: 'Which muscle of the forearm has a dual nerve supply from the median and ulnar nerves?',
      opts: ['Flexor digitorum superficialis', 'Flexor pollicis longus', 'Flexor digitorum profundus', 'Pronator quadratus'], ans: 2,
      why: 'The lateral half of FDP is supplied by the anterior interosseous branch of the median nerve and the medial half by the ulnar nerve.' },
    { q: 'A patient asked to make an "OK" sign makes a flattened pinch with the thumb and index finger extended at the terminal joints. Sensation is normal. The nerve involved is the:',
      opts: ['Anterior interosseous nerve', 'Posterior interosseous nerve', 'Ulnar nerve at the wrist', 'Recurrent branch of the median nerve'], ans: 0,
      why: 'Loss of FPL and the index slip of FDP with no sensory deficit is typical of anterior interosseous nerve palsy.' },
    { q: 'All of the following pass superficial to the flexor retinaculum EXCEPT:',
      opts: ['Ulnar nerve', 'Palmaris longus tendon', 'Palmar cutaneous branch of the median nerve', 'Flexor pollicis longus tendon'], ans: 3,
      why: 'FPL passes through the carpal tunnel in the radial bursa. The ulnar nerve and artery, palmaris longus and the palmar cutaneous nerves lie superficial.' },
    { q: 'A man who slept with his arm over the back of a chair wakes with wrist drop. Elbow extension is normal. The lesion is at the level of the:',
      opts: ['Axilla', 'Spiral groove', 'Supinator', 'Wrist'], ans: 1,
      why: 'Wrist drop with triceps spared localises to the spiral groove, since the branches to the long and medial heads arise in the axilla. A lesion at supinator spares wrist extension.' },
    { q: 'The third compartment of the extensor retinaculum transmits:',
      opts: ['Extensor pollicis brevis', 'Extensor carpi radialis brevis', 'Extensor pollicis longus', 'Extensor indicis'], ans: 2,
      why: 'Compartment III carries only EPL, medial to Lister\'s tubercle. EPB is in I, ECRB in II and extensor indicis in IV.' },
    { q: 'A young man has tenderness in the anatomical snuffbox after a fall on the outstretched hand. The complication most feared is:',
      opts: ['Avascular necrosis of the proximal fragment', 'Injury to the ulnar nerve', 'Rupture of extensor carpi ulnaris', 'Avascular necrosis of the distal fragment'], ans: 0,
      why: 'Scaphoid fracture. Its blood supply enters distally and runs proximally, so a waist fracture can leave the proximal pole avascular.' },
    { q: 'Which structure does NOT pass through the carpal tunnel?',
      opts: ['Median nerve', 'Flexor carpi radialis tendon', 'Flexor digitorum profundus tendons', 'Flexor pollicis longus tendon'], ans: 1,
      why: 'FCR runs in a separate compartment in the groove of the trapezium. The tunnel holds the median nerve and nine tendons.' },
    { q: 'In carpal tunnel syndrome, sensation is preserved over the:',
      opts: ['Tip of the index finger', 'Palmar surface of the thumb', 'Tip of the middle finger', 'Thenar eminence'], ans: 3,
      why: 'The palmar cutaneous branch of the median nerve arises proximal to the retinaculum and runs superficial to it, so the thenar skin is spared.' },
    { q: 'The wrist joint is formed by all of the following EXCEPT:',
      opts: ['Lower end of radius', 'Head of ulna', 'Scaphoid', 'Lunate'], ans: 1,
      why: 'The ulna is excluded from the radiocarpal joint by the triangular articular disc. The radius and disc articulate with the scaphoid, lunate and triquetral.' },
    { q: 'A patient has finger drop and thumb drop. Wrist extension is possible with radial deviation, and sensation is intact. The lesion involves the:',
      opts: ['Radial nerve in the axilla', 'Radial nerve in the spiral groove', 'Posterior interosseous nerve', 'Superficial branch of the radial nerve'], ans: 2,
      why: 'The posterior interosseous nerve is motor only. ECRL, supplied above the division, preserves wrist extension but pulls it radially because ECU is paralysed.' },
    { q: 'The radial pulse at the wrist is felt:',
      opts: ['Lateral to the tendon of flexor carpi radialis', 'Medial to the tendon of flexor carpi radialis', 'Between palmaris longus and flexor carpi ulnaris', 'Medial to the pisiform'], ans: 0,
      why: 'The radial artery lies on the distal radius between the tendons of brachioradialis and FCR, that is, lateral to FCR. The median nerve lies medial to FCR.' },
    { q: 'Regarding the carpal bones, which statement is INCORRECT?',
      opts: ['The capitate is the first to ossify', 'The pisiform is a sesamoid bone in flexor carpi ulnaris', 'The lunate is the most commonly fractured', 'The trapezium articulates with the first metacarpal'], ans: 2,
      why: 'The scaphoid is the most commonly fractured carpal bone; the lunate is the most commonly dislocated.' },
    { q: 'A 65-year-old woman falls on her outstretched hand. The wrist shows a dinner fork deformity. The distal fragment of the radius is displaced:',
      opts: ['Anteriorly and medially', 'Anteriorly and laterally', 'Posteriorly and medially', 'Posteriorly and laterally'], ans: 3,
      why: 'In a Colles fracture the distal fragment is displaced and tilted dorsally and shifted to the radial (lateral) side. Anterior displacement is a Smith fracture.' },
    { q: 'The dermatome over the middle finger is:',
      opts: ['C6', 'C7', 'C8', 'T1'], ans: 1,
      why: 'C6 supplies the thumb, C7 the middle finger and C8 the little finger. T1 supplies the medial side of the forearm.' }
  ]
});
