ANAT.lesson({
  id: 'h24',
  hour: 24,
  module: 'abdomen',
  title: 'Liver, bile, portal vein, pancreas and spleen',
  hook: 'Everything the gut absorbs is driven to one factory through one road. Learn the road, its five back lanes, and the three ducts that leave the factory.',
  blocks: [
    { t: 'story', title: 'The simple version',
      html: `<p>Think of the liver as a <b>big factory with one goods entrance</b>, the porta hepatis. Through that gate go three things, always together: a wide slow road bringing food-laden blood from the gut (the <mark>portal vein</mark>), a small fast road bringing oxygen (the <mark>hepatic artery</mark>), and a drain pipe carrying the factory's product, bile, out (the <mark>bile duct</mark>). Finished blood leaves by the roof, through the hepatic veins, straight into the IVC.</p>
<p>Inside, the factory is split into <b>eight self-contained workshops</b>, each with its own branch of all three. A surgeon can remove one workshop without flooding the rest.</p>
<p>If the main road is blocked, traffic escapes down <b>five back lanes</b> where portal veins touch ordinary veins. Those lanes swell into varices. The pancreas and spleen sit on the same road, which is why they share the story.</p>` },

    { t: 'fig', title: 'Eight segments of the liver',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">Couinaud segments, front view</text>
<path d="M60 160 Q70 70 300 66 Q540 56 665 140 Q690 200 640 225 Q560 245 470 285 Q330 345 180 380 Q80 390 60 300 Z" class="f-organ k-ink w2"/>
<path d="M70 205 H652" class="f-none k-ink w2 dash"/><text x="72" y="199" class="t-s">portal vein plane</text>
<g data-hs="rhv"><path d="M335 66 Q230 80 212 130 L200 366" class="f-none k-vein w4 rnd"/><text x="112" y="406" class="lbl">Right hepatic vein</text><path d="M196 394 L200 370" class="lead"/></g>
<g data-hs="lhv"><path d="M356 66 Q450 76 468 120 L488 268" class="f-none k-vein w4 rnd"/><text x="500" y="302" class="lbl">Left hepatic vein</text><text x="500" y="317" class="lbl t-s">(line of the falciform ligament)</text></g>
<g data-hs="mhv"><path d="M345 70 L352 318" class="f-none k-vein w6 rnd"/><text x="376" y="374" class="lbl">Cantlie's line</text><text x="376" y="389" class="lbl t-s">middle hepatic vein</text><path d="M374 366 L355 322" class="lead"/></g>
<g data-hs="ivc"><ellipse cx="345" cy="58" rx="22" ry="12" class="f-vein k-ink w2"/><text x="374" y="50" class="lbl t-vein">IVC</text></g>
<g data-hs="s1"><ellipse cx="345" cy="106" rx="24" ry="16" class="f-white k-ink w2 dash"/><text x="345" y="111" text-anchor="middle" class="lbl t-b">I</text></g>
<g data-hs="s67"><circle cx="135" cy="140" r="30" class="f-b k-ink w2"/><text x="135" y="146" text-anchor="middle" class="lbl t-h">VII</text></g>
<g data-hs="s67"><circle cx="135" cy="275" r="30" class="f-b k-ink w2"/><text x="135" y="281" text-anchor="middle" class="lbl t-h">VI</text></g>
<g data-hs="s58"><circle cx="278" cy="135" r="30" class="f-d k-ink w2"/><text x="278" y="141" text-anchor="middle" class="lbl t-h">VIII</text></g>
<g data-hs="s58"><circle cx="278" cy="270" r="30" class="f-d k-ink w2"/><text x="278" y="276" text-anchor="middle" class="lbl t-h">V</text></g>
<g data-hs="s4"><circle cx="412" cy="140" r="28" class="f-a k-ink w2"/><text x="412" y="146" text-anchor="middle" class="lbl t-h">IVa</text></g>
<g data-hs="s4"><circle cx="415" cy="250" r="28" class="f-a k-ink w2"/><text x="415" y="256" text-anchor="middle" class="lbl t-h">IVb</text></g>
<g data-hs="s23"><circle cx="560" cy="138" r="26" class="f-e k-ink w2"/><text x="560" y="144" text-anchor="middle" class="lbl t-h">II</text></g>
<g data-hs="s23"><circle cx="552" cy="228" r="21" class="f-e k-ink w2"/><text x="552" y="234" text-anchor="middle" class="lbl t-h">III</text></g>
<g data-hs="gb"><ellipse cx="352" cy="338" rx="13" ry="22" class="f-D k-ink w2"/><text x="330" y="408" text-anchor="end" class="lbl">Gall bladder</text><path d="M322 398 L346 360" class="lead"/></g>
<text x="20" y="432" class="t-s t-soft">Functional right lobe: V to VIII. Functional left lobe: II to IV. Segment I (caudate) lies behind and is independent.</text>
</svg>`,
      hotspots: [
        { id: 'mhv', label: `Cantlie's line (middle hepatic vein)`, text: 'A plane from the fossa of the gall bladder to the groove for the IVC. It carries the middle hepatic vein and divides the liver into functional right and left lobes, each with its own hepatic artery, portal vein branch and hepatic duct.' },
        { id: 'rhv', label: 'Right hepatic vein', text: 'Lies in the right portal fissure and separates the right anterior sector (V, VIII) from the right posterior sector (VI, VII). Hepatic veins run between segments, portal triads run inside them.' },
        { id: 'lhv', label: 'Left hepatic vein', text: 'Separates the left medial sector (IV) from the left lateral sector (II, III), roughly along the falciform ligament and the fissure for the ligamentum teres.' },
        { id: 'ivc', label: 'Inferior vena cava', text: 'Lies in a deep groove on the posterior surface, in the bare area. The three hepatic veins enter it just below the diaphragm and are the main support of the liver.' },
        { id: 's1', label: 'Segment I: caudate lobe', text: 'An independent segment behind the porta. It receives blood from both right and left branches of the portal vein and hepatic artery, and drains by its own small veins directly into the IVC. So it is spared and enlarges in Budd-Chiari syndrome.' },
        { id: 's23', label: 'Segments II and III: left lateral sector', text: 'The anatomical left lobe, to the left of the falciform ligament. II is superior, III inferior.' },
        { id: 's4', label: 'Segment IV: left medial sector', text: 'Between the falciform ligament and Cantlie\'s line. IVa is superior. IVb, inferior, is the quadrate lobe. It belongs to the anatomical right lobe but to the functional left lobe.' },
        { id: 's58', label: 'Segments V and VIII: right anterior sector', text: 'V is inferior and lies next to the gall bladder bed. VIII is superior, under the dome of the diaphragm.' },
        { id: 's67', label: 'Segments VI and VII: right posterior sector', text: 'VI is inferior, VII superior. Numbering runs clockwise in the front view, starting from the caudate lobe.' },
        { id: 'gb', label: 'Gall bladder', text: 'Its fossa marks the lower end of Cantlie\'s line, between segments IVb and V. Its fundus touches the anterior abdominal wall at the tip of the right 9th costal cartilage.' }
      ],
      caption: 'Schematic front view. Notice that three hepatic veins cut the liver vertically into four sectors and the portal plane cuts each sector into an upper and a lower segment.' },

    { t: 'facts', title: 'Liver: lobes, gate and ligaments',
      items: [
        `<b>Anatomical lobes</b>: the falciform ligament, fissure for the ligamentum teres and fissure for the ligamentum venosum divide a large right from a small left lobe. Caudate and quadrate lobes are then counted with the right.`,
        `<b>Functional lobes</b>: divided by <mark>Cantlie's line</mark>. Caudate and quadrate now go with the left, and the caudate is really independent.`,
        `<b>Porta hepatis</b>, from behind forward: portal <b>V</b>ein, hepatic <b>A</b>rtery, hepatic <b>D</b>ucts: <mark>VAD</mark>. The lesser omentum is attached to its lips.`,
        `<b>Bare area</b>: the posterior surface between the two layers of the coronary ligament, in direct contact with the diaphragm. It contains the groove for the IVC and touches the right suprarenal.`,
        `<b>Ligaments</b>: falciform (with the <mark>ligamentum teres</mark>, the obliterated left umbilical vein, in its free edge), coronary, right and left triangular, lesser omentum, and the <mark>ligamentum venosum</mark> (obliterated ductus venosus).`,
        `<b>Main support</b>: the hepatic veins anchoring the liver to the IVC. The ligaments and intra-abdominal pressure help.`,
        `<b>Blood supply</b>: portal vein about 75 to 80%, hepatic artery 20 to 25%. Each supplies roughly half of the oxygen.`,
        `<b>Variants</b>: a replaced or accessory right hepatic artery arises from the SMA, a replaced left hepatic artery from the left gastric.`,
        `<b>Lymph</b>: mostly to hepatic nodes at the porta and then coeliac nodes. The bare area drains through the diaphragm to posterior mediastinal nodes.`
      ] },

    { t: 'photo', title: 'Cirrhosis on CT: the road is blocked',
      file: 'Liver cirrhosis.JPG',
      caption: `<p>An abdominal CT of a 42 year old man with cirrhosis. Compare the two organs: the <b>liver</b> lies on the patient's right, which is the left of a CT image, and the <b>spleen</b> on the other side is much larger than normal because blood dams back along the splenic vein. This is portal hypertension seen from the anatomy.</p>`,
      credit: 'Inversitus, Wikimedia Commons, CC BY-SA 3.0',
      alt: 'Abdominal CT of a man with liver cirrhosis and an enlarged spleen from portal hypertension' },

    { t: 'fig', title: 'Biliary tree and the triangle of Calot',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Extrahepatic biliary apparatus, front view</text>
<path d="M40 44 H680 V112 Q520 150 360 132 Q200 114 40 150 Z" class="f-organ k-ink w2"/><text x="52" y="66" class="t-s">Liver, lifted up</text>
<path d="M312 362 Q440 345 664 372 L664 424 Q470 440 410 470 Q350 500 312 478 Z" class="f-a k-ink w1"/><text x="590" y="416" class="t-s t-soft">Pancreas</text>
<g data-hs="calot"><polygon points="236,228 368,278 358,200 305,128 240,126" class="f-a k-A w2"/><circle cx="305" cy="224" r="7" class="f-lymph k-ink w1"/><text x="56" y="178" class="lbl">Calot's triangle</text><path d="M162 174 L262 188" class="lead"/></g>
<path d="M425 335 L404 140" class="f-none k-vein w12 o50"/><text x="448" y="322" class="t-s t-vein">Portal vein</text><text x="448" y="335" class="t-s t-vein">(behind)</text>
<path d="M466 292 L452 212 L472 142 M452 212 Q400 190 336 172 L318 134" class="f-none k-art w4 rnd"/><text x="474" y="262" class="t-s t-art">Hepatic artery</text>
<g data-hs="cart"><path d="M334 174 Q282 190 242 228" class="f-none k-art w12 o25"/><path d="M334 174 Q282 190 242 228" class="f-none k-art w3 rnd"/><text x="246" y="166" class="lbl t-s t-art">Cystic a.</text></g>
<g data-hs="hd"><path d="M300 132 L360 200 M430 138 L360 200" class="f-none k-D w8 rnd"/><text x="294" y="104" text-anchor="end" class="lbl t-s">Right hepatic duct</text><text x="436" y="104" class="lbl t-s">Left hepatic duct</text></g>
<g data-hs="chd"><path d="M360 200 L370 280" class="f-none k-D w8 rnd"/><text x="378" y="246" class="lbl">CHD</text></g>
<g data-hs="cystic"><path d="M234 232 Q290 276 370 280" class="f-none k-D w6 rnd"/><text x="232" y="298" class="lbl t-s">Cystic duct</text></g>
<g data-hs="gb"><path d="M236 230 Q205 212 162 250 Q112 298 132 340 Q160 372 202 322 Q238 272 236 230 Z" class="f-D k-ink w2"/><text x="60" y="386" class="lbl">Gall bladder</text><text x="134" y="322" class="t-s">fundus</text></g>
<g data-hs="hart"><circle cx="214" cy="252" r="13" class="f-D k-ink w2"/><text x="56" y="216" class="lbl">Hartmann's pouch</text><path d="M174 220 L203 246" class="lead"/></g>
<g data-hs="cbd"><path d="M370 280 L384 380 Q386 428 318 440" class="f-none k-D w8 rnd"/><text x="396" y="374" class="lbl">CBD</text></g>
<g data-hs="pd"><path d="M650 392 Q470 396 352 437" class="f-none k-A w4 rnd"/><text x="470" y="386" class="lbl t-s">Main pancreatic duct</text></g>
<rect x="268" y="305" width="172" height="40" rx="18" class="f-c k-ink w2 o50"/><rect x="268" y="305" width="44" height="195" rx="18" class="f-c k-ink w2 o50"/>
<text x="318" y="329" class="t-s t-soft">1st part</text><text x="262" y="486" text-anchor="end" class="t-s t-soft">Duodenum, 2nd part</text>
<g data-hs="papilla"><circle cx="314" cy="440" r="8" class="f-C k-ink w2"/><text x="258" y="444" text-anchor="end" class="lbl">Major papilla</text></g>
</svg>`,
      hotspots: [
        { id: 'hd', label: 'Right and left hepatic ducts', text: 'Leave the porta hepatis and unite to form the common hepatic duct. They are the most anterior structures at the porta.' },
        { id: 'chd', label: 'Common hepatic duct', text: 'About 3 cm long. It is joined on its right side by the cystic duct to form the bile duct. It forms the medial side of Calot\'s triangle.' },
        { id: 'cystic', label: 'Cystic duct', text: '3 to 4 cm long. Its mucosa is thrown into the spiral valve of Heister, which keeps the duct open so bile can pass both ways. It is not a true valve.' },
        { id: 'gb', label: 'Gall bladder', text: 'Fundus, body and neck. Holds 30 to 50 ml. Simple columnar epithelium, no muscularis mucosae and no submucosa. Supplied by the cystic artery. Its veins do not follow the artery: small veins from its upper surface pass straight into the liver bed.' },
        { id: 'hart', label: `Hartmann's pouch`, text: 'A dilatation of the posteromedial wall of the neck, towards the duodenum. Gallstones lodge here. It is regarded as a result of disease rather than a normal feature.' },
        { id: 'calot', label: 'Triangle of Calot (cystohepatic triangle)', text: 'Calot described it between the cystic duct, the common hepatic duct and the cystic artery. Surgeons use the cystohepatic triangle: cystic duct and neck of the gall bladder below, common hepatic duct medially, inferior surface of the liver above. Contents: cystic artery, the right hepatic artery and the cystic lymph node of Lund.' },
        { id: 'cart', label: 'Cystic artery', text: 'Usually a branch of the right hepatic artery, given off inside the triangle. The node of Lund lies beside it and is the landmark for finding it.' },
        { id: 'cbd', label: 'Bile duct (common bile duct)', text: 'About 8 cm long and 6 mm wide. Four parts: supraduodenal (in the free edge of the lesser omentum), retroduodenal, infraduodenal or pancreatic (in a groove on the back of the head of the pancreas) and intraduodenal.' },
        { id: 'pd', label: 'Main pancreatic duct (of Wirsung)', text: 'Runs the length of the gland and joins the bile duct in the wall of the duodenum to form the hepatopancreatic ampulla.' },
        { id: 'papilla', label: 'Major duodenal papilla', text: 'Opening of the ampulla of Vater on the posteromedial wall of the second part of the duodenum, 8 to 10 cm from the pylorus. Guarded by the sphincter of Oddi, which includes the sphincter of the bile duct (Boyden) and of the pancreatic duct.' }
      ],
      caption: 'Front view with the liver lifted. Notice that the bile duct lies to the right of the hepatic artery, with the portal vein behind both.' },

    { t: 'photo', title: 'The same ducts on ERCP',
      file: 'ERCP Roentgen.jpg',
      caption: `<p>Contrast has been injected through an endoscope at the major papilla, so it fills both duct systems backwards. Pick out the <b>bile duct</b> running up to the hepatic ducts, the <b>pancreatic duct</b> running across to the left, and the <b>gall bladder</b> filled through the cystic duct. The rounded filling defects in the gall bladder and cystic duct are stones.</p>`,
      credit: 'J. Guntau, German Wikipedia, CC BY-SA 3.0',
      alt: 'ERCP radiograph showing contrast in the bile duct and pancreatic duct with gallstones in the gall bladder and cystic duct' },

    { t: 'facts', title: 'Gall bladder and bile ducts: one-liners',
      items: [
        `Surface mark of the fundus: tip of the <mark>right 9th costal cartilage</mark>, where the linea semilunaris meets the costal margin (transpyloric plane).`,
        `<b>Referred pain</b>: to the <mark>right shoulder</mark> through the phrenic nerve (C3 to C5) when the diaphragmatic peritoneum is irritated, and to the <mark>inferior angle of the right scapula</mark> through sympathetic fibres (T7 to T9).`,
        `Gall bladder wall: simple columnar epithelium with microvilli, <mark>no submucosa and no muscularis mucosae</mark>, no goblet cells.`,
        `<b>Canals of Hering</b>: the smallest bile ductules, linking bile canaliculi to the ducts of the portal triad, lined partly by hepatocytes and partly by cholangiocytes.`,
        `<b>Ducts of Luschka</b>: small accessory bile ducts in the gall bladder bed. If cut and missed at cholecystectomy they leak bile.`,
        `The bile duct in the free edge of the lesser omentum lies in front of the portal vein and to the right of the hepatic artery.`,
        `A stone in the ampulla blocks both ducts, so bile can reflux into the pancreatic duct: gallstone pancreatitis.`
      ] },

    { t: 'reveal', title: 'Think first',
      q: 'A jaundiced man has a palpable, painless gall bladder. Why does this point away from gallstones?',
      a: `<p>Stones cause repeated inflammation, so the gall bladder wall becomes fibrosed and shrunken and cannot distend. A gall bladder that balloons painlessly has a healthy wall and a duct blocked from outside, classically by a <b>carcinoma of the head of the pancreas</b> pressing on the pancreatic part of the bile duct. This is Courvoisier's law.</p>` },

    { t: 'fig', title: 'Portal vein and portosystemic anastomoses',
      svg: `<svg viewBox="0 0 720 520">
<text x="20" y="26" class="t-h">Portal vein: tributaries and escape routes</text>
<path d="M60 90 Q200 50 330 100 Q340 150 250 170 Q130 190 60 150 Z" class="f-organ k-ink w2"/><text x="110" y="130">Liver</text>
<ellipse cx="634" cy="200" rx="28" ry="46" class="f-e k-ink w2"/><text x="634" y="204" text-anchor="middle" class="t-s">Spleen</text>
<g data-hs="pv"><path d="M330 260 L272 162" class="f-none k-vein w12 rnd"/><text x="286" y="232" text-anchor="end" class="lbl t-vein">Portal vein</text><text x="318" y="276" text-anchor="end" class="t-s t-soft">behind neck of pancreas (L2)</text></g>
<g data-hs="smv"><path d="M330 260 V412" class="f-none k-vein w8 rnd"/><text x="342" y="350" class="lbl t-vein">SMV</text></g>
<g data-hs="splenic"><path d="M330 260 Q470 282 604 222" class="f-none k-vein w8 rnd"/><text x="486" y="302" class="lbl t-vein">Splenic vein</text></g>
<g data-hs="imv"><path d="M446 450 Q474 360 432 270" class="f-none k-vein w6 rnd"/><text x="468" y="420" class="lbl t-vein">IMV</text></g>
<g data-hs="lgv"><path d="M314 228 Q380 180 420 108" class="f-none k-vein w4 rnd"/><rect x="408" y="44" width="24" height="74" rx="8" class="f-c k-ink w2"/><path d="M432 62 L520 50" class="f-none k-vein w3 dash"/><circle cx="420" cy="112" r="12" class="f-C k-ink w2"/><text x="420" y="116" text-anchor="middle" class="t-s t-b">1</text><text x="402" y="188" class="lbl">Left gastric vein</text><text x="442" y="118" class="lbl">Oesophageal varices</text><text x="526" y="54" class="t-s t-soft">to the azygos</text></g>
<g data-hs="para"><path d="M196 152 Q112 270 96 388" class="f-none k-vein w4 rnd"/><circle cx="92" cy="402" r="13" class="f-C k-ink w2"/><text x="92" y="406" text-anchor="middle" class="t-s t-b">2</text><text x="140" y="296" class="lbl">Paraumbilical veins</text><text x="114" y="424" class="lbl">Caput medusae</text><text x="30" y="444" class="t-s t-soft">umbilicus: superficial epigastric veins</text></g>
<g data-hs="rect"><rect x="430" y="450" width="32" height="58" rx="10" class="f-c k-ink w2"/><circle cx="446" cy="484" r="11" class="f-C k-ink w2"/><text x="446" y="488" text-anchor="middle" class="t-s t-b">3</text><text x="472" y="480" class="lbl">Anorectal varices</text><text x="472" y="496" class="t-s t-soft">meets middle + inferior rectal veins</text></g>
<g data-hs="retro"><path d="M458 372 L548 356" class="f-none k-vein w3 dash"/><circle cx="560" cy="354" r="11" class="f-C k-ink w2"/><text x="560" y="358" text-anchor="middle" class="t-s t-b">4</text><text x="530" y="388" class="lbl t-s">Retroperitoneal veins (Retzius)</text></g>
<g data-hs="bare"><circle cx="150" cy="84" r="11" class="f-C k-ink w2"/><text x="150" y="88" text-anchor="middle" class="t-s t-b">5</text><text x="20" y="58" class="lbl">Bare area of liver</text><path d="M120 62 L142 77" class="lead"/></g>
</svg>`,
      hotspots: [
        { id: 'pv', label: 'Portal vein', text: 'About 8 cm long. Formed behind the neck of the pancreas at L2 by the union of the superior mesenteric and splenic veins. It runs up behind the first part of the duodenum and in the free edge of the lesser omentum, behind the bile duct and hepatic artery, with the IVC behind it across the epiploic foramen. Direct tributaries: left and right gastric, superior pancreaticoduodenal, cystic and paraumbilical veins.' },
        { id: 'smv', label: 'Superior mesenteric vein', text: 'Lies to the right of the SMA and crosses in front of the third part of the duodenum and uncinate process. Receives the right gastroepiploic vein.' },
        { id: 'splenic', label: 'Splenic vein', text: 'Runs behind the body of the pancreas, below the splenic artery, and is straight, not tortuous. Receives short gastric, left gastroepiploic and pancreatic veins and the inferior mesenteric vein.' },
        { id: 'imv', label: 'Inferior mesenteric vein', text: 'Begins as the superior rectal vein, runs up lateral to the duodenojejunal flexure and ends in the splenic vein behind the pancreas. It does not accompany the inferior mesenteric artery near its end.' },
        { id: 'lgv', label: 'Site 1: lower end of the oesophagus', text: 'Oesophageal tributaries of the left gastric vein (portal) meet oesophageal veins draining to the azygos system (systemic). Result: oesophageal varices and haematemesis, the most dangerous site.' },
        { id: 'para', label: 'Site 2: umbilicus', text: 'Paraumbilical veins run in the falciform ligament from the left branch of the portal vein and meet the superficial epigastric and other veins of the anterior abdominal wall. Result: caput medusae.' },
        { id: 'rect', label: 'Site 3: anal canal', text: 'Superior rectal vein (portal) meets the middle and inferior rectal veins (internal iliac, systemic). Result: anorectal varices, which are not the same thing as ordinary haemorrhoids.' },
        { id: 'retro', label: 'Site 4: retroperitoneum', text: 'Veins of the ascending and descending colon, duodenum and pancreas meet lumbar, renal and phrenic veins. These are the veins of Retzius.' },
        { id: 'bare', label: 'Site 5: bare area of the liver', text: 'Portal radicles in the liver meet phrenic and intercostal veins through the diaphragm. A patent ductus venosus, joining the left portal branch to the IVC, is a rare sixth route.' }
      ],
      caption: 'Schematic of the portal system. Notice that the inferior mesenteric vein joins the splenic vein, not the portal vein itself.' },

    { t: 'table', title: 'Portosystemic anastomoses',
      head: ['Site', 'Portal side', 'Systemic side', 'Clinical sign'],
      rows: [
        ['Lower oesophagus', 'Left gastric vein', 'Oesophageal veins to the azygos', 'Oesophageal varices'],
        ['Anal canal', 'Superior rectal vein', 'Middle and inferior rectal veins', 'Anorectal varices'],
        ['Umbilicus', 'Paraumbilical veins', 'Superficial epigastric veins', 'Caput medusae'],
        ['Bare area of liver', 'Portal radicles', 'Phrenic and intercostal veins', 'Usually silent'],
        ['Retroperitoneum', 'Colic, duodenal, pancreatic veins', 'Lumbar and renal veins (Retzius)', 'Bleeding at surgery'],
        ['Liver hilum (rare)', 'Left branch of portal vein', 'IVC by a patent ductus venosus', 'Rare']
      ] },

    { t: 'facts', title: 'Portal hypertension in three lines',
      items: [
        `<b>Sites of block</b>: prehepatic (portal vein thrombosis), intrahepatic (cirrhosis, the commonest) and posthepatic (hepatic vein block, Budd-Chiari; constrictive pericarditis).`,
        `The portal system has <mark>no functioning valves</mark> in the adult, so pressure is transmitted backward to every tributary: varices, splenomegaly and ascites.`,
        `<b>Surgical shunts</b>: portocaval (portal vein to IVC), mesocaval (SMV to IVC), splenorenal (splenic vein to left renal vein). <b>TIPS</b> joins a hepatic vein to a portal branch inside the liver.`
      ] },

    { t: 'photo', title: 'Pancreas in the curve of the duodenum',
      file: 'Gray1098.png',
      caption: `<p>The <b>head</b> of the pancreas sits in the C of the duodenum, the <b>neck</b> lies in front of the beginning of the portal vein, the <b>body</b> crosses the aorta and the left kidney, and the <b>tail</b> reaches the spleen. Find the superior mesenteric vessels emerging below the neck and crossing the uncinate process and the third part of the duodenum.</p>`,
      credit: `Henry Vandyke Carter, Gray's Anatomy (1918), public domain`,
      alt: 'Atlas plate of the duodenum and pancreas with the stomach removed, showing the head, body and tail of the pancreas and the mesenteric vessels' },

    { t: 'facts', title: 'Pancreas: parts, ducts and blood',
      items: [
        `Retroperitoneal, 12 to 15 cm, lying across L1 and L2. Only the <mark>tail</mark> is intraperitoneal, in the <mark>lienorenal ligament</mark> with the splenic vessels. Islets are most numerous in the tail.`,
        `<b>Head</b>: in the C of the duodenum, with the IVC behind and the bile duct in a groove on its back.`,
        `<b>Uncinate process</b>: hooks to the left <mark>behind the superior mesenteric vein and artery</mark>, in front of the aorta.`,
        `<b>Neck</b>: lies <mark>in front of the formation of the portal vein</mark>. The gastroduodenal artery runs in front of it.`,
        `<b>Body</b>: forms part of the stomach bed. The tortuous splenic artery runs along its upper border, the splenic vein behind it.`,
        `<b>Main duct (Wirsung)</b> opens with the bile duct at the major papilla. <b>Accessory duct (Santorini)</b> drains the upper head and opens at the <mark>minor papilla</mark>, about 2 cm above and in front of the major.`,
        `<b>Arteries</b>: superior pancreaticoduodenal (from the gastroduodenal) and inferior pancreaticoduodenal (from the SMA) for the head; branches of the splenic artery for the rest, the largest being the <mark>arteria pancreatica magna</mark>.`,
        `<b>Ectopic pancreatic tissue</b>: stomach, duodenum, jejunum and Meckel's diverticulum.`
      ] },

    { t: 'fig', title: 'How two buds make one pancreas',
      svg: `<svg viewBox="0 0 720 440">
<text x="20" y="26" class="t-h">Development of the pancreas</text>
<text x="20" y="60" class="t-b">1. Two buds</text><text x="20" y="76" class="t-s t-soft">from the foregut endoderm</text>
<text x="256" y="60" class="t-b">2. Duodenum rotates</text><text x="256" y="76" class="t-s t-soft">ventral bud swings behind</text>
<text x="494" y="60" class="t-b">3. Fusion</text><text x="494" y="76" class="t-s t-soft">buds and ducts join</text>
<path d="M244 50 V420 M484 50 V420" class="f-none k-soft w1 dash"/>
<g data-hs="duo"><rect x="110" y="110" width="30" height="270" rx="12" class="f-c k-ink w2"/><text x="125" y="402" text-anchor="middle" class="lbl t-s">Duodenum</text></g>
<g data-hs="bile"><path d="M50 112 L110 236" class="f-none k-D w6 rnd"/><text x="28" y="102" class="lbl t-s">Bile duct</text></g>
<g data-hs="ventral"><ellipse cx="76" cy="262" rx="32" ry="18" class="f-B k-ink w2"/><text x="76" y="266" text-anchor="middle" class="lbl t-s t-b">Ventral</text></g>
<g data-hs="dorsal"><ellipse cx="188" cy="205" rx="48" ry="20" class="f-A k-ink w2"/><text x="188" y="209" text-anchor="middle" class="lbl t-s t-b">Dorsal bud</text></g>
<g data-hs="duo"><rect x="330" y="110" width="30" height="270" rx="12" class="f-c k-ink w2"/></g>
<g data-hs="bile"><path d="M290 112 Q298 240 330 262" class="f-none k-D w6 rnd"/><path d="M330 262 L364 256" class="f-none k-D w6 dash"/></g>
<g data-hs="dorsal"><ellipse cx="410" cy="200" rx="50" ry="20" class="f-A k-ink w2"/><text x="410" y="204" text-anchor="middle" class="lbl t-s t-b">Dorsal</text></g>
<g data-hs="ventral"><ellipse cx="400" cy="254" rx="36" ry="16" class="f-B k-ink w2"/><text x="400" y="258" text-anchor="middle" class="lbl t-s t-b">Ventral</text></g>
<path d="M290 300 Q345 348 404 302" class="f-none k-ink w2"/><polygon points="408,298 393,300 402,312" class="f-ink k-none"/>
<text x="262" y="404" class="t-s t-soft">the bile duct is carried round with it</text>
<g data-hs="duo"><rect x="528" y="110" width="30" height="270" rx="12" class="f-c k-ink w2"/></g>
<g data-hs="dorsal"><rect x="558" y="182" width="148" height="44" rx="14" class="f-A k-ink w2"/></g>
<g data-hs="ventral"><path d="M558 226 H616 Q624 250 610 272 Q582 290 558 276 Z" class="f-B k-ink w2"/></g>
<g data-hs="bile"><path d="M584 112 L582 236 Q578 254 562 258" class="f-none k-D w4 rnd"/><text x="592" y="126" class="lbl t-s">Bile duct</text></g>
<g data-hs="main"><path d="M700 204 H624 Q608 206 600 240 Q592 258 558 258" class="f-none k-ink w4 rnd"/><text x="575" y="306" class="lbl t-s">Main duct (Wirsung)</text></g>
<g data-hs="acc"><path d="M620 205 H558" class="f-none k-C w4 rnd"/><text x="602" y="158" class="lbl t-s">Accessory duct</text><text x="602" y="171" class="lbl t-s">(Santorini)</text><path d="M604 174 L592 202" class="lead"/></g>
<g data-hs="pap"><circle cx="556" cy="258" r="7" class="f-C k-ink w2"/><circle cx="556" cy="205" r="5" class="f-white k-ink w2"/><text x="522" y="262" text-anchor="end" class="lbl t-s">Major</text><text x="522" y="209" text-anchor="end" class="lbl t-s">Minor</text></g>
<text x="494" y="400" class="t-s t-soft">blue (ventral): uncinate + lower head</text><text x="494" y="414" class="t-s t-soft">yellow (dorsal): upper head, neck,</text><text x="494" y="428" class="t-s t-soft">body and tail</text>
</svg>`,
      hotspots: [
        { id: 'ventral', label: 'Ventral pancreatic bud', text: 'Arises with the hepatic diverticulum (bile duct). It forms the uncinate process and the lower part of the head, and its duct becomes the terminal part of the main pancreatic duct.' },
        { id: 'dorsal', label: 'Dorsal pancreatic bud', text: 'The larger bud, growing into the dorsal mesoduodenum. It forms the upper part of the head, the neck, body and tail.' },
        { id: 'bile', label: 'Bile duct', text: 'Opens with the ventral bud, so it too is carried round behind the duodenum. This is why the bile duct ends on the posteromedial wall and shares an opening with the main pancreatic duct.' },
        { id: 'main', label: 'Main pancreatic duct (Wirsung)', text: 'A composite: the distal part of the dorsal duct plus the whole ventral duct. It opens at the major papilla.' },
        { id: 'acc', label: 'Accessory pancreatic duct (Santorini)', text: 'The proximal part of the dorsal duct, when it persists. Opens at the minor papilla. If the two duct systems fail to fuse, most of the gland drains through this small opening: pancreas divisum, the commonest congenital anomaly of the pancreas.' },
        { id: 'pap', label: 'Major and minor duodenal papillae', text: 'Major: 8 to 10 cm from the pylorus, bile duct plus main pancreatic duct. Minor: about 2 cm proximal, accessory duct only.' },
        { id: 'duo', label: 'Duodenum (and annular pancreas)', text: 'If the ventral bud is bifid and its two halves migrate in opposite directions, a ring of pancreas encircles the second part of the duodenum: annular pancreas, causing duodenal obstruction in the newborn.' }
      ],
      caption: 'Three stages seen from the front. Notice that the main duct at the papilla belongs to the small ventral bud, not the large dorsal one.' },

    { t: 'mnemonic', title: 'Spleen by numbers',
      text: `Harris's odd numbers: 1, 3, 5, 7, 9, 11`,
      expand: `<p><b>1</b> inch thick, <b>3</b> inches broad, <b>5</b> inches long, <b>7</b> ounces in weight, and it lies under ribs <b>9</b> to <b>11</b> on the left. Its long axis follows the <mark>10th rib</mark>.</p>` },

    { t: 'facts', title: 'Spleen',
      items: [
        `Lies in the left hypochondrium against the diaphragm. Its <mark>superior border is notched</mark>, a reminder of its lobulated fetal form and the clue that a left upper mass is spleen.`,
        `<b>Visceral impressions</b>: gastric (in front of the hilum), renal (behind), colic (at the anterior end) and pancreatic (tail, at the hilum).`,
        `<b>Ligaments</b>: gastrosplenic (short gastric and left gastroepiploic vessels) and lienorenal (splenic vessels, tail of pancreas). The <mark>phrenicocolic ligament</mark> is not attached to the spleen but supports its anterior end from below.`,
        `<b>Splenic artery</b>: largest branch of the coeliac trunk, <mark>tortuous</mark>, along the upper border of the pancreas. Its branches inside the spleen are <mark>end arteries</mark>, so infarcts are wedge-shaped and segments can be resected.`,
        `<b>Development</b>: from <mark>mesoderm</mark> in the dorsal mesogastrium, not from the gut endoderm, although it shares the foregut artery.`,
        `<b>Accessory spleens (splenunculi)</b>: commonest at the <mark>hilum</mark>, then the tail of the pancreas, the gastrosplenic and lienorenal ligaments and the greater omentum. Rarely the broad ligament or spermatic cord.`,
        `The spleen must enlarge <mark>two to three times</mark> before it is felt, because it is tucked under the ribs. The phrenicocolic ligament stops it descending straight down, so it grows along the 10th rib towards the right iliac fossa.`
      ] },

    { t: 'clinical', title: 'Clinical anatomy',
      items: [
        { h: 'Splenic rupture and Kehr sign', p: 'The spleen is the organ most often injured in blunt abdominal trauma, especially with fractures of ribs 9 to 11. Blood under the left dome irritates the diaphragm, and the phrenic nerve (C3 to C5) refers pain to the left shoulder tip.' },
        { h: 'Splenectomy', p: 'The tail of the pancreas lies in the lienorenal ligament against the hilum and can be injured when the pedicle is clamped, causing a pancreatic fistula. Missed accessory spleens explain relapse after splenectomy for blood disorders.' },
        { h: 'Carcinoma of the head of the pancreas', p: 'Compresses the pancreatic part of the bile duct, giving painless progressive jaundice with a distended gall bladder. It may also obstruct the portal vein or the pylorus. Tumours of the body and tail present late.' },
        { h: 'Bleeding at cholecystectomy', p: 'The cystic artery is sought in the triangle of Calot. If it bleeds, the hepatic artery can be compressed in the free edge of the lesser omentum. The right hepatic artery may loop into the triangle (caterpillar hump) and be mistaken for the cystic artery.' }
      ] }
  ],
  cards: [
    { q: `Cantlie's line runs between which two points?`, a: 'Gall bladder fossa and the groove for the IVC.' },
    { q: 'Which vein lies in the plane of Cantlie?', a: 'Middle hepatic vein.' },
    { q: 'Which Couinaud segment is the caudate lobe?', a: 'Segment I.' },
    { q: 'The quadrate lobe corresponds to which segment?', a: 'Segment IVb.' },
    { q: 'Order of structures at the porta hepatis from behind forward?', a: 'Portal vein, hepatic artery, hepatic ducts (VAD).' },
    { q: 'What is the main support of the liver?', a: 'Hepatic veins attaching it to the IVC.' },
    { q: 'Ligamentum teres is a remnant of?', a: 'Left umbilical vein.' },
    { q: 'Cystic artery usually arises from?', a: 'Right hepatic artery.' },
    { q: 'Which lymph node lies in the triangle of Calot?', a: 'Cystic node of Lund.' },
    { q: 'Where is the spiral valve of Heister?', a: 'Cystic duct.' },
    { q: 'Where and at what level is the portal vein formed?', a: 'Behind the neck of the pancreas, L2.' },
    { q: 'Inferior mesenteric vein drains into?', a: 'Splenic vein.' },
    { q: 'Portal and systemic veins meeting at the lower oesophagus?', a: 'Left gastric vein and oesophageal tributaries of the azygos.' },
    { q: 'Which part of the pancreas comes from the ventral bud?', a: 'Uncinate process and lower part of the head.' },
    { q: 'Commonest congenital anomaly of the pancreas?', a: 'Pancreas divisum.' },
    { q: 'Which part of the pancreas lies in the lienorenal ligament?', a: 'The tail.' },
    { q: 'Long axis of the spleen lies along which rib?', a: 'The 10th rib.' },
    { q: 'Commonest site of an accessory spleen?', a: 'Hilum of the spleen.' }
  ],
  quiz: [
    { q: 'The functional right and left lobes of the liver are separated by a plane passing through the:', opts: ['Falciform ligament', 'Fissure for the ligamentum venosum', 'Gall bladder fossa and the groove for the IVC', 'Porta hepatis and the left triangular ligament'], ans: 2, why: 'This is Cantlie\'s line, which contains the middle hepatic vein. The falciform ligament marks only the anatomical division.' },
    { q: 'Which statement about the caudate lobe is correct?', opts: ['It drains directly into the IVC by its own veins', 'It is segment IV of Couinaud', 'It is supplied only by the left hepatic artery', 'It lies in front of the porta hepatis'], ans: 0, why: 'Segment I lies behind the porta, receives blood from both sides and drains separately into the IVC, so it hypertrophies in Budd-Chiari syndrome. The quadrate lobe is IVb and lies in front of the porta.' },
    { q: 'At the porta hepatis the most posterior structure is the:', opts: ['Hepatic artery', 'Portal vein', 'Common hepatic duct', 'Cystic duct'], ans: 1, why: 'From behind forward: vein, artery, duct (VAD).' },
    { q: 'All of the following are true of the gall bladder EXCEPT:', opts: ['It is lined by simple columnar epithelium', 'Its capacity is 30 to 50 ml', 'It lacks a muscularis mucosae', 'Its venous blood leaves in a single cystic vein that accompanies the cystic artery'], ans: 3, why: 'The veins of the gall bladder do not follow the cystic artery. Small veins from its upper surface pass directly into the liver bed, and others join veins around the bile duct.' },
    { q: 'The cystohepatic triangle used by surgeons is bounded by the cystic duct, the common hepatic duct and the:', opts: ['Inferior surface of the liver', 'First part of the duodenum', 'Portal vein', 'Right hepatic duct only'], ans: 0, why: 'Calot originally used the cystic artery as the third side. The surgical triangle uses the inferior surface of the liver and contains the cystic artery and the node of Lund.' },
    { q: 'A woman with acute cholecystitis feels pain at the tip of her right shoulder. The pain is carried by the:', opts: ['Greater splanchnic nerve', 'Vagus nerve', 'Phrenic nerve', 'Seventh intercostal nerve'], ans: 2, why: 'Irritation of the diaphragmatic peritoneum is referred through the phrenic nerve (C3 to C5) to the shoulder, which shares the C4 dermatome through the supraclavicular nerves.' },
    { q: 'The portal vein is formed by the union of the:', opts: ['Splenic and inferior mesenteric veins', 'Superior and inferior mesenteric veins', 'Left gastric and splenic veins', 'Superior mesenteric and splenic veins'], ans: 3, why: 'They unite behind the neck of the pancreas at L2. The inferior mesenteric vein usually ends in the splenic vein.' },
    { q: 'A man with cirrhosis vomits blood. The bleeding veins are tributaries of the:', opts: ['Right gastroepiploic vein', 'Left gastric vein', 'Superior rectal vein', 'Paraumbilical veins'], ans: 1, why: 'Oesophageal varices form where oesophageal tributaries of the left gastric vein (portal) meet those of the azygos system.' },
    { q: 'Which is NOT a site of portosystemic anastomosis?', opts: ['Lower third of the oesophagus', 'Bare area of the liver', 'Hilum of the spleen', 'Anal canal'], ans: 2, why: 'The classical sites are the lower oesophagus, umbilicus, anal canal, bare area of the liver and the retroperitoneum.' },
    { q: 'The uncinate process of the pancreas lies:', opts: ['In front of the superior mesenteric vessels', 'Behind the superior mesenteric vessels', 'In front of the portal vein', 'In the lienorenal ligament'], ans: 1, why: 'The uncinate process hooks behind the SMV and SMA and in front of the aorta. The neck lies in front of the portal vein, and the tail is in the lienorenal ligament.' },
    { q: 'A newborn has bilious vomiting and a double-bubble sign. A ring of pancreatic tissue surrounds the second part of the duodenum. This results from abnormal development of the:', opts: ['Ventral pancreatic bud', 'Dorsal pancreatic bud', 'Hepatic diverticulum', 'Dorsal mesogastrium'], ans: 0, why: 'In annular pancreas a bifid ventral bud migrates around both sides of the duodenum and encircles it.' },
    { q: 'The accessory pancreatic duct of Santorini opens:', opts: ['With the bile duct at the major papilla', 'Into the third part of the duodenum', 'Into the pyloric canal', 'At the minor papilla, proximal to the major papilla'], ans: 3, why: 'The minor papilla lies about 2 cm proximal (and slightly anterior) to the major papilla in the second part of the duodenum.' },
    { q: 'The ligament that supports the anterior end of the spleen from below, without being attached to it, is the:', opts: ['Gastrosplenic ligament', 'Lienorenal ligament', 'Phrenicocolic ligament', 'Gastrophrenic ligament'], ans: 2, why: 'The phrenicocolic ligament runs from the left colic flexure to the diaphragm opposite the 11th rib and acts as a shelf for the spleen.' },
    { q: 'After a road accident a young man has fractures of the left 10th and 11th ribs, hypotension, and pain at the tip of the left shoulder. The shoulder pain is explained by irritation of the:', opts: ['Left phrenic nerve by blood under the diaphragm', 'Left vagus nerve at the hilum of the spleen', 'Left greater splanchnic nerve', 'Tenth intercostal nerve'], ans: 0, why: 'Kehr sign: blood from a ruptured spleen irritates the diaphragmatic peritoneum, and the phrenic nerve (C3 to C5) refers the pain to the shoulder tip.' }
  ]
});
