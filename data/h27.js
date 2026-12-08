ANAT.lesson({
  id: 'h27',
  hour: 27,
  module: 'pelvis',
  title: 'Reproductive organs, perineum and how the tubes were built',
  hook: 'Every embryo is given two sets of pipes and keeps only one. Know which pipe became which organ and the adult anatomy, the remnants and the anomalies all fall into place.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Imagine a builder who lays <b>two sets of pipes</b> in every new house before knowing who will live there. One set is the <b>mesonephric (Wolffian) duct</b>, the other the <b>paramesonephric (Mullerian) duct</b>. If the Y chromosome sends the signal <b>SRY</b>, a testis forms, keeps the Wolffian pipes for sperm and dissolves the Mullerian ones. With no signal, the Mullerian pipes stay and become tubes, uterus and upper vagina, and the Wolffian set withers.</p><p>Below the pelvic floor is the <b>perineum</b>, a diamond-shaped basement with two shelves in its front half, the superficial and deep pouches. One nerve, the <b>pudendal</b>, and one artery, the internal pudendal, serve the whole basement.</p>` },

    { t: 'fig', title: 'Prostate: lobes and zones',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="24" class="t-h">Prostate: classical lobes and McNeal zones</text>
<text x="20" y="46" class="t-s t-soft">Median section</text><text x="400" y="46" class="t-s t-soft">Axial section, anterior on top</text>
<path d="M90 92 Q185 40 290 92" class="f-none k-ink w3 rnd"/><text x="128" y="64" class="t-s t-soft">Bladder</text>
<ellipse cx="294" cy="64" rx="11" ry="24" transform="rotate(30 294 64)" class="f-d k-ink w2"/>
<rect x="322" y="70" width="16" height="300" rx="8" class="f-organ k-ink w2"/>
<text transform="translate(356 330) rotate(-90)" class="t-s t-soft">rectum: the finger feels the posterior lobe</text>
<g data-hs="ant"><path d="M100 104 L178 104 L192 234 L198 342 Q182 352 175 344 Q90 224 100 104 Z" class="f-grey k-ink w2"/><text x="108" y="150" class="lbl t-s">Anterior</text><text x="108" y="164" class="lbl t-s">(isthmus)</text></g>
<g data-hs="med"><path d="M184 104 L262 104 L196 232 Z" class="f-a k-ink w2"/><text x="196" y="124" class="lbl t-s">Median</text></g>
<g data-hs="post"><path d="M268 104 L282 104 Q300 224 215 344 L204 342 L198 236 Z" class="f-c k-ink w2"/><text x="222" y="215" class="lbl t-s">Posterior</text></g>
<g data-hs="ureth"><path d="M181 84 L194 234 L201 356" class="f-none k-B w6 rnd"/><text x="176" y="378" class="lbl">Urethra</text></g>
<g data-hs="ejd"><path d="M278 78 L198 232" class="f-none k-D w4 rnd"/><circle cx="196" cy="233" r="6" class="f-D k-ink w1"/><text x="200" y="98" class="lbl t-s">Ejac. duct</text></g>
<text x="20" y="415" class="t-s t-soft">The two lateral lobes lie on either side of this plane</text>
<g data-hs="plexus"><ellipse cx="550" cy="225" rx="158" ry="123" class="f-none k-vein w4 dash"/><text x="430" y="374" class="lbl">Prostatic venous plexus</text><text x="430" y="390" class="lbl t-s">valveless veins to Batson's vertebral plexus</text></g>
<g data-hs="pz"><ellipse cx="550" cy="225" rx="145" ry="110" class="f-c k-ink w2"/><text x="490" y="304" class="lbl">Peripheral zone 70%</text><text x="520" y="320" class="lbl t-s">(carcinoma)</text></g>
<g data-hs="afms"><path d="M450 148 Q550 78 650 148 Q550 124 450 148 Z" class="f-grey k-ink w2"/><path d="M550 86 L550 122" class="lead"/><text x="455" y="80" class="lbl">Anterior fibromuscular stroma</text></g>
<g data-hs="tz"><ellipse cx="550" cy="190" rx="56" ry="40" class="f-a k-ink w2"/><text x="538" y="162" class="lbl t-s t-b">BPH</text><text x="508" y="178" class="lbl t-s">Transition zone</text></g>
<circle cx="550" cy="202" r="8" class="f-white k-B w4"/>
<g data-hs="cz"><ellipse cx="550" cy="252" rx="52" ry="20" class="f-b k-ink w2"/><circle cx="534" cy="262" r="4" class="f-D k-none"/><circle cx="566" cy="262" r="4" class="f-D k-none"/><text x="516" y="252" class="lbl t-s">Central zone</text></g>
<text x="512" y="420" class="t-s t-soft">rectum behind</text>
</svg>`,
      hotspots: [
        { id: 'ant', label: 'Anterior lobe (isthmus)', text: 'Lies in front of the urethra. It is fibromuscular with little or no glandular tissue, so it rarely gives rise to adenoma or carcinoma.' },
        { id: 'med', label: 'Median lobe', text: 'The wedge between the urethra and the ejaculatory ducts. It enlarges in benign prostatic hyperplasia and bulges into the bladder behind the internal orifice as the uvula vesicae, acting as a ball valve.' },
        { id: 'post', label: 'Posterior lobe', text: 'Behind the urethra and below the ejaculatory ducts. It is the part felt on rectal examination and the classical site of primary carcinoma.' },
        { id: 'ureth', label: 'Prostatic urethra', text: 'Runs through the gland nearer its anterior surface. The gland is also traversed by the two ejaculatory ducts and the prostatic utricle.' },
        { id: 'ejd', label: 'Ejaculatory duct', text: 'Formed by the union of the vas deferens and the duct of the seminal vesicle. About 2 cm long, it opens on the seminal colliculus beside the prostatic utricle.' },
        { id: 'pz', label: 'Peripheral zone', text: 'About 70 percent of the glandular tissue, wrapping the back and sides. The commonest site of carcinoma, which is why cancers are palpable per rectum but obstruct late.' },
        { id: 'tz', label: 'Transition zone', text: 'A small zone, about 5 percent, around the urethra above the colliculus. It is the site of benign prostatic hyperplasia, so it obstructs early.' },
        { id: 'cz', label: 'Central zone', text: 'About 25 percent, a cone around the ejaculatory ducts. It is relatively resistant to both carcinoma and hyperplasia.' },
        { id: 'afms', label: 'Anterior fibromuscular stroma', text: 'A non-glandular apron of muscle and fibrous tissue in front of the urethra, corresponding to the old anterior lobe.' },
        { id: 'plexus', label: 'Prostatic venous plexus', text: 'Lies between the true and false capsules, receives the deep dorsal vein of the penis and drains to the internal iliac veins. Valveless links with the internal vertebral plexus of Batson carry prostatic cancer to the lumbar vertebrae and pelvis.' }
      ],
      caption: 'Two schematic sections of the prostate. Notice that hyperplasia arises next to the urethra and cancer at the back, next to the examining finger.' },

    { t: 'facts', title: 'Prostate in nine lines',
      items: [
        `A <b>fibromusculoglandular</b> organ shaped like an inverted cone: base against the bladder neck, apex on the perineal membrane, with anterior, posterior and two inferolateral surfaces.`,
        `<b>True capsule</b>: condensed peripheral part of the gland. <b>False capsule</b>: sheath of pelvic fascia. The <mark>prostatic venous plexus lies between the two</mark>.`,
        `Five classical lobes: anterior (isthmus, no glands), <b>median</b> (benign hyperplasia), <b>posterior</b> (carcinoma, felt per rectum) and two lateral.`,
        `McNeal zones: <mark>peripheral zone, commonest site of carcinoma; transition zone, site of benign hyperplasia</mark>; central zone; anterior fibromuscular stroma.`,
        `Arteries: inferior vesical, middle rectal and internal pudendal. Lymph: internal iliac, sacral and external iliac nodes.`,
        `Spread through valveless veins to <b>Batson's internal vertebral venous plexus</b> explains osteoblastic secondaries in the lumbar spine.`,
        `<b>Corpora amylacea</b>: small lamellated bodies of condensed secretion in the acini, more numerous with age.`,
        `The cavernous nerves from the inferior hypogastric plexus run in <b>neurovascular bundles posterolateral to the gland</b>. Preserving them in nerve-sparing radical prostatectomy protects erection.`,
        `The prostate arises as endodermal buds from the prostatic urethra (urogenital sinus). Its female homologue is the paraurethral glands of Skene.`
      ] },

    { t: 'facts', title: 'Male ducts, glands and the penis',
      items: [
        `<b>Vas deferens</b> (about 45 cm): from the tail of the epididymis through the inguinal canal, hooks around the lateral side of the inferior epigastric artery, crosses the external iliac vessels, then <mark>crosses above the ureter</mark> to reach the base of the bladder, where it dilates as the ampulla medial to the seminal vesicle.`,
        `<b>Seminal vesicle</b>: a coiled blind tube about 5 cm long on the base of the bladder. It does not store sperm. Its alkaline, fructose-rich fluid forms the greater part of the semen.`,
        `<b>Bulbourethral glands (Cowper)</b> lie in the deep perineal pouch beside the membranous urethra, but their ducts pierce the perineal membrane and <mark>open into the bulbar (spongy) urethra</mark>.`,
        `Penis: root (bulb and two crura) and body (two corpora cavernosa and the corpus spongiosum, which carries the urethra and expands as the glans).`,
        `Fasciae: superficial <b>dartos</b> fascia, continuous with Colles' fascia, and deep <b>Buck's</b> fascia, which encloses all three corpora. The deep dorsal vein, dorsal arteries and dorsal nerves lie beneath Buck's fascia, and the superficial dorsal vein lies outside it.`,
        `Arteries, all from the <b>internal pudendal</b>: deep artery (corpus cavernosum, helicine arteries, erection), dorsal artery (glans and skin) and artery of the bulb (bulb and corpus spongiosum).`,
        `The <b>deep dorsal vein</b> passes under the pubic symphysis to the <b>prostatic venous plexus</b>. The superficial dorsal vein drains to the great saphenous vein.`,
        `Lymph: <mark>glans to the deep inguinal node of Cloquet</mark> and external iliac nodes, skin and prepuce to superficial inguinal nodes, corpora to internal iliac nodes.`,
        `"<b>Point and shoot</b>": erection is parasympathetic (S2 to S4, pelvic splanchnics). Emission is sympathetic (L1, L2), which also closes the bladder neck. Ejaculation adds rhythmic contraction of bulbospongiosus through the pudendal nerve.`
      ] },

    { t: 'fig', title: 'Uterus, tube, ligaments and the ureter',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Uterus from the front: tube, ligaments, artery over ureter</text>
<text x="500" y="48" class="t-s t-soft">(tube and ovary removed on this side)</text>
<path d="M302 312 L418 312 L408 450 L312 450 Z" class="f-c k-ink w2"/><text x="340" y="425" class="t-s t-soft">Vagina</text>
<g data-hs="cardinal"><polygon points="394,264 394,326 650,356 650,264" class="f-b k-ink w1"/><text x="505" y="312" class="lbl">Transverse cervical</text><text x="505" y="328" class="lbl">(cardinal) ligament</text></g>
<g data-hs="round"><path d="M304 136 Q260 300 60 345" class="f-none k-D w4 rnd"/><text x="20" y="372" class="lbl">Round ligament: inguinal</text><text x="20" y="388" class="lbl">canal to labium majus</text></g>
<g data-hs="ovlig"><path d="M198 202 L306 142" class="f-none k-E w4 rnd"/><text x="186" y="152" class="lbl">Ovarian lig.</text></g>
<path d="M300 110 Q360 70 420 110 Q430 180 395 250 L392 330 L328 330 L325 250 Q290 180 300 110 Z" class="f-muscle2 k-ink w2"/>
<path d="M326 128 L394 128 L363 236 L363 322 L357 322 L357 236 Z" class="f-white k-ink w1"/>
<text x="342" y="113" class="t-s">Fundus</text><text x="311" y="204" class="t-s">Body</text><text x="322" y="296" text-anchor="end" class="t-s t-soft">Cervix</text>
<g data-hs="isth"><path d="M302 116 L232 110" class="f-none k-C w6 rnd"/><text x="238" y="98" class="lbl">Isthmus</text></g>
<g data-hs="amp"><path d="M232 110 Q140 96 98 148" class="f-none k-C w12 rnd"/><text x="120" y="84" class="lbl">Ampulla</text></g>
<g data-hs="inf"><path d="M98 148 L84 172 M98 148 L98 178 M98 148 L112 174" class="f-none k-C w4 rnd"/><text x="6" y="192" class="lbl">Infundibulum</text></g>
<g data-hs="susp"><path d="M132 210 L22 262" class="f-none k-E w8 rnd o50"/><path d="M132 210 L22 262" class="f-none k-art w2"/><text x="15" y="286" class="lbl">Suspensory lig.</text><text x="15" y="302" class="lbl t-s">(ovarian vessels)</text></g>
<g data-hs="ovary"><ellipse cx="165" cy="205" rx="34" ry="22" class="f-a k-ink w2"/><text x="146" y="210" class="lbl">Ovary</text></g>
<g data-hs="ureter"><path d="M612 62 Q600 200 470 264 Q428 292 424 440" class="f-none k-A w8 rnd"/><text x="626" y="110" class="lbl">Ureter</text><text x="436" y="470" class="t-s t-soft">to bladder</text></g>
<g data-hs="utart"><path d="M664 234 Q520 250 402 276 q16 -14 6 -36 q18 -14 12 -36 q16 -16 8 -36 q8 -18 2 -34" class="f-none k-art w4 rnd"/><path d="M430 134 Q500 104 560 76" class="f-none k-art w3 dash"/><circle cx="470" cy="263" r="15" class="f-none k-ink w2 dash"/><text x="590" y="222" class="lbl t-art">Uterine artery</text><text x="425" y="78" class="lbl t-s">meets ovarian a.</text></g>
</svg>`,
      hotspots: [
        { id: 'isth', label: 'Isthmus and intramural part', text: 'The narrow medial third of the tube, continuing through the uterine wall as the intramural part, the narrowest segment. Tubal ligation is done at the isthmus, and an ectopic here ruptures early.' },
        { id: 'amp', label: 'Ampulla', text: 'The widest and longest part, about half the tube. It is the usual site of fertilisation and the commonest site of ectopic pregnancy.' },
        { id: 'inf', label: 'Infundibulum', text: 'Funnel-shaped lateral end opening into the peritoneal cavity through the abdominal ostium. Its fimbriae sweep the ovary, and one, the ovarian fimbria, is attached to it.' },
        { id: 'ovary', label: 'Ovary', text: 'Lies in the ovarian fossa on the side wall of the pelvis. It is covered by germinal epithelium (simple cuboidal), not by peritoneum. Lymph goes to para-aortic nodes.' },
        { id: 'ovlig', label: 'Ligament of the ovary', text: 'Joins the uterine pole of the ovary to the cornu of the uterus, just below and behind the tube. Derived from the upper part of the gubernaculum.' },
        { id: 'susp', label: 'Suspensory (infundibulopelvic) ligament', text: 'The lateral part of the broad ligament running to the pelvic brim. It carries the ovarian vessels, nerves and lymphatics. The ureter lies just behind it at the brim, where it can be injured when the ligament is clamped.' },
        { id: 'round', label: 'Round ligament of the uterus', text: 'From the cornu, in front of and below the tube, through the deep inguinal ring and canal to the labium majus. It holds the uterus anteverted and carries lymph from the cornu to the superficial inguinal nodes.' },
        { id: 'cardinal', label: 'Transverse cervical ligament (Mackenrodt)', text: 'A fan of condensed pelvic fascia from the cervix and lateral fornix to the side wall of the pelvis, in the base of the broad ligament. It is the most important ligamentous support of the uterus.' },
        { id: 'utart', label: 'Uterine artery', text: 'From the anterior division of the internal iliac. It crosses above the ureter about 2 cm lateral to the cervix, then climbs the side of the uterus in a tortuous course and anastomoses with the ovarian artery near the cornu.' },
        { id: 'ureter', label: 'Ureter', text: 'Runs forwards in the base of the broad ligament beneath the uterine artery, then close to the lateral fornix of the vagina to reach the bladder. "Water under the bridge".' }
      ],
      caption: 'Schematic anterior view of the uterus with the left broad ligament spread out. Notice the dashed circle, where the uterine artery bridges the ureter.' },

    { t: 'facts', title: 'Ovary and uterine tube',
      items: [
        `<mark>Ovarian fossa</mark>: external iliac vessels above, ureter and internal iliac artery behind, obliterated umbilical artery in front, and the <b>obturator nerve and vessels</b> on its floor.`,
        `Because the obturator nerve lies against the ovary, ovarian disease can refer pain to the <b>medial side of the thigh</b> as far as the knee.`,
        `Ligaments: <b>suspensory (infundibulopelvic)</b> ligament with the ovarian vessels, <b>ligament of the ovary</b> to the uterine cornu, and the <b>mesovarium</b> attaching it to the back of the broad ligament.`,
        `Ovarian artery: from the aorta at <b>L2</b>, just below the renal arteries. Veins: <mark>right ovarian to the inferior vena cava, left ovarian to the left renal vein</mark>.`,
        `Lymph from the ovary and tube follows the ovarian vessels to the <b>para-aortic nodes</b>.`,
        `The "germinal epithelium" is <b>simple cuboidal</b> epithelium on the surface of the ovary. The name is a misnomer: germ cells come from the yolk sac wall.`,
        `Uterine tube, about 10 cm, from lateral to medial: infundibulum, <b>ampulla</b>, isthmus, intramural part. It lies in the free upper edge of the broad ligament and is lined by ciliated simple columnar epithelium with peg cells.`
      ] },

    { t: 'photo', title: 'The broad ligament, for real', file: 'Gray1161.png',
      caption: `<p>The uterus and right broad ligament seen <b>from behind</b>, with the ligament spread out. Follow the uterine tube along the free upper edge to its fimbriated end, then find the ovary hanging from the back of the ligament by its mesovarium and joined to the uterus by the ligament of the ovary. The small tubules between tube and ovary are the <b>epoophoron</b>, a Wolffian remnant.</p>`,
      credit: 'Henry Vandyke Carter, Gray\'s Anatomy (1918), public domain',
      alt: 'Engraving of the uterus and right broad ligament from behind showing the uterine tube, ovary and epoophoron' },

    { t: 'facts', title: 'Uterus: position, supports and artery',
      items: [
        `Parts: fundus (above the tubal openings), body, isthmus and cervix. The non-pregnant uterus measures about 7.5 by 5 by 2.5 cm.`,
        `<mark>Anteversion</mark>: forward angle of about 90° between the long axes of the cervix and vagina. <mark>Anteflexion</mark>: forward bend of about 120 to 125° between the body and cervix.`,
        `Front: the bladder, with the vesicouterine pouch. Behind: the rectouterine pouch with coils of ileum and sigmoid colon. Side: broad ligament and uterine vessels.`,
        `Primary supports, muscular: <b>pelvic diaphragm, perineal body, urogenital diaphragm</b>. Primary supports, ligamentous: <b>transverse cervical (most important)</b>, uterosacral, pubocervical and the round ligament, which maintains anteversion.`,
        `Secondary supports are peritoneal folds of doubtful value: broad ligaments, uterovesical and rectovaginal folds.`,
        `Broad ligament parts: mesosalpinx, mesovarium, mesometrium and the suspensory ligament of the ovary. Contents: uterine tube, round ligament, ligament of the ovary, uterine and ovarian vessels, nerves, lymphatics, epoophoron and paroophoron, with the ureter in its base.`,
        `Uterine artery inside the wall: <b>arcuate, then radial, then basal (straight) and spiral arteries</b>. Spiral arteries supply the functional layer and are shed at menstruation.`,
        `Weakness of the supports, especially after childbirth, gives <b>prolapse</b>. The uterus first becomes retroverted so that it lies in the axis of the vagina, then descends.`
      ] },

    { t: 'table', title: 'Lymph drainage of the uterus by part',
      head: ['Part', 'Nodes', 'Route'],
      rows: [
        ['Fundus and upper body', 'Para-aortic', 'With the ovarian vessels'],
        ['Cornu', 'Superficial inguinal', 'Along the round ligament'],
        ['Lower body', 'External iliac', 'Through the broad ligament'],
        ['Cervix', 'External iliac, internal iliac, obturator, sacral', 'Along uterine vessels and uterosacral ligaments'],
        ['Vagina, upper and middle', 'External and internal iliac', 'With vaginal vessels'],
        ['Vagina below the hymen, vulva', 'Superficial inguinal', 'With the perineal skin']
      ] },

    { t: 'reveal', title: 'Think first: two pains of labour',
      q: 'Pain from the body of the uterus and pain from the perineum travel by different nerves. Which roots carry each, and what does that mean for nerve blocks?',
      a: `<p><b>Body and fundus</b>: afferents run with sympathetic fibres through the hypogastric plexuses to <b>T10 to L1</b>. <b>Cervix and upper vagina</b>: with the pelvic splanchnics to <b>S2 to S4</b>. <b>Lower vagina and perineum</b>: somatic, by the pudendal nerve, S2 to S4.</p><p>An epidural covering T10 to S4 relieves both contraction pain and delivery pain. A <b>pudendal block</b> at the ischial spine numbs only the perineum and lower vagina, good for episiotomy or forceps, but the mother still feels contractions.</p>` },

    { t: 'facts', title: 'Cervix and vagina',
      items: [
        `Cervix is about <b>2.5 cm</b> long with supravaginal and vaginal parts. The supravaginal part is related in front to the bladder without peritoneum between, and laterally to the ureter and uterine artery.`,
        `Endocervix: simple columnar, mucus secreting. Ectocervix: stratified squamous non-keratinised. The area between the original and the new squamocolumnar junction is the <mark>transformation zone</mark>, where cervical intraepithelial neoplasia and carcinoma begin.`,
        `The vault of the vagina forms anterior, posterior and two lateral <b>fornices</b>. The posterior wall (9 cm) is longer than the anterior (7.5 cm), so the <b>posterior fornix</b> is deepest.`,
        `Only the posterior fornix is covered by peritoneum: it is the floor of the <mark>pouch of Douglas</mark>. A needle passed through it (culdocentesis) samples blood or pus from the pouch.`,
        `Vaginal epithelium is <b>stratified squamous non-keratinised</b> and rich in glycogen. The wall has <b>no glands</b>: it is moistened by cervical mucus and transudate.`,
        `Nerves: the upper part is autonomic and insensitive to cutting, and the lower part is supplied by the pudendal nerve and is very sensitive.`,
        `Vestibule openings: urethra, vagina, the ducts of the <b>greater vestibular glands (Bartholin)</b> posterolaterally between the hymen and labium minus, and the paraurethral ducts. The bulbs of the vestibule match the bulb of the penis.`
      ] },

    { t: 'photo', title: 'The cavity outlined by contrast', file: 'Hysterosalpingography Normal.png',
      caption: `<p>A normal hysterosalpingogram. Contrast run in through the cervix fills the <b>triangular uterine cavity</b>, then each thin <b>isthmus</b>, widens in the <b>ampulla</b>. When the tubes are open, contrast then spills into the peritoneal cavity. This spill is a reminder that the female peritoneal cavity communicates with the exterior.</p>`,
      credit: 'Jmarchn, Wikimedia Commons, CC BY-SA 3.0',
      alt: 'Hysterosalpingogram showing a normal triangular uterine cavity and both uterine tubes' },

    { t: 'fig', title: 'The two perineal pouches',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Male perineum, coronal section: the two pouches</text>
<path d="M280 54 Q360 38 440 54 L415 112 L305 112 Z" class="f-a k-ink w2"/><text x="338" y="84" class="t-s">Bladder</text>
<path d="M305 112 L415 112 Q428 160 394 198 L326 198 Q292 160 305 112 Z" class="f-C k-ink w2 o50"/><text x="368" y="150" class="t-s">Prostate</text>
<rect x="122" y="60" width="30" height="175" class="f-muscle k-ink w2"/><rect x="568" y="60" width="30" height="175" class="f-muscle k-ink w2"/>
<text transform="translate(141 230) rotate(-90)" class="t-s t-inv">Obt. internus</text>
<g data-hs="recess"><polygon points="152,132 152,225 205,225 205,212 322,212 312,205" class="f-fat k-none"/><polygon points="152,132 152,225 205,225 205,212 322,212 312,205" transform="translate(720 0) scale(-1 1)" class="f-fat k-none"/><path d="M112 180 L172 186" class="lead"/><text x="4" y="172" class="lbl t-s">Anterior recess of</text><text x="4" y="186" class="lbl t-s">ischioanal fossa</text></g>
<g data-hs="lev"><polygon points="152,110 152,132 312,205 322,188" class="f-muscle k-ink w2"/><polygon points="152,110 152,132 312,205 322,188" transform="translate(720 0) scale(-1 1)" class="f-muscle k-ink w2"/><path d="M84 100 L200 138" class="lead"/><text x="4" y="100" class="lbl">Levator ani</text></g>
<rect x="150" y="225" width="56" height="80" rx="14" class="f-bone k-ink w2"/><rect x="514" y="225" width="56" height="80" rx="14" class="f-bone k-ink w2"/>
<text x="150" y="324" class="t-s t-soft">ramus</text>
<g data-hs="deep"><rect x="206" y="212" width="308" height="56" class="f-b k-none"/><path d="M206 212 H514" class="f-none k-ink w2 dash"/><rect x="216" y="232" width="74" height="18" rx="6" class="f-muscle2 k-ink w1"/><rect x="430" y="232" width="74" height="18" rx="6" class="f-muscle2 k-ink w1"/><path d="M100 238 L222 240" class="lead"/><text x="4" y="236" class="lbl">Deep perineal</text><text x="4" y="252" class="lbl">pouch</text></g>
<g data-hs="sup"><path d="M206 274 L514 274 L514 305 Q511 392 470 392 L250 392 Q209 392 206 305 Z" class="f-a k-none"/><path d="M100 366 L236 366" class="lead"/><text x="4" y="362" class="lbl">Superficial</text><text x="4" y="378" class="lbl">perineal pouch</text></g>
<g data-hs="colles"><path d="M206 305 Q209 392 250 392 L470 392 Q511 392 514 305" class="f-none k-D w4 rnd"/><path d="M604 400 L498 388" class="lead"/><text x="606" y="406" class="lbl">Colles' fascia</text></g>
<g data-hs="pm"><path d="M206 271 H514" class="f-none k-E w6"/><path d="M604 324 L512 273" class="lead"/><text x="606" y="322" class="lbl">Perineal</text><text x="606" y="338" class="lbl">membrane</text></g>
<g data-hs="crus"><ellipse cx="242" cy="310" rx="33" ry="26" class="f-muscle k-ink w2"/><ellipse cx="242" cy="310" rx="22" ry="16" class="f-c k-ink w1"/><ellipse cx="478" cy="310" rx="33" ry="26" class="f-muscle k-ink w2"/><ellipse cx="478" cy="310" rx="22" ry="16" class="f-c k-ink w1"/><path d="M110 304 L212 308" class="lead"/><text x="4" y="300" class="lbl">Crus and</text><text x="4" y="316" class="lbl t-s">ischiocavernosus</text></g>
<g data-hs="bulb"><ellipse cx="360" cy="326" rx="52" ry="44" class="f-muscle k-ink w2"/><ellipse cx="360" cy="326" rx="40" ry="33" class="f-c k-ink w1"/><path d="M360 458 L360 372" class="lead"/><text x="270" y="474" class="lbl">Bulb and bulbospongiosus</text></g>
<path d="M360 100 L360 330" class="f-none k-A w6 rnd"/>
<g data-hs="sph"><ellipse cx="360" cy="240" rx="34" ry="19" class="f-muscle k-ink w2 o50"/><path d="M604 208 L392 234" class="lead"/><text x="606" y="200" class="lbl">Sphincter</text><text x="606" y="216" class="lbl">urethrae</text></g>
<g data-hs="cowper"><circle cx="310" cy="246" r="9" class="f-D k-ink w2"/><circle cx="410" cy="246" r="9" class="f-D k-ink w2"/><path d="M604 268 L420 248" class="lead"/><text x="606" y="262" class="lbl">Bulbourethral</text><text x="606" y="278" class="lbl">gland</text></g>
<path d="M120 428 H600" class="f-none k-ink w3"/><text x="130" y="446" class="t-s t-soft">skin</text>
</svg>`,
      hotspots: [
        { id: 'lev', label: 'Levator ani', text: 'The pelvic floor. Everything below it is perineum. Its fibres hold the prostate (levator prostatae) or vagina (pubovaginalis) and insert into the perineal body.' },
        { id: 'recess', label: 'Anterior recess of the ischioanal fossa', text: 'A forward extension of the fossa above the perineal membrane, between levator ani and obturator internus. Modern accounts regard the deep pouch as open above into this space.' },
        { id: 'deep', label: 'Deep perineal pouch (space)', text: 'Above the perineal membrane. Contains the membranous urethra, sphincter urethrae, deep transverse perineal muscles, the bulbourethral glands in the male, and the internal pudendal vessels with the dorsal nerve of the penis or clitoris.' },
        { id: 'sph', label: 'Sphincter urethrae', text: 'Voluntary external urethral sphincter around the membranous urethra, supplied by the perineal branch of the pudendal nerve (S2 to S4).' },
        { id: 'cowper', label: 'Bulbourethral gland of Cowper', text: 'Lies in the deep pouch, but its duct pierces the perineal membrane to open into the bulbar urethra in the superficial pouch. The female equivalent, the greater vestibular gland of Bartholin, lies in the superficial pouch.' },
        { id: 'pm', label: 'Perineal membrane', text: 'A tough triangular sheet stretched between the ischiopubic rami. It gives attachment to the root of the penis or clitoris and has a free posterior border, where Colles\' fascia fuses with it.' },
        { id: 'sup', label: 'Superficial perineal pouch', text: 'Between the perineal membrane and Colles\' fascia. Contains the root of the penis or clitoris with its muscles, the superficial transverse perineal muscles, Bartholin\'s glands in the female, and the perineal branches of the pudendal nerve and vessels. Urine from a ruptured bulbar urethra collects here.' },
        { id: 'crus', label: 'Crus and ischiocavernosus', text: 'Each crus is attached to the ischiopubic ramus and continues as a corpus cavernosum. Ischiocavernosus compresses it to maintain erection.' },
        { id: 'bulb', label: 'Bulb of penis and bulbospongiosus', text: 'The bulb is attached to the underside of the perineal membrane and continues as the corpus spongiosum, carrying the urethra. Bulbospongiosus empties the urethra after micturition and at ejaculation.' },
        { id: 'colles', label: 'Colles\' fascia', text: 'Membranous layer of the superficial fascia of the perineum. Attached behind to the posterior border of the perineal membrane and at the sides to the ischiopubic rami, and continuous in front with dartos and Scarpa\'s fascia.' }
      ],
      caption: 'Schematic coronal section through the male urogenital triangle. Notice that the gland sits in the deep pouch but the bulb it drains into is in the superficial pouch.' },

    { t: 'table', title: 'Superficial versus deep pouch',
      head: ['', 'Superficial pouch', 'Deep pouch'],
      rows: [
        ['Limits', 'Colles\' fascia below, perineal membrane above', 'Perineal membrane below, open to the anterior recess above'],
        ['Erectile tissue', 'Bulb and crura (root of penis or clitoris)', 'None'],
        ['Muscles', 'Bulbospongiosus, ischiocavernosus, superficial transverse perinei', 'Sphincter urethrae, deep transverse perinei'],
        ['Urethra', 'Bulbar (spongy) part', 'Membranous part'],
        ['Glands', 'Greater vestibular (Bartholin), female', 'Bulbourethral (Cowper), male'],
        ['Nerves and vessels', 'Perineal nerve and vessels, posterior scrotal or labial branches', 'Dorsal nerve and artery of penis or clitoris, artery of the bulb']
      ] },

    { t: 'facts', title: 'Perineum: nerve, artery, body and leaks',
      items: [
        `The perineum is a <b>diamond</b>: pubic symphysis, ischiopubic rami, ischial tuberosities, sacrotuberous ligaments, coccyx. A line between the tuberosities splits it into the <b>urogenital triangle</b> in front and the <b>anal triangle</b> behind.`,
        `<mark>Pudendal nerve, S2, S3, S4</mark>: leaves through the greater sciatic foramen, crosses the sacrospinous ligament near the ischial spine, and enters the perineum through the lesser sciatic foramen.`,
        `In the pudendal canal it gives the <b>inferior rectal nerve</b>, then divides into the <b>perineal nerve</b> (muscles of both pouches, posterior scrotal or labial skin) and the <b>dorsal nerve of the penis or clitoris</b>.`,
        `<b>Pudendal block</b>: the needle is guided to the <mark>ischial spine</mark> by a finger in the vagina and passed through the sacrospinous ligament.`,
        `Internal pudendal artery branches: inferior rectal, perineal, artery of the bulb, urethral, deep artery and dorsal artery of the penis or clitoris.`,
        `<b>Perineal body</b> (central tendon): a fibromuscular knot between the anal canal and the bulb or vagina. Attached to it: bulbospongiosus, superficial and deep transverse perinei of both sides, external anal sphincter, fibres of levator ani and the longitudinal muscle of the rectum.`,
        `<b>Episiotomy</b>: the mediolateral cut divides skin, posterior vaginal wall, bulbospongiosus and the transverse perineal muscles, and avoids the anal sphincter. The median cut splits the perineal body: less bleeding, but it may extend into the sphincter.`,
        `Rupture of the bulbar urethra: urine fills the superficial pouch, scrotum and penis and climbs the anterior abdominal wall <b>deep to Scarpa's fascia</b>. It cannot enter the thigh because that fascia is fixed to the fascia lata, and cannot pass backwards because Colles' fascia is fixed to the posterior border of the perineal membrane.`
      ] },

    { t: 'fig', title: 'Who keeps which duct',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Two ducts, one sinus: who keeps what</text>
<text x="308" y="70" class="t-b">Indifferent embryo</text>
<g data-hs="sry"><rect x="20" y="42" width="230" height="46" rx="10" class="f-B k-ink w2"/><text x="32" y="61" class="lbl t-b t-inv">SRY present: testis</text><text x="32" y="78" class="lbl t-s t-inv">AMH (Sertoli) + testosterone (Leydig)</text></g>
<g data-hs="nosry"><rect x="470" y="42" width="230" height="46" rx="10" class="f-C k-ink w2"/><text x="482" y="61" class="lbl t-b t-inv">No SRY: ovary</text><text x="482" y="78" class="lbl t-s t-inv">no AMH, no testosterone</text></g>
<g transform="translate(0 104)"><rect x="270" y="0" width="180" height="84" rx="10" class="f-grey k-ink w2"/><text x="284" y="38" class="t-b">Mesonephric duct</text><text x="284" y="56" class="t-s">(Wolffian)</text><path d="M270 42 H250" class="f-none k-ink w4"/><path d="M450 42 H470" class="f-none k-ink w3 dot"/>
<g data-hs="wolffm"><rect x="20" y="0" width="230" height="84" rx="10" class="f-b k-ink w2"/><text x="32" y="22" class="lbl t-s t-b">PERSISTS (testosterone)</text><text x="32" y="40" class="lbl t-s">Epididymis, ductus deferens,</text><text x="32" y="56" class="lbl t-s">seminal vesicle, ejaculatory duct</text><text x="32" y="74" class="lbl t-s">"SEED"</text></g>
<g data-hs="wolfff"><rect x="470" y="0" width="230" height="84" rx="10" class="f-white k-ink w2 dash"/><text x="482" y="22" class="lbl t-s t-b">REGRESSES</text><text x="482" y="40" class="lbl t-s">Remnants: epoophoron,</text><text x="482" y="56" class="lbl t-s">paroophoron, Gartner's duct</text></g></g>
<g transform="translate(0 206)"><rect x="270" y="0" width="180" height="84" rx="10" class="f-grey k-ink w2"/><text x="284" y="38" class="t-b">Paramesonephric duct</text><text x="284" y="56" class="t-s">(Mullerian)</text><path d="M270 42 H250" class="f-none k-ink w3 dot"/><path d="M450 42 H470" class="f-none k-ink w4"/>
<g data-hs="mullm"><rect x="20" y="0" width="230" height="84" rx="10" class="f-white k-ink w2 dash"/><text x="32" y="22" class="lbl t-s t-b">REGRESSES (AMH)</text><text x="32" y="40" class="lbl t-s">Remnants: appendix of testis,</text><text x="32" y="56" class="lbl t-s">prostatic utricle</text></g>
<g data-hs="mullf"><rect x="470" y="0" width="230" height="84" rx="10" class="f-c k-ink w2"/><text x="482" y="22" class="lbl t-s t-b">PERSISTS</text><text x="482" y="40" class="lbl t-s">Uterine tubes, uterus, cervix,</text><text x="482" y="56" class="lbl t-s">upper vagina</text></g></g>
<g transform="translate(0 308)"><rect x="270" y="0" width="180" height="84" rx="10" class="f-grey k-ink w2"/><text x="284" y="38" class="t-b">Urogenital sinus</text><text x="284" y="56" class="t-s">(endoderm)</text><path d="M270 42 H250 M450 42 H470" class="f-none k-ink w4"/>
<g data-hs="ugsm"><rect x="20" y="0" width="230" height="84" rx="10" class="f-b k-ink w2"/><text x="32" y="38" class="lbl t-s">Bladder (except trigone), urethra,</text><text x="32" y="54" class="lbl t-s">prostate, bulbourethral glands</text></g>
<g data-hs="ugsf"><rect x="470" y="0" width="230" height="84" rx="10" class="f-c k-ink w2"/><text x="482" y="22" class="lbl t-s">Bladder (except trigone), urethra,</text><text x="482" y="38" class="lbl t-s">lower vagina (sinovaginal bulbs),</text><text x="482" y="54" class="lbl t-s">Skene's and Bartholin's glands,</text><text x="482" y="70" class="lbl t-s">vestibule</text></g></g>
<g transform="translate(0 410)"><rect x="270" y="0" width="180" height="84" rx="10" class="f-grey k-ink w2"/><text x="284" y="46" class="t-b">Gubernaculum</text><path d="M270 42 H250 M450 42 H470" class="f-none k-ink w4"/>
<g data-hs="gubm"><rect x="20" y="0" width="230" height="84" rx="10" class="f-b k-ink w2"/><text x="32" y="38" class="lbl t-s">Gubernaculum testis</text><text x="32" y="54" class="lbl t-s">(guides the testis to the scrotum)</text></g>
<g data-hs="gubf"><rect x="470" y="0" width="230" height="84" rx="10" class="f-c k-ink w2"/><text x="482" y="38" class="lbl t-s">Ligament of the ovary +</text><text x="482" y="54" class="lbl t-s">round ligament of the uterus</text></g></g>
</svg>`,
      hotspots: [
        { id: 'sry', label: 'SRY and the testis', text: 'The SRY gene on the short arm of the Y chromosome turns the indifferent gonad into a testis by about week 7. Sertoli cells make anti-Mullerian hormone, and Leydig cells make testosterone from about week 8.' },
        { id: 'nosry', label: 'No SRY: the ovary', text: 'Without SRY the gonad becomes an ovary. Female internal ducts need no ovarian hormone: they form simply because AMH and testosterone are absent.' },
        { id: 'wolffm', label: 'Mesonephric duct in the male', text: 'Under testosterone it forms the Seminal vesicle, Epididymis, Ejaculatory duct and Ductus deferens. Mesonephric tubules form the efferent ductules. Its blind cranial end is the appendix of the epididymis.' },
        { id: 'wolfff', label: 'Mesonephric remnants in the female', text: 'Epoophoron and paroophoron in the broad ligament, and Gartner\'s duct, which may form a cyst in the lateral wall of the vagina. In both sexes the duct also gives the ureteric bud and the trigone.' },
        { id: 'mullm', label: 'Paramesonephric remnants in the male', text: 'Appendix of the testis (cranial end) and the prostatic utricle (caudal end), the male homologue of the uterus and vagina. Failure of AMH leaves a uterus and tubes in a male.' },
        { id: 'mullf', label: 'Paramesonephric duct in the female', text: 'The unfused cranial parts form the uterine tubes. The fused caudal parts form the uterovaginal canal: uterus, cervix and upper vagina.' },
        { id: 'ugsm', label: 'Urogenital sinus in the male', text: 'Bladder apart from the trigone, prostatic, membranous and most of the penile urethra, and the prostate and bulbourethral glands as endodermal buds.' },
        { id: 'ugsf', label: 'Urogenital sinus in the female', text: 'Bladder, the whole urethra, vestibule, the lower vagina from the sinovaginal bulbs, and the paraurethral (Skene) and greater vestibular (Bartholin) glands.' },
        { id: 'gubm', label: 'Gubernaculum testis', text: 'A mesenchymal cord from the lower pole of the testis to the scrotal swelling. It guides descent and persists as a short scrotal ligament.' },
        { id: 'gubf', label: 'Gubernaculum in the female', text: 'It becomes attached to the uterus at the cornu. The part above becomes the ligament of the ovary and the part below the round ligament of the uterus, which is why the ovary stops in the pelvis.' }
      ],
      caption: 'Flow chart of the embryonic genital ducts. Solid arrows mean the structure persists, dotted arrows mean it regresses to remnants.' },

    { t: 'table', title: 'External genitalia: matching pairs',
      head: ['Embryonic structure', 'Male', 'Female'],
      rows: [
        ['Genital tubercle', 'Glans and body of penis', 'Clitoris'],
        ['Urogenital (urethral) folds', 'Penile urethra, ventral penis', 'Labia minora'],
        ['Labioscrotal swellings', 'Scrotum', 'Labia majora'],
        ['Urogenital sinus glands', 'Prostate', 'Paraurethral glands (Skene)'],
        ['Urogenital sinus glands', 'Bulbourethral (Cowper)', 'Greater vestibular (Bartholin)'],
        ['Erectile bulb', 'Bulb of penis', 'Bulbs of vestibule'],
        ['Gubernaculum', 'Gubernaculum testis', 'Ovarian ligament and round ligament'],
        ['Processus vaginalis', 'Tunica vaginalis', 'Canal of Nuck (normally obliterated)']
      ] },

    { t: 'steps', title: 'Building the system, week by week',
      items: [
        { h: 'Weeks 4 to 6: germ cells arrive', p: 'Primordial germ cells from the wall of the yolk sac migrate along the dorsal mesentery of the hindgut into the genital ridges. The gonad is indifferent, and both duct pairs are present.' },
        { h: 'Week 7: SRY decides', p: 'With SRY, the medullary cords form seminiferous cords and the testis appears. Without it, cortical cords surround the germ cells as primordial follicles.' },
        { h: 'Weeks 8 to 12: ducts are sorted', p: 'AMH removes the Mullerian ducts in the male, and testosterone keeps the Wolffian ducts. In the female the Mullerian ducts fuse in the midline to form the uterovaginal canal.' },
        { h: 'The vagina gets two origins', p: 'The fused Mullerian tip touches the urogenital sinus at the sinus tubercle. Sinovaginal bulbs grow from the sinus, form the vaginal plate and canalise. Upper vagina is Mullerian, lower vagina is from the sinus, and the hymen marks the join.' },
        { h: 'By week 12: outside is sexed', p: 'Dihydrotestosterone makes the genital tubercle a penis, fuses the urethral folds into the penile urethra and fuses the labioscrotal swellings into the scrotum. Without it they stay open as clitoris, labia minora and labia majora.' },
        { h: 'Descent of the gonads', p: 'The testis reaches the iliac fossa by about month 3, rests at the deep inguinal ring from months 4 to 6, passes through the canal in month 7 and is in the scrotum by about month 9, guided by the gubernaculum behind the processus vaginalis. The ovary descends only to the pelvis.' }
      ] },

    { t: 'photo', title: 'When the two ducts fail to fuse', file: 'Bicornuate Uterus.jpg',
      caption: `<p>A surgical specimen of a <b>bicornuate uterus</b> seen from behind. Instead of one rounded fundus there are two horns separated by a deep cleft, because the two paramesonephric ducts fused only in their lower part. Each horn carries its own uterine tube. Compare this with a septate uterus, where the outside is normal and only an internal partition remains.</p>`,
      credit: 'Ed Uthman MD, Wikimedia Commons, public domain',
      alt: 'Photograph of a resected bicornuate uterus with two separate horns seen from behind' },

    { t: 'reveal', title: 'Think first: Bartholin versus Cowper',
      q: 'The greater vestibular gland and the bulbourethral gland are homologues. Are they in the same perineal pouch?',
      a: `<p>No. <b>Bartholin's gland</b> lies in the <b>superficial</b> pouch, under the back end of the bulb of the vestibule, and opens into the vestibule. <b>Cowper's gland</b> lies in the <b>deep</b> pouch, and only its duct enters the superficial pouch to open into the bulbar urethra.</p>` },

    { t: 'clinical', title: 'At the bedside',
      items: [
        { h: 'Mullerian anomalies', p: 'Complete failure of fusion gives uterus didelphys (two uteri, two cervices, often a double vagina). Partial failure gives a bicornuate uterus. Failure to resorb the midline partition gives a septate uterus, with a normal outer contour. Agenesis of the ducts gives Mayer-Rokitansky-Kuster-Hauser syndrome: absent uterus and upper vagina with normal ovaries and a 46,XX karyotype. Renal anomalies often coexist.' },
        { h: 'Hypospadias and epispadias', p: 'Hypospadias: the urethral folds fail to fuse, so the urethra opens on the ventral surface, most often near the glans, often with chordee. Epispadias: the opening is on the dorsum and is commonly associated with exstrophy of the bladder.' },
        { h: 'Ectopic pregnancy', p: 'Most implant in the ampulla of the tube. Rupture bleeds into the pouch of Douglas, where blood can be detected through the posterior fornix. Isthmic ectopics rupture earliest.' },
        { h: 'Ureter at hysterectomy', p: 'The ureter can be injured where the uterine artery crosses it beside the cervix, at the pelvic brim near the infundibulopelvic ligament, and beside the lateral fornix of the vagina.' }
      ] }
  ],
  cards: [
    { q: 'Which zone of the prostate is the commonest site of carcinoma?', a: 'Peripheral zone.' },
    { q: 'Which zone of the prostate gives rise to benign hyperplasia?', a: 'Transition zone.' },
    { q: 'Where does the prostatic venous plexus lie?', a: 'Between the true and false capsules of the prostate.' },
    { q: 'How does prostatic cancer reach the vertebrae?', a: 'Valveless veins to Batson\'s internal vertebral venous plexus.' },
    { q: 'Lymph drainage of the glans penis?', a: 'Deep inguinal nodes (node of Cloquet) and external iliac nodes.' },
    { q: 'Which nerve lies on the floor of the ovarian fossa?', a: 'Obturator nerve.' },
    { q: 'Where does the left ovarian vein drain?', a: 'Left renal vein.' },
    { q: 'Commonest site of fertilisation and of ectopic pregnancy?', a: 'Ampulla of the uterine tube.' },
    { q: 'Most important ligamentous support of the uterus?', a: 'Transverse cervical (cardinal, Mackenrodt\'s) ligament.' },
    { q: 'Lymph from the cornu of the uterus drains where?', a: 'Superficial inguinal nodes, along the round ligament.' },
    { q: 'Pain from the body of the uterus reaches which cord segments?', a: 'T10 to L1, with sympathetic fibres.' },
    { q: 'Which pouch contains the greater vestibular glands?', a: 'Superficial perineal pouch.' },
    { q: 'Where do the ducts of the bulbourethral glands open?', a: 'Bulbar part of the spongy urethra.' },
    { q: 'Root value of the pudendal nerve?', a: 'S2, S3, S4.' },
    { q: 'Bony landmark for a pudendal nerve block?', a: 'Ischial spine.' },
    { q: 'Male derivatives of the mesonephric duct?', a: 'Epididymis, ductus deferens, seminal vesicle, ejaculatory duct.' },
    { q: 'Male remnants of the paramesonephric duct?', a: 'Appendix of the testis and prostatic utricle.' },
    { q: 'Origin of the lower part of the vagina?', a: 'Sinovaginal bulbs of the urogenital sinus.' }
  ],
  quiz: [
    { q: 'A 68-year-old man has back pain and osteoblastic lesions in the lumbar vertebrae. His prostatic tumour most likely reached the spine through the:', opts: ['Internal iliac lymph nodes', 'Prostatic venous plexus and vertebral venous plexus', 'Inferior vesical artery', 'Deep dorsal vein of the penis'], ans: 1,
      why: 'The prostatic plexus communicates with the internal vertebral venous plexus of Batson through valveless veins, so raised pelvic pressure pushes tumour cells to the vertebrae.' },
    { q: 'Benign prostatic hyperplasia arises mainly in the:', opts: ['Peripheral zone', 'Central zone', 'Anterior fibromuscular stroma', 'Transition zone'], ans: 3,
      why: 'The transition zone surrounds the urethra, so its enlargement obstructs early. Carcinoma favours the peripheral zone.' },
    { q: 'All of the following arise from the internal pudendal artery EXCEPT:', opts: ['Inferior vesical artery', 'Deep artery of the penis', 'Artery of the bulb', 'Inferior rectal artery'], ans: 0,
      why: 'The inferior vesical artery is a direct branch of the anterior division of the internal iliac. The others are branches of the internal pudendal.' },
    { q: 'A woman with an ovarian mass complains of pain along the medial side of the thigh. The nerve irritated is the:', opts: ['Femoral nerve', 'Genitofemoral nerve', 'Obturator nerve', 'Pudendal nerve'], ans: 2,
      why: 'The obturator nerve crosses the floor of the ovarian fossa and supplies skin of the medial thigh, so ovarian disease may refer pain there.' },
    { q: 'The angle of anteversion of the uterus is the angle between the:', opts: ['Body of the uterus and the cervix', 'Long axis of the cervix and the long axis of the vagina', 'Uterus and the horizontal plane', 'Cervix and the rectum'], ans: 1,
      why: 'Anteversion is cervix on vagina, about 90°. The bend of the body on the cervix, about 120 to 125°, is anteflexion.' },
    { q: 'Carcinoma at the cornu of the uterus near the attachment of the round ligament may spread to which nodes?', opts: ['Para-aortic', 'Internal iliac', 'Sacral', 'Superficial inguinal'], ans: 3,
      why: 'A few lymphatics from the cornu travel along the round ligament through the inguinal canal to the superficial inguinal nodes. The fundus as a whole drains to para-aortic nodes.' },
    { q: 'Which of the following is NOT a content of the superficial perineal pouch in the male?', opts: ['Bulbourethral glands', 'Bulbospongiosus', 'Ischiocavernosus', 'Posterior scrotal nerves'], ans: 0,
      why: 'The bulbourethral glands lie in the deep pouch beside the membranous urethra. Only their ducts enter the superficial pouch.' },
    { q: 'After a straddle injury, a man develops swelling of the scrotum, penis and lower abdominal wall. The fluid does not enter the thigh because:', opts: ['Buck\'s fascia limits it', 'The inguinal ligament blocks it', 'The membranous layer of superficial fascia is attached to the fascia lata', 'The perineal membrane is attached to the ischial tuberosity'], ans: 2,
      why: 'Scarpa\'s fascia fuses with the fascia lata just below the inguinal ligament, and Colles\' fascia is attached to the ischiopubic rami, so urine from a bulbar urethral tear cannot track into the thigh.' },
    { q: 'During a mediolateral episiotomy, which structure is usually NOT cut?', opts: ['Bulbospongiosus', 'Superficial transverse perineal muscle', 'Posterior vaginal wall', 'External anal sphincter'], ans: 3,
      why: 'The mediolateral incision is directed away from the anal sphincter. It divides vaginal wall, skin, bulbospongiosus and the transverse perineal muscles.' },
    { q: 'The prostatic utricle is a remnant of the:', opts: ['Mesonephric duct', 'Paramesonephric duct', 'Urogenital sinus', 'Mesonephric tubules'], ans: 1,
      why: 'The fused caudal ends of the paramesonephric ducts persist in the male as the prostatic utricle. The appendix of the testis is the cranial remnant.' },
    { q: 'A 17-year-old with primary amenorrhoea has normal breasts and pubic hair, a blind vaginal pouch and no uterus on ultrasound. Karyotype is 46,XX. The structure that failed to develop is the:', opts: ['Paramesonephric duct', 'Mesonephric duct', 'Urogenital sinus', 'Genital tubercle'], ans: 0,
      why: 'Mullerian agenesis (MRKH) removes the uterus and upper vagina. The ovaries are normal, so secondary sexual characters develop. In androgen insensitivity the karyotype would be 46,XY with scanty pubic hair.' },
    { q: 'Gartner\'s duct cyst in the lateral vaginal wall is derived from the:', opts: ['Paramesonephric duct', 'Urogenital sinus', 'Mesonephric duct', 'Sinovaginal bulb'], ans: 2,
      why: 'The caudal part of the mesonephric duct may persist in the female as Gartner\'s duct beside the uterus and vagina.' },
    { q: 'The labia minora are homologous with the:', opts: ['Scrotum', 'Glans penis', 'Corpus cavernosum', 'Ventral aspect of the penis (penile urethra)'], ans: 3,
      why: 'Urogenital folds fuse to enclose the penile urethra in the male and stay separate as the labia minora. The scrotum matches the labia majora.' },
    { q: 'In a normal hysterosalpingogram, the widest part of the uterine tube seen filling with contrast is the:', opts: ['Intramural part', 'Ampulla', 'Isthmus', 'Uterine ostium'], ans: 1,
      why: 'The ampulla is the widest and longest part. The intramural part is the narrowest.' }
  ]
});
