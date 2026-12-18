import type { SyllabusModule } from '../types/study';

export const SYLLABUS_MODULES_PART_1: SyllabusModule[] = [
  {
    id: 'ancient-india',
    number: '01',
    title: 'Ancient India & Archaeology',
    shortTitle: 'Ancient India',
    syllabusTag: 'TNPSC Unit IV · UPSC GS I',
    eraRange: '3300 BCE – 1200 CE',
    overview:
      'End-to-end coverage of Indus Valley excavations, archaeological pioneers, Buddhism & Jainism, Mauryan administration and Ashokan edicts, Gupta golden-age scholarship, post-Gupta kingdoms, and classical Sanskrit playwrights tested across TNPSC Group I–IV and UPSC CSE.',
    rawTopics: [
      'Ancient India',
      'Indian archaeology',
      'Ancient and medieval India',
      'Ancient and early medieval India',
      "Ancient India's religious history",
      'Ancient India / history of archaeology',
    ],
    timeline: [
      { year: 'c. 2600–1900 BCE', title: 'Mature Harappan Phase', detail: 'Urban grid planning at Harappa, Mohenjo-daro, Lothal (dockyard), Dholavira, Banawali, and Chanhudaro.' },
      { year: '563–483 BCE', title: 'Gautama Buddha & Mahajanapadas', detail: 'Buddha born at Lumbini; taught across Kosala and Magadha; symbols like empty seat (meditation) in early Buddhist art.' },
      { year: '322–185 BCE', title: 'Mauryan Empire', detail: 'Founded by Chandragupta Maurya guided by Kautilya (Arthashastra); peak under Ashoka; last ruler Brihadratha killed by Pushyamitra Shunga.' },
      { year: '261 BCE', title: 'Kalinga War & Ashokan Edicts', detail: 'Ashoka adopted Dhamma; Major Rock Edicts (Kalsi, Girnar, Dhauli, Jaugada, Erragudi) and portrait relief at Kanaganahalli.' },
      { year: 'c. 52 CE', title: 'Saint Thomas & Early Christianity', detail: 'Traditional arrival of Apostle Saint Thomas on the Malabar coast; later linked to Mylapore in Tamil Nadu.' },
      { year: '335–455 CE', title: 'Gupta Golden Age', detail: 'Samudragupta (Allahabad Pillar by Harisena), Chandragupta II (Fa-hien visit, Navaratnas), Kumaragupta I (Nalanda University).' },
      { year: '606–647 CE', title: 'Harshavardhana of Kanauj', detail: 'Court poet Banabhatta wrote Harshacharita and Kadambari; Hiuen Tsang visited; post-Harsha hundi bills of exchange.' },
      { year: '1837 / 1861', title: 'Epigraphy & ASI Founded', detail: 'James Prinsep deciphered Brahmi Ashokan edicts (1837); Alexander Cunningham became first Director-General/Surveyor of ASI (1861).' },
      { year: '1922', title: 'Discovery of Mohenjo-daro', detail: 'R. D. Banerji excavated Mohenjo-daro under John Marshall; later Mortimer Wheeler refined Harappan stratigraphy.' },
    ],
    lessons: [
      {
        id: 'ai-1',
        title: 'Indus Valley Excavators & Archaeological Survey of India',
        period: '1861 – 1990s',
        summary:
          'TNPSC and UPSC frequently test exact pairs of Harappan sites with their excavators and the pioneers of Indian archaeology and monument conservation.',
        keyPoints: [
          'Alexander Cunningham (1861): First Archaeological Surveyor and Father of Indian Archaeology; surveyed Harappa seals early on.',
          'R. D. Banerji (1922): Discovered Mohenjo-daro; Daya Ram Sahni excavated Harappa (1921) under ASI DG Sir John Marshall.',
          'Harappan Site–Excavator Matches: S. R. Rao (Lothal — dockyard), R. S. Bisht (Dholavira & Banawali), N. G. Majumdar (Chanhudaro), Suraj Bhan (Mitathal / Rakhi Garhi).',
          'Mortimer Wheeler (1944–48): Introduced scientific stratigraphic excavation at Harappa and Taxila; watch out for false chronology statements in TNPSC.',
          'Robert Bruce Foote: Father of Indian Prehistory (discovered Pallavaram hand-axe, 1863) and geologist who studied ancient river courses.',
          'Sanchi Stupa Preservation: Shah Jahan Begum and Sultan Jahan Begum of Bhopal funded restoration, museum, and plaster casts, preventing European removal.',
        ],
        examFocus: 'Memorize exact site-to-excavator pairs (Lothal → S. R. Rao, Dholavira → R. S. Bisht, Chanhudaro → N. G. Majumdar) and Cunningham vs Marshall.',
      },
      {
        id: 'ai-2',
        title: 'Mauryan Empire, Kautilya & Ashokan Inscriptions',
        period: '322 – 185 BCE',
        summary:
          'Ashoka is one of the highest-frequency ancient Indian rulers in both UPSC and TNPSC, especially regarding edicts, officers, decipherment, and Mauryan decline.',
        keyPoints: [
          'James Prinsep (1837): First deciphered Ashokan Brahmi and Kharosthi scripts (distractors often list William Jones, Max Müller, or Georg Bühler).',
          'Major Rock Edicts & Places: Dhauli & Jaugada (Odisha), Erragudi (Andhra Pradesh), Kalsi (Uttarakhand), Girnar (Gujarat), Shahbazgarhi & Mansehra (Kharosthi).',
          'Kanaganahalli (Karnataka): Site of the unique stone portrait sculpture inscribed "Ranyo Ashoka" (King Ashoka).',
          'Major Rock Edict XII: Advises religious tolerance and respect for other sects; Rock Edict II mentions Cholas, Pandyas, Satyaputras (Adiyaman), and Keralaputras.',
          'Ashokan Officers: Rajukas (rural administration & justice), Pradeshikas (district revenue/inspection), Yuktas (subordinate revenue officers), Dhamma Mahamatras.',
          'Kautilya’s Arthashastra: Detailed rules on statecraft and slavery (dasa) — slaves could earn property, buy freedom, and female slaves bearing master’s child gained legal protection.',
          'End of Mauryas: Brihadratha Maurya (last ruler) was assassinated by his commander Pushyamitra Shunga in 185 BCE.',
        ],
        examFocus: 'Always verify Rock Edict numbers (II = South Indian kingdoms, XII = Sectarian tolerance, XIII = Kalinga) and James Prinsep (1837).',
      },
      {
        id: 'ai-3',
        title: 'Buddhism, Jainism & Early Religious Traditions',
        period: '6th Century BCE – 7th Century CE',
        summary:
          'UPSC regularly tests Buddhist iconography, kingdoms linked to the Buddha, Buddhist/Jain logicians, and early religious history of India.',
        keyPoints: [
          'Kingdoms Directly Associated with Buddha’s Life: Kosala (Shravasti) and Magadha (Rajagriha, Bodh Gaya). Avanti and Gandhara were NOT directly visited by Buddha.',
          'Epithets of Gautama Buddha: Sakyamuni, Tathagata, Siddhartha, Sugata; early aniconic art used the Empty Seat (Meditation), Bodhi Tree (Enlightenment), Wheel (First Sermon), and Stupa (Parinirvana).',
          'Scholars & Traditions: Aryadeva (Mahayana Buddhist, pupil of Nagarjuna), Dignaga (Buddhist logician), Nathamuni (Vaishnava Acharya of Tamil Nadu), Sanghabhuti (Kashmiri Buddhist monk who wrote commentary on Sarvastivada Vinaya in China).',
          'Nagarjuna wrote Madhyamaka Karika; Somadeva Suri (Jain) wrote Nitivakyamrita & Yashastilaka; Nayachandra Suri (Jain) wrote Hammira Mahakavya.',
          'Apostle Saint Thomas: Credited in Indian tradition (and TNPSC keys) with introducing Christianity to India in 52 CE.',
        ],
        examFocus: 'Distinguish Buddhist scholars (Aryadeva, Dignaga, Nagarjuna, Sanghabhuti) from Vaishnava (Nathamuni) and Jain (Jinasena, Gunabhadra, Somadeva Suri).',
      },
      {
        id: 'ai-4',
        title: 'Gupta Empire, Navaratnas & Classical Sanskrit Literature',
        period: '319 – 650 CE',
        summary:
          'Gupta inscriptions, Chinese pilgrims, court scholars, playwrights, and medical/astronomical masters form core recurring match-the-following questions.',
        keyPoints: [
          'Samudragupta (335–375 CE): Allahabad Pillar Inscription (Prayaga Prashasti) composed by Harisena records his northern (Aryavarta) and southern (Dakshinapatha) campaigns.',
          'Chandragupta II (Vikramaditya): Chinese pilgrim Fa-hien (Faxian) visited during his reign (399–414 CE); patronized the Navaratnas.',
          'Kumaragupta I: Founded the Mahavihara of Nalanda (frequently contrasted with Samudragupta and Srigupta in TNPSC).',
          'Scholars & Fields Match: Kalidasa (poet/dramatist — Abhijnanashakuntalam), Varahamihira (astronomer — Brihat Samhita), Amarasimha (lexicographer — Amarakosha), Dhanvantari (physician), Vagbhata (Ashtanga Samgraha & Ashtanga Hridaya).',
          'Sanskrit Playwrights: Bhasa (Svapnavasavadattam, Pratijna-Yaugandharayana — earliest classical playwright), Bhavabhuti (Malatimadhava, Uttararamacharita), Hastimalla (Jain playwright), Kshemeshvara (Chandakaushika).',
          'Scholar–Ruler Trap (UPSC 2020): Panini was NOT contemporary with Pushyamitra Shunga (Patanjali was); Amarasimha was at Chandragupta II’s court (not Harshavardhana’s); Kalidasa was at Chandragupta II’s court.',
        ],
        examFocus: 'Watch the scholar–ruler chronology trap: Panini (~5th c. BCE) vs Patanjali (Pushyamitra Shunga) vs Kalidasa/Amarasimha (Chandragupta II) vs Banabhatta (Harsha).',
      },
      {
        id: 'ai-5',
        title: 'Early Medieval Dynasties, Inscriptions & Literary Works',
        period: '600 – 1200 CE',
        summary:
          'Early medieval polity spans Rashtrakutas, Gurjara-Pratiharas, Palas, Chandelas, Paramaras, and Pallavas — tested through chronology, founders, and texts.',
        keyPoints: [
          'Chronology of Early Medieval Rulers (UPSC 2020): Mahendravarman I (Pallava, c. 600–630 CE) → Gopala (Pala founder, c. 750 CE) → Mihira Bhoja (Pratihara, c. 836–885 CE) → Parantaka I (Chola, 907–955 CE).',
          'Dynasty–King Matches (UPSC 2022): Nannuka (Chandela founder), Jayashakti (Chandela), Nagabhata II (Gurjara-Pratihara), Bhoja (Paramara of Malwa / Mihira Bhoja of Pratihara).',
          'Rashtrakuta Literature (TNPSC 2025): Amoghavarsha I (Kavirajamarga — earliest Kannada poetics), Jinasena (Adipurana), Gunabhadra (Mahapurana / Uttarapurana), Banabhatta (Kadambari & Harshacharita).',
          'Bilhana: Kashmiri court poet of Western Chalukya Vikramaditya VI; authored Vikramankadevacharita.',
          'Kharavela of Kalinga: Hathigumpha Inscription at Udayagiri (Odisha) — paired alongside Ashoka (Rock Edicts), Samudragupta (Allahabad Pillar), and Rajendra Chola I (Tiruvalangadu/Thanjai plates).',
          'Pliny the Elder (Natural History): Roman writer who lamented gold drain to India and described the Chera port of Musiri (Muziris).',
        ],
        examFocus: 'Master the Rashtrakuta literary quartet (Amoghavarsha I, Jinasena, Gunabhadra, Banabhatta) and the 4-ruler chronology sequence.',
      },
    ],
    examTraps: [
      {
        confusion: 'Thinking William Jones or Max Müller deciphered Ashokan edicts',
        fact: 'James Prinsep deciphered the Brahmi and Kharosthi Ashokan edicts in 1837.',
      },
      {
        confusion: 'Confusing John Marshall with Alexander Cunningham as ASI’s first surveyor',
        fact: 'Alexander Cunningham was the first Archaeological Surveyor (1861); John Marshall led ASI during the 1921–22 Indus excavations.',
      },
      {
        confusion: 'Pairing Panini with Pushyamitra Shunga or Amarasimha with Harshavardhana',
        fact: 'Patanjali (Mahabhashya) was Pushyamitra Shunga’s contemporary; both Kalidasa and Amarasimha belong to Chandragupta II’s court.',
      },
      {
        confusion: 'Mixing up Samudragupta and Kumaragupta I on Nalanda',
        fact: 'Kumaragupta I (Shakraditya) founded Nalanda Mahavihara; Samudragupta is associated with the Allahabad Pillar Inscription.',
      },
    ],
    conceptCards: [
      {
        id: 'concept-ai-1',
        moduleId: 'ancient-india',
        subtopic: 'Indian archaeology',
        prompt: 'Match the 4 classic Harappan sites with their excavators: Lothal, Dholavira, Chanhudaro, and Mohenjo-daro.',
        answer: 'Lothal → S. R. Rao · Dholavira → R. S. Bisht · Chanhudaro → N. G. Majumdar · Mohenjo-daro → R. D. Banerji (1922)',
        explanation:
          'TNPSC Group IV repeatedly asks site-to-excavator pairings. Also remember Suraj Bhan excavated Mitathal, Daya Ram Sahni excavated Harappa (1921), and Alexander Cunningham was the first Archaeological Surveyor of India (1861).',
        examTrapNote: 'Do not confuse Alexander Cunningham (1861 first surveyor) with John Marshall (DG during 1921–22 Indus discoveries).',
        keyFigures: ['Alexander Cunningham', 'R. D. Banerji', 'S. R. Rao', 'R. S. Bisht', 'N. G. Majumdar'],
      },
      {
        id: 'concept-ai-2',
        moduleId: 'ancient-india',
        subtopic: 'Ancient India',
        prompt: 'What are the key Ashokan inscription facts tested in UPSC & TNPSC: decipherer, portrait site, religious tolerance edict, and South Indian kingdoms edict?',
        answer: 'Decipherer: James Prinsep (1837) · Portrait ("Ranyo Ashoka"): Kanaganahalli · Tolerance: Major Rock Edict XII · South Indian kingdoms: Major Rock Edict II',
        explanation:
          'Major Rock Edict II mentions Cholas, Pandyas, Satyaputras (Adiyaman of Tagadur), and Keralaputras. Ashokan officers included Rajukas, Pradeshikas, and Yuktas.',
        examTrapNote: 'Brihadratha was the last Mauryan ruler (killed by Pushyamitra Shunga), NOT Bimbisara or Ajatashatru (Haryanka dynasty).',
        keyFigures: ['Ashoka', 'James Prinsep', 'Brihadratha Maurya', 'Pushyamitra Shunga'],
      },
      {
        id: 'concept-ai-3',
        moduleId: 'ancient-india',
        subtopic: 'Ancient India',
        prompt: 'Distinguish the Gupta Navaratnas & classical Sanskrit authors: Kalidasa, Varahamihira, Amarasimha, Dhanvantari, Vagbhata, and Bhasa.',
        answer: 'Kalidasa (poet) · Varahamihira (astronomer) · Amarasimha (lexicographer, Amarakosha) · Dhanvantari (physician) · Vagbhata (Ashtanga Samgraha) · Bhasa (playwright, Svapnavasavadattam)',
        explanation:
          'Fa-hien visited India during Chandragupta II’s reign, while Kumaragupta I founded Nalanda. Bhavabhuti, Hastimalla, and Kshemeshvara were also renowned playwrights.',
        keyFigures: ['Chandragupta II', 'Kalidasa', 'Varahamihira', 'Amarasimha', 'Dhanvantari', 'Vagbhata', 'Bhasa'],
      },
      {
        id: 'concept-ai-4',
        moduleId: 'ancient-india',
        subtopic: 'Ancient and early medieval India',
        prompt: 'Match these 4 famous early medieval works to their authors: Kavirajamarga, Adipurana, Mahapurana, and Kadambari.',
        answer: 'Kavirajamarga → Amoghavarsha I · Adipurana → Jinasena · Mahapurana → Gunabhadra · Kadambari → Banabhatta',
        explanation:
          'Rashtrakuta king Amoghavarsha I patronized Jain scholars Jinasena and Gunabhadra and authored Kavirajamarga. Banabhatta was Harshavardhana’s court poet (also wrote Harshacharita).',
        keyFigures: ['Amoghavarsha I', 'Jinasena', 'Gunabhadra', 'Banabhatta'],
      },
    ],
  },

  {
    id: 'tamil-history',
    number: '02',
    title: 'Ancient & Medieval Tamil Nadu',
    shortTitle: 'TN Dynasties',
    syllabusTag: 'TNPSC Unit VIII · UPSC GS I',
    eraRange: '300 BCE – 1700 CE',
    overview:
      'Complete dynastic history of Tamilakam — Sangam Cheras, Cholas, Pandyas & Velir chieftains, Pallava cave/structural temples and titles, Imperial Chola conquests and architecture, Jain Dravida Sangha, and Thanjavur Nayaks.',
    rawTopics: ['Ancient Tamil Nadu', 'Medieval Tamil Nadu'],
    timeline: [
      { year: 'c. 300 BCE – 300 CE', title: 'Sangam Age (Muvendar & Velir)', detail: 'Cheras (Udiyanjeral, Neduncheralathan, Senguttuvan, Perum Cheral Irumporai), Cholas (Karikala, Ilamcetcenni, Kochchenganan, Perunarkilli), Pandyas (Nedunjeliyan), and Adiyaman (Satyaputra).' },
      { year: '470 CE', title: 'Dravida Sangha at Madurai', detail: 'Jain monk Vajranandi founded the Dravida Sangha in Madurai during the Kalabhra era.' },
      { year: 'c. 575–600 CE', title: 'Simhavishnu Revives Pallavas', detail: 'Ended Kalabhra rule in Tondaimandalam; father of Mahendravarman I.' },
      { year: '600–630 CE', title: 'Mahendravarman I', detail: 'Rock-cut cave temples, Kudumiyanmalai music inscription (guru Rudracharya), titles Mattavilasa, Vichitrachitta, Chitrakarapuli.' },
      { year: '630–668 CE', title: 'Narasimhavarman I (Mamalla)', detail: 'Defeated Pulakesin II at Vatapi (Vatapikondan); Rathas at Mamallapuram.' },
      { year: '700–728 CE', title: 'Narasimhavarman II (Rajasimha)', detail: 'Built Shore Temple at Mamallapuram and Kailasanatha Temple at Kanchipuram.' },
      { year: '907–955 CE', title: 'Parantaka I Chola', detail: 'Captured Madurai ("Madurai Kondan"), gilded the Chidambaram Nataraja temple roof with gold, issued Uttaramerur inscriptions.' },
      { year: '985–1014 CE', title: 'Rajaraja Chola I', detail: 'Built Brihadeeswarar (Big) Temple at Thanjavur (1010 CE); standardized land survey and local self-government.' },
      { year: '1014–1044 CE', title: 'Rajendra Chola I', detail: 'Gangaikonda Cholapuram; 1025 CE naval expedition against Srivijaya (Kadaram Kondan).' },
      { year: '1565 / 1560–1600', title: 'Thanjavur Nayaks & Talikota', detail: 'Sevappa Nayak founded Thanjavur Nayak rule; Achutappa Nayak and Raghunatha Nayak ruled during post-Talikota Vijayanagara era.' },
    ],
    lessons: [
      {
        id: 'th-1',
        title: 'Sangam Age Polities: Muvendar, Velir & Ashokan Links',
        period: '300 BCE – 300 CE',
        summary:
          'Both TNPSC and UPSC 2026 test exact attribution of Sangam rulers to Chera, Chola, and Pandya dynasties as well as epigraphic links with Ashoka.',
        keyPoints: [
          'Satyaputra in Ashoka’s Rock Edict II: Identified epigraphically (Jambai inscription) with Adiyaman Neduman Anji of Tagadur (Dharmapuri).',
          'Chera Kings: Udiyanjeral (earliest Chera, fed armies in Kurukshetra legend), Imayavaramban Neduncheralathan, Cheran Senguttuvan (Pattini cult / Kannagi), Perum Cheral Irumporai (distinct from Sangam Cholas!).',
          'Sangam Chola Kings: Ilamcetcenni, Karikala Chola (Battle of Venni, Kallanai/Grand Anicut), Perunarkilli (performed Rajasuya), Kochchenganan (built 70 Shaiva Mada temples).',
          'Sangam Pandya Kings: Nedunjeliyan (Talaiyalanganathu Cheruvendra Nedunjeliyan; also Aryappadai Kadantha Nedunjeliyan of Silappadikaram).',
          'Trade & Ports: Roman author Pliny the Elder documented Musiri (Muziris) on the Chera coast; Vel Pari was a famous Kadai Ezhu Vallal (Parambu Nadu).',
        ],
        examFocus: 'Group IV 2022 asked to spot the Chera ruler (Perum Cheral Irumporai) among Sangam Chola rulers (Ilamcetcenni, Kochchenganan, Perunarkilli).',
      },
      {
        id: 'th-2',
        title: 'Pallavas of Kanchi: Lineage, Titles, Music & Temples',
        period: '575 – 897 CE',
        summary:
          'Pallava kings are heavily tested for parent-son succession, architectural firsts, Sanskrit plays, and royal birudas (titles).',
        keyPoints: [
          'Simhavishnu → Mahendravarman I → Narasimhavarman I → Mahendravarman II → Paramesvaravarman I → Narasimhavarman II (Rajasimha) → Nandivarman II/III.',
          'Mahendravarman I (Son of Simhavishnu): Authored Mattavilasa Prahasana; held famous titles Mattavilasa, Vichitrachitta, Chitrakarapuli, Gunabhara, Sankirnajati. Initiated rock-cut Mandagapattu cave temple.',
          'Kudumiyanmalai Music Inscription: Attributed to Mahendravarman I / Parama Maheshvara, referencing music master Rudracharya.',
          'Narasimhavarman I (Mamalla): Defeated Chalukya Pulakesin II, assumed Vatapikondan; monolithic Pancha Rathas at Mahabalipuram.',
          'Narasimhavarman II (Rajasimha): Built the structural Kailasanatha Temple at Kanchipuram and Shore Temple at Mamallapuram; patronized Sanskrit scholar Dandin.',
        ],
        examFocus: 'Remember Kailasanatha Temple at Kanchi = Narasimhavarman II (Rajasimha), NOT Narasimhavarman I; Son of Simhavishnu = Mahendravarman I.',
      },
      {
        id: 'th-3',
        title: 'Imperial Cholas: Titles, Temples & Overseas Expeditions',
        period: '850 – 1279 CE',
        summary:
          'Imperial Chola rulers dominate TNPSC & UPSC questions on temple patronage, local administration, and Southeast Asian naval power.',
        keyPoints: [
          'Aditya Chola I: Defeated Pallava Aparajita, consolidated Chola rule in Tondaimandalam.',
          'Parantaka I (907–955 CE): Defeated Pandya Rajasimha II to earn title "Madurai Kondan" (Conqueror of Madurai); covered the roof of the Chidambaram Nataraja Temple (Ponnambalam) with gold; Uttaramerur inscriptions (919 & 921 CE) detail Kudavolai village elections.',
          'Rajaraja Chola I (985–1014 CE): Constructed Brihadeeswarar Temple (Big Temple) at Thanjavur; conquered northern Sri Lanka and Maldives; encouraged Nambiyandar Nambi to recover Thevaram.',
          'Rajendra Chola I (1014–1044 CE): Led expedition to the Ganga (Gangaikondan, built Gangaikonda Cholapuram) and the 1025 CE naval campaign against Srivijaya (Sumatra/Malaya — Kadaram Kondan).',
          'Dravida Sangha (470 CE): Founded in Madurai by Jain monk Vajranandi (often tested alongside ancient Tamil religious history).',
        ],
        examFocus: 'Both "Madurai Kondan" and "Gold roof of Chidambaram Nataraja Temple" belong to Parantaka I — do NOT pick Rajaraja I or Aditya I.',
      },
      {
        id: 'th-4',
        title: 'Nayaks of Thanjavur & Maratha Transition',
        period: '1532 – 1855 CE',
        summary:
          'Post-Vijayanagara Tamil Nadu saw Nayak kingdoms at Madurai, Thanjavur, and Gingee followed by Thanjavur Marathas (Serfoji II).',
        keyPoints: [
          'Sevappa Nayak (1532–1580): Founder of the Thanjavur Nayak dynasty, originally governor under Vijayanagara.',
          'Achutappa Nayak (1560–1614): Co-ruler and successor of Sevappa Nayak; linked in TNPSC Group IV 2016 key to Thanjavur Nayak support/era around the Battle of Talikota (1565) and patronage of Srirangam & Rameswaram temples.',
          'Raghunatha Nayak (1600–1634): Greatest Thanjavur Nayak; scholar-musician who built Saraswathi Mahal library roots and supported Carnatic music.',
          'Serfoji II (Thanjavur Maratha, 1798–1832): Expanded the Saraswathi Mahal Library and established modern print/medical institutions in Thanjavur.',
        ],
        examFocus: 'Distinguish Nayak rulers (Sevappa, Achutappa, Raghunatha) from Thanjavur Maratha ruler Serfoji.',
      },
    ],
    examTraps: [
      {
        confusion: 'Attributing "Madurai Kondan" or Chidambaram gold roof to Rajaraja Chola I',
        fact: 'Both belong to Parantaka I Chola (907–955 CE).',
      },
      {
        confusion: 'Confusing Narasimhavarman I with Narasimhavarman II for Kanchi Kailasanatha Temple',
        fact: 'Narasimhavarman II (Rajasimha) built Kanchi Kailasanatha Temple; Narasimhavarman I built the Mamallapuram Rathas.',
      },
      {
        confusion: 'Mixing up Perum Cheral Irumporai with Sangam Chola kings',
        fact: 'Names containing "Cheral" or "Irumporai" are Chera rulers; "Cenni", "Killi", and "Valavan" are Chola titles.',
      },
      {
        confusion: 'Linking Adiyaman with Karikala or Vel Pari for Ashoka’s Satyaputra',
        fact: 'Jambai Tamil-Brahmi inscription proved "Satiyaputo" in Ashoka’s edict refers to Adiyaman (Atiyan Neduman Anji).',
      },
    ],
    conceptCards: [
      {
        id: 'concept-th-1',
        moduleId: 'tamil-history',
        subtopic: 'Ancient Tamil Nadu',
        prompt: 'Who is identified as "Satyaputra" in Ashoka’s Major Rock Edict II, and which inscription confirms it?',
        answer: 'Adiyaman (Atiyan Neduman Anji of Tagadur), confirmed by the Jambai Tamil-Brahmi inscription.',
        explanation:
          'Ashoka’s Rock Edict II lists four southern neighbours: Chodas (Cholas), Pandyas, Satiyaputo (Adiyaman), and Ketalaputo (Cheras).',
        keyFigures: ['Adiyaman', 'Ashoka'],
      },
      {
        id: 'concept-th-2',
        moduleId: 'tamil-history',
        subtopic: 'Medieval Tamil Nadu',
        prompt: 'Which Chola ruler earned the title "Madurai Kondan" and gilded the Chidambaram Nataraja temple roof with gold?',
        answer: 'Parantaka I Chola (907–955 CE)',
        explanation:
          'Parantaka I defeated the Pandya ruler Rajasimha II to earn "Madurai Kondan", covered the Chidambaram shrine roof in gold, and issued the Uttaramerur inscriptions.',
        examTrapNote: 'Frequently confused with Rajaraja Chola I (Big Temple, Thanjavur) and Rajendra Chola I (Srivijaya naval campaign).',
        keyFigures: ['Parantaka I', 'Rajaraja Chola I', 'Rajendra Chola I'],
      },
      {
        id: 'concept-th-3',
        moduleId: 'tamil-history',
        subtopic: 'Medieval Tamil Nadu',
        prompt: 'Match Pallava achievements: Son of Simhavishnu & Mattavilasa title, Kanchi Kailasanatha temple builder, and Kudumiyanmalai music guru.',
        answer: 'Mahendravarman I (Son of Simhavishnu, Mattavilasa) · Narasimhavarman II / Rajasimha (Kanchi Kailasanatha) · Rudracharya (Kudumiyanmalai music inscription)',
        explanation:
          'Mahendravarman I pioneered rock-cut temples and Sanskrit satire (Mattavilasa Prahasana). His great-grandson Rajasimha built structural sandstone temples at Kanchi and Mamallapuram.',
        keyFigures: ['Simhavishnu', 'Mahendravarman I', 'Narasimhavarman II (Rajasimha)', 'Rudracharya'],
      },
    ],
  },

  {
    id: 'tamil-literature',
    number: '03',
    title: 'Tamil Literature & Heritage',
    shortTitle: 'Tamil Literature',
    syllabusTag: 'TNPSC Unit VIII (Tirukkural & Literature)',
    eraRange: 'c. 300 BCE – Present',
    overview:
      'Comprehensive coverage of Tolkappiyam, Tirukkural (ethics, polity, statecraft, metaphors, and modern tributes), Pathinenkilkanakku moral works, Bhakti Tirumurai & Nalayira Divya Prabandham, medieval court poets, Tamil Renaissance scholars, and modern Sahitya Akademi writers.',
    rawTopics: ['Tamil literature', 'Tamil literature and colonial history'],
    timeline: [
      { year: 'c. 3rd c. BCE – 1st c. CE', title: 'Tolkappiyam by Tolkappiyar', detail: 'Oldest extant Tamil grammar; Meyppattiyal classifies 8 human emotions (Meyppadu).' },
      { year: 'c. 1st c. BCE – 2nd c. CE', title: 'Tirukkural by Thiruvalluvar', detail: '1,330 couplets across Aram (Virtue), Porul (Wealth/Polity), and Inbam (Love).' },
      { year: 'c. 4th–6th c. CE', title: 'Pathinenkilkanakku (18 Minor Works)', detail: 'Includes Iniyavai Narpathu by Poothan Senthanar, Naladiyar, Nanmanikkadigai (Vilambi Naganar).' },
      { year: '6th–9th c. CE', title: 'Bhakti Saints: Nayanmars & Alvars', detail: 'Karaikkal Ammaiyar (Arputha Thiruvandhadhi), Cheraman Perumal Nayanar, Andal (Thiruppavai & Nachiyar Thirumozhi).' },
      { year: '10th–12th c. CE', title: 'Tirumurai & Chola Court Poets', detail: 'Nambiyandar Nambi compiled the Tirumurai; Sekkizhar (Periya Puranam), Ottakoothar (Moovar Ula), Kamban (Kambaramayanam), Jayamkondar (Kalingattuparani).' },
      { year: '16th–18th c. CE', title: 'Moral & Devotional Works', detail: 'Athiveerarama Pandiyar (Vetriverkai), Kumaraguruparar (Neethineri Vilakkam), Thuraimangalam Sivaprakasar (Nanneri), Thayumanavar (philosophical hymns).' },
      { year: '1816 / 1879 / 1891', title: 'Colonial & Modern Tamil Milestones', detail: 'F. W. Ellis issued Thiruvalluvar gold coin; Mayuram Vedanayagam Pillai wrote Prathapa Mudaliar Charithram (1879); P. Sundaram Pillai wrote Manonmaniam (1891).' },
      { year: '20th Century', title: 'Modern Poets & Scholars', detail: 'Subramania Bharati, Bharathidasan, Kavimani Desigavinayagam Pillai, Namakkal Ramalingam Pillai, Ki. Aa. Pe. Viswanatham, K. R. Venugopala Sharma (Thiruvalluvar portrait), Jayakanthan, Erode Tamilanban.' },
    ],
    lessons: [
      {
        id: 'tl-1',
        title: 'Tirukkural: Core Exam Themes (Aram & Porul)',
        period: '19+ Past-Exam Questions in File',
        summary:
          'Thiruvalluvar is the 4th most tested figure in the entire corpus! TNPSC Group II, IIIA, and IV directly test specific Kural concepts on governance, ethics, wealth, and metaphors.',
        keyPoints: [
          'Impartiality (Naduvunilaimai): True impartiality is like a balanced scale beam; wealth gained without equity should be rejected.',
          'Kingship & Governance (Iraimatchi / Nadu): A king must bear bitter criticism (Kural 389 — "Sevikaippa sorporukkum panbudai vendan"); 6 limbs of a kingdom = Army, People, Wealth, Ministers, Allies, Forts (Padai, Kudi, Kool, Amaichu, Natpu, Aran).',
          'Elements of an Ideal Nation (Nadu): Unfailing produce, worthy men, undiminishing wealth, free from hunger, disease, and destructive enmity.',
          'Truthfulness (Vaimai) & Inner Clarity: Truth is speaking words free from any harm; outer cleanliness comes from water, inner purity comes from truth (Vaimai).',
          'Compassion & Vegetarianism (Pulaal Maruthal): How can one practice grace (Arul) while eating another creature’s flesh to fatten one’s own?',
          'Timely Help (Seynnandri Arithal): Help rendered in the hour of need, though small, is greater than the entire world (Kural 102).',
          'Envy (Azhukkaramai) & Poverty (Nalkuravu): Envy is a wealth-destroying fire/foe; poverty deprives one of peaceful sleep like sleeping amidst flames; avoid making enemies of writers/poets (Sollier Uzhavar).',
          'True Jewels & Wise Man’s Wealth: Humility (Panivu) and Sweet Speech (Insol) are true ornaments (Kural 95); a wise/benevolent man’s wealth is compared to a village pond filled with water (Ooruni neer niraindatre) and a fruitful tree in the heart of a town.',
          'Love as Support for Virtue: Love (Anbu) supports not only Virtue (Aram) but also cures/overcomes Vice (Maram) — Kural 76.',
        ],
        examFocus: 'Group IIIA 2023 alone asked 9 consecutive Tirukkural questions! Always link the Tamil keyword (Ooruni, Panivu+Insol, Naduvunilaimai, Vaimai, Seynnandri) to its exact Kural theme.',
      },
      {
        id: 'tl-2',
        title: 'Tolkappiyam, Pathinenkilkanakku & Classical Moral Authors',
        period: 'Sangam – 17th Century',
        summary:
          'Author-to-work match-the-following questions are staples of TNPSC Group IV and Group II.',
        keyPoints: [
          'Tolkappiyar (Tolkappiyam): Defines 8 basic human emotions (Meyppadu): Nagai (laughter), Azhugai (weeping), Ilivaral (humiliation), Marutkai (wonder), Acham (fear), Perumidham (pride), Veguli (anger), Uvagai (joy).',
          'Iniyavai Narpathu ("Forty Sweet Things"): Authored by Poothan Senthanar (distractors: Kapilar, Vilambi Naganar [Nanmanikkadigai], Madurai Kannan Koothanar).',
          'Classical Moral Quartet (TNPSC 2025 & 2013): Avvaiyar (Aathichoodi / Konrai Vendhan / Moodhurai), Athiveerarama Pandiyar (Vetriverkai / Narunthogai), Kumaraguruparar (Neethineri Vilakkam), Thuraimangalam Sivaprakasar (Nanneri).',
          'Mayuram Vedanayagam Pillai: Author of Prathapa Mudaliar Charithram (1879, first Tamil novel) and Neethi Nool.',
        ],
        examFocus: 'Keep the moral-work quartet razor sharp: Vetriverkai = Athiveerarama Pandiyar; Neethineri Vilakkam = Kumaraguruparar; Nanneri = Sivaprakasar; Iniyavai Narpathu = Poothan Senthanar.',
      },
      {
        id: 'tl-3',
        title: 'Bhakti Canon, Tirumurai & Chola Court Poets',
        period: '6th – 18th Century',
        summary:
          'Saiva Tirumurai, Vaishnava Nalayira Divya Prabandham, and imperial Chola epics are repeatedly tested.',
        keyPoints: [
          'Nambiyandar Nambi: Compiled the first 11 books of the Saiva Tirumurai during Rajaraja Chola I’s reign.',
          'Devotional Authors Match (TNPSC 2025 Q120): Andal (Thiruppavai, Nachiyar Thirumozhi), Karaikkal Ammaiyar (Arputha Thiruvandhadhi — first to use Antati meter), Cheraman Perumal Nayanar (Adi Ula / Thirukailaya Gnana Ula), Aranganatha Mudaliyar.',
          'Sekkizhar: Composed Periya Puranam (12th Tirumurai, lives of 63 Nayanmars); missionary scholar G. U. Pope praised Periya Puranam and translated Tirukkural & Thiruvasagam.',
          'Ottakoothar: Chola court poet (Vikrama, Kulothunga II, Rajaraja II) — authored Moovar Ula, Thakkayagapparani; associated with Odisha/Kalinga legends in TNPSC Group IIIA 2023.',
          'Thayumanavar (18th c.): Mystic Saiva philosopher-poet famous for universal unity verses ("Ellorum inburutru irukka ninaippathuve...").',
        ],
        examFocus: 'G. U. Pope praised Periya Puranam; Nambiyandar Nambi (not Rajaraja I or Kulothunga III) compiled the Tirumurai.',
      },
      {
        id: 'tl-4',
        title: 'Colonial Scholars, Tamil Renaissance & Modern Writers',
        period: '1816 – 2010s',
        summary:
          'Modern Tamil literary history blends European Tamil scholars, portrait/commentary attributions, nationalist poets, and Sahitya Akademi awardees.',
        keyPoints: [
          'Francis Whyte Ellis: Madras Collector who propounded the Dravidian language family thesis (1816), translated parts of Tirukkural, and issued a gold coin (Varahan) bearing Thiruvalluvar’s image.',
          'P. Sundaram Pillai (Manonmaniam Sundaranar): Authored Manonmaniam (1891, source of Tamil Thai Vazhthu) and praised Tirukkural as the universal classic for all ages ("Valluvan thannai ulaginukke thanthu...").',
          'Ki. Aa. Pe. Viswanatham: Authored "Valluvarum Kuralum" (contrast with R. P. Sethu Pillai, Tamilannal, Thiru. Vi. Ka.).',
          'K. R. Venugopala Sharma: Created the official iconic portrait of Thiruvalluvar adopted by the Tamil Nadu government (1960).',
          'Nationalist & Modern Poets (Group II 2025): Subramania Bharati (Panchali Sabatham, Kannan Pattu, Kuyil Pattu), Bharathidasan (Pandiyan Parisu, Kudumba Vilakku, Azhagin Sirippu), Kavimani Desigavinayagam Pillai (Malarum Malaiyum, Asia Jothi), Namakkal Ramalingam Pillai (Avanum Avalum, "Kathiyindri Rathamindri").',
          'Modern Fiction & Sahitya Akademi: Jayakanthan (Sila Nerangalil Sila Manithargal, Agni Pravesam), Erode Tamilanban (Vanakkam Valluva — 2004 Sahitya Akademi Award for Tamil poetry).',
        ],
        examFocus: 'Remember the 4 classic single-fact TNPSC favorites: F. W. Ellis (Thiruvalluvar gold coin), K. R. Venugopala Sharma (Thiruvalluvar portrait), Ki. Aa. Pe. Viswanatham (Valluvarum Kuralum), Erode Tamilanban (Vanakkam Valluva).',
      },
    ],
    examTraps: [
      {
        confusion: 'Picking G. U. Pope or Robert Caldwell for issuing the Thiruvalluvar gold coin',
        fact: 'Francis Whyte Ellis (Madras Collector) issued the gold coin featuring Thiruvalluvar; G. U. Pope translated Tirukkural & praised Periya Puranam.',
      },
      {
        confusion: 'Attributing Tirumurai compilation to Rajaraja Chola I or Sekkizhar',
        fact: 'Nambiyandar Nambi compiled the Tirumurai (under Rajaraja I’s patronage); Sekkizhar wrote the 12th Tirumurai (Periya Puranam).',
      },
      {
        confusion: 'Confusing U. V. Swaminatha Iyer or Meenakshi Sundaranar as author of Manonmaniam',
        fact: 'Professor P. Sundaram Pillai wrote Manonmaniam (1891); U. V. Swaminatha Iyer ("Tamil Thatha") rediscovered & published Sangam manuscripts.',
      },
    ],
    conceptCards: [
      {
        id: 'concept-tl-1',
        moduleId: 'tamil-literature',
        subtopic: 'Tamil literature',
        prompt: 'Who issued the Thiruvalluvar gold coin, who painted the official Thiruvalluvar portrait, and who wrote "Valluvarum Kuralum"?',
        answer: 'Gold coin: Francis Whyte Ellis · Official portrait: K. R. Venugopala Sharma · "Valluvarum Kuralum": Ki. Aa. Pe. Viswanatham',
        explanation:
          'All three appear as direct TNPSC Group IV answer keys. Also remember P. Sundaram Pillai wrote Manonmaniam and praised Tirukkural.',
        keyFigures: ['Francis Whyte Ellis', 'K. R. Venugopala Sharma', 'Ki. Aa. Pe. Viswanatham', 'P. Sundaram Pillai'],
      },
      {
        id: 'concept-tl-2',
        moduleId: 'tamil-literature',
        subtopic: 'Tamil literature',
        prompt: 'Match these 4 Tamil moral/literary classics with their authors: Iniyavai Narpathu, Vetriverkai, Neethineri Vilakkam, and Nanneri.',
        answer: 'Iniyavai Narpathu → Poothan Senthanar · Vetriverkai → Athiveerarama Pandiyar · Neethineri Vilakkam → Kumaraguruparar · Nanneri → Thuraimangalam Sivaprakasar',
        explanation:
          'These four moral treatises recur in TNPSC match-the-following questions (2012, 2013, 2025).',
        keyFigures: ['Poothan Senthanar', 'Athiveerarama Pandiyar', 'Kumaraguruparar', 'Thuraimangalam Sivaprakasar'],
      },
      {
        id: 'concept-tl-3',
        moduleId: 'tamil-literature',
        subtopic: 'Tamil literature',
        prompt: 'What are the 6 essential limbs of a nation (Nadu) and the 2 true jewels of a person according to the Tirukkural?',
        answer: '6 Limbs: Army, People, Wealth, Ministers, Allies, Forts (Kural 381) · 2 True Jewels: Humility (Panivu) and Sweet Speech (Insol, Kural 95)',
        explanation:
          'Tirukkural’s Porutpal emphasizes ethical governance, bearing criticism, and wise wealth (compared to a village pond, Ooruni).',
        keyFigures: ['Thiruvalluvar'],
      },
    ],
  },

  {
    id: 'medieval-india',
    number: '04',
    title: 'Medieval India & Bhakti Movement',
    shortTitle: 'Medieval India',
    syllabusTag: 'TNPSC Unit IV · UPSC GS I',
    eraRange: '1000 – 1761 CE',
    overview:
      'End-to-end study of Ghaznavid raids, Delhi Sultanate (Slave, Khalji, Tughlaq, Lodi & Mongol invasions), Vijayanagara & Bahmani kingdoms, Bhakti & Sufi synthesis, Sher Shah Suri, Mughal polity, culture & foreign travelers, and Chhatrapati Shivaji’s Maratha Swarajya.',
    rawTopics: ['Medieval India', 'Medieval and independent India'],
    timeline: [
      { year: '1025–1026 CE', title: 'Mahmud of Ghazni & Somnath', detail: 'Mahmud raided Somnath Temple; scholar Al-Biruni (Kitab-ul-Hind) recorded Indian sciences and Somnath accounts.' },
      { year: '1206–1236 CE', title: 'Qutb al-Din Aibak & Iltutmish', detail: 'Aibak began Qutb Minar; Iltutmish completed it, introduced silver Tanka, and averted Chengiz Khan’s Mongol threat (1221).' },
      { year: '1296–1316 CE', title: 'Ala-ud-din Khalji', detail: 'Repelled major Mongol invasions (up to Delhi), market price controls; court poet Amir Khusrau ("Parrot of India").' },
      { year: '1336 / 1347 CE', title: 'Vijayanagara & Bahmani Founded', detail: 'Harihara I & Bukka founded Vijayanagara (south of Tungabhadra); Ala-ud-Din Bahman Shah founded Bahmani Sultanate.' },
      { year: '1398 CE', title: 'Timur’s Invasion of Delhi', detail: 'Timur invaded during Nasir-ud-din Mahmud Shah Tughlaq (NOT Muhammad bin Tughlaq!).' },
      { year: '1498 / 1510 / 1535', title: 'Portuguese in India', detail: 'Vasco da Gama reached Calicut (1498); Albuquerque captured Goa (1510); Gujarat’s Bahadur Shah ceded Diu (1535); Krishnadevaraya allowed Bhatkal fort.' },
      { year: '1526 / 1540 CE', title: 'Babur & Sher Shah Suri', detail: 'Babur defeated Ibrahim Lodi (last Delhi Sultan) at Panipat (1526); Farid / Sher Shah Suri introduced silver Rupiya (1540–45).' },
      { year: '1556–1605 CE', title: 'Akbar’s Reign & Religious Synthesis', detail: 'Guardian Bairam Khan; Sulh-i-Kul, Ibadat Khana, Din-i-Ilahi; Mian Tansen; Yogavasistha translated into Persian by Nizamuddin Panipati.' },
      { year: '1605–1707 CE', title: 'Jahangir, Shah Jahan & Aurangzeb', detail: 'Jahangir (Chain of Justice, portrait albums); Tavernier wrote on Indian diamonds; Aurangzeb executed Sikh Guru Tegh Bahadur (1675).' },
      { year: '1674 CE', title: 'Shivaji’s Coronation at Raigad', detail: 'Born at Shivneri (1627/1630), mentored by Dadaji Kondadev, raided Surat (1664 & 1670), crowned Chhatrapati at Raigad.' },
    ],
    lessons: [
      {
        id: 'mi-1',
        title: 'Delhi Sultanate: Rulers, Monuments & Mongol Invasions',
        period: '1206 – 1526 CE',
        summary:
          'UPSC and TNPSC test exact ruler attributions for Qutb Minar, Mongol chronology, Amir Khusrau, and the end of the Sultanate.',
        keyPoints: [
          'Qutb al-Din Aibak started building Qutb Minar (completed by Iltutmish, repaired by Firoz Shah Tughlaq).',
          'Iltutmish (1211–1236): Real consolidator of Delhi Sultanate; conquered Sindh, Bengal, Malwa, Ranthambore; refused shelter to Jalaluddin Mangbarni to keep Chengiz Khan away from India.',
          'Mongol Conflict (UPSC 2022 Q57): First Mongol raid on Indus under Iltutmish; during Ala-ud-din Khalji’s reign Mongols marched right up to Delhi and besieged the capital (Siri fort built); Muhammad bin Tughlaq did NOT permanently lose territories to Mongols.',
          'Amir Khusrau (Tuti-e-Hind / "Parrot of India"): Court poet across 7 Delhi Sultans (Balban to Tughlaqs), pioneer of Hindavi, Qawwali, and Sitar/Tabla traditions.',
          'Timur’s Invasion (1398 CE): Occurred under Nasir-ud-din Mahmud Shah (late Tughlaq), NOT Muhammad bin Tughlaq (a classic UPSC 2021 false-pair trap!).',
          'Ibrahim Lodi (1517–1526): Last Sultan of Delhi; defeated by Babur at the First Battle of Panipat (1526).',
        ],
        examFocus: 'Watch the UPSC 2021 trap: Chengiz Khan = Iltutmish (TRUE); Timur = Muhammad bin Tughlaq (FALSE, 1398); Vasco da Gama = Deva Raya II (FALSE, 1498 was Saluva/Tuluva era).',
      },
      {
        id: 'mi-2',
        title: 'Vijayanagara & Bahmani Kingdoms + Foreign Travelers',
        period: '1336 – 1600 CE',
        summary:
          'Vijayanagara hydraulic engineering, taxation, women’s roles, and Bahmani coin titles appear almost every year in UPSC & TNPSC.',
        keyPoints: [
          'Harihara I & Bukka (1336): Founded Vijayanagara on the southern bank of the Tungabhadra (tributary of Krishna).',
          'Devaraya I (1406–1422): Built a major dam across the Tungabhadra River with a 15-mile aqueduct/canal into Vijayanagara city.',
          'Krishnadevaraya (1509–1529, Tuluva Dynasty): Authored Telugu classic Amuktamalyada and Sanskrit Jambavati Kalyanam; patronized Ashtadiggajas; permitted Portuguese to build a fort at Bhatkal (1510); fixed land tax based on soil quality and taxed private workshops/industries.',
          'Fernao Nuniz (Portuguese chronicler, c. 1535): Recorded that Vijayanagara women excelled as wrestlers, astrologers, accountants, writers, and soothsayers.',
          'Ala-ud-Din Bahman Shah (Hasan Gangu, 1347): Founder of Bahmani Kingdom; struck coins styling himself "Second Alexander" (Sikandar-i-Sani — note: Alauddin Khalji also used this title historically, while TNPSC Group IV 2024 key specifically tested Ala-ud-Din Bahman Shah).',
        ],
        examFocus: 'Devaraya I = Tungabhadra dam/canal; Krishnadevaraya = Amuktamalyada + Bhatkal Portuguese fort; Nuniz = Vijayanagara women’s professions.',
      },
      {
        id: 'mi-3',
        title: 'Mughal Empire, Sher Shah Suri & European Arrivals',
        period: '1526 – 1761 CE',
        summary:
          'Covers Babur’s military impact, Sher Shah’s currency reforms, Akbar’s synthesis, Mughal painting, religious martyrs, and European travelers.',
        keyPoints: [
          'Babur’s Arrival (1526, UPSC 2015): Established Timurid dynasty in Delhi (gunpowder & arch/dome were ALREADY known in India before Babur — classic UPSC trap!).',
          'Sher Shah Suri (Original name: Farid): Defeated Humayun (Chausa 1539, Kannauj 1540); introduced the standardized silver "Rupiya" (precursor to modern Indian rupee) and Grand Trunk Road.',
          'Akbar (1556–1605): Guardian Bairam Khan led Battle of Panipat II (1556); religious synthesis via Sulh-i-Kul (universal peace), abolition of Jizya (1564), Ibadat Khana (1575), Din-i-Ilahi (1582). Under Akbar, Nizamuddin Panipati translated Yogavasistha into Persian.',
          'Mian Tansen (UPSC 2019): Title "Tansen" was given by Raja Vikramjit of Gwalior (NOT Akbar — Akbar gave "Mian"); composed Dhrupads on Hindu deities, invented ragas (Miyan ki Malhar, Miyan ki Todi).',
          'Jahangir (1605–1627): Installed the golden "Chain of Justice" (Zanjir-i-Adl) at Agra Fort; shifted Mughal painting from illustrated manuscripts (Akbar) to individual portraits and Muraqqa albums.',
          'Aurangzeb (1658–1707): Ordered execution of the 9th Sikh Guru, Guru Tegh Bahadur (1675).',
          'European Travelers & Portuguese: Jean-Baptiste Tavernier (French gem merchant) gave detailed accounts of Indian diamond mines (Golconda/Kollur); Francis Xavier (Jesuit founder member) died on Shangchuan Island (NOT Goa — his body rests in Goa; feast celebrated in Goa); Gujarat Sultan Bahadur Shah surrendered Diu to the Portuguese (1535).',
          '18th-Century Successor States (UPSC 2021): Rohilkhand emerged out of territories occupied by Ahmad Shah Durrani’s era Afghan chiefs (Ali Muhammad Khan); Mysore grew from Vijayanagara; Arcot from Nizam/Mughals.',
        ],
        examFocus: 'Remember: Original name Farid + Silver Rupiya = Sher Shah Suri; Chain of Justice + Portrait Albums = Jahangir; Yogavasistha Persian translation = Akbar; Diamonds = Tavernier.',
      },
      {
        id: 'mi-4',
        title: 'Bhakti & Sufi Chronology and Chhatrapati Shivaji',
        period: '11th – 17th Century',
        summary:
          'UPSC tests saint-ruler contemporaneity traps alongside Ramanuja & Chaitanya’s philosophies, while TNPSC regularly tests Shivaji’s biography.',
        keyPoints: [
          'Ramanuja (1017–1137 CE): Propounded Vishishtadvaita (Qualified Non-dualism); taught that intense devotion (Bhakti / Prapatti) to Vishnu is the best path to salvation.',
          'Chaitanya Mahaprabhu (1486–1534): Popularized Gaudiya Vaishnavism, Sankirtan (congregational chanting), and Achintya Bheda-Abheda in Bengal and Odisha, breaking caste barriers in devotion.',
          'Saint–Ruler Chronology Trap (UPSC 2019 Q13): Nimbarka (11th–12th c.) was NOT contemporary with Akbar; Kabir (1440–1518) was NOT influenced by Shaikh Ahmad Sirhindi (1564–1624, who lived AFTER Kabir!).',
          'Chhatrapati Shivaji: Born at Shivneri Fort (Pune); guardian/mentor Dadaji Kondadev; sacked Surat twice (1664 & 1670); crowned Chhatrapati at Raigad Fort in 1674; governed via Ashtapradhan council.',
          'Somnath Temple Continuity (UPSC 2022): One of the 12 Jyotirlingas; described by Al-Biruni; rebuilt after independence and inaugurated by President Rajendra Prasad (NOT S. Radhakrishnan — classic UPSC trap!).',
        ],
        examFocus: 'Shivaji’s 3 TNPSC anchors: Birthplace = Shivneri, Mentor = Dadaji Kondadev, Coronation = Raigad (1674).',
      },
    ],
    examTraps: [
      {
        confusion: 'Thinking Akbar gave Tansen his title "Tansen" or introduced portrait albums',
        fact: 'Raja Vikramjit of Gwalior gave the title "Tansen" (Akbar gave "Mian"); Jahangir shifted Mughal art to portrait albums.',
      },
      {
        confusion: 'Assuming Kabir was influenced by Shaikh Ahmad Sirhindi',
        fact: 'Kabir (1440–1518) lived a century BEFORE Shaikh Ahmad Sirhindi (1564–1624).',
      },
      {
        confusion: 'Crediting Babur with introducing gunpowder or arches/domes to India',
        fact: 'Gunpowder and true arches/domes were already in India during the Delhi Sultanate; Babur introduced the Timurid dynasty and Tulughma field artillery tactics.',
      },
      {
        confusion: 'Confusing Al-Biruni with Amir Khusrau as "Parrot of India"',
        fact: 'Amir Khusrau is the "Parrot of India" (Tuti-e-Hind); Al-Biruni wrote Kitab-ul-Hind.',
      },
    ],
    conceptCards: [
      {
        id: 'concept-mi-1',
        moduleId: 'medieval-india',
        subtopic: 'Medieval India',
        prompt: 'Who introduced the silver Rupiya (and whose original name was Farid), and who installed the Chain of Justice?',
        answer: 'Sher Shah Suri (original name: Farid; silver Rupiya) · Jahangir (Chain of Justice / Zanjir-i-Adl)',
        explanation:
          'Sher Shah Suri reformed land revenue and minted the 178-grain silver Rupiya. Jahangir installed the Chain of Justice at Agra Fort and championed Mughal portrait albums.',
        keyFigures: ['Sher Shah Suri', 'Jahangir'],
      },
      {
        id: 'concept-mi-2',
        moduleId: 'medieval-india',
        subtopic: 'Medieval India',
        prompt: 'Match these 4 Vijayanagara / Portuguese / Traveler facts: Tungabhadra dam, Bhatkal Portuguese fort, Diu surrender, and Indian diamonds chronicle.',
        answer: 'Tungabhadra dam: Devaraya I · Bhatkal fort: Krishnadevaraya · Diu surrender: Bahadur Shah of Gujarat · Indian diamonds: Jean-Baptiste Tavernier',
        explanation:
          'All four were direct UPSC CSE Prelims questions between 2018 and 2024.',
        keyFigures: ['Devaraya I', 'Krishnadevaraya', 'Bahadur Shah', 'Jean-Baptiste Tavernier'],
      },
      {
        id: 'concept-mi-3',
        moduleId: 'medieval-india',
        subtopic: 'Medieval India',
        prompt: 'Recall Chhatrapati Shivaji’s three most-tested TNPSC milestones: Birthplace, Early Mentor, and Coronation Fort.',
        answer: 'Birthplace: Shivneri Fort · Mentor: Dadaji Kondadev · Coronation: Raigad Fort (1674)',
        explanation:
          'Shivaji also raided the Mughal port of Surat in 1664 and 1670 and established the Ashtapradhan council of eight ministers.',
        keyFigures: ['Shivaji', 'Dadaji Kondadev'],
      },
    ],
  },

  {
    id: 'colonial-1857',
    number: '05',
    title: 'Colonial Rule & Revolt of 1857',
    shortTitle: 'Colonial & 1857',
    syllabusTag: 'TNPSC Unit IV & VII · UPSC GS I',
    eraRange: '1673 – 1935 CE',
    overview:
      'End-to-end study of European footholds, Mir Qasim & Bengal, British land revenue settlements (Permanent, Ryotwari), Governor-Generals & Viceroys (Cornwallis, Wellesley, Dalhousie, Lytton, Ripon, Curzon), colonial education & banking institutions, and the Revolt of 1857.',
    rawTopics: ['Colonial India', 'Colonial institutions', 'Indian resistance', 'Revolt of 1857'],
    timeline: [
      { year: '1673', title: 'Pondicherry Granted to the French', detail: 'Sher Khan Lodi (Governor of Valikondapuram under Bijapur) granted Pondicherry to François Martin.' },
      { year: '1760–1764', title: 'Mir Qasim & Battle of Buxar', detail: 'Mir Qasim shifted capital to Munger, abolished internal duties, and allied with Shuja-ud-Daula & Shah Alam II at Buxar (1764).' },
      { year: '1793', title: 'Permanent Settlement (Cornwallis)', detail: 'Zamindars made hereditary landowners in Bengal/Bihar/Odisha with Sunset Law revenue rules.' },
      { year: '1798 / 1800', title: 'Subsidiary Alliance & Fort William College', detail: 'Lord Wellesley introduced Subsidiary Alliance (keep French/Napoleon out, maintain British troops at Indian cost) and Fort William College (train British civilians in Indian languages).' },
      { year: '1820', title: 'Ryotwari Settlement in Madras', detail: 'Developed by Alexander Read and Thomas Munro — direct settlement with cultivators (ryots), bypassing zamindars.' },
      { year: '1835 / 1854', title: 'Macaulay’s Minute & Wood’s Despatch', detail: 'Macaulay promoted English education & downward filtration (1835); Wood’s Despatch (1854) became the "Magna Carta of English Education".' },
      { year: '1848–1856', title: 'Lord Dalhousie’s Legacy', detail: 'Doctrine of Lapse, Indian Railways (1853), Telegraph, Postal Act, Public Works Department.' },
      { year: '1857', title: 'Revolt of 1857', detail: 'Mangal Pandey at Barrackpore; Delhi (Bahadur Shah II), Lucknow (Begum Hazrat Mahal), Jhansi (Rani Lakshmibai), Kanpur/Gwalior (Tatya Tope), Western Bihar/Jagdishpur (Kunwar Singh).' },
      { year: '1878 / 1883 / 1892', title: 'Lytton, Ilbert Bill & Panchami Land', detail: 'Lytton (Delhi Durbar 1877, Vernacular Press Act 1878); Ripon’s Ilbert Bill (1883); J. H. A. Tremenheere’s Panchami Land Report (1892).' },
      { year: '1905 / 1935', title: 'Curzon’s Pusa Institute & RBI Founded', detail: 'Lord Curzon set up Imperial Agricultural Research Institute at Pusa (1905) and Partition of Bengal; Sir Osborne Smith became first RBI Governor (1935).' },
    ],
    lessons: [
      {
        id: 'col-1',
        title: 'Early European Footholds, Mir Qasim & Land Revenue Systems',
        period: '1673 – 1820',
        summary:
          'Understand how the British and French secured footholds and reshaped agrarian property rights through Permanent and Ryotwari systems.',
        keyPoints: [
          'Grant of Pondicherry (1673): Sher Khan Lodi granted the site of Pondicherry to the French East India Company (TNPSC 2018 Q193).',
          'Mir Qasim (1760–1764): Resisted EIC misuse of Dastaks (duty-free passes), abolished all internal duties to level the field for Indian merchants, leading to the Battle of Buxar (1764).',
          'Permanent Settlement (1793, Lord Cornwallis): Fixed land revenue permanently in Bengal; Zamindars lost estates if revenue was unpaid before sunset on the fixed day ("Sunset Law").',
          'Ryotwari Settlement (1820): Pioneered by Captain Alexander Read (Baramahal) and institutionalized by Sir Thomas Munro in Madras Presidency — direct collection from peasants (NOT Cornwallis!).',
          'J. H. A. Tremenheere (1892): Collector of Chengalpattu whose report on Depressed Classes led to the assignment of "Panchami Lands" (conditional lands not to be alienated to non-Dalits).',
        ],
        examFocus: 'Distinguish Cornwallis (Permanent Settlement) from Alexander Read & Thomas Munro (Ryotwari Settlement).',
      },
      {
        id: 'col-2',
        title: 'Governor-Generals, Viceroys & Colonial Policies',
        period: '1773 – 1935',
        summary:
          'Governor-general policy matchings are one of the highest-yield topics in TNPSC Group I/IV and UPSC Mains.',
        keyPoints: [
          'Warren Hastings: Founded Calcutta Madrasah (1781); William Jones founded Asiatic Society of Bengal (1784); Jonathan Duncan (NOT Arthur Wellesley!) founded Sanskrit College at Benaras (1791).',
          'Lord Wellesley (1798–1805): Subsidiary Alliance (maintain British army at Indian ruler’s expense, keep India safe from Napoleonic danger, ensure British supremacy — did NOT secure a fixed income directly); founded Fort William College (1800) to train British civilians in Indian administration & languages.',
          'Charter Act of 1833 (William Bentinck): Made Governor-General of Bengal the Governor-General of India (distractors often list Pitt’s India Act 1784).',
          'Lord Dalhousie (1848–1856): Modern infrastructure (first railway Bombay–Thane 1853, electric telegraph, uniform postal system, PWD) alongside annexations via Doctrine of Lapse.',
          'Lord Lytton (1876–1880): Grand Delhi Durbar (1877 during famine), Vernacular Press Act (1878), Arms Act (1878).',
          'Lord Ripon (1880–1884): Repealed Vernacular Press Act, Local Self-Government Resolution (1882), Ilbert Bill controversy (1883 — drafted by Sir Courtenay Ilbert to allow Indian judges to try Europeans).',
          'Lord Curzon (1899–1905): Partition of Bengal (1905), Indian Universities Act (1904), Ancient Monuments Preservation Act (1904), and Imperial Agricultural Research Institute at Pusa (1905).',
          'Reserve Bank of India (1935) & Hilton Young Commission (1926): Recommended RBI & rupee-sterling ratio policy; Sir Osborne Smith was the first RBI Governor (1935–37).',
        ],
        examFocus: 'Watch the 2018 UPSC education trap: Sanskrit College Benaras = Jonathan Duncan (not Wellesley), Calcutta Madrasah = Warren Hastings, Fort William College = Lord Wellesley.',
      },
      {
        id: 'col-3',
        title: 'Colonial Education: Macaulay’s Minute & Wood’s Despatch',
        period: '1835 – 1854',
        summary:
          'Education policy shaped colonial administration and modern Indian political consciousness — tested in both UPSC Mains 2026 and TNPSC Mains 2024.',
        keyPoints: [
          'Thomas Babington Macaulay’s Minute (Feb 2, 1835): Advocated English as the medium of higher education and Western science/literature over Oriental learning; promoted the "Downward Filtration Theory" to create a class "Indian in blood and colour, but English in tastes".',
          'Wood’s Despatch (1854, Sir Charles Wood): Rejected Downward Filtration in theory; recommended Grants-in-Aid system, establishment of Universities at Calcutta, Bombay, and Madras (1857), Department of Public Instruction, female education, and vernacular primary schools with English at university level.',
        ],
        examFocus: 'Wood’s Despatch (1854) introduced Grants-in-Aid and Universities — it did NOT propose English at ALL levels (it favored vernaculars at primary level).',
      },
      {
        id: 'col-4',
        title: 'The Revolt of 1857: Spark, Regional Leaders & British Commanders',
        period: '1857 – 1858',
        summary:
          'Region-to-leader matching and British commanders’ remarks are recurring TNPSC Group I and IV questions.',
        keyPoints: [
          'Mangal Pandey (34th Bengal Native Infantry): Fired the opening protest at Barrackpore on 29 March 1857 over Enfield rifle cartridges.',
          'Regional Leaders Match (TNPSC 2019 Q113): Delhi → Bahadur Shah II (symbolic Emperor, military led by Bakht Khan); Lucknow/Awadh → Begum Hazrat Mahal; Jhansi → Rani Lakshmibai; Kanpur/Gwalior → Nana Saheb & Tatya Tope; Western Bihar (Jagdishpur/Arrah) → Kunwar Singh.',
          'Sir Hugh Rose’s Famous Remark (TNPSC Group I 2024): Called Rani Lakshmibai "the best and bravest military leader of the rebels" (the only man among the mutineers).',
          'Aftermath: Government of India Act 1858 ended EIC rule; Lord Canning became the first Viceroy of India.',
        ],
        examFocus: 'Memorize all 5 regional centres cleanly: Delhi (Bahadur Shah II), Lucknow (Begum Hazrat Mahal), Jhansi (Rani Lakshmibai), Kanpur (Nana Saheb/Tatya Tope), Bihar (Kunwar Singh).',
      },
    ],
    examTraps: [
      {
        confusion: 'Choosing Lord Cornwallis as the introducer of Ryotwari Settlement',
        fact: 'Cornwallis introduced Permanent Settlement (1793); Alexander Read & Thomas Munro introduced Ryotwari Settlement.',
      },
      {
        confusion: 'Picking C. Rangarajan or C. D. Deshmukh as the very first RBI Governor',
        fact: 'Sir Osborne Smith was the first RBI Governor (1935); C. D. Deshmukh was the first INDIAN RBI Governor (1943).',
      },
      {
        confusion: 'Confusing Fort William College founder with William Carey',
        fact: 'Lord Wellesley founded Fort William College (1800) to train British civilians in Indian languages; William Carey taught there.',
      },
    ],
    conceptCards: [
      {
        id: 'concept-col-1',
        moduleId: 'colonial-1857',
        subtopic: 'Revolt of 1857',
        prompt: 'Match the 1857 Revolt leaders to their centres: Delhi, Lucknow, Jhansi, Western Bihar, and Barrackpore.',
        answer: 'Delhi: Bahadur Shah II · Lucknow: Begum Hazrat Mahal · Jhansi: Rani Lakshmibai · Western Bihar: Kunwar Singh · Barrackpore: Mangal Pandey',
        explanation:
          'British commander Sir Hugh Rose praised Rani Lakshmibai as the bravest leader of the revolt. Tatya Tope led forces at Kanpur and Gwalior.',
        keyFigures: ['Bahadur Shah II', 'Begum Hazrat Mahal', 'Rani Lakshmibai', 'Kunwar Singh', 'Mangal Pandey', 'Tatya Tope', 'Hugh Rose'],
      },
      {
        id: 'concept-col-2',
        moduleId: 'colonial-1857',
        subtopic: 'Colonial India',
        prompt: 'Match these colonial milestones: Permanent Settlement, Ryotwari, Ilbert Bill (1883), Panchami Land Report (1892), and First RBI Governor (1935).',
        answer: 'Permanent: Cornwallis · Ryotwari: Read & Munro · Ilbert Bill: Courtenay Ilbert (under Ripon) · Panchami Land: J. H. A. Tremenheere · First RBI Governor: Sir Osborne Smith',
        explanation:
          'Every single one of these five institutional landmarks has been directly tested in TNPSC Group I–IV or UPSC Prelims.',
        keyFigures: ['Lord Cornwallis', 'Thomas Munro', 'Alexander Read', 'Courtenay Ilbert', 'J. H. A. Tremenheere', 'Osborne Smith'],
      },
    ],
  },
];
