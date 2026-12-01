/**
 * MEDICAL KNOWLEDGE HALL — FIRST-YEAR MBBS QUESTION BANK
 * -----------------------------------------------------------------------------
 * Covers Phase I (First-Year Indian MBBS CBME Curriculum):
 *   1. Anatomy       (35 Easy, 35 Medium, 35 Hard = 105 MCQs)
 *   2. Physiology    (35 Easy, 35 Medium, 35 Hard = 105 MCQs)
 *   3. Biochemistry  (32 Easy, 32 Medium, 32 Hard =  96 MCQs)
 * Total: 306 Unique Verified MCQs.
 *
 * Edit questions directly or add entries via q(subjectId, subject, diff, ...).
 */
(function (global) {
  'use strict';

  const year1Questions = [];

  function pushY1(id, subjectId, subject, difficulty, topic, subtopic, question, options, correctAnswer, explanation, incorrectExplanations) {
    year1Questions.push({
      id,
      academicYear: 'year-1',
      subjectId,
      subject,
      difficulty,
      topic,
      subtopic,
      question,
      options,
      correctAnswer,
      explanation,
      incorrectExplanations
    });
  }

  function addSubjectBatch(subjectId, subjectName, diff, rows) {
    rows.forEach((r) => {
      pushY1(r[0], subjectId, subjectName, diff, r[1], r[2], r[3], r[4], r[5], r[6], r[7]);
    });
  }

  // ===========================================================================
  // SUBJECT 1: ANATOMY — EASY (35 MCQs)
  // ===========================================================================
  addSubjectBatch('anatomy', 'Anatomy', 'easy', [
    ['Y1-ANA-E-001', 'General Anatomy', 'Cartilage Classification',
      'Which type of cartilage forms the epiphyseal growth plate of a developing long bone?',
      ['Elastic cartilage', 'Hyaline cartilage', 'Fibrocartilage', 'Calcified elastic cartilage'], 1,
      'Hyaline cartilage forms temporary growth plates (epiphyseal plates), articular surfaces, costal cartilages, and most embryonic skeletal precursors because it resists compression and permits interstitial growth.',
      ['Elastic cartilage contains abundant elastin fibers for flexibility in the pinna and epiglottis, not growth plates.', 'Hyaline cartilage correctly forms the epiphyseal plate.', 'Fibrocartilage resists tension and shear in intervertebral discs and menisci.', 'Calcified elastic cartilage does not form long bone growth plates.']],

    ['Y1-ANA-E-002', 'Upper Limb', 'Carpal Tunnel',
      'Which nerve passes directly through the carpal tunnel deep to the flexor retinaculum?',
      ['Ulnar nerve', 'Median nerve', 'Radial nerve', 'Musculocutaneous nerve'], 1,
      'The median nerve travels through the carpal tunnel alongside nine flexor tendons (4 FDS, 4 FDP, 1 FPL) beneath the transverse carpal ligament (flexor retinaculum).',
      ['The ulnar nerve passes superficial to the flexor retinaculum through Guyon canal.', 'The median nerve passes directly through the carpal tunnel.', 'The radial nerve courses posteriorly and laterally around the wrist superficial to the tunnel.', 'The musculocutaneous nerve terminates as the lateral cutaneous nerve of the forearm before reaching the wrist.']],

    ['Y1-ANA-E-003', 'Upper Limb', 'Brachial Plexus',
      'The axillary nerve arises from which cord of the brachial plexus?',
      ['Lateral cord', 'Medial cord', 'Posterior cord', 'Upper trunk directly'], 2,
      'The posterior cord gives off the upper subscapular, thoracodorsal, lower subscapular, axillary (C5, C6), and radial nerves.',
      ['The lateral cord gives the lateral pectoral nerve, musculocutaneous nerve, and lateral root of median nerve.', 'The medial cord forms the ulnar nerve and medial root of median nerve.', 'The posterior cord correctly gives rise to both the axillary and radial nerves.', 'The upper trunk gives the suprascapular nerve and nerve to subclavius, not the axillary nerve.']],

    ['Y1-ANA-E-004', 'Upper Limb', 'Muscles & Innervation',
      'Which muscle is the chief initiator of arm abduction for the first 15 degrees at the glenohumeral joint?',
      ['Deltoid', 'Supraspinatus', 'Infraspinatus', 'Teres minor'], 1,
      'Supraspinatus (supplied by the suprascapular nerve, C5-C6) initiates arm abduction from 0 to 15 degrees before the deltoid takes over from 15 to 90 degrees.',
      ['Deltoid carries abduction predominantly from 15 to 90 degrees.', 'Supraspinatus initiates the first 0–15 degrees of abduction.', 'Infraspinatus externally rotates the humerus.', 'Teres minor externally rotates the humerus and stabilizes the humeral head.']],

    ['Y1-ANA-E-005', 'Lower Limb', 'Femoral Triangle',
      'What is the lateral boundary of the femoral triangle?',
      ['Adductor longus', 'Sartorius', 'Inguinal ligament', 'Gracilis'], 1,
      'The femoral triangle is bounded laterally by the medial border of sartorius, medially by the medial border of adductor longus, and superiorly by the inguinal ligament.',
      ['The medial border of adductor longus forms the medial boundary of the femoral triangle.', 'Sartorius forms the lateral boundary of the femoral triangle.', 'The inguinal ligament forms the superior base of the femoral triangle.', 'Gracilis lies medial to adductor longus and is not a boundary of the femoral triangle.']],

    ['Y1-ANA-E-006', 'Lower Limb', 'Lumbosacral Plexus',
      'The sciatic nerve usually leaves the pelvis to enter the gluteal region through the greater sciatic foramen below which muscle?',
      ['Obturator internus', 'Piriformis', 'Quadratus femoris', 'Superior gemellus'], 1,
      'In the vast majority of individuals, the sciatic nerve (L4-S3) exits the pelvis through the greater sciatic foramen inferior to the piriformis muscle.',
      ['Obturator internus exits via the lesser sciatic foramen.', 'Piriformis is the key landmark; the sciatic nerve emerges inferior to it.', 'Quadratus femoris lies further inferiorly in the deep gluteal region.', 'Superior gemellus lies caudal to piriformis alongside the obturator internus tendon.']],

    ['Y1-ANA-E-007', 'Thorax', 'Heart Valves',
      'Where is the anatomical projection (surface marking) vs auscultatory area of the mitral valve; specifically, which valve is best auscultated at the left 5th intercostal space in the midclavicular line?',
      ['Aortic valve', 'Pulmonary valve', 'Tricuspid valve', 'Mitral (bicuspid) valve'], 3,
      'The mitral (left atrioventricular) valve sound is transmitted to the cardiac apex, located at the left 5th intercostal space in the midclavicular line.',
      ['The aortic valve is best heard at the right 2nd intercostal space adjacent to the sternum.', 'The pulmonary valve is best heard at the left 2nd intercostal space near the sternum.', 'The tricuspid valve is auscultated near the left 4th/5th intercostal space at the lower left sternal border.', 'The mitral valve is best auscultated at the apex beat in the left 5th intercostal space midclavicular line.']],

    ['Y1-ANA-E-008', 'Thorax', 'Bronchopulmonary Segments',
      'How many bronchopulmonary segments are normally present in the right lung?',
      ['Eight', 'Ten', 'Twelve', 'Seven'], 1,
      'The right lung has 10 bronchopulmonary segments: 3 in the superior lobe (apical, posterior, anterior), 2 in the middle lobe (lateral, medial), and 5 in the inferior lobe.',
      ['Eight segments characterize a common fused pattern in the left lung, not the standard right lung count.', 'Ten bronchopulmonary segments are present in the right lung.', 'Twelve exceeds the standard anatomical segmentation of either human lung.', 'Seven undercounts the segments of the three lobes of the right lung.']],

    ['Y1-ANA-E-009', 'Thorax', 'Diaphragm Openings',
      'At which vertebral level does the inferior vena cava pierce the central tendon of the diaphragm?',
      ['T8', 'T10', 'T12', 'L1'], 0,
      'The vena caval foramen lies in the central tendon of the diaphragm at the level of T8, transmitting the IVC and branches of the right phrenic nerve.',
      ['T8 is the exact vertebral level of the vena caval hiatus.', 'T10 is the level of the esophageal hiatus transmitting the esophagus and vagal trunks.', 'T12 is the level of the aortic hiatus transmitting the aorta, thoracic duct, and azygos vein.', 'L1 lies below all three major diaphragmatic openings.']],

    ['Y1-ANA-E-010', 'Abdomen', 'Inguinal Canal',
      'The deep inguinal ring is an oval opening in which anatomical layer?',
      ['External oblique aponeurosis', 'Internal oblique muscle', 'Fascia transversalis', 'Parietal peritoneum'], 2,
      'The deep inguinal ring lies in the fascia transversalis approximately 1.25 cm above the mid-inguinal point, lateral to the inferior epigastric vessels.',
      ['The external oblique aponeurosis forms the superficial inguinal ring.', 'The internal oblique arches over the canal to form part of its anterior wall and roof.', 'Fascia transversalis forms the deep inguinal ring.', 'Parietal peritoneum lines the cavity internal to extraperitoneal fat, not forming the ring itself.']],

    ['Y1-ANA-E-011', 'Abdomen', 'Biliary Tract',
      'Which two ducts unite to form the common bile duct?',
      ['Right and left hepatic ducts', 'Common hepatic duct and cystic duct', 'Main pancreatic duct and cystic duct', 'Common hepatic duct and accessory pancreatic duct'], 1,
      'The common hepatic duct (formed by union of right and left hepatic ducts) joins the cystic duct from the gallbladder to form the common bile duct (CBD).',
      ['Right and left hepatic ducts unite to form the common hepatic duct.', 'Union of the common hepatic duct and cystic duct forms the common bile duct.', 'The main pancreatic duct joins the CBD at the hepatopancreatic ampulla of Vater.', 'The accessory pancreatic duct (of Santorini) opens separately at the minor duodenal papilla.']],

    ['Y1-ANA-E-012', 'Abdomen', 'Foregut Arterial Supply',
      'What is the principal arterial trunk supplying abdominal foregut derivatives?',
      ['Superior mesenteric artery', 'Coeliac trunk', 'Inferior mesenteric artery', 'Right renal artery'], 1,
      'The coeliac trunk (ventral branch of abdominal aorta at T12–L1) supplies the abdominal foregut (distal esophagus to proximal 2nd part of duodenum, liver, gallbladder, spleen, upper pancreas).',
      ['The superior mesenteric artery supplies midgut derivatives.', 'The coeliac trunk is the principal arterial supply to the foregut.', 'The inferior mesenteric artery supplies hindgut derivatives.', 'Renal arteries supply the kidneys and suprarenal twigs, not the GI tract.']],

    ['Y1-ANA-E-013', 'Head & Neck', 'Cranial Nerves',
      'Which cranial nerve exits the skull through the stylomastoid foramen?',
      ['Trigeminal nerve (CN V)', 'Facial nerve (CN VII)', 'Glossopharyngeal nerve (CN IX)', 'Hypoglossal nerve (CN XII)'], 1,
      'The motor root of the facial nerve (CN VII) courses through the facial canal in the temporal bone and exits via the stylomastoid foramen to innervate muscles of facial expression.',
      ['Trigeminal divisions exit via the superior orbital fissure, foramen rotundum, and foramen ovale.', 'Facial nerve exits cleanly via the stylomastoid foramen.', 'Glossopharyngeal nerve exits via the jugular foramen.', 'Hypoglossal nerve exits via the hypoglossal canal.']],

    ['Y1-ANA-E-014', 'Head & Neck', 'Middle Ear',
      'Which ossicle rests directly against the oval window (fenestra vestibuli)?',
      ['Malleus', 'Incus', 'Stapes', 'Modiolus'], 2,
      'The footplate (base) of the stapes fits into the oval window, transmitting middle-ear mechanical vibrations directly into the perilymph of the scala vestibuli.',
      ['The handle of the malleus attaches to the tympanic membrane.', 'The incus articulates between the malleus and stapes.', 'Stapes footplate articulates with the oval window.', 'The modiolus is the central conical bony core of the cochlea, not an ossicle.']],

    ['Y1-ANA-E-015', 'Head & Neck', 'Cranial Fossae',
      'Which structure passes through the foramen rotundum?',
      ['Ophthalmic nerve (V1)', 'Maxillary nerve (V2)', 'Mandibular nerve (V3)', 'Middle meningeal artery'], 1,
      'The maxillary nerve (V2) exits the middle cranial fossa into the pterygopalatine fossa via the foramen rotundum (Standing at ROT-O-V2-V3 mnemonic).',
      ['Ophthalmic nerve (V1) traverses the superior orbital fissure.', 'Maxillary nerve (V2) passes through the foramen rotundum.', 'Mandibular nerve (V3) traverses the foramen ovale.', 'Middle meningeal artery enters the skull via the foramen spinosum.']],

    ['Y1-ANA-E-016', 'Neuroanatomy', 'Ventricles & CSF',
      'The cerebral aqueduct (of Sylvius) connects which two ventricular cavities?',
      ['Lateral ventricles to third ventricle', 'Third ventricle to fourth ventricle', 'Fourth ventricle to central canal', 'Right lateral ventricle to left lateral ventricle'], 1,
      'The narrow cerebral aqueduct courses through the midbrain to connect the third ventricle in the diencephalon with the fourth ventricle in the hindbrain.',
      ['The interventricular foramina of Monro connect the lateral ventricles to the third ventricle.', 'The cerebral aqueduct connects the third and fourth ventricles.', 'The obex leads from the fourth ventricle to the spinal central canal.', 'Lateral ventricles do not open directly into one another.']],

    ['Y1-ANA-E-017', 'Neuroanatomy', 'Cerebral Cortex',
      'Where is the primary motor cortex (Brodmann area 4) located?',
      ['Postcentral gyrus', 'Precentral gyrus', 'Calcarine sulcus banks', 'Superior temporal gyrus'], 1,
      'Brodmann area 4 occupies the precentral gyrus of the frontal lobe immediately anterior to the central sulcus (of Rolando) and contains Betz giant pyramidal cells.',
      ['The postcentral gyrus of the parietal lobe houses the primary somatosensory cortex (areas 3, 1, 2).', 'The precentral gyrus contains the primary motor cortex (area 4).', 'The calcarine sulcus banks in the occipital lobe contain the primary visual cortex (area 17).', 'The superior temporal gyrus (Heschl transverse gyri) houses the primary auditory cortex (areas 41, 42).']],

    ['Y1-ANA-E-018', 'Embryology', 'Pharyngeal Arches',
      'Meckel cartilage is the skeletal bar of which pharyngeal arch?',
      ['First pharyngeal arch', 'Second pharyngeal arch', 'Third pharyngeal arch', 'Fourth pharyngeal arch'], 0,
      'Meckel cartilage belongs to the first (mandibular) pharyngeal arch and gives rise dorsally to the malleus and incus and anteriorly guides mandibular ossification.',
      ['First pharyngeal arch houses Meckel cartilage.', 'Second (hyoid) arch contains Reichert cartilage.', 'Third arch cartilage forms the lower body and greater horn of the hyoid bone.', 'Fourth and sixth arch cartilages contribute to laryngeal cartilages.']],

    ['Y1-ANA-E-019', 'Embryology', 'Heart Development',
      'In the embryonic heart tube, the foramen ovale allows blood to shunt directly between which two chambers?',
      ['Right ventricle to left ventricle', 'Left atrium to right atrium', 'Right atrium to left atrium', 'Aorta to pulmonary trunk'], 2,
      'In fetal circulation, oxygenated blood entering the right atrium via the IVC is directed across the septum secundum/primum valve (foramen ovale) into the left atrium.',
      ['Ventricles do not normally shunt through the foramen ovale.', 'Fetal pressure is higher in the right atrium, driving right-to-left shunting.', 'Blood shunts from the right atrium to the left atrium across the foramen ovale.', 'The ductus arteriosus connects the pulmonary trunk to the aortic arch.']],

    ['Y1-ANA-E-020', 'Histology', 'Epithelium',
      'Which type of epithelium lines the urinary bladder, ureters, and renal calyces?',
      ['Stratified squamous keratinized', 'Pseudostratified ciliated columnar', 'Transitional epithelium (urothelium)', 'Simple cuboidal brush-border'], 2,
      'Urothelium (transitional epithelium) contains dome-shaped umbrella cells with specialized uroplakin plaques that stretch when distended without tearing and protect against hypertonic urine.',
      ['Keratinized stratified squamous epithelium lines skin and keratinized mucosa.', 'Pseudostratified ciliated columnar epithelium lines conducting airways.', 'Transitional epithelium (urothelium) lines the renal pelvis, ureters, and bladder.', 'Simple cuboidal epithelium with brush border lines proximal convoluted tubules of the kidney.']],

    ['Y1-ANA-E-021', 'Histology', 'Bone Structure',
      'What are the concentric lamellae surrounding a central vascular canal in compact cortical bone collectively called?',
      ['Trabecula', 'Osteon (Haversian system)', 'Periosteum', 'Sharpey fibers'], 1,
      'A Haversian system (osteon) is the structural unit of mature compact bone, consisting of a central Haversian canal carrying vessels/nerves surrounded by concentric calcified lamellae and osteocytes.',
      ['Trabeculae are the lattice struts of cancellous (spongy) bone lacking central Haversian canals.', 'The osteon (Haversian system) is the functional cylindrical unit of compact bone.', 'Periosteum is the outer fibrovascular membrane covering bone shafts.', 'Sharpey fibers are perforating collagen bundles anchoring periosteum or tendons to bone.']],

    ['Y1-ANA-E-022', 'Upper Limb', 'Cubital Fossa',
      'What is the correct medial-to-lateral sequence of major contents in the cubital fossa (excluding the ulnar nerve)?',
      ['Brachial artery, Median nerve, Biceps tendon', 'Median nerve, Brachial artery, Tendon of biceps brachii', 'Biceps tendon, Brachial artery, Median nerve', 'Radial nerve, Brachial artery, Median nerve'], 1,
      'Remember "MBB" from Medial to Lateral inside the cubital fossa: Median nerve, Brachial artery, Biceps brachii tendon (with the radial nerve under cover of brachioradialis laterally).',
      ['Brachial artery lies lateral to the median nerve, not medial to it.', 'From medial to lateral, the order is Median nerve, Brachial artery, Biceps tendon.', 'That reverses the order to lateral-to-medial.', 'The radial nerve sits deep/lateral under brachioradialis, not medially.']],

    ['Y1-ANA-E-023', 'Lower Limb', 'Venous Drainage',
      'Where does the great saphenous vein terminate?',
      ['Popliteal vein', 'Femoral vein via saphenous opening', 'External iliac vein directly', 'Posterior tibial vein'], 1,
      'The great saphenous vein ascends anteromedially along the leg and thigh, pierces the cribriform fascia at the saphenous opening, and drains into the femoral vein.',
      ['The small saphenous vein drains into the popliteal vein.', 'The great saphenous vein empties into the femoral vein at the saphenofemoral junction.', 'The femoral vein becomes the external iliac vein only above the inguinal ligament.', 'Posterior tibial veins are deep venae comitantes below the knee.']],

    ['Y1-ANA-E-024', 'Abdomen', 'Stomach Bed',
      'Which structure does NOT form a direct posterior relation of the stomach bed (excluding structures separated or anterosuperior)?',
      ['Splenic artery', 'Body of pancreas', 'Left kidney upper pole', 'Descending (second) part of duodenum'], 3,
      'The classical stomach bed (separated by the lesser sac) includes pancreas, splenic artery, left kidney, left suprarenal gland, spleen, transverse mesocolon, and left crus of diaphragm; the C-shaped duodenum lies rightward/retroperitoneally at L1–L3, not behind the stomach fundus/body.',
      ['The tortuous splenic artery runs along the upper border of the pancreas directly in the stomach bed.', 'The anterior surface of the pancreatic body forms a major part of the stomach bed.', 'The anterior aspect of the left kidney contributes to the stomach bed.', 'The second part of the duodenum descends right of the midline around the pancreatic head, outside the stomach bed.']],

    ['Y1-ANA-E-025', 'Pelvis & Perineum', 'Uterine Support',
      'Which ligament carries the uterine artery laterally from the internal iliac artery toward the cervix and serves as the primary passive mechanical support of the uterus?',
      ['Broad ligament', 'Round ligament', 'Transverse cervical (Mackenrodt / cardinal) ligament', 'Ovarian ligament'], 2,
      'Mackenrodt (cardinal / transverse cervical) ligaments condense pelvic fascia around the uterine vessels laterally to attach the supravaginal cervix and upper vagina to the lateral pelvic walls.',
      ['The broad ligament is a peritoneal fold offering minimal true mechanical support against prolapse.', 'The round ligament holds the uterus anteverted but does not bear primary vertical load or carry the uterine artery.', 'Mackenrodt (cardinal) ligament provides the principal lateral ligamentous support and encloses the uterine vessels.', 'The ovarian ligament connects the ovary to the lateral uterine horn.']],

    ['Y1-ANA-E-026', 'Head & Neck', 'Triangles of Neck',
      'The common carotid artery bifurcates into the internal and external carotid arteries at which anatomical level in most adults?',
      ['Body of hyoid bone (C3)', 'Upper border of thyroid cartilage (C3-C4 junction)', 'Lower border of cricoid cartilage (C6)', 'Jugular notch (T2)'], 1,
      'The common carotid bifurcation occurs within the carotid triangle opposite the upper border of the thyroid cartilage (disc between C3 and C4 vertebrae).',
      ['The hyoid bone sits higher around C3.', 'The bifurcation sits consistently at the upper border of the thyroid cartilage (C3–C4).', 'C6 marks the lower border of cricoid cartilage where larynx becomes trachea and pharynx becomes esophagus.', 'T2 lies in the superior mediastinum.']],

    ['Y1-ANA-E-027', 'Neuroanatomy', 'Circle of Willis',
      'Which arterial segment directly joins the internal carotid system anteriorly to the posterior cerebral artery posteriorly?',
      ['Anterior communicating artery', 'Posterior communicating artery', 'Basilar artery', 'Superior cerebellar artery'], 1,
      'The paired posterior communicating arteries bridge the internal carotid arteries anteriorly with the posterior cerebral arteries (terminal branches of the basilar artery) to complete the Circle of Willis.',
      ['The anterior communicating artery connects the left and right anterior cerebral arteries.', 'The posterior communicating artery links anterior (ICA) and posterior (PCA) circulations.', 'The basilar artery bifurcates into the two posterior cerebral arteries.', 'The superior cerebellar artery arises from the basilar artery just below its bifurcation.']],

    ['Y1-ANA-E-028', 'Embryology', 'Gametogenesis & Early Development',
      'At which embryonic stage does human implantation into the uterine endometrium normally begin (around day 6–7 post-fertilization)?',
      ['Zygote', 'Four-cell morula', 'Blastocyst', 'Trilaminar gastrula'], 2,
      'The embryo enters the uterine cavity as a morula, forms a fluid-filled blastocyst with inner cell mass and trophoblast, hatches from the zona pellucida, and implants around day 6–7.',
      ['The zygote forms in the ampulla of the uterine tube on day 1.', 'The early morula is still traversing the uterine tube around day 3.', 'Implantation occurs at the blastocyst stage around days 6–7.', 'Gastrulation forming the trilaminar disc occurs during week 3 after implantation.']],

    ['Y1-ANA-E-029', 'Upper Limb', 'Anatomical Snuffbox',
      'Which tendon forms the medial (ulnar) border of the anatomical snuffbox?',
      ['Abductor pollicis longus', 'Extensor pollicis brevis', 'Extensor pollicis longus', 'Extensor carpi radialis longus'], 2,
      'The anatomical snuffbox is bounded laterally by abductor pollicis longus and extensor pollicis brevis, and medially (ulnar side) by the tendon of extensor pollicis longus.',
      ['Abductor pollicis longus forms part of the lateral (radial) boundary.', 'Extensor pollicis brevis forms part of the lateral (radial) boundary alongside APL.', 'Extensor pollicis longus forms the distinct medial (ulnar) tendon boundary.', 'Extensor carpi radialis longus lies in the floor distally at the wrist rather than forming the border.']],

    ['Y1-ANA-E-030', 'Lower Limb', 'Joints',
      'The anterior cruciate ligament (ACL) prevents which movement of the tibia relative to the femur?',
      ['Posterior displacement of tibia on femur', 'Anterior displacement of tibia on femur', 'Excessive varus angulation at knee', 'Internal rotation of hip'], 1,
      'Running from the anterior intercondylar area of the tibia upward, backward, and laterally to the lateral femoral condyle, the ACL prevents anterior translation of the tibia on a fixed femur.',
      ['Posterior tibial displacement is restrained primarily by the posterior cruciate ligament (PCL).', 'ACL tautly resists anterior displacement of the tibia relative to the femur.', 'Varus stress is restrained primarily by the lateral (fibular) collateral ligament.', 'Cruciate ligaments stabilize the knee joint, not the hip.']],

    ['Y1-ANA-E-031', 'Abdomen', 'Liver Ligaments',
      'The ligamentum teres hepatis (round ligament of the liver) is the obliterated embryonic remnant of which vessel?',
      ['Ductus venosus', 'Left umbilical vein', 'Right umbilical artery', 'Vitelline vein'], 1,
      'After birth, the obliterated left umbilical vein persists in the free edge of the falciform ligament as the ligamentum teres hepatis.',
      ['The obliterated ductus venosus forms the ligamentum venosum.', 'The obliterated left umbilical vein becomes the ligamentum teres hepatis.', 'Obliterated umbilical arteries form the medial umbilical ligaments.', 'Vitelline veins contribute to portal and hepatic sinusoids.']],

    ['Y1-ANA-E-032', 'Histology', 'Lymphoid Tissue',
      'Which lymphoid organ uniquely possesses Hassall corpuscles in its medulla?',
      ['Spleen', 'Palatine tonsil', 'Thymus', 'Mesenteric lymph node'], 2,
      'Hassall (thymic) corpuscles are concentric whorls of acidophilic epithelial reticular cells located specifically in the thymic medulla.',
      ['The spleen shows white pulp (PALS, splenic follicles) and red pulp without Hassall corpuscles.', 'Palatine tonsils display crypts lined by non-keratinized stratified squamous epithelium.', 'Thymus uniquely contains medullary Hassall corpuscles and lacks afferent lymphatics.', 'Lymph nodes possess subcapsular sinuses, cortex, paracortex, and medullary cords.']],

    ['Y1-ANA-E-033', 'Head & Neck', 'Tongue Innervation',
      'Which nerve carries general sensation (touch, pain, temperature) from the anterior two-thirds of the tongue?',
      ['Chorda tympani branch of facial nerve', 'Lingual nerve branch of mandibular nerve (V3)', 'Hypoglossal nerve (CN XII)', 'Glossopharyngeal nerve (CN IX)'], 1,
      'General sensation from the anterior two-thirds of the tongue is conveyed by the lingual nerve (from V3), while taste from that same region travels via chorda tympani (CN VII).',
      ['Chorda tympani carries special taste fibers (not general pain/touch) from the anterior two-thirds.', 'The lingual nerve conveys general somatic sensation from the anterior two-thirds of the tongue.', 'Hypoglossal nerve provides motor innervation to intrinsic and extrinsic tongue muscles (except palatoglossus).', 'Glossopharyngeal nerve carries both taste and general sensation from the posterior one-third.']],

    ['Y1-ANA-E-034', 'Neuroanatomy', 'Meninges & Dural Folds',
      'Which venous sinus lies along the attached margin of the falx cerebri superiorly?',
      ['Inferior sagittal sinus', 'Superior sagittal sinus', 'Straight sinus', 'Transverse sinus'], 1,
      'The superior sagittal sinus courses from the crista galli posteriorly to the confluence of sinuses along the upper convex attached border of the falx cerebri.',
      ['The inferior sagittal sinus runs in the lower free concave margin of the falx cerebri.', 'The superior sagittal sinus runs in the upper attached convex border of the falx cerebri.', 'The straight sinus lies at the junction of the falx cerebri and tentorium cerebelli.', 'Transverse sinuses course along the attached margin of the tentorium cerebelli laterally.']],

    ['Y1-ANA-E-035', 'General Anatomy', 'Synovial Joints',
      'The first carpometacarpal joint (at the base of the thumb) is classically classified as which type of synovial joint?',
      ['Hinge joint', 'Saddle (sellar) joint', 'Pivot joint', 'Plane gliding joint'], 1,
      'The first carpometacarpal joint between the trapezium and first metacarpal has reciprocally concavoconvex articular surfaces, making it a classic biaxial saddle joint permitting opposition.',
      ['Hinge joints (e.g., humeroulnar, IP joints) permit uniaxial flexion-extension.', 'The first CMC joint is a saddle joint enabling flexion, extension, abduction, adduction, and opposition.', 'Pivot joints (e.g., atlantoaxial, proximal radioulnar) permit uniaxial rotation.', 'Plane joints (e.g., intercarpal) permit sliding motions.']]
  ]);

  // ===========================================================================
  // SUBJECT 1: ANATOMY — MEDIUM (35 MCQs)
  // ===========================================================================
  addSubjectBatch('anatomy', 'Anatomy', 'medium', [
    ['Y1-ANA-M-001', 'Upper Limb', 'Nerve Injury Localization',
      'An injury to the radial nerve in the radial (spiral) groove at the midshaft of the humerus spares which muscle?',
      ['Extensor carpi radialis longus', 'Extensor digitorum', 'Long head of triceps brachii', 'Supinator'], 2,
      'Branches to the long and medial heads of triceps arise high in the axilla or proximal arm BEFORE the radial nerve enters the spiral groove, whereas wrist/finger extensors and supinator arise at or below the groove.',
      ['ECRL arises from the distal lateral supracondylar ridge below the spiral groove and is paralyzed in midshaft injuries.', 'Extensor digitorum is supplied by the posterior interosseous branch below the groove.', 'Long head of triceps receives its branch proximally in the axilla, sparing elbow extension.', 'Supinator is supplied by the posterior interosseous nerve distally.']],

    ['Y1-ANA-M-002', 'Upper Limb', 'Winging of Scapula',
      'Damage to the long thoracic nerve causes medial winging of the scapula because which muscle is paralyzed?',
      ['Trapezius', 'Rhomboid major', 'Serratus anterior', 'Latissimus dorsi'], 2,
      'Serratus anterior (C5, C6, C7 via the long thoracic nerve of Bell) pulls the medial border and inferior angle of the scapula forward against the thoracic wall; paralysis causes pronounced winging when pushing against a wall.',
      ['Trapezius (CN XI) paralysis causes drooping shoulder and subtle lateral displacement on abduction rather than classic pushing winging.', 'Rhomboids are supplied by the dorsal scapular nerve and retract the scapula.', 'Serratus anterior paralysis produces classic medial winging of the scapula.', 'Latissimus dorsi is innervated by the thoracodorsal nerve and extends/adducts the humerus.']],

    ['Y1-ANA-M-003', 'Upper Limb', 'Ulnar Paradox & Hand Nerves',
      'Which group of intrinsic hand muscles would still function normally if the ulnar nerve is completely transected at the wrist (Guyon canal)?',
      ['Palmar interossei', 'Adductor pollicis', 'Median two lumbricals (lateral two)', 'Hypothenar muscles'], 2,
      'The LOAF muscles (Lateral two lumbricals, Opponens pollicis, Abductor pollicis brevis, Flexor pollicis brevis superficial head) are supplied by the median nerve; the ulnar nerve supplies all interossei, adductor pollicis, hypothenar muscles, and medial two lumbricals.',
      ['All palmar and dorsal interossei are ulnar-innervated.', 'Adductor pollicis receives deep ulnar nerve innervation.', 'The lateral two lumbricals (index and middle fingers) are innervated by the median nerve and remain intact.', 'Hypothenar muscles (ADM, FDM, ODM) are innervated by the ulnar nerve.']],

    ['Y1-ANA-M-004', 'Lower Limb', 'Gluteal Gate & Hip Abductors',
      'A positive Trendelenburg sign (pelvis sags toward the unsupported right side when standing solely on the left leg) indicates weakness or nerve injury affecting which structures?',
      ['Right gluteus maximus / inferior gluteal nerve', 'Left gluteus medius and minimus / left superior gluteal nerve', 'Right gluteus medius / right superior gluteal nerve', 'Left obturator internus / nerve to obturator internus'], 1,
      'During single-leg stance on the left limb, the ipsilateral (left) gluteus medius and minimus contract to hold the pelvis level; weakness of the stance-side abductors causes the opposite (right) pelvis to drop.',
      ['Gluteus maximus extends and externally rotates the hip rather than keeping the pelvis level in the coronal plane.', 'Left stance-leg superior gluteal nerve / abductor weakness makes the unsupported right hemipelvis drop.', 'The sound side fails when the weight-bearing left abductors cannot suspend it.', 'Obturator internus is a lateral rotator of the femur.']],

    ['Y1-ANA-M-005', 'Lower Limb', 'Fibular Nerve Injury',
      'Fracture of the neck of the fibula characteristically injures the common peroneal (fibular) nerve. Which combination of deficits results?',
      ['Loss of plantarflexion and sole sensation', 'Foot drop (loss of dorsiflexion and eversion) + sensory loss on dorsum of foot and lateral leg', 'Loss of knee extension + medial thigh numbness', 'Preserved eversion + loss of toe flexion'], 1,
      'The common fibular nerve divides into deep fibular (anterior compartment: dorsiflexion, 1st web space sensation) and superficial fibular (lateral compartment: eversion, dorsum of foot/lateral leg sensation).',
      ['Plantarflexion and sole sensation depend on the tibial nerve.', 'Damage to both deep and superficial fibular branches impairs dorsiflexion, eversion, and dorsolateral foot sensation.', 'Knee extension depends on the femoral nerve.', 'Toe flexion depends on the tibial nerve in the posterior leg.']],

    ['Y1-ANA-M-006', 'Lower Limb', 'Adductor Canal',
      'Which structures pass through the adductor (Hunter) canal and traverse the adductor hiatus to become popliteal vessels?',
      ['Femoral artery, femoral vein, and saphenous nerve', 'Femoral artery and femoral vein only (saphenous nerve exits before the hiatus)', 'Deep femoral artery and obturator nerve', 'Popliteal artery and sciatic nerve'], 1,
      'While the femoral artery, femoral vein, saphenous nerve, and nerve to vastus medialis enter the subsartorial canal, only the femoral artery and vein traverse the adductor hiatus; the saphenous nerve pierces the roof to become subcutaneous.',
      ['The saphenous nerve accompanies the femoral vessels inside the canal but does NOT pass through the adductor hiatus.', 'Only the femoral artery and femoral vein pass through the adductor hiatus to enter the popliteal fossa.', 'Profunda femoris stays anterior to adductor magnus and ends as perforating arteries.', 'The sciatic nerve runs posteriorly beneath gluteus maximus and hamstrings, never inside the adductor canal.']],

    ['Y1-ANA-M-007', 'Thorax', 'Coronary Dominance',
      'What defines "right coronary artery dominance" anatomically in the human heart?',
      ['Origin of the sinoatrial nodal artery from the RCA', 'Origin of the posterior interventricular (posterior descending) artery from the right coronary artery', 'Supply of the entire left ventricle by the RCA', 'Presence of a larger caliber right coronary ostium'], 1,
      'Coronary dominance (~80–85% right dominant) is defined specifically by whichever artery gives off the posterior interventricular artery (PDA) coursing in the posterior interventricular groove.',
      ['SA nodal artery origin varies (~60% RCA, ~40% LCX) and does not define dominance.', 'Coronary dominance is defined by the source of the posterior interventricular (descending) artery.', 'The left ventricle is predominantly supplied by the LCA even in right dominance.', 'Ostial diameter does not define anatomical coronary dominance.']],

    ['Y1-ANA-M-008', 'Thorax', 'Mediastinum Relations',
      'Which nerve passes ANTERIOR to the root of the lung on both sides of the thorax?',
      ['Vagus nerve', 'Phrenic nerve', 'Sympathetic trunk', 'Recurrent laryngeal nerve'], 1,
      'The phrenic nerves (with pericardiacophrenic vessels) descend anterior to each lung root beneath the mediastinal pleura, whereas the vagus nerves pass posterior to the lung roots.',
      ['The vagus nerves travel posterior to the pulmonary hila to form the posterior pulmonary plexus.', 'The phrenic nerves consistently travel anterior to the lung roots.', 'Sympathetic trunks descend paravertebrally across the heads of ribs posteriorly.', 'The left recurrent laryngeal nerve hooks under the aortic arch; the right hooks under the right subclavian artery.']],

    ['Y1-ANA-M-009', 'Thorax', 'Pericardial Sinuses',
      'During cardiac surgery, passing a finger behind the ascending aorta and pulmonary trunk places the fingertip inside which space?',
      ['Oblique pericardial sinus', 'Transverse pericardial sinus', 'Costodiaphragmatic recess', 'Cardiac notch'], 1,
      'The transverse pericardial sinus separates the arterial mesocardium (ascending aorta and pulmonary trunk anteriorly) from the venous mesocardium (SVC and pulmonary veins posteriorly), enabling aortic/pulmonary cross-clamping.',
      ['The oblique sinus is a cul-de-sac posterior to the left atrium bounded by pulmonary veins and IVC.', 'The transverse pericardial sinus lies directly posterior to the aorta/pulmonary trunk and anterior to the SVC.', 'The costodiaphragmatic recess is a pleural space at the thoracic base.', 'The cardiac notch is an indentation of the left lung anterior border.']],

    ['Y1-ANA-M-010', 'Abdomen', 'Inguinal Hernia Landmarks',
      'A hernia sac protruding medial to the inferior epigastric vessels through Hesselbach (inguinal) triangle represents which type of hernia?',
      ['Indirect inguinal hernia', 'Direct inguinal hernia', 'Femoral hernia', 'Obturator hernia'], 1,
      'Direct inguinal hernias push directly through weakened posterior wall (fascia transversalis/conjoint tendon) inside Hesselbach triangle, medial to the inferior epigastric artery.',
      ['Indirect inguinal hernias enter the deep inguinal ring lateral to the inferior epigastric artery.', 'Direct inguinal hernias emerge through Hesselbach triangle medial to the inferior epigastric vessels.', 'Femoral hernias exit below the inguinal ligament through the femoral ring.', 'Obturator hernias protrude through the obturator canal in the pelvic wall.']],

    ['Y1-ANA-M-011', 'Abdomen', 'Portosystemic Anastomoses',
      'Caput medusae visible around the umbilicus in portal hypertension results from engorgement of connections between which two venous systems?',
      ['Left gastric vein and azygos esophageal veins', 'Paraumbilical veins (portal) and superficial epigastric veins (systemic)', 'Superior rectal vein and middle/inferior rectal veins', 'Splenic vein and left renal vein'], 1,
      'Re-canalized paraumbilical veins in the falciform ligament drain portal blood toward the anterior abdominal wall, anastomosing radially with superior and superficial epigastric (systemic) veins around the umbilicus.',
      ['Left gastric-to-azygos connections produce esophageal varices.', 'Paraumbilical-to-epigastric venous anastomoses form caput medusae around the umbilicus.', 'Superior-to-middle/inferior rectal anastomoses produce anorectal varices.', 'Splenorenal connections form retroperitoneal shunts.']],

    ['Y1-ANA-M-012', 'Abdomen', 'Kidney Relationships',
      'Which structure lies directly anterior to the left kidney hilum?',
      ['Second part of duodenum', 'Body and tail of pancreas', 'Ascending colon', 'Right lobe of liver'], 1,
      'The pancreas crosses transversely over the left kidney hilum, with the tail extending toward the splenic hilum; on the right side, the second part of the duodenum overlies the right renal hilum.',
      ['The descending duodenum overlies the right renal hilum, not the left.', 'The body and tail of the pancreas cross directly over the left renal hilum and anterior surface.', 'The ascending colon relates anteriorly to the right kidney.', 'The bare/visceral liver surface overlies the right kidney.']],

    ['Y1-ANA-M-013', 'Pelvis & Perineum', 'Pudendal Nerve Block',
      'Which bony landmark is palpated transvaginally or transrectally to infiltrate local anesthetic for a pudendal nerve block?',
      ['Pubic tubercle', 'Ischial spine', 'Ischial tuberosity', 'Sacral promontory'], 1,
      'The pudendal nerve (S2–S4) exits the greater sciatic foramen, hooks closely behind the sacrospinous ligament right at the ischial spine, and re-enters via the lesser sciatic foramen.',
      ['The pubic tubercle anchors the inguinal ligament anteriorly.', 'The ischial spine is palpated directly to target the pudendal nerve near the sacrospinous ligament.', 'The ischial tuberosity bears weight when sitting and lies lower/laterally.', 'The sacral promontory marks the pelvic inlet posteriorly.']],

    ['Y1-ANA-M-014', 'Head & Neck', 'Cavernous Sinus',
      'Which cranial nerve travels directly inside the lumen of the cavernous sinus alongside the internal carotid artery rather than in its lateral dural wall?',
      ['Oculomotor nerve (CN III)', 'Trochlear nerve (CN IV)', 'Abducens nerve (CN VI)', 'Ophthalmic nerve (V1)'], 2,
      'CN VI (abducens) runs freely alongside the inferolateral aspect of the internal carotid artery within the cavernous sinus trabeculae, making it often the earliest nerve compressed in cavernous sinus pathology; III, IV, V1, V2 lie in the lateral wall.',
      ['CN III lies superiorly within the lateral dural wall of the cavernous sinus.', 'CN IV runs in the lateral dural wall below CN III.', 'CN VI lies inside the sinus alongside the ICA and is typically affected early.', 'V1 lies within the lateral dural wall.']],

    ['Y1-ANA-M-015', 'Head & Neck', 'Larynx Innervation',
      'An injury to the external branch of the superior laryngeal nerve during superior thyroid artery ligation paralyzes which muscle?',
      ['Posterior cricoarytenoid', 'Thyroarytenoid', 'Cricothyroid', 'Lateral cricoarytenoid'], 2,
      'The external laryngeal nerve supplies ONLY the cricothyroid muscle (vocal cord tensor, needed for high pitch/singing voice), whereas the recurrent laryngeal nerve supplies all other intrinsic laryngeal muscles.',
      ['Posterior cricoarytenoid (sole vocal cord abductor) is supplied by the recurrent laryngeal nerve.', 'Thyroarytenoid is supplied by the recurrent laryngeal nerve.', 'Cricothyroid is uniquely supplied by the external branch of the superior laryngeal nerve.', 'Lateral cricoarytenoid is supplied by the recurrent laryngeal nerve.']],

    ['Y1-ANA-M-016', 'Head & Neck', 'Parotid Gland',
      'Which structure lies MOST SUPERFICIAL within the substance of the parotid gland?',
      ['External carotid artery', 'Retromandibular vein', 'Facial nerve (CN VII)', 'Internal jugular vein'], 2,
      'From superficial to deep within the parotid gland lie: (1) Facial nerve branches (most superficial), (2) Retromandibular vein, (3) External carotid artery (deepest).',
      ['The external carotid artery is the deepest major neurovascular structure inside the parotid.', 'The retromandibular vein sits intermediate between the facial nerve and external carotid artery.', 'The facial nerve divides into its five terminal motor branches most superficially inside the parotid.', 'The internal jugular vein lies deep within the carotid sheath, not inside the parotid gland.']],

    ['Y1-ANA-M-017', 'Neuroanatomy', 'Internal Capsule',
      'Thrombosis of Charcot artery of cerebral hemorrhage (lateral lenticulostriate artery) classically damages the posterior limb of the internal capsule, affecting which tract directly?',
      ['Frontopontine fibers', 'Corticospinal and corticobulbar motor fibers plus thalamocortical sensory fibers', 'Optic radiation origin only', 'Auditory radiation only'], 1,
      'The genu carries corticobulbar fibers and the anterior two-thirds of the posterior limb carry corticospinal tracts (somatotopically arranged), alongside superior thalamocortical sensory projections supplied by lenticulostriate branches of the MCA.',
      ['Frontopontine fibers travel primarily in the anterior limb of the internal capsule.', 'The posterior limb carries descending corticospinal motor and ascending somatosensory thalamocortical fibers.', 'Auditory/optic radiations occupy retrolentiform and sublentiform parts specifically.', 'Pure auditory radiation involves only the sublentiform part.']],

    ['Y1-ANA-M-018', 'Neuroanatomy', 'Brainstem Cross-Section',
      'Damage to the lateral medulla (Wallenberg syndrome due to PICA occlusion) causes ipsilateral loss of pain and temperature on the face because which tract/nucleus is damaged?',
      ['Spinothalamic tract', 'Spinal trigeminal nucleus and tract', 'Nucleus ambiguus', 'Medial lemniscus'], 1,
      'The spinal nucleus and tract of the trigeminal nerve run in the dorsolateral medulla carrying ipsilateral facial pain and temperature, while the adjacent lateral spinothalamic tract carries contralateral body pain/temperature.',
      ['The lateral spinothalamic tract in the lateral medulla carries contralateral trunk and limb pain/temperature.', 'The spinal trigeminal nucleus and tract mediate ipsilateral facial pain/temperature.', 'Nucleus ambiguus injury produces dysphagia, hoarseness, and diminished gag reflex.', 'The medial lemniscus lies medially in the medulla and is spared in lateral medullary syndrome.']],

    ['Y1-ANA-M-019', 'Embryology', 'Congenital GI Anomalies',
      'Meckel diverticulum represents persistent patency of the proximal part of which embryonic structure?',
      ['Urachus (allantois)', 'Vitellointestinal (omphalomesenteric) duct', 'Mesonephric duct', 'Dorsal pancreatic bud'], 1,
      'Failure of complete obliteration of the vitellointestinal (omphalomesenteric) duct leaves a true ileal outpouching ~2 feet from the ileocecal valve on the antimesenteric border (Meckel diverticulum).',
      ['Persistence of the urachus causes a urachal cyst, fistula, or sinus at the bladder dome.', 'Persistent proximal vitellointestinal duct creates Meckel diverticulum.', 'Remnants of the mesonephric duct form Gartner duct cysts in females.', 'Maldevelopment of pancreatic buds produces pancreas divisum or annular pancreas.']],

    ['Y1-ANA-M-020', 'Embryology', 'Aortic Arches',
      'Which aortic arch artery forms the definitive right subclavian artery proximal portion vs the aortic arch itself: specifically, what does the LEFT 4th aortic arch become?',
      ['Pulmonary trunk', 'Part of the arch of the aorta between left common carotid and left subclavian arteries', 'Brachiocephalic trunk', 'Right internal carotid artery'], 1,
      'The left 4th pharyngeal arch artery develops into the segment of the definitive aortic arch between the left common carotid and left subclavian arteries, while the right 4th forms the proximal right subclavian artery.',
      ['The pulmonary arteries and ductus arteriosus derive from the 6th aortic arches.', 'The left 4th aortic arch forms the segment of the aortic arch between left CCA and left SCA.', 'The brachiocephalic trunk derives from the aortic sac right horn.', 'Internal carotid arteries derive from the 3rd aortic arches.']],

    ['Y1-ANA-M-021', 'Histology', 'Gastrointestinal Tract',
      'Which histological feature uniquely identifies the duodenum compared with the jejunum and ileum?',
      ['Peyer patches in submucosa/lamina propria', 'Brunner submucosal mucus glands', 'Goblet cell predominance', 'Absence of plicae circulares throughout'], 1,
      'Brunner glands are compound tubular alkaline-mucus-secreting glands located in the duodenal submucosa (chiefly proximal duodenum) to neutralize acidic gastric chyme.',
      ['Peyer patches characterize the distal ileum.', 'Submucosal Brunner glands are diagnostic of the duodenum.', 'Goblet cells increase steadily toward the distal small bowel and colon.', 'Plicae circulares are tall and abundant in the jejunum.']],

    ['Y1-ANA-M-022', 'Histology', 'Kidney',
      'Which specialized structure in the juxtaglomerular apparatus acts as an osmoreceptor sensing tubular NaCl concentration?',
      ['Podocytes', 'Macula densa cells of distal tubule/thick ascending limb', 'Extraglomerular mesangial (Lacis) cells', 'Principal cells of collecting duct'], 1,
      'The macula densa consists of tall, densely packed columnar epithelial cells in the distal convoluted tubule where it contacts the vascular pole; they sense luminal NaCl delivery and regulate renin release/tubuloglomerular feedback.',
      ['Podocytes form the visceral layer of Bowman capsule with filtration slits.', 'Macula densa cells monitor tubular NaCl load at the vascular pole.', 'Extraglomerular mesangial cells sit between afferent/efferent arterioles and macula densa as structural/signaling support.', 'Principal cells in collecting ducts respond to ADH and aldosterone.']],

    ['Y1-ANA-M-023', 'General Anatomy', 'Blood Supply of Long Bones',
      'In a growing child, osteomyelitis most often begins in the metaphysis of a long bone because of which anatomical vascular arrangement?',
      ['Lack of any periosteal vessels in metaphysis', 'Sharp hairpin loops of non-anastomosing end-arteries from the nutrient artery slowing blood flow', 'Direct lymph node drainage into bone marrow', 'High arterial velocity washing bacteria into cartilage'], 1,
      'Branches of the nutrient artery terminate near the epiphyseal growth plate as sluggish hairpin capillary loops with minimal anastomoses, trapping blood-borne bacteria in the metaphysis.',
      ['Periosteal vessels actively supply the outer cortex throughout childhood.', 'Sluggish hairpin end-arterial loops in the metaphysis predispose it to septic localization.', 'Bone marrow lacks true lymphatic vessels.', 'Low sluggish flow (not high velocity) facilitates bacterial deposition.']],

    ['Y1-ANA-M-024', 'Thorax', 'Pleural Reflections',
      'At which rib does the inferior margin of the parietal pleura cross the midaxillary line?',
      ['6th rib', '8th rib', '10th rib', '12th rib'], 2,
      'The "6-8-10-12 rule": lung lower border crosses ribs 6 (midclavicular), 8 (midaxillary), 10 (scapular); parietal pleura lies two ribs lower—crossing ribs 8 (midclavicular), 10 (midaxillary), and 12 (scapular).',
      ['The 6th rib marks the lung border at the midclavicular line.', 'The 8th rib marks the pleural reflection at the midclavicular line and lung border at midaxillary.', 'The 10th rib marks the pleural reflection in the midaxillary line.', 'The 12th rib/T12 vertebra marks the posterior scapular/paravertebral extent of pleura.']],

    ['Y1-ANA-M-025', 'Abdomen', 'Epiploic Foramen',
      'What forms the ANTERIOR boundary of the epiploic foramen (foramen of Winslow)?',
      ['Inferior vena cava', 'Free right border of lesser omentum containing portal triad', 'Caudate lobe of liver', 'First part of duodenum'], 1,
      'The hepatoduodenal ligament (free edge of lesser omentum carrying portal vein posteriorly, CBD right-anteriorly, and hepatic artery proper left-anteriorly) bounds the epiploic foramen anteriorly.',
      ['The IVC forms the posterior boundary of the epiploic foramen.', 'The free border of the lesser omentum (portal triad) forms the anterior boundary.', 'The caudate process of the liver forms the superior boundary.', 'The first part of the duodenum forms the inferior boundary.']],

    ['Y1-ANA-M-026', 'Pelvis & Perineum', 'Ischioanal Fossa',
      'Which structure courses inside the pudendal (Alcock) canal along the lateral wall of the ischioanal fossa?',
      ['Inferior hypogastric plexus', 'Internal pudendal vessels and pudendal nerve', 'Obturator nerve and artery', 'Sciatic nerve'], 1,
      'Alcock canal is a fascial tunnel in the obturator internus fascia along the lateral wall of the ischioanal fossa enclosing the pudendal nerve and internal pudendal artery/veins.',
      ['The inferior hypogastric plexus lies deep inside subperitoneal pelvic fascia on lateral pelvic walls.', 'Internal pudendal vessels and the pudendal nerve occupy Alcock canal.', 'The obturator neurovascular bundle exits superiorly via the obturator canal.', 'The sciatic nerve remains posteriorly deep to gluteus maximus.']],

    ['Y1-ANA-M-027', 'Head & Neck', 'Orbital Muscles',
      'Isolated weakness of the right superior oblique muscle makes a patient notice diplopia especially when performing which gaze task?',
      ['Looking up and to the right', 'Looking down and inward (medially), such as reading or walking down stairs', 'Looking straight laterally to the right', 'Looking straight up'], 1,
      'When the eye is adducted (looking medially/inward), the superior oblique becomes a pure depressor; paralysis causes vertical diplopia greatest on downward medial gaze (reading/stairs) and compensatory head tilt to the opposite (left) shoulder.',
      ['Elevation in abduction is performed by superior rectus; elevation in adduction by inferior oblique.', 'Downward and inward gaze directly tests superior oblique depression in adduction.', 'Pure lateral gaze tests the lateral rectus (CN VI).', 'Straight upward gaze combines superior rectus and inferior oblique.']],

    ['Y1-ANA-M-028', 'Neuroanatomy', 'Bell Palsy vs UMN Lesion',
      'Why is the upper face (forehead wrinkling) spared in an upper motor neuron (corticobulbar) facial lesion while lost in Bell palsy?',
      ['Upper face receives motor innervation from CN V instead of CN VII', 'Facial nucleus subnucleus for the upper face receives bilateral cortical innervation', 'Orbicularis oculi lacks facial nerve supply', 'Corticobulbar fibers bypass the brainstem completely'], 1,
      'The upper part of the facial motor nucleus (supplying frontalis and upper orbicularis oculi) receives bilateral corticobulbar projections from both motor cortices, whereas the lower subnucleus receives primarily contralateral cortex input.',
      ['CN V supplies muscles of mastication, not facial expression.', 'Bilateral corticobulbar representation preserves upper facial movement after unilateral cortical stroke.', 'Orbicularis oculi is innervated by temporal/zygomatic branches of CN VII.', 'Corticobulbar fibers synapse directly in cranial nerve motor nuclei in the brainstem.']],

    ['Y1-ANA-M-029', 'Embryology', 'Neural Tube Defects',
      'Failure of closure of the posterior (caudal) neuropore during week 4 of embryonic development leads to which anomaly?',
      ['Anencephaly', 'Spina bifida (myelomeningocele)', 'Diaphragmatic hernia', 'Tracheoesophageal fistula'], 1,
      'The anterior (cranial) neuropore closes around day 25 (failure -> anencephaly); the posterior (caudal) neuropore closes around day 27–28 (failure -> lumbosacral spina bifida / myelomeningocele).',
      ['Anencephaly results from failed closure of the cranial (anterior) neuropore.', 'Failed posterior neuropore closure results in spina bifida.', 'Congenital diaphragmatic hernia stems from failed fusion of pleuroperitoneal membranes.', 'Tracheoesophageal fistula arises from abnormal foregut septation by the tracheoesophageal septum.']],

    ['Y1-ANA-M-030', 'Histology', 'Respiratory Tract',
      'Which feature distinguishes terminal bronchioles from bronchi histologically?',
      ['Presence of hyaline cartilage plates and submucosal seromucous glands', 'Absence of cartilage and submucosal glands, with appearance of Club (Clara) cells', 'Absence of smooth muscle in walls', 'Lining by stratified squamous epithelium'], 1,
      'Bronchioles (< 1 mm diameter) lack cartilage and submucosal glands, retain prominent smooth muscle, and transition distally to simple ciliated cuboidal epithelium interspersed with dome-shaped secretory Club (Clara) cells.',
      ['Cartilage plates and seromucous glands characterize bronchi, not bronchioles.', 'Bronchioles lack cartilage/glands and feature Club cells within simple cuboidal epithelium.', 'Bronchioles actually have relatively thick smooth muscle coats (Reisseisen muscle).', 'Stratified squamous epithelium is normally absent below the vocal folds/oropharynx unless metaplastic.']],

    ['Y1-ANA-M-031', 'Upper Limb', 'Shoulder Stability',
      'In which position is the shoulder (glenohumeral) joint structurally weakest and most prone to anterior-inferior dislocation?',
      ['Full adduction and internal rotation', 'Abduction and external rotation', 'Flexion and adduction', 'Neutral anatomical position'], 1,
      'Inferiorly the capsule is lax between the middle and inferior glenohumeral ligaments; forceful abduction with external rotation drives the humeral head anteroinferiorly into the subcoracoid/subglenoid region, risking axillary nerve stretch.',
      ['Adduction pulls the humeral head superiorly into the coracoacromial arch.', 'Abduction + external rotation stresses the weak anteroinferior capsulolabral complex.', 'Flexion with adduction directs force posteriorly.', 'The neutral position evenly engages rotator cuff stability.']],

    ['Y1-ANA-M-032', 'Lower Limb', 'Lymphatic Drainage',
      'A cutaneous melanoma of the perineum or anal canal BELOW the pectinate line drains initially to which lymph nodes?',
      ['Internal iliac nodes', 'Superficial inguinal nodes', 'Para-aortic (lumbar) nodes', 'Popliteal nodes'], 1,
      'Because the anal canal below the pectinate line is ectodermal in origin, its lymph drains to the superficial inguinal lymph nodes (just like lower abdominal wall below umbilicus and vulva/scrotum).',
      ['Internal iliac nodes receive lymph from above the pectinate line.', 'Superficial inguinal nodes receive lymph from the lower anal canal below the pectinate line.', 'Para-aortic nodes directly drain the gonads and kidneys.', 'Popliteal nodes receive lateral foot/posterior calf lymph along the small saphenous vein.']],

    ['Y1-ANA-M-033', 'Head & Neck', 'Submandibular Region',
      'Which muscle directly separates the superficial and deep parts of the submandibular salivary gland?',
      ['Geniohyoid', 'Mylohyoid', 'Hyoglossus', 'Styloglossus'], 1,
      'The submandibular gland wraps around the free posterior border of the mylohyoid muscle (forming superficial and deep lobes); its Wharton duct emerges from the deep part across hyoglossus.',
      ['Geniohyoid lies superior to mylohyoid deep in the floor of the mouth.', 'Mylohyoid cleanly separates the superficial and deep parts of the submandibular gland.', 'Hyoglossus forms the floor over which Wharton duct, lingual nerve, and submandibular ganglion lie.', 'Styloglossus inserts along the lateral border of the tongue posteriorly.']],

    ['Y1-ANA-M-034', 'Abdomen', 'Abdominal Wall Planes',
      'Below the arcuate line (semicircular line of Douglas), what forms the POSTERIOR layer immediately behind the rectus abdominis muscle?',
      ['Internal oblique aponeurosis and transversus abdominis aponeurosis', 'External oblique aponeurosis only', 'Transversalis fascia only', 'Rectus abdominis rests directly on skin'], 2,
      'Below the arcuate line (~midway between umbilicus and pubic symphysis), all three flat abdominal aponeuroses pass ANTERIOR to rectus abdominis, leaving only transversalis fascia, extraperitoneal fat, and peritoneum posteriorly.',
      ['Above the arcuate line, posterior internal oblique + transversus aponeuroses form the posterior rectus sheath.', 'External oblique aponeurosis always remains anterior to rectus abdominis.', 'Only transversalis fascia covers the posterior rectus surface below the arcuate line.', 'Skin and superficial fascia lie anteriorly.']],

    ['Y1-ANA-M-035', 'Embryology', 'Renal Development',
      'A horseshoe kidney becomes arrested during its embryonic ascent from the pelvis at the root of which vessel?',
      ['Coeliac trunk', 'Superior mesenteric artery', 'Inferior mesenteric artery', 'Common iliac bifurcation'], 2,
      'When the lower poles of both metanephric kidneys fuse anteriorly across the midline, the isthmus catches under the origin of the inferior mesenteric artery (L3) during ascent.',
      ['The coeliac trunk arises at T12 above normal renal level.', 'The SMA arises at L1; the inferior mesenteric artery traps the horseshoe isthmus lower at L3.', 'The inferior mesenteric artery physically blocks further ascent of a horseshoe kidney isthmus.', 'Fusion occurs before passing above the iliac bifurcation.']]
  ]);

  // ===========================================================================
  // SUBJECT 1: ANATOMY — HARD (35 MCQs)
  // ===========================================================================
  addSubjectBatch('anatomy', 'Anatomy', 'hard', [
    ['Y1-ANA-H-001', 'Upper Limb', 'Nerve Lesion Paradox',
      'Why is clawing of the medial two fingers ("ulnar claw hand") MORE pronounced when the ulnar nerve is transected at the wrist than when transected at the elbow?',
      ['At the wrist, median lumbricals become overactive', 'In a high (elbow) lesion, FDP to ring and little fingers is also paralyzed, reducing DIP/PIP flexion tension ("ulnar paradox")', 'High ulnar lesions spare hypothenar muscles completely', 'The radial nerve compensates at the elbow level'], 1,
      'In a distal (wrist) ulnar lesion, intact ulnar half of flexor digitorum profundus (innervated in the forearm) pulls the DIP joints strongly into flexion while paralyzed interossei/medial lumbricals permit unopposed MCP hyperextension. In an elbow lesion, FDP to digits 4–5 is also paralyzed, lessening the claw.',
      ['Median lumbricals only supply digits 2–3.', 'Loss of FDP to digits 4–5 in high lesions explains the less severe claw ("ulnar paradox").', 'Hypothenar muscles are paralyzed in both elbow and wrist ulnar transections.', 'The radial nerve extends MCP joints via EDC and does not bypass FDP.']],

    ['Y1-ANA-H-002', 'Neuroanatomy', 'Brainstem Vascular Syndromes',
      'A patient presents with contralateral spastic hemiparesis of the arm/leg, contralateral loss of vibration and proprioception, and ipsilateral tongue deviation toward the side of the lesion upon protrusion. Occlusion of which artery best explains this syndrome?',
      ['Posterior inferior cerebellar artery (PICA)', 'Anterior spinal artery supplying medial medulla', 'Anterior inferior cerebellar artery (AICA)', 'Superior cerebellar artery'], 1,
      'Medial medullary syndrome (Dejerine syndrome) from anterior spinal artery / vertebral branch occlusion damages: (1) pyramid -> contralateral hemiparesis, (2) medial lemniscus -> contralateral loss of vibration/proprioception, (3) exiting CN XII rootlets -> ipsilateral tongue weakness deviating toward lesion.',
      ['PICA causes lateral medullary (Wallenberg) syndrome sparing pyramids and medial lemniscus.', 'Anterior spinal artery occlusion causes medial medullary syndrome with this exact triad.', 'AICA affects lateral pons (CN VII/VIII, facial sensation, cerebellar ataxia).', 'Superior cerebellar artery affects superior cerebellar peduncle and dorsolateral midbrain/pons.']],

    ['Y1-ANA-H-003', 'Head & Neck', 'Autonomic Pathways',
      'Where do preganglionic secretomotor parasympathetic fibers destined for the PAROTID salivary gland actually synapse?',
      ['Submandibular ganglion', 'Pterygopalatine ganglion', 'Otic ganglion', 'Ciliary ganglion'], 2,
      'CN IX -> tympanic nerve (Jacobson) -> tympanic plexus -> lesser petrosal nerve -> foramen ovale -> synapse in OTIC ganglion -> postganglionic fibers hitchhike via auriculotemporal nerve (V3) to the parotid gland.',
      ['The submandibular ganglion relays CN VII chorda tympani fibers to submandibular and sublingual glands.', 'The pterygopalatine ganglion relays CN VII greater petrosal fibers to the lacrimal gland and nasal/palatal mucosa.', 'The otic ganglion relays CN IX parasympathetic secretomotor fibers for the parotid gland.', 'The ciliary ganglion relays CN III fibers to sphincter pupillae and ciliary muscle.']],

    ['Y1-ANA-H-004', 'Head & Neck', 'Orbital Horner Pathway',
      'A Pancoast tumor at the apex of the right lung compresses the stellate ganglion. Which anatomical deficit causes the accompanying mild ptosis (distinct from CN III ptosis)?',
      ['Paralysis of levator palpebrae superioris', 'Paralysis of superior tarsal (Müller) smooth muscle due to sympathetic loss', 'Paralysis of orbicularis oculi', 'Compression of trochlear nerve inside orbit'], 1,
      'Sympathetic postganglionic fibers from the superior cervical ganglion innervate the superior tarsal (Müller) smooth muscle (giving ~2 mm mild ptosis when lost), dilator pupillae (miosis), and facial sweat glands (anhidrosis). Severe complete ptosis occurs in CN III palsy (levator palpebrae superioris).',
      ['Levator palpebrae superioris is striated skeletal muscle innervated by CN III.', 'Sympathetic denervation paralyzes Müller smooth muscle causing mild partial ptosis.', 'Orbicularis oculi closes the eyelid via CN VII.', 'Trochlear nerve supplies superior oblique, not eyelid elevation.']],

    ['Y1-ANA-H-005', 'Abdomen', 'Abdominal Spaces & Fluid Tracking',
      'In a supine patient with a perforated posterior gastric ulcer leaking fluid into the lesser sac, through which single anatomical aperture does that fluid communicate with the greater peritoneal sac?',
      ['Pouch of Douglas', 'Epiploic foramen (of Winslow)', 'Foramen of Morgagni', 'Bochdalek foramen'], 1,
      'The lesser sac (omental bursa) communicates with the greater sac exclusively through the epiploic foramen of Winslow situated posterior to the free edge of the lesser omentum.',
      ['The rectouterine pouch of Douglas is the lowest recess of the greater sac in females.', 'The epiploic foramen is the sole communication between lesser and greater sacs.', 'Morgagni and Bochdalek are congenital diaphragmatic defects between thorax and abdomen.', 'Bochdalek foramen is a posterolateral pleuroperitoneal diaphragmatic defect.']],

    ['Y1-ANA-H-006', 'Lower Limb', 'Foot Arches',
      'Which ligament acts as the primary passive "spring" supporting the head of the talus as the keystone of the medial longitudinal arch of the foot?',
      ['Long plantar ligament', 'Plantar calcaneonavicular (spring) ligament', 'Deltoid (medial collateral) ligament posterior tibiotalar part', 'Bifurcate ligament'], 1,
      'The thick fibrocartilage-lined plantar calcaneonavicular ("spring") ligament stretches from the sustentaculum tali to the navicular tuberosity, directly cradling the talar head under the medial longitudinal arch.',
      ['The long plantar ligament predominantly supports the lateral longitudinal arch.', 'The plantar calcaneonavicular (spring) ligament directly supports the talar head (keystone).', 'Deltoid ligament resists eversion at the tibiotalar/subtalar joints but is not the sub-talar arch cradle.', 'The bifurcate ligament joins calcaneus to navicular and cuboid dorsally.']],

    ['Y1-ANA-H-007', 'Thorax', 'Esophageal Constrictions',
      'What are the three anatomical esophageal constrictions measured from the upper incisor teeth clinically (classical distances)?',
      ['10 cm, 20 cm, 35 cm', '15 cm (cricopharyngeal junction), 25 cm (aortic arch/left main bronchus crossing), and 40 cm (diaphragmatic hiatus)', '18 cm, 30 cm, and 48 cm', '12 cm, 22 cm, and 32 cm'], 1,
      'Endoscopically from the upper incisors, esophageal narrowings sit at ~15 cm (upper esophageal sphincter at C6), ~25 cm (arch of aorta and left main bronchus crossing at T4-T5), and ~40 cm (diaphragmatic hiatus/LES at T10).',
      ['10 cm lies within the pharynx/oral cavity.', '15 cm, 25 cm, and 40 cm match C6, T4–T5 (arch/bronchus), and T10 respectively.', '48 cm is well within the stomach.', '32 cm falls short of the diaphragmatic hiatus in an average adult.']],

    ['Y1-ANA-H-008', 'Abdomen', 'Pancreaticoduodenal Blood Supply',
      'Why does the head of the pancreas and C-loop of the duodenum share dual arterial origin from both the coeliac trunk and superior mesenteric artery?',
      ['They sit exclusively inside the lesser omentum', 'They straddle the embryologic boundary between foregut (coeliac) and midgut (SMA) via superior and inferior pancreaticoduodenal arcades', 'The IMA supplies the duodenum predominantly', 'Portal branches convert into arteries there'], 1,
      'The junction between embryonic foregut and midgut lies in the second part of the duodenum near the major papilla; hence superior pancreaticoduodenal arteries (from gastroduodenal/coeliac) anastomose with inferior pancreaticoduodenal arteries (from SMA).',
      ['The duodenum is predominantly retroperitoneal and pancreas retroperitoneal, not within the lesser omentum.', 'They bridge the foregut–midgut junction, uniting coeliac and SMA arcades.', 'The IMA supplies the hindgut.', 'Hepatic portal branches carry venous blood, not systemic arterial arcades.']],

    ['Y1-ANA-H-009', 'Embryology', 'Diaphragmatic Hernia',
      'A newborn presents with scaphoid abdomen, bowel sounds over the left hemithorax, and severe respiratory distress. Failure of fusion of which structure during development caused this defect?',
      ['Septum transversum with esophageal mesentery', 'Left pleuroperitoneal membrane failing to close the pericardioperitoneal canal (Bochdalek hernia)', 'Sternocostal hiatus of Morgagni anteriorly', 'Sclerotomes of C1–C2'], 1,
      'Most congenital diaphragmatic hernias (~85–90%) are left posterolateral Bochdalek hernias due to incomplete fusion of the left pleuroperitoneal membrane with the septum transversum/mesentery (left side closes later than right).',
      ['Central tendon derives from septum transversum; posterolateral defects come from pleuroperitoneal membranes.', 'Left pleuroperitoneal membrane failure leaves a posterolateral Bochdalek defect.', 'Morgagni hernias occur anteromedially (less common, ~2–5%).', 'Phrenic myoblasts migrate from C3–C5 somites, not C1–C2.']],

    ['Y1-ANA-H-010', 'Pelvis & Perineum', 'Urethral Injury Extravasation',
      'Rupture of the bulbous (spongy) urethra inferior to the perineal membrane leads to urine extravasation into the superficial perineal pouch and anterior abdominal wall. Why is spread posteriorly into the thighs prevented?',
      ['Because Buck fascia fuses with the anterior abdominal skin', 'Because Colles fascia (membranous superficial perineal fascia) attaches posteriorly to the perineal body/posterior perineal membrane and laterally to ischiopubic rami', 'Because the levator ani closes the superficial pouch posteriorly', 'Because Scarpa fascia ends at the umbilicus'], 1,
      'Colles fascia attaches posteriorly to the posterior border of the perineal membrane and laterally to the ischiopubic rami/fascia lata, guiding extravasated fluid anteriorly around the scrotum/penis and upward deep to Scarpa fascia onto the abdominal wall.',
      ['Buck fascia is deep penile fascia enclosing corpora and corpus spongiosum.', 'Colles fascia attachments confine fluid anteriorly and superiorly into Scarpa fascia plane.', 'Levator ani forms the pelvic diaphragm much deeper/superiorly.', 'Scarpa fascia fuses with fascia lata just below the inguinal ligament, NOT at the umbilicus.']],

    ['Y1-ANA-H-011', 'Neuroanatomy', 'Cerebellar Peduncles',
      'Which cerebellar peduncle consists almost exclusively of EFFERENT (output) fibers leaving the deep cerebellar nuclei toward the contralateral red nucleus and VL nucleus of thalamus?',
      ['Inferior cerebellar peduncle (restiform body)', 'Middle cerebellar peduncle (brachium pontis)', 'Superior cerebellar peduncle (brachium conjunctivum)', 'Stria medullares'], 2,
      'The superior cerebellar peduncle carries the major cerebellar output (dentatorubrothalamic tract from dentate/interposed nuclei decussating in the caudal midbrain), whereas the middle peduncle is entirely afferent (pontocerebellar) and inferior peduncle predominantly afferent.',
      ['The inferior cerebellar peduncle carries predominantly proprioceptive and olivocerebellar afferents.', 'The middle cerebellar peduncle is strictly afferent from pontine nuclei.', 'The superior cerebellar peduncle is the primary output pathway from deep cerebellar nuclei.', 'Stria medullares cross the floor of the fourth ventricle from arcuate nuclei.']],

    ['Y1-ANA-H-012', 'Head & Neck', 'Jugular Foramen Syndromes',
      'A glomus jugulare tumor compressing the contents of the jugular foramen spares which cranial nerve?',
      ['Glossopharyngeal nerve (CN IX)', 'Vagus nerve (CN X)', 'Accessory nerve (CN XI)', 'Hypoglossal nerve (CN XII)'], 3,
      'CN IX, X, and XI exit together through the jugular foramen alongside the internal jugular vein; CN XII (hypoglossal) exits separately through the more medial/inferior hypoglossal canal.',
      ['CN IX traverses the anterior compartment of the jugular foramen.', 'CN X traverses the middle compartment of the jugular foramen.', 'CN XI traverses the jugular foramen with IX and X.', 'CN XII traverses its own hypoglossal canal in the occipital bone.']],

    ['Y1-ANA-H-013', 'Upper Limb', 'Scapular Anastomosis',
      'If the axillary artery is ligated between the thyrocervical trunk and subscapular artery (e.g., distal to 1st part / before 3rd part branches), collateral flow around the scapula maintains distal perfusion primarily via which pathway?',
      ['Suprascapular and dorsal scapular arteries anastomosing with the circumflex scapular branch of subscapular artery', 'Brachial profunda directly anastomosing with axillary vein', 'Thoracoacromial trunk anastomosing directly with ulnar artery', 'Internal thoracic artery anastomosing with radial artery'], 0,
      'Rich scapular arterial anastomoses unite 1st-part subclavian branches (suprascapular & deep branch of transverse cervical/dorsal scapular) across the dorsal scapula with the 3rd-part axillary branch (subscapular -> circumflex scapular artery).',
      ['Arteriovenous fistulas do not provide physiological collateral arterial bypass.', 'Scapular anastomoses connect thyrocervical/subclavian branches with subscapular/circumflex scapular arteries.', 'Thoracoacromial trunk does not reach the ulnar artery directly.', 'Internal thoracic feeds intercostals/epigastrics, not the radial artery.']],

    ['Y1-ANA-H-014', 'Lower Limb', 'Lymphatic & Nerve Variants in Pelvis',
      'During pelvic lymphadenectomy along the pelvic brim/obturator fossa, which nerve runs directly along the medial lateral pelvic wall below the external iliac vessels toward the obturator canal?',
      ['Femoral nerve', 'Obturator nerve', 'Pudendal nerve', 'Ilioinguinal nerve'], 1,
      'The obturator nerve (L2–L4 ventral divisions) emerges medial to the psoas major border, crosses the pelvic brim behind the common iliac vessels, and runs forward along the obturator internus toward the obturator foramen, risking adductor spasm on electrocautery.',
      ['The femoral nerve runs lateral to psoas major beneath the inguinal ligament, never entering the true pelvis.', 'The obturator nerve courses directly across the obturator fossa within the true pelvis.', 'The pudendal nerve exits the greater sciatic foramen laterally beneath piriformis.', 'The ilioinguinal nerve runs on quadratus lumborum/iliacus into the inguinal canal.']],

    ['Y1-ANA-H-015', 'Histology', 'Epithelial & Smooth Muscle Comparison',
      'Which structural arrangement of smooth muscle characterizes the human ureter histologically (opposite to the GI tract pattern)?',
      ['Inner circular and outer longitudinal layers throughout', 'Inner longitudinal and outer circular layers in upper two-thirds (with an added outer longitudinal in distal third)', 'Three helical striated skeletal layers', 'Absence of muscularis layer'], 1,
      'Unlike the gut (inner circular, outer longitudinal), the ureter displays an inner longitudinal and outer circular smooth muscle layer proximally, gaining a third outermost longitudinal coat in its lower third.',
      ['Inner circular / outer longitudinal is the standard GI tract muscularis externa orientation.', 'The ureter has an inner longitudinal and outer circular layer proximally.', 'Ureteric muscle is smooth autonomic muscle, not skeletal striated.', 'Strong peristaltic ureteric smooth muscle propels urine against gravity/pressure.']],

    ['Y1-ANA-H-016', 'Embryology', 'Rotation of Midgut',
      'During weeks 6 to 10, the physiological umbilical herniated midgut loop rotates a total of how many degrees around the superior mesenteric artery axis (as viewed from the front)?',
      ['90 degrees clockwise', '180 degrees clockwise', '270 degrees counterclockwise', '360 degrees counterclockwise'], 2,
      'The midgut undergoes 90° counterclockwise rotation during herniation out into the umbilical cord plus 180° counterclockwise during reduction back into the abdomen—totaling 270° counterclockwise around the SMA axis.',
      ['90 degrees occurs only during initial herniation; total rotation is 270° counterclockwise.', 'Reverse/clockwise rotation causes situs inversus or malrotation.', 'Midgut rotation totals 270 degrees counterclockwise around the SMA.', '360 degrees would place the cecum back anteriorly/incorrectly.']],

    ['Y1-ANA-H-017', 'Neuroanatomy', 'Visual Pathway Lesions',
      'A craniopharyngioma compressing the center of the optic chiasm from below produces which characteristic visual field defect?',
      ['Right homonymous hemianopia', 'Bitemporal heteronymous hemianopia (predominantly upper quadrants early if compressed inferiorly)', 'Left nasal hemianopia', 'Complete unilateral blindness of left eye'], 1,
      'Decussating fibers from BOTH nasal retinae (viewing the temporal visual fields) cross within the central optic chiasm; central compression causes bitemporal hemianopia (often starting superotemporally when compressed inferiorly by a pituitary adenoma).',
      ['Optic tract or optic radiation lesions produce contralateral homonymous hemianopia.', 'Compressing decussating nasal retinal fibers yields bitemporal hemianopia.', 'A unilateral nasal defect comes from lateral chiasm compression (e.g., calcified ICA aneurysm).', 'Pre-chiasmal optic nerve transection causes monocular blindness.']],

    ['Y1-ANA-H-018', 'Head & Neck', 'Danger Area of Face & Nose',
      'Why can furuncles over the upper lip or nasal vestibule ("danger area of the face") propagate septic thrombosis into the cavernous sinus?',
      ['Valveless facial vein communicates via angular/superior ophthalmic veins and deep facial vein/pterygoid plexus directly with cavernous sinus', 'External jugular vein empties directly into the superior sagittal sinus', 'Submandibular lymphatics perforate the cribriform plate', 'Orbital lymphatics connect straight to cisterns'], 0,
      'Facial veins lack valves and connect via the angular -> superior ophthalmic vein AND via the deep facial vein -> pterygoid venous plexus -> emissary veins straight into the cavernous sinus.',
      ['The external jugular vein drains into the subclavian vein.', 'Venous (not lymphatic) valveless channels connect the facial region to the cavernous sinus.', 'The orbit lacks classical lymphatics and drains via veins to the cavernous sinus.', 'Retropharyngeal spread does not account for intracranial sinus thrombosis.']],

    ['Y1-ANA-H-019', 'Thorax', 'Brachiocephalic & Thoracic Duct',
      'Where does the thoracic duct normally terminate in the venous system?',
      ['Right venous angle between right IJV and right subclavian vein', 'Left venous angle (junction of left internal jugular and left subclavian veins)', 'Azygos arch directly', 'Superior vena cava intrapericardially'], 1,
      'The thoracic duct ascends from the cisterna chyli (L1–L2) through the aortic hiatus (T12), crosses from right to left at T5 behind the esophagus, and arches over the left pleural dome to empty at the left jugulosubclavian venous angle.',
      ['The right lymphatic duct drains into the right venous angle.', 'The thoracic duct empties into the left venous angle (left IJV + left subclavian vein).', 'The azygos vein runs alongside the thoracic duct but does not normally receive its main termination.', 'It empties superior to the mediastinal confluence into the left brachiocephalic junction, not intrapericardially.']],

    ['Y1-ANA-H-020', 'Abdomen', 'Inferior Epigastric & Corona Mortis',
      'During laparoscopic inguinal or femoral hernia repair near the pectineal (Cooper) ligament, laceration of an aberrant "corona mortis" connects which two arterial territories?',
      ['Superior epigastric and internal thoracic arteries', 'Inferior epigastric (external iliac) and obturator (internal iliac) arteries', 'Coeliac and splenic arteries', 'Pudendal and femoral circumflex arteries'], 1,
      'The corona mortis ("crown of death") is an anatomical vascular anastomosis crossing over the superior pubic ramus/pectineal ligament linking the obturator artery (or pubic branch) with the inferior epigastric or external iliac system.',
      ['Superior epigastric continues directly from the internal thoracic artery inside the upper rectus sheath.', 'Corona mortis connects the external iliac/inferior epigastric system and internal iliac/obturator system across the superior pubic ramus.', 'Coeliac and splenic stay in the supracolic abdomen.', 'Pudendal and femoral circumflex anastomose around the hip/thigh distally.']],

    ['Y1-ANA-H-021', 'Upper Limb', 'Hand Spaces & Infection',
      'Which anatomical structure creates a continuous potential conduit from the fifth (little) finger flexor tendon sheath into the common flexor sheath (ulnar bursa) and Parona space?',
      ['Digital synovial sheath of the middle finger', 'Ulnar bursa enveloping the flexor tendons of digits 2–5 with continuous sheath to the little finger', 'Thenar space laterally', 'Lumbrical canal of index finger'], 1,
      'In most individuals, the digital synovial sheath of the little finger is continuous proximally with the ulnar bursa (common flexor sheath), which may communicate via the space of Parona in the distal forearm and even with the radial bursa (thumb) via horseshoe abscess.',
      ['The digital sheaths of the index, middle, and ring fingers end blindly at the metacarpal heads.', 'The little finger digital sheath is continuous with the ulnar bursa.', 'The thenar space lies lateral to the oblique septum attached to the 3rd metacarpal.', 'Lumbrical canals guide midpalmar/thenar pus distally along digits, not into the ulnar bursa proximally.']],

    ['Y1-ANA-H-022', 'Lower Limb', 'Nerve Entrapment in Foot',
      'Compression of the tibial nerve and its terminal plantar branches beneath the flexor retinaculum posterior/inferior to the medial malleolus produces which syndrome?',
      ['Morton metatarsalgia', 'Tarsal tunnel syndrome', 'Meralgia paresthetica', 'Piriformis syndrome'], 1,
      'The tarsal tunnel lies deep to the flexor retinaculum (laciniate ligament) behind the medial malleolus, containing Tibialis posterior, Flexor digitorum longus, Posterior tibial Artery/veins, Tibial Nerve, Flexor hallucis longus ("Tom, Dick And Nervous Harry").',
      ['Morton neuroma compresses a common plantar digital nerve (typically 3rd intermetatarsal space).', 'Tarsal tunnel syndrome results from tibial nerve entrapment behind the medial malleolus.', 'Meralgia paresthetica results from compression of the lateral femoral cutaneous nerve at the ASIS.', 'Piriformis syndrome compresses the sciatic nerve at the greater sciatic notch.']],

    ['Y1-ANA-H-023', 'Neuroanatomy', 'Brown-Séquard Hemisection',
      'Following a sharp hemisection of the right half of the thoracic spinal cord at T10, which sensory/motor pattern appears BELOW the level of lesion?',
      ['Contralateral UMN weakness and contralateral vibration loss', 'Ipsilateral UMN weakness, ipsilateral loss of vibration/proprioception, and contralateral loss of pain/temperature starting 1–2 segments below T10', 'Bilateral flaccid paralysis below T10', 'Ipsilateral pain loss with contralateral motor weakness'], 1,
      'Below a right T10 cord hemisection: (1) right lateral corticospinal tract -> right (ipsilateral) spastic paresis; (2) right dorsal column -> right (ipsilateral) vibration/proprioception loss; (3) right spinothalamic tract (already crossed 1–2 segments below) -> left (contralateral) pain/temperature loss.',
      ['Motor and dorsal column fibers decussate in the medulla ABOVE T10, so T10 hemisection impairs them ipsilaterally.', 'Ipsilateral UMN + dorsal column loss + contralateral spinothalamic loss characterizes Brown-Séquard syndrome.', 'Pure bilateral LMN loss below lesion does not result from a single thoracic hemisection.', 'That reverses the decussation sides of spinothalamic vs corticospinal pathways.']],

    ['Y1-ANA-H-024', 'Embryology', 'Tracheoesophageal Fistula & Foregut',
      'What is the most common anatomical variant (~85–90%) of congenital esophageal atresia with tracheoesophageal fistula?',
      ['Isolated esophageal atresia without fistula', 'Proximal esophageal blind pouch with distal esophagus communicating to lower trachea/carina (Type C)', 'H-type fistula without atresia', 'Distal blind pouch with proximal esophageal fistula only'], 1,
      'In ~85% of cases (Gross Type C / Vogt IIIb), the upper esophageal segment ends blindly while the lower segment connects directly via a fistula to the posterior trachea near the carina, producing drooling/choking and air in the stomach.',
      ['Pure atresia without fistula represents ~7–8% and shows a gasless abdomen.', 'Blind proximal pouch + distal fistula to trachea (Type C) accounts for ~85% of cases.', 'H-type fistula without atresia comprises ~4% of cases.', 'Isolated proximal TEF is extremely rare (<1–2%).']],

    ['Y1-ANA-H-025', 'Histology', 'Liver Microarchitecture',
      'Which cell resides inside the perisinusoidal space of Disse and serves as the principal storage site for vitamin A (retinoids) while transforming into myofibroblasts during hepatic fibrosis?',
      ['Kupffer cell', 'Hepatic stellate (Ito) cell', 'Cholangiocyte', 'Endothelial fenestrated cell'], 1,
      'Hepatic stellate cells (fat-storing / Ito cells) sit in the space of Disse between sinusoidal endothelium and hepatocytes; quiescent cells store lipid/vitamin A droplets, while activated cells secrete collagen I/III.',
      ['Kupffer cells are resident sinusoidal macrophages located inside the vascular lumen.', 'Hepatic stellate (Ito) cells reside in the space of Disse and store vitamin A.', 'Cholangiocytes line intrahepatic and extrahepatic bile ducts.', 'Fenestrated sinusoidal endothelial cells lack a basal lamina to facilitate plasma exchange.']],

    ['Y1-ANA-H-026', 'Head & Neck', 'Gag & Corneal Reflexes',
      'A lesion selectively abolishing ONLY the afferent limb of the corneal reflex damages which nerve?',
      ['Optic nerve (CN II)', 'Nasociliary branch of ophthalmic nerve (V1)', 'Zygomatic branch of facial nerve (CN VII)', 'Buccal branch of mandibular nerve (V3)'], 1,
      'Light touch on the cornea travels via the nasociliary nerve (V1) -> trigeminal ganglion -> spinal trigeminal nucleus -> bilateral facial nuclei (CN VII efferent blinking in orbicularis oculi).',
      ['CN II mediates the afferent limb of the pupillary light and menace reflexes, not tactile corneal reflex.', 'Nasociliary nerve (V1) carries sensory fibers from the cornea (afferent limb).', 'CN VII provides the efferent motor arc (eyelid closure).', 'V3 carries sensation from the lower jaw and anterior tongue, not cornea.']],

    ['Y1-ANA-H-027', 'Abdomen', 'Prostate & Lymphatic/Venous Spread',
      'Why do carcinomas of the prostate frequently metastasize selectively to the lumbar spine and pelvic bones even without lung involvement?',
      ['Prostatic arteries connect directly to vertebral marrow', 'Valveless prostatic venous plexus communicates freely with Batson internal vertebral venous plexus during raised intra-abdominal pressure', 'Ureteric peristalsis pushes cells upward', 'Prostatic lymph empties directly into epidural fat'], 1,
      'The prostatic venous plexus drains backward into the valveless vertebral venous plexus of Batson along the vertebral column; straining reverses flow toward lumbosacral and pelvic cancellous marrow bypassing caval/pulmonary filters.',
      ['Metastatic seeding occurs predominantly via venous/lymphatic routes rather than systemic arterial origin.', 'The valveless Batson vertebral venous plexus directly connects pelvic viscera to lumbar/sacral vertebrae.', 'Ureters convey urine passively into the bladder lumen.', 'Lymphatic drainage runs to obturator/internal iliac/presacral nodes first.']],

    ['Y1-ANA-H-028', 'Thorax', 'Fetal-to-Adult Remnants in Thorax',
      'Surgical dissection within the aorticopulmonary window between the underside of the aortic arch and left pulmonary artery risks traction on which nerve hooking around the ligamentum arteriosum?',
      ['Right recurrent laryngeal nerve', 'Left phrenic nerve', 'Left recurrent laryngeal nerve', 'Right vagus nerve'], 2,
      'Derived from the left 6th aortic arch connection, the left recurrent laryngeal nerve loops directly under the aortic arch immediately lateral/posterior to the ligamentum arteriosum before ascending in the tracheoesophageal groove.',
      ['The right recurrent laryngeal nerve hooks higher around the right subclavian artery in the neck root.', 'The left phrenic nerve passes anterior to the aortic arch and lung root.', 'The left recurrent laryngeal nerve wraps around the ligamentum arteriosum in the AP window.', 'The right vagus stays right of the trachea.']],

    ['Y1-ANA-H-029', 'Upper Limb', 'Wrist & Carpal Kinematics',
      'Which carpal bone is MOST commonly fractured after a fall onto an outstretched hand (FOOSH) and shows tenderness in the anatomical snuffbox, risking avascular necrosis of its proximal pole?',
      ['Lunate', 'Scaphoid', 'Triquetrum', 'Pisiform'], 1,
      'The scaphoid receives its main blood supply from the radial artery entering its distal pole and flowing retrogradely; fractures across its waist deprive the proximal pole of arterial supply, risking AVN and non-union.',
      ['Lunate dislocation compromises the median nerve rather than classic retrograde snuffbox fracture AVN.', 'Scaphoid fracture is most common and uniquely prone to proximal-pole AVN from retrograde blood supply.', 'Triquetrum dorsal chip fracture occurs posteriorly without typical retrograde AVN.', 'Pisiform is a sesamoid inside FCU tendon.']],

    ['Y1-ANA-H-030', 'Lower Limb', 'Achilles & Calf Mechanics',
      'Absence of ankle plantarflexion on squeezing the calf belly (positive Thompson/Simmonds test) confirms complete rupture of which tendon?',
      ['Tibialis posterior', 'Flexor hallucis longus', 'Calcaneal (Achilles) tendon', 'Peroneus longus'], 2,
      'Squeezing gastrocnemius-soleus normally pulls the calcaneal (Achilles) tendon and plantarflexes the foot passively; loss of this movement confirms complete Achilles tendon disruption.',
      ['Tibialis posterior passes behind the medial malleolus as a primary invertor.', 'FHL runs deeply to flex the great toe.', 'Rupture of the calcaneal (Achilles) tendon abolishes passive calf-squeeze plantarflexion.', 'Peroneus longus runs behind the lateral malleolus to evert the foot.']],

    ['Y1-ANA-H-031', 'Neuroanatomy', 'Cerebral Cortex Arterial Territory',
      'Pure motor/sensory deficits predominantly affecting the contralateral LEG and FOOT (plus abulia/urinary incontinence) localize an ischemic infarct to which cerebral artery?',
      ['Middle cerebral artery', 'Anterior cerebral artery', 'Posterior cerebral artery', 'Posterior inferior cerebellar artery'], 1,
      'The ACA supplies the medial surface of the frontal and parietal lobes including the paracentral lobule (leg, foot, perineum, and bladder cortical control area).',
      ['MCA supplies the lateral convexity (face and upper limb dominance).', 'ACA supplies the medial paracentral lobule governing the contralateral lower limb and micturition center.', 'PCA supplies occipital visual cortex and inferior temporal lobe.', 'PICA supplies lateral medulla and inferior cerebellum.']],

    ['Y1-ANA-H-032', 'Histology', 'Kidney & Endocrine',
      'Which zone of the adrenal cortex lacks 17-alpha-hydroxylase activity and therefore exclusively synthesizes mineralocorticoids (aldosterone)?',
      ['Zona reticularis', 'Zona fasciculata', 'Zona glomerulosa', 'Adrenal medulla'], 2,
      'Outer zona glomerulosa cells contain aldosterone synthase (CYP11B2) and lack 17-alpha-hydroxylase, synthesizing aldosterone under angiotensin II/K+ control; inner fasciculata/reticularis express 17-alpha-hydroxylase to make cortisol and androgens.',
      ['Zona reticularis produces primarily weak androgens (DHEA/androstenedione).', 'Zona fasciculata produces predominantly glucocorticoids (cortisol).', 'Zona glomerulosa uniquely lacks 17-alpha-hydroxylase and produces aldosterone.', 'The adrenal medulla synthesizes catecholamines (epinephrine, norepinephrine).']],

    ['Y1-ANA-H-033', 'Head & Neck', 'Sphenoid & Nasopharynx',
      'Enlargement of the pharyngeal tonsil (adenoids) in the nasopharyngeal roof most readily obstructs which nearby opening, causing recurrent middle ear effusion?',
      ['Nasolacrimal duct opening', 'Pharyngeal ostium of the auditory (Eustachian) tube', 'Sphenoethmoidal recess', 'Internal acoustic meatus'], 1,
      'The tubal tonsil and pharyngeal tonsil (adenoids) sit along the posterosuperior nasopharyngeal wall right beside the torus tubarius and pharyngeal orifice of the Eustachian tube.',
      ['The nasolacrimal duct drains into the inferior nasal meatus.', 'Adenoid hypertrophy compresses the adjacent Eustachian tube opening on the lateral nasopharyngeal wall.', 'The sphenoethmoidal recess lies anteriorly/superiorly draining the sphenoid sinus.', 'The internal acoustic meatus opens inside the posterior cranial fossa on the petrous temporal bone.']],

    ['Y1-ANA-H-034', 'Embryology', 'Genital Tract Homologues',
      'In a female embryo, absence of Müllerian inhibiting substance (AMH) permits the paramesonephric (Müllerian) ducts to fuse inferiorly and differentiate into which adult structures?',
      ['Epididymis, vas deferens, and seminal vesicles', 'Uterine tubes, uterus, cervix, and upper vagina', 'Lower two-thirds of vagina only', 'Ovary and broad ligament'], 1,
      'Paramesonephric ducts form the fallopian tubes (unfused cranial parts) plus the fused uterovaginal canal (uterus, cervix, and upper vagina); the sinovaginal bulbs/urogenital sinus form the lower vagina.',
      ['Epididymis, vas deferens, and seminal vesicles arise from the mesonephric (Wolffian) ducts under testosterone.', 'Uterine tubes, uterus, cervix, and upper third of vagina derive from paramesonephric ducts.', 'The lower vagina derives primarily from the urogenital sinus (sinovaginal bulbs).', 'Ovaries develop from indifferent genital ridges with migrating primordial germ cells.']],

    ['Y1-ANA-H-035', 'Thorax', 'Azygos & Venous Shunts',
      'When the superior vena cava is obstructed BELOW the entry of the azygos vein arch, how does venous return from the head and upper limbs reach the heart?',
      ['Exclusively backward through the internal jugular to cranial sinuses', 'Upward into the azygos/hemiazygos system, reversing flow downward into the IVC via lumbar and common iliac collaterals', 'Solely through pulmonary veins into the left atrium', 'Directly across the coronary sinus'], 1,
      'If SVC obstruction is distal (inferior) to the azygos arch, upper-body blood enters the patent azygos arch and flows RETROGRADE down the azygos/hemiazygos veins into the ascending lumbar, renal, and iliac veins toward the IVC (or via internal thoracic/thoracoepigastric chest-wall veins into femoral veins).',
      ['Reversing into cranial sinuses raises ICP and does not return blood to the right atrium.', 'Retrograde downward flow through the azygos/hemiazygos system bypasses the obstruction to reach the IVC.', 'Pulmonary veins do not connect to the systemic SVC.', 'The coronary sinus drains myocardium, not head/upper-limb trunks.']]
  ]);

  // ===========================================================================
  // SUBJECT 2: PHYSIOLOGY — EASY (35 MCQs)
  // ===========================================================================
  addSubjectBatch('physiology', 'Physiology', 'easy', [
    ['Y1-PHY-E-001', 'General Physiology', 'Membrane Transport',
      'How many sodium ions and potassium ions are transported per hydrolyzed ATP molecule by the sarcolemmal Na+/K+-ATPase pump?',
      ['2 Na+ out, 3 K+ in', '3 Na+ out, 2 K+ in', '3 Na+ in, 2 K+ out', '1 Na+ out, 1 K+ in'], 1,
      'Na+/K+-ATPase is an electrogenic P-type primary active transporter that extrudes 3 Na+ ions out of the cell in exchange for importing 2 K+ ions into the cell per molecule of ATP cleaved.',
      ['2 Na+ out and 3 K+ in reverses the stoichiometric ion counts.', '3 Na+ pumped out and 2 K+ pumped in per ATP hydrolyzed.', 'Pumping Na+ inward would collapse the resting concentration gradient.', 'A 1:1 exchange would be electroneutral rather than electrogenic.']],

    ['Y1-PHY-E-002', 'General Physiology', 'Resting Membrane Potential',
      'The resting membrane potential of a typical large mammalian nerve fiber (~ -70 to -90 mV) lies closest to the equilibrium (Nernst) potential of which ion?',
      ['Sodium (Na+)', 'Potassium (K+)', 'Calcium (Ca2+)', 'Chloride (Cl-) only during depolarization'], 1,
      'Because resting cell membranes possess far higher leak permeability to K+ (via Kir / background two-pore K+ channels) than to Na+, the resting potential stays close to E_K (~ -90 mV).',
      ['The sodium equilibrium potential is around +60 mV (opposite polarity to rest).', 'High resting potassium conductance anchors the resting membrane potential near E_K.', 'Calcium equilibrium potential is strongly positive (> +120 mV).', 'K+ dominance determines the baseline negative RMP in mammalian neurons and myocytes.']],

    ['Y1-PHY-E-003', 'Blood', 'Hemostasis',
      'Which vitamin serves as an essential cofactor for gamma-carboxylation of clotting factors II, VII, IX, X and proteins C and S in the liver?',
      ['Vitamin C', 'Vitamin K', 'Vitamin B12', 'Vitamin A'], 1,
      'Reduced vitamin K (hydroquinone) acts as a cofactor for hepatic gamma-glutamyl carboxylase to add carboxyl groups to glutamate residues on factors II, VII, IX, X, protein C, and protein S, enabling Ca2+-dependent phospholipid binding.',
      ['Vitamin C promotes proline/lysine hydroxylation in collagen synthesis.', 'Vitamin K enables post-translational gamma-carboxylation of factors II, VII, IX, X, and proteins C/S.', 'Vitamin B12 acts as cofactor for methionine synthase and methylmalonyl-CoA mutase.', 'Vitamin A supports vision and epithelial differentiation.']],

    ['Y1-PHY-E-004', 'Blood', 'Blood Groups',
      'According to Landsteiner law, an individual with blood group O (no A or B surface antigens on RBCs) normally carries which antibodies in plasma?',
      ['Neither anti-A nor anti-B', 'Anti-A antibodies only', 'Both anti-A and anti-B antibodies', 'Anti-Rh (anti-D) spontaneously at birth'], 2,
      'Group O erythrocytes lack A and B glycosyltransferase antigens, so naturally occurring IgM isoagglutinins (both anti-A and anti-B) are consistently present in plasma.',
      ['Group AB individuals lack both anti-A and anti-B in plasma.', 'Group B individuals carry anti-A only.', 'Group O plasma contains both anti-A and anti-B IgM antibodies.', 'Anti-D IgG antibodies are immune antibodies formed only after Rh sensitization, not naturally occurring.']],

    ['Y1-PHY-E-005', 'Cardiovascular', 'Cardiac Pacemaker',
      'Under normal physiological conditions, which structure exhibits the fastest intrinsic spontaneous depolarization rate and serves as the natural pacemaker of the heart?',
      ['Atrioventricular (AV) node', 'Sinoatrial (SA) node', 'Bundle of His', 'Purkinje fiber network'], 1,
      'The SA node in the superior right atrial wall depolarizes spontaneously at ~70–80 bpm (overdriving the AV node ~40–60 bpm and Purkinje fibers ~20–40 bpm).',
      ['The AV node acts as a secondary latent pacemaker at ~40–60 bpm and delays conduction.', 'The SA node fires at the fastest intrinsic rate (~70–80 bpm) and sets normal sinus rhythm.', 'Bundle of His conducts impulses to ventricles; intrinsic rate ~40 bpm.', 'Purkinje fibers fire slowly (~15–40 bpm) as a final ventricular escape pacemaker.']],

    ['Y1-PHY-E-006', 'Cardiovascular', 'ECG Waves',
      'Which deflection on a normal surface electrocardiogram (ECG) represents ventricular depolarization?',
      ['P wave', 'QRS complex', 'T wave', 'U wave'], 1,
      'The QRS complex (normally <= 0.10–0.12 s) depicts rapid electrical depolarization spreading across the interventricular septum and ventricular myocardium.',
      ['The P wave represents atrial depolarization.', 'The QRS complex reflects ventricular depolarization.', 'The T wave reflects ventricular repolarization.', 'An occasional small U wave follows the T wave and is thought to reflect slow papillary/Purkinje repolarization.']],

    ['Y1-PHY-E-007', 'Cardiovascular', 'Cardiac Sounds',
      'The first heart sound (S1, "lub") is produced primarily by sudden closure of which valves?',
      ['Aortic and pulmonary semilunar valves', 'Mitral and tricuspid atrioventricular valves', 'Only the mitral valve', 'Venous caval valves'], 1,
      'S1 occurs at the onset of ventricular isovolumetric contraction when rising ventricular pressures snap the mitral and tricuspid AV valves shut.',
      ['Aortic and pulmonary semilunar valve closure creates the second heart sound (S2, "dub").', 'S1 arises from closure of both AV valves (mitral slightly before tricuspid).', 'Both mitral and tricuspid closure vibrations contribute to S1.', 'The IVC/SVC orifices lack true snapping leaflet valves generating S1.']],

    ['Y1-PHY-E-008', 'Respiratory', 'Lung Volumes & Capacities',
      'What is the volume of air remaining inside the lungs at the end of a quiet normal passive expiration?',
      ['Residual volume (RV)', 'Tidal volume (TV)', 'Functional residual capacity (FRC)', 'Inspiratory capacity (IC)'], 2,
      'Functional residual capacity (FRC = ERV + RV ≈ 2.2–2.4 L) represents the resting equilibrium lung volume where inward lung elastic recoil equals outward chest wall recoil.',
      ['Residual volume remains only after maximal forceful expiration.', 'Tidal volume is the ~500 mL inhaled/exhaled per quiet breath.', 'FRC (ERV + RV) stays inside the lungs after quiet passive expiration.', 'Inspiratory capacity (TV + IRV) is the maximal volume that can be inspired from FRC.']],

    ['Y1-PHY-E-009', 'Respiratory', 'Surfactant Function',
      'Pulmonary surfactant secreted by Type II pneumocytes prevents alveolar collapse primarily by performing which physical action?',
      ['Increasing airway smooth muscle tone', 'Reducing surface tension at the alveolar air–liquid interface', 'Increasing intrapleural pressure', 'Decreasing bronchial mucus viscosity'], 1,
      'Dipalmitoylphosphatidylcholine (DPPC) intercalates between water molecules lining alveoli, sharply lowering surface tension (Laplace law: P = 2T/r), especially in smaller alveoli to prevent atelectasis.',
      ['Surfactant does not directly constrict or tone airway smooth muscle.', 'Dipalmitoylphosphatidylcholine dramatically reduces surface tension inside alveoli.', 'Intrapleural pressure remains negative relative to atmospheric pressure during normal breathing.', 'Mucus rheology is regulated separately by submucosal glands and goblet cells.']],

    ['Y1-PHY-E-010', 'Respiratory', 'Oxygen Transport',
      'In what form is roughly 98.5% of total arterial oxygen transported in human blood?',
      ['Dissolved physically in plasma', 'Reversibly bound to hemoglobin (oxyhemoglobin)', 'As carbaminohemoglobin', 'As bicarbonate ions (HCO3-)'], 1,
      'Each gram of fully saturated hemoglobin binds ~1.34 mL O2 (~19.7 mL/dL at Hb 15 g/dL), accounting for >98% of O2 transport, whereas dissolved O2 contributes only ~0.3 mL/dL (~1.5%).',
      ['Dissolved O2 accounts for only ~1.5–2% of total arterial oxygen content.', 'Reversible binding to heme iron inside hemoglobin carries ~98.5% of blood O2.', 'Carbaminohemoglobin transports ~20% of blood CO2, not O2.', 'Bicarbonate ions transport ~70% of CO2 in blood.']],

    ['Y1-PHY-E-011', 'Gastrointestinal', 'Gastric Secretions',
      'Which gastric mucosal cells secrete both hydrochloric acid (HCl) and intrinsic factor?',
      ['Chief (peptic) cells', 'Parietal (oxyntic) cells', 'G cells', 'Enterochromaffin-like (ECL) cells'], 1,
      'Parietal (oxyntic) cells in the gastric body and fundus pump H+ via luminal H+/K+-ATPase and also secrete intrinsic factor essential for ileal vitamin B12 absorption.',
      ['Chief cells secrete pepsinogen and gastric lipase.', 'Parietal cells uniquely secrete both HCl and intrinsic factor.', 'Antral G cells secrete the hormone gastrin.', 'ECL cells release histamine to stimulate parietal H2 receptors.']],

    ['Y1-PHY-E-012', 'Gastrointestinal', 'GI Hormones',
      'Cholecystokinin (CCK), secreted by duodenal/jejunal I cells in response to luminal fats and amino acids, performs which primary actions?',
      ['Stimulates gastric acid secretion and relaxes gallbladder', 'Contracts the gallbladder, relaxes sphincter of Oddi, and stimulates pancreatic enzyme secretion', 'Inhibits pancreatic acinar secretion completely', 'Triggers colonic haustral stasis only'], 1,
      'CCK coordinates lipid/protein digestion by stimulating gallbladder contraction, relaxing the sphincter of Oddi, triggering enzyme-rich pancreatic acinar secretion, and slowing gastric emptying.',
      ['CCK slows gastric emptying and inhibits rather than accelerates gastric emptying.', 'CCK potently contracts the gallbladder, opens the sphincter of Oddi, and drives pancreatic enzyme secretion.', 'Secretin promotes bicarbonate; CCK strongly stimulates pancreatic digestive enzymes.', 'Colon motility is modulated more by gastrocolic reflexes than primary CCK stasis.']],

    ['Y1-PHY-E-013', 'Renal Physiology', 'GFR Measurement',
      'Why is inulin considered the gold-standard exogenous substance for measuring glomerular filtration rate (GFR)?',
      ['It is freely filtered and completely reabsorbed in the PCT', 'It is freely filtered at the glomerulus and neither reabsorbed nor secreted by renal tubules', 'It is 100% bound to albumin', 'It is actively secreted by organic anion transporters'], 1,
      'Because inulin is freely filtered across the glomerular membrane and undergoes zero tubular reabsorption, secretion, or renal metabolism, its renal clearance (U_in × V / P_in) equals true GFR (~125 mL/min).',
      ['A freely filtered and totally reabsorbed solute (like glucose normally) has a clearance of zero.', 'Inulin clearance equals GFR because it is freely filtered without reabsorption or secretion.', 'Plasma protein-bound substances cannot pass freely into Bowman space.', 'Active secretion makes clearance exceed GFR (used for PAH / renal plasma flow).']],

    ['Y1-PHY-E-014', 'Renal Physiology', 'Collecting Duct Regulation',
      'Antidiuretic hormone (ADH / arginine vasopressin) increases water reabsorption in renal collecting ducts by inserting which channels into the apical membrane of principal cells?',
      ['Aquaporin-1', 'Aquaporin-2', 'ENaC channels directly via intracellular steroid receptor', 'SGLT-2 cotransporters'], 1,
      'ADH binds basolateral V2 receptors on principal cells -> Gs/cAMP/PKA activation -> insertion of intracellular vesicles containing Aquaporin-2 (AQP2) water channels into the apical membrane.',
      ['Aquaporin-1 is constitutively expressed in proximal tubules and thin descending limb independent of ADH.', 'ADH triggers translocation of Aquaporin-2 vesicles into the apical membrane.', 'ENaC insertion is upregulated primarily by aldosterone acting on nuclear mineralocorticoid receptors.', 'SGLT-2 mediates sodium-glucose cotransport in the proximal convoluted tubule.']],

    ['Y1-PHY-E-015', 'Endocrine', 'Posterior Pituitary',
      'Which two peptide hormones are synthesized in the supraoptic and paraventricular nuclei of the hypothalamus and released from the posterior pituitary (neurohypophysis)?',
      ['TSH and ACTH', 'ADH (vasopressin) and oxytocin', 'Prolactin and growth hormone', 'FSH and LH'], 1,
      'Magnocellular neurons in the hypothalamic supraoptic (primarily ADH) and paraventricular (primarily oxytocin) nuclei synthesize nonapeptide hormones transported down the hypothalamo-hypophyseal tract to posterior pituitary terminals.',
      ['TSH and ACTH are anterior pituitary tropic hormones.', 'ADH and oxytocin are hypothalamic neurohormones released from the posterior pituitary.', 'Prolactin and GH are synthesized by lactotrophs and somatotrophs of the anterior pituitary.', 'FSH and LH are anterior pituitary gonadotropins.']],

    ['Y1-PHY-E-016', 'Endocrine', 'Calcium Homeostasis',
      'Which hormone raises serum ionized calcium while lowering serum phosphate by stimulating renal 1-alpha-hydroxylase, osteoclastic bone resorption (via osteoblasts), and distal renal Ca2+ reabsorption?',
      ['Calcitonin', 'Parathyroid hormone (PTH)', 'Aldosterone', 'Atrial natriuretic peptide'], 1,
      'PTH defends against hypocalcemia by increasing bone resorption (via RANKL on osteoblasts), enhancing distal convoluted tubule Ca2+ reabsorption, inhibiting proximal phosphate reabsorption (phosphaturia), and activating vitamin D.',
      ['Calcitonin mildly lowers plasma calcium by inhibiting osteoclast activity.', 'PTH increases plasma calcium and lowers plasma phosphate via bone, kidney, and vitamin D effects.', 'Aldosterone regulates Na+/K+ balance and blood pressure.', 'ANP promotes natriuresis and vasodilation.']],

    ['Y1-PHY-E-017', 'Nervous System', 'Synaptic Transmission',
      'Arrival of an action potential at a presynaptic axon terminal triggers neurotransmitter exocytosis through influx of which ion?',
      ['Sodium (Na+) through leak channels', 'Calcium (Ca2+) through voltage-gated calcium channels', 'Chloride (Cl-) influx', 'Magnesium (Mg2+) efflux'], 1,
      'Depolarization opens voltage-gated P/Q- or N-type Ca2+ channels in the active zone; elevated cytosolic Ca2+ binds synaptotagmin, activating SNARE proteins for synaptic vesicle fusion.',
      ['Voltage-gated Na+ drives action potential propagation along the axon, not vesicle fusion directly.', 'Presynaptic Ca2+ influx is the obligatory trigger for exocytotic vesicle fusion.', 'Cl- influx hyperpolarizes postsynaptic IPSPs.', 'Mg2+ stabilizes NMDA channels rather than triggering exocytosis.']],

    ['Y1-PHY-E-018', 'Nervous System', 'Basal Ganglia vs Cerebellum',
      'Damage to the cerebellum classically produces which clinical motor hallmark?',
      ['Resting "pill-rolling" tremor and cogwheel rigidity', 'Intention tremor, dysmetria (past-pointing), and broad-based ataxic gait', 'Chorea and hemiballismus', 'Spastic hypertonia with Babinski sign'], 1,
      'Cerebellar lesions impair real-time motor error correction, producing intention tremor (worsening approaching target), dysmetria, dysdiadochokinesia, scanning speech, and ipsilateral ataxia.',
      ['Resting tremor, bradykinesia, and cogwheel rigidity characterize nigrostriatal (Parkinsonian basal ganglia) dysfunction.', 'Intention tremor, dysmetria, and ataxia are classic cerebellar signs.', 'Chorea (striatum) and hemiballismus (subthalamic nucleus) are hyperkinetic basal ganglia syndromes.', 'Spasticity and extensor plantar response reflect pyramidal corticospinal UMN lesions.']],

    ['Y1-PHY-E-019', 'Reproductive Physiology', 'Ovulation Surge',
      'Ovulation approximately 24–36 hours later is directly triggered by a sharp midcycle surge in which pituitary hormone (driven by sustained high estradiol)?',
      ['Progesterone', 'Luteinizing hormone (LH)', 'Human chorionic gonadotropin', 'Prolactin'], 1,
      'Sustained late-follicular estradiol (> ~200 pg/mL for >48 h) switches estrogen feedback on the hypothalamus/pituitary from negative to positive, eliciting the midcycle LH surge that triggers ovulation.',
      ['Progesterone rises significantly primarily AFTER luteinization following ovulation.', 'A sharp surge in luteinizing hormone (LH) triggers ovulation.', 'hCG is secreted by the syncytiotrophoblast after implantation.', 'Prolactin stimulates lactogenesis and inhibits GnRH pulsatility when high.']],

    ['Y1-PHY-E-020', 'Special Senses', 'Phototransduction',
      'In retinal rod photoreceptors, exposure to LIGHT causes which change in intracellular cGMP and membrane potential?',
      ['Increased cGMP causing depolarization', 'Decreased cGMP (via transducin -> PDE activation), closure of Na+/Ca2+ channels, and hyperpolarization', 'Opening of voltage-gated Na+ channels causing rapid action potentials in rods', 'Massive glutamate exocytosis upon light strike'], 1,
      'Light isomerizes 11-cis-retinal -> activates rhodopsin -> activates transducin -> stimulates cGMP phosphodiesterase (PDE) -> hydrolyzes cGMP -> closes cyclic-nucleotide-gated Na+/Ca2+ dark current channels -> HYPERPOLARIZES the photoreceptor, decreasing glutamate release.',
      ['In the DARK, cGMP is high and maintains inward Na+/Ca2+ "dark current" keeping rods relatively depolarized (~ -40 mV).', 'Light lowers cGMP, closes dark-current channels, and hyperpolarizes photoreceptors.', 'Photoreceptors signal via graded potentials, not all-or-none Na+ action potentials.', 'Light hyperpolarizes rods and REDUCES tonic glutamate release onto bipolar cells.']],

    ['Y1-PHY-E-021', 'Cardiovascular', 'Baroreceptor Reflex',
      'A sudden drop in mean arterial blood pressure (e.g., acute hemorrhage) elicits which baroreceptor reflex response?',
      ['Increased carotid sinus firing -> increased vagal tone -> bradycardia', 'Decreased carotid sinus firing -> reduced NTS inhibition of RVLM -> increased sympathetic outflow (tachycardia & vasoconstriction)', 'Increased aortic arch firing -> vasodilation', 'Decreased renin release from kidney'], 1,
      'Arterial stretch declines -> decreased glossopharyngeal (IX) and vagal (X) baroreceptor afferent firing to the nucleus tractus solitarius -> disinhibition of rostral ventrolateral medulla (RVLM) sympathetic tone and reduced vagal cardioinhibition -> higher heart rate, contractility, and TPR.',
      ['Carotid sinus firing INCREASES when blood pressure rises, not when it drops.', 'Hypotension unloads baroreceptors, boosting sympathetic HR, contractility, and vasoconstriction.', 'Aortic arch firing also decreases during hypotension.', 'Sympathetic renal beta-1 activation and low renal perfusion pressure INCREASE renin release.']],

    ['Y1-PHY-E-022', 'Respiratory', 'Control of Breathing',
      'Under normal resting sea-level conditions, what is the single strongest physiological chemical drive regulating minute-to-minute ventilation?',
      ['Arterial PaO2 changes sensed by central medulla', 'Arterial PaCO2 changes acting via CSF H+ stimulation of central medullary chemoreceptors', 'Plasma bicarbonate directly inside alveoli', 'Blood glucose levels'], 1,
      'CO2 crosses the blood-brain barrier freely, hydrates to H2CO3 -> H+, stimulating H+-sensitive central chemoreceptors on the ventral medulla; even tiny rises in PaCO2 powerfully increase ventilation.',
      ['Hypoxic drive (peripheral carotid bodies) becomes critical only when PaO2 drops below ~60 mmHg.', 'PaCO2 via CSF pH at central chemoreceptors is the dominant normal respiratory drive.', 'HCO3- crosses the blood-brain barrier very slowly compared with CO2 gas.', 'Blood glucose does not serve as a direct primary respiratory drive.']],

    ['Y1-PHY-E-023', 'Gastrointestinal', 'Bile Salt Circulation',
      'Where in the intestinal tract is the vast majority (~95%) of conjugated bile salts actively reabsorbed into the enterohepatic circulation?',
      ['Stomach and proximal duodenum', 'Jejunum by passive diffusion only', 'Terminal ileum (via ASBT cotransporter)', 'Ascending colon'], 2,
      'Approximately 95% of secreted bile acids are actively reclaimed in the terminal ileum by the apical sodium-dependent bile acid transporter (ASBT) and returned to the liver via the portal vein.',
      ['Stomach and duodenum absorb virtually no bile salts.', 'Terminal ileum performs high-efficiency active uptake of conjugated bile salts.', 'Passive jejunal uptake handles only small amounts of unconjugated bile acids.', 'Colonic bacteria deconjugate small fractions escaping ileal absorption; terminal ileum does >90% of active recycling.']],

    ['Y1-PHY-E-024', 'Renal Physiology', 'Renal Handling of Glucose',
      'In normal healthy kidneys, filtered glucose is nearly 100% reabsorbed along which nephron segment?',
      ['Descending thin limb of loop of Henle', 'Proximal convoluted tubule (primarily via SGLT-2 and SGLT-1)', 'Distal convoluted tubule', 'Cortical collecting duct'], 1,
      'The early PCT uses low-affinity/high-capacity SGLT-2 (~90%) and late PCT/pars recta uses high-affinity SGLT-1 (~10%) coupled to basolateral Na+/K+-ATPase and GLUT-2/1 to reclaim virtually all filtered glucose below renal threshold (~180–200 mg/dL).',
      ['The loop of Henle concentrates urine via water/electrolyte handling without absorbing glucose.', 'Proximal convoluted tubule reabsorbs ~100% of filtered glucose via SGLT-2/1.', 'The DCT fine-tunes Na+, Cl-, and Ca2+ transport.', 'Collecting ducts adjust final H2O, Na+, K+, and H+/HCO3- excretion.']],

    ['Y1-PHY-E-025', 'General Physiology', 'Skeletal Muscle Excitation-Contraction',
      'What directly triggers conformational displacement of tropomyosin to uncover myosin-binding sites on actin during skeletal muscle contraction?',
      ['ATP binding to troponin I', 'Calcium binding to troponin C', 'Phosphorylation of myosin light-chain kinase', 'Acetylcholine diffusing into T-tubules'], 1,
      'Action potentials along T-tubules couple mechanically (DHPR–RyR1) to release SR Ca2+; Ca2+ binds troponin C -> troponin I detaches -> tropomyosin shifts away from active F-actin binding grooves.',
      ['ATP binds the myosin head (causing detachment and cocking), not troponin I.', 'Ca2+ binding to troponin C initiates thin-filament activation in skeletal/cardiac muscle.', 'MLCK phosphorylation regulates smooth muscle myosin contraction, which lacks troponin.', 'ACh remains in the neuromuscular synaptic cleft and never enters T-tubules.']],

    ['Y1-PHY-E-026', 'Blood', 'Erythropoiesis Regulation',
      'Which organ produces roughly 85–90% of circulating erythropoietin (EPO) in adults in response to tissue hypoxia?',
      ['Bone marrow megakaryocytes', 'Peritubular interstitial cells of the renal cortex', 'Splenic red pulp macrophages', 'Anterior pituitary'], 1,
      'Peritubular fibroblasts/interstitial cells in the renal cortex sense tissue O2 tension via HIF-1alpha/2alpha stability and synthesize ~85–90% of adult EPO (hepatocytes produce the remainder).',
      ['Bone marrow erythroblasts are the TARGET of EPO, not its source.', 'Renal cortical peritubular interstitial cells are the primary EPO producers.', 'Splenic macrophages clear senescent RBCs and recycle iron.', 'Anterior pituitary hormones do not directly synthesize EPO.']],

    ['Y1-PHY-E-027', 'Endocrine', 'Insulin Actions',
      'Insulin accelerates glucose entry into skeletal muscle and adipocytes primarily by triggering translocation of which glucose transporter to the plasma membrane?',
      ['GLUT-1', 'GLUT-2', 'GLUT-4', 'SGLT-1'], 2,
      'Insulin receptor tyrosine kinase signaling (PI3K–Akt pathway) moves intracellular vesicles containing insulin-dependent GLUT-4 transporters to the plasma membrane of skeletal muscle, cardiac muscle, and adipose cells.',
      ['GLUT-1 mediates constitutive insulin-independent basal glucose uptake in RBCs and brain.', 'GLUT-2 is bidirectional and insulin-independent in liver hepatocytes and pancreatic beta cells.', 'GLUT-4 is the classic insulin-regulated glucose transporter in muscle and adipose tissue.', 'SGLT-1 mediates Na+-coupled intestinal/renal glucose absorption.']],

    ['Y1-PHY-E-028', 'Nervous System', 'Sleep Architecture',
      'Which electroencephalogram (EEG) waveform predominates in an awake adult resting quietly with eyes closed?',
      ['Delta waves (< 4 Hz)', 'Beta waves (14–30 Hz)', 'Alpha waves (8–13 Hz)', 'K-complexes and sleep spindles'], 2,
      'Alpha rhythm (8–13 Hz, ~50 µV, prominent over occipital cortex) appears during relaxed wakefulness with eyes closed and is immediately attenuated ("alpha block") when opening eyes or performing mental arithmetic.',
      ['Delta waves characterize deep non-REM slow-wave sleep (N3).', 'Low-voltage fast beta waves (14–30 Hz) appear during alert concentration or REM sleep.', 'Alpha rhythm (8–13 Hz) characterizes awake quiet rest with eyes closed.', 'Sleep spindles and K-complexes are diagnostic features of Stage N2 non-REM sleep.']],

    ['Y1-PHY-E-029', 'Cardiovascular', 'Capillary Starling Forces',
      'Which Starling force acts primarily to retain fluid INSIDE capillaries by drawing interstitial water osmotically back into the lumen?',
      ['Capillary hydrostatic pressure (Pc)', 'Plasma colloid osmotic (oncotic) pressure (pi_c)', 'Interstitial fluid colloid osmotic pressure (pi_i)', 'Venular valve turbulence'], 1,
      'Plasma proteins (predominantly albumin) fail to cross intact endothelium easily and generate capillary oncotic pressure (~25–28 mmHg) favoring reabsorption into capillaries.',
      ['Capillary hydrostatic pressure pushes fluid OUT of capillaries (filtration).', 'Plasma colloid osmotic pressure (mainly albumin) pulls water INWARD across capillary walls.', 'Interstitial oncotic pressure tends to hold/draw fluid outside into the interstitium.', 'True capillaries have no intraluminal venous valves.']],

    ['Y1-PHY-E-030', 'Reproductive Physiology', 'Spermatogenesis Support',
      'Which testicular cell forms the blood–testis barrier via tight junctions, responds to FSH, and secretes androgen-binding protein (ABP) and inhibin B?',
      ['Leydig interstitial cell', 'Sertoli sustentacular cell', 'Primary spermatocyte', 'Spermatogonium'], 1,
      'Sertoli cells line seminiferous tubules, form basal–adluminal tight junctions (blood–testis barrier), nurture developing germ cells, phagocytose residual bodies, and secrete ABP, AMH, and inhibin B under FSH control.',
      ['Leydig cells sit in the interstitium and synthesize testosterone under LH control.', 'Sertoli cells form the blood–testis barrier and secrete ABP and inhibin B.', 'Primary spermatocytes are developing germ cells undergoing meiosis I.', 'Spermatogonia are mitotic diploid stem/progenitor germ cells along the basal compartment.']],

    ['Y1-PHY-E-031', 'Special Senses', 'Auditory Transduction',
      'Bending stereocilia of cochlear inner hair cells toward the tallest stereocilium (kinocilium pole) depolarizes the hair cell via rapid influx of which ion from endolymph?',
      ['Calcium (Ca2+) alone', 'Potassium (K+) down its high endolymph concentration gradient and positive endocochlear potential', 'Sodium (Na+) exclusively from perilymph', 'Chloride (Cl-) efflux'], 1,
      'Scala media endolymph is unusually rich in K+ (~150 mM) and held at +80 mV endocochlear potential; opening mechanosensitive tip-link channels admits K+ INTO the negative (-70 mV) hair cell, causing rapid depolarization.',
      ['Ca2+ enters via voltage-gated channels AFTER depolarization to trigger ribbon-synapse glutamate release.', 'K+ influx from K+-rich +80 mV endolymph uniquely depolarizes cochlear hair cells.', 'Perilymph fills scala vestibuli/tympani around the hair cell base, not bathing apical stereocilia.', 'Cl- does not drive apical auditory stereociliary transduction.']],

    ['Y1-PHY-E-032', 'General Physiology', 'Osmolarity & Tonicity',
      'Why does infusing a large volume of 0.9% normal saline (~300 mOsm/L) intravenously expand ONLY the extracellular fluid (ECF) without changing intracellular fluid (ICF) volume?',
      ['Na+ crosses lipid bilayers instantaneously', 'It is isotonic to plasma (NaCl stays effectively impermeant extracellularly), leaving zero osmotic gradient across cell membranes', 'It is markedly hypertonic to red cells', 'Kidneys excrete saline before it enters plasma'], 1,
      'Because 0.9% NaCl has essentially the same effective osmolality (~308 mOsm/L, effective ~286–290 mOsm/L) as normal plasma and Na+ is actively excluded from cells by Na+/K+-ATPase, ECF volume rises cleanly without cellular swelling or shrinkage.',
      ['Na+ is actively extruded by Na+/K+-ATPase, making NaCl an effective extracellular osmole.', 'Isotonic fluid expands ECF exclusively with no net osmotic shift into or out of ICF.', 'Hypertonic saline (e.g., 3%) draws water OUT of ICF into ECF.', 'Acute intravenous saline distributes throughout intravascular and interstitial ECF within minutes.']],

    ['Y1-PHY-E-033', 'Gastrointestinal', 'Salivary Composition',
      'How is primary acinar saliva modified as it flows through striated and excretory salivary ducts at LOW (unstimulated) flow rates?',
      ['Na+ and Cl- are secreted while K+ and HCO3- are reabsorbed', 'Na+ and Cl- are reabsorbed in excess of water (impermeable ducts), making final saliva hypotonic and enriched in K+ and HCO3-', 'Saliva becomes hypertonic relative to plasma', 'Amylase is destroyed inside the duct'], 1,
      'Striated ductal cells actively reabsorb Na+ and Cl- and secrete K+ and HCO3- across water-impermeable tight junctions; at low flow rates prolonged contact yields markedly hypotonic saliva.',
      ['Ducts reabsorb Na+ and Cl- and secrete K+ and HCO3-, the opposite direction.', 'Ductal NaCl reabsorption exceeding K+/HCO3- secretion produces hypotonic saliva.', 'Saliva never becomes significantly hypertonic even at peak flow (it approaches isotonicity).', 'Alpha-amylase (ptyalin) remains active until inactivated by low gastric pH.']],

    ['Y1-PHY-E-034', 'Endocrine', 'Thyroid Hormone Synthesis',
      'During thyroid hormone synthesis inside thyroid follicular colloid, which key enzyme catalyzes iodide oxidation, organification onto thyroglobulin tyrosine residues, and iodotyrosine coupling?',
      ['5-prime deiodinase', 'Thyroid peroxidase (TPO)', 'Sodium–iodide symporter (NIS)', 'Aromatase'], 1,
      'Thyroid peroxidase (TPO) at the apical follicular cell membrane performs all three H2O2-dependent steps: iodide oxidation, iodination (organification) of tyrosyls -> MIT/DIT, and coupling (DIT+DIT -> T4; MIT+DIT -> T3).',
      ['Deiodinases convert T4 to active T3 (or reverse T3) in peripheral tissues.', 'Thyroid peroxidase (TPO) catalyzes oxidation, organification, and coupling.', 'NIS transports iodide into the basolateral membrane of follicular cells.', 'Aromatase converts androgens into estrogens.']],

    ['Y1-PHY-E-035', 'Cardiovascular', 'Venous Return & Frank-Starling',
      'According to the Frank–Starling law of the heart, within physiological limits, increasing end-diastolic ventricular fiber stretch (preload) leads directly to which mechanical change?',
      ['Decreased stroke volume due to actin-myosin overlap overload', 'Increased force of contraction and greater stroke volume via length–tension optimization and increased Ca2+ sensitivity', 'Complete AV nodal block', 'Decreased ejection fraction below 20%'], 1,
      'Within physiological sarcomere lengths (up to ~2.2 µm), stretching myocardial fibers optimizes thin–thick filament overlap and increases troponin C affinity for Ca2+, boosting active tension and stroke volume.',
      ['Overstretching happens only beyond extreme pathological sarcomere dilation (> 2.6 µm).', 'Greater EDV (preload) enhances cross-bridge recruitment and Ca2+ sensitivity to raise stroke volume.', 'Frank-Starling operates intrinsically inside ventricular myocardium independent of AV node delay.', 'Stroke volume and ejection performance rise physiologically with preload up to plateau.']]
  ]);

  // ===========================================================================
  // SUBJECT 2: PHYSIOLOGY — MEDIUM (35 MCQs)
  // ===========================================================================
  addSubjectBatch('physiology', 'Physiology', 'medium', [
    ['Y1-PHY-M-001', 'Cardiovascular', 'Pressure–Volume Loop',
      'On a left ventricular pressure–volume (Wiggers/PV) loop, increasing systemic arterial afterload (e.g., acute aortic stenosis or high TPR) produces which immediate beat-to-beat change?',
      ['Increased stroke volume and decreased end-systolic volume', 'Higher peak systolic ventricular pressure, higher end-systolic volume (ESV), and smaller stroke volume', 'Shorter isovolumetric contraction time', 'Fall in aortic diastolic closing pressure'], 1,
      'Higher afterload opposes ventricular ejection: aortic valve opens later at higher pressure, isovolumetric contraction lengthens, less blood is ejected (SV drops), and ESV rises until compensatory Starling adjustment.',
      ['Higher afterload reduces rather than increases acute stroke volume.', 'Peak LVP rises, ESV increases, and acute stroke volume narrows.', 'Higher aortic pressure forces longer isovolumetric pressure buildup before valve opening.', 'Systemic arterial pressure rises rather than falls with increased afterload.']],

    ['Y1-PHY-M-002', 'Cardiovascular', 'Cardiac Action Potential',
      'Phase 2 (the long plateau phase) of a ventricular myocyte action potential is maintained by a near-balance between inward and outward currents of which two ions?',
      ['Inward fast Na+ and outward Cl-', 'Inward L-type Ca2+ current and outward delayed-rectifier K+ currents', 'Inward K+ and outward Ca2+', 'Funny Na+ current and T-type Ca2+ only'], 1,
      'Slow L-type Ca2+ channels maintain prolonged inward depolarizing current balanced by gradual activation of delayed-rectifier K+ (IKr, IKs) efflux, producing the ~200–300 ms plateau critical for calcium-induced calcium release and preventing tetany.',
      ['Fast Na+ channels drive Phase 0 upstroke and inactivate rapidly.', 'Balanced inward L-type Ca2+ and outward K+ produce the Phase 2 plateau.', 'K+ always flows outward (repolarizing), not inward, during the plateau.', 'If (funny) and T-type Ca2+ generate SA/AV nodal Phase 4/0 pacemaker activity.']],

    ['Y1-PHY-M-003', 'Cardiovascular', 'Coronary Blood Flow',
      'Why does the LEFT ventricular myocardium receive most (~80%) of its coronary arterial perfusion during DIASTOLE rather than systole?',
      ['Left coronary ostium closes physically during diastole', 'High intramyocardial systolic wall tension compresses subendocardial left coronary branches during systole', 'Aortic pressure is zero during systole', 'Right atrium compresses the LCA during systole'], 1,
      'During ventricular systole, left ventricular cavity and intramyocardial pressure equal or exceed aortic pressure, mechanically squeezing intramyocardial vessels shut—especially in the subendocardium—so flow surges during diastolic relaxation.',
      ['Aortic valve cusps do NOT seal coronary ostia during diastole; elastic aortic recoil drives diastolic coronary flow.', 'Extravascular systolic compression of left ventricular vessels restricts perfusion mainly to diastole.', 'Aortic systolic pressure peaks at ~120 mmHg during systole.', 'The right atrium does not compress the left coronary branches.']],

    ['Y1-PHY-M-004', 'Respiratory', 'Oxygen–Hemoglobin Dissociation Curve',
      'Which combination of factors shifts the oxyhemoglobin dissociation curve to the RIGHT (increasing P50 and unloading O2 into metabolically active tissues)?',
      ['Alkalosis (high pH), hypothermia, and low 2,3-BPG', 'Increased H+ (low pH), elevated PaCO2 (Bohr effect), higher temperature, and increased 2,3-BPG', 'Fetal hemoglobin (HbF) and carbon monoxide', 'Methemoglobinemia'], 1,
      'Exercising/acidotic tissues generate heat, CO2, H+, and 2,3-BPG—all stabilizing the deoxygenated T (tense) state of hemoglobin, reducing O2 affinity (right shift, higher P50) to offload more O2.',
      ['High pH, cold temperature, and low 2,3-BPG shift the curve LEFT.', 'Low pH, high CO2, hyperthermia, and high 2,3-BPG shift the curve RIGHT.', 'HbF (gamma chains bind 2,3-BPG poorly) and CO both shift the curve LEFT.', 'Oxidized Fe3+ (methemoglobin) shifts remaining binding sites to the LEFT.']],

    ['Y1-PHY-M-005', 'Respiratory', 'V/Q Matching',
      'In an upright standing healthy human at rest, how does the ventilation-to-perfusion ratio (V/Q) compare between the lung APEX and the lung BASE?',
      ['V/Q is lowest at the apex (~0.6) and highest at the base (>3.0)', 'V/Q is highest at the apex (~3.0) and lowest at the base (~0.6) because gravity increases blood flow (Q) down the lung more steeply than ventilation (V)', 'V/Q is strictly equal (1.0) from top to bottom', 'Ventilation is zero at the lung base'], 1,
      'Both ventilation and perfusion increase toward the base due to gravity, but hydrostatic pressure boosts basal blood flow (Q) far more steeply than basal ventilation (V); thus apex has surplus air (V/Q ~3.0, high PAO2) while base has V/Q ~0.6.',
      ['Apex is relatively over-ventilated relative to its low hydrostatic perfusion.', 'Gravity increases perfusion steeper than ventilation downward, giving highest V/Q (~3.0) at apex and ~0.6 at base.', 'Uniform V/Q = 1.0 occurs only around the middle lung zone.', 'Basal alveoli actually expand more per breath than stiffer pre-stretched apical alveoli.']],

    ['Y1-PHY-M-006', 'Respiratory', 'Alveolar Gas Equation',
      'At sea level (PB = 760 mmHg, PH2O = 47 mmHg, FiO2 = 0.21, R = 0.8), what is the approximate normal alveolar oxygen tension (PAO2) if PaCO2 = 40 mmHg?',
      ['~65 mmHg', '~100 mmHg', '~140 mmHg', '~160 mmHg'], 1,
      'Using PAO2 = FiO2(PB - PH2O) - PaCO2/R: PAO2 = 0.21(760 - 47) - 40/0.8 = 0.21(713) - 50 = 149.7 - 50 ≈ 100 mmHg.',
      ['~65 mmHg would indicate severe hypercapnia or high altitude.', 'PAO2 = 0.21 × 713 - (40 / 0.8) ≈ 150 - 50 = 100 mmHg.', '~140 mmHg omits subtracting the CO2/R term.', '~160 mmHg corresponds roughly to dry inspired tracheal PO2 (~150–160 mmHg), not alveolar air.']],

    ['Y1-PHY-M-007', 'Renal Physiology', 'Clearance Comparison',
      'In a normal kidney, which endogenous or exogenous substance exhibits the HIGHEST renal clearance (approaching effective renal plasma flow, ~625 mL/min)?',
      ['Glucose', 'Inulin', 'Para-aminohippuric acid (PAH) at low plasma concentration', 'Urea'], 2,
      'At low plasma concentrations, PAH is both freely filtered (~20%) and nearly completely secreted (~80%) via proximal tubular OAT transporters in a single pass (~90% extraction), estimating effective renal plasma flow (eRPF).',
      ['Glucose clearance is ~0 mL/min under normoglycemia.', 'Inulin clearance equals GFR (~125 mL/min).', 'PAH clearance equals effective renal plasma flow (~600–650 mL/min) due to combined filtration + secretion.', 'Urea is ~40–50% reabsorbed, giving clearance well below GFR (~60–70 mL/min).']],

    ['Y1-PHY-M-008', 'Renal Physiology', 'Countercurrent Multiplier',
      'Which nephron segment generates the single effect of the countercurrent multiplier by actively transporting Na+, K+, and 2Cl- out of water-IMPERMEABLE lumen into the medullary interstitium?',
      ['Thin descending limb of loop of Henle', 'Thick ascending limb (TAL) of loop of Henle', 'Proximal straight tubule', 'Inner medullary collecting duct'], 1,
      'The thick ascending limb (TAL) expresses apical NKCC2 cotransporters while remaining completely impermeable to water, diluting luminal fluid ("diluting segment") and pumping NaCl into the medullary interstitium to build the corticopapillary osmotic gradient.',
      ['The thin descending limb is passively permeable to water (concentrating tubular fluid) and impermeable to NaCl.', 'The water-impermeable TAL drives active NKCC2 NaCl extrusion to multiply medullary hypertonicity.', 'The proximal tubule reabsorbs iso-osmotically (water follows solutes).', 'Collecting ducts only equilibrate passively with the gradient under ADH control (plus urea recycling).']],

    ['Y1-PHY-M-009', 'Renal Physiology', 'Acid–Base Compensation',
      'A patient with chronic emphysema retains CO2 (PaCO2 = 58 mmHg). After several days of steady-state renal compensation, how does the kidney modify plasma bicarbonate and urinary NH4+ excretion?',
      ['Decreases HCO3- reabsorption to worsen acidemia', 'Increases proximal H+ secretion, generates new HCO3-, raises plasma [HCO3-], and increases urinary NH4+ excretion', 'Excretes alkaline urine rich in bicarbonate', 'Stops glutamine ammoniagenesis completely'], 1,
      'In chronic respiratory acidosis, high PCO2 inside tubular cells drives carbonic-anhydrase-mediated H+ secretion, complete reclamation of filtered HCO3-, ammoniagenesis (glutamine -> NH4+ + new HCO3-), raising plasma HCO3- (~3.5–4 mEq/L per 10 mmHg PaCO2 rise).',
      ['Dropping plasma HCO3- compensates for respiratory ALKALOSIS, not acidosis.', 'Renal compensation for chronic respiratory acidosis raises plasma [HCO3-] and NH4+ excretion.', 'Alkaline bicarbonaturia occurs in metabolic alkalosis or renal tubular acidosis, not acidosis compensation.', 'Renal glutaminase activity INCREASES significantly during acidosis to boost NH4+ excretion.']],

    ['Y1-PHY-M-010', 'Endocrine', 'Growth Hormone & IGF-1',
      'Many of the linear bone-growth-promoting effects of growth hormone (GH) in epiphyseal cartilage are mediated indirectly via hepatic secretion of which peptide?',
      ['Prolactin', 'Insulin-like growth factor-1 (IGF-1 / somatomedin C)', 'Somatostatin', 'Glucagon'], 1,
      'GH binds hepatic GH receptors to stimulate production and release of IGF-1 (somatomedin C), which promotes chondrocyte proliferation, protein synthesis, and negative feedback on both GH and GHRH.',
      ['Prolactin governs breast alveolar development and lactation.', 'IGF-1 (somatomedin C) mediates most of GH anabolic linear growth actions.', 'Somatostatin (GHIH) inhibits GH and TSH secretion.', 'Glucagon raises blood glucose via hepatic glycogenolysis and gluconeogenesis.']],

    ['Y1-PHY-M-011', 'Endocrine', 'Adrenal Steroid Regulation',
      'Aldosterone secretion from the adrenal zona glomerulosa is MOST potently stimulated by which two direct physiological signals?',
      ['ACTH alone and high plasma Na+', 'Angiotensin II and elevated serum potassium ([K+])', 'Low serum calcium and cortisol', 'TSH and insulin'], 1,
      'Unlike cortisol (strictly ACTH-driven), aldosterone synthesis is primarily regulated by the renin–angiotensin II system (via volume/NaCl loss) and directly by hyperkalemia (depolarizing glomerulosa cells); ACTH plays only a minor permissive role.',
      ['ACTH is the chief regulator of zona fasciculata cortisol, not glomerulosa aldosterone.', 'Angiotensin II and hyperkalemia are the two principal direct stimuli for aldosterone secretion.', 'Calcium regulates PTH/calcitonin.', 'TSH controls thyroid follicular cells.']],

    ['Y1-PHY-M-012', 'Nervous System', 'Muscle Spindle vs Golgi Tendon Organ',
      'What are the specific mechanical stimuli and reflex outcomes of the muscle spindle (Ia) versus the Golgi tendon organ (Ib)?',
      ['Both sense active tension and cause relaxation', 'Muscle spindle senses muscle length/rate of stretch (exciting agonist -> myotatic stretch reflex); Golgi tendon organ senses tendon tension (Ib inhibition -> autogenic relaxation)', 'GTO triggers contraction of the stretched muscle', 'Muscle spindle is arranged in series with muscle fibers'], 1,
      'Muscle spindles sit IN PARALLEL with extrafusal fibers and fire Ia afferents upon stretch to elicit monosynaptic agonist contraction (stretch reflex). Golgi tendon organs sit IN SERIES at the musculotendinous junction, sensing force via Ib afferents to inhibit alpha-motor neurons (inverse myotatic reflex).',
      ['Spindle Ia triggers reflex CONTRACTION, whereas GTO Ib triggers protective RELAXATION.', 'Spindle (in parallel, Ia) detects length/stretch to excite; GTO (in series, Ib) detects tension to inhibit.', 'GTO activation protects against excessive tension by causing autogenic inhibition.', 'Muscle spindles lie in parallel; Golgi tendon organs lie in series within tendons.']],

    ['Y1-PHY-M-013', 'Nervous System', 'Upper vs Lower Motor Neuron Lesions',
      'Which combination of clinical features distinguishes a LOWER motor neuron (LMN) lesion from an upper motor neuron (UMN) lesion?',
      ['Spasticity, clasp-knife rigidity, hyperreflexia, Babinski sign', 'Flaccid paralysis, marked early muscle atrophy, visible fasciculations, and areflexia/hyporeflexia', 'Disuse mild atrophy late in course only with clonus', 'Hyperactive deep tendon reflexes without fasciculations'], 1,
      'Destroying anterior horn cells or peripheral motor axons denervates muscle directly, abolishing reflex arcs (hyporeflexia), causing hypotonia, denervation hypersensitivity (fasciculations/fibrillations), and severe neurogenic atrophy.',
      ['Spasticity, hyperreflexia, clonus, and Babinski sign are classic UMN features.', 'Flaccidity, severe wasting, fasciculations, and absent reflexes are pathognomonic of LMN lesions.', 'Clonus accompanies UMN loss of descending inhibition.', 'Hyperreflexia reflects UMN corticospinal/reticulospinal loss.']],

    ['Y1-PHY-M-014', 'Gastrointestinal', 'Gastric Phase Regulation',
      'Atropine blocks acetylcholine at muscarinic M3 receptors, yet vagal stimulation still triggers substantial GASTRIN release from antral G cells. Which non-cholinergic vagal neurotransmitter mediates this effect?',
      ['Histamine', 'Gastrin-releasing peptide (GRP / bombesin)', 'Somatostatin', 'Secretin'], 1,
      'Postganglionic enteric vagal fibers innervating antral G cells release gastrin-releasing peptide (GRP), which persists during atropine blockade; meanwhile vagal fibers inhibit D-cell somatostatin muscarinically.',
      ['Histamine is released locally by ECL cells to act on parietal H2 receptors.', 'GRP (bombesin-like peptide) is released by vagal enteric neurons onto antral G cells.', 'Somatostatin INHIBITS gastrin release and gastric acid secretion.', 'Secretin is an intestinal hormone inhibiting gastrin and stimulating pancreatic HCO3-.']],

    ['Y1-PHY-M-015', 'Blood', 'Iron Absorption & Regulation',
      'Which hepatic peptide hormone serves as the master negative regulator of intestinal iron absorption and macrophage iron release by degrading ferroportin?',
      ['Transferrin', 'Ferritin', 'Hepcidin', 'Ceruloplasmin'], 2,
      'When iron stores or inflammation (IL-6) rise, hepatocytes secrete hepcidin, which binds and induces internalization/degradation of basolateral ferroportin on enterocytes and reticuloendothelial macrophages, trapping iron intracellularly.',
      ['Transferrin is the plasma transport glycoprotein carrying ferric (Fe3+) iron.', 'Ferritin is the soluble intracellular iron storage shell.', 'Hepcidin binds and degrades ferroportin to block dietary absorption and macrophage export.', 'Ceruloplasmin oxidizes Fe2+ to Fe3+ (ferroxidase) to assist iron loading onto transferrin.']],

    ['Y1-PHY-M-016', 'General Physiology', 'NMJ & Myasthenia Physiology',
      'How does an end-plate potential (EPP) at the skeletal neuromuscular junction differ fundamentally from an action potential?',
      ['EPPs obey the all-or-none law and propagate without decrement', 'EPPs are graded, local depolarizations produced by ACh opening non-selective Na+/K+ channels without a refractory period', 'EPPs require voltage-gated Ca2+ channels exclusively', 'EPPs hyperpolarize the motor end-plate'], 1,
      'Binding of 2 ACh molecules opens nicotinic receptor channels (gating both Na+ influx and K+ efflux -> reversal potential ~0 mV), creating a local graded depolarization (EPP) whose amplitude normally far exceeds threshold ("safety factor") to fire perijunctional Nav1.4 action potentials.',
      ['True action potentials obey the all-or-none law; EPPs scale with ACh quantum content.', 'EPPs are graded ligand-gated depolarizations lacking a refractory period.', 'EPPs rely primarily on ligand-gated nicotinic ACh channels, not voltage-gated Ca2+.', 'ACh at skeletal NMJ produces excitatory depolarization, never hyperpolarization.']],

    ['Y1-PHY-M-017', 'Cardiovascular', 'Autoregulation & Hyperemia',
      'In skeletal muscle during vigorous exercise, local metabolic vasodilation ("active hyperemia") overrides sympathetic vasoconstrictor tone via accumulation of which local vasodilator metabolites?',
      ['Endothelin-1 and thromboxane A2', 'Adenosine, K+, H+ (lactic acid), CO2, and nitric oxide', 'Norepinephrine and angiotensin II', 'Arginine vasopressin'], 1,
      'Active tissue raises local K+, H+, CO2, adenosine, lactate, and interstitial osmolarity while depleting O2—all potently relaxing arteriolar vascular smooth muscle ("sympatholysis") to match perfusion with metabolic demand.',
      ['Endothelin-1 and TXA2 are potent vasoconstrictors.', 'Adenosine, K+, H+, CO2, and shear-stress NO mediate functional metabolic hyperemia.', 'NE and Ang II drive systemic vasoconstriction.', 'Vasopressin (AVP) acts as a systemic V1 vasoconstrictor.']],

    ['Y1-PHY-M-018', 'Respiratory', 'Pulmonary Mechanics & Compliance',
      'Why does total lung compliance DECREASE dramatically in pulmonary fibrosis compared with pulmonary emphysema?',
      ['Fibrosis destroys elastic alveolar septa so lungs become overly floppy', 'Excess collagen deposition stiffens lung parenchyma (greater pressure needed per unit volume), whereas emphysema destroys elastic fibers and increases compliance', 'Fibrosis increases surfactant fivefold', 'Emphysema narrows the trachea only'], 1,
      'Compliance (Delta V / Delta P) is inversely proportional to elastic stiffness: pulmonary fibrosis lays down rigid interstitial collagen (low compliance, high recoil), whereas emphysema breaks down elastin (abnormally high compliance, air trapping).',
      ['Elastic fiber destruction characterizes emphysema, not fibrosis.', 'Stiff fibrotic collagen lowers lung compliance; elastin loss in emphysema raises compliance.', 'Surfactant reduction stiffens alveoli; it is not elevated in fibrosis.', 'Emphysema involves small airways and acinar wall destruction, not tracheal rigidity.']],

    ['Y1-PHY-M-019', 'Renal Physiology', 'Autoregulation of GFR',
      'As mean renal arterial pressure rises acutely from 90 mmHg to 140 mmHg, why do both GFR and renal blood flow stay remarkably constant?',
      ['Afferent arteriole vasodilates widely while efferent constricts', 'Myogenic stretch-induced afferent arteriolar vasoconstriction plus tubuloglomerular feedback (macula densa adenosine) constrict the afferent arteriole', 'Sympathetic nerves paralyze renal vasculature completely', 'Bowman capsule hydrostatic pressure drops to zero'], 1,
      'Between MAP ~80 and 180 mmHg, intrarenal autoregulation operates independently of nerves via (1) intrinsic myogenic afferent arteriolar contraction and (2) increased macula densa NaCl delivery -> ATP/adenosine release constricting the afferent arteriole.',
      ['Dilating the afferent arteriole at high pressure would let GFR surge linearly.', 'Afferent arteriolar constriction via myogenic and macula densa mechanisms stabilizes glomerular capillary pressure.', 'Autoregulation persists even in isolated denervated kidneys.', 'Glomerular capillary pressure stays stable only because pre-glomerular resistance rises.']],

    ['Y1-PHY-M-020', 'Endocrine', 'Pancreatic Islets',
      'Which mechanism directly couples a postprandial rise in blood glucose to insulin exocytosis inside pancreatic beta cells?',
      ['Glucose enters via GLUT-4 -> falls ATP -> opens KATP channels', 'Glucose enters via GLUT-2 -> phosphorylated by glucokinase -> increases ATP/ADP ratio -> closes KATP channels -> depolarization -> opens voltage-gated Ca2+ channels', 'Insulin opens intracellular KATP channels', 'Somatostatin triggers beta-cell Ca2+ influx'], 1,
      'GLUT-2 transport and glucokinase (the beta-cell glucose sensor) elevate ATP, closing ATP-sensitive K+ (KATP) channels, depolarizing the cell membrane, opening voltage-gated L-type Ca2+ channels, and exocytosing insulin granules.',
      ['Beta cells express insulin-independent GLUT-2, not GLUT-4, and require a RISE in ATP.', 'GLUT-2/glucokinase -> higher ATP -> KATP closure -> depolarization -> Ca2+ influx triggers insulin secretion.', 'Sulfonylureas and ATP close KATP channels; diazoxide opens them to suppress insulin.', 'Somatostatin inhibits both insulin and glucagon release.']],

    ['Y1-PHY-M-021', 'Nervous System', 'Pain Modulation (Gate Control)',
      'Rubbing the skin around a bumped shin reduces perceived sharp pain primarily because stimulating large-diameter A-beta mechanoreceptor fibers activates which spinal mechanism?',
      ['Direct necrosis of free nerve endings', 'Excitation of dorsal horn inhibitory interneurons (substantia gelatinosa) that presynaptically/postsynaptically inhibit ascending C/A-delta nociceptive transmission', 'Release of substance P from brain stem', 'Blocking motor neuron output completely'], 1,
      'According to the Melzack–Wall Gate Control theory, collateral branches of fast myelinated A-beta touch fibers excite inhibitory interneurons in lamina II (substantia gelatinosa) of the dorsal horn, "closing the gate" on slow A-delta/C pain signals.',
      ['Touch stimulation does not injure nociceptive receptors.', 'A-beta collaterals excite dorsal horn inhibitory interneurons suppressing pain projection.', 'Substance P facilitates nociceptive transmission rather than inhibiting it.', 'Antinociceptive gating modulates sensory transmission in the dorsal horn, not motor paralysis.']],

    ['Y1-PHY-M-022', 'Nervous System', 'Cerebral Blood Flow & ICP',
      'Hyperventilation lowers arterial PaCO2, rapidly reducing acutely elevated intracranial pressure (ICP) through which physiological mechanism?',
      ['Increasing CSF synthesis inside choroid plexus', 'Cerebral arteriolar vasoconstriction triggered by decreased perivascular H+ (respiratory alkalosis)', 'Systemic arterial hypertension', 'Expanding cerebral venous sinuses'], 1,
      'Cerebral arterioles respond sensitively to perivascular CSF H+/PCO2: hyperventilation lowers PaCO2 -> raises CSF pH -> causes immediate cerebral arteriolar vasoconstriction, cutting cerebral blood volume and acute ICP.',
      ['Reducing PCO2 decreases rather than increases intracranial blood volume.', 'Lowering PaCO2 causes rapid pH-mediated cerebral vasoconstriction.', 'Hyperventilation drops ICP locally rather than acting via systemic hypertension.', 'Venous dilation would raise intracranial blood volume and worsen ICP.']],

    ['Y1-PHY-M-023', 'Gastrointestinal', 'Bilirubin & Enteric Motility',
      'What is the pacemaker cell network of the gastrointestinal tract responsible for generating spontaneous slow waves (basal electrical rhythm) across smooth muscle?',
      ['Myenteric (Auerbach) cholinergic ganglion cells', 'Interstitial cells of Cajal (ICC)', 'Submucosal (Meissner) secretomotor cells', 'Paneth cells in crypt bases'], 1,
      'Interstitial cells of Cajal (specialized mesenchymal pacemaker cells sitting around the myenteric plexus and circular muscle layers) generate cyclic slow-wave depolarizations (~3/min in stomach, ~12/min in duodenum) synchronized through gap junctions.',
      ['Myenteric neurons modulate spike frequency and peristaltic coordination, not basic slow waves themselves.', 'Interstitial cells of Cajal act as the electrical pacemakers of GI smooth muscle.', 'Meissner submucosal plexus controls mucosal blood flow and epithelial secretion.', 'Paneth cells secrete antimicrobial lysozyme and defensins inside small intestinal crypts.']],

    ['Y1-PHY-M-024', 'Reproductive Physiology', 'Lactation Reflexes',
      'Although serum prolactin levels rise progressively throughout late pregnancy, why does copious milk secretion begin only AFTER delivery?',
      ['Posterior pituitary lacks oxytocin receptors until delivery', 'High circulating placental estrogen and progesterone levels antagonize prolactin secretory action on mammary alveoli until placental expulsion', 'Fetal prolactin blocks maternal lactation', 'Insulin drops to zero before delivery'], 1,
      'During pregnancy, huge placental progesterone and estrogen loads stimulate lactogenesis preparation/ductal/alveolar growth while competitively blocking prolactin alveolar milk secretion; rapid drop of progesterone/estrogen after placental delivery unleashes lactation.',
      ['Myoepithelial oxytocin sensitivity increases steadily toward term.', 'Abrupt postpartum withdrawal of placental progesterone and estrogen removes inhibition on prolactin-driven milk synthesis.', 'Maternal lactation is inhibited by maternal/placental steroids, not fetal prolactin.', 'Insulin supports rather than vanishes during late pregnancy.']],

    ['Y1-PHY-M-025', 'Special Senses', 'Vestibular Semicircular Canals',
      'How do the semicircular canals detect angular acceleration of the head in three dimensions?',
      ['Displacement of dense calcium carbonate otoliths vertically during gravity pull', 'Inertial lag of endolymph deflecting the gelatinous cupula and bending hair-cell stereocilia during head rotation', 'Acoustic vibration of the tympanic membrane', 'Pupillary constriction reflex'], 1,
      'During angular rotation, bone moves immediately while endolymph lags by inertia, pushing the cupula inside the ampulla opposite to rotation and depolarizing or hyperpolarizing hair bundles (e.g., right turn excites right horizontal canal, inhibits left).',
      ['Otoconia (otoliths) in the utricle and saccule detect linear acceleration and static head tilt relative to gravity.', 'Endolymph inertial lag bends the ampullary cupula during angular head rotation.', 'Middle ear air waves drive the cochlea, not the semicircular canals.', 'The vestibulo-ocular reflex moves extraocular muscles rather than acting as the sensor.']],

    ['Y1-PHY-M-026', 'Blood', 'Hemoglobin Electrophoresis & Adaptation',
      'Why does fetal hemoglobin (HbF, alpha2-gamma2) exhibit higher oxygen affinity (left-shifted dissociation curve) than adult hemoglobin (HbA, alpha2-beta2)?',
      ['HbF possesses three heme rings per subunit', 'HbF gamma chains replace a histidine in the central cavity with serine, binding 2,3-BPG far less avidly', 'HbF contains copper instead of iron', 'HbF operates at alkaline pH 8.0 inside fetal vessels'], 1,
      'Substitution of His143 (positively charged in beta chains) by Ser143 in fetal gamma chains weakens electrostatic binding of negatively charged 2,3-BPG, stabilizing the high-affinity R (relaxed) state so HbF extracts O2 across the placenta from maternal HbA.',
      ['Both HbF and HbA contain 4 globin chains and 4 Fe2+-protoporphyrin IX heme groups.', 'Weak 2,3-BPG binding by gamma chains gives HbF its left-shifted high O2 affinity.', 'Human hemoglobin always uses ferrous (Fe2+) heme iron.', 'Fetal blood is actually slightly more acidotic than maternal blood, underscoring the intrinsic HbF advantage.']],

    ['Y1-PHY-M-027', 'Cardiovascular', 'Jugular Venous Pulse (JVP)',
      'On a normal central venous / jugular venous pressure tracing, what physiological event produces the "v" wave?',
      ['Right atrial contraction prior to S1', 'Bulging of the closed tricuspid valve into the right atrium during early ventricular contraction', 'Passive venous filling of the right atrium against a closed tricuspid valve during late ventricular systole', 'Rapid ventricular filling immediately after tricuspid opening'], 2,
      'Normal JVP landmarks: a = atrial contraction; c = tricuspid valve bulging during isovolumetric RV systole; x = atrial relaxation/descent; v = rising right atrial volume during late systole while TV remains closed; y = passive RV filling when TV opens.',
      ['Right atrial contraction creates the "a" wave.', 'Tricuspid valve bulging during early systole creates the "c" wave.', 'Passive venous return filling the right atrium against a closed tricuspid valve produces the "v" wave.', 'Opening of the tricuspid valve starts the rapid "y" descent.']],

    ['Y1-PHY-M-028', 'Respiratory', 'Spirometry Flow–Volume Loop',
      'Which spirometric ratio best distinguishes an OBSTRUCTIVE lung defect (e.g., bronchial asthma/COPD) from a purely RESTRICTIVE defect (e.g., pulmonary fibrosis)?',
      ['Elevated total lung capacity alone', 'Reduced FEV1/FVC ratio (< 0.70 or below LLN) in obstruction vs normal/elevated FEV1/FVC (> 0.80) with reduced FVC and TLC in restriction', 'Increased FVC with zero FEV1 change', 'Identical reductions in RV and FRC in obstruction'], 1,
      'In airway obstruction, airflow slows sharply (FEV1 drops disproportionately relative to FVC -> low FEV1/FVC, plus hyperinflation raising RV/TLC). In restriction, both FEV1 and FVC fall proportionally (normal or elevated FEV1/FVC) while TLC drops.',
      ['Total lung capacity is low in restriction and normal/high in obstruction, without directly separating them as cleanly as FEV1/FVC + TLC.', 'Reduced FEV1/FVC defines obstruction; normal/high FEV1/FVC with reduced TLC defines restriction.', 'Pure high FVC with unchanged FEV1 is mathematically lower FEV1/FVC but atypical.', 'Air trapping increases RV and FRC in obstruction.']],

    ['Y1-PHY-M-029', 'Endocrine', 'Glucose Counterregulation & Cortisol',
      'Why does cortisol exert a "permissive effect" on catecholamine-mediated vasoconstriction and gluconeogenesis during surgical stress?',
      ['Cortisol immediately binds beta-2 receptors', 'Cortisol upregulates alpha-1 adrenergic receptor expression on vascular smooth muscle and induces hepatic PEPCK gene transcription', 'Cortisol destroys insulin molecules inside capillaries', 'Cortisol blocks all pituitary ACTH permanently'], 1,
      'Without basal glucocorticoids, catecholamines fail to maintain vascular tone or drive liver gluconeogenesis effectively because cortisol transcriptionally maintains alpha-1 receptors, lipolytic machinery, and gluconeogenic enzymes.',
      ['Cortisol acts via intracellular nuclear glucocorticoid receptors rather than membrane beta-2 receptors.', 'Cortisol transcriptionally upregulates vascular alpha-1 receptors and gluconeogenic enzymes.', 'Cortisol causes peripheral insulin resistance, rather than directly hydrolyzing insulin in blood.', 'Cortisol exerts negative feedback on ACTH rather than permanent destruction.']],

    ['Y1-PHY-M-030', 'Renal Physiology', 'Potassium Handling',
      'What effect does a sharp increase in distal tubular lumen FLOW RATE (e.g., after a loop diuretic) have on potassium secretion in the cortical collecting tubule?',
      ['Decreases K+ secretion due to high Na+ loss', 'Markedly INCREASES K+ excretion by washing away luminal K+, raising Na+ delivery (higher ENaC uptake creating lumen-negative potential), and activating BK flow-sensitive channels', 'Blocks principal cell basolateral Na+/K+-ATPase', 'Halts aldosterone action'], 1,
      'High distal Na+ delivery plus rapid luminal flow enhances Na+ entry via ENaC (making the lumen negative), steeply lowers luminal [K+] gradient, opens apical flow-activated Maxi-K (BK) channels, and wastes K+.',
      ['Both high distal flow and high distal Na+ accelerate rather than reduce K+ loss.', 'Higher distal Na+ and rapid flow steeply increase lumen-negative potential and gradient for K+ secretion.', 'High intracellular Na+ entry stimulates basolateral Na+/K+-ATPase turnover.', 'Aldosterone further synergizes with high distal flow to waste K+.']],

    ['Y1-PHY-M-031', 'Gastrointestinal', 'Fat Digestion & Micelles',
      'Why is pancreatic colipase indispensable alongside pancreatic lipase for effective luminal triglyceride digestion inside the small intestine?',
      ['Colipase emulsifies proteins in the stomach', 'Bile salts coat lipid droplets and displace lipase unless colipase anchors lipase firmly to the bile-salt–lipid interface', 'Colipase synthesizes chylomicrons inside enterocytes', 'Colipase activates trypsinogen directly'], 1,
      'Amphipathic bile salts stabilize tiny emulsion droplets (increasing surface area) but sterically hinder lipase access; pancreatic procolipase (activated by trypsin) binds both bile salts and lipase 1:1 to anchor lipase onto triglycerides.',
      ['Stomach protein digestion is driven by pepsin, not colipase.', 'Colipase overcomes bile salt inhibition by anchoring pancreatic lipase to the oil–water droplet surface.', 'Chylomicron assembly occurs intracellularly inside enterocyte ER/Golgi with ApoB-48.', 'Enteropeptidase (enterokinase) activates trypsinogen.']],

    ['Y1-PHY-M-032', 'Nervous System', 'Hypothalamic Thermoregulation',
      'When an endogenous pyrogen (IL-1, TNF-alpha) acts on the organum vasculosum of the lamina terminalis (OVLT), local PGE2 raises the hypothalamic thermoregulatory set-point above current body temperature. Which responses immediately occur as a fever develops ("chill phase")?',
      ['Cutaneous vasodilation and profuse sweating', 'Cutaneous vasoconstriction, shivering thermogenesis, piloerection, and sensation of feeling cold', 'Immediate hypothermia below 35°C', 'Parasympathetic bradycardia'], 1,
      'Because actual blood temperature (e.g., 37°C) is suddenly LOWER than the newly elevated hypothalamic set-point (e.g., 39°C), the anterior/posterior hypothalamus perceives "cold", causing skin vasoconstriction, shivering, and heat conservation until temperature reaches the new set-point.',
      ['Vasodilation and sweating occur during defervescence ("flush phase") when antipyretics or resolution lower the set-point back down.', 'During rising fever, vasoconstriction and shivering raise core temperature toward the elevated PGE2 set-point.', 'Core temperature climbs during the febrile chill phase.', 'Fever typically increases heart rate via sympathetic activation (~10 bpm per °C).']],

    ['Y1-PHY-M-033', 'General Physiology', 'Skeletal Muscle Fiber Types',
      'Which metabolic and contractile profile describes Type I (slow-twitch oxidative red) skeletal muscle fibers used in marathon posture and endurance?',
      ['High myosin ATPase speed, scarce myoglobin, large glycogen stores, rapid fatigue', 'Slow myosin ATPase speed, abundant mitochondria and myoglobin, dense capillary network, high fatigue resistance', 'Zero oxidative phosphorylation capacity', 'No sarcoplasmic reticulum'], 1,
      'Type I fibers rely on aerobic oxidative phosphorylation (rich capillaries, myoglobin giving red color, dense mitochondria), contract slowly, generate sustained posture tension, and resist fatigue.',
      ['Fast ATPase, high glycogen, low myoglobin, and fast fatigue describe Type IIb/IIx fast-glycolytic white fibers.', 'Type I slow oxidative fibers pair slow ATPase with rich mitochondria, capillaries, myoglobin, and fatigue resistance.', 'Type I fibers have the highest aerobic oxidative phosphorylation capacity.', 'All skeletal muscle fibers rely on SR Ca2+ cycling.']],

    ['Y1-PHY-M-034', 'Special Senses', 'Accommodation Reflex',
      'When shifting gaze from a distant mountain to read small print 25 cm away, what three physiological changes constitute the near-accommodation triad?',
      ['Pupillary dilation, ciliary muscle relaxation, ocular divergence', 'Pupillary constriction (miosis), ciliary muscle contraction relaxing zonular tension (making lens more convex), and medial convergence', 'Flattening of the lens and ciliary paralysis', 'Corneal steepening without lens change'], 1,
      'Near reflex (parasympathetic CN III Edinger-Westphal + medial rectus): (1) sphincter pupillae constriction (increases depth of focus), (2) ciliary ring contraction (relaxes zonular fibers -> elastic lens rounds up/increases refractive power), (3) bilateral medial recti convergence.',
      ['Distant focus uses ciliary relaxation (taut zonules flattening lens), divergence, and slightly wider pupils.', 'Miosis, ciliary contraction rounding the lens, and ocular convergence form the near-response triad.', 'Ciliary contraction rounds (thickens) the lens rather than flattening it.', 'Human accommodation adjusts crystalline lens curvature; corneal curvature remains fixed.']],

    ['Y1-PHY-M-035', 'Cardiovascular', 'Valsalva Maneuver Phases',
      'During Phase II of the Valsalva maneuver (straining against a closed glottis), high intrathoracic pressure compresses the venae cavae. What happens to venous return, stroke volume, and heart rate during sustained straining?',
      ['Venous return surges and heart rate drops sharply', 'Venous return and stroke volume fall while baroreceptor unloading drives compensatory tachycardia and vasoconstriction', 'Aortic pressure climbs steadily without baroreceptor engagement', 'Pulmonary blood flow triples'], 1,
      'In sustained Phase II, elevated intrathoracic pressure impedes venous return -> preload and pulse pressure drop -> carotid/aortic baroreceptors trigger reflex tachycardia and sympathetic vasoconstriction that stabilizes blood pressure.',
      ['High intrathoracic pressure impedes rather than boosts venous return.', 'Decreased venous return and stroke volume cause baroreceptor-mediated tachycardia in Phase II.', 'Systolic and pulse pressures decline in early Phase II before vasoconstriction catches up.', 'Right ventricular stroke output falls transiently during straining.']]
  ]);

  // ===========================================================================
  // SUBJECT 2: PHYSIOLOGY — HARD (35 MCQs)
  // ===========================================================================
  addSubjectBatch('physiology', 'Physiology', 'hard', [
    ['Y1-PHY-H-001', 'Cardiovascular', 'Guyton Venous Return Curves',
      'On a combined Guyton cardiac function and venous return curve, infusing 1 L of isotonic crystalloid rapidly shifts the equilibrium operating point by producing which primary curve alteration?',
      ['Downward shift of cardiac output curve with higher right atrial pressure and lower CO', 'Increased mean systemic filling pressure (Pmsf), shifting the venous return curve parallel and to the RIGHT -> higher steady-state cardiac output and RAP', 'Marked steepening of TPR reducing venous return', 'Decrease in Pmsf to zero'], 1,
      'Expanding intravascular volume raises stressed volume and Mean Systemic Filling Pressure (Pmsf, the x-intercept of the VR curve), shifting the venous return curve rightward along the unchanged cardiac function curve to raise both RAP and cardiac output.',
      ['Crystalloid transfusion raises Pmsf without directly depressing myocardial contractility.', 'Higher stressed volume raises Pmsf, shifting the venous return curve rightward to elevate CO and RAP.', 'Transfusion reduces compensatory sympathetic TPR rather than steeping vascular resistance.', 'Pmsf increases (e.g., from ~7 to ~10+ mmHg), never drops to zero unless dead/empty.']],

    ['Y1-PHY-H-002', 'Respiratory', 'Exercise Cardiopulmonary Integration',
      'During moderate-to-strenuous steady-state dynamic exercise in a healthy athlete, how do mean arterial PaO2, PaCO2, and venous mixed PvO2 typically behave?',
      ['PaO2 drops sharply to 55 mmHg and PaCO2 climbs to 60 mmHg', 'Mean arterial PaO2 and PaCO2 stay remarkably near normal resting values (~95–100 and ~40 mmHg) while mixed venous PvO2 falls sharply (more O2 extracted)', 'Both PaO2 and PvO2 rise equally', 'Pulmonary vascular resistance triples'], 1,
      'Proportional exercise hyperpnea clears the increased CO2 load and maintains alveolar PO2, while capillary recruitment lowers PVR; meanwhile working muscle extracts much more O2, plummeting mixed venous PvO2 (~40 -> 20 mmHg) and widening the (a–v) O2 difference.',
      ['Healthy lungs match hyperpnea to CO2 production until anaerobic threshold/extreme exhaustion (where PaCO2 actually falls!).', 'Arterial PaO2/PaCO2 stay nearly constant during submaximal exercise while PvO2 drops sharply.', 'Mixed venous PvO2 falls steeply because muscle O2 extraction increases.', 'Pulmonary vascular resistance FALLS during exercise via recruitment and distension of apical capillaries.']],

    ['Y1-PHY-H-003', 'Renal Physiology', 'Free Water Clearance',
      'A patient drinks 2 liters of plain water and suppresses endogenous ADH completely. What happens to urine osmolality and free-water clearance (CH2O)?',
      ['Urine osmolality rises to 1200 mOsm/kg and CH2O becomes strongly negative', 'Urine osmolality falls below plasma osmolality (~50–80 mOsm/kg) and free-water clearance becomes positive (CH2O > 0)', 'Both Uosm and Posm become zero', 'Collecting ducts become maximally permeable to water'], 1,
      'With absent ADH, thick ascending limbs and DCT dilute tubular fluid to ~50–100 mOsm/kg while water stays trapped in impermeable collecting ducts; V exceeds Cosm, making CH2O = V - Cosm POSITIVE to excrete excess solute-free water.',
      ['Maximal antidiuresis (high ADH) creates hypertonic urine (1200 mOsm/kg) and negative CH2O.', 'Suppressed ADH produces maximally dilute hypotonic urine and positive CH2O.', 'Obligatory urinary solute excretion keeps Uosm around ~50 mOsm/kg, never zero.', 'AQP2 channels are endocytosed in the absence of ADH, rendering collecting ducts water-impermeable.']],

    ['Y1-PHY-H-004', 'Cardiovascular', 'Aortic Pressure & Dicrotic Notch',
      'What physiological event accounts for the brief incisura (dicrotic notch) on an ascending central aortic arterial pressure waveform?',
      ['Atrial contraction striking the mitral leaflets', 'Elastic rebound of the aortic wall immediately following closure of the aortic semilunar valve at end-systole', 'Opening of the pulmonary valve', 'Rapid LV suction during late diastole'], 1,
      'As left ventricular ejection decelerates and aortic blood momentarily begins to reverse, the aortic cusps snap shut abruptly; recoil against the closed cusps produces the sharp dicrotic incisura marking onset of diastole.',
      ['Mitral/tricuspid events occur at lower pressures between atria and ventricles.', 'Aortic valve closure and elastic aortic recoil generate the dicrotic notch.', 'Pulmonary events do not write directly onto the systemic aortic root tracing.', 'The incisura occurs right at the end of ejection/beginning of isovolumetric relaxation.']],

    ['Y1-PHY-H-005', 'Nervous System', 'Ocular Light Reflex Lesions',
      'Shining a bright penlight into the LEFT eye produces NO pupillary constriction in either the left or right eye. However, shining light into the RIGHT eye causes BOTH pupils to constrict promptly. Where is the lesion?',
      ['Left oculomotor (CN III) efferent nerve', 'Left optic nerve (CN II afferent)', 'Right optic tract', 'Bilateral Edinger-Westphal nuclei'], 1,
      'Because light in the right eye triggers consensual constriction of the LEFT pupil, the left CN III efferent motor arc works normally! Failure of either eye to respond to light entering the left eye proves a left CN II (afferent) defect.',
      ['Left CN III damage would cause fixed left pupil even when shining light in the right eye.', 'Left optic nerve (CN II) lesion abolishes both direct and consensual responses to left-eye stimulation while sparing right-eye direct/consensual.', 'Right optic tract damage spares the pupillary light reflex or yields subtle Wernicke hemianopic reaction while preserving bilateral constriction.', 'Edinger-Westphal damage would abolish consensual constriction of the affected side.']],

    ['Y1-PHY-H-006', 'Endocrine', 'Endocrine Rhythm & Feedback Axes',
      'A patient with primary autoimmune destruction of the adrenal cortex (Addison disease) exhibits hyperpigmentation of palmar creases and buccal mucosa. Which pituitary peptide fragment shares an identical precursor (POMC) with elevated ACTH to cause this?',
      ['Oxytocin', 'Alpha-melanocyte-stimulating hormone (alpha-MSH)', 'Beta-lipotropin–free thyroglobulin', 'Growth hormone'], 1,
      'Lack of cortisol removes negative feedback on pituitary corticotrophs, massively elevating Pro-opiomelanocortin (POMC) transcription; POMC contains the alpha-MSH sequence within ACTH/cleavage products that binds MC1R on melanocytes.',
      ['Oxytocin is synthesized in the hypothalamus without POMC.', 'ACTH and alpha-MSH derive from the common POMC precursor, stimulating melanocyte MC1 receptors.', 'Thyroglobulin belongs exclusively to the thyroid gland.', 'GH is secreted by somatotrophs, unrelated to POMC.']],

    ['Y1-PHY-H-007', 'Respiratory', 'Altitude Acclimatization',
      'On ascending rapidly from sea level to 4,500 meters altitude, which initial arterial acid–base disturbance occurs within hours, and what compensatory change develops over 2–5 days?',
      ['Metabolic acidosis followed by hypoventilation', 'Hypoxia-driven hyperventilation causing acute respiratory alkalosis, followed by renal HCO3- excretion (lowering CSF/plasma HCO3-) restoring ventilation and raising EPO/2,3-BPG', 'Respiratory acidosis compensated by pulmonary vasodilation', 'Hypercapnia depressing carotid bodies permanently'], 1,
      'Low inspired PO2 (~85 mmHg) drops PaO2 < 60 mmHg -> carotid bodies drive hyperventilation -> PaCO2 drops (acute respiratory alkalosis temporarily braking central chemoreceptors) -> kidneys excrete HCO3- over days -> normalizes CSF pH so stronger hyperventilation persists alongside rising 2,3-BPG and EPO.',
      ['Acute hypoxia causes hyperventilation (alkalosis), not hypoventilation.', 'Hypoxia triggers respiratory alkalosis, followed by renal bicarbonate wasting and EPO/2,3-BPG rise during acclimatization.', 'Alveolar hypoxia causes hypoxic pulmonary VASOCONSTRICTION, not dilation.', 'Carotid body firing stays elevated throughout altitude exposure.']],

    ['Y1-PHY-H-008', 'Gastrointestinal', 'Gastric Acid Alkaline Tide',
      'Immediately after a large meal during active parietal cell HCl secretion, systemic venous blood leaving the stomach shows a transient mild rise in pH and [HCO3-] ("postprandial alkaline tide"). Why?',
      ['Parietal cells secrete HCO3- into the gastric lumen directly', 'For every H+ pumped into the gastric lumen by H+/K+-ATPase, carbonic anhydrase inside parietal cells leaves an OH-/HCO3- exported across the basolateral Cl-/HCO3- exchanger (AE2) into gastric venous blood', 'Pancreatic acini dump H+ into plasma simultaneously', 'Gastric chief cells release NH3 into blood'], 1,
      'CO2 + OH- inside parietal cells generates HCO3-, which is exchanged basolaterally for Cl- (AE2 antiporter) to replenish intracellular Cl- for apical secretion; this equimolar HCO3- enters blood causing the postprandial alkaline tide (soon neutralized by pancreatic HCO3- secretion).',
      ['Surface mucous cells secrete small protective HCO3- locally, whereas parietal cells export massive HCO3- into BLOOD.', 'Basolateral Cl-/HCO3- exchange balances luminal HCl secretion by adding HCO3- to gastric venous blood.', 'Pancreatic ductal bicarbonate secretion actually balances it later by exporting H+ into blood.', 'Chief cells secrete zymogen granules, not ammonia.']],

    ['Y1-PHY-H-009', 'Cardiovascular', 'Electrical Pacemaker Ionic Shift',
      'How does vagal acetylcholine release slow the firing rate of SA nodal pacemaker cells at the ionic channel level?',
      ['Activates Gs to open more If funny channels', 'Binds M2 receptors -> Gi lowers cAMP (reducing If and ICa-L) AND G-beta-gamma directly opens IKACh (GIRK) K+ channels, hyperpolarizing maximum diastolic potential and flattening Phase 4 slope', 'Opens fast voltage-gated Nav1.5 channels', 'Blocks Na+/Ca2+ exchanger exclusively'], 1,
      'Parasympathetic ACh binds M2 Gi-coupled receptors: (1) G-alpha-i decreases cAMP, reducing inward If and ICa-L slope of Phase 4 depolarization, while (2) G-beta-gamma activates muscarinic K+ channels (IKACh) causing hyperpolarization (more negative MDP), lengthening time to threshold.',
      ['Norepinephrine via beta-1 Gs raises cAMP to accelerate If and ICa-L.', 'M2 activation lowers cAMP (less If/ICa-L) and opens GIRK/IKACh channels (hyperpolarizing MDP and slowing Phase 4).', 'True SA nodal cells lack significant fast Nav1.5 currents.', 'The primary vagal chronotropic brake works through IKACh, If, and ICa-L.']],

    ['Y1-PHY-H-010', 'Renal Physiology', 'Diuretic Nephron Sites & Acid–Base',
      'Why do loop diuretics (furosemide) and thiazide diuretics commonly promote metabolic ALKALOSIS and hypokalemia, whereas acetazolamide promotes metabolic ACIDOSIS?',
      ['Loop/thiazides block collecting duct H+ pumps directly', 'Loop/thiazides raise distal Na+ delivery and trigger secondary hyperaldosteronism (driving ENaC Na+ uptake + intercalated H+/K+ secretion), whereas acetazolamide wastes proximal filtered HCO3-', 'Acetazolamide hyperactivates aldosterone without sodium loss', 'Loop diuretics prevent water excretion completely'], 1,
      'Volume contraction activates RAAS (aldosterone) while inhibiting upstream NaCl reabsorption floods the collecting duct with Na+; principal cell Na+ uptake creates lumen-negative potential driving K+ loss, and aldosterone stimulates alpha-intercalated H+-ATPase -> metabolic alkalosis. Acetazolamide blocks CA-mediated HCO3- reclamation -> hyperchloremic metabolic acidosis.',
      ['Loop and thiazide diuretics act upstream (TAL and early DCT) rather than inhibiting alpha-intercalated H+ pumps.', 'Distal Na+ flooding + aldosterone causes K+/H+ wasting (alkalosis); proximal CA inhibition dumps HCO3- (acidosis).', 'Acetazolamide actually induces bicarbonaturia and metabolic acidosis.', 'Loop diuretics abolish the medullary osmotic gradient, impairing concentrating ability and causing natriuresis + diuresis.']],

    ['Y1-PHY-H-011', 'Nervous System', 'Vestibulo-Ocular & Caloric Reflex',
      'Irrigating the RIGHT external ear canal of an awake patient with COLD water normally induces horizontal nystagmus with its FAST corrective phase beating toward which side ("COWS")?',
      ['Toward the right (irrigated) ear', 'Toward the left (opposite) ear', 'Vertical downward only', 'Torsional toward the nose'], 1,
      'Mnemonic COWS ("Cold Opposite, Warm Same"): Cold water creates downward endolymph convection cooling/inhibiting the right horizontal canal -> slow tonic drift of eyes toward the RIGHT (irrigated ear) due to intact left tone -> intact frontopontine cortex generates fast corrective saccade toward the LEFT (opposite ear).',
      ['Warm water excites the irrigated canal and produces fast phase toward the SAME ear.', 'Cold water decreases right vestibular firing -> slow eye drift right, fast corrective saccade OPPOSITE (left).', 'Horizontal canal cooling produces horizontal (not pure vertical) eye movements.', 'Torsional components come from vertical canals.']],

    ['Y1-PHY-H-012', 'Blood', 'Hemostasis & Fibrinolysis',
      'Which clinical laboratory test best reflects the integrity of the EXTRINSIC and COMMON coagulation pathways, and which factor deficiency selectively prolongs it FIRST?',
      ['aPTT; Factor XII', 'Prothrombin time (PT / INR); Factor VII (shortest half-life, ~4–6 hours)', 'Bleeding time; von Willebrand factor', 'Thrombin time; Factor XIII'], 1,
      'PT assesses Tissue Factor (Factor VIIa) activating X -> V -> II -> I; because Factor VII has the shortest plasma half-life (~4–6 h), early warfarin therapy, mild liver disease, or vitamin K deficiency prolongs PT first.',
      ['aPTT monitors the intrinsic (XII, XI, IX, VIII) and common pathways.', 'PT measures extrinsic (Factor VII) and common pathways and prolongs earliest when Factor VII falls.', 'Bleeding time measures primary platelet plug formation (vWF / platelet function).', 'Factor XIII cross-links fibrin covalently AFTER clot formation and gives normal PT/aPTT.']],

    ['Y1-PHY-H-013', 'General Physiology', 'Smooth Muscle Latch State',
      'How can vascular and visceral smooth muscles sustain prolonged tonic contraction with remarkably low ATP consumption ("latch state")?',
      ['Troponin C stays permanently bound to ATP', 'Dephosphorylation of already-attached myosin heads by myosin light-chain phosphatase locks cross-bridges in slow-detaching "latch" state without needing high ATP turnover', 'Skeletal T-tubules replace dense bodies', 'Fast Nav1.5 bursts fire every millisecond'], 1,
      'When cytosolic Ca2+ falls slightly after initial MLCK phosphorylation, myosin light-chain phosphatase dephosphorylates bound cross-bridges while they remain attached to actin, creating the energy-efficient "latch bridge" holding basal vascular tone.',
      ['Smooth muscle lacks troponin completely and uses calmodulin–MLCK instead.', 'Cross-bridge dephosphorylation while attached creates the low-ATP "latch state".', 'Smooth muscle lacks T-tubules and anchors actin to dense bodies.', 'Tone maintenance avoids continuous high-frequency spiking.']],

    ['Y1-PHY-H-014', 'Respiratory', 'Pneumothorax Mechanics',
      'In a large open pneumothorax, air enters the pleural cavity until intrapleural pressure equilibrates with atmospheric pressure (0 cmH2O relative). What happens immediately to the affected lung and the chest wall?',
      ['Affected lung hyperinflates and chest wall caves inward', 'Affected lung collapses inward to its minimal volume while the ipsilateral rib cage springs slightly OUTWARD', 'Both lung and chest wall expand indefinitely', 'Pulmonary blood flow increases selectively to the collapsed lung'], 1,
      'Normally at FRC, inward lung recoil (~ -5 cmH2O) balances outward chest wall recoil (~ +5 cmH2O). Breaking the pleural seal allows each structure to obey its own intrinsic elastic tendency: the lung recoils inward (collapses) and the chest cage springs outward.',
      ['Without negative intrapleural pull, lung tissue recoils inward rather than hyperinflating.', 'The lung collapses inward while the unconstrained chest wall springs slightly outward.', 'Chest wall elastic equilibrium is larger than FRC, whereas lung minimal volume is tiny.', 'Hypoxic pulmonary vasoconstriction diverts blood AWAY from poorly ventilated/collapsed lung.']],

    ['Y1-PHY-H-015', 'Endocrine', 'PTH & Calcium Set-Point',
      'How do chief cells of the parathyroid gland directly sense tiny declines in plasma ionized Ca2+ within seconds?',
      ['Nuclear vitamin D receptors exclusively', 'Calcium-sensing receptor (CaSR, a Gq/Gi-coupled GPCR) on parathyroid chief cell membrane: low Ca2+ lowers CaSR signaling and triggers PTH secretion', 'Voltage-gated K+ channels in bone osteocytes', 'Renal macula densa cells'], 1,
      'Parathyroid chief cells express surface G-protein–coupled CaSR: high plasma Ca2+ activates Gq/PLC -> IP3/DAG and suppresses cAMP to INHIBIT PTH release; low Ca2+ reduces CaSR activation, unleashing rapid PTH exocytosis.',
      ['VDR downregulates PTH gene transcription slowly over hours–days, not seconds.', 'Low extracellular Ca2+ unloads surface CaSR (GPCR), triggering immediate PTH secretion.', 'Bone osteocytes respond to mechanical strain and PTH, not rapid Ca2+ sensing for the gland.', 'Macula densa senses tubular NaCl, not systemic Ca2+ for PTH release.']],

    ['Y1-PHY-H-016', 'Cardiovascular', 'Fetal-to-Neonatal Circulatory Transition',
      'At birth, the baby takes the first deep breaths of air and the umbilical cord is clamped. Which hemodynamic changes drive functional closure of BOTH the foramen ovale and the ductus arteriosus?',
      ['Pulmonary vascular resistance increases sharply while left atrial pressure falls', 'Lung expansion drops pulmonary vascular resistance (raising LA pressure > RA pressure to shut foramen ovale); rising arterial PaO2 + falling placental PGE2 constrict ductus arteriosus smooth muscle', 'Umbilical clamping cuts SVR in half', 'Right ventricular pressure doubles permanently'], 1,
      'First breaths expand alveoli and raise alveolar O2 -> dropping PVR sharply -> more pulmonary venous return raises LA pressure > RA pressure, pushing septum primum against septum secundum (foramen ovale closes). Loss of placental PGE2 + higher PaO2 constrict the muscular ductus arteriosus.',
      ['After birth, PVR PLUMMETS and LA pressure rises above RA pressure.', 'Falling PVR (LA > RA pressure) closes foramen ovale; high PaO2 + lost PGE2 close the ductus arteriosus.', 'Clamping low-resistance placenta DOUBLES systemic vascular resistance (SVR) immediately.', 'RV afterload (PVR) falls dramatically after birth so RV walls thin relative to LV.']],

    ['Y1-PHY-H-017', 'Gastrointestinal', 'Swallowing & Achalasia Physiology',
      'Loss of inhibitory myenteric plexus neurons releasing nitric oxide (NO) and vasoactive intestinal peptide (VIP) in the distal esophagus produces which pathophysiological defect seen in achalasia?',
      ['Continuous reflux from an incompetent open LES', 'Failure of the lower esophageal sphincter (LES) to relax during swallowing alongside absent distal esophageal peristalsis', 'Excessive peristaltic velocity exceeding 20 cm/s', 'Loss of voluntary oral tongue propulsion only'], 1,
      'Normal swallowing triggers vagal inhibitory NANC fibers releasing NO and VIP to relax tonic LES smooth muscle ahead of the bolus; degenerating inhibitory neurons leave high resting LES tone and incomplete swallow relaxation (achalasia).',
      ['LES hypotension causes GERD; achalasia involves excessive resting LES tone and failed relaxation.', 'Loss of NO/VIP myenteric inhibitory neurons prevents swallow-induced LES relaxation and abolishes peristalsis.', 'Distal esophageal peristalsis is absent (aperistalsis), not accelerated.', 'Oral phase is voluntary skeletal control via CN XII/V/VII.']],

    ['Y1-PHY-H-018', 'Nervous System', 'Decerebrate vs Decorticate Posturing',
      'A brainstem lesion transecting neural pathways between the superior and inferior colliculi (MIDBRAIN below the red nucleus, sparing vestibular nuclei) produces which postural reflex?',
      ['Decorticate flexion of upper limbs', 'Decerebrate (extensor) posturing of ALL four limbs due to unopposed vestibulospinal and pontine reticulospinal extensor drive', 'Complete atonia of all limbs', 'Pure unilateral choreiform movements'], 1,
      'Lesions BELOW the red nucleus (loss of rubrospinal upper-limb flexor bias) while preserving lateral vestibulospinal and pontine reticulospinal tracts yield hyperactive alpha/gamma drive to antigravity extensors in both arms and legs (decerebrate rigidity).',
      ['Decorticate posturing (flexed arms, extended legs) occurs with lesions ABOVE the red nucleus where rubrospinal flexor bias remains intact.', 'Lesions below the red nucleus leave extensor vestibulospinal/reticulospinal drive unopposed -> decerebrate posturing.', 'Atonia occurs with spinal shock or lower pons/medulla destruction below vestibular nuclei.', 'Chorea stems from striatal pathology, not midbrain transection.']],

    ['Y1-PHY-H-019', 'Renal Physiology', 'Clearance of Urea vs Creatinine',
      'Why does serum creatinine stay near normal until roughly 50% of GFR is lost, and why does measured creatinine clearance slightly OVERESTIMATE true GFR?',
      ['Creatinine is 80% reabsorbed in the PCT', 'Because of the hyperbolic inverse relationship (P_Cr ∝ 1/GFR) plus ~10–15% active proximal tubular secretion of creatinine', 'Creatinine is generated solely in renal tubules', 'Creatinine is destroyed in the loop of Henle'], 1,
      'Halving GFR from 120 to 60 mL/min only raises plasma creatinine roughly from ~0.7 to ~1.3 mg/dL (still near upper reference), AND active organic cation secretion of creatinine in the PCT makes urinary creatinine clearance ~10–15% higher than true inulin GFR.',
      ['Creatinine undergoes net tubular SECRETION (~10–15%), not 80% reabsorption.', 'Inverse hyperbolic scaling hides early GFR loss, while minor PCT secretion slightly overestimates GFR.', 'Creatinine comes from non-enzymatic muscle phosphocreatine breakdown at steady rate.', 'Creatinine is not metabolized inside the loop of Henle.']],

    ['Y1-PHY-H-020', 'Cardiovascular', 'Murmur & Respiratory Maneuvers',
      'During deep inspiration, right-sided heart murmurs (e.g., tricuspid regurgitation) increase in intensity (Carvallo sign). Why?',
      ['Inspiration decreases systemic arterial compliance', 'Negative intrathoracic pressure during inspiration increases venous return to the right atrium/ventricle, augmenting right-sided stroke output', 'Left atrial preload increases dramatically during inspiration', 'Heart rate drops to 30 bpm on inspiration'], 1,
      'More negative intrathoracic pressure sucks systemic venous blood into the thorax, increasing RV preload/output (boosting right-sided murmurs and widening A2–P2 splitting), while pulmonary venous pooling slightly reduces acute LV preload.',
      ['Inspiration exerts its main preload effect through intrathoracic venous return.', 'Negative intrathoracic pressure augments systemic venous return to the right heart.', 'During inspiration, expanded pulmonary capillaries pool blood transiently, decreasing (not increasing) LV preload.', 'Physiological sinus arrhythmia actually slightly ACCELERATES heart rate during inspiration.']],

    ['Y1-PHY-H-021', 'Special Senses', 'Cochlear Place Theory',
      'High-frequency sounds (e.g., 16,000 Hz) selectively excite hair cells at the BASE of the basilar membrane near the oval window because:',
      ['The base is wide, thick, and floppy', 'The basilar membrane at the base is narrow and stiff (resonating at high frequencies), whereas the apex near the helicotrema is wide and compliant (low frequencies)', 'High frequencies bypass perilymph directly via bone marrow', 'Only outer hair cells sit at the apex'], 1,
      'Von Békésy traveling wave mechanics: basilar membrane width increases (~5×) and stiffness decreases (~100×) from base to apex; stiff narrow fibers near the oval window vibrate maximally to high frequencies, broad floppy apical fibers to low frequencies.',
      ['The wide, floppy region is the APEX (low frequencies), not the base.', 'Narrow, stiff base resonates to high frequencies; wide, flexible apex resonates to low frequencies.', 'Airborne sound still enters via the oval window perilymph wave.', 'Both inner and outer hair cells extend along the entire organ of Corti.']],

    ['Y1-PHY-H-022', 'Endocrine', 'Glucose–Insulin & Increatin Effect',
      'Why does an oral glucose load provoke a significantly LARGER insulin secretory response than an identical intravenous glucose dose yielding matched blood glucose curves (the "incretin effect")?',
      ['Oral glucose bypasses hepatic first-pass clearance', 'Intestinal L and K cells release GLP-1 and GIP upon luminal glucose contact, binding beta-cell Gs-coupled receptors to amplify glucose-dependent insulin exocytosis', 'Gastric acid chemically activates circulating proinsulin', 'SGLT-2 in the stomach directly makes insulin'], 1,
      'Oral nutrients stimulate duodenal K cells (GIP) and ileocolonic L cells (GLP-1); these incretin peptides elevate cAMP in pancreatic beta cells to amplify Ca2+-triggered insulin release without causing hypoglycemia once glucose normalizes.',
      ['Oral glucose passes THROUGH the portal vein and liver first, unlike peripheral IV glucose.', 'Intestinal GIP and GLP-1 potentiate glucose-stimulated insulin secretion via beta-cell cAMP.', 'Proinsulin is cleaved to insulin and C-peptide inside beta-cell secretory granules before release.', 'The stomach lacks insulin production.']],

    ['Y1-PHY-H-023', 'Nervous System', 'Basal Ganglia Direct vs Indirect Pathway',
      'How does striatal dopamine acting on D1 vs D2 receptors facilitate voluntary movement initiation through the basal ganglia?',
      ['Excites both direct and indirect pathways equally', 'Excites the DIRECT pathway (D1 -> disinhibits GPi/SNr -> excites VA/VL thalamus) and inhibits the INDIRECT pathway (D2 -> suppresses GPe inhibition -> prevents excessive STN-driven GPi braking)', 'Directly innervates skeletal neuromuscular junctions', 'Blocks cerebellar Purkinje cells'], 1,
      'Striatal dopamine stimulates Gs-coupled D1 neurons (activating the direct movement-promoting pathway) and inhibits Gi-coupled D2 neurons (quieting the indirect movement-braking pathway); net result: reduced tonic GPi/SNr inhibition on VA/VL thalamus -> cortical motor facilitation.',
      ['Both pathways have opposing actions on thalamic output.', 'D1 activates the direct (pro-movement) pathway while D2 suppresses the indirect (anti-movement) pathway.', 'Basal ganglia loop exclusively via thalamus and cortex/brainstem without lower motor neuron synapses.', 'Dopamine acts within the nigrostriatal striatum, not cerebellar cortex.']],

    ['Y1-PHY-H-024', 'Gastrointestinal', 'Bile & Bilirubin Enteric Fate',
      'What explains the pale ("acholic / clay-colored") stools and dark tea-colored urine seen in extrahepatic biliary obstruction?',
      ['Excess urobilinogen formed in bowel and absorbed', 'Failure of conjugated bilirubin to reach the intestine (preventing bacterial stercobilin formation -> pale stool), while water-soluble conjugated bilirubin regurgitates into blood and filters into urine', 'Hemolysis converting unconjugated bilirubin directly into urine', 'Increased pancreatic trypsin turning stool white'], 1,
      'Blocked bile flow prevents conjugated bilirubin from reaching colonic bacteria (no urobilinogen/stercobilin -> pale stool and low urine urobilinogen); meanwhile water-soluble conjugated bilirubin backs up into blood and is freely filtered by glomeruli (dark urine).',
      ['Obstruction lowers intestinal and urinary UROBILINOGEN cleanly.', 'Blocked intestinal delivery prevents stercobilin formation (pale stool), while filtered conjugated bilirubin darkens urine.', 'Unconjugated bilirubin is albumin-bound and CANNOT filter into urine.', 'Trypsin is an endopeptidase unrelated to stool pigmentation.']],

    ['Y1-PHY-H-025', 'General Physiology', 'Osmotic Fragility & Tonicity',
      'Which red blood cell disorder exhibits INCREASED osmotic fragility (lysing at higher NaCl concentrations such as 0.60–0.65% than normal 0.45%) because of reduced surface-area-to-volume ratio?',
      ['Iron-deficiency microcytic anemia', 'Hereditary spherocytosis', 'Sickle cell trait', 'Thalassemia minor'], 1,
      'Spectrin/ankyrin/band-3 membrane cytoskeleton defects cause loss of unsupported lipid microvesicles -> small round spherocytes lacking extra membrane slack, so even mild hypotonic water entry bursts them early (increased osmotic fragility).',
      ['Target/microcytic hypochromic cells in iron deficiency and thalassemia have excess surface area relative to hemoglobin volume, DECREASING osmotic fragility.', 'Hereditary spherocytes lack membrane slack and lyse in slightly hypotonic saline.', 'Sickle/target cells also tend toward decreased osmotic fragility.', 'Thalassemia target cells resist hypotonic swelling better than normal biconcave discs (decreased fragility).']],

    ['Y1-PHY-H-026', 'Cardiovascular', 'Poiseuille Law Resistance',
      'If an arteriole undergoing sympathetic constriction reduces its internal radius (r) to half (r/2) while vessel length and blood viscosity stay unchanged, by what factor does its hydraulic resistance (R) change?',
      ['Increases 2-fold', 'Increases 4-fold', 'Increases 8-fold', 'Increases 16-fold'], 3,
      'By Poiseuille law, R = (8 × eta × L) / (pi × r^4). Since resistance varies inversely with the FOURTH power of radius, halving radius (0.5^4 = 1/16) boosts resistance 16-fold!',
      ['2-fold corresponds to an inverse linear relation (1/r), not r^4.', '4-fold reflects area (r^2), omitting laminar shear velocity gradient.', '8-fold underestimates the fourth-power radius relationship.', 'Halving the radius raises resistance (1/2)^-4 = 16-fold.']],

    ['Y1-PHY-H-027', 'Respiratory', 'Diving / Carbon Monoxide Diffusion (DLCO)',
      'Why is inhaled carbon monoxide (at tiny nontoxic tracer concentration) used to measure alveolar–capillary diffusing capacity (DLCO)?',
      ['CO diffuses 20 times faster than CO2 through plasma', 'Because Hb binds CO ~210–250× more avidly than O2, capillary P_CO remains effectively zero throughout transit, making CO uptake strictly diffusion-limited', 'CO never binds hemoglobin', 'CO expands residual volume acutely'], 1,
      'Unlike N2O (perfusion-limited because blood partial pressure equilibrates with alveoli within 0.25 s), CO is soaked up instantly by Hb with effectively zero back-pressure in plasma—meaning total uptake depends purely on membrane surface area, thickness, and capillary Hb content (diffusion-limited).',
      ['CO2 is ~20× more soluble than O2/CO in membrane water.', 'Ultra-high Hb affinity keeps plasma P_CO ~0, ensuring CO transfer is diffusion-limited.', 'CO binds heme iron avidly (~210–240× affinity of O2).', 'Tracer 0.1–0.3% CO for one 10-second breath hold does not change RV.']],

    ['Y1-PHY-H-028', 'Renal Physiology', 'Clearance Formula Calculations',
      'If a patient has urine flow V = 2 mL/min, urine inulin = 60 mg/mL, plasma inulin = 1 mg/mL, and urine PAH = 250 mg/mL with plasma PAH = 0.8 mg/mL, what are true GFR and Filtration Fraction (FF)?',
      ['GFR = 100 mL/min; FF = 0.10', 'GFR = 120 mL/min; RPF = 625 mL/min; FF = 0.192 (~19%)', 'GFR = 60 mL/min; FF = 0.40', 'GFR = 125 mL/min; FF = 0.50'], 1,
      'GFR = C_inulin = (60 × 2) / 1 = 120 mL/min. RPF ≈ C_PAH = (250 × 2) / 0.8 = 500 / 0.8 = 625 mL/min. Filtration Fraction (FF = GFR / RPF) = 120 / 625 = 0.192 (19.2%, normal ~18–20%).',
      ['Checking arithmetic: (60 × 2)/1 = 120 mL/min, not 100 mL/min.', 'GFR = 120 mL/min, eRPF = 625 mL/min, and FF = 120/625 = 0.192.', 'Multiplying by urine flow V = 2 mL/min yields 120, not 60.', 'FF of 50% does not match 120/625.']],

    ['Y1-PHY-H-029', 'Endocrine', 'Parathyroid vs Vitamin D vs Calcitonin',
      'Which profile of serum Ca2+, serum phosphate, PTH, and urinary cAMP distinguishes PRIMARY hyperparathyroidism from humoral hypercalcemia of malignancy (PTHrP)?',
      ['In primary hyperparathyroidism: elevated Ca2+, low phosphate, elevated PTH, elevated urinary cAMP; in PTHrP malignancy: elevated Ca2+, low phosphate, SUPPRESSED endogenous PTH, elevated urinary cAMP', 'Both show sky-high intact PTH levels on immunoassay', 'Primary hyperparathyroidism causes severe hyperphosphatemia', 'Urinary cAMP is zero in both conditions'], 0,
      'Both PTH and PTHrP stimulate renal PTH1R (Gs/cAMP -> phosphaturia + elevated urinary cAMP + hypercalcemia); however, PTHrP suppresses normal parathyroid glands via CaSR so intact PTH immunoassay is low in malignancy!',
      ['Standard intact PTH assays do not cross-react with PTHrP, so endogenous PTH is suppressed.', 'Both produce hypercalcemia, hypophosphatemia, and high nephrogenous cAMP, separated by high vs suppressed intact PTH.', 'PTH inhibits NaPi-2a/2c in PCT causing hypophosphatemia (phosphaturia), except in advanced renal failure.', 'PTH1R activates adenylate cyclase strongly, raising urinary cAMP.']],

    ['Y1-PHY-H-030', 'Nervous System', 'Spinal Shock & Autonomic Dysreflexia',
      'Several weeks AFTER recovery from spinal shock following complete cervical cord transection at C5, bladder distension precipitates pounding headache, facial flushing above C5, and extreme systolic hypertension (220/120 mmHg) accompanied by bradycardia. Why?',
      ['Brainstem failure suppressing all sympathetic ganglia', 'Pelvic afferent impulses trigger an uninhibited spinal sympathetic reflex below C5 (massive splanchnic vasoconstriction); carotid baroreceptors detect severe hypertension and trigger intact vagal (CN X) bradycardia while descending inhibition cannot cross C5', 'Loss of vagus nerve inside sacral cord', 'Direct epinephrine release from urinary detrusor'], 1,
      'Autonomic dysreflexia occurs in injuries at/above T6: noxious stimuli below the lesion trigger unopposed thoracolumbar splanchnic vasoconstriction (hypertension + cool pale skin below C5). Baroreceptors trigger vagal slowing of the heart (bradycardia) and reactive vasodilation ABOVE C5 (flushing/headache), unable to inhibit the spinal cord below C5.',
      ['Spinal sympathetic neurons below C5 are hyperexcitable rather than failed.', 'Unopposed sub-lesional spinal sympathetic surge raises BP while intact supraspinal baroreceptor vagal output causes bradycardia.', 'The vagus nerve (CN X) originates in the medulla and stays intact above C5.', 'Detrusor smooth muscle does not secrete epinephrine.']],

    ['Y1-PHY-H-031', 'Reproductive Physiology', 'Menstrual Hormone Feedback',
      'At the onset of the luteal phase following ovulation, rising progesterone from the corpus luteum raises basal body temperature by ~0.3–0.5°C through what direct mechanism?',
      ['Increased thyroid TSH surge each month', 'Progesterone (and metabolites) acting on thermoregulatory neurons in the preoptic anterior hypothalamus to elevate the set-point slightly', 'Marked cutaneous vasodilation', 'Decreased basal metabolic rate'], 1,
      'Progesterone acts centrally on thermosensitive neurons in the hypothalamic preoptic area, shifting the thermal set-point upward ~0.3–0.5°C throughout the luteal phase until luteolysis.',
      ['Thyroid axis does not cycle monthly to elevate luteal temperature.', 'Progesterone directly elevates the hypothalamic thermoregulatory set-point after ovulation.', 'Cutaneous vasodilation lowers core temperature.', 'Luteal metabolic heat conservation shifts core temperature upward slightly.']],

    ['Y1-PHY-H-032', 'Cardiovascular', 'Einthoven & Mean Electrical Axis',
      'If QRS complexes are predominantly POSITIVE (upright) in Lead I and predominantly NEGATIVE (deep S > R) in Leads II and aVF, what is the direction of the mean QRS electrical axis?',
      ['Normal axis (0° to +90°)', 'Left axis deviation (beyond -30°)', 'Right axis deviation (+90° to +180°)', 'Indeterminate / Northwest axis (-90° to -180°)'], 1,
      'Positive Lead I places the vector in the left hemisphere (-90° to +90°); negative aVF places it above 0° (-90° to 0°); negative Lead II (whose positive pole sits at +60°) places the vector more negative than -30° -> Left Axis Deviation (e.g., LVH or left anterior fascicular block).',
      ['Normal axis has upright QRS in both Lead I and Lead II/aVF.', 'Positive I + negative II and aVF confirms true Left Axis Deviation (< -30°).', 'Right axis deviation shows negative Lead I and upright aVF/III.', 'Northwest/extreme axis is negative in BOTH Lead I and aVF.']],

    ['Y1-PHY-H-033', 'General Physiology', 'Blood Volume & Hematocrit Shifts',
      'Immediately after an acute arterial hemorrhage of 1 liter BEFORE any fluid resuscitation or capillary refill, what are the acute values of blood volume and venous hematocrit?',
      ['Blood volume drops by 1 L and hematocrit drops immediately to 20%', 'Blood volume drops by 1 L while hematocrit initially remains UNCHANGED (~45%) until interstitial transcapillary fluid refill dilutes plasma over hours', 'Hematocrit rises acutely to 65%', 'Bone marrow replaces all 1 L of RBCs in 15 minutes'], 1,
      'Acute whole-blood loss removes RBCs and plasma in identical proportion, so hematocrit stays initially normal; over subsequent hours, hypotension lowers capillary hydrostatic pressure (Pc), drawing protein-poor interstitial fluid inward ("autotransfusion") and only THEN lowering hematocrit.',
      ['Hematocrit drops only AFTER transcapillary refill or crystalloid infusion dilutes plasma.', 'Initial whole-blood hemorrhage leaves hematocrit temporarily unchanged until interstitial fluid shifts into capillaries.', 'Acute burn plasma loss raises hematocrit (hemoconcentration), unlike whole-blood hemorrhage.', 'Erythropoiesis takes ~5–7+ days to significantly replenish lost red cell mass.']],

    ['Y1-PHY-H-034', 'Gastrointestinal', 'Defecation Reflex & Continence',
      'Sudden distension of the rectal vault triggers reflex RELAXATION of which sphincter via enteric myenteric (NO/VIP) signaling while the external anal sphincter transiently contracts via voluntary pudendal control?',
      ['External anal sphincter (striated skeletal)', 'Internal anal sphincter (tonic smooth muscle)', 'Pyloric sphincter', 'Ileocecal valve'], 1,
      'Rectal distension triggers the rectoanal inhibitory reflex (RAIR): intrinsic myenteric VIP/NO neurons relax the involuntary smooth-muscle internal anal sphincter so rectal contents sample the sensitive anal canal, while voluntary pudendal contraction of the external anal sphincter preserves continence.',
      ['The external anal sphincter is skeletal muscle (pudendal nerve S2–S4) that contracts reflexively/voluntarily during sampling to prevent accidents.', 'The internal anal sphincter undergoes intrinsic relaxation during the rectoanal inhibitory reflex (absent in Hirschsprung disease!).', 'The pyloric sphincter guards the gastroduodenal junction.', 'The ileocecal valve separates ileum and cecum.']],

    ['Y1-PHY-H-035', 'Special Senses', 'Taste Transduction Mechanisms',
      'Which primary taste modalities signal through G-protein–coupled receptors (GPCRs / gustducin -> PLCbeta2 -> IP3 -> TRPM5), as opposed to direct ionotropic channels?',
      ['Salty and sour only', 'Sweet, umami, and bitter', 'Salty and sweet', 'Sour and bitter'], 1,
      'Salty (apical amiloride-sensitive ENaC Na+ influx) and sour (H+ influx via OTOP1 / channel modulation) depolarize directly as ionotropic tastes, whereas sweet (T1R2+T1R3), umami (T1R1+T1R3), and bitter (T2Rs) utilize GPCR–PLC–IP3 signaling.',
      ['Salty (Na+ ENaC) and sour (H+ protons) use ion channels.', 'Sweet, umami, and bitter utilize seven-transmembrane GPCRs.', 'Salty is ionotropic, not GPCR-mediated.', 'Sour utilizes proton channels rather than classic gustducin GPCRs.']]
  ]);

  // ===========================================================================
  // SUBJECT 3: BIOCHEMISTRY — EASY (32 MCQs)
  // ===========================================================================
  addSubjectBatch('biochemistry', 'Biochemistry', 'easy', [
    ['Y1-BIO-E-001', 'Biomolecules', 'Amino Acid Classification',
      'Which amino acid contains a sulfhydryl (-SH) group and forms covalent disulfide bonds that stabilize extracellular protein tertiary structure?',
      ['Methionine', 'Cysteine', 'Serine', 'Proline'], 1,
      'Two cysteine side-chain thiol (-SH) groups oxidize to form a covalent disulfide (cystine) bridge stabilizing folded proteins such as insulin and immunoglobulins.',
      ['Methionine contains a thioether sulfur atom (-S-CH3) incapable of directly forming cross-linked disulfide bridges.', 'Cysteine supplies free -SH thiols forming covalent disulfide bonds.', 'Serine carries a hydroxyl (-OH) group rather than sulfur.', 'Proline is an imino acid whose cyclic ring creates kinks in helices.']],

    ['Y1-BIO-E-002', 'Biomolecules', 'Collagen Triple Helix',
      'Every third amino acid residue in the repeating Gly-X-Y motif of collagen alpha-chains must be which smallest amino acid to fit inside the tightly packed triple helix?',
      ['Alanine', 'Glycine', 'Valine', 'Lysine'], 1,
      'Because its R-group is a single hydrogen atom, glycine (33% of collagen residues) is the only amino acid small enough to pack along the crowded central axis of the collagen right-handed triple helix.',
      ['Alanine has a methyl side chain too bulky for the inner axial core.', 'Glycine fits strictly at every third position inside the collagen triple helix.', 'Valine is a bulky branched-chain hydrophobic residue.', 'Lysine participates in hydroxylation and covalent lysyl-oxidase cross-linking at X/Y positions, not every third interior core slot.']],

    ['Y1-BIO-E-003', 'Enzymology', 'Michaelis-Menten Kinetics',
      'On a Michaelis–Menten enzyme kinetics plot, what does the substrate concentration Km numerically represent?',
      ['Maximal catalytic turnover number (kcat)', 'The substrate concentration at which initial reaction velocity equals half of Vmax', 'The point where all enzyme is irreversibly denatured', 'Twice the Vmax value'], 1,
      'At [S] = Km in V0 = Vmax[S] / (Km + [S]), V0 equals Vmax/2; lower Km indicates higher apparent affinity of the enzyme for its substrate.',
      ['kcat represents turnover number per enzyme active site per second at saturation.', 'Km is defined as the [S] yielding half-maximal velocity (1/2 Vmax).', 'High [S] saturates enzymes reversibly without denaturing them.', 'Vmax is an asymptotic velocity ceiling, whereas Km is a concentration term.']],

    ['Y1-BIO-E-004', 'Enzymology', 'Competitive Inhibition',
      'Adding a classic reversible COMPETITIVE inhibitor to an enzymatic reaction produces which kinetic effect on Vmax and apparent Km?',
      ['Decreases Vmax; Km unchanged', 'Vmax unchanged; apparent Km increases (requires higher [S] to reach Vmax/2)', 'Decreases both Vmax and apparent Km equally', 'Increases Vmax'], 1,
      'A competitive inhibitor mimics substrate and competes directly for the active site; adding sufficient excess substrate outcompetes it (so true Vmax is preserved), while more substrate is required to reach half-saturation (higher apparent Km).',
      ['Decreased Vmax with unchanged Km characterizes pure NON-competitive inhibition.', 'Competitive inhibitors leave Vmax unchanged while increasing apparent Km.', 'Lowering both Vmax and Km proportionally defines UNCOMPETITIVE inhibition.', 'Inhibitors never raise catalytic Vmax.']],

    ['Y1-BIO-E-005', 'Carbohydrate Metabolism', 'Glycolysis Rate-Limiting Step',
      'Which enzyme catalyzes the committed, rate-limiting regulatory step of glycolysis (fructose-6-phosphate -> fructose-1,6-bisphosphate)?',
      ['Hexokinase', 'Phosphofructokinase-1 (PFK-1)', 'Pyruvate kinase', 'Aldolase'], 1,
      'PFK-1 is the irreversible committed control point of glycolysis, allosterically activated by AMP and fructose-2,6-bisphosphate and inhibited by high ATP and citrate.',
      ['Hexokinase (or glucokinase) traps glucose intracellularly as G6P, which can still enter glycogen synthesis or HMP shunt.', 'PFK-1 catalyzes the committed rate-limiting step of glycolysis.', 'Pyruvate kinase catalyzes the final irreversible ATP-generating step.', 'Aldolase reversibly cleaves F-1,6-BP into DHAP and G3P.']],

    ['Y1-BIO-E-006', 'Carbohydrate Metabolism', 'TCA Cycle Energy Yield',
      'Under anaerobic conditions inside contracting skeletal muscle or red blood cells, pyruvate is reduced directly to lactate by lactate dehydrogenase specifically to regenerate which cofactor?',
      ['ATP', 'NAD+', 'FAD', 'GTP'], 1,
      'Glyceraldehyde-3-phosphate dehydrogenase requires cytosolic NAD+ continuously; without mitochondrial oxidative phosphorylation, LDH reduces pyruvate + NADH -> lactate + NAD+ so anaerobic glycolysis can keep making 2 ATP per glucose.',
      ['LDH does not generate ATP directly; substrate-level kinases (PGK and PK) make the ATP.', 'Pyruvate reduction to lactate regenerates oxidized NAD+ needed by GAPDH.', 'FAD operates in succinate dehydrogenase and PDH/alpha-KGDH inside mitochondria.', 'Succinyl-CoA synthetase generates GTP in the mitochondrial matrix.']],

    ['Y1-BIO-E-007', 'Carbohydrate Metabolism', 'Pentose Phosphate Pathway',
      'What are the two indispensable biosynthetic products generated by the oxidative phase of the hexose monophosphate (pentose phosphate) shunt?',
      ['ATP and pyruvate', 'NADPH (for reductive biosynthesis and antioxidant glutathione reduction) and ribose-5-phosphate (for nucleotides)', 'Ketone bodies and urea', 'Oxaloacetate and heme'], 1,
      'G6PD and 6-phosphogluconate dehydrogenase produce 2 NADPH (protecting RBCs via glutathione reductase and powering fatty acid/steroid synthesis) plus ribulose/ribose-5-phosphate for DNA/RNA synthesis—without making ATP.',
      ['The HMP shunt produces zero ATP and bypasses pyruvate directly.', 'NADPH and ribose-5-phosphate are the dual major outputs of the HMP shunt.', 'Ketogenesis and urea synthesis occur in hepatocyte mitochondria/cytosol separately.', 'Heme synthesis starts from succinyl-CoA + glycine.']],

    ['Y1-BIO-E-008', 'Bioenergetics', 'Electron Transport Chain',
      'In mitochondrial oxidative phosphorylation, which single respiratory complex is also an enzyme of the citric acid cycle (TCA) and does NOT pump protons across the inner mitochondrial membrane?',
      ['Complex I (NADH dehydrogenase)', 'Complex II (Succinate dehydrogenase)', 'Complex III (Cytochrome bc1)', 'Complex IV (Cytochrome c oxidase)'], 1,
      'Succinate dehydrogenase (Complex II) oxidizes succinate to fumarate directly feeding FADH2 electrons to Coenzyme Q without translocating any H+ across the inner membrane (hence FADH2 yields ~1.5 ATP vs ~2.5 ATP for NADH).',
      ['Complex I pumps 4 H+ while oxidizing NADH.', 'Complex II (succinate dehydrogenase) belongs directly to the TCA cycle and pumps zero protons.', 'Complex III transfers electrons from ubiquinol to cytochrome c while pumping 4 H+.', 'Complex IV reduces O2 to H2O and pumps 2 net H+.']],

    ['Y1-BIO-E-009', 'Lipid Metabolism', 'Fatty Acid Oxidation Transport',
      'How do activated long-chain fatty acyl-CoA molecules (C16–C18) cross the inner mitochondrial membrane into the matrix for beta-oxidation?',
      ['Simple free diffusion across lipid bilayers', 'Via the carnitine shuttle (CPT-I -> carnitine-acylcarnitine translocase -> CPT-II)', 'SGLT-1 active transport', 'Through chylomicron endocytosis'], 1,
      'Because long-chain acyl-CoAs cannot penetrate the inner mitochondrial membrane, carnitine palmitoyltransferase-I (CPT-I, inhibited by malonyl-CoA) converts them to acylcarnitine for transport across CACT and reconversion by CPT-II inside the matrix.',
      ['Only short- and medium-chain fatty acids (<= C12) cross mitochondrial membranes directly without carnitine.', 'Long-chain fatty acids require the carnitine shuttle (CPT-I / CACT / CPT-II).', 'SGLT-1 transports intestinal glucose/galactose.', 'Chylomicrons transport dietary triglycerides in lymph and blood, not across mitochondrial membranes.']],

    ['Y1-BIO-E-010', 'Lipid Metabolism', 'Cholesterol Regulation',
      'Which enzyme catalyzes the rate-limiting step of hepatic cholesterol biosynthesis and serves as the target of statin drugs?',
      ['Acetyl-CoA carboxylase', 'HMG-CoA reductase', 'HMG-CoA synthase', 'LCAT'], 1,
      'Microsomal HMG-CoA reductase converts 3-hydroxy-3-methylglutaryl-CoA into mevalonate using 2 NADPH; insulin and SREBP-2 activate it, while glucagon/AMPK/statins inhibit it.',
      ['Acetyl-CoA carboxylase is the rate-limiting enzyme of fatty acid synthesis.', 'HMG-CoA reductase is the committed regulated enzyme of cholesterol synthesis.', 'Mitochondrial HMG-CoA synthase is the rate-limiting step of KETOGENESIS.', 'LCAT esterifies free cholesterol inside plasma HDL particles.']],

    ['Y1-BIO-E-011', 'Lipoproteins', 'Lipoprotein Functions',
      'Which apolipoprotein acts as the obligate ligand on LDL particles recognized by the hepatic and peripheral LDL receptor (apoB/E receptor) for endocytosis?',
      ['ApoA-I', 'ApoB-100', 'ApoB-48', 'ApoC-II'], 1,
      'Hepatic VLDL/IDL/LDL retain full-length ApoB-100, which mediates high-affinity binding to clathrin-coated LDL receptors (whereas ApoB-48 on gut chylomicrons lacks the C-terminal LDL-receptor-binding domain and relies on ApoE).',
      ['ApoA-I is the primary protein of HDL and activates LCAT.', 'ApoB-100 mediates LDL binding to the LDL receptor.', 'ApoB-48 is truncated on chylomicrons and binds LDL receptors poorly without ApoE.', 'ApoC-II activates capillary lipoprotein lipase (LPL).']],

    ['Y1-BIO-E-012', 'Protein Metabolism', 'Urea Cycle',
      'In which organ does the complete urea cycle occur, and where inside hepatocytes do its first two reactions take place?',
      ['Kidney; exclusively cytosolic', 'Liver; mitochondrial matrix (CPS-I and ornithine transcarbamylase) with the remaining steps in the cytosol', 'Skeletal muscle; endoplasmic reticulum', 'Erythrocytes; nucleus'], 1,
      'Only the liver runs the entire cycle to detoxify ammonia: CPS-I (activated allosterically by N-acetylglutamate) and OTC act in the mitochondrial matrix, then citrulline exits for cytosolic argininosuccinate/arginine/urea completion.',
      ['Kidneys carry partial arginine synthesis enzymes, not the complete urea cycle.', 'Complete urea synthesis occurs in the liver, spanning mitochondria (first 2 steps) and cytosol (last 3 steps).', 'Muscle exports nitrogen as alanine and glutamine rather than urea.', 'RBCs lack both nuclei and mitochondria.']],

    ['Y1-BIO-E-013', 'Vitamins', 'B-Complex Coenzymes',
      'Vitamin B1 (thiamine pyrophosphate, TPP) serves as an essential coenzyme for which oxidative decarboxylation enzyme complexes?',
      ['Lactate dehydrogenase and malate dehydrogenase', 'Pyruvate dehydrogenase (PDH), alpha-ketoglutarate dehydrogenase, branched-chain ketoacid dehydrogenase, and HMP transketolase', 'Hexokinase and aldolase', 'Catalase and superoxide dismutase'], 1,
      'TPP is mandatory for alpha-ketoacid dehydrogenases (PDH, alpha-KGDH, BCKDH) and transketolase in the pentose phosphate shunt; deficiency produces beriberi and Wernicke–Korsakoff encephalopathy.',
      ['LDH and MDH depend primarily on NAD+/NADH.', 'PDH, alpha-KGDH, BCKDH, and transketolase require thiamine pyrophosphate (TPP).', 'Hexokinase uses ATP/Mg2+ and aldolase requires no vitamin cofactor.', 'Catalase uses heme iron; SOD uses Cu/Zn or Mn.']],

    ['Y1-BIO-E-014', 'Vitamins', 'Vitamin C & Iron',
      'Beyond collagen proline/lysine hydroxylation, how does ascorbic acid (Vitamin C) assist dietary non-heme iron absorption in the duodenum?',
      ['Oxidizes Fe2+ to insoluble Fe3+', 'Reduces dietary ferric iron (Fe3+) to soluble ferrous iron (Fe2+) for apical DMT-1 uptake', 'Acts as intrinsic factor carrier', 'Chelation into bile acids'], 1,
      'Intestinal enterocyte DMT-1 transports ONLY divalent Fe2+; vitamin C reduces poorly soluble Fe3+ to Fe2+ (alongside duodenal cytochrome b) and protects mucosal integrity.',
      ['Oxidizing iron to Fe3+ reduces intestinal solubility and absorption.', 'Vitamin C reduces Fe3+ to absorbable Fe2+ in the duodenum.', 'Intrinsic factor mediates vitamin B12 uptake in the terminal ileum.', 'Bile acids solubilize lipids, not non-heme iron cations directly.']],

    ['Y1-BIO-E-015', 'Molecular Biology', 'DNA Replication',
      'During eukaryotic/prokaryotic DNA replication, which enzyme synthesizes the short complementary RNA primers required before DNA polymerase can add dNTPs?',
      ['DNA helicase', 'Primase (DNA-dependent RNA polymerase)', 'Topoisomerase II (DNA gyrase)', 'DNA ligase'], 1,
      'Replicative DNA polymerases can only elongate an existing 3-prime-OH nucleotide end; primase synthesizes short (~8–12 nt) RNA primers annealed to the template to initiate leading and Okazaki lagging strands.',
      ['Helicase unwinds double-stranded DNA ahead of the replication fork.', 'Primase lays down short RNA primers containing free 3-prime-OH ends.', 'Topoisomerases relieve torsional supercoiling ahead of helicase.', 'DNA ligase seals phosphodiester nicks after RNA primer removal and DNA gap filling.']],

    ['Y1-BIO-E-016', 'Molecular Biology', 'Genetic Code Properties',
      'Because multiple codons (e.g., UCU, UCC, UCA, UCG, AGU, AGC for serine) specify the same amino acid, the genetic code is described as having which property?',
      ['Overlapping', 'Degenerate (redundant)', 'Ambiguous', 'Punctuated with introns between codons'], 1,
      '61 sense codons encode 20 standard amino acids cleanly: "degenerate" means >1 codon can encode a single amino acid, yet the code is NON-ambiguous because each codon encodes ONLY one specific amino acid (except stop codons).',
      ['With rare viral exceptions, human nuclear mRNA is read non-overlappingly.', 'Degeneracy (redundancy) means multiple synonymous codons map to one amino acid.', 'Ambiguity would mean one codon yields different amino acids randomly—which does not happen normally.', 'mRNA codons are read continuously without punctuation spaces.']],

    ['Y1-BIO-E-017', 'Nutrition', 'Kwashiorkor vs Marasmus',
      'Why does prominent pitting edema and hepatomegaly ("fatty liver") develop in KWASHIORKOR compared with marasmus?',
      ['Severe hyperalbuminemia causing excess oncotic pull', 'Marked protein deficiency despite relative carbohydrate calories lowers hepatic albumin and apolipoprotein synthesis -> hypoalbuminemic edema and trapped hepatic triglycerides', 'Excess glucagon alone', 'Selective vitamin D toxicity'], 1,
      'Kwashiorkor arises from severe protein depletion with preserved caloric/carbohydrate intake maintaining higher insulin: low serum albumin reduces capillary oncotic pressure (edema), and deficient ApoB synthesis traps exported triglycerides in hepatocytes (steatotic hepatomegaly).',
      ['Serum albumin is severely LOW (hypoalbuminemia), not high.', 'Severe protein deficiency impairs albumin (edema) and VLDL/ApoB (fatty liver) production.', 'Insulin stays relatively higher in kwashiorkor than in starved marasmus, worsening lipogenesis/steatosis.', 'Vitamin D toxicity is unrelated to PEM kwashiorkor.']],

    ['Y1-BIO-E-018', 'Heme Metabolism', 'Heme Synthesis Rate-Limiting Step',
      'Which enzyme catalyzes the rate-limiting step of heme biosynthesis in liver and erythroid precursors using succinyl-CoA, glycine, and pyridoxal phosphate (Vitamin B6)?',
      ['ALA dehydratase', 'ALA synthase (ALAS-1 / ALAS-2)', 'Ferrochelatase', 'Uroporphyrinogen decarboxylase'], 1,
      'Mitochondrial delta-aminolevulinic acid synthase (ALAS) condenses glycine + succinyl-CoA with PLP (B6) as cofactor -> ALA + CO2; ALAS-1 is feedback-inhibited by heme in liver.',
      ['ALA dehydratase (porphobilinogen synthase) converts two ALA molecules to PBG in the cytosol (inhibited by lead).', 'ALA synthase is the committed rate-limiting enzyme of heme synthesis requiring PLP.', 'Ferrochelatase inserts Fe2+ into protoporphyrin IX as the final mitochondrial step (also inhibited by lead).', 'Uroporphyrinogen decarboxylase deficiency causes porphyria cutanea tarda.']],

    ['Y1-BIO-E-019', 'Clinical Biochemistry', 'Cardiac Biomarkers Timing',
      'Which serum biomarker offers the highest cardiospecificity and diagnostic utility rising ~3–6 hours after myocardial injury and staying elevated for ~7–10+ days?',
      ['LDH-1', 'Cardiac Troponin I or T (cTnI / cTnT)', 'Total AST (SGOT)', 'Serum myoglobin alone'], 1,
      'Cardiac troponins I and T share cardiac-specific isoforms not found in healthy skeletal muscle, rising ~3–6 h post-infarction, peaking 18–24 h, and staying detectable for 7–14 days.',
      ['LDH rises slowly (~12–24 h) and lacks tissue specificity compared with troponins.', 'Cardiac troponin I/T are the gold-standard highly sensitive and cardiac-specific biomarkers.', 'AST rises non-specifically in liver and skeletal muscle necrosis too.', 'Myoglobin rises very rapidly (~1–3 h) but lacks cardiac specificity and clears rapidly within 24 h.']],

    ['Y1-BIO-E-020', 'Nucleotide Metabolism', 'Purine Catabolism End Product',
      'What is the final excretory end product of purine (AMP and GMP) catabolism in humans, catalyzed in its final two steps by xanthine oxidase?',
      ['Urea', 'Beta-alanine', 'Uric acid', 'Allantoin directly in human blood'], 2,
      'Hypoxanthine -> xanthine -> uric acid via molybdenum-containing xanthine oxidase; because humans lack uricase (urate oxidase), poorly soluble uric acid is excreted renally/gastrointestinally, predisposing to gout.',
      ['Urea disposes of amino-group nitrogen from amino acid catabolism.', 'Beta-alanine is a degradation product of PYRIMIDINES (cytosine/uracil).', 'Uric acid is the final end product of human purine degradation.', 'Humans lack functional uricase and therefore do NOT synthesize allantoin cleanly.']],

    ['Y1-BIO-E-021', 'Carbohydrate Metabolism', 'Gluconeogenesis Key Bypass',
      'Which irreversible enzyme pair enables gluconeogenic conversion of cytosolic pyruvate back to phosphoenolpyruvate (PEP), bypassing pyruvate kinase?',
      ['Hexokinase and aldolase', 'Pyruvate carboxylase (mitochondrial, biotin-dependent) and PEP carboxykinase (PEPCK, GTP-dependent)', 'PFK-1 and PFK-2', 'Glucose-6-phosphatase alone'], 1,
      'Mitochondrial pyruvate carboxylase converts pyruvate + CO2 + ATP (requires biotin + acetyl-CoA allosteric activator) -> oxaloacetate; PEPCK then converts oxaloacetate + GTP -> PEP + GDP + CO2.',
      ['Hexokinase and aldolase operate earlier/reversibly in glycolysis.', 'Pyruvate carboxylase and PEPCK cleanly bypass irreversible pyruvate kinase.', 'PFK-1 catalyzes forward glycolysis; fructose-1,6-bisphosphatase reverses it.', 'G6Pase performs the final liver/kidney step converting G6P to free glucose.']],

    ['Y1-BIO-E-022', 'Lipid Metabolism', 'Ketone Bodies Utilization',
      'Why is the liver able to synthesize ketone bodies vigorously during starvation yet UNABLE to oxidize them as fuel itself?',
      ['Liver cells contain zero mitochondria', 'Hepatocytes lack succinyl-CoA:acetoacetate CoA transferase (thiophorase / SCOT)', 'Liver lacks acetyl-CoA', 'Blood-brain barrier blocks liver acetoacetate'], 1,
      'Hepatocytes produce acetoacetate and beta-hydroxybutyrate for export to brain, heart, and skeletal muscle, but hepatocytes lack thiophorase (SCOT), preventing futile recycling of newly synthesized ketones.',
      ['Hepatocytes possess abundant mitochondria where ketogenesis actually occurs.', 'Absence of thiophorase (SCOT) in liver keeps synthesized ketone bodies available for extrahepatic organs.', 'Liver continuously produces abundant acetyl-CoA during beta-oxidation.', 'Ketone bodies cross into brain via MCT transporters, unrelated to liver enzymatic absence.']],

    ['Y1-BIO-E-023', 'Vitamins', 'Folate & B12 Link',
      'What two clinical enzymes directly depend on Vitamin B12 (cobalamin) in humans?',
      ['Hexokinase and transketolase', 'Methionine synthase (homocysteine -> methionine, cytosolic) and methylmalonyl-CoA mutase (mitochondrial)', 'ALA synthase and PFK-1', 'Pyruvate carboxylase and propionyl-CoA carboxylase'], 1,
      'Methylcobalamin is required by methionine synthase (releasing THF from N5-methyl-THF); adenosylcobalamin is required by methylmalonyl-CoA mutase (converting L-methylmalonyl-CoA -> succinyl-CoA). Thus B12 deficiency elevates BOTH homocysteine and methylmalonic acid!',
      ['Hexokinase uses ATP and transketolase uses thiamine (B1).', 'Methionine synthase and methylmalonyl-CoA mutase are the two human B12-dependent enzymes.', 'ALAS uses B6; PFK-1 is ATP-driven.', 'Carboxylases (ABC enzymes) require biotin (B7), not B12.']],

    ['Y1-BIO-E-024', 'Molecular Biology', 'Post-Transcriptional Processing',
      'What three major modifications convert primary eukaryotic hnRNA (pre-mRNA) into mature cytosolic mRNA?',
      ['DNA methylation, Okazaki ligation, ubiquitin tagging', '5-prime 7-methylguanosine capping, 3-prime polyadenylation (poly-A tail), and spliceosomal intron removal', 'Disulfide bridging, glycosylation, hydroxylation', 'Histone acetylation and methyl-CpG island excision'], 1,
      'Eukaryotic pre-mRNA gains a 5-prime 7-mG triphosphate cap (for stability and ribosomal recognition), a 3-prime ~200-nt poly-A tail (stability/export), and snRNP spliceosomal intron excision joining exons.',
      ['Those events occur on DNA or folded proteins, not pre-mRNA.', '5-prime 7-mG cap, 3-prime poly-A tail, and intron splicing yield mature mRNA.', 'Those are post-TRANSLATIONAL modifications inside ER/Golgi.', 'Histone acetylation opens chromatin transcriptionally before splicing.']],

    ['Y1-BIO-E-025', 'Biomolecules', 'Immunoglobulin Structure',
      'Which enzyme cleaves an intact IgG molecule ABOVE the hinge region disulfide bonds to yield ONE bivalent F(ab-prime)2 fragment plus degraded Fc fragments?',
      ['Papain', 'Pepsin', 'Trypsin only', 'Thrombin'], 1,
      'Pepsin cleaves BELOW the hinge-region disulfide bonds leaving both Fab arms covalently joined as bivalent F(ab)2 (and small Fc peptides), whereas papain cleaves ABOVE the hinge disulfides yielding TWO monovalent Fab fragments + ONE intact Fc.',
      ['Papain cleaves ABOVE the hinge disulfides giving 2 separate Fab + 1 intact Fc.', 'Pepsin cleaves below the hinge disulfides giving a single bivalent F(ab-prime)2 fragment.', 'Trypsin digests proteins broadly at Arg/Lys rather than defining the classic Fab/F(ab)2 cleavage contrast.', 'Thrombin activates fibrinogen during coagulation.']],

    ['Y1-BIO-E-026', 'Minerals', 'Copper & Wilson Disease Marker',
      'Low serum ceruloplasmin and impaired biliary copper excretion with basal ganglia/hepatic copper accumulation characterize deficiency of which P-type ATPase transporter?',
      ['ATP7A (Menkes disease)', 'ATP7B (Wilson disease)', 'CFTR chloride channel', 'DMT-1'], 1,
      'Autosomal recessive mutations in hepatic ATP7B impair copper incorporation into apoceruloplasmin and copper excretion into bile, causing cirrhosis, Kayser-Fleischer rings, and lenticular degeneration (Wilson disease).',
      ['ATP7A deficiency causes X-linked Menkes kinky-hair disease due to impaired intestinal copper absorption.', 'ATP7B dysfunction underlies Wilson hepatolenticular copper accumulation.', 'CFTR is an ABC chloride channel defective in cystic fibrosis.', 'DMT-1 transports divalent iron across the enterocyte brush border.']],

    ['Y1-BIO-E-027', 'Carbohydrate Metabolism', 'Glycogen Debranching vs Branching',
      'Deficiency of muscle glycogen phosphorylase (McArdle disease, GSD Type V) presents classically with which exercise clinical pattern?',
      ['Severe fasting hypoglycemia and lactic acidosis with massive hepatomegaly', 'Painful muscle cramps, fatigue, myoglobinuria after brief intense exercise, and failure of blood lactate to rise during ischemic forearm testing ("second-wind" phenomenon)', 'Progressive cerebellar ataxia only', 'Fructosemia after fruit ingestion'], 1,
      'Muscle lacks G6Pase and uses glycogen strictly internally for anaerobic ATP bursts: deficient myophosphorylase causes early exercise cramps/myoglobinuria with a flat venous lactate curve, followed by relief once fatty-acid mobilization begins ("second wind").',
      ['Fasting hypoglycemia, hepatomegaly, and lactic acidosis characterize hepatic Von Gierke (GSD I, glucose-6-phosphatase) deficiency.', 'Exercise cramps, myoglobinuria, absent ischemic lactate rise, and "second-wind" relief define McArdle disease.', 'Pompe (GSD II) causes cardiomegaly and hypotonia, not isolated adult McArdle phenomenon.', 'Hereditary fructose intolerance results from aldolase B deficiency.']],

    ['Y1-BIO-E-028', 'Protein Metabolism', 'Phenylketonuria Basis',
      'Classical phenylketonuria (PKU) results most commonly from deficiency of phenylalanine hydroxylase (PAH), rendering which normally non-essential amino acid nutritionally ESSENTIAL?',
      ['Tryptophan', 'Tyrosine', 'Methionine', 'Histidine'], 1,
      'Because phenylalanine cannot be hydroxylated to tyrosine without functional PAH (and BH4 cofactor), tyrosine becomes conditionally essential in PKU patients while excess phenylalanine accumulates and converts into toxic phenylketones.',
      ['Tryptophan is always nutritionally essential.', 'Tyrosine becomes essential in PKU because its biosynthetic precursor pathway from phenylalanine is blocked.', 'Methionine is always essential (precursor to cysteine).', 'Histidine is essential.']],

    ['Y1-BIO-E-029', 'Clinical Biochemistry', 'Anion Gap Acidosis',
      'Which arterial electrolyte formula correctly computes the plasma serum Anion Gap (normal ~8–12 mEq/L without K+)?',
      ['[Cl-] + [HCO3-] - [Na+]', '[Na+] - ([Cl-] + [HCO3-])', '[Na+] + [Cl-] + [HCO3-]', '([K+] + [Cl-]) / [Na+]'], 1,
      'Electroneutrality dictates unmeasured anions (chiefly albumin) minus unmeasured cations = [Na+] - ([Cl-] + [HCO3-]), normally ~8–12 mEq/L; accumulation of organic acids (lactate, ketoacids, uremia, toxins) widens the anion gap.',
      ['Subtracting Na+ from anions yields a negative sign.', 'Serum Anion Gap = [Na+] - ([Cl-] + [HCO3-]).', 'Summing all electrolytes has no diagnostic anion balance meaning.', 'That ratio is invalid clinically.']],

    ['Y1-BIO-E-030', 'Vitamins', 'Niacin & Pellagra',
      'Chronic maize-heavy malnutrition or carcinoid syndrome consuming tryptophan can produce Pellagra ("3 Ds: Dermatitis, Diarrhea, Dementia") due to deficiency of which vitamin?',
      ['Riboflavin (B2)', 'Niacin (Vitamin B3)', 'Pantothenic acid (B5)', 'Biotin (B7)'], 1,
      '60 mg of dietary tryptophan converts to ~1 mg niacin (requiring Vitamin B6); maize is poor in tryptophan and contains bound niacin (niacytin), predisposing to NAD+/NADP+ depletion and photosensitive Casal-necklace dermatitis, diarrhea, and dementia.',
      ['B2 deficiency causes cheilosis, angular stomatitis, and corneal vascularization.', 'Niacin (B3) deficiency causes Pellagra.', 'B5 deficiency causes CoA depletion and burning-feet paresthesia.', 'Biotin deficiency causes alopecia, dermatitis, and lactic/propionic abnormalities (e.g., raw egg white avidin).']],

    ['Y1-BIO-E-031', 'Biomolecules', 'pH & Isoelectric Point',
      'When an amino acid solution is titrated to its exact isoelectric point (pI), what is the net electrical charge and electrophoretic mobility of that molecule?',
      ['Strongly positive; migrates rapidly to cathode', 'Zero net charge (zwitterion predominance); does NOT migrate in an electric field and exhibits minimum solubility', 'Strongly negative; migrates rapidly to anode', 'Completely hydrolyzed into CO2 and NH3'], 1,
      'At pH = pI, zwitterionic species (+NH3-CH(R)-COO-) equal zero net average charge, exhibiting zero net migration in electrophoresis and minimal aqueous solubility (isoelectric precipitation).',
      ['Positive migration toward cathode happens when solution pH < pI.', 'At pH = pI, the net charge is zero and mobility is zero.', 'Negative migration toward anode occurs when solution pH > pI.', 'Neutral zwitterionic equilibrium preserves covalent peptide/amino structure cleanly.']],

    ['Y1-BIO-E-032', 'Molecular Biology', 'PCR Cycle Steps',
      'What is the standard ordered sequence of temperature steps during each amplification cycle of Polymerase Chain Reaction (PCR)?',
      ['Annealing (~55°C) -> Denaturation (~95°C) -> Extension (~72°C)', 'Denaturation (~94–95°C) -> Primer Annealing (~50–65°C) -> Taq Extension (~72°C)', 'Extension -> Denaturation -> Translation', 'Ligation -> Hydrolysis -> Transcription'], 1,
      'Each PCR thermal cycle: (1) Denature dsDNA into single strands at ~94–95°C, (2) Cool to ~50–65°C for specific forward/reverse primer annealing, (3) Heat to ~72°C optimal for heat-stable Taq DNA polymerase extension.',
      ['Double strands must be denatured into single strands BEFORE primers can anneal.', 'Denaturation (~95°C), Annealing (~55°C), and Extension (~72°C) is the standard PCR cycle order.', 'PCR amplifies DNA in vitro without ribosomes or translation.', 'Ligation and transcription are not part of standard PCR amplification cycles.']]
  ]);

  // ===========================================================================
  // SUBJECT 3: BIOCHEMISTRY — MEDIUM (32 MCQs)
  // ===========================================================================
  addSubjectBatch('biochemistry', 'Biochemistry', 'medium', [
    ['Y1-BIO-M-001', 'Enzymology', 'Lineweaver-Burk Plot',
      'On a double-reciprocal Lineweaver–Burk plot (1/V vs 1/[S]), how do lines representing an UNCOMPETITIVE inhibitor compare with the uninhibited control line?',
      ['They intersect precisely on the y-axis (1/Vmax)', 'They appear PARALLEL to the uninhibited line because both apparent Vmax and apparent Km drop by the same factor', 'They intersect cleanly on the negative x-axis (-1/Km)', 'The slope flattens to zero'], 1,
      'An uncompetitive inhibitor binds ONLY the ES complex, lowering Vmax and apparent Km proportionally so the ratio Km/Vmax (the slope of 1/V vs 1/[S]) remains unchanged—yielding parallel lines.',
      ['Intersection on the y-axis (1/Vmax) characterizes COMPETITIVE inhibition.', 'Parallel lines reflect equal fractional reductions in both Vmax and Km (uncompetitive inhibition).', 'Intersection on the negative x-axis (-1/Km) characterizes pure NON-competitive inhibition.', 'Slope remains positive equal to Km/Vmax.']],

    ['Y1-BIO-M-002', 'Carbohydrate Metabolism', 'Insulin/Glucagon Regulation of PFK-2',
      'In the fed state, rising insulin dephosphorylates the bifunctional enzyme PFK-2 / FBPase-2 in hepatocytes. What downstream metabolic effect follows?',
      ['Fructose-2,6-bisphosphate drops, stopping glycolysis', 'Fructose-2,6-bisphosphate RISES sharply -> potently activates PFK-1 (stimulating glycolysis) and inhibits fructose-1,6-bisphosphatase (halting gluconeogenesis)', 'Hepatic glycogenolysis doubles immediately', 'Pyruvate carboxylase increases tenfold'], 1,
      'Insulin-driven protein phosphatase-1 activates the kinase domain (PFK-2) and turns off FBPase-2, raising fructose-2,6-bisphosphate—the master feed-forward activator of PFK-1 and inhibitor of F-1,6-BPase.',
      ['Glucagon/cAMP/PKA phosphorylation (fasting) lowers F-2,6-BP to turn on gluconeogenesis.', 'Dephosphorylated active PFK-2 elevates F-2,6-BP -> drives glycolysis and blocks gluconeogenesis.', 'Insulin stimulates glycogenesis and suppresses glycogenolysis.', 'High glucagon/acetyl-CoA activates pyruvate carboxylase during fasting, not insulin.']],

    ['Y1-BIO-M-003', 'Carbohydrate Metabolism', 'G6PD Deficiency Crisis',
      'Why do oxidant antimalarial drugs (primaquine), fava beans, or sulfa drugs precipitate acute hemolytic anemia with Heinz bodies and bite cells in G6PD-deficient erythrocytes?',
      ['RBCs lack mitochondria to run glycolysis completely', 'Insufficient G6PD slows NADPH regeneration, impairing glutathione reductase so reduced GSH cannot neutralize H2O2 -> denatured globin precipitates (Heinz bodies) and membrane peroxidation occurs', 'Fava beans digest spectrin directly', 'G6PD deficiency boosts NADH 100-fold causing lysis'], 1,
      'Mature RBCs depend 100% on the HMP shunt (G6PD) for NADPH to maintain reduced glutathione (GSH). Without adequate GSH during oxidative stress, H2O2 oxidizes hemoglobin sulfhydryls into insoluble Heinz bodies that splenic macrophages bite out ("bite cells").',
      ['Mature RBCs naturally lack mitochondria in all healthy individuals and make ATP via glycolysis.', 'Impaired NADPH/GSH antioxidant defense causes hemoglobin oxidation (Heinz bodies) and extravascular/intravascular hemolysis.', 'Vicine/convicine in fava beans generate reactive oxygen species that overwhelm low NADPH rather than acting as proteases.', 'G6PD does not produce NADH and does not raise reducing power.']],

    ['Y1-BIO-M-004', 'Bioenergetics', 'ETC Uncouplers vs Inhibitors',
      'A chemical uncoupler (e.g., 2,4-dinitrophenol, high-dose salicylate, or physiological UCP-1 thermogenin in brown fat) causes which hallmark biochemical profile in active mitochondria?',
      ['Blocks oxygen consumption and halts NADH oxidation', 'Increases inner membrane H+ permeability (dissipating the proton gradient) -> ATP synthesis STOPS while O2 consumption, NADH oxidation, and heat generation SURGE', 'Stimulates Complex V ATP synthase twofold', 'Inhibits Complex IV irreversibly like cyanide'], 1,
      'By shuttling protons back into the matrix bypassing ATP synthase (Complex V), uncouplers abolish back-pressure on proton pumps: ETC runs at maximum speed burning O2 and substrates while all free energy escapes as HEAT instead of ATP.',
      ['Inhibitors like cyanide/rotenone block O2 consumption; uncouplers ACCELERATE O2 consumption.', 'Uncouplers collapse the proton-motive force: ATP falls while O2 consumption and heat production rise sharply.', 'ATP synthesis drops steeply because no proton gradient drives Complex V.', 'Cyanide binds Complex IV Fe3+ halting O2 reduction completely.']],

    ['Y1-BIO-M-005', 'Lipid Metabolism', 'Fatty Acid Synthesis vs Beta-Oxidation',
      'How does insulin-activated Acetyl-CoA Carboxylase prevent newly synthesized hepatic fatty acids from immediately re-entering mitochondria for futile beta-oxidation?',
      ['Malonyl-CoA directly inhibits CPT-I on the outer mitochondrial membrane', 'Malonyl-CoA destroys fatty acyl-CoA synthetase', 'Citrate poisons Complex I', 'NADPH blocks beta-hydroxyacyl-CoA dehydrogenase'], 0,
      'Malonyl-CoA—the immediate product of Acetyl-CoA Carboxylase (ACC)—potently allosterically INHIBITS Carnitine Palmitoyltransferase-I (CPT-I), locking long-chain acyl-CoAs out of mitochondria whenever de novo lipogenesis is active.',
      ['Malonyl-CoA directly inhibits CPT-I, ensuring reciprocal control between synthesis and beta-oxidation.', 'Acyl-CoA synthetase still activates fatty acids in cytosol for triglyceride/phospholipid esterification.', 'Citrate allosterically activates ACC and exits to supply cytosolic acetyl-CoA via ATP-citrate lyase.', 'NADPH is the cofactor required FOR fatty acid synthase, not a beta-oxidation poison.']],

    ['Y1-BIO-M-006', 'Protein Metabolism', 'Maple Syrup Urine Disease',
      'Deficiency of branched-chain alpha-ketoacid dehydrogenase (BCKDH) leads to neurotoxic accumulation of which three essential amino acids and their sweet-smelling ketoacids?',
      ['Glycine, alanine, serine', 'Leucine, isoleucine, valine', 'Phenylalanine, tyrosine, tryptophan', 'Lysine, arginine, histidine'], 1,
      'BCKDH (a TPP/lipoate/FAD/NAD/CoA complex analogous to PDH) oxidatively decarboxylates ketoacids derived from transamination of the three branched-chain amino acids (Valine, Isoleucine, Leucine—"I Love Vermont" maple syrup!).',
      ['Glycine/alanine/serine are non-essential/glucogenic without sweet-smelling ketoacids.', 'Leucine, isoleucine, and valine accumulate in Maple Syrup Urine Disease.', 'Aromatic amino acids elevate in PKU/alkaptonuria/tyrosinemia.', 'Dibasic amino acids are affected in cystinuria or dibasic transport defects.']],

    ['Y1-BIO-M-007', 'Heme Metabolism', 'Porphyrias Differentiation',
      'Unlike porphyria cutanea tarda (chronic blistering skin photosensitivity), why does Acute Intermittent Porphyria (PBG deaminase deficiency) present with severe abdominal pain, neuropsychiatric crises, and dark urine WITHOUT skin photosensitivity?',
      ['Because porphobilinogen (PBG) and delta-ALA accumulate upstream BEFORE photosensitive cyclic tetrapyrrole porphyrin rings are formed', 'Because ALAS-1 is absent in hepatocytes', 'Because bilirubin conjugates bind sun UV completely', 'Because PBG destroys bone marrow'], 0,
      'PBG deaminase (HMB synthase) converts linear PBG into cyclic tetrapyrroles. Blocking it builds up linear water-soluble neurotoxic precursors (ALA and PBG) that excite/damage autonomic/central neurons and darken urine on air exposure without absorbing long-wave UV light in skin.',
      ['Accumulation of upstream linear ALA/PBG (pre-ring tetrapyrroles) causes visceral/neuropsychiatric attacks without cutaneous photosensitivity.', 'Hepatic ALAS-1 is actually strongly INDUCED (e.g., by CYP inducers, fasting, barbiturates) driving toxic ALA/PBG surge!', 'Serum bilirubin remains normal in acute intermittent porphyria.', 'AIP spares cutaneous blistering and bone marrow erythroid lines.']],

    ['Y1-BIO-M-008', 'Molecular Biology', 'Lac Operon Regulation',
      'Under what metabolic conditions in E. coli does transcription of the lac operon reach its MAXIMAL induction level?',
      ['High glucose + absent lactose', 'High lactose (allolactose inactivates lac repressor) AND absent/low glucose (high cAMP activates CAP/CRP to assist RNA polymerase)', 'High glucose + high lactose', 'Absent lactose + low cAMP'], 1,
      'Maximal lac transcription requires BOTH negative control release (allolactose binds LacI repressor off the operator) AND positive activation (low glucose -> high adenylyl cyclase -> high cAMP binds CAP/CRP upstream of promoter).',
      ['Absent lactose leaves LacI blocking the operator, and high glucose suppresses cAMP.', 'High lactose removes the repressor while low glucose provides high cAMP–CAP positive activation.', 'High glucose suppresses cAMP ("catabolite repression"), keeping transcription basal even with lactose present.', 'Without lactose, the repressor tightly blocks transcription.']],

    ['Y1-BIO-M-009', 'Molecular Biology', 'DNA Repair Mechanisms',
      'Xeroderma pigmentosum (severe UV skin sensitivity and early skin cancers) results from an inherited autosomal recessive defect in which DNA repair pathway?',
      ['Base excision repair (BER)', 'Nucleotide excision repair (NER) responsible for removing bulky thymine pyrimidine dimers', 'DNA mismatch repair (MMR)', 'Homologous recombination exclusively'], 1,
      'UVB radiation cross-links adjacent pyrimidines into bulky thymine dimers distorting the helix; NER endonucleases excise an oligonucleotide patch containing the distortion before DNA polymerase fills and ligases seal it.',
      ['BER corrects single small oxidative/deaminated damaged bases (e.g., uracil via glycosylases).', 'NER removes bulky UV-induced pyrimidine dimers; defective NER causes xeroderma pigmentosum.', 'Mismatch repair fixes post-replicative insertion/deletion loops and mispairs (Lynch syndrome/HNPCC).', 'Homologous recombination repairs double-strand DNA breaks.']],

    ['Y1-BIO-M-010', 'Clinical Biochemistry', 'HbA1c Glycation Principle',
      'Why does measuring Glycated Hemoglobin (HbA1c) reflect average glycemic control over the preceding ~8–12 weeks rather than acute same-day meals?',
      ['Glucose enzyme-phosphorylates Hb irreversibly only at midnight', 'Glucose non-enzymatically condenses (Amadori rearrangement) slowly and irreversibly with the N-terminal valine of beta-globin chains over the ~120-day erythrocyte lifespan', 'HbA1c is synthesized purely in hepatocytes', 'Insulin directly degrades HbA1c daily'], 1,
      'Glucose forms an unstable Schiff base with HbA beta-chain N-terminal valines that rearranges irreversibly to stable ketoamine HbA1c proportional to time-averaged blood glucose across RBC ~120-day survival (weighted heavily toward past 4–8 weeks).',
      ['Glycation is strictly non-enzymatic, continuous, and depends directly on plasma glucose concentration.', 'Slow non-enzymatic glycation over the 120-day RBC lifespan integrates mean ~2–3 month glycemia.', 'HbA1c forms inside circulating red blood cells.', 'Insulin lowers ambient blood glucose but does not enzymatically clear formed HbA1c.']],

    ['Y1-BIO-M-011', 'Carbohydrate Metabolism', 'Galactosemia Mechanism',
      'Classic galactosemia (galactose-1-phosphate uridylyltransferase [GALT] deficiency) causes cataracts, hepatomegaly, jaundice, and intellectual disability in neonates soon after milk feeds. Why do cataracts develop?',
      ['Excess galactose crystalizes directly in aqueous humor', 'Aldose reductase reduces accumulated galactose in the lens into poorly diffusible galactitol, creating severe osmotic swelling and opacification', 'Lactose blocks retinal vessels', 'Calcium oxalate precipitates in the lens'], 1,
      'When GALT is deficient, accumulated galactose is shunted by lens aldose reductase (consuming NADPH) into galactitol (dulcitol), which cannot cross cell membranes and pulls water osmotically into lens fibers causing rapid cataracts.',
      ['Intracellular osmotic galactitol trapping—not raw galactose crystals—swells lens cells.', 'Conversion of galactose by aldose reductase into impermeant galactitol drives osmotic lens cataract.', 'Galactosemia cataract is lenticular osmotic damage, not retinal vascular occlusion.', 'Oxalate does not cause infantile galactosemic cataracts.']],

    ['Y1-BIO-M-012', 'Lipid Metabolism', 'Lipoprotein Disorders (Type I vs IIa)',
      'A young adult presents with tendon xanthomas (Achilles tendon nodules), xanthelasma, and premature myocardial infarction, with total cholesterol > 350 mg/dL, normal triglycerides, and clear plasma on standing. Which molecular defect is classic?',
      ['Lipoprotein lipase deficiency', 'Familial hypercholesterolemia (LDL receptor defect / defective ApoB-100 binding -> Type IIa)', 'Abetalipoproteinemia (MTP defect)', 'Tangier disease (ABCA1 defect)'], 1,
      'Autosomal dominant Familial Hypercholesterolemia impairs hepatic LDL receptor clearance of ApoB-100 LDL particles -> isolated LDL cholesterol elevation, clear fasting serum (no chylomicronemia/VLDL layer), tendon xanthomas, and early CAD.',
      ['LPL/ApoC-II deficiency (Type I) presents with creamy supernatant chylomicrons, triglycerides >1000 mg/dL, eruptive xanthomas, and pancreatitis.', 'Defective LDL receptors (Type IIa) raise isolated LDL cholesterol causing tendon xanthomas and premature CAD.', 'Abetalipoproteinemia gives near-ZERO ApoB lipoproteins and acanthocytosis.', 'Tangier disease lowers HDL profoundly giving large orange tonsils.']],

    ['Y1-BIO-M-013', 'Vitamins', 'Vitamin B6 Multiple Roles',
      'Why can isoniazid (INH) tuberculosis therapy precipitate sideroblastic anemia AND peripheral neuropathy unless supplemented with pyridoxine (Vitamin B6)?',
      ['INH degrades intrinsic factor in ileum', 'INH forms a hydrazone complex that depletes pyridoxal phosphate (PLP), impairing ALA synthase (heme synthesis -> sideroblastic rings) and glutamate decarboxylase/transaminases', 'INH inhibits dihydrofolate reductase', 'INH irreversibly oxidizes Vitamin C'], 1,
      'PLP (Vitamin B6) is obligatory for transaminases, ALA synthase (1st heme step -> deficiency leaves unused iron inside erythroid mitochondria forming ringed sideroblasts), niacin synthesis, and GABA/neurotransmitter synthesis -> neuropathy.',
      ['Intrinsic factor binds Vitamin B12, not B6 or INH.', 'INH depletes PLP (B6), blocking ALA synthase (sideroblastic anemia) and neuronal amino acid/neurotransmitter pathways.', 'Methotrexate/trimethoprim inhibit DHFR (folate pathway).', 'Vitamin C is not depleted by INH.']],

    ['Y1-BIO-M-014', 'Minerals', 'Hepatic Iron Regulation & Hemochromatosis',
      'How do elevated serum ferritin, high transferrin saturation (>60%), and low hepcidin promote bronze skin, cirrhosis, and diabetes in hereditary HFE hemochromatosis?',
      ['HFE fails to sense circulating transferrin-iron, keeping hepatic hepcidin inappropriately LOW -> uninhibited enterocyte ferroportin floods body tissues with dietary iron (Fenton ROS injury)', 'Excess transferrin locks iron inside feces', 'Hepcidin climbs 100-fold causing marrow failure', 'Ferritin destroys pancreatic alpha cells directly via immune lysis'], 0,
      'Defective HFE sensing keeps hepatic hepcidin inappropriately low, failing to degrade enterocyte basolateral ferroportin; uncontrolled iron hyperabsorption saturates transferrin and deposits cytotoxic Fe2+ inside liver, pancreas, heart, and skin.',
      ['Defective HFE suppresses hepcidin, driving uninhibited ferroportin-mediated iron overload.', 'Actually transferrin saturation rises sharply as excessive gut absorption dumps iron into blood.', 'Hepcidin is inappropriately LOW—not high—in hereditary hemochromatosis.', 'Parenchymal Fe2+/Fe3+ generates hydroxyl radicals (Fenton reaction) driving pancreatic islet/liver fibrosis rather than autoimmune alpha-cell targeting.']],

    ['Y1-BIO-M-015', 'Protein Metabolism', 'Homocystinuria vs Marfan',
      'Which enzyme deficiency causes classic autosomal recessive homocystinuria (with downward lens dislocation, intellectual disability, marfanoid habitus, and thromboembolism), and which vitamin cofactor can rescue milder responsive variants?',
      ['Tyrosinase; Vitamin C', 'Cystathionine beta-synthase (CBS); high-dose Vitamin B6 (pyridoxine)', 'Methylmalonyl-CoA mutase; Biotin', 'Phenylalanine hydroxylase; Niacin'], 1,
      'Cystathionine beta-synthase condenses homocysteine + serine -> cystathionine requiring PLP (B6). CBS deficiency elevates homocysteine & methionine and disrupts fibrillin disulfide cross-linking; responsive mutants improve with high-dose pyridoxine.',
      ['Tyrosinase deficiency causes oculocutaneous albinism.', 'Cystathionine beta-synthase requires Vitamin B6 (PLP) as cofactor.', 'Methylmalonyl-CoA mutase uses adenosylcobalamin (B12).', 'PAH uses tetrahydrobiopterin (BH4).']],

    ['Y1-BIO-M-016', 'Nucleotide Metabolism', 'Lesch-Nyhan & Salvage Pathway',
      'Complete deficiency of hypoxanthine-guanine phosphoribosyltransferase (HGPRT) causes severe hyperuricemia, gout, dystonia, and self-mutilation in Lesch-Nyhan syndrome because:',
      ['Purine ring biosynthesis stops completely', 'Failing to salvage hypoxanthine and guanine leaves accumulated PRPP to overdrive de novo purine synthesis (raising PRPP amidotransferase) -> massive uric acid overproduction', 'Pyrimidine synthesis drops to zero', 'Xanthine oxidase is congenitally absent'], 1,
      'Normally HGPRT consumes PRPP to recycle guanine -> GMP and hypoxanthine -> IMP (which feedback-inhibit de novo synthesis). Without HGPRT, surplus PRPP and loss of GMP/IMP feedback surge de novo purine synthesis and breakdown into uric acid.',
      ['De novo purine synthesis is MASSIVELY INCREASED, not stopped.', 'Lost purine salvage leaves excess PRPP and reduced IMP/GMP feedback, surging de novo synthesis and uric acid.', 'Pyrimidine synthesis actually consumes PRPP separately without rescuing purine gout.', 'Xanthine oxidase activity remains high (treated clinically with allopurinol/febuxostat to reduce urate).']],

    ['Y1-BIO-M-017', 'Carbohydrate Metabolism', 'Cori vs Cahill Cycle',
      'What two three-carbon metabolites shuttle skeletal-muscle carbon skeletons and/or amino nitrogen to the liver in the Cori cycle versus the Glucose–Alanine (Cahill) cycle?',
      ['Ketones in Cori; citrate in Cahill', 'Lactate in Cori cycle; Alanine in Cahill cycle (delivering both pyruvate carbon for gluconeogenesis and nitrogen safely for hepatic urea synthesis)', 'Glycerol in Cori; glutamate in Cahill', 'Malate in Cori; serine in Cahill'], 1,
      'Exercising/anaerobic muscle exports lactate (Cori cycle) to liver for gluconeogenesis, whereas protein/BCAA-catabolizing muscle transaminates pyruvate -> alanine (Cahill cycle) carrying both carbon for gluconeogenesis and amino nitrogen cleanly to the hepatic urea cycle.',
      ['Ketones are exported FROM liver to periphery; citrate stays mostly intracellular.', 'Lactate (Cori) and Alanine (Cahill) are the signature inter-organ shuttles.', 'Glycerol comes from adipose lipolysis.', 'Malate/aspartate shuttle operates across mitochondrial membranes intracellularly.']],

    ['Y1-BIO-M-018', 'Bioenergetics', 'Glycerol-3-Phosphate vs Malate-Aspartate Shuttle',
      'Why does cytosolic NADH generated during glycolysis yield ~2.5 ATP inside heart and liver cells, versus only ~1.5 ATP inside skeletal muscle or brain using the glycerol-3-phosphate shuttle?',
      ['Heart mitochondria lack ATP synthase', 'Heart/liver utilize the malate–aspartate shuttle regenerating mitochondrial matrix NADH (entering Complex I -> 10 H+), whereas the glycerol-3-phosphate shuttle transfers electrons directly to mitochondrial FAD (entering CoQ at Complex II level -> 6 H+)', 'Glycolysis skips GAPDH in heart muscle', 'Brain mitochondria convert NADH into NADPH'], 1,
      'In the malate–aspartate shuttle, reducing equivalents enter matrix NAD+ -> Complex I (~2.5 ATP). In the glycerol-3-phosphate shuttle, FAD-linked G3PDH feeds electrons directly to Coenzyme Q, bypassing Complex I (~1.5 ATP).',
      ['Cardiac muscle possesses dense active mitochondria rich in ATP synthase.', 'Malate–aspartate passes electrons to matrix NADH (Complex I); G3P shuttle feeds CoQ via FAD (bypassing Complex I).', 'All glycolytic cells use GAPDH.', 'Brain does not sacrifice energetic yield by turning NADH into NADPH there.']],

    ['Y1-BIO-M-019', 'Molecular Biology', 'Histone Acetylation & Epigenetics',
      'How does Histone Acetyltransferase (HAT) activity regulate eukaryotic gene expression?',
      ['Methylates cytosine bases at CpG promoters permanently', 'Acetylates positively charged lysine tails on histones, neutralizing positive charge -> loosening DNA–histone electrostatic interaction (euchromatin) to ACTIVATE transcription', 'Cross-links histones covalently to stop RNA Pol II', 'Degrades tRNA anticodons'], 1,
      'Histone tails rich in lysine/arginine carry positive charges binding negatively charged DNA phosphate backbones tightly. Adding acetyl groups removes positive charges, opening transcriptionally permissive euchromatin (whereas HDACs deacetylate to condense heterochromatin and silence genes).',
      ['DNA methyltransferases (DNMTs)—not HATs—methylate CpG islands to silence transcription.', 'Acetylation neutralizes histone lysine positive charges, opening euchromatin and promoting transcription.', 'Tightening DNA–histone binding occurs upon deacetylation (HDAC) or methylation, silencing transcription.', 'HATs remodel nuclear chromatin histones, not cytosolic tRNAs.']],

    ['Y1-BIO-M-020', 'Molecular Biology', 'Wobble Hypothesis',
      'Why can fewer than 61 distinct tRNA species decode all 61 sense codons accurately during protein translation?',
      ['One ribosome skips every third base', 'Crick "wobble" base-pairing permits flexible non-standard pairing (including Inosine pairing with U, C, or A) between the 5-prime anticodon base and the 3-prime third codon base', 'Aminoacyl-tRNA synthetases swap amino acids mid-elongation', 'Stop codons replace degenerate tRNAs'], 1,
      'Rigid Watson–Crick pairing holds at codon positions 1 and 2, whereas relaxed steric tolerance at codon position 3 (5-prime base of tRNA anticodon) allows G–U or Inosine (I) pairing with U/C/A, allowing ~32–45 tRNAs to read all 61 codons.',
      ['Frameshifting by skipping bases would destroy the reading frame.', '5-prime anticodon / 3-prime codon wobble (and inosine) permits single tRNAs to read multiple synonymous codons.', 'Synthetases ensure strict high-fidelity matching before reaching the ribosome.', 'Stop codons are recognized by release factors, not tRNAs.']],

    ['Y1-BIO-M-021', 'Nutrition', 'Glycemic Index & Dietary Fiber',
      'Why do viscous soluble dietary fibers (e.g., oat beta-glucan, pectin, psyllium) blunt postprandial glucose spikes AND modestly lower LDL cholesterol?',
      ['They directly hydrolyze LDL particles inside plasma', 'They delay gastric emptying/intestinal glucose diffusion and trap luminal bile acids for fecal excretion, forcing hepatocytes to convert more cholesterol into new bile acids and upregulate LDL receptors', 'They inhibit pancreatic alpha-amylase permanently by covalent suicide binding', 'They block chylomicron ApoB-48 gene splicing'], 1,
      'Soluble fibers form viscous gels slowing nutrient absorption (blunting insulin/glucose surges) AND bind bile acids to prevent ileal reabsorption, depleting hepatic cholesterol and driving SREBP-2 LDL-receptor upregulation.',
      ['Fibers remain strictly unabsorbed inside the GI lumen without entering plasma.', 'Delayed carbohydrate absorption + luminal bile acid sequestration -> hepatic cholesterol-to-bile-acid conversion and higher LDL clearance.', 'Soluble fibers modulate diffusion rate physically rather than acting as suicide inhibitors.', 'ApoB editing/splicing is unaltered by viscous fiber.']],

    ['Y1-BIO-M-022', 'Carbohydrate Metabolism', 'Fructose vs Glucose Metabolism',
      'Why does rapid high-dose IV or dietary fructose bypass the main hepatic insulin/PFK-1 regulatory checkpoint and promote ATP depletion, hyperuricemia, and de novo lipogenesis?',
      ['Fructose cannot be phosphorylated in liver', 'Hepatic fructokinase (rapid phosphorylation without feedback) and aldolase B feed trioses directly into glycolysis BELOW PFK-1, trapping inorganic phosphate (depleting ATP -> AMP breakdown to uric acid) and flooding lipogenesis', 'Fructose is excreted 100% intact in urine', 'Fructose activates insulin receptor tyrosine phosphatase'], 1,
      'Fructokinase phosphorylates fructose rapidly -> F-1-P (no allosteric feedback brake like PFK-1!), depleting hepatocyte ATP/Pi (driving AMP degradation to uric acid), while aldolase B cleaves F-1-P directly into DHAP + glyceraldehyde entering mid-glycolysis -> excess acetyl-CoA/VLDL triglycerides.',
      ['Hepatic fructokinase phosphorylates fructose even FASTER than glucokinase phosphorylates glucose.', 'Unregulated fructokinase + aldolase B bypass PFK-1, trapping Pi/ATP (uric acid spike) and feeding lipogenesis.', 'Unlike fructokinase deficiency (benign essential fructosuria), active liver clears fructose aggressively.', 'Fructose acts through unregulated metabolic flux rather than inhibiting insulin phosphatases directly.']],

    ['Y1-BIO-M-023', 'Clinical Biochemistry', 'Serum Enzymes in Hepatobiliary Disease',
      'Marked elevation of serum Alkaline Phosphatase (ALP) together with GGT (gamma-glutamyl transferase) and conjugated hyperbilirubinemia strongly favors which disorder over isolated hepatocellular necrosis or bone Paget disease?',
      ['Acute skeletal bone fracture', 'Biliary cholestasis / extrahepatic bile duct obstruction', 'Pure hemolysis (Gilbert-like unconjugated excess)', 'Isolated skeletal muscle rhabdomyolysis'], 1,
      'ALP rises in BOTH biliary cholestasis AND osteoblastic bone disease (or pregnancy); checking GGT or 5-prime nucleotidase distinguishes them: elevated GGT + ALP confirms biliary epithelial/cholestatic origin rather than bone (normal GGT).',
      ['Bone turnover raises ALP cleanly while leaving GGT and bilirubin normal.', 'Concordant elevation of ALP + GGT + conjugated bilirubin confirms biliary tract cholestasis.', 'Hemolysis elevates unconjugated (indirect) bilirubin and LDH with normal ALP/GGT.', 'Rhabdomyolysis spikes creatine kinase (CK) and AST with normal ALP/GGT.']],

    ['Y1-BIO-M-024', 'Enzymology', 'Allosteric Enzyme Kinetics',
      'Why do multisubunit regulatory allosteric enzymes (and hemoglobin for O2) exhibit a SIGMOIDAL (S-shaped) velocity/binding curve instead of a hyperbolic Michaelis–Menten curve?',
      ['They possess only a single rigid monomer', 'Positive cooperativity between binding sites: substrate/ligand binding shifts subunits from low-affinity T state toward high-affinity R state across remaining sites', 'They denature above 1 mM substrate', 'They lack active sites altogether'], 1,
      'Concerted/sequential conformational coupling across oligomeric subunits amplifies affinity progressively as early sites fill, producing a steep sigmoidal response near regulatory thresholds (high sensitivity to small [S] fluctuations).',
      ['Cooperative allostery requires oligomeric multisubunit proteins (monomeric myoglobin is hyperbolic).', 'Positive cooperativity (T -> R transition across coupled subunits) produces sigmoidal curves.', 'Sigmoidal kinetics reflect physiological conformation transitions, not denaturation.', 'Active sites mediate catalysis; separate allosteric sites bind effectors.']],

    ['Y1-BIO-M-025', 'Vitamins', 'Vitamin K & Warfarin Interaction',
      'How does warfarin produce anticoagulation biochemically?',
      ['Directly degrades thrombin protein in circulation', 'Inhibits Vitamin K epoxide reductase (VKOR), preventing recycling of oxidized Vitamin K epoxide back to reduced Vitamin K hydroquinone needed for factor II, VII, IX, X, Protein C/S gamma-carboxylation', 'Chelates plasma calcium directly', 'Inhibits hepatic albumin gene transcription'], 1,
      'Gamma-glutamyl carboxylase converts Vitamin K hydroquinone -> Vitamin K 2,3-epoxide while adding -COO- to Gla domains of clotting factors. Warfarin blocks VKOR regeneration of reduced hydroquinone -> des-gamma-carboxy inactive zymogens.',
      ['Direct thrombin inhibitors (e.g., dabigatran) or AT-III/heparin neutralize circulating thrombin directly.', 'Warfarin inhibits VKOR, blocking Vitamin K recycling needed for gamma-carboxylation.', 'Calcium chelation (citrate/EDTA) works only in vitro in blood collection tubes.', 'Warfarin selectively prevents post-translational carboxylation, not albumin synthesis.']],

    ['Y1-BIO-M-026', 'Lipid Metabolism', 'Refsum Disease & Peroxisomes',
      'Accumulation of phytanic acid in plasma and myelin leading to retinitis pigmentosa, peripheral neuropathy, and cerebellar ataxia (Refsum disease) arises from defective peroxisomal:',
      ['Beta-oxidation of acetyl-CoA alone', 'Alpha-oxidation (phytanoyl-CoA hydroxylase deficiency needed to remove the beta-methyl block)', 'HMG-CoA reduction', 'Sphingomyelinase cleavage'], 1,
      'Phytanic acid (dietary chlorophyll derivative) has a methyl group on its beta (C-3) carbon blocking standard beta-oxidation; peroxisomal alpha-oxidation removes C-1 as formyl-CoA/CO2 first so beta-oxidation can proceed.',
      ['Standard beta-oxidation cannot initiate past a C-3 methyl branch.', 'Defective peroxisomal alpha-oxidation of branched phytanic acid causes Refsum disease.', 'HMG-CoA reductase drives cholesterol synthesis.', 'Sphingomyelinase deficiency causes Niemann-Pick disease.']],

    ['Y1-BIO-M-027', 'Biomolecules', 'Hemoglobinopathy Sickle Mutation',
      'What exact single amino acid substitution in the beta-globin chain (codon 6, GAG -> GTG) underlies HbS polymerization under hypoxia?',
      ['Replacement of hydrophilic Glutamate by hydrophobic Valine at beta-6', 'Replacement of Histidine by Lysine at beta-93', 'Deletion of all alpha-globin exons', 'Substitution of Valine by Glutamate in HbC'], 0,
      'Substituting negatively charged polar Glutamate at beta-6 with nonpolar hydrophobic Valine creates a sticky surface patch on deoxygenated HbS that fits a hydrophobic pocket on neighboring beta chains, polymerizing into rigid fibers.',
      ['Glutamate-6 to Valine substitution creates the hydrophobic surface patch driving deoxy-HbS polymerization.', 'Actually His93 is the proximal heme histidine; HbC substitutes Glu6 -> Lys, not His93.', 'Deletion of alpha-globin causes alpha-thalassemia, not HbS.', 'HbS replaces Glu with Val (in HbC it is Glu6 -> Lys).']],

    ['Y1-BIO-M-028', 'Molecular Biology', 'telomerase & Aging/Cancer',
      'What kind of enzyme is human telomerase (hTERT), which restores TTAGGG hexanucleotide repeats onto 3-prime chromosomal ends in stem cells and germ/cancer cells?',
      ['DNA-dependent DNA ligase', 'Ribonucleoprotein REVERSE TRANSCRIPTASE carrying its own intrinsic RNA template', 'RNA-dependent RNA helicase', 'Restriction endonuclease'], 1,
      'Telomerase is a specialized RNA-directed DNA polymerase (reverse transcriptase) whose RNA subunit (TERC) acts as the internal template to extend GT-rich 3-prime chromosome overhangs, preventing replicative senescence.',
      ['DNA ligase simply seals nicks without adding de novo telomeric DNA.', 'Telomerase is an endogenous reverse transcriptase containing an internal RNA template.', 'Helicases unwind duplexes rather than polymerizing TTAGGG DNA.', 'Restriction enzymes cleave DNA internally.']],

    ['Y1-BIO-M-029', 'Protein Metabolism', 'Cystinuria Renal Transport',
      'Why do patients with autosomal recessive cystinuria develop recurrent radiopaque/hexagonal kidney stones at a young age despite normal plasma amino acid levels?',
      ['Massive hepatic overproduction of cysteine', 'Defective renal proximal tubular (and intestinal) DIBASIC amino acid transporter (rBAT/b0,+AT) causes excessive urinary excretion of poorly soluble Cystine, Ornithine, Lysine, and Arginine ("COLA")', 'Deficiency of cystathionine beta-synthase', 'Oxalate crystal deposition'], 1,
      'Defective luminal reabsorption of COAL (Cystine, Ornithine, Arginine, Lysine) wastes all four into urine; while ornithine, arginine, and lysine remain soluble, disulfide cystine precipitates sharply in acidic urine forming characteristic flat hexagonal crystals.',
      ['Cystinuria is a transport defect with normal hepatic sulfur amino acid synthesis.', 'Failure to reabsorb urinary COAL amino acids leaves poorly soluble cystine crystallizing into hexagonal stones.', 'CBS deficiency causes homocystinuria (with elevated plasma homocysteine/methionine).', 'Calcium oxalate stones present as envelope-shaped dihydrate crystals in hypercalciuria/hyperoxaluria.']],

    ['Y1-BIO-M-030', 'Carbohydrate Metabolism', 'PDH Regulation & Arsenic/Thiamine',
      'Why do thiamine (B1) deficiency and trivalent arsenic toxicity both produce severe lactic acidosis and neurological impairment via PDH complex inhibition?',
      ['Both cleave glucose-6-phosphate directly', 'Thiamine provides TPP for E1 decarboxylase, while trivalent arsenite binds covalently to the vicinal dithiol (-SH) lipoamide cofactor of E2/E3 -> pyruvate backs up to lactate and matrix ATP collapses', 'Both stimulate pyruvate dehydrogenase phosphatase', 'Both convert lactate into glucose directly'], 1,
      'The PDH multienzyme complex requires five coenzymes ("TLCFN": TPP, Lipoate, CoA, FAD, NAD+): B1 loss disables E1 (TPP), whereas arsenite chelates reduced dithiol lipoic acid on E2/E3—both halting pyruvate entry into the TCA cycle and elevating lactate/alanine.',
      ['Neither cleaves G6P; glycolysis continues churning pyruvate that cannot enter PDH.', 'B1 supplies TPP (E1) and arsenite poisons lipoic acid dithiol (E2/E3), trapping pyruvate into lactate.', 'PDH phosphatase ACTIVATES PDH; poisoning mimics PDH kinase phosphorylation/inactivation.', 'Blocked PDH suppresses aerobic oxidation rather than accelerating gluconeogenesis.']],

    ['Y1-BIO-M-031', 'Clinical Biochemistry', 'Acute Phase Reactants',
      'During acute inflammation or bacterial infection, hepatic cytokine signaling (principally IL-6) causes a NEGATIVE acute-phase decrease in which plasma protein while elevating CRP, ferritin, fibrinogen, and hepcidin?',
      ['C-reactive protein (CRP)', 'Albumin (and transferrin/transthyretin)', 'Fibrinogen', 'Ceruloplasmin'], 1,
      'To redirect hepatic amino acid synthesis toward host-defense positive reactants (CRP, SAA, fibrinogen, haptoglobin, ferritin, hepcidin), hepatocytes downregulate negative acute-phase reactants: albumin, transferrin, and prealbumin (transthyretin).',
      ['CRP rises dramatically (up to 100–1000×) as a classic positive acute-phase protein.', 'Albumin, prealbumin, and transferrin act as NEGATIVE acute-phase reactants whose serum levels decline.', 'Fibrinogen increases as a positive reactant (raising ESR).', 'Ceruloplasmin rises as a positive acute-phase reactant.']],

    ['Y1-BIO-M-032', 'Biomolecules', 'DNA Melting (Tm) & Base Composition',
      'How does the thermal melting temperature (Tm) of a double-stranded DNA helix change as its Guanidine + Cytosine (G–C) base-pair percentage increases?',
      ['Tm decreases sharply because G–C forms only one hydrogen bond', 'Tm INCREASES linearly because G–C base pairs form THREE hydrogen bonds and stronger base-stacking interactions than A–T pairs (two H-bonds)', 'Tm depends strictly on ribose hydroxyls', 'Tm stays constant at 50°C regardless of sequence'], 1,
      'Each G–C pair is linked by three Watson–Crick hydrogen bonds and enhanced pi–pi stacking energy compared with two H-bonds in A–T pairs; therefore higher G–C content requires higher thermal energy (Tm) to denature strands into hyperchromic ssDNA.',
      ['G–C pairs possess 3 H-bonds, NOT 1.', 'Higher G–C content elevates Tm due to 3 hydrogen bonds and stronger base stacking.', 'DNA contains deoxyribose lacking the 2-prime hydroxyl of RNA.', 'Tm varies strongly across GC-rich vs AT-rich genomes.']]
  ]);

  // ===========================================================================
  // SUBJECT 3: BIOCHEMISTRY — HARD (32 MCQs)
  // ===========================================================================
  addSubjectBatch('biochemistry', 'Biochemistry', 'hard', [
    ['Y1-BIO-H-001', 'Lipid Metabolism', 'Medium-Chain Acyl-CoA Dehydrogenase (MCAD)',
      'A previously healthy 14-month-old toddler becomes lethargic with seizures and severe HYPOKETOTIC HYPOGLYCEMIA (serum glucose 28 mg/dL, negative urine ketones, elevated C8–C10 dicarboxylic acids) after a 14-hour overnight fast during a mild viral illness. What enzymatic step is blocked?',
      ['Hepatic glycogen synthase', 'Mitochondrial medium-chain acyl-CoA dehydrogenase (MCAD) beta-oxidation', 'Glycerol kinase', 'HMG-CoA lyase alone'], 1,
      'During fasting, tissues rely on fatty acid beta-oxidation to supply ATP/NADH/acetyl-CoA needed to run gluconeogenesis (activating pyruvate carboxylase) and ketogenesis. In MCAD deficiency, beta-oxidation stalls at C6–C10 -> zero acetyl-CoA for ketogenesis or PC activation -> fatal hypoketotic hypoglycemia + dicarboxylic aciduria.',
      ['Glycogen synthase deficiency (GSD 0) still permits intact fatty acid oxidation and robust ketosis during fasting.', 'Defective MCAD halts beta-oxidation at C6–C10, depriving gluconeogenesis and ketogenesis of acetyl-CoA -> hypoketotic hypoglycemia.', 'Glycerol kinase deficiency impairs glycerol phosphorylation rather than crashing acyl-CoA oxidation.', 'Isolated ketogenesis defect (HMG-CoA lyase) preserves gluconeogenesis unless beta-oxidation itself stops, and wouldn’t elevate C8–C10 acylcarnitines cleanly.']],

    ['Y1-BIO-H-002', 'Protein Metabolism', 'Urea Cycle vs Orotic Aciduria',
      'Why does Ornithine Transcarbamylase (OTC) deficiency (X-linked, most common urea cycle disorder) cause hyperammonemia PLUS elevated urinary OROTIC ACID, whereas Carbamoyl Phosphate Synthetase I (CPS-I) deficiency does NOT elevate orotic acid?',
      ['OTC synthesizes carbamoyl phosphate directly inside the cytosol', 'In OTC deficiency, excess mitochondrial carbamoyl phosphate leaks out into the cytosol and enters pyrimidine synthesis via CAD/aspartate transcarbamylase, overproducing orotic acid', 'CPS-I converts ammonia straight into urea without intermediates', 'Orotic acid originates from muscle purines'], 1,
      'CPS-I deficiency prevents carbamoyl phosphate formation altogether (low ammonia fixation -> normal/low orotic acid). Conversely, OTC blockade accumulates mitochondrial carbamoyl phosphate, which spills into the cytosol and floods CAD/pyrimidine synthesis -> elevated urinary orotate (without megaloblastic anemia!).',
      ['CPS-I makes mitochondrial carbamoyl phosphate; OTC converts it + ornithine -> citrulline.', 'Mitochondrial carbamoyl phosphate overflow in OTC deficiency spills into cytosolic pyrimidine synthesis, elevating urinary orotate.', 'CPS-I requires N-acetylglutamate to synthesize carbamoyl phosphate as step 1.', 'Orotic acid is strictly a pyrimidine biosynthesis intermediate.']],

    ['Y1-BIO-H-003', 'Carbohydrate Metabolism', 'Biochemistry of Ethanol Intoxication',
      'A chronic alcohol-dependent patient arrives fasting, confused, and hypoglycemic with mild lactic acidosis and mild ketoacidosis after binge drinking without eating. How does rapid hepatic ethanol oxidation drive hypoglycemia and hyperuricemia simultaneously?',
      ['Ethanol activates insulin gene transcription 50-fold', 'Alcohol and aldehyde dehydrogenases flood hepatocytes with massive NADH (high NADH/NAD+ ratio), pushing pyruvate -> lactate, OAA -> malate (starving gluconeogenesis), DHAP -> G3P, and raising lactate that competes with uric acid renal excretion', 'Ethanol destroys hepatic GLUT-2', 'Acetate converts directly into glycogen'], 1,
      'EtOH -> acetaldehyde -> acetate via ADH & ALDH generates 2 NADH per ethanol -> dramatically elevated NADH/NAD+ reverses LDH (pyruvate -> lactate) and MDH (OAA -> malate), exhausting gluconeogenic precursors once glycogen is empty (hypoglycemia!) while hyperlactatemia inhibits renal urate secretion (gout flares).',
      ['Ethanol suppresses rather than boosts gluconeogenic flux; insulin is actually low during fasting hypoglycemia.', 'Excessive NADH/NAD+ shifts pyruvate -> lactate and OAA -> malate, halting gluconeogenesis and impairing renal urate clearance.', 'GLUT-2 stays intact.', 'Acetate becomes acetyl-CoA feeding fatty acid synthesis/ketogenesis (hepatic steatosis + ketoacidosis), never net glucose.']],

    ['Y1-BIO-H-004', 'Vitamins', 'Folate Trap & Laboratory Differentiation',
      'Why does giving high-dose FOLIC ACID monotherapy to a patient with occult Vitamin B12 deficiency temporarily improve their megaloblastic anemia while allowing subacute combined degeneration of the spinal cord to PROGRESS silently?',
      ['Folate crosses into myelin directly and dissolves it', 'High exogenous folate enters cellular THF directly via DHFR bypassing the B12-dependent methionine synthase "methyl-folate trap" (restoring DNA thymidylate synthesis in marrow), yet fails to rescue B12-dependent methylmalonyl-CoA mutase -> toxic propionyl/odd-chain fatty acids disrupt myelin', 'B12 converts folate into vitamin C in nerves', 'Exogenous folate activates homocysteine methyltransferase alone'], 1,
      'In B12 deficiency, folate gets trapped as N5-methyl-THF (unable to drop its methyl onto homocysteine via B12). High oral folic acid bypasses that trap to supply fresh THF for marrow DNA synthesis (fixing anemia), yet mitochondrial methylmalonyl-CoA mutase STILL lacks adenosylcobalamin, causing odd-chain/branched fatty acid incorporation into dorsal/lateral spinal cord myelin!',
      ['Folate does not dissolve myelin; persistent B12 deficit causes odd-chain myelinopathy.', 'Folate bypasses the methyl-folate trap to restore marrow DNA synthesis while leaving B12-dependent myelin maintenance unrescued.', 'Vitamin C plays no intermediary role here.', 'Methionine synthase stays blocked whenever B12 is deficient.']],

    ['Y1-BIO-H-005', 'Bioenergetics', 'Cyanide vs Carbon Monoxide Antidotes',
      'Why does intravenous hydroxocobalamin (or traditional nitrite -> methemoglobin + sodium thiosulfate) rescue cells poisoned by cyanide?',
      ['Cyanide inhibits Complex II exclusively', 'Hydroxocobalamin binds toxic CN- directly forming nontoxic urinary cyanocobalamin (and nitrites generate Fe3+ methemoglobin that outcompetes Complex IV Fe3+ for CN-, followed by rhodanese/thiosulfate forming excretable thiocyanate)', 'Sodium thiosulfate reverses CO binding to Hb', 'Hydroxocobalamin destroys all cytochrome c'], 1,
      'Cyanide binds tightly to oxidized ferric Fe3+ inside cytochrome a+a3 (Complex IV), halting oxidative phosphorylation. Hydroxocobalamin directly exchanges hydroxyl for CN- forming harmless vitamin B12 (cyanocobalamin), while nitrites oxidize Hb Fe2+ -> Fe3+ (metHb) to scavenge CN- so rhodanese + thiosulfate converts it to thiocyanate.',
      ['Cyanide potently inhibits Complex IV (cytochrome c oxidase), not Complex II.', 'Hydroxocobalamin forms excretable cyanocobalamin; nitrite-induced metHb + thiosulfate scavenges and detoxifies CN- via rhodanese.', 'Carbon monoxide requires high-flow 100% O2 / hyperbaric O2 to dissociate CO from Fe2+ hemoglobin.', 'Detoxification rescues cytochrome oxidase activity rather than destroying cytochrome c.']],

    ['Y1-BIO-H-006', 'Molecular Biology', 'Beta-Thalassemia Splicing Mutations',
      'How do point mutations inside INTRONS (or exon–intron splice junctions, such as IVS1-110 or IVS1-5 common in Indian beta-thalassemia cohorts) cause severe beta-plus or beta-zero thalassemia even when the coding exon sequence itself is unchanged?',
      ['They enhance beta-globin translation speed', 'Disrupted consensus splice sites (GU...AG) or creation of cryptic splice sites induce aberrant mRNA splicing with premature stop codons -> nonsense-mediated mRNA decay (NMD) and absent/reduced normal beta-globin chains', 'They convert DNA directly into RNA without polymerase', 'They substitute beta-6 Glu with Val'], 1,
      'Loss of canonical 5-prime GU or 3-prime AG splice dinucleotides—or activation of intronic cryptic splice sequences—yields retained introns/frameshifts and premature termination codons degraded by nonsense-mediated decay, creating severe alpha:beta globin chain imbalance.',
      ['Beta-globin synthesis is markedly reduced (beta+) or absent (beta0), causing toxic free alpha-chain precipitation.', 'Splice-site mutations mis-splice pre-mRNA leading to premature stops/NMD and defective beta-globin output.', 'Transcription still requires RNA polymerase II.', 'Glu6 -> Val is an EXON missense mutation causing HbS, not beta-thalassemia.']],

    ['Y1-BIO-H-007', 'Clinical Biochemistry', 'Glycogen Storage Diseases Comparison',
      'Compare Von Gierke disease (GSD Ia: glucose-6-phosphatase) and Cori disease (GSD III: debranching enzyme): how does blood lactate response and hepatic glycogen morphology differ?',
      ['Von Gierke shows normal lactate and abnormal short-branched glycogen; Cori shows extreme lactic acidosis', 'Von Gierke presents with SEVERE fasting lactic acidosis, hyperuricemia, hyperlipidemia, and morphologically normal glycogen; Cori has milder hypoglycemia with NORMAL blood lactate/uric acid and accumulated "limit dextrin" short outer branches', 'Both diseases destroy skeletal muscle completely sparing liver', 'Neither causes hepatomegaly'], 1,
      'In Von Gierke (G6Pase deficiency), G6P cannot exit liver as free glucose from EITHER glycogenolysis OR gluconeogenesis -> massive G6P backs up into glycolysis (lactic acidosis!), HMP (PRPP -> hyperuricemia!), and lipogenesis; Cori blocks only glycogen debranching (abnormal limit dextrin accumulates), leaving gluconeogenesis from lactate/amino acids intact!',
      ['Short outer-branch "limit dextrin" accumulates in Cori (debranching enzyme), while severe lactic acidosis characterizes Von Gierke.', 'Von Gierke blocks both glycogenolysis & gluconeogenesis (severe lactic acidosis/normal-structure glycogen); Cori spares gluconeogenesis (normal lactate, limit-dextrin glycogen).', 'Both heavily cause childhood hepatomegaly.', 'Marked hepatomegaly is prominent in both GSD I and GSD III.']],

    ['Y1-BIO-H-008', 'Biomolecules', 'Collagen Synthesis Defects',
      'Compare Ehlers–Danlos (e.g., lysyl hydroxylase or Type III/V collagen) and Menkes disease vs Osteogenesis Imperfecta (Type I collagen Gly substitutions): which step happens EXTRACELLULARLY versus inside the rough ER?',
      ['Proline hydroxylation and triple helix assembly occur extracellularly', 'Hydroxylation of Pro/Lys, glycosylation, and disulfide/triple-helix registration occur inside the ER/Golgi; cleavage of N/C propeptides (procollagen peptidases) and Cu-dependent lysyl oxidase covalent cross-linking occur EXTRACELLULARLY', 'Lysyl oxidase operates strictly inside the nucleus', 'No cleavage occurs after secretion'], 1,
      'Intracellular ER: hydroxylation (Vit C + Fe2+ + alpha-KG), hydroxylysine glycosylation, C-terminal disulfide assembly -> triple helix. Exocytosis -> Extracellular: procollagen peptidase cleavage (defect -> EDS VIIC/dermatosparaxis) -> spontaneous tropocollagen quarter-staggered fibrils -> Copper-dependent lysyl oxidase cross-linking (defect in Menkes!).',
      ['Hydroxylation and triple-helix folding occur inside the rough ER before Golgi secretion.', 'Procollagen N/C-terminal cleavage and Cu-dependent lysyl oxidase cross-linking occur extracellularly after secretion.', 'Lysyl oxidase acts on extracellular tropocollagen fibrils.', 'Retention of uncleaved N/C propeptides prevents compact fibril packing.']],

    ['Y1-BIO-H-009', 'Lipid Metabolism', 'Aspirin vs Leukotriene Shunt & Eicosanoids',
      'Why does low-dose aspirin (81–150 mg/day) selectively suppress platelet Thromboxane A2 (TXA2) synthesis for days while sparing vascular endothelial Prostacyclin (PGI2) recovery?',
      ['Endothelial cells lack COX-1 completely', 'Aspirin irreversibly acetylates active-site Ser of COX-1; anucleate platelets cannot resynthesize new COX-1 protein (~7–10 day lifespan), whereas nucleated endothelial cells rapidly transcribe and translate fresh COX-1/COX-2 within hours', 'Aspirin selectively inhibits TXA2 synthase only at high pH', 'Platelets regenerate COX-1 inside mitochondria every 2 hours'], 1,
      'Aspirin permanently inactivates COX enzymes via Ser530 acetylation. Platelets lack nuclei (no new transcription/translation of COX-1 until new platelets bud from megakaryocytes), whereas nucleated endothelium quickly replenishes PGI2 production.',
      ['Vascular endothelial cells actively express both constitutive COX-1 and inducible COX-2.', 'Anucleate platelets cannot replace irreversibly acetylated COX-1, whereas nucleated endothelial cells synthesize fresh COX.', 'Aspirin acetylates COX-1/COX-2 upstream, not terminal thromboxane synthase directly.', 'Platelets lack nuclei and possess negligible capacity to translate full new COX-1 enzyme pools.']],

    ['Y1-BIO-H-010', 'Enzymology', '2,3-BPG & Rapoport-Luebering Shunt',
      'At the expense of sacrificing glycolytic ATP production in the Rapoport–Luebering shunt inside erythrocytes, how does elevated 2,3-bisphosphoglycerate (2,3-BPG) enhance tissue oxygenation?',
      ['2,3-BPG covalently oxidizes Fe2+ to Fe3+', 'Strongly anionic 2,3-BPG binds between positively charged beta-subunits inside the central cavity of T-state deoxyhemoglobin, stabilizing deoxy-Hb and shifting O2 dissociation RIGHT to unload more O2', '2,3-BPG raises hemoglobin oxygen affinity 10-fold', '2,3-BPG acts as an extra heme ring'], 1,
      'Skipping phosphoglycerate kinase sacrifices 2 ATP per glucose via bisphosphoglycerate mutase to build 2,3-BPG (~5 mM in RBCs), which cross-links positively charged residues (His, Lys, Val-N-terminus) across beta chains ONLY in the open T-state cavity—promoting O2 delivery during anemia/altitude.',
      ['Converting Fe2+ to Fe3+ creates non-functional methemoglobin.', '2,3-BPG electrostatically stabilizes T-state deoxyhemoglobin between beta chains, lowering O2 affinity (right shift).', 'Stabilizing deoxy-Hb decreases affinity (right shift), rather than increasing affinity.', '2,3-BPG is a negatively charged triose phosphate allosteric effector, not a porphyrin ring.']],

    ['Y1-BIO-H-011', 'Heme Metabolism', 'Lead Poisoning Biochemical Block',
      'Which two enzymes of the heme synthesis pathway are potently inhibited by chronic inorganic lead exposure (plumbism), explaining microcytic anemia, basophilic stippling, and elevated urinary ALA + RBC protoporphyrin?',
      ['Uroporphyrinogen III synthase and catalase', 'Cytosolic ALA dehydratase (porphobilinogen synthase) and mitochondrial Ferrochelatase (plus pyrimidine 5-prime nucleotidase -> basophilic stippling)', 'ALAS-2 and biliverdin reductase', 'UDP-glucuronosyltransferase only'], 1,
      'Lead binds vicinal sulfhydryls blocking Zn-dependent ALA dehydratase (accumulating delta-ALA) and ferrochelatase (accumulating protoporphyrin IX / zinc protoporphyrin instead of heme), while inhibiting ribosomal-RNA-clearing pyrimidine 5-prime nucleotidase -> coarse basophilic stippling.',
      ['Uroporphyrinogen III synthase deficiency causes congenital erythropoietic porphyria.', 'Lead inhibits ALA dehydratase and ferrochelatase (plus pyrimidine 5-prime nucleotidase).', 'Biliverdin reductase converts biliverdin to bilirubin during heme degradation.', 'UGT1A1 conjugates bilirubin inside hepatocyte SER (defective in Crigler-Najjar/Gilbert).']],

    ['Y1-BIO-H-012', 'Molecular Biology', 'CRISPR vs RNAi & Cloning Basics',
      'In the Sanger dideoxy DNA sequencing method, why do trace additions of dideoxynucleoside triphosphates (ddNTPs) produce nested fragments differing by a single nucleotide?',
      ['ddNTPs contain a 5-prime sulfhydryl cross-linker', 'ddNTPs lack a 3-prime hydroxyl (-OH) group on deoxyribose, preventing DNA polymerase from forming the next 3-prime–5-prime phosphodiester bond -> chain termination', 'ddNTPs cleave dsDNA at palindromic EcoRI motifs', 'ddNTPs inhibit DNA helicase only'], 1,
      'Without a 3-prime-OH nucleophile on the incorporated ddNTP sugar, DNA polymerase cannot attack the alpha-phosphate of the incoming dNTP; capillary electrophoresis of fluorescently terminated chains resolves the exact base sequence.',
      ['Modified 3-prime sugar carbon—not a 5-prime sulfhydryl—causes termination.', 'Absence of a 3-prime-OH group halts phosphodiester chain elongation wherever a ddNTP incorporates.', 'Restriction endonucleases recognize palindromic sites.', 'Sanger uses ssDNA primer extension, not helicase unwinding.']],

    ['Y1-BIO-H-013', 'Carbohydrate Metabolism', 'Soribitol Pathway & Diabetic Microangiopathy',
      'In tissues expressing aldose reductase with low or absent sorbitol dehydrogenase (peripheral Schwann cells, lens, retina, renal pericytes), chronic hyperglycemia induces intracellular injury via which mechanism?',
      ['Accumulation of osmotic sorbitol alongside depletion of intracellular NADPH (needed for glutathione antioxidant regeneration and NO synthesis)', 'Direct conversion of glucose into urea inside Schwann cells', 'Mass hyperactivation of glycogen phosphorylase in lens', 'Insulin-dependent depletion of GLUT-4 in lens'], 0,
      'Wait — check option 0 cleanly! High intracellular glucose floods insulin-independent aldose reductase -> consumes NADPH (impairing glutathione reductase -> oxidative stress) while generating impermeant osmotic sorbitol (swelling Schwann cells/lens); because these cells lack sufficient sorbitol dehydrogenase to convert sorbitol to fructose, sorbitol stays trapped.',
      ['Correct: Intracellular osmotic sorbitol trapping + NADPH depletion (option 0) explains diabetic cataract/neuropathy!', 'Glucose does not convert to urea.', 'Glycogenolysis does not drive diabetic cataract or neuropathy.', 'Lens and peripheral nerves take up glucose via insulin-independent GLUT-1/GLUT-3 transporters.']],

    ['Y1-BIO-H-014', 'Clinical Biochemistry', 'Lipid Digestion Defect (Abetalipoproteinemia)',
      'An infant presents with steatorrhea, failure to thrive, ataxia, retinitis pigmentosa, virtually absent plasma LDL/VLDL/chylomicrons, and spiked red blood cells ("acanthocytes") on peripheral smear. What protein is defective?',
      ['Cholesterol ester transfer protein (CETP)', 'Microsomal triglyceride transfer protein (MTP / MTTP gene), preventing lipidation/assembly of ApoB-48 and ApoB-100 particles', 'ABCA1 transporter', 'Pancreatic colipase'], 1,
      'MTP loads triglycerides and cholesteryl esters onto nascent ApoB-48 (enterocytes) and ApoB-100 (hepatocytes). MTP loss causes intracellular lipid-droplet accumulation inside enterocytes, absent ApoB lipoproteins, fat-soluble vitamin E/A deficiency (ataxia/retinopathy), and membrane lipid-ratio acanthocytosis.',
      ['CETP transfers cholesteryl esters from HDL to VLDL/LDL (CETP deficiency raises HDL markedly).', 'MTP deficiency (abetalipoproteinemia) abolishes chylomicron and VLDL assembly, causing steatorrhea, acanthocytes, and vitamin E neuropathy.', 'ABCA1 deficiency causes Tangier disease (absent HDL, orange tonsils).', 'Colipase deficiency causes triglyceride maldigestion without abolishing hepatocyte VLDL secretion.']],

    ['Y1-BIO-H-015', 'Protein Metabolism', 'Phenylketonuria vs Malignant PKU (BH4)',
      'A neonate diagnosed early with hyperphenylalaninemia shows progressive hypotonia, microcephaly, and seizures DESPITE strict phenylalanine-restricted diet normalizing blood phenylalanine levels. Which cofactor synthesis/regeneration defect explains why tyrosine, L-DOPA, and serotonin also fail?',
      ['Vitamin C deficiency', 'Tetrahydrobiopterin (BH4) deficiency (e.g., dihydropteridine reductase), which serves as obligate cofactor not only for PAH but also for tyrosine hydroxylase (catecholamines) and tryptophan hydroxylase (serotonin)', 'Biotinidase deficiency', 'Lipoyl transferase mutation'], 1,
      'Classic PAH-deficiency PKU responds to phenylalanine-free diet + tyrosine; however, "malignant PKU" from BH4 deficiency cripples PAH, tyrosine hydroxylase (dopamine/NE), tryptophan hydroxylase (serotonin), and NOS -> irreversible neurological decline unless BH4 and neurotransmitter precursors are replaced.',
      ['Vitamin C acts on dopamine beta-hydroxylase and collagen, not upstream PAH or tryptophan hydroxylase.', 'BH4 serves as obligate cofactor for phenylalanine, tyrosine, and tryptophan hydroxylases.', 'Biotinidase deficiency causes multiple carboxylase deficiency with alopecia/organic aciduria.', 'Lipoic acid belongs to mitochondrial alpha-ketoacid dehydrogenases.']],

    ['Y1-BIO-H-016', 'Biomolecules', 'Prion vs Amyloid Conformational Transition',
      'What fundamental secondary-structure transformation renders tissue-deposited amyloid fibrils and PrP^Sc prion proteins protease-resistant and neurotoxic without altering their primary amino acid sequence?',
      ['Conversion from triple helix into single random coil', 'Conversion from predominantly soluble alpha-helical monomers into insoluble, cross-beta-pleated sheet aggregates', 'Hydrolysis of all peptide bonds by pepsin', 'Replacement of L-amino acids with D-amino acids post-translationally'], 1,
      'Normal soluble PrP^C is ~42% alpha-helix and <5% beta-sheet; misfolding shifts it into stacked hydrogen-bonded cross-beta-sheet fibrils (Apple-green birefringence on Congo Red) resistant to proteolytic cleavage and heat.',
      ['Triple-helical coils characterize extracellular structural collagen.', 'Transition from alpha-helical soluble monomers into stacked beta-pleated sheets characterizes amyloid/prion fibrils.', 'Misfolded beta-sheet plaques actually RESIST protease hydrolysis.', 'Human proteins utilize L-amino acids; no enzymatic racemase drives systemic amyloidogenesis.']],

    ['Y1-BIO-H-017', 'Vitamins', 'Fat-Soluble Vitamin Antagonism / Excess',
      'Chronic megadose Vitamin A ingestion (or systemic isotretinoin use in early pregnancy) causes severe teratogenicity and pseudotumor cerebri because retinoic acid acts directly through which signaling mechanism?',
      ['Blocks GI chylomicron endocytosis', 'Acts via nuclear retinoic acid receptors (RAR/RXR) altering homeobox (HOX) gene transcription patterns across embryonic neural crest/craniofacial development', 'Chelates bone calcium ions in marrow', 'Degrades myelin basic protein enzymatically'], 1,
      'All-trans and 9-cis retinoic acid function analogously to steroid/thyroid hormones by binding nuclear RAR/RXR transcription factors that regulate embryonic HOX gene expression boundaries, leading to severe craniofacial, thymic, and CNS teratogenesis.',
      ['Vitamin A absorption uses micelles/chylomicrons rather than blocking them.', 'RAR/RXR nuclear transcriptional reprogramming of developmental HOX genes explains retinoic acid teratogenicity.', 'Vitamin A excess stimulates osteoclastic bone fragility, not serum calcium chelation.', 'It regulates transcription rather than enzymatic myelin proteolysis.']],

    ['Y1-BIO-H-018', 'Molecular Biology', 'Transcriptional vs Post-Transcriptional Iron Sensing',
      'How do cytosolic Iron Regulatory Proteins (IRPs) oppositely regulate FERRITIN translation versus TRANSFERRIN RECEPTOR mRNA stability when a cell becomes IRON-DEFICIENT?',
      ['IRPs degrade both mRNAs immediately', 'Under low iron, IRPs bind 5-prime Iron Response Elements (IRE) on Ferritin mRNA to BLOCK translation, while simultaneously binding 3-prime IREs on Transferrin Receptor mRNA to STABILIZE it against nuclease degradation', 'Low iron activates ferritin synthesis 100-fold', 'Iron binds DNA TATA boxes directly'], 1,
      'A classic post-transcriptional switch: Low intracellular Fe2+ frees IRP1/2 to clamp onto IRE hairpins—on 5-prime UTR of Ferritin mRNA (blocking 40S ribosome initiation -> stop iron storage!) and on 3-prime UTR of TfR mRNA (protecting from endonuclease -> boost iron import!). High Fe2+ detaches IRPs, reversing both.',
      ['Iron deficiency INCREASES Transferrin Receptor expression while decreasing Ferritin.', 'IRP binding blocks 5-prime Ferritin translation and protects 3-prime Transferrin Receptor mRNA from degradation.', 'Ferritin drops during iron deficiency so scarce iron remains bioavailable.', 'IRPs regulate mRNA hairpins in the cytosol, not nuclear TATA boxes.']],

    ['Y1-BIO-H-019', 'Carbohydrate Metabolism', 'Galactokinase vs Hereditary Fructose Intolerance',
      'Why does Aldolase B deficiency (Hereditary Fructose Intolerance) produce life-threatening fasting/postprandial hypoglycemia and liver failure after sucrose/fructose intake, whereas Fructokinase deficiency (Essential Fructosuria) is clinically benign?',
      ['Essential fructosuria traps fructose-1-phosphate inside hepatocytes', 'In Aldolase B deficiency, trapped Fructose-1-Phosphate sequesters intracellular inorganic phosphate (Pi) -> stalling ATP synthesis and directly INHIBITING glycogen phosphorylase and gluconeogenic aldolase', 'Fructokinase deficiency causes irreversible cerebral edema', 'Aldolase B is only expressed in adipose tissue'], 1,
      'When fructokinase works (Aldolase B deficient), fructose-1-phosphate piles up rapidly inside hepatocytes, draining intracellular Pi (preventing ADP->ATP -> loss of ATP -> no glycogenolysis/gluconeogenesis + cell necrosis). Without fructokinase, unphosphorylated fructose spills harmlessly into urine.',
      ['Fructose-1-phosphate traps phosphate ONLY when fructokinase is active and Aldolase B is blocked.', 'F-1-P accumulation in Aldolase B deficiency traps Pi (depleting ATP) and inhibits glycogenolysis/gluconeogenesis.', 'Essential fructosuria is benign and asymptomatic.', 'Aldolase B operates prominently in liver, kidney cortex, and small intestine.']],

    ['Y1-BIO-H-020', 'Bioenergetics', 'Mitochondrial DNA Inheritance & Heteroplasmy',
      'Why can three siblings inheriting the exact same pathogenic mitochondrial DNA mutation (e.g., MELAS or LHON from their mother) show strikingly different disease severity—from asymptomatic to blind or encephalopathic?',
      ['Paternal mitochondria sporadically rescue only males', 'Maternal cytoplasmic bottleneck and random mitotic segregation produce variable ratios of mutant vs wild-type mtDNA ("heteroplasmy") across different tissues and offspring, causing disease only above an energetic threshold', 'Nuclear histones protect 50% of sperm mtDNA', 'X-inactivation (Lyonization) silences mutant mitochondria in females'], 1,
      'Because each cell carries hundreds–thousands of mtDNA copies exclusively of maternal oocyte origin, random partitioning during oogenesis and cell division creates tissue-specific proportions of mutant vs wild-type genomes (heteroplasmy); organs with high ATP demand (brain, optic nerve, skeletal/cardiac muscle) fail once mutant burden crosses the threshold.',
      ['Sperm mitochondria entering the oocyte are ubiquitinated and selectively destroyed (pure maternal inheritance).', 'Heteroplasmy and variable threshold effects explain phenotypic variability across maternal offspring.', 'Mitochondrial DNA is circular and naked (no histones).', 'X-inactivation governs X-linked nuclear genes, not circular cytoplasmic mtDNA.']],

    ['Y1-BIO-H-021', 'Nutrition', 'Glycemic Load & Nitrogen Balance',
      'Under which physiological states is a healthy human expected to exhibit POSITIVE Nitrogen Balance (nitrogen intake > nitrogen excretion)?',
      ['Uncontrolled starvation and major burn trauma', 'Childhood growth, pregnancy, and tissue convalescence/recovery after illness', 'Uncontrolled Type 1 diabetic ketoacidosis', 'Advanced cancer cachexia'], 1,
      'Positive nitrogen balance reflects net protein anabolism/accretion (e.g., growing infants/children, pregnant uterus/fetus, hypertrophy training, recovering convalescence), whereas negative nitrogen balance marks net catabolism (starvation, trauma, burns, sepsis, cortisol excess).',
      ['Starvation and severe burns induce massive net protein breakdown (negative nitrogen balance).', 'Growth, pregnancy, and recovery drive net protein synthesis (positive nitrogen balance).', 'Uncontrolled DKA accelerates muscle proteolysis for gluconeogenesis (negative balance).', 'Cachexia causes severe negative nitrogen balance.']],

    ['Y1-BIO-H-022', 'Lipid Metabolism', 'Gaucher vs Tay-Sachs vs Niemann-Pick Sphingolipidoses',
      'A 4-year-old child presents with massive hepatosplenomegaly, pancytopenia, Erlenmeyer flask femur deformities, bone crises, and macrophages with "crinkled tissue paper" cytoplasm on marrow biopsy. Which lysosomal enzyme is deficient?',
      ['Hexosaminidase A (Tay-Sachs)', 'Glucocerebrosidase / beta-glucosidase (Gaucher disease)', 'Sphingomyelinase (Niemann-Pick)', 'Alpha-galactosidase A (Fabry disease)'], 1,
      'Defective glucocerebrosidase (Type I most common) traps glucosylceramide inside macrophage lysosomes creating fibrillar "crinkled tissue-paper" Gaucher cells in marrow, spleen, and liver—distinct from onion-skin whorls/cherry-red macula in Tay-Sachs or foamy cells/cherry-red spot in Niemann-Pick.',
      ['Tay-Sachs (Hex A) causes cherry-red macula, hyperacusis, and neurodegeneration WITHOUT hepatosplenomegaly.', 'Glucocerebrosidase deficiency (Gaucher) yields crinkled-paper macrophages, hepatosplenomegaly, and bone marrow/Erlenmeyer changes.', 'Niemann-Pick presents with lipid-laden foamy histiocytes and cherry-red macula.', 'Fabry disease (X-linked) presents with angiokeratomas, burning acroparesthesia, and renal/cardiac disease.']],

    ['Y1-BIO-H-023', 'Protein Metabolism', 'Maple Syrup vs Hartnup Disease',
      'A child develops a pellagra-like photosensitive rash, intermittent cerebellar ataxia, and massive urinary neutral amino acids (especially tryptophan) due to an intestinal/renal epithelial transporter defect (SLC6A19). What condition is this?',
      ['Cystinuria', 'Hartnup disease', 'Alkaptonuria', 'Phenylketonuria'], 1,
      'Autosomal recessive Hartnup disease impairs neutral amino acid reabsorption across gut and PCT: losing tryptophan starves endogenous niacin (NAD+) synthesis, causing pellagra-like dermatitis, diarrhea, and ataxia reversible with oral nicotinamide + high-protein diet.',
      ['Cystinuria impairs DIBASIC (COAL) transport causing hexagonal kidney stones, not pellagra.', 'Hartnup disease causes defective neutral amino acid/tryptophan absorption -> pellagra-like signs.', 'Alkaptonuria (homogentisate oxidase defect) causes dark blackening urine on standing and ochronosis arthritis.', 'PKU (PAH defect) does not waste neutral amino acids via SLC6A19.']],

    ['Y1-BIO-H-024', 'Molecular Biology', 'Alternative Splicing & ApoB Editing',
      'How does the human APOB gene produce full-length ApoB-100 (liver VLDL/LDL) versus truncated ApoB-48 (intestinal chylomicrons) from the EXACT SAME nuclear DNA gene?',
      ['Intestines delete exon 26 physically from genomic DNA', 'Tissue-specific RNA editing (cytidine deaminase APOBEC-1) deaminates a specific Cytidine to Uracil in intestinal ApoB mRNA, converting codon 2153 (CAA = Gln) into an in-frame STOP codon (UAA)', 'Intestinal ribosomes read mRNA backward', 'Chylomicrons digest ApoB-100 using trypsin'], 1,
      'Post-transcriptional site-specific RNA editing by enterocyte APOBEC-1 turns CAA -> UAA stop codon at 48% length, tailoring ApoB-48 for chylomicron assembly while liver lacks APOBEC-1 and translates full ApoB-100 (retaining the LDL-receptor binding domain).',
      ['Genomic DNA remains identical in liver and enterocytes.', 'APOBEC-1 RNA editing converts CAA (Gln) to UAA (stop) specifically in intestinal mRNA.', 'All ribosomes translate mRNA strictly 5-prime to 3-prime.', 'Truncation happens via translational stop codon editing, not extracellular trypsin proteolysis.']],

    ['Y1-BIO-H-025', 'Clinical Biochemistry', 'Osmolal Gap Toxic Alcohols',
      'A comatose patient presents with high-anion-gap metabolic acidosis, visual blurring ("snowstorm vision"), serum [Na+] = 140 mEq/L, glucose = 90 mg/dL, BUN = 14 mg/dL, and MEASURED serum osmolality = 340 mOsm/kg. Why is the elevated "osmolal gap" diagnostic?',
      ['High albumin adds 50 mOsm/kg', 'Calculated osmolality (~290 mOsm/kg) leaves a 50 mOsm/kg gap explained by unmeasured low-molecular-weight osmolytes (methanol/ethylene glycol) before metabolism into toxic formate/oxalate', 'Sodium calibration always misses 50 mOsm', 'Hyperkalemia elevates osmolality by 50 mOsm'], 1,
      'Calculated Posm = 2×[Na+] + Glucose/18 + BUN/2.8 = 280 + 5 + 5 = 290 mOsm/kg. Measured - Calculated = 340 - 290 = 50 mOsm/kg (>10–15 abnormal) indicating unmeasured volatile parent alcohols (methanol -> formic acid retinal injury/blindness; ethylene glycol -> oxalate renal crystals).',
      ['Proteins contribute < 1–2 mOsm/kg despite large molecular weight.', 'An elevated osmolal gap (>10) reflects accumulating toxic unmeasured alcohols (methanol/ethylene glycol).', 'Na+ measurement accounts for ~90%+ of calculated Posm.', 'K+ contributes minimally relative to Na+ at physiological ~4 mEq/L.']],

    ['Y1-BIO-H-026', 'Enzymology', 'Suicide / Mechanism-Based Inactivators',
      'How does allopurinol effectively abolish xanthine oxidase activity in gout therapy via its hepatic metabolite oxypurinol (alloxanthine)?',
      ['Allopurinol acts purely by nonspecific denaturing heat', 'Xanthine oxidase catalyzes conversion of allopurinol into oxypurinol, which binds tightly as a transition-state coordination inhibitor to reduced molybdenum inside the active site ("suicide/mechanism-based inhibition")', 'Allopurinol activates uricase in humans', 'Allopurinol blocks PRPP synthesis directly in marrow'], 1,
      'Allopurinol acts first as a substrate for xanthine oxidase, which oxidizes it to oxypurinol; oxypurinol immediately coordinates tightly to the active-site molybdenum(IV) cofactor, shutting down uric acid production and shifting excretion to more soluble hypoxanthine/xanthine.',
      ['Allopurinol exhibits high active-site enzymatic specificity.', 'Enzymatic conversion of allopurinol -> oxypurinol tightly inhibits xanthine oxidase (mechanism-based inhibition).', 'Humans lack an active uricase gene regardless of allopurinol.', 'Allopurinol acts at xanthine oxidase (purine catabolism) rather than suppressing ribose-5-P -> PRPP directly.']],

    ['Y1-BIO-H-027', 'Carbohydrate Metabolism', 'Glycogen Regulation in Muscle vs Liver',
      'Why does epinephrine stimulate glycogenolysis in BOTH skeletal muscle and liver, yet GLUCAGON stimulates glycogenolysis in LIVER ONLY?',
      ['Muscle converts glucagon instantly to insulin', 'Hepatocytes express abundant Gs-coupled glucagon receptors whereas skeletal muscle cells lack glucagon receptors (expressing beta-2 adrenergic Gs receptors instead)', 'Muscle glycogen lacks alpha-1,4 bonds', 'Phosphorylase kinase is absent in skeletal muscle'], 1,
      'Blood glucose homeostasis belongs to liver (and kidneys): glucagon acts via hepatic Gs/cAMP/PKA to export free glucose (G6Pase), while skeletal muscle lacks glucagon receptors (responding instead to epinephrine beta-2 receptors and Ca2+/AMP during contraction purely for muscle ATP).',
      ['Muscle lacks significant glucagon uptake/degradation mechanisms.', 'Skeletal muscle lacks glucagon receptors while responding to epinephrine via beta-2 adrenergic receptors.', 'All mammalian glycogen shares alpha-1,4 chains and alpha-1,6 branches.', 'Skeletal muscle expresses abundant Ca2+-calmodulin-activated phosphorylase kinase.']],

    ['Y1-BIO-H-028', 'Biomolecules', 'DNA Supercoiling & Topoisomerases',
      'Why must Type II topoisomerases (bacterial DNA gyrase; human Topo II) consume ATP while Type I topoisomerases relax supercoils without ATP?',
      ['Type I cuts both strands simultaneously requiring ATP', 'Type I nicks ONE DNA strand and passively releases stored superhelical torsion without ATP, whereas Type II cuts BOTH DNA strands and passes another duplex through the gate using ATP hydrolysis to introduce/remove supercoils', 'Type II only acts on single-stranded RNA', 'ATP directly oxidizes purine rings'], 1,
      'Topoisomerase I creates a reversible transient tyrosine-phosphate nick on one strand letting the helix swivel passively down its free-energy gradient (no ATP). Topoisomerase II creates an enzyme-bridged double-strand break and uses ATP conformational cycling to actively gate a second intact duplex across (target of fluoroquinolones in bacteria, etoposide/doxorubicin in humans).',
      ['Type I cuts ONE strand passively; Type II cuts BOTH strands.', 'Single-strand passive swiveling (Topo I) needs no ATP; double-strand duplex passage and negative supercoiling (Topo II) require ATP.', 'Topoisomerases act directly on double-stranded DNA topology.', 'ATP provides mechanical conformational gating energy, not purine oxidation.']],

    ['Y1-BIO-H-029', 'Heme Metabolism', 'Neonatal Kernicterus & Phototherapy',
      'How does blue phototherapy light (450–470 nm) reduce neurotoxic unconjugated bilirubin levels in a jaundiced newborn without requiring mature hepatic UGT1A1 conjugation?',
      ['Photons vaporize bilirubin straight through intact alveoli', 'Blue light photoisomerizes lipophilic unconjugated Z,Z-bilirubin in dermal capillaries into water-soluble structural/configurational isomers (lumirubin and Z,E-bilirubin) excreted directly into bile and urine without conjugation', 'Light upregulates hemolysis cleanly', 'Blue light activates serum albumin cleavage'], 1,
      'Natural unconjugated bilirubin IX-alpha (4Z,15Z) hides hydrophilic groups in tight intramolecular H-bonds. Blue ~460 nm photons twist the double bond/cyclize it into polar E-isomers and irreversible structural LUMIRUBIN—excreted rapidly in bile/urine bypassing immature neonatal UGT1A1!',
      ['Bilirubin is non-volatile and never exhaled.', 'Blue light photoisomerizes toxic lipophilic bilirubin into excretable water-soluble lumirubin and configurational isomers.', 'Phototherapy prevents bilirubin neurotoxicity rather than worsening hemolysis.', 'Albumin stays intact and binds unconjugated bilirubin safely.']],

    ['Y1-BIO-H-030', 'Protein Metabolism', 'Argininosuccinic Aciduria & Brittle Hair',
      'Why can supplementing exogenous ARGININE dramatically treat acute/chronic hyperammonemia in urea cycle defects such as Argininosuccinate Lyase (ASL) or OTC deficiency (while contraindicated in Arginase deficiency)?',
      ['Arginine converts directly into glucose without urea', 'Arginine replenishes urea-cycle ornithine intermediates (and in ASL deficiency drives urinary excretion of argininosuccinate, carrying two waste nitrogens out per molecule bypassing defective steps)', 'Arginine inhibits hepatic CPS-I', 'Arginine breaks down ammonia inside red blood cells'], 1,
      'Upstream urea-cycle blocks (OTC, ASS, ASL) render arginine conditionally essential and deplete cycle intermediates; giving arginine restores ornithine/citrulline nitrogen-trapping flow into excretable citrulline/argininosuccinate (plus allosterically promoting N-acetylglutamate via arginine -> NAG synthase activation!), whereas giving arginine in Arginase deficiency merely worsens hyperargininemia.',
      ['Arginine acts within the urea cycle to trap/excrete ammonia nitrogen, not by replacing glucose.', 'Exogenous arginine replenishes urea-cycle intermediates (and activates NAG synthase) to clear waste nitrogen safely in upstream defects.', 'Arginine indirectly ACTIVATES CPS-I by stimulating N-acetylglutamate synthase.', 'RBCs lack urea cycle enzymes.']],

    ['Y1-BIO-H-031', 'Nutrition', 'Biochemistry of Refeeding Syndrome',
      'Why does aggressive high-carbohydrate nutrition in a severely starved patient precipitate acute hypophosphatemia, hypokalemia, hypomagnesemia, and potentially fatal arrhythmias ("refeeding syndrome")?',
      ['Dietary lipids chelate plasma potassium inside gut lumen', 'Abrupt carbohydrate intake triggers an acute insulin surge driving massive cellular uptake of Phosphate (for ATP/sugar-phosphates), K+ (Na+/K+-ATPase), and Mg2+, exhausting already depleted total-body intracellular stores', 'Starvation triples parathyroid hormone clearance', 'Insulin directly blocks renal phosphate transporters'], 1,
      'During starvation, whole-body intracellular K+, PO4^3-, and Mg2+ drop silently even while serum looks normal. Sudden refeeding insulin spikes force K+, Mg2+, and phosphate intracellularly for accelerated phosphorylation/glycolysis, crashing serum levels (plus thiamine depletion worsening lactic acidosis/Wernicke).',
      ['Refeeding electrolyte collapse results from transcellular intracellular shift driven by insulin, not gut lipid chelation.', 'Refeeding insulin surge rapidly drives extracellular phosphate, potassium, and magnesium into depleted cells.', 'Serum phosphate drops via intracellular trapping/glycolytic phosphorylation rather than sudden PTH clearance.', 'Insulin drives cellular PO4 uptake primarily in muscle/liver rather than shutting down renal conservation alone.']],

    ['Y1-BIO-H-032', 'Molecular Biology', 'Transcriptional Factor Motifs',
      'Which DNA-binding protein structural motif characterizes nuclear steroid/thyroid/vitamin D hormone receptors and binds two zinc atoms coordinated by cysteines/histidines to grip the major groove of DNA?',
      ['Leucine zipper', 'Zinc finger motif', 'Beta-barrel porin', 'Glycine-X-Y triple coil'], 1,
      'Nuclear receptors (GR, ER, TR, VDR, RAR) utilize Cys4 zinc-finger DNA-binding domains (and TFIIIA uses Cys2His2 zinc fingers) projecting alpha-helical recognition segments cleanly into hormone-response elements in the DNA major groove.',
      ['Leucine zippers (e.g., Fos/Jun, CREB, c-Myc) mediate coiled-coil dimerization next to basic DNA regions without coordinating Zn2+.', 'Zinc finger motifs coordinate Zn2+ ions to stabilize nuclear-receptor DNA-binding domains.', 'Beta-barrels form transmembrane pores (e.g., bacterial porins/mitochondrial outer membrane).', 'Gly-X-Y repeats build structural extracellular collagen triple helices.']]
  ]);

  global.medicalQuestionBatches = global.medicalQuestionBatches || [];
  global.medicalQuestionBatches.push(year1Questions);
})(typeof window !== 'undefined' ? window : globalThis);
