import type { ModuleTextbookEnrichment } from '../types/study';

export const TEXTBOOK_ENRICHMENT_PART_1: Record<
  'ancient-india' | 'tamil-history' | 'tamil-literature' | 'medieval-india' | 'colonial-1857',
  ModuleTextbookEnrichment
> = {
  'ancient-india': {
    moduleId: 'ancient-india',
    chapterIntroduction:
      'Ancient Indian history traces humanity’s journey in the subcontinent from prehistoric Paleolithic toolmakers and the planned Bronze Age cities of the Indus Valley through the philosophical ferment of Buddhism and Jainism, the pan-Indian Mauryan Empire, the classical fluorescence of the Guptas, and the vibrant regional kingdoms of early medieval India. Reading this chapter as a connected narrative—seeing how geography, trade routes, iron agriculture, coinage, and inscriptions shaped political power—makes both factual recall and conceptual UPSC/TNPSC questions effortless.',
    learningObjectives: [
      'Understand how archaeological pioneers uncovered the Indus Valley Civilization and why urban planning, dockyards, and water management set Harappan cities apart.',
      'Explain the statecraft of Kautilya’s Arthashastra, the moral transformation of Ashoka after Kalinga, and how Ashokan edicts reveal Mauryan governance.',
      'Distinguish the philosophical doctrines, canonical texts, and scholarly lineages of Buddhism, Jainism, and early Indian religious traditions.',
      'Analyze why the Gupta age is studied as a classical era of Sanskrit literature, astronomy, medicine, and temple architecture—and avoid scholar–ruler chronology traps.',
      'Trace the rise of early medieval dynasties (Palas, Pratiharas, Rashtrakutas, Chandelas, Paramaras) and their landmark inscriptions and literary works.',
    ],
    estimatedMinutes: 28,
    lessonProse: {
      'ai-1': {
        paragraphs: [
          'The rediscovery of India’s earliest urban civilization was one of the greatest archaeological detective stories of the modern world. Before the 1920s, historians generally believed Indian urban history began only around the sixth century BCE with the Mahajanapadas and Alexander’s invasion. Yet clues had been visible for decades: in 1856, railway engineers laying tracks between Lahore and Multan quarried thousands of baked bricks from the ruined mounds of Harappa, and Alexander Cunningham—appointed the first Archaeological Surveyor of India in 1861 and widely hailed as the Father of Indian Archaeology—visited Harappa multiple times, collecting a puzzling steatite bull seal without realizing it belonged to a prehistoric Bronze Age culture.',
          'The breakthrough came under Sir John Marshall, Director-General of the Archaeological Survey of India (ASI). In 1921, Daya Ram Sahni systematically excavated Harappa on the banks of the Ravi, and in 1922, Rakhal Das Banerji (R. D. Banerji) excavated Mohenjo-daro ("Mound of the Dead") on the Indus in Sindh. Comparing identical seals, standardized cubical chert weights, and grid-planned baked-brick streets from sites 640 kilometres apart, John Marshall announced to the world in 1924 the discovery of the Indus Valley Civilization—contemporaneous with Mesopotamia and Old Kingdom Egypt, yet far more extensive in territory.',
          'Subsequent generations of archaeologists mapped the remarkable regional diversity of this civilization. N. G. Majumdar uncovered Chanhudaro (1931), a specialized bead-making and craft centre notable for being the only major Harappan city without a fortified citadel. After Independence, S. R. Rao excavated Lothal in Gujarat (1954), revealing a tidal brick-lined dockyard connected to the Bhogava river, warehouse platforms, and Persian Gulf seals proving maritime trade. Later, R. S. Bisht excavated Banawali (Haryana) and Dholavira (Kutch, Gujarat), where a three-tiered city plan, giant rock-cut water reservoirs, and a ten-character Harappan signboard came to light. Meanwhile, Sir Mortimer Wheeler (ASI Director-General, 1944–48) transformed Indian field archaeology by introducing scientific stratigraphic digging instead of arbitrary horizontal trenching.',
        ],
        subSections: [
          {
            heading: 'Prehistory & Monument Conservation Pioneers',
            body: 'Long before Harappan cities emerged, Paleolithic humans inhabited South India. In 1863, geologist Robert Bruce Foote discovered a Paleolithic hand-axe at Pallavaram near Madras, earning the title Father of Indian Prehistory. Equally vital to heritage conservation was the preservation of the Sanchi Stupa in Madhya Pradesh: when 19th-century European collectors sought to ship its carved gateways abroad, Shah Jahan Begum and her successor Sultan Jahan Begum of Bhopal funded plaster casts for museums, built an on-site museum, and financed John Marshall’s landmark conservation volumes.',
          },
          {
            heading: 'Town Planning, Economy & Script',
            body: 'Mature Harappan cities (c. 2600–1900 BCE) typically divided into a raised western Citadel (housing public buildings such as Mohenjo-daro’s Great Bath and granaries) and a larger Lower Town laid out on a cardinal grid. Houses opened onto side lanes rather than main avenues, had private wells and bathrooms, and drained into covered street sewers with inspection manholes. The Harappans cultivated wheat, barley, sesame, and cotton (the earliest known cotton producers, called Sindon by the Greeks), domesticated humped cattle and water buffalo, traded lapis lazuli from Shortughai (Afghanistan) and copper from Khetri (Rajasthan), and used a still-undeciphered pictographic script written mostly boustrophedon (right-to-left, then left-to-right).',
          },
        ],
        primarySource: {
          quote: 'Before our eyes has been revealed a forgotten civilization of the third millennium BCE, fully comparable with the contemporary cultures of Egypt and Mesopotamia.',
          attribution: 'Sir John Marshall, Illustrated London News announcement (1924)',
        },
      },
      'ai-2': {
        paragraphs: [
          'The Mauryan Empire (322–185 BCE) was the first political power to unify almost the entire Indian subcontinent—from the Hindu Kush and Kandahar in the northwest to Karnataka and Andhra in the south—under a centralized imperial administration. Founded by Chandragupta Maurya after overthrowing the unpopular Nanda dynasty of Magadha, the empire’s institutional architecture was shaped by his strategist Kautilya (Chanakya/Vishnugupta), whose Sanskrit treatise Arthashastra remains one of the world’s earliest comprehensive manuals on statecraft, taxation, espionage, diplomacy, and law. Complementing Kautilya is the Greek ambassador Megasthenes’ Indica, which describes the timber-palisaded capital of Pataliputra and its six five-member municipal boards.',
          'Under Chandragupta’s grandson Ashoka (273–232 BCE), the empire reached its widest territorial extent—and underwent a profound moral revolution. Eight years after his coronation, in 261 BCE, Ashoka waged a devastating war against Kalinga (modern Odisha). Deeply moved by the death of over a hundred thousand people and the deportation of many more (recorded honestly in Major Rock Edict XIII), Ashoka renounced military conquest (Bherighosha) in favour of cultural and ethical conquest (Dhammaghosha). Importantly, Ashoka’s Dhamma was not a sectarian Buddhist creed; it was a civic code of non-violence, respect for elders, humane treatment of servants and slaves, and religious harmony across Brahmins, Shramanas, and all sects (Major Rock Edict XII).',
          'For centuries after the Mauryas fell, the Brahmi and Kharosthi scripts of Ashoka’s rock and pillar edicts were unreadable—even medieval sultans like Firoz Shah Tughlaq moved pillars to Delhi without knowing what they said. In 1837, East India Company mint assay master and epigraphist James Prinsep finally deciphered Brahmi and connected "Devanampiya Piyadassi" ("Beloved of the Gods, of Gracious Mien") with Emperor Ashoka (confirmed explicitly by the Maski, Gujarra, Nettur, and Udegolam edicts, and visually by the inscribed stone portrait "Ranyo Ashoka" excavated at Kanaganahalli in Karnataka). After Ashoka’s death, weak successors, financial strain, and provincial revolts fractured the empire until its last ruler, Brihadratha Maurya, was assassinated during a military parade in 185 BCE by his own commander-in-chief, Pushyamitra Shunga.',
        ],
        subSections: [
          {
            heading: 'Central & Provincial Administration',
            body: 'The Mauryan state operated through five major provinces centered at Taxila (North), Ujjain (West), Tosali (East), Suvarnagiri (South), and Pataliputra (Central). At the district and rural level, Ashoka’s edicts highlight three crucial cadres: Pradeshikas (district revenue and law inspectors), Rajukas (rural land surveyors and magistrates granted independent judicial authority in Pillar Edict IV), and Yuktas (subordinate revenue clerks). To propagate ethical welfare, Ashoka created a brand-new cadre in his 13th regnal year: the Dhamma Mahamatras.',
          },
          {
            heading: 'Slavery & Legal Protections in the Arthashastra',
            body: 'Whereas Greek observers like Megasthenes claimed India had no slavery—because Indian domestic servitude looked milder than Greek chattel slavery—Kautilya’s Arthashastra details nine categories of dasas (slaves) and specifies clear statutory rights: slaves could own and inherit property, purchase their own freedom, and if a female slave bore a child to her master, both mother and child gained legal freedom.',
          },
        ],
        primarySource: {
          quote: 'All men are my children. Just as I desire that my children should obtain welfare and happiness both in this world and the next, the same do I desire for all men.',
          attribution: 'Ashoka, Separate Kalinga Rock Edict I (Dhauli & Jaugada)',
        },
      },
      'ai-3': {
        paragraphs: [
          'The sixth century BCE witnessed an extraordinary intellectual awakening across the Ganga valley, driven by the spread of iron plough agriculture, rising agricultural surpluses, urbanization, metallic punch-marked coins, and the emergence of prosperous trading communities (setthis). Growing dissatisfaction with expensive Vedic animal sacrifices and rigid varna hierarchies gave rise to over sixty heterodox Shramana philosophical schools, of which Buddhism and Jainism reshaped Asian civilization.',
          'Gautama Buddha (Siddhartha, born c. 563 BCE at Lumbini in the Shakya republic) renounced royal comfort at twenty-nine, attained Enlightenment (Nirvana) beneath the Bodhi tree at Bodh Gaya in Magadha, delivered his First Sermon (Dharmachakrapravartana) at Sarnath near Varanasi, and spent forty-five years teaching primarily across the kingdoms of Magadha and Kosala (Shravasti, Rajagriha, Vaishali) before his Mahaparinirvana at Kushinagar (483 BCE). His teachings centered on the Four Noble Truths (suffering, its cause in craving/tanha, its cessation, and the Noble Eightfold Path) and the Middle Way (Madhyama Pratipada). In early Buddhist art (Bharhut, Sanchi, Amaravati), the Buddha was never shown in human form; sculptors used sacred aniconic symbols—the Empty Seat for meditation, the Bodhi Tree for enlightenment, the Wheel for the First Sermon, and the Stupa for Parinirvana.',
          'Vardhamana Mahavira (the 24th Tirthankara of Jainism, succeeding the 23rd Tirthankara Parshvanatha) taught extreme non-violence (Ahimsa), truthfulness, non-stealing, non-possession, and celibacy (adding Brahmacharya to Parshvanatha’s four vows), alongside the epistemological doctrines of Anekantavada (many-sidedness of reality) and Syadvada (conditional predication). Over subsequent centuries, both traditions produced towering logicians and commentators—from Mahayana philosopher Nagarjuna (Madhyamaka Karika), his disciple Aryadeva, Buddhist logician Dignaga, and Kashmiri Vinaya scholar Sanghabhuti, to Jain literary polymaths Jinasena, Gunabhadra, Somadeva Suri, and Nayachandra Suri. Alongside these indigenous paths, South India also welcomed early global faiths: Indian tradition credits Apostle Saint Thomas with arriving on the Malabar coast in 52 CE and preaching in Tamil Nadu (Mylapore).',
        ],
        subSections: [
          {
            heading: 'Four Buddhist Councils & Sectarian Split',
            body: 'Four great councils shaped Buddhist scripture: (1) Rajagriha (483 BCE, Ajatashatru, presided by Mahakassapa) compiled Sutta and Vinaya Pitakas; (2) Vaishali (383 BCE, Kalashoka) saw the earliest split between Sthaviravadins and Mahasanghikas; (3) Pataliputra (c. 250 BCE, Ashoka, presided by Moggaliputta Tissa) codified Abhidhamma Pitaka and sent missions to Sri Lanka; (4) Kashmir (c. 72 CE, Kanishka, presided by Vasumitra & Ashvaghosha) formalized the split between Hinayana/Theravada and Mahayana (worship of Bodhisattvas and Sanskrit scriptures).',
          },
        ],
      },
      'ai-4': {
        paragraphs: [
          'Following the fragmentation of the Kushana and Satavahana powers, the Gupta dynasty (319–550 CE) inaugurated an era of political stability across North India that fostered remarkable achievements in Sanskrit literature, mathematics, astronomy, metallurgy, and stone temple architecture. Founded by Sri Gupta and elevated to imperial status by Chandragupta I (who began the Gupta Era in 319–320 CE and married the Lichchhavi princess Kumaradevi), the dynasty reached military zenith under Samudragupta (335–375 CE). His court poet Harisena inscribed the famous Prayaga Prashasti on the Allahabad Pillar, documenting Samudragupta’s policy of direct annexation in North India (Aryavarta) and tributary reinstatement in South India (Dakshinapatha, including Vishnugopa of Kanchi), earning him the epithet "Napoleon of India" from historian V. A. Smith.',
          'Samudragupta’s son Chandragupta II Vikramaditya (375–415 CE) extinguished Shaka rule in western India, bringing rich Gujarat ports like Bharuch into Gupta control and issuing fine silver coinage. During his reign, the Chinese Buddhist pilgrim Fa-hien (Faxian) spent six years in India (399–414 CE), praising the mild penal code, charitable hospitals, and prosperous Gangetic towns while candidly observing the rigid social exclusion of the Chandalas. Tradition associates Chandragupta II’s court at Ujjain with the Navaratnas (Nine Gems), including poet-dramatist Kalidasa (Abhijnanashakuntalam, Meghaduta, Raghuvamsha), lexicographer Amarasimha (Amarakosha), astronomer Varahamihira (Brihat Samhita, Panchasiddhantika), and royal physician Dhanvantari. His successor Kumaragupta I founded the renowned Nalanda Mahavihara, which grew into Asia’s premier residential university, while Skandagupta heroically repelled the fierce Huna invasions.',
          'Alongside the Gupta court, classical Indian science and drama flourished across centuries: Aryabhata (499 CE, Aryabhatiya) explained solar and lunar eclipses scientifically, calculated pi accurately, and proposed Earth’s axial rotation; Vagbhata authored the foundational Ayurvedic texts Ashtanga Samgraha and Ashtanga Hridaya; and great Sanskrit dramatists spanned pre-Gupta to post-Gupta times—from Bhasa (earliest classical playwright, Svapnavasavadattam) and Shudraka (Mrichchhakatika) to Bhavabhuti (Malatimadhava, Uttararamacharita), Vishakhadatta (Mudrarakshasa), Hastimalla, and Kshemeshvara. Recognizing exact chronological placement is vital for UPSC and TNPSC, which routinely test whether grammarian Panini (~5th c. BCE) or commentator Patanjali (2nd c. BCE, under Pushyamitra Shunga) lived in the Gupta era (neither did!).',
        ],
        subSections: [
          {
            heading: 'Economy, Land Grants & Structural Temples',
            body: 'While Gupta gold coins (Dinaras) were abundant and artistically refined, long-distance Roman trade gradually declined after the 4th century CE, leading to increasing royal reliance on tax-free land grants (Agrahara / Brahmadeya) to Brahmins and monasteries—a crucial root of Indian feudalism. Artistically, the Guptas pioneered structural stone temples (Dashavatara Temple at Deogarh, Bhitargaon brick temple), perfected the serene Sarnath Buddha style, painted the Ajanta murals, and forged the rust-resistant Mehrauli Iron Pillar.',
          },
        ],
      },
      'ai-5': {
        paragraphs: [
          'The collapse of Gupta authority in the mid-sixth century CE did not plunge India into darkness; instead, it gave rise to vigorous regional kingdoms that shaped India’s linguistic, temple, and literary cultures. In North India, Harshavardhana of Thanesar and Kanauj (606–647 CE) temporarily recreated a broad northern empire, though his southern advance across the Narmada was halted by the Chalukya emperor Pulakesin II (recorded in Ravikirti’s Aihole Inscription). Harsha’s reign is illuminated by two remarkable accounts: his court poet Banabhatta’s vivid biography Harshacharita (plus prose romance Kadambari) and the travelogue Si-Yu-Ki of Chinese scholar Hiuen Tsang (Xuanzang), who studied at Nalanda and witnessed Harsha’s quinquennial assemblies at Prayaga.',
          'Between the eighth and tenth centuries CE, the political destiny of North India revolved around the Tripartite Struggle for control of Kanauj among three major powers: the Palas of Bengal and Bihar (founded by Gopala around 750 CE; Dharmapala founded Vikramashila University), the Gurjara-Pratiharas of western India (strengthened by Nagabhata II and Mihira Bhoja, 836–885 CE), and the Rashtrakutas of the Deccan (founded by Dantidurga; Krishna I carved the monolithic Kailasa temple at Ellora). Among the Rashtrakutas, Emperor Amoghavarsha I (814–878 CE) stands out as a scholar-king who authored Kavirajamarga—the earliest surviving work on Kannada poetics—and patronized Jain scholars Jinasena (Adipurana) and Gunabhadra (Mahapurana/Uttarapurana).',
          'As the Pratihara empire dissolved in the 10th century, prominent Rajput dynasties emerged across central and western India: the Chandelas of Bundelkhand (founded by Nannuka, with Jayashakti/Jejaka giving the region the name Jejakabhukti, builders of the Khajuraho temples), the Paramaras of Malwa (famed for polymath king Bhoja of Dhara), the Solankis of Gujarat, and the Chauhans of Ajmer. In the Deccan, the Western Chalukyas of Kalyani patronized Kashmiri poet Bilhana (who composed Vikramankadevacharita for Vikramaditya VI) and jurist Vijnaneshvara (Mitakshara). Economically, early medieval merchant guilds operated across regions using credit instruments called Hundi (bills of exchange), while inscriptions like Kharavela’s Hathigumpha rock edict in Odisha remind us how epigraphy anchors regional chronology.',
        ],
      },
    },
    referenceTables: [
      {
        id: 'ai-table-harappa',
        title: 'Major Indus Valley Sites, Rivers, Excavators & Key Findings',
        caption: 'High-yield TNPSC Group I–IV & UPSC Prelims site-matching reference',
        headers: ['Site', 'River / Region', 'Key Excavator(s)', 'Signature Archaeological Findings'],
        rows: [
          ['Harappa', 'Ravi (Punjab, Pak)', 'Daya Ram Sahni (1921); M. Wheeler (1946)', 'Six granaries in a row, coffin burials, workmen’s quarters, stone male torso'],
          ['Mohenjo-daro', 'Indus (Sindh, Pak)', 'R. D. Banerji (1922); John Marshall', 'Great Bath, Great Granary, Bronze Dancing Girl, Pashupati seal, Bearded Priest'],
          ['Lothal', 'Bhogava (Gujarat)', 'S. R. Rao (1954)', 'Brick-lined tidal dockyard, bead factory, rice husk, double burial, Persian Gulf seal'],
          ['Dholavira', 'Kutch (Gujarat)', 'R. S. Bisht (1990)', '3-tier city plan (Citadel, Middle, Lower), giant water reservoirs, 10-sign inscription board'],
          ['Chanhudaro', 'Indus (Sindh, Pak)', 'N. G. Majumdar (1931)', 'Only major Harappan city without a citadel; bead-making & shell craft hub'],
          ['Kalibangan', 'Ghaggar (Rajasthan)', 'A. Ghosh / B. B. Lal', 'Earliest ploughed agricultural field, fire altars, mud-brick fortifications'],
          ['Banawali / Mitathal', 'Haryana', 'R. S. Bisht / Suraj Bhan', 'Radial streets, barley grains, terracotta plough model (Banawali); late Harappan phase'],
        ],
      },
      {
        id: 'ai-table-ashoka',
        title: 'Key Ashokan Rock Edicts & Mauryan Administrative Officers',
        caption: 'Exact edict numbers and officer roles repeatedly tested in UPSC & TNPSC',
        headers: ['Edict / Cadre', 'Location / Role', 'Core Exam Content'],
        rows: [
          ['Major Rock Edict II', 'Girnar, Kalsi, Dhauli, Erragudi', 'Mentions South Indian neighbours: Cholas, Pandyas, Satyaputras (Adiyaman), Keralaputras; medical care for humans & animals'],
          ['Major Rock Edict XII', 'All major rock sites', 'Plea for religious tolerance & restraint of speech; honouring other sects honours one’s own'],
          ['Major Rock Edict XIII', 'Shahbazgarhi, Mansehra, Kalsi, Erragudi', 'Kalinga War remorse (261 BCE); shift from Bherighosha to Dhammaghosha; lists Hellenistic kings'],
          ['Kanaganahalli Relief', 'Kalaburagi, Karnataka', 'Unique limestone portrait relief inscribed "Ranyo Ashoka" (King Ashoka)'],
          ['Pradeshikas / Rajukas / Yuktas', 'Provincial & District Officers', 'Pradeshikas (district inspection), Rajukas (rural land survey & justice), Yuktas (subordinate revenue)'],
          ['Dhamma Mahamatras', 'Special Welfare Cadre', 'Created in Ashoka’s 13th regnal year to promote welfare, charity, and sectarian harmony'],
        ],
      },
      {
        id: 'ai-table-scholars',
        title: 'Classical Indian Scholars, Patrons & Landmark Texts',
        caption: 'Prevent chronological mix-ups across Shunga, Gupta, Harsha, and Rashtrakuta courts',
        headers: ['Author / Scholar', 'Era / Patron', 'Key Work(s) & Field'],
        rows: [
          ['Panini', 'c. 5th c. BCE (Pre-Mauryan)', 'Ashtadhyayi (Foundational Sanskrit grammar — NOT contemporary of Pushyamitra Shunga)'],
          ['Patanjali', '2nd c. BCE (Pushyamitra Shunga)', 'Mahabhashya (Commentary on Panini) & Yoga Sutras'],
          ['Bhasa', 'Early Classical (~2nd–3rd c. CE)', 'Svapnavasavadattam, Pratijna-Yaugandharayana (13 Sanskrit plays)'],
          ['Kalidasa & Amarasimha', 'Chandragupta II (Gupta)', 'Abhijnanashakuntalam, Meghaduta (Kalidasa); Amarakosha lexicon (Amarasimha)'],
          ['Varahamihira & Vagbhata', 'Gupta / Post-Gupta (6th c. CE)', 'Brihat Samhita, Panchasiddhantika (Astronomy); Ashtanga Samgraha & Hridaya (Ayurveda)'],
          ['Banabhatta', 'Harshavardhana (7th c. CE)', 'Harshacharita (royal biography) & Kadambari (Sanskrit prose romance)'],
          ['Amoghavarsha I, Jinasena, Gunabhadra', 'Rashtrakuta Court (9th c. CE)', 'Kavirajamarga (Kannada poetics), Adipurana & Mahapurana (Jain epics)'],
        ],
      },
    ],
    glossary: [
      { term: 'Stratigraphy', meaning: 'Scientific archaeological method (introduced in India by Mortimer Wheeler) of reading soil layers from bottom (oldest) to top (newest) to establish accurate chronology.' },
      { term: 'Aniconic Art', meaning: 'Early Buddhist sculptural convention representing the Buddha indirectly through symbols (Empty Seat, Bodhi Tree, Wheel, Stupa) rather than human form.' },
      { term: 'Bherighosha vs Dhammaghosha', meaning: 'Ashoka’s historic shift from the "sound of war drums" (military conquest) to the "sound of Dhamma" (ethical and cultural persuasion).' },
      { term: 'Prashasti', meaning: 'A royal eulogy inscribed on stone or copper (such as Harisena’s Allahabad Pillar Inscription for Samudragupta) praising a ruler’s genealogy and conquests.' },
      { term: 'Agrahara / Brahmadeya', meaning: 'Tax-free villages or agricultural lands granted by kings to Brahmins or learned institutions, expanding agrarian settlement and early medieval feudal ties.' },
      { term: 'Hundi', meaning: 'An indigenous negotiable credit note or bill of exchange used by Indian merchant guilds from the post-Harsha era onward to transfer funds safely across cities.' },
    ],
  },

  'tamil-history': {
    moduleId: 'tamil-history',
    chapterIntroduction:
      'Tamilakam—the ancient cultural region stretching from Venkatam (Tirupati) in the north to Kanyakumari in the south—developed one of the longest continuous historical and epigraphic traditions in the world. From the heroic Sangam age of the Muvendar (Cheras, Cholas, and Pandyas) and thriving Indo-Roman maritime trade through the artistic revolution of the Pallavas, the administrative genius and maritime empire of the Imperial Cholas, and the cultural synthesis of the Thanjavur Nayaks and Marathas, this chapter covers TNPSC Unit VIII and UPSC GS I end-to-end.',
    learningObjectives: [
      'Identify the capitals, ports, royal emblems, and notable rulers of the Sangam Cheras, Cholas, Pandyas, and Velir chieftains like Adiyaman and Pari.',
      'Explain the five ecological landscapes (Aintinai) of Sangam society and Tamilakam’s booming maritime trade with Rome.',
      'Trace the four phases of Pallava architecture from Mahendravarman I’s rock-cut caves to Rajasimha’s structural Kailasanatha and Shore temples.',
      'Analyze Imperial Chola local self-government (Uttaramerur Kudavolai elections), temple patronage, and Rajendra I’s Southeast Asian naval expeditions.',
      'Summarize the post-Vijayanagara transition under the Thanjavur Nayaks (Sevappa, Achutappa, Raghunatha) and Thanjavur Marathas (Serfoji II).',
    ],
    estimatedMinutes: 25,
    lessonProse: {
      'th-1': {
        paragraphs: [
          'The Sangam Age (c. 300 BCE – 300 CE) takes its name from the legendary academies (Muchchangam) of Tamil poets patronized by the Pandya kings at Madurai. Historians reconstruct this period by cross-checking three rich streams of evidence: Sangam poetry (Ettuthogai and Pattuppattu), Tamil-Brahmi rock-shelter inscriptions (Mangulam, Jambai, Pugalur), and foreign classical accounts such as the Periplus of the Erythraean Sea, Ptolemy’s Geography, and Pliny the Elder’s Natural History—alongside archaeological excavations at Arikamedu, Kodumanal, and Keeladi.',
          'Politically, Tamilakam was dominated by the Muvendar ("Three Crowned Kings"): the Cheras of the western coast (capital Vanchi/Karur, port Muziris/Musiri and Tondi, bow-and-arrow emblem), the Cholas of the Kaveri delta (inland capital Uraiyur, coastal port Puhar/Kaveripoompattinam, tiger emblem), and the Pandyas of the Vaigai-Tamirabarani basin (capital Madurai, pearl-fishing port Korkai, carp/fish emblem). Alongside them ruled independent hill chieftains known as the Velir—including the celebrated Seven Last Patrons (Kadai Ezhu Vallalgal) such as Pari of Parambu Nadu and Adiyaman Neduman Anji of Tagadur (Dharmapuri). The Tamil-Brahmi inscription at Jambai confirms that the "Satyaputra" named alongside Cholas, Pandyas, and Keralaputras in Ashoka’s Major Rock Edict II was none other than Adiyaman!',
          'Each Sangam dynasty produced legendary figures tested heavily in exams. Among the Cheras, Udiyanjeral was the earliest known ruler, Imayavaramban Neduncheralathan claimed victories up to the Himalayas, Cheran Senguttuvan launched a northern expedition to fetch stone for the Pattini (Kannagi) shrine, and Perum Cheral Irumporai was a major Irumporai Chera ruler (frequently placed as an odd-one-out trap among Sangam Cholas!). Among the Cholas, Karikala Chola won the decisive Battle of Venni against a Chera-Pandya confederacy, cleared forests for agriculture, and built the Kallanai (Grand Anicut) across the Kaveri, while Ilamcetcenni, Perunarkilli (who performed the Rajasuya sacrifice), and Kochchenganan (builder of 70 Shaiva Mada temples) were notable kings. Among the Pandyas, Talaiyalanganathu Cheruvendra Nedunjeliyan defeated the rival alliance as a youth.',
        ],
        subSections: [
          {
            heading: 'Aintinai (Five-Fold Landscape) & Indo-Roman Trade',
            body: 'Sangam society organized life organically across five ecological zones (Tinai): Kurinji (hills — hunting, honey, deity Seyon/Murugan), Mullai (forest/pastoral — herding, deity Mayon), Marutham (fertile river plains — plough agriculture, deity Vendan/Indra), Neithal (coastal — fishing & salt-making, deity Varunan), and Palai (arid tracts — deity Korravai). Coastal ports like Musiri, Korkai, and Arikamedu exported black pepper ("Yavanapriya"), fine textiles, pearls, beryl gems from Kodumanal, and ivory to Rome, receiving huge inflows of Roman gold aurei—a drain of bullion that Pliny the Elder famously lamented in Natural History.',
          },
        ],
        primarySource: {
          quote: 'Every town is our hometown; every person is our kin.',
          attribution: 'Kaniyan Pungundranar, Purananuru 192 (Sangam Tamil classic)',
        },
      },
      'th-2': {
        paragraphs: [
          'Between the late third and sixth centuries CE, Tamilakam passed through the little-known Kalabhra interregnum—traditionally portrayed as an upheaval by orthodox texts, yet actually a fertile era for Jain and Buddhist scholarship during which the Jain monk Vajranandi founded the Dravida Sangha at Madurai in 470 CE and several Pathinenkilkanakku moral works were composed. In the late sixth century (c. 575 CE), Simhavishnu ended Kalabhra rule in Tondaimandalam and established the Imperial Pallava dynasty with Kanchipuram as its capital, inaugurating three centuries of extraordinary architectural and cultural creativity.',
          'Simhavishnu’s son Mahendravarman I (600–630 CE) was a genuine Renaissance monarch—dramatist, musician, painter, and builder. Originally a Jain, he embraced Shaivism under the saint Appar (Thirunavukkarasar). He pioneered stone rock-cut cave temples in Tamil Nadu (recording at Mandagapattu his pride in creating a shrine for Brahma, Ishvara, and Vishnu "without brick, timber, metal, or mortar"), authored the satirical Sanskrit play Mattavilasa Prahasana, earned evocative titles like Vichitrachitta ("curious-minded"), Chitrakarapuli ("tiger among painters"), and Sankirnajati (for musical rhythm), and is linked to the famous Kudumiyanmalai music inscription crediting guru Rudracharya. Though Chalukya king Pulakesin II invaded Pallava territory during his reign, Mahendravarman’s son Narasimhavarman I (630–668 CE, titled Mamalla—"Great Wrestler") avenged the defeat by storming the Chalukya capital Vatapi (Badami) in 642 CE, earning the title Vatapikondan, welcoming Hiuen Tsang to Kanchipuram, and carving the monolithic Pancha Rathas and Arjuna’s Penance bas-relief at Mamallapuram.',
          'The next leap in Dravidian temple architecture came under Narasimhavarman II, better known as Rajasimha (700–728 CE). Moving beyond rock-cut caves and monolithic boulders, Rajasimha erected freestanding structural stone temples: the twin-towered Shore Temple overlooking the Bay of Bengal at Mamallapuram and the exquisite sandstone Kailasanatha Temple at Kanchipuram—the direct inspiration for later Chola grandeur. Rajasimha also dispatched embassies to Tang China and patronized the celebrated Sanskrit rhetorician Dandin (Kavyadarsha, Dashakumaracharita). Later Pallava rulers like Nandivarman II (Vaikunta Perumal Temple) and Nandivarman III sustained Tamil and Sanskrit learning until Aparajita Pallava fell to Chola king Aditya I around 897 CE.',
        ],
      },
      'th-3': {
        paragraphs: [
          'Revived in 850 CE by Vijayalaya Chola (who captured Thanjavur from the Muttaraiyars), the Imperial Cholas built the most enduring and sophisticated empire in South Indian history (850–1279 CE). Vijayalaya’s son Aditya I defeated the Pallavas to annex Tondaimandalam, and Aditya’s son Parantaka I (907–955 CE) conquered Pandya Madurai—taking the title "Madurai Kondan"—gilded the Chidambaram Nataraja temple roof (Ponnambalam) with gold, and issued the celebrated Uttaramerur inscriptions (919 and 921 CE). Though Rashtrakuta king Krishna III temporarily checked Chola power at the Battle of Takkolam (949 CE), the empire soared to global prominence under Rajaraja I and his son Rajendra I.',
          'Rajaraja Chola I (985–1014 CE) reorganized the empire through systematic land revenue surveys, centralized auditing, and disciplined naval power, conquering northern Sri Lanka (Anuradhapura/Polonnaruwa), the Chera navy at Kandalur Salai, and the Maldives. At Thanjavur, he completed the monumental granite Brihadeeswarar Temple (Rajarajeswaram) in 1010 CE—its 66-metre hollow vimana, Chola frescoes, and hundreds of administrative inscriptions turning the temple into the economic, banking, and artistic heart of the empire. Culturally, Rajaraja initiated the recovery of lost Shaiva Thevaram hymns with Nambiyandar Nambi and even granted revenue from Anaimangalam village to the Buddhist Chudamani Vihara built at Nagapattinam by the Sailendra king of Srivijaya.',
          'His son Rajendra Chola I (1014–1044 CE) expanded Chola horizons even further. Leading a victorious northern expedition up to the river Ganga (defeating Pala king Mahipala), he assumed the title Gangaikondan and founded a new capital, Gangaikonda Cholapuram, complete with its own majestic temple and massive irrigation reservoir (Cholagangam). Even more remarkably, in 1025 CE Rajendra dispatched a blue-water Chola fleet across the Bay of Bengal against the maritime empire of Srivijaya (Sumatra and the Malay Peninsula), capturing Kadaram (Kedah) to earn the title Kadaram Kondan and protect Tamil merchant guilds like the Ainnurruvar and Manigramam trading with Song China.',
        ],
        subSections: [
          {
            heading: 'Chola Local Self-Government: The Uttaramerur Kudavolai System',
            body: 'Parantaka I’s two stone inscriptions at Uttaramerur (Kanchipuram district) provide the clearest textbook blueprint of medieval Indian grassroots democracy. A Brahmin village assembly (Sabha; non-Brahmin villages had an Ur, merchant towns a Nagaram) divided the village into 30 wards (Kudumbu). Candidates had to own taxable land, possess a home on their own plot, be aged 35 to 70, know Vedic/administrative texts, and hold an unblemished record (anyone who failed to submit accounts, or their relatives, was permanently disqualified). Eligible names were written on palm-leaf tickets (Olai), placed in a pot (Kudam), and drawn by a young boy to form specialized committees (Variyams) for irrigation tanks (Eri Variyam), gardens (Thotta Variyam), and gold/finance (Pon Variyam).',
          },
        ],
        primarySource: {
          quote: 'He who has been on any of the committees and has not submitted his accounts, together with all his relations, shall never have his name written on a pot-ticket for election.',
          attribution: 'Uttaramerur Kudavolai Stone Inscription of Parantaka Chola I (921 CE)',
        },
      },
      'th-4': {
        paragraphs: [
          'After the twilight of the Imperial Cholas and Pandyas in the 14th century, Tamil Nadu came under the protective umbrella of the Vijayanagara Empire, which governed distant Tamil provinces through military governors called Nayaks (Nayankara system). Following the catastrophic defeat of Vijayanagara at the Battle of Talikota (Rakshasa-Tangadi) in 1565, the three great Tamil Nayak dynasties—at Madurai (founded by Viswanatha Nayak, 1529), Thanjavur (founded by Sevappa Nayak, 1532), and Gingee—emerged as virtually autonomous cultural powerhouses.',
          'In Thanjavur, Sevappa Nayak established orderly irrigation and temple endowments, while his son and co-ruler Achutappa Nayak (1560–1614) navigated the turbulent decades around and after the Battle of Talikota (1565), generously funding the gopurams and renovations of Srirangam and Rameswaram temples and supporting Vaishnava and Shaiva institutions. The zenith of Thanjavur Nayak culture arrived under Raghunatha Nayak (1600–1634), a gifted scholar and veena maestro whose court minister Govinda Dikshita and his son Venkatamakhin (author of Chaturdandi Prakashika, codifying the 72 Melakarta raga system) laid the theoretical foundations of modern Carnatic music.',
          'In 1676, Venkoji (Ekoji), half-brother of Chhatrapati Shivaji, established the Thanjavur Maratha kingdom after intervening in a Nayak succession crisis. Its most celebrated monarch, Raja Serfoji II (1798–1832), transformed Thanjavur into a beacon of early modern learning—massively expanding the Saraswathi Mahal Library with tens of thousands of Sanskrit, Tamil, Marathi, Telugu, and European manuscripts, setting up a Devanagari printing press, and founding the Dhanvantari Mahal medical research centre combining Siddha, Ayurveda, Unani, and Western medicine.',
        ],
      },
    },
    referenceTables: [
      {
        id: 'th-table-muvendar',
        title: 'Sangam Age Muvendar (Three Crowned Kingdoms) At a Glance',
        caption: 'Standard Samacheer Kalvi & TNPSC Unit VIII quick comparison chart',
        headers: ['Dynasty', 'Inland Capital', 'Major Port(s)', 'Royal Emblem & Flower', 'Notable Rulers'],
        rows: [
          ['Chera', 'Vanchi / Karur', 'Musiri (Muziris), Tondi', 'Bow & Arrow · Palmyra flower', 'Udiyanjeral, Neduncheralathan, Senguttuvan, Perum Cheral Irumporai'],
          ['Chola', 'Uraiyur', 'Puhar (Kaveripoompattinam)', 'Tiger · Fig (Atthi) flower', 'Ilamcetcenni, Karikala Chola, Perunarkilli, Kochchenganan'],
          ['Pandya', 'Madurai', 'Korkai (pearls)', 'Carp / Fish · Neem (Margosa) flower', 'Nedunjeliyan (Talaiyalanganam), Mudukudumi Peruvaludi'],
        ],
      },
      {
        id: 'th-table-pallava-chola',
        title: 'Pallava & Imperial Chola Architectural and Royal Milestones',
        caption: 'Distinguish exact rulers, titles (Birudas), and monuments without confusion',
        headers: ['Ruler (Dynasty)', 'Period', 'Famous Titles (Birudas)', 'Key Monuments & Contributions'],
        rows: [
          ['Mahendravarman I (Pallava)', '600–630 CE', 'Mattavilasa, Vichitrachitta, Chitrakarapuli', 'Rock-cut cave temples (Mandagapattu); Mattavilasa Prahasana; Kudumiyanmalai music'],
          ['Narasimhavarman I (Pallava)', '630–668 CE', 'Mamalla, Vatapikondan', 'Defeated Pulakesin II (642); Monolithic Pancha Rathas at Mamallapuram'],
          ['Narasimhavarman II (Pallava)', '700–728 CE', 'Rajasimha, Agamapriya', 'Structural Shore Temple (Mamallapuram) & Kailasanatha Temple (Kanchi)'],
          ['Parantaka I (Chola)', '907–955 CE', 'Madurai Kondan, Pon Veindha Cholan', 'Gilded Chidambaram Nataraja roof; Uttaramerur Kudavolai inscriptions'],
          ['Rajaraja Chola I (Chola)', '985–1014 CE', 'Mummudi Chola, Shivapadasekhara', 'Brihadeeswarar Temple (Thanjavur, 1010); land survey; recovered Thevaram'],
          ['Rajendra Chola I (Chola)', '1014–1044 CE', 'Gangaikondan, Kadaram Kondan, Pandita Cholan', 'Gangaikonda Cholapuram; 1025 CE Srivijaya naval expedition'],
        ],
      },
    ],
    glossary: [
      { term: 'Muvendar & Velir', meaning: 'Muvendar refers to the Three Crowned Kings (Chera, Chola, Pandya) of Sangam Tamilakam; Velir were autonomous regional chieftains such as Pari, Adiyaman, and Pekan.' },
      { term: 'Aintinai', meaning: 'The five eco-cultural landscapes of Sangam Tamil poetry (Kurinji, Mullai, Marutham, Neithal, Palai), each with distinct occupations, deities, and poetic moods.' },
      { term: 'Kudavolai System', meaning: 'The Chola village election system recorded at Uttaramerur in which qualified ward candidates’ palm-leaf ballots (Olai) were drawn from a pot (Kudam) to staff governance committees (Variyams).' },
      { term: 'Sabha, Ur & Nagaram', meaning: 'The three tiers of Chola local assemblies: Sabha (Brahmin Brahmadeya villages), Ur (general peasant villages), and Nagaram (merchant and commercial towns).' },
      { term: 'Mandalam, Valanadu & Nadu', meaning: 'The hierarchical administrative divisions of the Chola Empire: Empire → Mandalam (Province) → Valanadu (District) → Nadu (Sub-district) → Village.' },
      { term: 'Dravida Sangha', meaning: 'The influential Jain monastic and Tamil literary academy established at Madurai in 470 CE by Vajranandi.' },
    ],
  },

  'tamil-literature': {
    moduleId: 'tamil-literature',
    chapterIntroduction:
      'Tamil is one of the world’s longest-surviving classical languages, possessing an unbroken two-millennium literary treasury. For TNPSC Group I, II, IIA, IIIA, and IV exams (Unit VIII), mastery of Tamil literature is decisive—especially Thiruvalluvar’s Tirukkural (a constant source of direct interpretation, metaphor, and statecraft questions), Tolkappiyam, the Pathinenkilkanakku moral anthologies, the Shaiva Tirumurai and Vaishnava Bhakti canons, medieval court epics, and the modern Tamil Renaissance led by U. V. Swaminatha Iyer, Caldwell, Maraimalai Adigal, and Sahitya Akademi laureates.',
    learningObjectives: [
      'Master the structure (3 divisions, 133 chapters, 1,330 couplets) and core ethical/political themes of Tirukkural frequently tested in TNPSC exams.',
      'Differentiate the Five Great Epics (Aimperunkappiyam), Sangam anthologies (Pathinenmelkanakku), and Post-Sangam moral texts (Pathinenkilkanakku).',
      'Trace the Bhakti revival of the 63 Nayanmars (12 Tirumurai) and 12 Alwars (Nalayira Divya Prabandham) alongside Chola court masters like Kambar and Sekkilar.',
      'Explain how colonial scholars (Caldwell, G. U. Pope, Ziegenbalg) and Tamil revivalists (U.V.S., Parithimar Kalaignar, Maraimalai Adigal) proved Tamil’s independent classical status.',
    ],
    estimatedMinutes: 26,
    lessonProse: {
      'tl-1': {
        paragraphs: [
          'Composed by Thiruvalluvar (traditionally placed around the 1st century BCE to early CE), the Tirukkural is hailed as the "Ulagappothumarai" (Universal Veda) because it speaks to human ethics, civic governance, and emotional life without invoking any sectarian deity or caste hierarchy. Architecturally, it is a masterpiece of mathematical precision: 1,330 two-line Kural Venba couplets arranged into 133 Adhikarams (chapters of 10 couplets each) across three grand books—Arathuppal (Virtue: 38 chapters), Porutpal (Polity, Wealth & Statecraft: 70 chapters), and Kamathuppal/Inbathuppal (Love: 25 chapters).',
          'Because TNPSC Group I–IV papers dedicate multiple questions every year to Tirukkural’s exact imagery and administrative wisdom, students must read beyond rote translation to grasp its underlying logic. In Arathuppal, Thiruvalluvar defines Anbu (love) as the very life-force within the body ("Anbin vazhiyathu uyirnilai") and teaches that true education (Kalvi) is the only imperishable wealth, likening uneducated people to barren land or beings with two sores instead of eyes. In Porutpal—which makes up more than half the text—Thiruvalluvar constructs a complete theory of the welfare state: a true kingdom (Nadu) requires freedom from famine, epidemic, and destructive foes; a ruler must possess accessibility, wise counsel, courage, justice (Sengonmai), and fiscal prudence; and wealth earned through compassion and ethics (Arul) alone endures.',
          'Tirukkural’s international stature is equally celebrated in exam questions. Missionary-scholar Rev. G. U. Pope translated the entire Tirukkural into English in 1886, calling Thiruvalluvar the "Bard of Universal Man"; German Nobel laureate Albert Schweitzer praised it as containing hardly any rival in world literature for its lofty ethical wisdom; and Mahatma Gandhi—who learned Tamil specifically to read the Kural in the original—described it as a textbook of indispensable authority on moral life. Remember also the classic Sangam praise anthology Thiruvalluva Malai, which collects poetic tributes to the Kural.',
        ],
        subSections: [
          {
            heading: 'Six High-Yield Tirukkural Themes Tested in TNPSC',
            body: '1. Virtue & Truthfulness (Vaimai): Speaking words free of even the slightest harm to others. 2. Effort & Fate (Oozh vs Muyarchi): Even destiny retreats before tireless, unyielding effort. 3. Friendship (Natpu): True friendship rushes to help like a hand instantly catching a slipping garment. 4. Governance (Arasiyal): A king who listens to bitter honest criticism thrives; tyranny destroys a realm faster than an enemy army. 5. Economic Equality & Agriculture (Uzhavu): Farmers are the linchpin of the world’s axle—all others live by following the plough. 6. Social Equality: "Pirappokkum ella uyirkkum"—all human beings are equal by birth; distinction arises solely from the quality of one’s deeds.',
          },
        ],
        primarySource: {
          quote: 'Pirappokkum ella uyirkkum sirappovvaa seithozhil vetrumaiyaan. (All lives are equal at birth; differences arise only from the work they do.)',
          attribution: 'Thiruvalluvar, Tirukkural (Kural 972)',
        },
      },
      'tl-2': {
        paragraphs: [
          'The bedrock of Tamil linguistic and literary tradition is Tolkappiyam, authored by Tolkappiyar (the oldest extant Tamil work). Organized into three sections—Eluttatikaram (phonology/orthography), Collatikaram (morphology/syntax), and Porulatikaram (poetics, Akam inner love, and Puram outer heroism/society)—Tolkappiyam proves that Tamil already possessed a mature grammatical and poetic canon centuries before the Common Era. Classical Sangam literature itself is known as Pathinenmelkanakku (Eighteen Major Works), comprising Ettuthogai (Eight Anthologies such as Purananuru, Akananuru, Kurunthogai, Natrinai, Paripadal, Kalithogai, Ainkurunuru, Patirruppattu) and Pattuppattu (Ten Idylls such as Tirumurugarruppadai, Madurai Kanchi, Pattinappalai, and Malaipadukadam).',
          'Following the Sangam period emerged the Pathinenkilkanakku (Eighteen Minor/Post-Sangam Works), predominantly ethical and didactic in tone—most likely reflecting the strong Jain and Buddhist moral currents of the 3rd–6th centuries CE. Alongside Tirukkural, this corpus includes Naladiyar (400 moral quatrains composed by Jain ascetics—honoured alongside the Kural in the saying "Aalum Velum Pallukkuruthi, Nalum Irandum Sollukkuruthi"), Nanmanikadigai (Vilambi Naganar), Inna Narpathu (Kapilar), Iniyavai Narpathu (Pootham Chendanar), Sirupanchamulam (Kariyasan), Eladi (Kanimedhaviyar), Pazhamozhi Nanuru (Munrurai Araiyanar), and Tirikadugam (Nallathanar).',
          'Parallel to the moral texts blossomed Tamil’s twin narrative epics and the Five Great Epics (Aimperunkappiyam): Silappadikaram (composed by Chera prince Ilango Adigal, dramatizing Kannagi’s righteous fury against unjust Pandya rule and celebrating the Kaveri, Vaigai, and western hills), Manimekalai (Buddhist sequel by Kulavanigan Seethalai Sattanar focusing on compassion, hunger eradication, and philosophical debate), Civaka Cintamani (Jain epic by Tirutakkatevar), Valayapathi (Jain), and Kundalakesi (Buddhist). Understanding which epic belongs to which religious tradition—and which moral work pairs with which author—solves dozens of TNPSC questions effortlessly.',
        ],
      },
      'tl-3': {
        paragraphs: [
          'Between the sixth and tenth centuries CE, Tamil Nadu became the birthplace of India’s Bhakti Movement—a passionate, vernacular, egalitarian devotional wave that later swept across Karnataka, Maharashtra, and North India. Using melodious Tamil hymns rather than elitist Sanskrit rituals, two groups of poet-saints transformed temple worship: the 63 Shaiva Nayanmars (led by the four Samayacharyas—Thirugnanasambandar, Thirunavukkarasar/Appar, Sundarar, and Manikkavacakar) and the 12 Vaishnava Alwars (including Poygai, Bhoothath, Pey, Periyalwar, his daughter Andal—the only woman Alwar, author of Thiruppavai—Thirumangai Alwar, and Nammalwar).',
          'During the Imperial Chola era, these ecstatic hymns were canonized into enduring scriptural libraries. Under Rajaraja Chola I’s patronage, Nambiyandar Nambi compiled the Shaiva hymns into the Tirumurai (Books 1–7 form the Thevaram of Sambandar, Appar, and Sundarar; Book 8 is Manikkavacakar’s Tiruvacakam; Book 10 is Thirumular’s yogic classic Thirumandiram). Later, under Kulottunga Chola II, minister-poet Sekkilar composed the Periya Puranam (Thiruthondar Puranam), which became the 12th Tirumurai and chronicled the lives of all 63 Nayanmars. On the Vaishnava side, Acharya Nathamuni (9th–10th c. CE) recovered and compiled the 4,000 hymns of the 12 Alwars into the Nalayira Divya Prabandham, establishing the foundation for Ramanuja’s Vishishtadvaita philosophy.',
          'The Chola court also presided over a golden age of epic and martial poetry. Kambar ("Kavi Chakravarthy"), patronized by Sadaiyappa Vallal, composed the majestic Kamba Ramayanam (Ramavataram), seamlessly weaving Tamil ethics and landscape into the Ramayana story. Jayankondar celebrated Kulottunga Chola I’s Kalinga victory in the earliest Parani war-poem, Kalingattupparani, while Ottakoothar served three successive Chola monarchs (Vikrama, Kulottunga II, Rajaraja II) with his Moovar Ula and Takkayagapparani. Equally beloved across all classes was the poetess Avvaiyar, whose crisp ethical primers Aathichoodi and Konrai Vendhan are still memorized by children across Tamil Nadu.',
        ],
        primarySource: {
          quote: 'We are subjects of no earthly king; we fear not death, nor shall we bow before tyranny.',
          attribution: 'Thirunavukkarasar (Appar), Thevaram (6th Tirumurai, 7th century CE)',
        },
      },
      'tl-4': {
        paragraphs: [
          'In the 18th and 19th centuries, the arrival of printing presses, missionary philologists, and dedicated Tamil manuscript-hunters sparked the Tamil Renaissance—rediscovering lost Sangam palm-leaf classics and establishing Tamil’s antiquity before modern linguistics. Early European pioneers played a pivotal catalyst role: Bartholomaeus Ziegenbalg set up India’s first Tamil printing press at Tranquebar (Tharangambadi) in 1712; Italian Jesuit Constanzo Beschi (Veeramamunivar) authored the epic Thembavani, the first Tamil dictionary Chaturagarathi, and reformed Tamil script; Bishop Robert Caldwell published his groundbreaking A Comparative Grammar of the Dravidian or South-Indian Family of Languages (1856), scientifically proving that Tamil and Dravidian languages form an independent linguistic family distinct from Sanskrit; and Rev. G. U. Pope translated Tirukkural, Naladiyar, and Tiruvacakam into English.',
          'The greatest rescue mission in Tamil literary history was carried out by Tamil scholars themselves. C. W. Damodaram Pillai (from Jaffna) pioneered critical print editions of Tolkappiyam and Kalithogai, while Mahamahopadhyaya Dr. U. V. Swaminatha Iyer ("Tamil Thatha"—Grandfather of Tamil) travelled tirelessly on foot and bullock-cart from village to village rescuing crumbling palm-leaf manuscripts, publishing the first printed editions of Civaka Cintamani (1887), Pattuppattu (1889), Silappadikaram (1892), Purananuru (1894), and Manimekalai (1898). Alongside manuscript recovery, Parithimar Kalaignar (V. G. Suryanarayana Sastri) first argued formally that Tamil is a Classical Language (Semmozhi), Manonmaniam Sundaranar wrote the iconic Tamil invocation "Neerarum Kadaludutha" (Tamil Thai Vazhthu), and Maraimalai Adigal (Swami Vedachalam) launched the Pure Tamil Movement (Tanittamil Iyakkam, 1916) alongside his daughter T. Neelambikai Ammaiyar.',
          'In the 20th century, Tamil prose, journalism, and poetry entered modern democratic life. Mahakavi Subramania Bharati liberated Tamil verse from rigid courtly metres into blazing songs of freedom, women’s liberation, and anti-caste unity; Bharathidasan ("Puratchi Kavingnar") carried the rationalist Dravidian torch in Pandiyan Parisu and Kudumba Vilakku; and modern Tamil fiction flourished through Kalki Krishnamurthy (Ponniyin Selvan, Sivagamiyin Sabatham, Alai Osai), Pudhumaipithan, Akilan (Chithirappavai — Jnanpith), Jayakanthan (Jnanpith), and Sahitya Akademi winners such as Ki. Rajanarayanan (Gopallapurathu Makkal), Ashokamitran, Su. Venkatesan (Kaval Kottam), and Cho. Dharman (Sool). In 2004, the Government of India officially recognized Tamil as India’s first Classical Language.',
        ],
      },
    },
    referenceTables: [
      {
        id: 'tl-table-classics',
        title: 'Pillars of Classical & Medieval Tamil Literature',
        caption: 'Essential work-to-author and era reference for TNPSC Unit VIII',
        headers: ['Category', 'Key Works', 'Author(s)', 'Core Theme / Tradition'],
        rows: [
          ['Grammar & Sangam', 'Tolkappiyam; Ettuthogai (8); Pattuppattu (10)', 'Tolkappiyar; 473 Sangam poets (Kapilar, Avvaiyar, Paranar, etc.)', 'Akam (love) & Puram (heroism, polity, generosity)'],
          ['Pathinenkilkanakku (18)', 'Tirukkural, Naladiyar, Sirupanchamulam, Eladi, Tirikadugam', 'Thiruvalluvar, Jain ascetics, Kariyasan, Kanimedhaviyar, Nallathanar', 'Universal ethics, statecraft, medicinal metaphors for moral conduct'],
          ['Five Great Epics', 'Silappadikaram, Manimekalai, Civaka Cintamani, Valayapathi, Kundalakesi', 'Ilango Adigal, Seethalai Sattanar, Tirutakkatevar', 'Justice, Buddhist compassion, Jain renunciation & Tamil society'],
          ['Bhakti Canons', '12 Tirumurai (Thevaram, Tiruvacakam, Periya Puranam); Nalayira Divya Prabandham', 'Nambiyandar Nambi, Sekkilar, Nathamuni (compilers); 63 Nayanmars & 12 Alwars', 'Vernacular Shaiva & Vaishnava devotion sweeping South India'],
          ['Chola Court Works', 'Kamba Ramayanam, Kalingattupparani, Moovar Ula', 'Kambar, Jayankondar, Ottakoothar', 'Epic storytelling, martial Parani & royal panegyric'],
        ],
      },
      {
        id: 'tl-table-renaissance',
        title: 'Tamil Renaissance Pioneers & Institutional Milestones',
        caption: 'Frequently tested biographies, publications, and honorific titles',
        headers: ['Scholar / Pioneer', 'Title / Role', 'Landmark Contribution'],
        rows: [
          ['Robert Caldwell', 'Linguist & Bishop', 'A Comparative Grammar of Dravidian Languages (1856) — established independent Dravidian family'],
          ['G. U. Pope', 'Missionary Scholar', 'Translated Tirukkural (1886), Naladiyar & Tiruvacakam into English; epitaph "Here lies a student of Tamil"'],
          ['U. V. Swaminatha Iyer', 'Tamil Thatha', 'Rescued & printed Sangam classics (Purananuru, Pattuppattu, Silappadikaram, Manimekalai, Civaka Cintamani)'],
          ['Parithimar Kalaignar', 'Suryanarayana Sastri', 'First scholar to formally demand Classical Language (Semmozhi) status for Tamil'],
          ['Maraimalai Adigal', 'Father of Tanittamil', 'Founded Pure Tamil Movement (1916); authored Jnana Sagaram & Mullai Pattu research'],
          ['Manonmaniam Sundaranar', 'Poet & Philosopher', 'Wrote verse play Manonmaniam (1891) containing Tamil Thai Vazhthu'],
        ],
      },
    ],
    glossary: [
      { term: 'Akam & Puram', meaning: 'The two overarching genres of Sangam poetry: Akam deals with inner emotional life and love (never naming real individuals), while Puram celebrates public life, kingship, war, ethics, and philanthropy.' },
      { term: 'Pathinenmelkanakku vs Pathinenkilkanakku', meaning: 'The "Eighteen Major Works" (Sangam Ettuthogai + Pattuppattu) versus the "Eighteen Minor Works" (post-Sangam ethical texts including Tirukkural and Naladiyar).' },
      { term: 'Tirumurai', meaning: 'The twelve-volume canonical scripture of Tamil Shaivism compiled by Nambiyandar Nambi and crowned by Sekkilar’s Periya Puranam.' },
      { term: 'Nalayira Divya Prabandham', meaning: 'The "Four Thousand Sacred Hymns" of the 12 Vaishnava Alwars, recovered and organized by Acharya Nathamuni and revered as the Tamil Veda.' },
      { term: 'Tanittamil Iyakkam', meaning: 'The Pure Tamil linguistic revival movement spearheaded by Maraimalai Adigal and Neelambikai Ammaiyar in 1916 to reduce Sanskrit loanwords in Tamil prose.' },
      { term: 'Semmozhi (Classical Language)', meaning: 'Official designation granted to Tamil in 2004 recognizing its independent antiquity (>2,000 years), original literary canon, and continuous heritage.' },
    ],
  },

  'medieval-india': {
    moduleId: 'medieval-india',
    chapterIntroduction:
      'Medieval Indian history (1000–1761 CE) is a story of profound political transformation and cultural synthesis. Over seven centuries, Central Asian Turkic and Afghan dynasties built the Delhi Sultanate, South India saw the flowering of the Vijayanagara and Bahmani states, the Mughals forged one of the wealthiest early modern empires in the world, Bhakti and Sufi saints democratized spirituality in vernacular tongues, and Chhatrapati Shivaji built the resilient Maratha Swarajya. Understanding the administrative systems (Iqta, Mansabdari, Ashtapradhan) alongside chronology and foreign traveler accounts unlocks every UPSC and TNPSC question in this module.',
    learningObjectives: [
      'Trace the five dynasties of the Delhi Sultanate, their administrative innovations (Iqta, market control, token currency), monuments, and defence against Mongol invasions.',
      'Compare the Vijayanagara and Bahmani kingdoms and match foreign travelers (Ibn Battuta, Nicolo Conti, Abdur Razzaq, Domingo Paes, Fernao Nuniz) to the exact rulers they visited.',
      'Explain Mughal statecraft from Babur and Sher Shah Suri’s administrative blueprint to Akbar’s Mansabdari/Sulh-i-Kul, Shah Jahan’s architecture, and Aurangzeb’s Deccan overstretch.',
      'Map the chronological timeline of Bhakti and Sufi saints (Ramanuja, Kabir, Nanak, Chaitanya, Mirabai, Tukaram) and Chhatrapati Shivaji’s Ashtapradhan administration.',
    ],
    estimatedMinutes: 30,
    lessonProse: {
      'mi-1': {
        paragraphs: [
          'The establishment of the Delhi Sultanate (1206–1526 CE) followed the decisive Second Battle of Tarain (1192), where Muhammad Ghori defeated Prithviraj Chauhan. After Ghori’s death in 1206, his trusted Turkic slave-general Qutb-ud-din Aibak founded the Mamluk (Slave) Dynasty, beginning the Qutb Minar in Delhi (dedicated to Sufi saint Qutb-ud-din Bakhtiyar Kaki) and earning the nickname "Lakh Baksh" for his generosity. His son-in-law Shams-ud-din Iltutmish (1211–1236) was the true consolidator of the Sultanate: he shifted the capital from Lahore to Delhi, completed the Qutb Minar, introduced standard silver Tanka and copper Jital coins, organized the Iqta land-assignment system, formed the elite council of forty Turkic nobles (Turkan-i-Chahalgani), and diplomatically spared Delhi from Genghis Khan’s Mongol fury in 1221 by refusing asylum to Khwarazm prince Jalal-ud-din Mangabarni. Iltutmish’s daughter Razia Sultan (1236–1240) became the only female ruler of the Delhi Sultanate before Ghiyas-ud-din Balban crushed the Chahalgani, asserted royal majesty ("Zil-i-Ilahi" — Shadow of God), and introduced Persian court etiquette (Sijda and Paibos).',
          'Under the Khalji Dynasty (1290–1320), Alauddin Khalji transformed Delhi into a formidable pan-Indian military machine. Facing repeated fierce Mongol invasions across the Indus, Alauddin built a massive permanent standing army paid in cash—and to sustain it without bankrupting the treasury, enforced unprecedented market-control regulations in Delhi (fixing prices of grain, cloth, and horses under officers called Shahna-i-Mandi), introduced horse branding (Dagh) and soldier descriptive rolls (Chehra), and measured agricultural land (Biswa) for direct revenue assessment. His general Malik Kafur conducted lightning southern raids to Devagiri, Warangal, Dwarasamudra, and Madurai (1311).',
          'The Tughlaq Dynasty (1320–1414) expanded direct rule across the Deccan under Ghiyas-ud-din and his brilliant yet erratic son Muhammad bin Tughlaq (1325–1351), whose reign was documented by Moroccan traveler Ibn Battuta (author of Rihla). Muhammad bin Tughlaq’s ambitious projects—transferring the imperial administrative centre to Daulatabad (Devagiri), issuing brass/copper token currency without anti-counterfeiting controls, taxing the Doab during famine, and creating an agricultural loan department (Diwan-i-Amir Kohi)—strained the empire and sparked independent kingdoms in the south (Vijayanagara 1336, Bahmani 1347). His cousin Firoz Shah Tughlaq (1351–1388) focused on irrigation canals, employment bureaus, charitable hospitals (Dar-ul-Shifa), and making Iqtas hereditary—before Timur’s devastating 1398 sack of Delhi weakened the Sultanate through the Sayyid (1414–1451) and Afghan Lodi (1451–1526; Sikandar Lodi founded Agra in 1504) dynasties.',
        ],
        subSections: [
          {
            heading: 'Mongol Invasions & Sultanate Chronology (UPSC Favourite)',
            body: 'UPSC loves matching Mongol invasions with exact Delhi Sultans: (1) Genghis Khan reached the Indus during Iltutmish’s reign (1221) but did NOT cross into Delhi; (2) The heaviest Mongol sieges of Delhi occurred under Alauddin Khalji (who built Siri Fort and defeated them decisively); (3) Tarmashirin invaded briefly during Muhammad bin Tughlaq’s early reign (he did NOT lose northwest provinces permanently to him).',
          },
        ],
      },
      'mi-2': {
        paragraphs: [
          'Born out of the southern rebellions against Muhammad bin Tughlaq, two rival yet deeply interconnected Deccan empires shaped South India for over two centuries: the Vijayanagara Empire (founded in 1336 on the south bank of the Tungabhadra by brothers Harihara I and Bukka I of the Sangama dynasty, inspired by sage Vidyaranya) and the Bahmani Sultanate (founded in 1347 at Gulbarga by Alauddin Bahman Shah / Hasan Gangu). Their fierce competition centred on the fertile Raichur Doab between the Krishna and Tungabhadra rivers, as well as the western ports controlling the Arabian war-horse trade.',
          'Vijayanagara was ruled successively by four dynasties—Sangama, Saluva, Tuluva, and Aravidu—reaching its cultural and military peak under Krishnadevaraya (1509–1529, Tuluva dynasty). Acclaimed by Babur in Baburnama as India’s most powerful ruler, Krishnadevaraya crushed Bahmani successor forces and Gajapati Odisha, maintained friendly relations with the Portuguese at Goa to secure superior war horses, built the Hazara Rama and Vittalaswami temple additions at Hampi, authored the Telugu classic Amuktamalyada (and Sanskrit play Jambavati Kalyanam), and presided over the Ashtadiggajas (eight celebrated Telugu poets led by Allasani Peddana). Administratively, Vijayanagara relied on the Amara-Nayaka system—military commanders granted revenue territories (Amaram) in return for maintaining troops and horses.',
          'Meanwhile, the Bahmani Sultanate flourished under visionary prime minister Mahmud Gawan (who built the grand three-storey Madrasa at Bidar and reformed provincial administration) before splitting around 1490–1527 into the five Deccan Sultanates: Bijapur (Adil Shahi — Gol Gumbaz), Golconda (Qutb Shahi — Charminar), Ahmadnagar (Nizam Shahi), Berar, and Bidar. In January 1565, four of these Sultanates allied to defeat Vijayanagara’s regent Rama Raya at the Battle of Talikota (Rakshasa-Tangadi), devastating Hampi and shifting the Aravidu capital southward to Penukonda and Chandragiri. Foreign visitors left dazzling eyewitness accounts of Vijayanagara’s wealth: Italian Nicolo Conti (Deva Raya I), Persian envoy Abdur Razzaq (Deva Raya II), Portuguese chroniclers Domingo Paes and Duarte Barbosa (Krishnadevaraya), and horse-trader Fernao Nuniz (Achyuta Deva Raya).',
        ],
        primarySource: {
          quote: 'The city of Vijayanagara is such that the pupil of the eye has never seen a place like it, and the ear of intelligence has never been informed that there existed anything to equal it in the world.',
          attribution: 'Abdur Razzaq, Timurid Persian Ambassador to Deva Raya II (1443 CE)',
        },
      },
      'mi-3': {
        paragraphs: [
          'The Mughal Empire (1526–1857) began when Zahir-ud-din Muhammad Babur—descended from Timur and Genghis Khan—defeated Ibrahim Lodi at the First Battle of Panipat (April 1526) using Ottoman-style field artillery and Tulughma flanking tactics, followed by victories over Rana Sanga at Khanwa (1527), Medini Rai at Chanderi (1528), and the Afghans at Ghaghra (1529). Yet Babur’s son Humayun was soon ousted by the brilliant Afghan strategist Sher Shah Suri (1540–1545), who defeated Humayun at Chausa (1539) and Bilgram/Kanauj (1540). In just five years, Sher Shah laid the administrative blueprint of early modern India: rebuilding the Grand Trunk Road (Sadak-i-Azam from Sonargaon to Peshawar) with Sarais (rest houses), introducing the standardized silver Rupiya coin, measuring land accurately with Patta (title deed) and Qabuliyat (agreement), and establishing efficient postal relays.',
          'After Humayun briefly regained Delhi in 1555, his thirteen-year-old son Jalal-ud-din Akbar (1556–1605), guided initially by regent Bairam Khan, secured Mughal rule at the Second Battle of Panipat (1556, defeating Hemu) and forged a truly composite Indian empire. Akbar combined military conquest with statesmanship: forming marital and political alliances with Rajput houses (Amber, Bikaner, Jaisalmer), abolishing pilgrimage tax (1563) and Jizya (1564), inviting scholars of all religions to the Ibadat Khana at Fatehpur Sikri, proclaiming Sulh-i-Kul (Universal Peace), and instituting two enduring administrative pillars—the Mansabdari system (dual rank of Zat for personal status/salary and Sawar for cavalry quota) and Raja Todar Mal’s Zabti / Dahsala land revenue system (assessing average crop yields and prices over ten years).',
          'Under Jahangir (1605–1627), Mughal miniature painting reached unmatched naturalism, while English East India Company envoys Captain William Hawkins and Sir Thomas Roe (1615) secured trading permissions at Surat. Shah Jahan (1628–1658) ushered in the golden age of white-marble Indo-Islamic architecture—the Taj Mahal, Red Fort, and Jama Masjid—before a bitter war of succession elevated Aurangzeb Alamgir (1658–1707). While the empire reached its widest geographic span under Aurangzeb, his reimposition of Jizya (1679), alienation of Rajput and Sikh leaders (execution of Guru Tegh Bahadur in 1675 led Guru Gobind Singh to found the Khalsa in 1699), and a relentless 25-year Deccan war against the Marathas exhausted the treasury, triggering rapid imperial decline after 1707.',
        ],
        primarySource: {
          quote: 'In Sulh-i-Kul (Absolute Peace), all religions and schools of thought have freedom of expression, provided they do not undermine the authority of the state or fight among themselves.',
          attribution: 'Abul Fazl, Ain-i-Akbari (on Emperor Akbar’s state philosophy)',
        },
      },
      'mi-4': {
        paragraphs: [
          'Running parallel to medieval political upheavals was a transformative spiritual democracy: the Bhakti and Sufi Movements. Originating in Tamilakam with the Nayanmars and Alwars, Bhakti philosophy was systematized by southern Acharyas—Shankaracharya (Advaita / non-dualism), Ramanujacharya (11th–12th c., Vishishtadvaita / qualified non-dualism), and Madhvacharya (Dvaita / dualism)—and carried north by Ramananda (14th–15th c.), who preached in Hindi to disciples across every caste. Northern Bhakti split into two streams: Nirguna Bhakti (worship of a formless, attribute-less God) led by weaver-poet Kabir (who fearlessly critiqued both Hindu and Islamic orthodoxy) and Guru Nanak (1469–1539, founder of Sikhism, Langar community kitchen, and Sangat), and Saguna Bhakti (devotion to God with form) expressed by Tulsidas (Ramcharitmanas), Surdas, Rajput princess Mirabai (Krishna devotion), Chaitanya Mahaprabhu (Bengal Sankirtan), and Assam’s Sankaradeva (Ekasarana Dharma). In Maharashtra, the Varkari saints—Jnaneswar, Namdev, Eknath, and Tukaram—fostered a deep vernacular social solidarity.',
          'Simultaneously, Islamic mysticism—Sufism—emphasized inner love of God (Ishq), music (Sama), service to the poor, and tolerance. Four major Sufi orders (Silsilas) took root in India: the Chishti order (founded in India by Khwaja Moinuddin Chishti at Ajmer; popularized by Baba Farid, Nizamuddin Auliya in Delhi, and Amir Khusrau, who famously refused state stipends and stayed independent of kings), the Suhrawardi order (Bahauddin Zakariya in Multan, who accepted state offices), the Qadiri order (linked to Prince Dara Shikoh), and the orthodox Naqshbandi order (Shaikh Ahmad Sirhindi). Together, Bhakti and Sufi traditions enriched Urdu, Hindi, Marathi, Punjabi, Bengali, and Gujarati literature.',
          'In western India, this Marathi cultural awakening found political expression in Chhatrapati Shivaji Bhonsle (1630–1680), shaped by his mother Jijabai, mentor Dadaji Kondadev, and saint Samarth Ramdas. Mastering mobile guerrilla warfare (Ganimi Kava) across the Sahyadri forts, Shivaji outwitted Bijapur’s Afzal Khan (1659), raided Shaista Khan’s Poona camp (1663), signed the Treaty of Purandar with Jai Singh (1665), escaped Aurangzeb’s house arrest in Agra (1666), and was crowned Chhatrapati at Raigad Fort in 1674. His clean, non-hereditary administration was run by the Ashtapradhan (Council of Eight Ministers, headed by the Peshwa), funded by land revenue (assessed by Annaji Datto) plus Chauth (one-fourth tax) and Sardeshmukhi (one-tenth levy) collected from neighbouring territories.',
        ],
      },
    },
    referenceTables: [
      {
        id: 'mi-table-sultanate',
        title: 'Five Dynasties of the Delhi Sultanate (1206–1526 CE)',
        caption: 'Exact chronological order, founders, and signature policies',
        headers: ['Dynasty', 'Years', 'Founder', 'Key Rulers & Landmark Policies'],
        rows: [
          ['Mamluk (Slave)', '1206–1290', 'Qutb-ud-din Aibak', 'Iltutmish (Iqta, Tanka/Jital, Chahalgani, Qutb Minar); Razia Sultan; Balban (Sijda/Paibos)'],
          ['Khalji', '1290–1320', 'Jalal-ud-din Khalji', 'Alauddin Khalji (Market control, Dagh & Chehra, Siri Fort, Mongol defence, Malik Kafur south raids)'],
          ['Tughlaq', '1320–1414', 'Ghiyas-ud-din Tughlaq', 'Muhammad bin Tughlaq (Daulatabad, token currency, Diwan-i-Kohi, Ibn Battuta); Firoz Shah (canals)'],
          ['Sayyid', '1414–1451', 'Khizr Khan', 'Ruled Delhi after Timur’s 1398 invasion; weak regional authority'],
          ['Lodi (Afghan)', '1451–1526', 'Bahlul Lodi', 'Sikandar Lodi (founded Agra 1504, Gaz-i-Sikandari); Ibrahim Lodi defeated by Babur at Panipat (1526)'],
        ],
      },
      {
        id: 'mi-table-travelers',
        title: 'Foreign Travelers to Medieval India (UPSC & TNPSC High-Yield)',
        caption: 'Match traveler, country of origin, Indian ruler visited, and text',
        headers: ['Traveler', 'Origin', 'Period & Ruler Visited', 'Key Account / Observation'],
        rows: [
          ['Al-Biruni', 'Khwarazm (Central Asia)', '11th c. (Mahmud of Ghazni)', 'Kitab-ul-Hind (Tahqiq-i-Hind): Indian sciences, philosophy & caste'],
          ['Marco Polo', 'Venice (Italy)', 'c. 1292 (Pandya Kingdom & Kakatiya Rudramadevi)', 'Described Pandya pearl fisheries at Kayal and Kakatiya diamond/textile wealth'],
          ['Ibn Battuta', 'Morocco', '1333–1347 (Muhammad bin Tughlaq)', 'Rihla: Appointed Qazi of Delhi; detailed postal system (Uluq/Dawa) & cities'],
          ['Nicolo Conti', 'Venice (Italy)', '1420 (Deva Raya I, Vijayanagara)', 'First detailed European description of Vijayanagara’s grandeur & festivals'],
          ['Abdur Razzaq', 'Persia (Timurid envoy)', '1443 (Deva Raya II, Vijayanagara)', 'Praised Hampi’s seven fortified rings ("eye has not seen the like of Vijayanagara")'],
          ['Domingo Paes & Fernao Nuniz', 'Portugal', '1520 (Krishnadevaraya) & 1535 (Achyuta Raya)', 'Vivid accounts of Hampi bazaars, Mahanavami festival, and women in court life'],
          ['William Hawkins & Sir Thomas Roe', 'England', '1608–1619 (Jahangir)', 'Secured East India Company trading privileges at Surat'],
          ['Francois Bernier', 'France', '1658–1668 (Shah Jahan / Aurangzeb)', 'Physician to Dara Shikoh; Travels in the Mogul Empire (compared Europe & Mughal land tenure)'],
        ],
      },
      {
        id: 'mi-table-shivaji',
        title: 'Chhatrapati Shivaji’s Ashtapradhan (Council of Eight Ministers)',
        caption: 'Direct match-the-following favourite in TNPSC & UPSC',
        headers: ['Minister Title', 'Portfolio / Responsibility'],
        rows: [
          ['Peshwa (Mukhya Pradhan)', 'Prime Minister — general administration & finance'],
          ['Amatya (Mazumdar)', 'Accountant-General — audited public income and expenditure'],
          ['Waqia-Navis (Mantri)', 'Intelligence, court records, and household affairs'],
          ['Sumant (Dabir)', 'Foreign Affairs and diplomatic correspondence'],
          ['Sachiv (Surnavis)', 'Royal correspondence and official seals'],
          ['Sar-i-Naubat (Senapati)', 'Commander-in-Chief of the Maratha armed forces'],
          ['Panditrao & Nyayadhish', 'Religious endowments/charity (Panditrao) and Chief Justice (Nyayadhish) — the two ministers exempted from military campaigns'],
        ],
      },
    ],
    glossary: [
      { term: 'Iqta System', meaning: 'Delhi Sultanate land-revenue assignment granted to military nobles (Muqtis/Iqtadars) in lieu of cash salary; transferable and non-hereditary under strong sultans.' },
      { term: 'Mansabdari (Zat & Sawar)', meaning: 'Akbar’s ranked civil-military bureaucracy where Zat fixed personal rank and salary, while Sawar specified the exact number of cavalry troopers to maintain.' },
      { term: 'Sulh-i-Kul', meaning: 'Akbar’s foundational state principle of "Universal Peace" and impartial justice across all religious communities.' },
      { term: 'Amara-Nayaka System', meaning: 'Vijayanagara’s territorial military governance model in which commanders (Nayaks) collected local revenue, maintained forts/troops, and remitted tribute to the Raya.' },
      { term: 'Chauth & Sardeshmukhi', meaning: 'Maratha levies collected outside Swarajya: Chauth (25% of revenue) to avoid Maratha raids, and Sardeshmukhi (10% hereditary chief’s surcharge).' },
      { term: 'Silsila & Khanqah', meaning: 'A Sufi spiritual lineage (Silsila, e.g., Chishti) and the residential hospice (Khanqah) where Sufi masters taught disciples and fed the poor.' },
    ],
  },

  'colonial-1857': {
    moduleId: 'colonial-1857',
    chapterIntroduction:
      'Between 1600 and 1858, a chartered English trading corporation transformed itself into the sovereign ruler of the Indian subcontinent. This chapter explains *how* that conquest unfolded—from European rivalries and the turning points of Plassey (1757) and Buxar (1764) to the British land revenue systems that impoverished rural India, the annexations of Wellesley and Dalhousie, the cultural debates of Macaulay and Wood’s Despatch, and the climactic Revolt of 1857 that ended East India Company rule and brought India directly under the British Crown.',
    learningObjectives: [
      'Trace how the East India Company defeated European rivals and Bengal Nawabs (Plassey 1757, Buxar 1764) to obtain Diwani rights.',
      'Compare the Permanent Settlement, Ryotwari, and Mahalwari land revenue systems—who introduced them, where they operated, and how they affected peasants.',
      'Master the landmark policies of key Governor-Generals and Viceroys (Cornwallis, Wellesley, Bentinck, Dalhousie, Canning, Lytton, Ripon, Curzon).',
      'Explain the Orientalist–Anglicist debate, Macaulay’s Minute (1835), and Wood’s Despatch (1854 — "Magna Carta of English Education in India").',
      'Analyze the political, economic, religious, and military causes of the Revolt of 1857, its regional leaders, British commanders, and the Queen’s Proclamation of 1858.',
    ],
    estimatedMinutes: 28,
    lessonProse: {
      'col-1': {
        paragraphs: [
          'European maritime powers arrived in India seeking spices, fine cottons, and silk: the Portuguese (Vasco da Gama at Calicut, 1498; Alfonso de Albuquerque captured Goa, 1510), the Dutch (VOC, 1602; factories at Pulicat and Nagapattinam), the English East India Company (chartered 1600; Fort St. George at Madras 1639, Bombay 1668, Fort William at Calcutta 1690), the Danes (Tranquebar 1620), and the French (1664; Pondicherry founded by Francois Martin in 1673). Through the three Carnatic Wars in South India (1746–1763), Robert Clive and Eyre Coote defeated French Governor Dupleix and Count de Lally (Battle of Wandiwash, 1760), eliminating France as a political rival in India.',
          'The decisive political conquest began in Bengal—India’s richest province. At the Battle of Plassey (23 June 1757), Robert Clive defeated Nawab Siraj-ud-Daulah primarily through a conspiracy with commander Mir Jafar. When the Company replaced Mir Jafar with his capable son-in-law Mir Qasim (1760), Mir Qasim shifted his capital from Murshidabad to Munger, modernized his army, and abolished internal transit duties so Indian merchants could compete fairly against Company servants abusing Dastaks (free passes). Clashes escalated into the Battle of Buxar (22 October 1764), where Major Hector Munro defeated the combined armies of Mir Qasim, Nawab Shuja-ud-Daulah of Awadh, and Mughal Emperor Shah Alam II. By the Treaty of Allahabad (1765), Shah Alam II granted the Company the Diwani (right to collect revenue) of Bengal, Bihar, and Orissa—turning traders into territorial masters.',
          'To maximize land tax—the backbone of British colonial finance—the Company engineered three distinct land revenue regimes across India. In 1793, Lord Cornwallis introduced the Permanent Settlement (Zamindari) in Bengal, Bihar, and Orissa (19% of British India), fixing land tax permanently and turning revenue-collecting Zamindars into hereditary landowners; peasants became vulnerable tenants-at-will. In 1820, Sir Thomas Munro and Captain Alexander Read implemented the Ryotwari System across Madras and Bombay Presidencies (51% of British India), settling revenue directly with individual cultivators (Ryots), yet setting tax rates so steeply (often 50% of net produce) and revising them periodically that rural debt soared. In 1822, Holt Mackenzie and later Robert Merttins Bird introduced the Mahalwari System in the North-Western Provinces, Central India, and Punjab (30% of British India), assessing revenue collectively on each village estate (Mahal).',
        ],
      },
      'col-2': {
        paragraphs: [
          'Understanding British Indian administration becomes clear once you follow the distinct personalities and policies of successive Governor-Generals and Viceroys. Warren Hastings (First Governor-General of Bengal, Regulating Act 1773) ended Clive’s Dual Government, established district civil/criminal courts (Diwani and Faujdari Adalats), and supported the Asiatic Society of Bengal (founded by Sir William Jones in 1784). Lord Cornwallis (1786–1793) created the Covenanted Civil Service ("Father of Indian Civil Service"), separated revenue collection from judicial magistracy in the Cornwallis Code (1793), and introduced Permanent Settlement. Lord Wellesley (1798–1805) rapidly expanded British paramountcy through the Subsidiary Alliance—forcing Indian princes (beginning with the Nizam of Hyderabad in 1798, followed by Mysore after Tipu Sultan’s fall in 1799, Tanjore, Awadh, and the Peshwa) to disband independent armies, pay for a permanent British garrison, and accept a British Resident at court.',
          'Under Lord William Bentinck (1828–1835, First Governor-General of India under the Charter Act of 1833), reformist utilitarianism gained ground: he abolished Sati (Regulation XVII of 1829, urged by Raja Ram Mohan Roy), suppressed Thuggee (under Colonel Sleeman), and adopted English as the official medium of higher education (1835). Lord Dalhousie (1848–1856) pushed aggressive territorial consolidation through the Doctrine of Lapse—annexing dependent states whose rulers died without a natural biological heir: Satara (1848), Jaitpur & Sambalpur (1849), Baghat (1850), Udaipur (1852), Jhansi (1853), and Nagpur (1854), alongside annexing Awadh (1856) on grounds of "misgovernance." Simultaneously, Dalhousie introduced India’s first railway line (Bombay to Thane, 1853), electric telegraph, uniform half-anna postal stamps, and the Public Works Department—built primarily to serve imperial troop movement and raw-material extraction.',
          'After 1858, Viceroys oscillated sharply between reactionary imperialism and cautious reform. Lord Lytton (1876–1880) provoked nationwide outrage by staging the lavish Delhi Durbar (1877) amidst a catastrophic famine, lowering the ICS age limit to 19, and enacting the Vernacular Press Act (1878, gagging Indian-language newspapers) and Arms Act (1878). His liberal successor Lord Ripon (1880–1884)—remembered fondly as the "Father of Local Self-Government in India" (1882 Resolution)—repealed the Vernacular Press Act, passed the First Factory Act (1881), appointed the Hunter Education Commission (1882), and triggered the Ilbert Bill Controversy (1883, attempting to allow Indian judges to try European defendants). Two decades later, Lord Curzon (1899–1905) passed the Ancient Monuments Preservation Act (1904) and Indian Universities Act (1904), yet ignited modern mass nationalism by partitioning Bengal in October 1905.',
        ],
      },
      'col-3': {
        paragraphs: [
          'The colonial transformation of Indian education began with a modest clause in the Charter Act of 1813 directing the Company to spend one lakh rupees annually on promoting learning—a sum left unspent for years while officials argued fiercely in the Orientalist–Anglicist Controversy. Orientalists (such as H. H. Wilson and H. T. Prinsep) advocated funding traditional Sanskrit, Arabic, and Persian colleges (like Calcutta Madrasa 1781 and Sanskrit College Benaras 1791) and translating modern knowledge into Indian languages. Anglicists, led by Law Member Thomas Babington Macaulay, insisted on Western science and literature taught exclusively in English.',
          'In his famous Minute on Indian Education (2 February 1835), Macaulay dismissed Oriental literature with imperial arrogance and championed the "Downward Filtration Theory"—educating a small elite class ("Indian in blood and colour, but English in tastes, in opinions, in morals and in intellect") to staff lower British offices, expecting knowledge to trickle down to the masses. Governor-General Bentinck endorsed the Minute on 7 March 1835. Ironically, while intended to create loyal clerks, English education also gave Indian intellectuals from Bengal, Madras, and Bombay a shared national language and access to global writings on constitutional liberty and democracy.',
          'Recognizing the failure of Downward Filtration, Sir Charles Wood (President of the Board of Control) issued Wood’s Despatch of 1854—celebrated as the "Magna Carta of English Education in India." Wood’s Despatch rejected Downward Filtration and designed a comprehensive national architecture: (1) primary schools teaching in vernacular languages, Anglo-vernacular high schools, and English-medium colleges; (2) a dedicated Department of Public Instruction in every province; (3) grants-in-aid to encourage private schools; (4) teacher-training institutes and promotion of female education; and (5) the establishment of India’s first three affiliating universities—at Calcutta, Bombay, and Madras—in 1857. Later, the Hunter Commission (1882) focused on expanding primary and secondary education, and the Sadler Commission (1917) examined Calcutta University and 12-year school-to-degree structure.',
        ],
        primarySource: {
          quote: 'We must at present do our best to form a class who may be interpreters between us and the millions whom we govern—a class of persons Indian in blood and colour, but English in tastes, in opinions, in morals and in intellect.',
          attribution: 'Thomas Babington Macaulay, Minute on Indian Education (2 February 1835)',
        },
      },
      'col-4': {
        paragraphs: [
          'The Great Revolt of 1857 was the most massive armed challenge to British colonial rule in the nineteenth century. Far from being a sudden "sepoy mutiny" over rifle cartridges alone, it represented the explosive convergence of a century of grievances: dispossessed princes angered by Dalhousie’s Doctrine of Lapse and the unjust 1856 annexation of Awadh (the home province of tens of thousands of Bengal Army sepoys); ruined peasants and artisans crushed by steep land taxes and deindustrialization; orthodox communities alarmed by missionary activity and social laws; and Indian sepoys discriminated against in pay, promotion, and foreign-service orders (General Service Enlistment Act of 1856). The immediate spark was the newly issued Enfield P53 rifle, whose paper cartridges had to be bitten open and were greased with cow and pig tallow—deeply offending both Hindu and Muslim soldiers.',
          'On 29 March 1857, sepoy Mangal Pandey of the 34th Bengal Native Infantry fired on British officers at Barrackpore and was hanged on 8 April. The open rebellion erupted at Meerut on 10 May 1857, when sepoys freed jailed comrades and marched overnight to Delhi, proclaiming the reluctant 82-year-old Mughal emperor Bahadur Shah Zafar as Shahenshah-i-Hindustan while General Bakht Khan led military operations. Within weeks, the uprising blazed across North and Central India: Nana Saheb (adopted son of Peshwa Baji Rao II) and his brilliant tactician Tatya Tope seized Kanpur; Begum Hazrat Mahal rallied Awadh in Lucknow; Rani Lakshmibai heroically defended Jhansi and later Gwalior; eighty-year-old Kunwar Singh led guerrilla resistance in Jagdishpur (Bihar); Maulvi Ahmadullah Shah fought in Faizabad; and Khan Bahadur Khan led Bareilly.',
          'Despite immense courage, the revolt was brutally suppressed by 1858 by British generals John Nicholson (Delhi), Sir Colin Campbell (Kanpur & Lucknow), Sir Hugh Rose (Jhansi & Central India, who called Rani Lakshmibai "the only man among the rebels"), and Colonel Neill (Allahabad/Banaras). The uprising failed due to its limited geographic reach (much of South India, Punjab, and princely states like Scindia, Holkar, and the Nizam stayed aloof or aided the British), inferior weaponry and telegraph communications, and the absence of a unified central command or shared post-colonial political blueprint. Yet its consequences transformed Indian history: the Government of India Act of 1858 abolished the East India Company, transferred sovereignty to the British Crown (announced in Queen Victoria’s Proclamation at Allahabad on 1 November 1858), renamed the Governor-General as Viceroy (Lord Canning), ended the Doctrine of Lapse, and reorganized the Indian Army on "divide and rule" lines (Peel Commission).',
        ],
        primarySource: {
          quote: 'We desire no extension of our present territorial possessions... and we disclaim alike the right and the desire to impose our convictions on any of our subjects.',
          attribution: 'Queen Victoria’s Proclamation, read by Lord Canning at Allahabad (1 November 1858)',
        },
      },
    },
    referenceTables: [
      {
        id: 'col-table-revenue',
        title: 'Comparison of British Land Revenue Systems in India',
        caption: 'Core UPSC & TNPSC comparison across regions, architects, and peasant impact',
        headers: ['System', 'Year & Architect', 'Regions Covered', 'Revenue Collector & Assessment'],
        rows: [
          ['Permanent Settlement (Zamindari)', '1793 · Lord Cornwallis (planned by John Shore)', 'Bengal, Bihar, Orissa, Varanasi, Northern Carnatic (~19%)', 'Zamindars recognized as hereditary owners; tax fixed permanently (10/11 to Company, 1/11 to Zamindar); Sunset Law'],
          ['Ryotwari System', '1820 · Sir Thomas Munro & Alexander Read', 'Madras, Bombay, Assam, Coorg (~51%)', 'Direct settlement with peasant (Ryot); no middlemen, but harsh periodic revisions (~50% net produce) caused heavy debt'],
          ['Mahalwari System', '1822 · Holt Mackenzie (revised by R. M. Bird, 1833)', 'North-Western Provinces (UP), Central India, Punjab (~30%)', 'Assessed collectively on entire village/estate (Mahal) through village headman (Lambardar); revised periodically'],
        ],
      },
      {
        id: 'col-table-1857',
        title: 'Revolt of 1857: Major Centres, Indian Leaders & British Commanders',
        caption: 'Must-know match-the-following table for TNPSC Group I–IV & UPSC',
        headers: ['Centre of Revolt', 'Indian Leader(s)', 'British Suppressing Officer(s)', 'Outcome / Key Fact'],
        rows: [
          ['Delhi', 'Bahadur Shah Zafar & General Bakht Khan', 'John Nicholson, Hudson, Archdale Wilson', 'Bahadur Shah deported to Rangoon (died 1862); Mughal dynasty ended'],
          ['Kanpur', 'Nana Saheb, Tatya Tope, Azimullah Khan', 'Sir Colin Campbell (earlier Hugh Wheeler)', 'Nana Saheb escaped to Nepal; Tatya Tope waged guerrilla war until 1859'],
          ['Lucknow (Awadh)', 'Begum Hazrat Mahal & Birjis Qadr', 'Henry Lawrence (killed), Havelock, Outram, Colin Campbell', 'Longest siege of the Residency; widest popular peasant participation'],
          ['Jhansi & Gwalior', 'Rani Lakshmibai (assisted by Tatya Tope)', 'Sir Hugh Rose', 'Rani Lakshmibai fell fighting near Gwalior (17 June 1858)'],
          ['Jagdishpur (Bihar)', 'Kunwar Singh & Amar Singh', 'William Taylor & Vincent Eyre', '80-year-old zamindar led brilliant guerrilla resistance across Bihar & eastern UP'],
          ['Faizabad / Bareilly', 'Maulvi Ahmadullah Shah / Khan Bahadur Khan', 'General Renard / Colin Campbell', 'Showcased Hindu–Muslim unity against colonial rule'],
        ],
      },
    ],
    glossary: [
      { term: 'Diwani Rights', meaning: 'The imperial grant (Treaty of Allahabad, 1765) empowering the East India Company to collect land revenue and administer civil justice in Bengal, Bihar, and Orissa.' },
      { term: 'Subsidiary Alliance', meaning: 'Lord Wellesley’s diplomatic trap forcing Indian rulers to pay for British troops stationed in their territory and surrender independent foreign policy.' },
      { term: 'Doctrine of Lapse', meaning: 'Lord Dalhousie’s annexation policy refusing to recognize adopted heirs of dependent princely states (used to annex Satara, Jhansi, Nagpur, etc.).' },
      { term: 'Downward Filtration Theory', meaning: 'Macaulay’s 1835 educational premise that educating a small upper-class English-speaking elite would gradually filter Western learning down to the masses.' },
      { term: 'Vernacular Press Act (1878)', meaning: 'Lord Lytton’s notorious "Gagging Act" permitting magistrates to confiscate Indian-language newspapers critical of colonial policy without trial (repealed by Ripon in 1882).' },
      { term: 'Ilbert Bill (1883)', meaning: 'Lord Ripon’s legislative bill seeking to empower senior Indian magistrates to try European British subjects, sparking fierce racial backlash from European planters.' },
    ],
  },
};
