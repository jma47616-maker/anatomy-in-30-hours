ANAT.lesson({
  id: 'h03',
  hour: 3,
  module: 'histology',
  title: 'Bones, joints and the body\'s building rules',
  hook: 'Before any region, learn the rulebook: how a bone grows, how a joint is classified, how a muscle is built. Examiners lift one-liners straight from it.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Think of the body as a house that is still being built while people live in it.</p>
<p>The <b>bones</b> are the beams. Some beams are poured straight into a cloth mould (membrane), others are first carved in soft wax (cartilage) and then swapped for concrete. Each long beam keeps a strip of wet cement near one end, the <b>growth plate</b>, so it can keep getting longer.</p>
<p>The <b>joints</b> are the fittings. Some are glued shut (fibrous), some are stuck with a rubber pad (cartilaginous), and some are true oiled hinges (synovial).</p>
<p>The <b>muscles</b> are ropes. Ropes laid straight pull far. Ropes laid like a feather pull hard.</p>
<p>Learn these few rules once and every limb chapter becomes a list of examples.</p>` },

    { t: 'fig', title: 'Parts of a growing long bone',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="28" class="t-h">A growing long bone</text>
<text x="20" y="46" class="t-s t-soft">growing end drawn at the top</text>
<path d="M220 380 L220 160 C220 130 190 120 185 95 C180 60 215 40 250 40 C285 40 320 60 315 95 C310 120 280 130 280 160 L280 380 C280 405 312 415 316 440 C320 475 285 492 250 492 C215 492 180 475 184 440 C188 415 220 405 220 380 Z" class="f-bone k-bone w3"/>
<g data-hs="dia"><rect x="222" y="165" width="14" height="210" class="f-bone2"/><rect x="264" y="165" width="14" height="210" class="f-bone2"/><line x1="278" y1="236" x2="395" y2="236" class="lead"/><text x="400" y="240" class="lbl">Diaphysis (shaft)</text></g>
<g data-hs="cavity"><rect x="236" y="165" width="28" height="210" rx="12" class="f-a k-soft w1"/><line x1="262" y1="296" x2="395" y2="296" class="lead"/><text x="400" y="300" class="lbl">Medullary cavity</text></g>
<g data-hs="meta"><path d="M192 108 Q250 124 308 108 C304 128 282 136 280 160 L220 160 C218 136 196 128 192 108 Z" class="f-c"/><path d="M235 152 V128 Q240 120 245 128 V152 M255 152 V128 Q260 120 265 128 V152" class="f-none k-art w2"/><line x1="296" y1="140" x2="395" y2="140" class="lead"/><text x="400" y="144" class="lbl">Metaphysis</text><text x="400" y="160" class="lbl t-s">hairpin vessels</text></g>
<g data-hs="epi"><ellipse cx="250" cy="70" rx="50" ry="22" class="f-bone2"/><path d="M146 62 L206 70" class="f-none k-art w3 rnd"/><text x="20" y="66" class="lbl t-s t-art">Epiphyseal artery</text><line x1="300" y1="70" x2="395" y2="66" class="lead"/><text x="400" y="70" class="lbl">Epiphysis</text></g>
<g data-hs="cart"><path d="M188 80 C190 45 220 34 250 34 C280 34 310 45 312 80" class="f-none k-B w6 rnd"/><path d="M187 455 C192 490 222 498 250 498 C278 498 308 490 313 455" class="f-none k-B w6 rnd"/><line x1="298" y1="44" x2="395" y2="28" class="lead"/><text x="400" y="32" class="lbl">Articular cartilage</text></g>
<g data-hs="plate"><path d="M186 100 Q250 118 314 100" class="f-none k-C w4 rnd"/><path d="M185 436 Q250 418 315 436" class="f-none k-C w4 rnd"/><line x1="314" y1="101" x2="395" y2="103" class="lead"/><text x="400" y="107" class="lbl">Epiphyseal plate</text></g>
<g data-hs="perio"><path d="M285 165 V375 M215 165 V375" class="f-none k-D w4 rnd"/><line x1="287" y1="346" x2="395" y2="346" class="lead"/><text x="400" y="350" class="lbl">Periosteum</text></g>
<g data-hs="nutrient"><path d="M112 212 L222 262 L246 292 M246 292 V192 M246 292 V362" class="f-none k-art w4 rnd"/><text x="20" y="204" class="lbl t-art">Nutrient artery</text></g>
<g data-hs="traction"><ellipse cx="196" cy="136" rx="14" ry="19" class="f-bone k-bone w3"/><path d="M185 147 L208 141" class="f-none k-C w3"/><line x1="150" y1="130" x2="182" y2="134" class="lead"/><text x="20" y="134" class="lbl">Traction epiphysis</text></g>
<text x="400" y="408" class="t-b">Four kinds of epiphysis</text>
<text x="400" y="428" class="t-s">Pressure: carries weight (head of femur)</text>
<text x="400" y="446" class="t-s">Traction: pulled by a tendon (trochanters)</text>
<text x="400" y="464" class="t-s">Atavistic: once a separate bone (coracoid)</text>
<text x="400" y="482" class="t-s">Aberrant: an extra one (head of 1st metacarpal)</text>
</svg>`,
      hotspots: [
        { id: 'dia', label: 'Diaphysis', text: 'The shaft, a tube of compact bone. It ossifies from the primary centre, which appears before birth (about the 8th week).' },
        { id: 'cavity', label: 'Medullary cavity', text: 'Holds marrow, red in the child and yellow in the adult shaft. The nutrient artery divides here into ascending and descending branches.' },
        { id: 'meta', label: 'Metaphysis', text: 'The flared end of the shaft next to the plate, and the zone of most active growth. Its end arteries form hairpin loops with sluggish flow, so it is the commonest site of osteomyelitis in children.' },
        { id: 'epi', label: 'Epiphysis', text: 'The end of the bone, ossified from a secondary centre that usually appears after birth. It has its own epiphyseal arteries.' },
        { id: 'cart', label: 'Articular cartilage', text: 'Hyaline cartilage with no perichondrium, no vessels and no nerves. It is fed by synovial fluid.' },
        { id: 'plate', label: 'Epiphyseal (growth) plate', text: 'A plate of hyaline cartilage, itself a primary cartilaginous joint. Growth in length happens here; it disappears as a bony line when growth ends.' },
        { id: 'perio', label: 'Periosteum', text: 'Outer fibrous layer and inner osteogenic layer. Growth in thickness is by its subperiosteal deposition; periosteal arteries feed the outer third of the cortex. It is pain sensitive.' },
        { id: 'nutrient', label: 'Nutrient artery', text: 'Enters the shaft obliquely, pointing away from the growing end. It supplies the marrow and the inner two thirds of the cortex.' },
        { id: 'traction', label: 'Traction epiphysis', text: 'An epiphysis that takes the pull of a tendon and carries no weight: tubercles of the humerus, trochanters of the femur, mastoid process, tibial tuberosity.' }
      ],
      caption: 'Schematic section of a long bone before growth has stopped. Notice that the nutrient artery slants away from the growing end.' },

    { t: 'facts', title: 'Two ways to make a bone',
      items: [
        '<b>Membranous (intramembranous)</b> ossification: mesenchyme turns straight into bone. Seen in the <mark>vault of the skull, facial bones, most of the mandible and most of the clavicle</mark>.',
        '<b>Endochondral (cartilaginous)</b> ossification: a hyaline cartilage model is replaced by bone. Seen in limb bones, vertebrae, ribs and the base of the skull.',
        'Membrano-cartilaginous bones use both methods: clavicle, mandible, occipital, temporal and sphenoid.',
        'The <mark>clavicle is the first bone to ossify</mark> (5th to 6th week of intrauterine life), from two primary centres, and its sternal end is among the last epiphyses to fuse (about 25 years).',
        'The clavicle is also the only long bone that lies horizontally, has no medullary cavity and is subcutaneous throughout.',
        'A <b>primary centre</b> appears before birth in the shaft. A <b>secondary centre</b> appears after birth in an end. Exception worth a mark: the <mark>lower end of the femur</mark> has its secondary centre at birth, a medico-legal sign of a full-term baby.',
        'Growth in length is at the epiphyseal plate. Growth in thickness is by the periosteum.',
        '<b>Pneumatic bones</b> contain air: maxilla, frontal, sphenoid, ethmoid and the mastoid part of the temporal bone.'
      ] },

    { t: 'table', title: 'Four types of epiphysis',
      head: ['Type', 'Idea', 'Examples'],
      rows: [
        ['Pressure', 'Articular, transmits body weight', 'Head of humerus, head of femur, condyles of tibia, lower end of radius'],
        ['Traction', 'Non-articular, pulled by a tendon', 'Greater and lesser tubercles, trochanters, mastoid process, tibial tuberosity'],
        ['Atavistic', 'A separate bone in lower animals, now fused', 'Coracoid process, posterior tubercle of talus, os trigonum'],
        ['Aberrant', 'An extra epiphysis, not always present', 'Head of 1st metacarpal, bases of the other metacarpals']
      ] },

    { t: 'fig', title: 'Growing ends and the nutrient artery',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Which end grows, and which way the artery points</text>
<text x="62" y="146" class="t-s t-soft">Humerus</text><text x="30" y="312" class="t-s t-soft">Radius, ulna</text>
<text x="424" y="140" class="t-s t-soft">Femur</text><text x="424" y="320" class="t-s t-soft">Tibia</text>
<text x="40" y="228" class="t-b">ELBOW</text><text x="410" y="228" class="t-b">KNEE</text>
<rect x="135" y="70" width="30" height="140" rx="14" class="f-bone k-bone w3"/>
<rect x="118" y="236" width="22" height="140" rx="10" class="f-bone k-bone w3"/>
<rect x="160" y="236" width="22" height="140" rx="10" class="f-bone k-bone w3"/>
<rect x="485" y="60" width="32" height="150" rx="14" class="f-bone k-bone w3"/>
<rect x="478" y="236" width="28" height="150" rx="12" class="f-bone k-bone w3"/>
<g data-hs="humgrow"><rect x="131" y="66" width="38" height="20" rx="9" class="f-C k-ink w2"/><line x1="170" y1="76" x2="210" y2="76" class="lead"/><text x="215" y="80" class="lbl">Upper end grows</text></g>
<g data-hs="fagrow"><rect x="114" y="360" width="30" height="20" rx="9" class="f-C k-ink w2"/><rect x="156" y="360" width="30" height="20" rx="9" class="f-C k-ink w2"/><line x1="187" y1="370" x2="210" y2="370" class="lead"/><text x="215" y="374" class="lbl">Lower ends grow</text></g>
<g data-hs="ularrow"><path d="M190 110 V176" class="f-none k-art w4 rnd"/><polygon points="182,172 198,172 190,190" class="f-art"/><path d="M200 340 V274" class="f-none k-art w4 rnd"/><polygon points="192,278 208,278 200,260" class="f-art"/><text x="215" y="150" class="lbl t-art">Artery runs to the</text><text x="215" y="166" class="lbl t-art">elbow</text></g>
<g data-hs="femgrow"><rect x="481" y="192" width="40" height="20" rx="9" class="f-C k-ink w2"/><line x1="522" y1="202" x2="575" y2="202" class="lead"/><text x="580" y="206" class="lbl">Lower end grows</text></g>
<g data-hs="tibgrow"><rect x="474" y="234" width="36" height="20" rx="9" class="f-C k-ink w2"/><line x1="511" y1="246" x2="575" y2="250" class="lead"/><text x="580" y="254" class="lbl">Upper end grows</text></g>
<g data-hs="llarrow"><path d="M548 176 V112" class="f-none k-art w4 rnd"/><polygon points="540,116 556,116 548,98" class="f-art"/><path d="M560 286 V352" class="f-none k-art w4 rnd"/><polygon points="552,348 568,348 560,366" class="f-art"/><text x="580" y="134" class="lbl t-art">Artery flees the</text><text x="580" y="150" class="lbl t-art">knee</text></g>
<g data-hs="fibula"><rect x="520" y="240" width="15" height="146" rx="7" class="f-bone2 k-bone w3"/><line x1="528" y1="388" x2="528" y2="402" class="lead"/><text x="470" y="418" class="lbl">Fibula: breaks the law</text></g>
<text x="20" y="418" class="t-s t-soft">pink band = growing end</text>
</svg>`,
      hotspots: [
        { id: 'humgrow', label: 'Upper end of humerus', text: 'The growing end of the humerus. Its centres appear first and fuse last (about 20 years), so most of the length of the arm is added at the shoulder.' },
        { id: 'fagrow', label: 'Lower ends of radius and ulna', text: 'The growing ends of the forearm bones are at the wrist. Injury to the distal radial plate in a child can stunt the radius.' },
        { id: 'ularrow', label: 'Nutrient artery, upper limb', text: 'Directed towards the elbow in all three bones, which means away from the growing ends at the shoulder and the wrist.' },
        { id: 'femgrow', label: 'Lower end of femur', text: 'The growing end of the femur. Its secondary centre is present at birth and it fuses last.' },
        { id: 'tibgrow', label: 'Upper end of tibia', text: 'The growing end of the tibia. Growth around the knee is why it is the favourite site of osteosarcoma and of growth disturbance.' },
        { id: 'llarrow', label: 'Nutrient artery, lower limb', text: 'Directed away from the knee: upwards in the femur, downwards in the tibia and fibula.' },
        { id: 'fibula', label: 'Fibula', text: 'Violates the law of ossification. The lower-end centre appears first yet also fuses first; the upper end appears later and fuses later.' }
      ],
      caption: 'Right upper limb and right lower limb as simple rods. Notice that every arrow points away from a pink growing end.' },

    { t: 'mnemonic', title: 'Direction of the nutrient foramen',
      text: 'To the elbow I go, from the knee I flee',
      expand: `<p>Nutrient foramina (and the arteries in them) point <b>towards the elbow</b> in the humerus, radius and ulna, and <b>away from the knee</b> in the femur, tibia and fibula.</p>
<p>The rule behind the rhyme: the artery always points <mark>away from the growing end</mark>, because that end outgrows the other and drags the canal obliquely. So the growing ends are the upper humerus, lower radius and ulna, lower femur and upper tibia.</p>` },

    { t: 'reveal', title: 'Think first: the law of ossification',
      q: 'In a long bone with a centre at each end, the centre that appears first fuses last. Which bone breaks this law, and how?',
      a: 'The <b>fibula</b>. Its lower-end centre appears first (about the 1st year) and also fuses first (about 16 years). The upper-end centre appears later (3rd to 4th year) and fuses later (about 18 years). The end whose centre fuses last is called the growing end.' },

    { t: 'photo', title: 'Growth plates on a child\'s X-ray',
      file: 'Tib fib growth plates.jpg',
      caption: 'Radiograph of the leg of a 12-year-old. The dark bands crossing the ends of the tibia and fibula are the <b>epiphyseal plates</b>: cartilage lets X-rays through, so a plate looks like a gap and must not be called a fracture. The bone on the shaft side of each band is the metaphysis.',
      credit: 'Gilo1969, Wikimedia Commons, CC BY 3.0',
      alt: 'X-ray of a child\'s lower leg showing open growth plates at both ends of the tibia and fibula' },

    { t: 'facts', title: 'Blood supply of a long bone, and sesamoids',
      items: [
        'Four sets of arteries: <b>nutrient, periosteal, epiphyseal and metaphyseal</b> (juxta-epiphyseal).',
        'The <mark>nutrient artery</mark> supplies the marrow and the inner two thirds of the cortex. Periosteal arteries supply the outer one third.',
        'Before fusion the avascular plate separates epiphyseal from metaphyseal vessels. After fusion they anastomose.',
        'Metaphyseal vessels are end arteries arranged as hairpin loops. Slow flow there explains <mark>acute osteomyelitis starting in the metaphysis</mark> of a child.',
        '<b>Sesamoid bones</b> develop inside tendons, have no periosteum and ossify after birth. They reduce friction and change the direction of pull.',
        'The <mark>patella is the largest sesamoid</mark> (in quadriceps). Others: pisiform (flexor carpi ulnaris), fabella (lateral head of gastrocnemius), two at the head of the 1st metatarsal (flexor hallucis brevis).',
        'Bone is living tissue: about one third organic (mostly type I collagen) and two thirds mineral (hydroxyapatite).'
      ] },

    { t: 'fig', title: 'Joints: the family tree',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Three families of joint</text>
<rect x="300" y="38" width="120" height="30" rx="8" class="f-grey k-ink w2"/><text x="360" y="58" text-anchor="middle" class="t-b">JOINTS</text>
<path d="M360 68 V86 M140 86 H610 M140 86 V102 M380 86 V102 M610 86 V102" class="f-none k-ink w2"/>
<rect x="60" y="102" width="160" height="30" rx="8" class="f-d k-ink w2"/><text x="140" y="122" text-anchor="middle" class="t-b">Fibrous</text>
<rect x="295" y="102" width="170" height="30" rx="8" class="f-b k-ink w2"/><text x="380" y="122" text-anchor="middle" class="t-b">Cartilaginous</text>
<rect x="535" y="102" width="150" height="30" rx="8" class="f-c k-ink w2"/><text x="610" y="122" text-anchor="middle" class="t-b">Synovial</text>
<text x="140" y="148" text-anchor="middle" class="t-s t-soft">no cavity, little or no movement</text>
<text x="380" y="148" text-anchor="middle" class="t-s t-soft">no cavity, slight movement</text>
<text x="610" y="148" text-anchor="middle" class="t-s t-soft">cavity, free movement</text>
<g data-hs="suture"><path d="M30 172 H78 L72 182 L82 192 L72 202 L82 212 L76 222 H30 Z" class="f-bone k-bone w2"/><path d="M130 172 H84 L78 182 L88 192 L78 202 L88 212 L82 222 H130 Z" class="f-bone k-bone w2"/><text x="142" y="194" class="lbl">Suture</text><text x="142" y="210" class="lbl t-s">skull only</text></g>
<g data-hs="syndesmosis"><rect x="40" y="270" width="22" height="84" rx="8" class="f-bone k-bone w2"/><rect x="98" y="270" width="22" height="84" rx="8" class="f-bone k-bone w2"/><path d="M62 285 L98 297 M62 301 L98 313 M62 317 L98 329 M62 333 L98 345" class="f-none k-D w3"/><text x="142" y="308" class="lbl">Syndesmosis</text><text x="142" y="324" class="lbl t-s">ligament or membrane</text></g>
<g data-hs="gomphosis"><rect x="35" y="412" width="90" height="72" rx="6" class="f-bone k-bone w2"/><path d="M62 388 Q80 372 98 388 L95 414 L86 466 L80 440 L74 466 L65 414 Z" class="f-white k-ink w2"/><path d="M63 416 L73 470 L80 446 L87 470 L97 416" class="f-none k-D w3"/><text x="142" y="436" class="lbl">Gomphosis</text><text x="142" y="452" class="lbl t-s">tooth in its socket</text></g>
<g data-hs="synchondrosis"><rect x="300" y="172" width="70" height="30" class="f-bone k-bone w2"/><rect x="300" y="202" width="70" height="18" class="f-B k-ink w2"/><rect x="300" y="220" width="70" height="30" class="f-bone k-bone w2"/><text x="382" y="206" class="lbl">Synchondrosis</text><text x="382" y="222" class="lbl t-s">primary: hyaline only</text></g>
<g data-hs="symphysis"><rect x="300" y="318" width="70" height="28" class="f-bone k-bone w2"/><rect x="300" y="346" width="70" height="7" class="f-B"/><rect x="300" y="353" width="70" height="24" rx="6" class="f-C k-ink w2"/><rect x="300" y="377" width="70" height="7" class="f-B"/><rect x="300" y="384" width="70" height="28" class="f-bone k-bone w2"/><text x="382" y="362" class="lbl">Symphysis</text><text x="382" y="378" class="lbl t-s">secondary: disc</text><text x="382" y="392" class="lbl t-s">always midline</text></g>
<g data-hs="synovial"><rect x="574" y="238" width="72" height="26" rx="8" class="f-csf"/><rect x="585" y="172" width="50" height="70" rx="10" class="f-bone k-bone w2"/><rect x="585" y="260" width="50" height="70" rx="10" class="f-bone k-bone w2"/><path d="M588 242 H632 M588 260 H632" class="f-none k-B w4 rnd"/><path d="M574 212 Q560 251 574 290 M646 212 Q660 251 646 290" class="f-none k-D w4 rnd"/><text x="610" y="356" text-anchor="middle" class="lbl">Synovial joint</text><text x="610" y="372" text-anchor="middle" class="lbl t-s">capsule, membrane, fluid</text></g>
<text x="610" y="410" text-anchor="middle" class="t-s t-soft">plane, hinge, pivot, condylar,</text>
<text x="610" y="426" text-anchor="middle" class="t-s t-soft">ellipsoid, saddle, ball and socket</text>
<text x="300" y="450" class="t-s t-soft">blue = hyaline cartilage</text>
<text x="300" y="466" class="t-s t-soft">pink = fibrocartilage disc</text>
</svg>`,
      hotspots: [
        { id: 'suture', label: 'Suture', text: 'Fibrous joint found only in the skull; the sutural ligament ossifies with age (synostosis). Schindylesis, the vomer on the sphenoidal rostrum, is a ridge-in-groove suture.' },
        { id: 'syndesmosis', label: 'Syndesmosis', text: 'Bones held by an interosseous ligament or membrane, allowing slight movement. Examples: inferior tibiofibular joint and the interosseous membranes of forearm and leg.' },
        { id: 'gomphosis', label: 'Gomphosis', text: 'A peg in a socket: the root of a tooth held in its alveolus by the periodontal ligament.' },
        { id: 'synchondrosis', label: 'Primary cartilaginous joint (synchondrosis)', text: 'Bones joined by a plate of hyaline cartilage, immovable and mostly temporary. Examples: epiphyseal plate, spheno-occipital joint, first chondrosternal joint and costochondral joints.' },
        { id: 'symphysis', label: 'Secondary cartilaginous joint (symphysis)', text: 'Hyaline-covered bone ends joined by a fibrocartilage disc; permanent, slightly movable and all in the midline. Examples: pubic symphysis, manubriosternal joint, intervertebral discs.' },
        { id: 'synovial', label: 'Synovial joint', text: 'Has a joint cavity, a fibrous capsule lined by synovial membrane, synovial fluid and hyaline articular cartilage. The membrane lines everything inside the capsule except the articular cartilage.' }
      ],
      caption: 'Classification of joints by the tissue that binds the bones. Notice that only the secondary cartilaginous joint has a fibrocartilage disc between two hyaline plates.' },

    { t: 'table', title: 'Synovial joints by shape',
      head: ['Type', 'Axes', 'Examples'],
      rows: [
        ['Plane', 'Gliding only', 'Acromioclavicular, intercarpal, intertarsal, facet joints'],
        ['Hinge', 'Uniaxial', 'Elbow, ankle, interphalangeal'],
        ['Pivot', 'Uniaxial', 'Superior and inferior radioulnar, median atlantoaxial'],
        ['Condylar', 'Mainly one axis, some rotation', 'Knee, temporomandibular'],
        ['Ellipsoid', 'Biaxial', 'Wrist, metacarpophalangeal, atlanto-occipital'],
        ['Saddle (sellar)', 'Biaxial, with conjunct rotation', '1st carpometacarpal, sternoclavicular, calcaneocuboid, incudomalleolar'],
        ['Ball and socket', 'Multiaxial', 'Hip, shoulder, talocalcaneonavicular, incudostapedial']
      ] },

    { t: 'photo', title: 'Synovial joint shapes on the skeleton',
      file: '909 Types of Synovial Joints.jpg',
      caption: 'Six shapes of synovial joint, each shown at a typical site. Match every shape to the number of axes it allows. Note the wording: this plate says <b>condyloid</b> for the oval biaxial joint that Indian texts call <b>ellipsoid</b>, keeping condylar for the knee and temporomandibular joint.',
      credit: 'OpenStax College, Anatomy and Physiology, CC BY 3.0',
      alt: 'Illustration of a skeleton with enlarged views of pivot, hinge, saddle, plane, condyloid and ball and socket joints' },

    { t: 'facts', title: 'Joint one-liners that get asked',
      items: [
        '<b>Metacarpophalangeal joints</b>: the commonly examined answer is <mark>ellipsoid</mark>. Some texts call them condylar (condyloid); the two words are often used loosely for the same biaxial shape.',
        'A <b>compound joint</b> has more than two articulating bones (elbow, wrist). A <b>complex joint</b> has a disc or meniscus inside (knee, temporomandibular, sternoclavicular).',
        '<mark>Hilton\'s law</mark>: the nerve supplying a joint also supplies the muscles that move it and the skin over their insertions.',
        'The fibrous capsule and ligaments are richly supplied with pain fibres. Articular cartilage has no nerve and no blood supply.',
        'In joints where the bones ossify in membrane (temporomandibular, sternoclavicular, acromioclavicular) the articular surfaces are covered by <mark>fibrocartilage</mark>, not hyaline cartilage.',
        'All secondary cartilaginous joints lie in the <b>median plane</b>. Symphysis menti is the usual trap: it is not a true symphysis and ossifies in the first year.',
        'The spheno-occipital synchondrosis fuses at about 25 years (earlier in some texts) and accounts for growth of the skull base.'
      ] },

    { t: 'facts', title: 'How a muscle is built',
      items: [
        '<b>Parallel fibres</b> give range, not power: strap (sartorius, sternohyoid), quadrilateral (thyrohyoid), fusiform (biceps brachii), strap with tendinous intersections (rectus abdominis).',
        '<b>Pennate fibres</b> give power, not range. Unipennate: flexor pollicis longus, extensor digitorum longus. Bipennate: rectus femoris, dorsal interossei. <mark>Multipennate: acromial fibres of deltoid</mark>, subscapularis. Circumpennate: tibialis anterior.',
        '<b>Spiral or twisted</b>: trapezius, latissimus dorsi, pectoralis major, supinator.',
        '<b>Cruciate</b> (fibres crossing in an X): <mark>sternocleidomastoid, masseter, adductor magnus</mark>. Class lists often add pectoralis major, which standard texts place under spiral.',
        '<b>Composite (hybrid) muscles</b> have two nerves because two developmental parts fused.',
        'Pectoralis major: medial and lateral pectoral nerves. <mark>Flexor digitorum profundus</mark>: anterior interosseous (lateral half) and ulnar (medial half).',
        'Brachialis: musculocutaneous and radial. Adductor magnus: obturator and the tibial part of sciatic. Biceps femoris: tibial (long head) and common peroneal (short head).',
        'Pectineus: femoral, sometimes obturator as well. <mark>Digastric</mark>: nerve to mylohyoid (anterior belly) and facial nerve (posterior belly).'
      ] },

    { t: 'fig', title: 'Three cartilages side by side',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="28" class="t-h">Cartilage: hyaline, elastic, fibro</text>
<g data-hs="hyal"><rect x="20" y="70" width="210" height="280" rx="10" class="f-b k-ink w2"/><ellipse cx="70" cy="122" rx="13" ry="6" class="f-white k-ink w2"/><ellipse cx="170" cy="120" rx="13" ry="6" class="f-white k-ink w2"/><circle cx="80" cy="190" r="24" class="f-white k-soft w1"/><ellipse cx="72" cy="190" rx="8" ry="12" class="f-E"/><ellipse cx="89" cy="190" rx="8" ry="12" class="f-E"/><circle cx="110" cy="290" r="24" class="f-white k-soft w1"/><ellipse cx="102" cy="290" rx="8" ry="12" class="f-E"/><ellipse cx="119" cy="290" rx="8" ry="12" class="f-E"/><circle cx="185" cy="300" r="20" class="f-white k-soft w1"/><ellipse cx="185" cy="292" rx="10" ry="7" class="f-E"/><ellipse cx="185" cy="308" rx="10" ry="7" class="f-E"/><text x="125" y="60" text-anchor="middle" class="lbl t-b">Hyaline</text></g>
<g data-hs="elas"><rect x="255" y="70" width="210" height="280" rx="10" class="f-a k-ink w2"/><ellipse cx="300" cy="160" rx="15" ry="11" class="f-white k-ink w2"/><circle cx="300" cy="160" r="5" class="f-E"/><ellipse cx="415" cy="170" rx="15" ry="11" class="f-white k-ink w2"/><circle cx="415" cy="170" r="5" class="f-E"/><ellipse cx="355" cy="262" rx="15" ry="11" class="f-white k-ink w2"/><circle cx="355" cy="262" r="5" class="f-E"/><ellipse cx="300" cy="312" rx="15" ry="11" class="f-white k-ink w2"/><circle cx="300" cy="312" r="5" class="f-E"/><ellipse cx="420" cy="306" rx="15" ry="11" class="f-white k-ink w2"/><circle cx="420" cy="306" r="5" class="f-E"/><text x="360" y="60" text-anchor="middle" class="lbl t-b">Elastic</text></g>
<g data-hs="fibro"><rect x="490" y="70" width="210" height="280" rx="10" class="f-c k-ink w2"/><ellipse cx="540" cy="150" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="562" cy="154" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="584" cy="156" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="606" cy="154" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="590" cy="222" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="612" cy="226" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="634" cy="228" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="656" cy="226" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="530" cy="290" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="552" cy="294" rx="9" ry="6" class="f-white k-ink w2"/><ellipse cx="574" cy="296" rx="9" ry="6" class="f-white k-ink w2"/><text x="595" y="60" text-anchor="middle" class="lbl t-b">Fibrocartilage</text></g>
<g data-hs="peri"><rect x="20" y="70" width="210" height="26" rx="10" class="f-D k-ink w2"/><rect x="255" y="70" width="210" height="26" rx="10" class="f-D k-ink w2"/><text x="125" y="88" text-anchor="middle" class="lbl t-s t-b">Perichondrium</text></g>
<g data-hs="nest"><circle cx="170" cy="200" r="24" class="f-white k-ink w2"/><ellipse cx="162" cy="200" rx="8" ry="12" class="f-E"/><ellipse cx="179" cy="200" rx="8" ry="12" class="f-E"/><text x="170" y="244" text-anchor="middle" class="lbl t-s">Cell nest</text></g>
<g data-hs="efib"><path d="M265 118 Q300 100 335 126 T400 118 T456 128" class="f-none k-ink w2"/><path d="M265 204 Q310 186 350 214 T456 206" class="f-none k-ink w2"/><path d="M330 126 Q340 170 350 214 M400 118 Q392 160 384 208" class="f-none k-ink w1"/><path d="M265 284 Q300 270 330 288 M380 290 Q420 272 456 284" class="f-none k-ink w2"/><text x="360" y="238" text-anchor="middle" class="lbl t-s">Elastic fibres</text></g>
<g data-hs="bund"><path d="M498 110 Q545 90 595 118 T692 112" class="f-none k-C w8 rnd o50"/><path d="M498 186 Q545 168 595 194 T692 188" class="f-none k-C w8 rnd o50"/><path d="M498 258 Q545 240 595 266 T692 260" class="f-none k-C w8 rnd o50"/><text x="595" y="332" text-anchor="middle" class="lbl t-s">Collagen I bundles</text></g>
<text x="125" y="374" text-anchor="middle" class="t-s">type II collagen, glassy matrix</text>
<text x="360" y="374" text-anchor="middle" class="t-s">type II collagen + elastin</text>
<text x="595" y="374" text-anchor="middle" class="t-s">type I collagen, cells in rows</text>
<text x="595" y="392" text-anchor="middle" class="t-s t-b">no perichondrium</text>
<text x="125" y="392" text-anchor="middle" class="t-s t-soft">calcifies with age</text>
<text x="360" y="392" text-anchor="middle" class="t-s t-soft">never calcifies</text>
</svg>`,
      hotspots: [
        { id: 'hyal', label: 'Hyaline cartilage', text: 'The commonest cartilage: articular surfaces, costal cartilages, nose, trachea and bronchi, thyroid and cricoid, epiphyseal plates and the foetal skeleton. Matrix is type II collagen and looks homogeneous.' },
        { id: 'elas', label: 'Elastic cartilage', text: 'Pinna, lateral part of the external acoustic meatus, auditory tube, epiglottis, corniculate and cuneiform cartilages and the apex of the arytenoid. It has a perichondrium and does not calcify.' },
        { id: 'fibro', label: 'Fibrocartilage', text: 'Intervertebral discs, pubic symphysis, menisci, articular discs and the glenoid and acetabular labra. Type I collagen dominates, chondrocytes lie in rows, and there is no perichondrium.' },
        { id: 'peri', label: 'Perichondrium', text: 'The fibrous coat that feeds cartilage by diffusion and allows appositional growth. Present on hyaline and elastic cartilage, absent on fibrocartilage and on articular cartilage.' },
        { id: 'nest', label: 'Cell nest (isogenous group)', text: 'Two to eight chondrocytes from one parent cell sharing a territory. This is interstitial growth and is typical of hyaline cartilage.' },
        { id: 'efib', label: 'Elastic fibres', text: 'A branching network in the matrix, shown with orcein or Verhoeff stain. They let the pinna and epiglottis spring back after bending.' },
        { id: 'bund', label: 'Type I collagen bundles', text: 'Thick, wavy bundles that resist tension and compression. They make fibrocartilage the toughest of the three.' }
      ],
      caption: 'Schematic microscopic fields of the three cartilages. Notice which two wear a green perichondrium and which one does not.' },

    { t: 'table', title: 'Collagen by number',
      head: ['Type', 'Where', 'Hook'],
      rows: [
        ['I', 'Bone, tendon, ligament, dermis, fascia, fibrocartilage, dentine, cornea', 'Most abundant; strong'],
        ['II', 'Hyaline and elastic cartilage, vitreous, nucleus pulposus', 'Car-two-lage'],
        ['III', 'Reticular fibres: lymph node, spleen, liver, marrow, vessels, granulation tissue', 'Re-three-culin'],
        ['IV', 'Basal lamina, lens capsule, glomerular basement membrane', 'Under the floor; forms a sheet, not fibrils'],
        ['VII', 'Anchoring fibrils at the dermo-epidermal junction', 'Dystrophic epidermolysis bullosa'],
        ['X', 'Hypertrophic zone of the growth plate', 'Marker of endochondral ossification']
      ] },

    { t: 'photo', title: 'Hyaline cartilage, the real slide',
      file: 'Connective Tissue Hyaline Cartilage (26989336187).jpg',
      caption: 'Hyaline cartilage at medium power. Look for chondrocytes sitting in lacunae, often in pairs or small groups (cell nests), in a smooth matrix with no visible fibres. Notice what is missing: there is not a single blood vessel. Cartilage lives by diffusion from its perichondrium, and articular cartilage, which has none, from <mark>synovial fluid</mark>.',
      credit: 'Berkshire Community College Bioscience Image Library, CC0',
      alt: 'Light micrograph of hyaline cartilage showing chondrocytes in lacunae within a homogeneous matrix' },

    { t: 'facts', title: 'Skin, fascia, lymph and dermatomes',
      items: [
        '<b>Superficial fascia</b> carries fat, cutaneous nerves and vessels. It has <mark>no fat in the eyelids, pinna, penis and scrotum</mark>.',
        'Subcutaneous muscles lie in it: platysma, dartos, palmaris brevis and corrugator cutis ani.',
        '<b>Deep fascia</b> is <mark>absent over the face and the anterior abdominal wall</mark>, which lets the face move and the abdomen expand. It thickens into retinacula, aponeuroses and intermuscular septa.',
        'Langer\'s cleavage lines follow collagen bundles in the dermis. Incisions along them heal with a fine scar.',
        'The <mark>thoracic duct drains the whole body except the right upper quadrant</mark> (right half of head and neck, right upper limb, right side of thorax), which goes to the right lymphatic duct.',
        'Thoracic duct: starts at the cisterna chyli (L1 to L2), enters the thorax through the aortic opening at T12, crosses from right to left at about T5 and ends at the junction of the left subclavian and left internal jugular veins.',
        'No lymphatics: central nervous system, cornea, cartilage, epidermis, hair, nails and bone marrow (classical teaching).',
        'Dermatome landmarks: <b>C6</b> thumb, <b>C7</b> middle finger, <b>C8</b> little finger, <b>T4</b> nipple, <b>T10</b> umbilicus, <b>L1</b> groin, <b>L4</b> medial malleolus and knee, <b>L5</b> great toe and dorsum of foot, <b>S1</b> little toe and lateral foot, <b>S3 to S5</b> perianal.',
        'C1 has no dermatome. C5 covers the regimental badge area over the deltoid, T1 the medial forearm, T2 the axilla and the sternal angle.'
      ] },

    { t: 'clinical', title: 'Where the rules meet the ward',
      items: [
        { h: 'Acute osteomyelitis in a child', p: 'Bacteria settle in the metaphysis because its hairpin end arteries have slow flow. The avascular growth plate usually stops spread to the epiphysis, except where the metaphysis is inside the capsule (hip), which gives septic arthritis.' },
        { h: 'Growth plate injury', p: 'The epiphyseal plate is a primary cartilaginous joint and the weakest part of a growing bone. A fracture across it (Salter-Harris injury) can arrest growth or cause angulation, most seriously at the growing end.' },
        { h: 'Fracture of the tibial shaft and delayed union', p: 'The nutrient artery of the tibia enters the upper posterior shaft and runs downwards. A fracture of the lower third cuts off this supply, and the area has little muscle cover, so union is slow.' },
        { h: 'Referred pain in the knee from the hip', p: 'Hilton\'s law in action. The femoral and obturator nerves supply both joints, so a child with hip disease may complain only of knee pain.' }
      ] },

    { t: 'facts', title: 'Largest, longest, strongest',
      items: [
        'Longest and strongest bone: <mark>femur</mark>. Smallest bone: stapes.',
        'Largest sesamoid bone: patella. Largest and most complex synovial joint: knee.',
        'Most mobile and most commonly dislocated large joint: shoulder.',
        'Longest muscle: <mark>sartorius</mark>. Bulkiest muscle: gluteus maximus. Smallest muscle: stapedius.',
        'Strongest ligament: <mark>iliofemoral ligament</mark> (of Bigelow). Thickest and strongest tendon: tendo calcaneus.',
        'Thickest nerve: sciatic. Longest vein: great saphenous. Largest artery: aorta.',
        'Largest lymphoid organ: spleen. Largest gland: liver. Largest organ overall: skin.',
        'Thinnest skin: eyelid. Hardest tissue: enamel.',
        'First bone to ossify: clavicle. Most commonly fractured bone: clavicle, at the junction of its medial two thirds and lateral one third.'
      ] }
  ],

  cards: [
    { q: 'First bone to ossify?', a: 'Clavicle, at 5 to 6 weeks, mostly in membrane.' },
    { q: 'Which way does a nutrient foramen point?', a: 'Away from the growing end: to the elbow, from the knee.' },
    { q: 'Growing ends in the upper limb?', a: 'Upper end of humerus, lower ends of radius and ulna.' },
    { q: 'Which bone violates the law of ossification?', a: 'Fibula.' },
    { q: 'Type of epiphysis: coracoid process?', a: 'Atavistic.' },
    { q: 'Type of epiphysis: head of the first metacarpal?', a: 'Aberrant.' },
    { q: 'Type of epiphysis: greater trochanter?', a: 'Traction.' },
    { q: 'Commonest site of osteomyelitis in a child\'s long bone?', a: 'Metaphysis (hairpin end arteries).' },
    { q: 'Type of joint: epiphyseal plate?', a: 'Primary cartilaginous (synchondrosis).' },
    { q: 'Type of joint: manubriosternal?', a: 'Secondary cartilaginous (symphysis).' },
    { q: 'Type of joint: inferior tibiofibular?', a: 'Syndesmosis (fibrous).' },
    { q: 'Type of synovial joint: first carpometacarpal?', a: 'Saddle (sellar).' },
    { q: 'Type of synovial joint: median atlantoaxial?', a: 'Pivot.' },
    { q: 'Type of synovial joint: talocalcaneonavicular?', a: 'Ball and socket.' },
    { q: 'State Hilton\'s law.', a: 'A joint\'s nerve also supplies the muscles moving it and the overlying skin.' },
    { q: 'Which cartilage has no perichondrium?', a: 'Fibrocartilage (and articular hyaline cartilage).' },
    { q: 'Collagen of basement membrane?', a: 'Type IV.' },
    { q: 'What does the thoracic duct not drain?', a: 'The right upper quadrant: right head and neck, right arm, right thorax.' }
  ],

  quiz: [
    { q: 'Which of the following bones ossifies mainly in membrane?', opts: ['Femur', 'Parietal bone', 'Vertebra', 'Rib'], ans: 1,
      why: 'The vault of the skull, the facial bones and most of the clavicle and mandible ossify in membrane. Limb bones, vertebrae and ribs are endochondral.' },
    { q: 'The nutrient artery of the humerus is directed:', opts: ['Towards the shoulder', 'Horizontally', 'Towards the elbow', 'Towards the growing end'], ans: 2,
      why: 'To the elbow I go. The artery points away from the growing end, which in the humerus is the upper end.' },
    { q: 'The law of ossification is violated by the:', opts: ['Fibula', 'Tibia', 'Radius', 'Ulna'], ans: 0,
      why: 'In the fibula the lower-end centre appears first and also fuses first, the opposite of the usual rule.' },
    { q: 'All of the following are traction epiphyses EXCEPT:', opts: ['Greater trochanter', 'Tibial tuberosity', 'Mastoid process', 'Head of femur'], ans: 3,
      why: 'The head of the femur is articular and bears weight, so it is a pressure epiphysis. The others are pulled on by tendons.' },
    { q: 'The coracoid process is an example of which type of epiphysis?', opts: ['Pressure', 'Atavistic', 'Aberrant', 'Traction'], ans: 1,
      why: 'It is a separate bone in lower vertebrates that has fused with the scapula in humans. The posterior tubercle of the talus (os trigonum) is another.' },
    { q: 'A 7-year-old has fever and a tender swelling just above the knee. The infection most likely began in the:', opts: ['Epiphysis of the femur', 'Diaphysis of the femur', 'Metaphysis of the femur', 'Growth plate'], ans: 2,
      why: 'Metaphyseal end arteries form hairpin loops with slow flow, so blood-borne bacteria lodge there. The plate itself is avascular.' },
    { q: 'Which is a primary cartilaginous joint?', opts: ['Pubic symphysis', 'Manubriosternal joint', 'Intervertebral disc', 'First chondrosternal joint'], ans: 3,
      why: 'The first costal cartilage joins the manubrium by hyaline cartilage alone. The other three are midline symphyses with a fibrocartilage disc.' },
    { q: 'The inferior tibiofibular joint is a:', opts: ['Syndesmosis', 'Gomphosis', 'Plane synovial joint', 'Symphysis'], ans: 0,
      why: 'The two bones are bound by an interosseous ligament, a fibrous joint. The superior tibiofibular joint is plane synovial, which is the usual distractor.' },
    { q: 'Which of the following is a saddle joint?', opts: ['Wrist joint', 'Sternoclavicular joint', 'Superior radioulnar joint', 'Ankle joint'], ans: 1,
      why: 'Saddle joints include the first carpometacarpal, sternoclavicular, calcaneocuboid and incudomalleolar joints. The wrist is ellipsoid, the radioulnar pivot and the ankle hinge.' },
    { q: 'All of the following are ball and socket joints EXCEPT:', opts: ['Incudostapedial joint', 'Talocalcaneonavicular joint', 'Shoulder joint', 'Calcaneocuboid joint'], ans: 3,
      why: 'The calcaneocuboid joint is a saddle joint. The other three are classed as ball and socket.' },
    { q: 'A muscle supplied by both the median (anterior interosseous) and ulnar nerves is:', opts: ['Flexor digitorum superficialis', 'Flexor pollicis longus', 'Flexor digitorum profundus', 'Pronator quadratus'], ans: 2,
      why: 'Flexor digitorum profundus is a composite muscle: lateral half by the anterior interosseous nerve, medial half by the ulnar nerve.' },
    { q: 'Elastic cartilage is found in the:', opts: ['Epiglottis', 'Thyroid cartilage', 'Intervertebral disc', 'Tracheal rings'], ans: 0,
      why: 'Epiglottis, pinna, auditory tube and the small laryngeal cartilages are elastic. Thyroid cartilage and tracheal rings are hyaline; the disc is fibrocartilage.' },
    { q: 'Perichondrium is absent in:', opts: ['Costal cartilage', 'Cartilage of the pinna', 'Articular cartilage', 'Tracheal cartilage'], ans: 2,
      why: 'Articular cartilage and fibrocartilage lack a perichondrium. Articular cartilage relies on synovial fluid for nutrition.' },
    { q: 'Lymph from which of these regions does NOT reach the thoracic duct?', opts: ['Left upper limb', 'Right upper limb', 'Right lower limb', 'Left side of the head'], ans: 1,
      why: 'The right upper quadrant (right head and neck, right upper limb, right thorax) drains to the right lymphatic duct. Everything else, including both lower limbs, goes to the thoracic duct.' }
  ]
});
