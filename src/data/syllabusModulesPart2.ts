import type { SyllabusModule } from '../types/study';

export const SYLLABUS_MODULES_PART_2: SyllabusModule[] = [
  {
    id: 'tn-resistance',
    number: '06',
    title: 'Tamil Nadu Resistance & Poligar Wars',
    shortTitle: 'TN Resistance',
    syllabusTag: 'TNPSC Unit VIII (Early Uprisings)',
    eraRange: '1755 – 1806 CE',
    overview:
      'End-to-end study of Tamil Nadu’s early anti-colonial resistance against the East India Company — Palayakkarar system, Puli Thevar & Ondiveeran, Yusuf Khan, Velu Nachiyar & Kuyili, Veerapandiya Kattabomman & Oomaithurai, Maruthu Brothers & the 1801 Tiruchirappalli Proclamation, Dheeran Chinnamalai, and the 1806 Vellore Mutiny.',
    rawTopics: ['Tamil Nadu resistance'],
    timeline: [
      { year: '1755–1767', title: 'Puli Thevar of Nerkattumseval', detail: 'Earliest Palayakkarar to defy British tax collection; defeated Colonel Heron; fought Yusuf Khan; Nerkattumseval captured by Colonel Campbell in 1767.' },
      { year: '1764', title: 'Execution of Yusuf Khan (Khan Sahib)', detail: 'Maruthanayagam / Yusuf Khan rebelled against Nawab & Company; hanged in Madurai (1764).' },
      { year: '1772 / 1780', title: 'Velu Nachiyar Recaptures Sivagangai', detail: 'After husband Muthu Vaduganatha Thevar fell at Kalaiyar Koil (1772), Velu Nachiyar allied with Gopala Nayak & Hyder Ali; Kuyili’s sacrifice helped recapture Sivagangai (1780).' },
      { year: '1798–1799', title: 'Veerapandiya Kattabomman (Panchalankurichi)', detail: 'Confronted Ramnad Collector Jackson (1798); minister Sivasubramanianar executed at Nagalapuram; Major Bannerman executed Kattabomman at Kayathar (16 Oct 1799).' },
      { year: '1800–1801', title: 'South Indian Rebellion (Maruthu Brothers)', detail: 'Periya & Chinna Maruthu sheltered Oomaithurai (Kumaraswamy); issued Tiruchirappalli Proclamation (June 1801); executed at Tirupathur Fort (24 Oct 1801).' },
      { year: '1801–1805', title: 'Dheeran Chinnamalai (Kongu Nadu)', detail: 'Trained with Tipu Sultan; won battles at Cauvery, Odanilai, and Arachalur; betrayed and hanged at Sankagiri Fort (31 July 1805).' },
      { year: '10 July 1806', title: 'Vellore Mutiny', detail: 'First major sepoy uprising; triggered by Agnew’s turban under Commander-in-Chief Sir John Cradock & Governor William Bentinck; suppressed by Colonel R. R. Gillespie.' },
    ],
    lessons: [
      {
        id: 'tnr-1',
        title: 'Palayakkarar System, Puli Thevar & Yusuf Khan',
        period: '1755 – 1767',
        summary:
          'Puli Thevar pioneered organized Tamil armed resistance against the East India Company and the Nawab of Arcot.',
        keyPoints: [
          'Palayakkarar (Poligar) System: Introduced in Tamil Nadu by Viswanatha Nayak of Madurai (1529) with minister Ariyanatha Mudaliyar (72 Palayams).',
          'Puli Thevar (Palayakkarar of Nerkattumseval): First Palayakkarar in Tamil Nadu to refuse kist (tribute) to the British; led the Western Palayam confederacy against Colonel Alexander Heron (1755).',
          'Three Key Forts: Nerkattumseval, Vasudevanallur, and Panayur were Puli Thevar’s strongholds (Sivagiri was outside his confederacy — Group IIIA 2023!).',
          'Ondiveeran: Valiant commander of Puli Thevar’s army (watch TNPSC false-pairing traps that link Ondiveeran to Kattabomman or Maruthu Brothers!).',
          'Yusuf Khan (Khan Sahib / Maruthanayagam): Captured Puli Thevar’s forts in 1761, later negotiated with Palayakkarars and was hanged by the British in 1764.',
          'Capture of Nerkattumseval (1767): Executed by Captain/Colonel Donald Campbell (TNPSC Group IV 2014 Q138 answer key).',
        ],
        examFocus: 'Keep clear: Ondiveeran served Puli Thevar; Colonel Campbell captured Nerkattumseval (1767); Sivagiri did NOT join Puli Thevar.',
      },
      {
        id: 'tnr-2',
        title: 'Velu Nachiyar & Kuyili: Queen of Sivagangai',
        period: '1772 – 1796',
        summary:
          'Velu Nachiyar was the first Indian queen to wage war against the British and successfully reclaim her kingdom.',
        keyPoints: [
          'Background: Daughter of Raja Chellamuthu Sethupathi of Ramanathapuram; married Muthu Vaduganatha Thevar, ruler of Sivagangai.',
          'Exile & Alliances (1772–1780): After Muthu Vaduganatha Thevar was killed at Kalaiyar Koil (1772), Velu Nachiyar lived under the protection of Gopala Nayak of Virupakshi (Dindigul) and secured military cavalry support from Hyder Ali of Mysore.',
          'Kuyili (Commander of Udaiyal Women’s Regiment): Set herself ablaze and walked into the British ammunition depot inside Sivagangai Fort (1780), enabling Velu Nachiyar’s victory.',
          'TNPSC Trap (2025 Q178): Check father’s name (Chellamuthu Sethupathi) and exact ally details carefully — Hyder Ali and Gopala Nayak aided her, and Maruthu Brothers served as her commanders.',
        ],
        examFocus: 'Velu Nachiyar’s allies: Gopala Nayak (Virupakshi), Hyder Ali (Mysore), Maruthu Brothers, and Kuyili.',
      },
      {
        id: 'tnr-3',
        title: 'Veerapandiya Kattabomman, Oomaithurai & Maruthu Brothers',
        period: '1798 – 1801',
        summary:
          'The Poligar Wars of 1799 and 1801 are among the most densely tested chapters in TNPSC Group I, II, IIIA, and IV.',
        keyPoints: [
          'Veerapandiya Kattabomman (Panchalankurichi): Summoned by Ramanathapuram Collector W. C. Jackson (1798); escaped Ramnad fort clash where Lieutenant Clarke was killed; Collector Lushington succeeded Jackson.',
          'Betrayal & Execution (1799): Major John Bannerman besieged Panchalankurichi; minister Sivasubramanianar was captured at Kallarpatti and executed at Nagalapuram (13 Sept 1799); Vijaya Raghunatha Tondaiman of Pudukkottai captured Kattabomman in Kalapur forest; Major Bannerman executed Kattabomman at Kayathar (16 Oct 1799).',
          'Oomaithurai: Kattabomman’s younger brother; his original name was Kumaraswamy (TNPSC Group II 2024 Q84!). Escaped Palayamkottai prison and joined the Maruthu Brothers.',
          'Maruthu Brothers (Periya Maruthu & Chinna Maruthu of Sivagangai): Organized the South Indian Confederacy (1800–1801); issued the landmark Tiruchirappalli Proclamation (June 1801) calling for unity against British rule; executed at Tirupathur Fort (24 Oct 1801); Oomaithurai & Sevathaiah beheaded at Panchalankurichi (16 Nov 1801).',
          'Chronology of Deaths (TNPSC 2022 Q110): Puli Thevar (1767) → Kuyili (1780) → Kattabomman (1799) → Maruthu Brothers (1801) → Dheeran Chinnamalai (1805).',
        ],
        examFocus: 'Memorize exact forts & execution sites: Kattabomman = Panchalankurichi / Kayathar; Sivasubramanianar = Nagalapuram; Maruthu Brothers = Sivagangai / Tirupathur; Oomaithurai = Kumaraswamy.',
      },
      {
        id: 'tnr-4',
        title: 'Dheeran Chinnamalai & The Vellore Mutiny of 1806',
        period: '1800 – 1806',
        summary:
          'Kongu resistance and the 1806 Vellore Sepoy Uprising represent the climax of early South Indian resistance.',
        keyPoints: [
          'Dheeran Chinnamalai (Theerthagiri): Born at Melapalayam (Kongu Nadu); trained in modern warfare by French officers and allied with Tipu Sultan; built Odanilai Fort; defeated British at Cauvery (1801), Odanilai (1802), and Arachalur (1804); betrayed by cook Nallappan and hanged at Sankagiri Fort (31 July 1805).',
          'Vellore Mutiny (10 July 1806): Triggered by new military dress regulations (Agnew’s leather-cockade turban, banning caste marks/earrings/beards) issued by Commander-in-Chief Sir John Cradock under Madras Governor Lord William Bentinck.',
          'Suppression: Major/Colonel Robert Rollo Gillespie raced from Arcot with cavalry and brutally suppressed the mutiny inside Vellore Fort; Fateh Hyder (Tipu’s son) was proclaimed ruler briefly by sepoys.',
          'Officials Match (TNPSC 2012 Q27): Sir John Cradock (Commander-in-Chief), Lord William Bentinck (Governor of Madras), Colonel Gillespie (suppressed revolt); Colonel Forbes was a false pairing!',
        ],
        examFocus: 'Remember Vellore 1806 trio: Bentinck (Governor), Cradock (Commander-in-Chief), R. R. Gillespie (Suppressor).',
      },
    ],
    examTraps: [
      {
        confusion: 'Confusing Colonel Heron, Collector Jackson, and Major Bannerman in Kattabomman vs Puli Thevar questions',
        fact: 'Heron & Campbell fought Puli Thevar; Jackson argued with Kattabomman at Ramnad; Major Bannerman executed Kattabomman at Kayathar.',
      },
      {
        confusion: 'Pairing Ondiveeran with Kattabomman or Maruthu Brothers',
        fact: 'Ondiveeran was the general of Puli Thevar of Nerkattumseval.',
      },
      {
        confusion: 'Forgetting the exact chronology of Tamil resistance martyrs',
        fact: 'Puli Thevar (1767) → Kuyili (1780) → Kattabomman (1799) → Maruthu Brothers (1801) → Dheeran Chinnamalai (1805).',
      },
    ],
    conceptCards: [
      {
        id: 'concept-tnr-1',
        moduleId: 'tn-resistance',
        subtopic: 'Tamil Nadu resistance',
        prompt: 'Place these 5 Tamil resistance heroes in chronological order of their deaths/disappearances: Maruthu Brothers, Kattabomman, Puli Thevar, Dheeran Chinnamalai, Kuyili.',
        answer: 'Puli Thevar (1767) → Kuyili (1780) → Veerapandiya Kattabomman (1799) → Maruthu Brothers (1801) → Dheeran Chinnamalai (1805)',
        explanation:
          'TNPSC Group IV 2022 directly tested this chronological sequence. Knowing the years locks in both chronology and match-the-following questions.',
        keyFigures: ['Puli Thevar', 'Kuyili', 'Veerapandiya Kattabomman', 'Maruthu Brothers', 'Dheeran Chinnamalai'],
      },
      {
        id: 'concept-tnr-2',
        moduleId: 'tn-resistance',
        subtopic: 'Tamil Nadu resistance',
        prompt: 'Who were the 3 British officials linked to the 1806 Vellore Mutiny (Governor, Commander-in-Chief, and Suppressing Officer)?',
        answer: 'Governor: Lord William Bentinck · Commander-in-Chief: Sir John Cradock · Suppressor: Colonel R. R. Gillespie',
        explanation:
          'Both Cradock and Bentinck were recalled to England after the 10 July 1806 Vellore uprising. Colonel Forbes is a frequent TNPSC false pairing.',
        keyFigures: ['William Bentinck', 'John Cradock', 'R. R. Gillespie'],
      },
    ],
  },

  {
    id: 'social-reform',
    number: '07',
    title: 'Social & Religious Reform Movements',
    shortTitle: 'Social Reform',
    syllabusTag: 'TNPSC Unit VII · UPSC GS I',
    eraRange: '1828 – 1920s',
    overview:
      'Complete study of 19th- and early-20th-century Indian socio-religious renaissance — Brahmo Samaj, Tattvabodhini Sabha, Young Bengal, Arya Samaj, Ramakrishna Mission, Theosophical Society, Satyashodhak Samaj, Aligarh Movement, Narayana Guru, Rakhmabai Case, and anti-caste pioneers.',
    rawTopics: ['Religious and social reform', 'Social reform'],
    timeline: [
      { year: '1828', title: 'Brahmo Samaj Founded', detail: 'Raja Ram Mohan Roy founded Brahmo Samaj in Calcutta; campaigned against Sati (1829) and championed modern science & equality.' },
      { year: '1828 / 1839', title: 'Young Bengal & Tattvabodhini Sabha', detail: 'Henry Louis Vivian Derozio led Young Bengal; Debendranath Tagore founded Tattvabodhini Sabha (1839).' },
      { year: '1849 / 1850', title: 'Hindu Female School & Widow Remarriage', detail: 'Ishwar Chandra Vidyasagar served as Secretary of Bethune’s Hindu Female School (1849) and championed 1856 Widow Remarriage Act; Vishnu Shastri Pandit founded Widow Remarriage Association (1850s).' },
      { year: '1863 / 1866', title: 'Muhammadan Literary Society & Brahmo Samaj of India', detail: 'Nawab Abdul Latif founded Muhammadan Literary Society (Calcutta, 1863); Keshab Chandra Sen led Indian Reform Association & Brahmo Samaj of India.' },
      { year: '1873 / 1875', title: 'Satyashodhak Samaj, Arya Samaj, Aligarh & Theosophical Society', detail: 'Jyotirao Phule (Satyashodhak Samaj, Gulamgiri 1873); Dayananda Saraswati (Arya Samaj 1875, Satyarth Prakash); Sir Syed Ahmad Khan (MAO College Aligarh 1875); Blavatsky & Olcott (Theosophical Society NY 1875, Adyar 1882).' },
      { year: '1884–1888', title: 'Rakhmabai Case & Vital-Vidhvansak', detail: 'Rakhmabai challenged child marriage & restitution of conjugal rights (leading to 1891 Age of Consent Act); Gopal Baba Walangkar published Vital-Vidhvansak (1888).' },
      { year: '1897 / 1903', title: 'Ramakrishna Mission & SNDP', detail: 'Swami Vivekananda founded Ramakrishna Mission (1897); Sree Narayana Guru inspired SNDP Yogam (1903 — "One Caste, One Religion, One God").' },
    ],
    lessons: [
      {
        id: 'sr-1',
        title: 'Bengal Renaissance: Brahmo Samaj, Derozio & Vidyasagar',
        period: '1815 – 1870s',
        summary:
          'Bengal’s reform movements combined rationalism, women’s education, and monotheism.',
        keyPoints: [
          'Raja Ram Mohan Roy: Founded Atmiya Sabha (1815) and Brahmo Samaj (1828); published Sambad Kaumudi & Mirat-ul-Akbar; synthesized Eastern Upanishadic monotheism with Western modern science and civic equality (UPSC 2025 Q11).',
          'Debendranath Tagore: Founded Tattvabodhini Sabha (1839) and revitalized Brahmo Samaj; NOT Secretary of Hindu Female School.',
          'Keshab Chandra Sen (UPSC 2016): Associated with Tabernacle of New Dispensation and Indian Reform Association (Calcutta Unitarian Committee was Raja Ram Mohan Roy, NOT Keshab Chandra Sen!).',
          'Henry Louis Vivian Derozio: Inspired the radical rationalist Young Bengal Movement at Hindu College.',
          'Ishwar Chandra Vidyasagar: Appointed Secretary of the Hindu Female School (later Bethune School) in 1849 (UPSC 2021 Q46); spearheaded the Hindu Widows’ Remarriage Act (1856).',
        ],
        examFocus: 'UPSC 2021 tested Vidyasagar as Secretary of Hindu Female School; UPSC 2016 tested Keshab Chandra Sen’s exact associations.',
      },
      {
        id: 'sr-2',
        title: 'Arya Samaj, Ramakrishna Mission & Theosophical Society',
        period: '1875 – 1916',
        summary:
          'Revivalist and universalist societies frequently appear in match-the-following and true/false questions.',
        keyPoints: [
          'Swami Dayananda Saraswati: Founded Arya Samaj (Bombay, 1875); authored Satyarth Prakash; gave the call "Go Back to the Vedas"; known as the "Martin Luther of Hinduism" (TNPSC 2019 Q165).',
          'Swami Vivekananda: Represented Hinduism at Chicago World Parliament of Religions (1893); founded Ramakrishna Mission (Belur Math, 1897) emphasizing service to humanity ("Jiva is Shiva").',
          'Theosophical Society (TNPSC 2025 Q116): Founded in New York (1875) by Madame Helena Blavatsky and Colonel Henry Steel Olcott (NOT Annie Besant — classic false statement!); shifted international headquarters to Adyar, Madras in 1882.',
          'Annie Besant: Joined later, became President (1907), founded Central Hindu College at Banaras (1898), and propagated Theosophy and Home Rule via her papers "New India" and "Commonweal".',
        ],
        examFocus: 'Watch the #1 TNPSC trap: Blavatsky & Olcott founded the Theosophical Society in New York (1875), NOT Annie Besant in Madras!',
      },
      {
        id: 'sr-3',
        title: 'Anti-Caste Pioneers, Women’s Rights & Islamic Reform',
        period: '1863 – 1920s',
        summary:
          'Covers Maharashtra, Kerala, Andhra, and Islamic reform pioneers tested across TNPSC Group I–IV and UPSC.',
        keyPoints: [
          'Jyotirao Phule & Savitribai Phule: Founded Satyashodhak Samaj (1873) in Pune; authored Gulamgiri (1873) & Sarvajanik Satyadharma; pioneered India’s first girls’ school (1848). Shahu Maharaj of Kolhapur patronized Satyashodhak and non-Brahmin reservations.',
          'Gopal Baba Walangkar (UPSC 2020 Q28): Published "Vital-Vidhvansak" (Destroyer of Brahmanical/Ceremonial Pollution, 1888) — the first monthly journal targeting untouchability (frequently confused with Phule or Ambedkar!).',
          'Rakhmabai Case of 1884 (UPSC 2020 Q32): Focused on women’s right to education, age of consent, and restitution of conjugal rights (NOT women’s right to gain education alone — specifically Age of Consent & Restitution of Conjugal Rights, leading to the 1891 Age of Consent Act).',
          'Sree Narayana Guru (Kerala): Founded SNDP (1903), Aravipuram Shiva consecration (1888), motto "One Caste, One Religion, One God for Mankind".',
          'Widow Remarriage Pioneers: Vishnu Shastri Pandit (Maharashtra — Widow Remarriage Association) and Kandukuri Veeresalingam (Andhra — Hitakarini Samaj, Rajahmundry Social Reform Association).',
          'Islamic Reform: Nawab Abdul Latif founded Muhammadan Literary and Scientific Society (Calcutta, 1863); Sir Syed Ahmad Khan led the Aligarh Movement, founded Muhammadan Anglo-Oriental College (1875, now AMU), and wrote Asbab-e-Baghawat-e-Hind / Tahzib-ul-Akhlaq.',
        ],
        examFocus: 'Remember Vital-Vidhvansak = Gopal Baba Walangkar (1888), Muhammadan Literary Society = Nawab Abdul Latif (1863), Gulamgiri = Jyotirao Phule.',
      },
    ],
    examTraps: [
      {
        confusion: 'Credit Annie Besant as founder of the Theosophical Society',
        fact: 'Helena Blavatsky & H. S. Olcott founded it in New York (1875); moved to Adyar in 1882; Annie Besant became President in 1907.',
      },
      {
        confusion: 'Picking B. R. Ambedkar or Jyotirao Phule as publisher of Vital-Vidhvansak',
        fact: 'Gopal Baba Walangkar published Vital-Vidhvansak in 1888.',
      },
      {
        confusion: 'Confusing Sir Syed Ahmad Khan with Nawab Abdul Latif on Muhammadan Literary Society',
        fact: 'Nawab Abdul Latif founded Muhammadan Literary Society in Calcutta (1863); Sir Syed Ahmad Khan founded MAO College at Aligarh (1875).',
      },
    ],
    conceptCards: [
      {
        id: 'concept-sr-1',
        moduleId: 'social-reform',
        subtopic: 'Religious and social reform',
        prompt: 'Match these 5 reformers with their exact society/work: Raja Ram Mohan Roy, Dayananda Saraswati, Jyotirao Phule, Gopal Baba Walangkar, and Nawab Abdul Latif.',
        answer: 'Ram Mohan Roy (Brahmo Samaj) · Dayananda (Arya Samaj / Satyarth Prakash) · Phule (Satyashodhak Samaj / Gulamgiri) · Walangkar (Vital-Vidhvansak) · Abdul Latif (Muhammadan Literary Society)',
        explanation:
          'These five pairings cover repeated questions across TNPSC Group II, IV, and UPSC Prelims.',
        keyFigures: ['Raja Ram Mohan Roy', 'Dayananda Saraswati', 'Jyotirao Phule', 'Gopal Baba Walangkar', 'Nawab Abdul Latif'],
      },
      {
        id: 'concept-sr-2',
        moduleId: 'social-reform',
        subtopic: 'Social reform',
        prompt: 'Who founded the Theosophical Society (where and when), and what newspapers did Annie Besant publish in Madras?',
        answer: 'Founders: Helena Blavatsky & Henry Steel Olcott (New York, 1875; Adyar HQ 1882) · Annie Besant’s papers: New India & Commonweal',
        explanation:
          'TNPSC Group IV 2025 specifically tested the false statement claiming Annie Besant founded the society.',
        keyFigures: ['Helena Blavatsky', 'Henry Steel Olcott', 'Annie Besant'],
      },
    ],
  },

  {
    id: 'tn-reform',
    number: '08',
    title: 'Tamil Nadu Reform & Dravidian Movement',
    shortTitle: 'TN Reform & Periyar',
    syllabusTag: 'TNPSC Unit VIII & IX · UPSC GS I',
    eraRange: '1856 – 1969 CE',
    overview:
      'The single highest-weightage Tamil Nadu modern syllabus unit: Ramalinga Adigal (Vallalar), Iyothee Thass, Rettaimalai Srinivasan, Justice Party & Madras Presidency Chief Ministers, Periyar E. V. Ramasamy & Self-Respect Movement, Muthulakshmi Reddy, Moovalur Ramamirtham, S. Dharmambal, Singaravelar & Labour Movement, and C. N. Annadurai.',
    rawTopics: [
      'Tamil Nadu reform',
      'Tamil Nadu social reform',
      'Tamil Nadu labour movement',
      'Tamil Nadu political history',
    ],
    timeline: [
      { year: '1856 / 1865 / 1867', title: 'Ramalinga Adigal (Vallalar)', detail: 'Founded Samarasa Suddha Sanmarga Satya Sangam (1865) and Sathya Dharma Salai free feeding house at Vadalur (1867); composed Thiruvarutpa.' },
      { year: '1891 / 1893', title: 'Iyothee Thass & Rettaimalai Srinivasan', detail: 'Iyothee Thass convened First Dravida Mahajana Sabha conference (Nilgiris, 1891) & published Oru Paisa Tamizhan (1907); Rettaimalai Srinivasan founded Adi Dravida Mahajana Sabha (1893).' },
      { year: '1912 / 1916', title: 'Dravidian Association & Justice Party', detail: 'C. Natesa Mudaliar founded Madras United League / Dravidian Association (1912); SILF / Justice Party founded (1916) by Natesa Mudaliar, T. M. Nair, P. Theagaraya Chetty.' },
      { year: '1920–1937', title: 'Madras Presidency Chief Ministers', detail: 'A. Subbarayalu Reddiar (1920) → Raja of Panagal (1921–26, Staff Selection Board 1924) → P. Subbarayan (1926) → B. Munuswamy Naidu (1930) → Raja of Bobbili → P. T. Rajan (1936) → C. Rajagopalachari (1937).' },
      { year: '1924 / 1925', title: 'Vaikom Satyagraha & Self-Respect Movement', detail: 'Periyar led Vaikom temple-entry struggle ("Vaikom Hero", 1924); exited Congress after Cheranmadevi Gurukulam & Kanchipuram session (1925); launched Self-Respect Movement & Kudi Arasu (1925).' },
      { year: '1929 / 1930', title: 'Devadasi Abolition Bill & Avvai Illam', detail: 'Dr. Muthulakshmi Reddy introduced the Devadasi Abolition Bill (1930), founded Avvai Illam (1930) and later Adyar Cancer Institute (1954); Moovalur Ramamirtham campaigned tirelessly against Devadasi system.' },
      { year: '1938 / 1944 / 1948', title: 'Title "Periyar", Dravidar Kazhagam & Erode Conference', detail: 'Women’s Conference (Nov 1938, with T. Neelambikai Ammaiyar) conferred title "Periyar"; Salem Conference (1944) renamed Justice Party to Dravidar Kazhagam; 1948 Erode Conference.' },
      { year: '1949 / 1967 / 1969', title: 'C. N. Annadurai & Tamil Nadu', detail: 'Annadurai founded DMK (1949), became CM (1967), legalized Self-Respect marriages, adopted "Vaimaiye Vellum", and renamed Madras State to Tamil Nadu (14 Jan 1969).' },
    ],
    lessons: [
      {
        id: 'tnref-1',
        title: 'Ramalinga Adigal, Iyothee Thass & Rettaimalai Srinivasan',
        period: '1856 – 1945',
        summary:
          'The 19th-century Tamil egalitarian foundation laid the intellectual bedrock for the 20th-century Dravidian and Adi Dravida movements.',
        keyPoints: [
          'Ramalinga Adigal (Vallalar, 1823–1874): Taught Jeeva Karunyam (compassion to all living beings — "Vaadiya payirai kanda pothellam vaadinen"); founded Samarasa Suddha Sanmarga Sangam (1865), Sathya Dharma Salai at Vadalur (1867), and Sathya Gnana Sabha (1872); songs compiled as Thiruvarutpa.',
          'Pandit Iyothee Thass (1845–1914): Pioneer of Tamil anti-caste Buddhism; founded Advaidananda Sabha, Dravida Kazhagam (1885), and convened the First Dravida Mahajana Sabha conference at Nilgiris in 1891; published weekly "Oru Paisa Tamizhan" (1907).',
          'Rettaimalai Srinivasan (1859–1945): Founded Adi Dravida Mahajana Sabha (1893), edited "Paraiyan" newspaper, attended Round Table Conferences with Dr. Ambedkar, signed Poona Pact; honoured with Rao Sahib (1926), Rao Bahadur (1930), and Diwan Bahadur (1936) (TNPSC 2024 Q124!).',
        ],
        examFocus: 'Distinguish Iyothee Thass (Dravida Mahajana Sabha 1891, Oru Paisa Tamizhan) from Rettaimalai Srinivasan (Adi Dravida Mahajana Sabha 1893, Rao Sahib/Rao Bahadur/Diwan Bahadur).',
      },
      {
        id: 'tnref-2',
        title: 'Justice Party & Madras Presidency Chief Ministers',
        period: '1912 – 1937',
        summary:
          'Justice Party founders, newspapers, reforms, and the exact chronology of Madras Presidency Chief Ministers are core TNPSC favorites.',
        keyPoints: [
          'Founders (1916, South Indian Liberal Federation): Dr. C. Natesa Mudaliar (opened Dravidian Home hostel; K. M. Balasubramaniam in "South Indian Celebrities" compared him to Gandhi!), Sir Pitti Theagaraya Chetty, Dr. T. M. Nair (served aboard hospital ship SS Madras in WWI, received Kaisar-i-Hind medal).',
          'Justice Newspapers: "Justice" (English, edited by T. M. Nair; Karunagara Menon’s link tested in Group II 2026), "Dravidian" (Tamil), "Andhra Prakasika" (Telugu).',
          'Key Justice Party Reforms: Communal G.O.s (1921 & 1922), Staff Selection Board (1924 under Raja of Panagal — precursor to TNPSC), Hindu Religious Endowment Act (1926), Mid-day Meal pilot in Madras Corporation, Women’s suffrage (1921).',
          'Exact Chronology of Madras Presidency Chief Ministers (TNPSC 2022 Q101): A. Subbarayalu Reddiar (1920–21) → Raja of Panagal (1921–26) → P. Subbarayan (1926–30) → B. Munuswamy Naidu (1930–32) → Raja of Bobbili (1932–36) → P. T. Rajan (Apr–Aug 1936) → Raja of Bobbili → C. Rajagopalachari (1937–39).',
        ],
        examFocus: 'Memorize the exact Chief Ministers order: Subbarayalu Reddiar → Panagal → P. Subbarayan → B. Munuswamy Naidu → P. T. Rajan → Rajaji.',
      },
      {
        id: 'tnref-3',
        title: 'Periyar E. V. Ramasamy & The Self-Respect Movement',
        period: '1919 – 1973 (27 Exam Appearances!)',
        summary:
          'Periyar is the 2nd most-tested personality in the entire dataset (27 questions across TNPSC Group I–IV & UPSC 2025!). Master his full timeline, journals, ideology, and conferences.',
        keyPoints: [
          'Congress Phase & Exit: Joined Congress (1919), led Erode toddy-shop picketing (cutting down his own 500 coconut trees with wife Nagammai & sister Kannammal); led Vaikom Satyagraha (1924, Travancore — earned "Vaikom Veerar", alongside George Joseph & Karur Neelakandan); protested caste-segregated dining at V. V. S. Aiyar’s Cheranmadevi Gurukulam; quit Congress at Kanchipuram session (Nov 1925) when communal representation was rejected.',
          'Self-Respect Movement (1925): Founded by Periyar to abolish caste, priestly dominance, and gender subjugation; promoted Self-Respect Marriages (Suyamariyathai Thirumanam — without priests/rituals, based on equality) and women’s property/divorce rights.',
          'Exact Chronology of Periyar’s Journals (TNPSC 2022 Q115): Kudi Arasu (1925) → Revolt (1928, English) → Puratchi (1933) → Pagutharivu (1934) → Viduthalai (1935) → Unmai (1970).',
          'Title "Periyar" (Nov 13, 1938): Conferred at the Tamil Nadu Women’s Conference in Madras presided over by T. Neelambikai Ammaiyar (daughter of Maraimalai Adigal) alongside Dr. S. Dharmambal.',
          'Dravidar Kazhagam (1944): Renamed from Justice Party at Salem Conference (Annadurai’s resolution); DK flag = black background with red circle in the centre (black = social degradation, red = liberation). 1948 Erode Conference also featured Periyar, Annadurai & N. S. Krishnan.',
        ],
        examFocus: 'Lock in Periyar’s 5 dates: 1924 (Vaikom), 1925 (Self-Respect & Kudi Arasu), 1928 (Revolt), 1933 (Puratchi), 1934 (Pagutharivu), 1935 (Viduthalai), 1938 (Title "Periyar"), 1944 (Dravidar Kazhagam).',
      },
      {
        id: 'tnref-4',
        title: 'Women Reformers, Labour Pioneers & C. N. Annadurai',
        period: '1918 – 1969',
        summary:
          'Women’s emancipation, Madras labour unions, and Annadurai’s transition from reform to state governance complete this module.',
        keyPoints: [
          'Dr. Muthulakshmi Reddy (1886–1968): First woman doctor (Madras Medical College, 1912) & first woman legislator in British India (Madras Legislative Council, 1926); introduced the Devadasi Abolition Bill (1930, enacted 1947); founded Avvai Illam orphanage (1930) and Adyar Cancer Institute (1954).',
          'Moovalur Ramamirtham Ammaiyar (1883–1962): Born in Thiruvarur / Mayiladuthurai (Nagapattinam/Mayiladuthurai district); campaigned relentlessly against Devadasi system, authored novel "Dasigal Mosavalai", honoured via TN Marriage Assistance Scheme.',
          'Dr. S. Dharmambal: Fought for Tamil teachers’ pay parity ("Elavu Varam" agitation), widow remarriage; honoured with the title "Veera Tamilannai" (1951).',
          'Tamil Nadu Labour Movement: M. Singaravelar (First Communist of South India, organized India’s first May Day celebration in Madras in 1923, published Tamil labour weekly "Thozhilalan"); B. P. Wadia founded Madras Labour Union (1918, Buckingham & Carnatic Mills); P. Varadarajulu Naidu led the 1920 Madurai Harvey Mill strike (note TNPSC 2025 Q180 trap separating Wadia from Madurai Harvey Mill!).',
          'C. N. Annadurai (Arignar Anna): Key ideologue of DK who founded DMK (1949); became Chief Minister (1967); legalized Self-Respect marriages (1967), introduced Two-Language Policy, rendered "Satyameva Jayate" as "Vaimaiye Vellum", and officially renamed Madras State to "Tamil Nadu" (14 Jan 1969).',
        ],
        examFocus: 'Remember exact attribution: Thozhilalan = Singaravelar; Veera Tamilannai = S. Dharmambal; Avvai Illam & Adyar Cancer Institute = Muthulakshmi Reddy; Devadasi grassroots campaign = Moovalur Ramamirtham; Vaimaiye Vellum = Annadurai.',
      },
    ],
    examTraps: [
      {
        confusion: 'Attributing Vaikom leadership solely to Mahatma Gandhi in TNPSC statement questions',
        fact: 'Gandhi visited Vaikom to negotiate, while Periyar, George Joseph, T. K. Madhavan, and Karur Neelakandan led the satyagraha on the ground (Group II 2026 false statement trap).',
      },
      {
        confusion: 'Mixing up B. P. Wadia and P. Varadarajulu Naidu on Tamil Nadu mill strikes',
        fact: 'B. P. Wadia led the Madras Labour Union (B&C Mills, 1918); P. Varadarajulu Naidu led the Madurai Harvey Mill strike.',
      },
      {
        confusion: 'Confusing Periyar’s journal launch years',
        fact: 'Order is Kudi Arasu (1925) → Revolt (1928) → Puratchi (1933) → Pagutharivu (1934) → Viduthalai (1935).',
      },
    ],
    conceptCards: [
      {
        id: 'concept-tnref-1',
        moduleId: 'tn-reform',
        subtopic: 'Tamil Nadu reform',
        prompt: 'Give the exact chronological order of Periyar E. V. Ramasamy’s five major journals/newspapers.',
        answer: 'Kudi Arasu (1925) → Revolt (1928) → Puratchi (1933) → Pagutharivu (1934) → Viduthalai (1935)',
        explanation:
          'Periyar launched Kudi Arasu the same year as the Self-Respect Movement (1925). He received the title "Periyar" at the 1938 Women’s Conference.',
        keyFigures: ['Periyar E. V. Ramasamy', 'T. Neelambikai Ammaiyar'],
      },
      {
        id: 'concept-tnref-2',
        moduleId: 'tn-reform',
        subtopic: 'Tamil Nadu social reform',
        prompt: 'Match 4 Tamil Nadu women & labour icons: Avvai Illam & Adyar Cancer Institute, Veera Tamilannai, Thozhilalan paper, and Dasigal Mosavalai (anti-Devadasi).',
        answer: 'Muthulakshmi Reddy (Avvai Illam, Adyar Cancer Inst.) · S. Dharmambal (Veera Tamilannai) · M. Singaravelar (Thozhilalan) · Moovalur Ramamirtham (anti-Devadasi campaign)',
        explanation:
          'All four appear repeatedly in TNPSC Group IV & IIIA papers from 2011 to 2025.',
        keyFigures: ['Muthulakshmi Reddy', 'S. Dharmambal', 'M. Singaravelar', 'Moovalur Ramamirtham'],
      },
      {
        id: 'concept-tnref-3',
        moduleId: 'tn-reform',
        subtopic: 'Tamil Nadu political history',
        prompt: 'List the exact chronological sequence of Madras Presidency Chief Ministers (1920–1939).',
        answer: 'A. Subbarayalu Reddiar (1920) → Raja of Panagal (1921) → P. Subbarayan (1926) → B. Munuswamy Naidu (1930) → Raja of Bobbili (1932) → P. T. Rajan (1936) → C. Rajagopalachari (1937)',
        explanation:
          'Raja of Panagal’s ministry established the Staff Selection Board in 1924. Subbarayalu Reddiar was the first Chief Minister under Dyarchy.',
        keyFigures: ['A. Subbarayalu Reddiar', 'Raja of Panagal', 'P. Subbarayan', 'B. Munuswamy Naidu', 'P. T. Rajan', 'C. Rajagopalachari'],
      },
    ],
  },

  {
    id: 'freedom-struggle',
    number: '09',
    title: 'Indian Freedom Struggle & TN Nationalism',
    shortTitle: 'Freedom Struggle',
    syllabusTag: 'TNPSC Unit VII & VIII · UPSC GS I',
    eraRange: '1852 – 1947 CE',
    overview:
      'The largest module in the corpus (~300+ exam records): Early political associations & economic critique, INC founding, Partition of Bengal & Swadeshi (V.O.C., Bharati, Subramania Siva), Home Rule, Revolutionary Nationalism (Savarkar, Ghadar, Kakori, Bhagat Singh), Gandhian Mass Movements (Non-Cooperation, Salt Satyagraha/Vedaranyam, Civil Disobedience, Quit India), and Subhas Chandra Bose & INA.',
    rawTopics: [
      'Freedom struggle',
      'Indian freedom movement',
      'Modern India',
      'Tamil Nadu freedom struggle',
      'Tamil Nadu nationalism',
      'Indian press and nationalism',
      'India and World War I',
      'India and World War II',
      'World War II and colonial India',
      'Indian freedom movement and WWII era',
      'Indian freedom movement and WWII aftermath',
    ],
    timeline: [
      { year: '1852 / 1878 / 1884', title: 'Early Madras Associations & Press', detail: 'Gazulu Lakshminarasu Chetty founded Madras Native Association (1852); G. Subramania Iyer co-founded The Hindu (1878) & Swadesamitran (1882); P. Anandacharlu & Madras Mahajana Sabha (1884).' },
      { year: '1885 / 1901', title: 'INC Founded & Economic Drain Critique', detail: 'W. C. Bonnerjee chaired first INC session (Bombay, 1885); Badruddin Tyabji first Muslim president (Madras, 1887); Dadabhai Naoroji published Poverty and Un-British Rule in India (1901).' },
      { year: '1905–1908', title: 'Swadeshi Movement & Tamil Nadu Awakening', detail: 'Curzon partitioned Bengal (1905); Tagore’s Raksha Bandhan protest; Khwaja Salimullah founded Muslim League (1906); Surat Split (1907); V.O.C. launched Swadeshi Steam Navigation Co. (1906) & led Coral Mill strike with Subramania Siva (1908); C. R. Das defended Aurobindo in Alipore Bomb Case (1908).' },
      { year: '1911 / 1913 / 1916', title: 'Ashe Case, Ghadar & Home Rule', detail: 'Vanchinathan shot Collector Ashe (Maniyachi, 1911; Nilakanta Brahmachari 1st accused); Lala Hardayal & Sohan Singh Bhakna led Ghadar Party (1913); Tilak (Bombay/Poona, Apr 1916) & Annie Besant (Adyar, Sept 1916) launched Home Rule Leagues.' },
      { year: '1919–1922', title: 'Rowlatt, Jallianwala Bagh & Non-Cooperation', detail: 'Hunter Committee investigated Jallianwala Bagh; Tagore renounced knighthood (1919); Gandhi led Non-Cooperation (1920–22); Madan Mohan Malaviya defended Chauri Chaura accused; C. R. Das & Motilal Nehru founded Swaraj Party (1923).' },
      { year: '1925–1931', title: 'Revolutionaries, Simon, Dandi & Karachi', detail: 'Kakori Case (1925: Ram Prasad Bismil, Ashfaqullah Khan); Simon Commission (1928) & Nehru Report (1928); Bhagat Singh & Batukeshwar Dutt threw Assembly bombs (1929); Dandi March & Rajaji’s Vedaranyam Salt March (1930 — Rukmini Lakshmipathi 1st woman jailed); Gandhi–Irwin Pact & Patel’s Karachi INC (1931).' },
      { year: '1932', title: 'Poona Pact & Tamil Nadu Martyrs', detail: 'Tiruppur Kumaran died holding national flag (Jan 1932); K. Bhashyam (Arya) hoisted tricolour at Fort St. George (26 Jan 1932); Gandhi–Ambedkar Poona Pact (Sept 1932) → Harijan Sevak Sangh.' },
      { year: '1939–1946', title: 'WWII, Forward Bloc, Quit India & INA', detail: 'Viceroy Linlithgow declared India at war (1939); Subhas Chandra Bose formed Forward Bloc (1939); August Offer (1940), Cripps Mission (1942), Quit India (8 Aug 1942), C.R. Formula (1944), Wavell Plan (1945), INA Red Fort Trials (1945: Shah Nawaz Khan, Prem Kumar Sehgal, Gurbaksh Singh Dhillon), Attlee Announcement (1947).' },
    ],
    lessons: [
      {
        id: 'fs-1',
        title: 'Early Nationalism, Economic Critics & Nationalist Press',
        period: '1852 – 1907',
        summary:
          'Covers pre-INC organizations, Drain of Wealth economists, early Congress sessions, and the Tamil & Indian nationalist press.',
        keyPoints: [
          'Pre-INC Organizations (UPSC 2017): Radhakanta Deb (first President, British Indian Association), Gazulu Lakshminarasu Chetty (founded Madras Native Association, 1852), Surendranath Banerjee (founded Indian Association, 1876).',
          'Three Early Economic Critics of Colonialism (UPSC 2015): Dadabhai Naoroji ("Poverty and Un-British Rule in India"), G. Subramania Iyer, and R. C. Dutt ("Economic History of India").',
          'Early INC Presidents: W. C. Bonnerjee (1885, Bombay — 1st), Badruddin Tyabji (1887, Madras — 1st Muslim), Annie Besant (1917 — 1st woman), Sarojini Naidu (1925, Kanpur — 1st Indian woman).',
          'Nationalist Press Match (TNPSC 2022–2025): G. Subramania Iyer (The Hindu 1878, Swadesamitran 1882), Subramania Bharati (India, Chakravarthini, Vijaya, Bala Bharatha — NOT The Hindu!), Thiru. Vi. Kalyanasundaram (Desabakthan, Navasakthi), Bal Gangadhar Tilak (Kesari, Mahratta), Annie Besant (New India, Commonweal), Sakharam Ganesh Deuskar (Desher Katha — inspired Swadeshi).',
          'Partition of Bengal (1905) & Surat Split (1907): Rabindranath Tagore popularized Raksha Bandhan protest; Khwaja Salimullah (Nawab of Dhaka) spearheaded the All-India Muslim League founding (1906); Surat Split (1907) occurred over Extremists’ lack of faith in Moderates’ constitutional methods.',
        ],
        examFocus: 'G. Subramania Iyer founded The Hindu & Swadesamitran; Bharati edited India & Vijaya; Gazulu Lakshminarasu Chetty founded Madras Native Association.',
      },
      {
        id: 'fs-2',
        title: 'Tamil Nadu Freedom Struggle: V.O.C., Bharati, Siva & Martyrs',
        period: '1906 – 1942',
        summary:
          'Tamil Nadu’s Swadeshi pioneers, revolutionary underground, and Civil Disobedience heroes form a core TNPSC Group I–IV block.',
        keyPoints: [
          'V. O. Chidambaram Pillai (Kappalottiya Tamilan, 14 Exam Records!): Lawyer from Ottapidaram; founded Swadeshi Steam Navigation Company (1906, ships SS Gallia & SS Lavo) to break British shipping monopoly; led Tuticorin Coral Mill Strike (1908) with Subramania Siva; sentenced to double life imprisonment (40 years) and forced to pull the oil press (Chekkilutha Chemmal).',
          'Subramania Siva: Co-led Tuticorin Coral Mill strike; invoked the Russo-Japanese War (1905) in arguing for Swaraj (TNPSC Group I 2025 Q84!); founded Bharatamata Ashram at Papparapatti.',
          'Subramania Bharati: Nationalist poet-editor of "India" weekly; fled to French Pondicherry (1908) alongside Aurobindo Ghosh and V. V. S. Aiyar.',
          'Ashe Assassination Case (1911): Vanchinathan shot Tirunelveli Collector Robert W. D. Ashe at Maniyachi Junction; Nilakanta Brahmachari (founder of Bharata Mata Association) was the 1st accused in the trial (TNPSC Group I 2024 Q17!).',
          'Civil Disobedience in Tamil Nadu (1930–32): C. Rajagopalachari led the Vedaranyam Salt March on the Tanjore coast (Apr 1930); Rukmini Lakshmipathi was the first woman imprisoned/penalized for defying salt laws in Tamil Nadu; Tiruppur Kumaran (Kodi Kaatha Kumaran) died protecting the tricolour (1932); K. Bhashyam (Arya) hoisted the national flag atop Fort St. George on 26 Jan 1932; K. Kamaraj was arrested in the Srivilliputhur bomb case (1933) and later served 9 years as TN CM (1954–63).',
        ],
        examFocus: 'Don’t confuse Vanchinathan (shooter) with Nilakanta Brahmachari (1st accused in Ashe case); remember K. Bhashyam (Arya) hoisted the flag at Fort St. George (1932).',
      },
      {
        id: 'fs-3',
        title: 'Revolutionary Nationalism & Home Rule Movement',
        period: '1899 – 1931',
        summary:
          'Revolutionary societies, legal defenders, and books written by militants are tested consistently in both Prelims and Mains.',
        keyPoints: [
          'Aurobindo Ghosh: Authored "New Lamps for Old" (critiquing Moderate Congress) & "Bande Mataram"; Chittaranjan Das successfully defended Aurobindo in the Alipore Bomb Case (1908–09).',
          'Savarkar Brothers: Vinayak Damodar Savarkar & Ganesh Damodar Savarkar founded Mitra Mela (1899), which evolved into Abhinav Bharat Society (1904).',
          'Ghadar Party (1913, San Francisco): Led by Sohan Singh Bhakna (President), Lala Hardayal, and Rash Behari Bose (linked to Ghadar conspiracy; Barindra Kumar Ghosh & Jogesh Chandra Chatterjee were NOT Ghadar Party members — UPSC 2022 Q53!).',
          'Home Rule Leagues (1916): Bal Gangadhar Tilak launched his League in Bombay Presidency/Poona (April 1916); Annie Besant launched hers in Adyar, Madras (September 1916); Annie Besant’s quote: "Better bullock carts and freedom than a train de luxe with subjection."',
          'Lala Lajpat Rai: Wrote biographies of Mazzini, Garibaldi, Shivaji & Dayananda; spent time in America; elected to Central Assembly; founded Servants of the People Society (1921 — TNPSC Group I 2026 Q73, NOT Gokhale who founded Servants of India Society!).',
          'HRA / HSRA & Bhagat Singh: Kakori Train Action (1925) defendants included Ram Prasad Bismil and Ashfaqullah Khan; Bhagat Singh founded Naujawan Bharat Sabha (1926), threw non-lethal bombs in the Central Legislative Assembly with Batukeshwar Dutt (8 Apr 1929), and wrote "Why I Am an Atheist" (1930).',
        ],
        examFocus: 'Servants of India Society = Gokhale (1905) vs Servants of the People Society = Lala Lajpat Rai (1921). Alipore defence lawyer = C. R. Das.',
      },
      {
        id: 'fs-4',
        title: 'Mahatma Gandhi & Mass Movements (1915–1942)',
        period: '1915 – 1948 (49 Exam Appearances!)',
        summary:
          'Mahatma Gandhi is the #1 most tested figure in the corpus (49 appearances). Master every movement sequence, pact, trial, book, and UPSC comparison.',
        keyPoints: [
          'Early Satyagrahas & WWI (UPSC 2019 Q14): Champaran (1917), Ahmedabad Mill Strike (1918), Kheda (1918); Gandhi supported British recruitment at Lord Chelmsford’s War Conference (1918) hoping for Swaraj; opposed indenture system; used Rowlatt Satyagraha (1919) utilizing Home Rule League networks.',
          'Non-Cooperation (1920–22) & Sedition Trial (1922): After Chauri Chaura (Feb 1922), Gandhi suspended NCM (Madan Mohan Malaviya defended Chauri Chaura accused — UPSC 2025 Q73!); at his 1922 Ahmedabad trial (Great Trial), Gandhi declared "Sedition has become my religion" / Section 124A is the prince among political sections.',
          'Songs from Prison (UPSC 2021): Collection of translations of ancient Indian religious lyrics made by Mahatma Gandhi in Yeravada Jail (1930).',
          'Civil Disobedience & Gandhi–Irwin Pact (1931): Dandi March (12 Mar – 6 Apr 1930); Gandhi–Irwin Pact (5 Mar 1931) allowed coastal salt making and release of non-violent prisoners, but did NOT commute the death sentences of Bhagat Singh, Rajguru, and Sukhdev (TNPSC 2025 Q179 false statement!).',
          'Karachi Congress (1931) & Round Table Conferences: Sardar Vallabhbhai Patel presided over the 1931 Karachi session (Fundamental Rights & Economic Policy resolution); Gandhi attended ONLY the 2nd Round Table Conference (1931, under Viceroy Willingdon).',
          'Poona Pact (Sept 1932) & Harijan Uplift: Signed between Gandhi and B. R. Ambedkar after the Communal Award; immediately afterward Gandhi launched the Harijan uplift programme & Harijan Sevak Sangh (Tamil Nadu committee included Rajaji, T. S. S. Rajan, G. Ramachandran).',
          'Books & Famous Remarks: Jawaharlal Nehru wrote "Glimpses of World History", "Discovery of India", and spoke "The light has gone out of our lives" upon Gandhi’s assassination (30 Jan 1948); Maulana Abul Kalam Azad wrote "India Wins Freedom".',
          'UPSC Mains Core Themes: Compare Gandhi vs Tagore (nationalism & education), Gandhi vs Ambedkar (caste annihilation vs Harijan uplift), and Gandhi vs Bose (nonviolence vs armed struggle).',
        ],
        examFocus: 'Remember the 4-event WWII chronology (TNPSC 2013 Q105): August Offer (1940) → C.R. Formula (1944) → Wavell Plan (1945) → Interim Government (1946).',
      },
      {
        id: 'fs-5',
        title: 'Subhas Chandra Bose, Forward Bloc, WWII & Indian National Army',
        period: '1939 – 1947',
        summary:
          'Subhas Chandra Bose, WWII constitutional proposals, and the INA Red Fort trials are top-tier TNPSC & UPSC Prelims/Mains questions.',
        keyPoints: [
          'Forward Bloc (May 1939, UPSC 2026 Q16): Formed by Subhas Chandra Bose after resigning as INC President (Tripuri crisis) to consolidate left-wing/radical anti-imperialist elements within Congress.',
          'Netaji & Parakram Diwas: Born at Cuttack, Odisha (23 January 1897 — celebrated as Parakram Diwas); authored "The Indian Struggle"; received the title "Netaji" in Germany (1941–42); Mukherjee Commission / Shah Nawaz / Khosla commissions inquired into his disappearance.',
          'World War II Milestones: Viceroy Lord Linlithgow unilaterally declared India at war (Sept 1939); Cripps Mission (1942, Sir Stafford Cripps) offered postwar Dominion Status & Constituent Assembly (with provincial opt-out); Quit India Resolution passed on 8 August 1942 at Gowalia Tank, Bombay.',
          'INA Red Fort Trials (Nov 1945, UPSC 2021 Q47): The three iconic INA officers court-martialled together at Red Fort were Shah Nawaz Khan, Prem Kumar Sehgal, and Gurbaksh Singh Dhillon.',
          'Post-War Chronology: Nehru Report (1928) → Round Table Conferences (1930–32) → Individual Satyagraha (1940) → Attlee’s Announcement (20 Feb 1947).',
          'Other Key Nationalists (UPSC 2019 Q15): Tej Bahadur Sapru (President, All India Liberal Federation), K. C. Neogy (Member, Constituent Assembly & 1st Finance Commission Chair), P. C. Joshi (General Secretary, Communist Party of India); Swami Sahajanand Saraswati (All India Kisan Sabha, 1936); N. M. Lokhande (pioneer of Indian labour movement & Bombay Mill Hands Association).',
        ],
        examFocus: 'Lock in the INA Red Fort Trio (Shah Nawaz Khan, Prem Kumar Sehgal, Gurbaksh Singh Dhillon) and Linlithgow (1939 war declaration).',
      },
    ],
    examTraps: [
      {
        confusion: 'Thinking Gandhi–Irwin Pact commuted Bhagat Singh’s death sentence',
        fact: 'Lord Irwin refused to commute the sentences of Bhagat Singh, Rajguru, and Sukhdev — they were executed on 23 March 1931.',
      },
      {
        confusion: 'Confusing Servants of India Society with Servants of the People Society',
        fact: 'Gopal Krishna Gokhale founded Servants of India Society (1905); Lala Lajpat Rai founded Servants of the People Society (1921).',
      },
      {
        confusion: 'Confusing C. R. Das with Madan Mohan Malaviya in legal defence cases',
        fact: 'C. R. Das defended Aurobindo in the Alipore Bomb Case (1908); Madan Mohan Malaviya defended the Chauri Chaura accused (1923).',
      },
      {
        confusion: 'Assuming Cripps Mission promised immediate independence',
        fact: 'Cripps Mission (1942) offered postwar Dominion Status and a Constituent Assembly with the right of provinces to opt out.',
      },
    ],
    conceptCards: [
      {
        id: 'concept-fs-1',
        moduleId: 'freedom-struggle',
        subtopic: 'Tamil Nadu freedom struggle',
        prompt: 'Match these 5 Tamil Nadu freedom struggle landmarks: Swadeshi Steam Navigation, Vedaranyam Salt March, First Woman Salt Satyagrahi Jailed, Fort St. George Flag Hoist (1932), and 1st Accused in Ashe Case.',
        answer: 'V. O. Chidambaram Pillai · C. Rajagopalachari · Rukmini Lakshmipathi · K. Bhashyam (Arya) · Nilakanta Brahmachari',
        explanation:
          'Every single one of these five landmarks is a direct TNPSC Group I–IV answer key.',
        keyFigures: ['V. O. Chidambaram Pillai', 'C. Rajagopalachari', 'Rukmini Lakshmipathi', 'K. Bhashyam (Arya)', 'Nilakanta Brahmachari'],
      },
      {
        id: 'concept-fs-2',
        moduleId: 'freedom-struggle',
        subtopic: 'Indian freedom movement',
        prompt: 'Put these 4 WWII-era freedom struggle milestones in exact chronological order: Wavell Plan, August Offer, Interim Government, C.R. Formula.',
        answer: 'August Offer (Aug 1940) → C.R. Formula (1944) → Wavell Plan / Simla Conference (June 1945) → Interim Government (Sept 1946)',
        explanation:
          'Also remember the earlier sequence: Nehru Report (1928) → Round Table Conferences (1930–32) → Individual Satyagraha (1940) → Attlee Announcement (Feb 1947).',
        keyFigures: ['C. Rajagopalachari', 'Lord Wavell', 'Lord Linlithgow', 'Clement Attlee'],
      },
      {
        id: 'concept-fs-3',
        moduleId: 'freedom-struggle',
        subtopic: 'Freedom struggle',
        prompt: 'Who defended Aurobindo in the Alipore Bomb Case, who defended the Chauri Chaura accused, and who were the 3 INA Red Fort Trial officers?',
        answer: 'Alipore: Chittaranjan Das · Chauri Chaura: Madan Mohan Malaviya · INA Red Fort Trio: Shah Nawaz Khan, Prem Kumar Sehgal, Gurbaksh Singh Dhillon',
        explanation:
          'High-frequency legal and military facts tested across TNPSC Group IV 2024 and UPSC CSE Prelims 2021 & 2025.',
        keyFigures: ['Chittaranjan Das', 'Madan Mohan Malaviya', 'Shah Nawaz Khan', 'Prem Kumar Sehgal', 'Gurbaksh Singh Dhillon'],
      },
    ],
  },

  {
    id: 'post-independence-culture',
    number: '10',
    title: 'Constitution, Independent India & Culture',
    shortTitle: 'Polity, India & Culture',
    syllabusTag: 'TNPSC Unit V, VI & IX · UPSC GS I & II',
    eraRange: '1946 – Present',
    overview:
      'End-to-end revision of Constituent Assembly & Dr. B. R. Ambedkar, Princely States integration, Post-Independence Prime Ministers & Political Parties, Panchayati Raj & Centre-State Commissions, Indian Economic Planning, Classical Arts/Music/Science, and World History touchpoints tested in the file.',
    rawTopics: [
      'Post-independence India',
      'Independent India',
      'Post-independence Tamil Nadu',
      'Constitutional history',
      'Indian economic history',
      'Arts and culture',
      'Indian art and culture',
      'Indian literature and intellectual history',
      'Indian science and culture',
      'World history before WWI',
      'World War I era and aftermath',
      'World history and WWII-era figure',
      'Postwar world history',
    ],
    timeline: [
      { year: '9 Dec 1946 / 29 Aug 1947', title: 'Constituent Assembly & Drafting Committee', detail: 'Dr. Sachchidananda Sinha (Provisional President) → Dr. Rajendra Prasad (Permanent President); Dr. B. R. Ambedkar chaired Drafting Committee (29 Aug 1947); adopted 26 Nov 1949.' },
      { year: '1947–1950', title: 'Integration & First Indian Governor-General', detail: 'Sardar Vallabhbhai Patel integrated 560+ princely states; C. Rajagopalachari became the first (and last) Indian Governor-General (1948–50).' },
      { year: '1951', title: 'First Amendment, Bhoodan & Political Parties', detail: 'Ninth Schedule added under Jawaharlal Nehru (1951); Vinoba Bhave started Bhoodan at Pochampally (1951); Shyama Prasad Mukherjee founded Bharatiya Jana Sangh (1951).' },
      { year: '1957–1986', title: 'Panchayati Raj Committees Chronology', detail: 'Balwant Rai Mehta (1957) → K. Santhanam (1963) → Ashok Mehta (1977) → G. V. K. Rao (1985) → L. M. Singhvi (1986).' },
      { year: '1964 / 1965 / 1966', title: 'Shastri, CVC & Indira Gandhi', detail: 'Central Vigilance Commission set up on Santhanam Committee (1964, 1st CVC: Nittoor Srinivasa Rau); Lal Bahadur Shastri ("Jai Jawan Jai Kisan"); Indira Gandhi became first woman PM (1966).' },
      { year: '1969–2007', title: 'Centre–State & Constitutional Commissions', detail: 'Rajamannar Committee (1969) → Sarkaria Commission (1983) → S. R. Bommai Judgment (1994) → Venkatachaliah NCRWC (2000) → Punchhi Commission (2007).' },
      { year: '1975 / 1976 / 1979', title: '20-Point Programme, 42nd Amendment & Mandal', detail: 'Indira Gandhi’s 20-Point Programme (1975) & 42nd Amendment (1976); B. P. Mandal Commission (1979) set 11 indicators (Social, Educational, Economic) for OBC identification.' },
      { year: '1989 / 1997 / 2009', title: 'Milestone Appointments', detail: 'M. Fathima Beevi became first woman Supreme Court judge (1989); I. K. Gujral PM during hung parliament (1997); Meira Kumar first woman Lok Sabha Speaker (2009).' },
    ],
    lessons: [
      {
        id: 'pic-1',
        title: 'Constituent Assembly, Dr. B. R. Ambedkar & Constitutional Scholars',
        period: '1946 – 1950 (17 Exam Records for Ambedkar!)',
        summary:
          'Dr. B. R. Ambedkar’s biography, writings, Constituent Assembly office-bearers, and constitutional commentary appear across TNPSC and UPSC.',
        keyPoints: [
          'Dr. B. R. Ambedkar: Born at Mhow (Madhya Pradesh, 14 Apr 1891); authored "The Problem of the Rupee" (1923, informed RBI formation); Chairman of the Drafting Committee (29 Aug 1947); Chief Architect of the Indian Constitution; described Directive Principles of State Policy (DPSP) as "novel features" of the Constitution. Shashi Tharoor authored "Ambedkar: A Life" (TNPSC 2024 Q107!).',
          'Constituent Assembly Leadership (UPSC 2024 Q61): Dr. Sachchidananda Sinha was the Provisional President (9 Dec 1946); Dr. Rajendra Prasad was Permanent President (11 Dec 1946); H. C. Mookherjee & V. T. Krishnamachari were Vice-Presidents.',
          'Constitutional Theorists (TNPSC Group IIIA 2023): Granville Austin coined "Cooperative Federalism" for India (K. C. Wheare called it "Quasi-federal"); K. T. Shah proposed making DPSPs justiciable / secular-socialist terms.',
          'C. Rajagopalachari (Rajaji): First and only Indian Governor-General of independent India (1948–50); later founded the Swatantra Party (1959).',
        ],
        examFocus: 'Remember: Provisional President = Sachchidananda Sinha; Architect & Drafting Chair = B. R. Ambedkar; Cooperative Federalism = Granville Austin; "Ambedkar: A Life" = Shashi Tharoor.',
      },
      {
        id: 'pic-2',
        title: 'Post-Independence Politics, Prime Ministers & Landmark Firsts',
        period: '1947 – 2025',
        summary:
          'Covers PM chronologies, post-1947 political parties, Bhoodan, CVC, Republic Day guests, and Tamil Nadu finance ministers.',
        keyPoints: [
          'Prime Ministers Chronology (TNPSC 2014 Q161): Jawaharlal Nehru (1947–64, added 9th Schedule via 1st Amendment 1951) → Lal Bahadur Shastri (1964–66, "Jai Jawan Jai Kisan") → Indira Gandhi (1966–77 & 1980–84, 1st woman PM, 20-Point Programme 1975, 42nd Amendment 1976, coal nationalisation) → Morarji Desai (1977–79, 1st non-Congress PM) → Rajiv Gandhi → V. P. Singh → I. K. Gujral (1997–98, hung parliament).',
          'Political Parties & Founders (UPSC 2024 Q73): Shyama Prasad Mukherjee (Bharatiya Jana Sangh, 1951), C. Rajagopalachari (Swatantra Party, 1959), Jagjivan Ram (Congress for Democracy, 1977), Acharya Narendra Dev (Congress Socialist Party / Socialist Party).',
          'Hind Mazdoor Sabha (1948, UPSC 2018 Q70): Founded by Ashok Mehta, T. S. Ramanujam, and G. G. Mehta.',
          'Bhoodan & Gramdan (1951): Led by Acharya Vinoba Bhave starting at Pochampally (Telangana) to redistribute land voluntarily.',
          'Landmark Firsts & Authors: Nittoor Srinivasa Rau (First Chief Vigilance Commissioner, 1964 — CVC based on Santhanam Committee); M. Fathima Beevi (First woman Supreme Court judge, 1989); A. P. J. Abdul Kalam ("Wings of Fire"); M. S. Swaminathan ("Science and Sustainable Food Security"); Angela Merkel (2013 Indira Gandhi Peace Prize); Pranab Mukherjee (Finance Minister 2010); Meira Kumar (Lok Sabha Speaker 2010).',
          'Republic Day Chief Guests Match (TNPSC 2025 Q182): A. P. J. Abdul Kalam ↔ Vladimir Putin (2007); Pranab Mukherjee ↔ Barack Obama (2015); Ram Nath Kovind ↔ Cyril Ramaphosa (2019); Droupadi Murmu ↔ Prabowo Subianto (2025).',
          'Tamil Nadu Finance Ministers Chronology (TNPSC 2025 Q109): V. R. Nedunchezhiyan → O. Panneerselvam → Palanivel Thiaga Rajan → Thangam Thennarasu.',
        ],
        examFocus: 'Ninth Schedule (1951) = Jawaharlal Nehru (NOT Indira Gandhi!); 42nd Amendment (1976) = Indira Gandhi; 1st CVC = Nittoor Srinivasa Rau.',
      },
      {
        id: 'pic-3',
        title: 'Panchayati Raj, Centre–State Commissions & Economic Plans',
        period: '1934 – 2007',
        summary:
          'Chronologies of commissions and economic plans are guaranteed scoring questions in TNPSC Group IV & II.',
        keyPoints: [
          'Panchayati Raj Committees Chronology (TNPSC 2024 Q116 & 2025 Q185): Balwant Rai Mehta (1957 — 3-tier) → K. Santhanam (1963 — Panchayat finance) → V. Iswaran (1961) → Ashok Mehta (1977 — 2-tier) → G. V. K. Rao (1985) → L. M. Singhvi (1986 — constitutional status).',
          'Centre–State & Constitutional Review Chronology (TNPSC 2025 Q136 & 2022 Q186): P. V. Rajamannar Committee (1969, Tamil Nadu) → R. S. Sarkaria Commission (1983) → S. R. Bommai v. Union of India (1994, Article 356) → M. N. Venkatachaliah Commission (2000, NCRWC) → M. M. Punchhi Commission (2007).',
          'Pre-Independence Economic Plans Chronology (TNPSC 2022 Q118): Visvesvaraya Plan (1934, "Planned Economy for India") → National Planning Committee (1938, Jawaharlal Nehru) → Bombay Plan (1944) → Gandhian Plan (1944, S. N. Agarwal) → People’s Plan (1945, M. N. Roy) → Sarvodaya Plan (1950, Jayaprakash Narayan).',
          'Mandal Commission (1979, B. P. Mandal): Used 11 indicators (4 Social, 3 Educational, 4 Economic) to identify Socially and Educationally Backward Classes (SEBCs).',
        ],
        examFocus: 'Memorize two ultra-reliable chronologies: Balwant Rai → Ashok Mehta → G. V. K. Rao → L. M. Singhvi AND Rajamannar (1969) → Sarkaria (1983) → Venkatachaliah (2000) → Punchhi (2007).',
      },
      {
        id: 'pic-4',
        title: 'Indian Art, Music, Science, Literature & World History Figures',
        period: '15th – 20th Century',
        summary:
          'Covers Carnatic & Hindustani music pioneers, mathematicians, classical literature, and world history figures tested in UPSC & TNPSC.',
        keyPoints: [
          'Carnatic & Hindustani Music (UPSC 2018, 2025, 2026): Annamacharya (15th c., devotional Sankirtanas on Lord Venkateswara) vs Tyagaraja (18th–19th c., Trinity of Carnatic music — NOT contemporaries!); Vishnu Digambar Paluskar founded the first Gandharva Mahavidyalaya in Lahore (1901); Mallikarjun Mansur belonged to the Jaipur-Atrauli Gharana.',
          'Arts & Practitioners Match (TNPSC 2014 Q142): David Wilkie (Painting), Padma Subrahmanyam (Bharatanatyam Dance), Abdul Waheed Khan (Hindustani Music — Kirana Gharana), Auguste Rodin (Sculpture).',
          'Indian Science & Literature: Srinivasa Ramanujan (mathematician — subject of "The Man Who Knew Infinity", contrast with C. V. Raman, S. Chandrasekhar, S. N. Bose); R. K. Narayan ("Malgudi Days"); Banabhatta ("Harshacharita"); Kautilya ("Arthashastra"); Dayananda Saraswati ("Satyarth Prakash").',
          'World History Touchpoints in File: Karl Marx (Founder of Scientific Socialism — TNPSC 2018); Vladimir Lenin (1921 New Economic Policy & mixed-economy parallels for India — UPSC Mains 2014); Martin Luther King Jr. ("I Have a Dream", 1963 — NOT a WWII figure, TNPSC 2024); Ralph Nader (Father of the Consumer Movement — TNPSC 2013).',
        ],
        examFocus: 'First Gandharva Mahavidyalaya = Lahore (1901, V. D. Paluskar); Mallikarjun Mansur = Jaipur-Atrauli Gharana; Annamacharya (15th c.) & Tyagaraja (18th c.) were NOT contemporaries.',
      },
    ],
    examTraps: [
      {
        confusion: 'Picking Indira Gandhi as the PM who added the Ninth Schedule',
        fact: 'Jawaharlal Nehru’s government added the Ninth Schedule via the 1st Constitutional Amendment Act in 1951 (Indira Gandhi passed the 42nd Amendment in 1976).',
      },
      {
        confusion: 'Assuming Annamacharya and Tyagaraja were contemporaries',
        fact: 'Annamacharya lived in the 15th century (1408–1503); Tyagaraja lived in the 18th–19th century (1767–1847).',
      },
      {
        confusion: 'Placing G. V. K. Rao before Ashok Mehta in Panchayati Raj chronology',
        fact: 'Order is Balwant Rai Mehta (1957) → Ashok Mehta (1977) → G. V. K. Rao (1985) → L. M. Singhvi (1986).',
      },
    ],
    conceptCards: [
      {
        id: 'concept-pic-1',
        moduleId: 'post-independence-culture',
        subtopic: 'Post-independence India',
        prompt: 'Give the exact chronological order of both: (A) Panchayati Raj Committees and (B) Centre–State Commissions.',
        answer: '(A) Balwant Rai Mehta (1957) → Ashok Mehta (1977) → G. V. K. Rao (1985) → L. M. Singhvi (1986) · (B) Rajamannar (1969) → Sarkaria (1983) → Venkatachaliah (2000) → Punchhi (2007)',
        explanation:
          'These two chronologies were directly tested in TNPSC Group IV 2024 Q116 and 2025 Q136.',
        keyFigures: ['Balwant Rai Mehta', 'Ashok Mehta', 'G. V. K. Rao', 'L. M. Singhvi', 'P. V. Rajamannar', 'R. S. Sarkaria', 'M. N. Venkatachaliah', 'M. M. Punchhi'],
      },
      {
        id: 'concept-pic-2',
        moduleId: 'post-independence-culture',
        subtopic: 'Independent India',
        prompt: 'Match these 4 post-independence political leaders with their parties: Shyama Prasad Mukherjee, C. Rajagopalachari, Jagjivan Ram, and Acharya Narendra Dev.',
        answer: 'Shyama Prasad Mukherjee (Bharatiya Jana Sangh) · Rajaji (Swatantra Party) · Jagjivan Ram (Congress for Democracy) · Acharya Narendra Dev (Congress Socialist Party)',
        explanation:
          'Tested directly in UPSC CSE Prelims GS I 2024 Q73.',
        keyFigures: ['Shyama Prasad Mukherjee', 'C. Rajagopalachari', 'Jagjivan Ram', 'Acharya Narendra Dev'],
      },
      {
        id: 'concept-pic-3',
        moduleId: 'post-independence-culture',
        subtopic: 'Indian art and culture',
        prompt: 'Recall 3 high-yield UPSC Arts & Culture facts: City of first Gandharva Mahavidyalaya, Gharana of Mallikarjun Mansur, and founder of Scientific Socialism.',
        answer: 'Gandharva Mahavidyalaya: Lahore (1901, V. D. Paluskar) · Mallikarjun Mansur: Jaipur-Atrauli Gharana · Scientific Socialism: Karl Marx',
        explanation:
          'Also note Padma Subrahmanyam (dance), Abdul Waheed Khan (music), David Wilkie (painting), and Auguste Rodin (sculpture).',
        keyFigures: ['Vishnu Digambar Paluskar', 'Mallikarjun Mansur', 'Karl Marx', 'Padma Subrahmanyam'],
      },
    ],
  },
];
