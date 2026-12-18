import type { QuestionFigureEntry, SyllabusModuleId } from '../types/study';
import { SYLLABUS_MODULE_BY_ID, SYLLABUS_MODULES } from './syllabusModules';
import { CURATED_FIGURE_BIOS } from './figureKnowledge';

export interface CuratedQuestionResolution {
  answer: string;
  explanation: string;
  trap?: string;
  verifiedMcqAnswer?: string;
}

/**
 * Verified study resolutions keyed by `${exam}|${year}|${questionNo}`.
 * Covers UPSC "Option" questions (where the raw TSV lists options neutrally)
 * and high-frequency TNPSC chronology, statement, and Tirukkural questions.
 */
export const CURATED_QUESTION_NOTES: Record<string, CuratedQuestionResolution> = {
  'UPSC CSE Prelims GS I|2026|Q2': {
    answer: 'Edward Hilton Young Commission (1926) — Rupee–Sterling ratio & RBI blueprint',
    explanation: 'The Royal Commission on Indian Currency and Finance (Hilton Young Commission, 1926) examined the rupee–sterling exchange rate (1s 6d ratio) and recommended establishing the Reserve Bank of India.',
  },
  'UPSC CSE Prelims GS I|2026|Q6': {
    answer: 'Hallisalasya painting in Bagh Caves (Madhya Pradesh)',
    explanation: 'Bagh Caves (Gupta era, Dhar district, MP) are Buddhist rock-cut caves famous for secular/festive mural scenes such as the circular dance (Hallisalasya), distinct from strictly Buddha-life narratives.',
  },
  'UPSC CSE Prelims GS I|2026|Q11': {
    answer: 'Robert Bruce Foote — Prehistoric archaeology & ancient river terraces',
    explanation: 'Geologist and Father of Indian Prehistory Robert Bruce Foote discovered the Pallavaram Paleolithic hand-axe (1863) and documented ancient alluvial river courses in peninsular India.',
  },
  'UPSC CSE Prelims GS I|2026|Q12': {
    answer: 'Empty seat (throne) symbolizes the Meditation of Gautama Buddha',
    explanation: 'In early aniconic Buddhist art (Sanchi, Bharhut, Amaravati), the Empty Seat represents Buddha’s Meditation, the Bodhi Tree represents Enlightenment, the Wheel represents First Sermon, and the Stupa represents Mahaparinirvana.',
    verifiedMcqAnswer: 'Gautama Buddha',
  },
  'UPSC CSE Prelims GS I|2026|Q15': {
    answer: 'Sangam Tamilakam Dynasties: Udiyanjeral & Senguttuvan (Cheras) · Nedunjeliyan (Pandya)',
    explanation: 'Udiyanjeral and Cheran Senguttuvan were prominent Sangam Chera rulers; Nedunjeliyan was the renowned Pandya victor of Talaiyalanganam.',
  },
  'UPSC CSE Prelims GS I|2026|Q16': {
    answer: 'Subhas Chandra Bose formed the Forward Bloc (May 1939) to unite radical/left elements within Congress',
    explanation: 'After resigning as INC President following ideological differences with Mahatma Gandhi’s group at Tripuri (1939), Bose launched the Forward Bloc while remaining committed to immediate mass anti-imperialist struggle.',
  },
  'UPSC CSE Prelims GS I|2026|Q18': {
    answer: 'Montagu–Chelmsford Reforms (1919) — Dyarchy & expanded communal electorates',
    explanation: 'Named after Secretary of State Edwin Montagu and Viceroy Lord Chelmsford, the 1919 Act introduced provincial Dyarchy and extended separate electorates beyond Muslims to Sikhs, Indian Christians, Anglo-Indians, and Europeans.',
  },
  'UPSC CSE Prelims GS I|2026|Q19': {
    answer: 'Mallikarjun Mansur — Jaipur-Atrauli Gharana (Hindustani vocal)',
    explanation: 'Pandit Mallikarjun Mansur (Padma Vibhushan) was a towering exponent of khayal singing in the Jaipur-Atrauli Gharana, trained under Manji Khan and Bhurji Khan.',
  },
  'UPSC CSE Prelims GS I|2025|Q11': {
    answer: 'Raja Ram Mohan Roy synthesized Upanishadic philosophy with modern Western science & social equality',
    explanation: 'Raja Ram Mohan Roy championed monotheism rooted in Vedanta while advocating Western scientific education, press freedom, and abolition of Sati.',
  },
  'UPSC CSE Prelims GS I|2025|Q14': {
    answer: 'Mahendravarman I (Pallava ruler with titles Mattavilasa, Vichitrachitta, Chitrakarapuli)',
    explanation: 'Son of Simhavishnu, Mahendravarman I pioneered rock-cut cave temples (Mandagapattu) and authored Mattavilasa Prahasana.',
    verifiedMcqAnswer: 'Mahendravarman I',
  },
  'UPSC CSE Prelims GS I|2025|Q15': {
    answer: 'Chandragupta II (Vikramaditya) — Reign during Fa-hien’s visit (399–414 CE)',
    explanation: 'Chinese Buddhist pilgrim Fa-hien (Faxian) visited India during Chandragupta II’s reign, noting peaceful administration, vegetarianism, and charitable hospitals in Pataliputra.',
    verifiedMcqAnswer: 'Chandragupta II',
  },
  'UPSC CSE Prelims GS I|2025|Q16': {
    answer: 'Rajendra I (Rajendra Chola I) — 1025 CE naval campaign against Srivijaya',
    explanation: 'Rajendra Chola I launched a massive maritime expedition across the Bay of Bengal against the Srivijaya Empire (Sumatra/Malaya), earning the title Kadaram Kondan.',
    verifiedMcqAnswer: 'Rajendra I',
  },
  'UPSC CSE Prelims GS I|2025|Q18': {
    answer: 'Lahore (1901) — First Gandharva Mahavidyalaya founded by Pandit Vishnu Digambar Paluskar',
    explanation: 'Vishnu Digambar Paluskar democratized Hindustani classical music by opening the first Gandharva Mahavidyalaya in Lahore in 1901 (later shifting to Bombay).',
  },
  'UPSC CSE Prelims GS I|2025|Q19': {
    answer: 'Ashokan Edict Officers: Pradeshika, Rajuka, and Yukta',
    explanation: 'Ashoka’s Major Rock Edict III instructs Pradeshikas (district heads), Rajukas (rural justice/revenue officers), and Yuktas (subordinate revenue officers) to tour every five years to spread Dhamma.',
  },
  'UPSC CSE Prelims GS I|2025|Q71': {
    answer: '1922 Ahmedabad Sedition Trial ("The Great Trial") — Mahatma Gandhi on Section 124A',
    explanation: 'Following the withdrawal of Non-Cooperation, Gandhi pleaded guilty under Section 124A IPC before Judge Broomfield, calling sedition "the prince among the political sections designed to suppress the liberty of the citizen."',
  },
  'UPSC CSE Prelims GS I|2025|Q73': {
    answer: 'Madan Mohan Malaviya — Led legal defence of Chauri Chaura accused (1923)',
    explanation: 'Pandit Madan Mohan Malaviya returned to legal practice to argue the Chauri Chaura appeal at Allahabad High Court, saving 153 of the 172 accused from the gallows.',
    verifiedMcqAnswer: 'Madan Mohan Malaviya',
  },
  'UPSC CSE Prelims GS I|2025|Q74': {
    answer: 'Poona Pact (Sept 1932) — Followed immediately by Gandhi’s Harijan uplift campaign',
    explanation: 'After signing the Poona Pact with Dr. Ambedkar in Yeravada Jail, Gandhi founded the All-India Anti-Untouchability League (Harijan Sevak Sangh) and launched the weekly "Harijan".',
  },
  'UPSC CSE Prelims GS I|2025|Q78': {
    answer: 'Periyar E. V. Ramasamy — Founder of the Self-Respect Movement (1925)',
    explanation: 'Periyar founded the Self-Respect Movement in Tamil Nadu in 1925 after leaving the Indian National Congress, championing rationalism, caste abolition, and gender equality.',
    verifiedMcqAnswer: 'Periyar E. V. Ramasamy',
  },
  'UPSC CSE Prelims GS I|2024|Q54': {
    answer: 'Epithets of Gautama Buddha: Sakyamuni, Tathagata, Siddhartha, Sugata',
    explanation: 'Buddhist texts refer to Gautama Buddha as Sakyamuni (Sage of the Sakyas) and Tathagata ("Thus Come / Thus Gone"). Nayaputta is an epithet of Mahavira (not Buddha!).',
    trap: 'Nayaputta (Jnatriputra) is an epithet of Vardhamana Mahavira, NOT Gautama Buddha.',
  },
  'UPSC CSE Prelims GS I|2024|Q56': {
    answer: 'Krishnadevaraya — Permitted the Portuguese to build a fort at Bhatkal (1510)',
    explanation: 'Vijayanagara Emperor Krishnadevaraya maintained strategic ties with Portuguese Governor Afonso de Albuquerque to secure Arabian warhorses and allowed a Portuguese fort at Bhatkal.',
    verifiedMcqAnswer: 'Krishnadevaraya',
  },
  'UPSC CSE Prelims GS I|2024|Q57': {
    answer: 'Lord Cornwallis — Permanent Settlement (1793) & Sunset Law revenue rules',
    explanation: 'Under Cornwallis’s Permanent Settlement, zamindars had to deposit fixed land revenue before sunset on the due date or face auction of their estates.',
  },
  'UPSC CSE Prelims GS I|2024|Q61': {
    answer: 'Dr. Sachchidananda Sinha — Provisional President of the Constituent Assembly (9 Dec 1946)',
    explanation: 'Following French practice of choosing the oldest member, Dr. Sachchidananda Sinha presided as temporary Chairman on 9 December 1946 before Dr. Rajendra Prasad was elected permanent President on 11 December 1946.',
    verifiedMcqAnswer: 'Sachchidananda Sinha',
  },
  'UPSC CSE Prelims GS I|2024|Q63': {
    answer: 'Bhasa — Authored Madhyamavyayoga, Svapnavasavadattam, Pratijna-Yaugandharayana',
    explanation: 'Bhasa is one of the earliest classical Sanskrit dramatists (predating Kalidasa), credited with 13 Trivandrum plays including Madhyamavyayoga.',
  },
  'UPSC CSE Prelims GS I|2024|Q64': {
    answer: 'Sanghabhuti — Kashmiri Buddhist monk who wrote a commentary on Sarvastivada Vinaya',
    explanation: 'Sanghabhuti travelled to China in the late 4th century CE and translated/commented on Sarvastivada Vinaya texts.',
  },
  'UPSC CSE Prelims GS I|2024|Q73': {
    answer: 'Shyama Prasad Mukherjee (Bharatiya Jana Sangh) · Rajaji (Swatantra Party) · Jagjivan Ram (Congress for Democracy) · Acharya Narendra Dev (Congress Socialist Party)',
    explanation: 'Know each post-independence party founder accurately: Bharatiya Jana Sangh (1951), Swatantra Party (1959), Congress for Democracy (1977), and Congress Socialist Party (1934).',
  },
  'UPSC CSE Prelims GS I|2023|Q46': {
    answer: 'Nagarjuna (Madhyamaka Karika) · Bilhana (Vikramankadevacharita) · Somadeva Suri (Nitivakyamrita) · Nayachandra Suri (Hammira Mahakavya)',
    explanation: 'Verify author-to-text pairs carefully: Devi-Chandraguptam was written by Vishakhadatta (NOT Bilhana), and Milinda-Panha by Nagasena (NOT Nagarjuna)!',
    trap: 'Classic UPSC trap: Bilhana wrote Vikramankadevacharita (not Devi-Chandraguptam); Nagasena wrote Milinda-Panha (not Nagarjuna).',
  },
  'UPSC CSE Prelims GS I|2023|Q48': {
    answer: 'Devaraya I — Built the major dam across Tungabhadra River with a canal into Vijayanagara',
    explanation: 'Sangama ruler Devaraya I (1406–1422) constructed a barrage across the Tungabhadra and a 15-mile aqueduct bringing water to the capital and surrounding fields.',
    verifiedMcqAnswer: 'Devaraya I',
  },
  'UPSC CSE Prelims GS I|2023|Q49': {
    answer: 'Bahadur Shah of Gujarat — Surrendered Diu to the Portuguese (1535)',
    explanation: 'Facing Mughal Emperor Humayun’s invasion, Sultan Bahadur Shah of Gujarat granted the Portuguese permission to fortify Diu in 1535 in return for naval help.',
    verifiedMcqAnswer: 'Bahadur Shah',
  },
  'UPSC CSE Prelims GS I|2023|Q50': {
    answer: 'Charter Act of 1833 (NOT Pitt’s India Act 1784) made Governor-General of Bengal the Governor-General of India',
    explanation: 'The Charter Act of 1833 centralized legislative power in India and redesignated Lord William Bentinck as the first Governor-General of India.',
  },
  'UPSC CSE Prelims GS I|2023|Q81': {
    answer: 'Archaeological excavations & epigraphic/antiquarian research in South India',
    explanation: 'Alexander Rea, A. H. Longhurst, Robert Sewell, James Burgess, and Walter Elliot were pioneering colonial archaeologists and epigraphists who excavated Amaravati, Hampi, Adichanallur, and Nagarjunakonda.',
  },
  'UPSC CSE Prelims GS I|2023|Q85': {
    answer: 'Constitution Day (26 Nov) & Drafting Committee (appointed 29 Aug 1947 under B. R. Ambedkar)',
    explanation: 'Constitution Day marks adoption of the Constitution on 26 Nov 1949; the Drafting Committee was set up on 29 August 1947 (NOT 26 Nov 1949 — classic UPSC chronology check!).',
  },
  'UPSC CSE Prelims GS I|2022|Q53': {
    answer: 'Rash Behari Bose was actively associated with Ghadar Party conspiracy (Barindra Kumar Ghosh & Jogesh Chandra Chatterjee were NOT)',
    explanation: 'Rash Behari Bose coordinated the 1915 Ghadar mutiny plan in northern India; Barindra Kumar Ghosh led Anushilan/Jugantar in Bengal, and Jogesh Chandra Chatterjee co-founded HRA (1924).',
  },
  'UPSC CSE Prelims GS I|2022|Q54': {
    answer: 'Cripps Mission (1942) — Postwar Constituent Assembly nominated by provinces & princely states, with provincial right to opt out',
    explanation: 'Sir Stafford Cripps offered Dominion Status after WWII, an elected/nominated Constituent Assembly, and allowed unwilling provinces to sign separate agreements with Britain.',
  },
  'UPSC CSE Prelims GS I|2022|Q56': {
    answer: 'Aryadeva (Buddhist) · Dignaga (Buddhist) · Nathamuni (Vaishnava)',
    explanation: 'Aryadeva (pupil of Nagarjuna) and Dignaga (Buddhist logician) were Buddhist scholars; Nathamuni was a revered Tamil Vaishnava Acharya who compiled Nalayira Divya Prabandham.',
  },
  'UPSC CSE Prelims GS I|2022|Q57': {
    answer: 'Under Ala-ud-din Khalji, Mongols marched up to Delhi and besieged the city (Iltutmish saw the first Indus threat; Muhammad bin Tughlaq did NOT permanently lose parts to Mongols)',
    explanation: 'Ala-ud-din Khalji built Siri Fort and a permanent standing army to repel Qutlugh Khwaja and Targhi’s sieges near Delhi.',
  },
  'UPSC CSE Prelims GS I|2022|Q59': {
    answer: 'Early European footholds: Albuquerque captured Goa (1510); Dutch built factories on eastern coast (Masulipatnam 1605, Pulicat) on lands granted by Vijayanagara/Gajapati era rulers',
    explanation: 'Alfonso de Albuquerque seized Goa from Bijapur Sultan Yusuf Adil Shah in 1510, establishing Portuguese naval dominance.',
  },
  'UPSC CSE Prelims GS I|2022|Q60': {
    answer: 'Kautilya’s Arthashastra on slavery (Dasa): Legal protections & pathways to freedom',
    explanation: 'Arthashastra states that a person could become a slave through judicial punishment, a female slave bearing her master’s child became legally free (along with the child), and slaves had recognized property/redemption rights.',
  },
  'UPSC CSE Prelims GS I|2022|Q91': {
    answer: 'Ashokan Major Rock Edicts: Dhauli (Odisha), Erragudi (Andhra Pradesh), Jaugada (Odisha), Kalsi (Uttarakhand)',
    explanation: 'Watch state-pairing traps in UPSC 2022: Jaugada is in Odisha (NOT Madhya Pradesh) and Kalsi is in Uttarakhand (NOT Karnataka)!',
    trap: 'Jaugada = Odisha (not MP); Kalsi = Uttarakhand (not Karnataka).',
  },
  'UPSC CSE Prelims GS I|2022|Q92': {
    answer: 'Nannuka (Chandela) · Jayashakti (Chandela) · Nagabhata II (Gurjara-Pratihara) · Bhoja (Paramara / Pratihara)',
    explanation: 'Nannuka founded the Chandela dynasty of Jejakabhukti (Khajuraho); Nagabhata II was a Gurjara-Pratihara emperor; Bhoja of Dhara was the famous Paramara king (not Rashtrakuta!).',
  },
  'UPSC CSE Prelims GS I|2022|Q94': {
    answer: 'Akbar — Reign during which Nizamuddin Panipati translated Yogavasistha into Persian',
    explanation: 'Commissioned under Akbar’s tolerant translation bureau (Maktab Khana), Nizamuddin Panipati translated the philosophical Sanskrit text Yogavasistha into Persian.',
    verifiedMcqAnswer: 'Akbar',
  },
  'UPSC CSE Prelims GS I|2022|Q95': {
    answer: 'Ramanuja (Vishishtadvaita) — Intense devotion (Bhakti) to God is the best means of salvation',
    explanation: 'Sri Ramanujacharya (1017–1137 CE) preached Qualified Non-dualism (Vishishtadvaita) and complete surrender (Prapatti) to Lord Vishnu.',
  },
  'UPSC CSE Prelims GS I|2022|Q96': {
    answer: 'Somnath Temple — One of 12 Jyotirlingas; described by Al-Biruni; rebuilt temple inaugurated by President Rajendra Prasad (1951), NOT S. Radhakrishnan',
    explanation: 'Al-Biruni wrote about Somnath in Kitab-ul-Hind. Dr. Rajendra Prasad performed the Pran Pratishtha of the reconstructed Somnath temple on 11 May 1951.',
    trap: 'Dr. Rajendra Prasad (not Dr. S. Radhakrishnan) inaugurated the reconstructed Somnath Temple in 1951.',
  },
  'UPSC CSE Prelims GS I|2021|Q35': {
    answer: 'Fernao Nuniz recorded Vijayanagara women as wrestlers, astrologers, accountants, and soothsayers',
    explanation: 'Portuguese horse trader and chronicler Fernao Nuniz (visiting under Achyuta Deva Raya) noted women employed inside the royal palace in all four specialized roles.',
  },
  'UPSC CSE Prelims GS I|2021|Q36': {
    answer: 'Rabindranath Tagore translated the National Anthem (Jana Gana Mana) from Bengali to English at Madanapalle (1919)',
    explanation: 'While staying with Margaret and James Cousins at Besant Theosophical College, Madanapalle (Andhra Pradesh), Tagore rendered Jana Gana Mana into English as "The Morning Song of India".',
    verifiedMcqAnswer: 'Rabindranath Tagore',
  },
  'UPSC CSE Prelims GS I|2021|Q38': {
    answer: 'Chengiz Khan reached the Indus during Iltutmish’s reign (TRUE) · Timur (1398) & Vasco da Gama (1498) were paired with wrong reigns (FALSE)',
    explanation: 'Iltutmish wisely refused asylum to Khwarazm prince Jalaluddin Mangbarni (1221), saving Delhi from Chengiz Khan. Timur invaded in 1398 (after Muhammad bin Tughlaq died in 1351), and Vasco da Gama landed in 1498 (after Deva Raya II died in 1446).',
  },
  'UPSC CSE Prelims GS I|2021|Q39': {
    answer: 'St. Francis Xavier — Founding member of the Jesuit Order; Feast celebrated annually in Goa (he died on Shangchuan Island, China — NOT in Goa)',
    explanation: 'Francis Xavier co-founded the Society of Jesus (Jesuits) with Ignatius of Loyola; his relics rest at the Basilica of Bom Jesus in Old Goa.',
  },
  'UPSC CSE Prelims GS I|2021|Q41': {
    answer: 'Bhavabhuti, Hastimalla, and Kshemeshvara were all classical Indian Playwrights',
    explanation: 'Bhavabhuti (Malatimadhava, Uttararamacharita), Hastimalla (Jain playwright, Vikrantakaurava), and Kshemeshvara (Chandakaushika) were renowned dramatists.',
  },
  'UPSC CSE Prelims GS I|2021|Q43': {
    answer: '8 August 1942 — Quit India Resolution adopted by AICC at Bombay (Gowalia Tank)',
    explanation: 'Following the failure of the Cripps Mission (March 1942), Mahatma Gandhi issued the "Do or Die" call on 8 August 1942.',
  },
  'UPSC CSE Prelims GS I|2021|Q44': {
    answer: 'Mahatma Gandhi — Associated with "Songs from Prison" (1930)',
    explanation: 'Gandhi translated classical Indian devotional hymns and Upanishadic verses into English while imprisoned in Yeravada Jail in 1930.',
    verifiedMcqAnswer: 'Mahatma Gandhi',
  },
  'UPSC CSE Prelims GS I|2021|Q46': {
    answer: 'Ishwar Chandra Vidyasagar — Secretary of the Hindu Female School (Bethune School, 1849)',
    explanation: 'J. E. Drinkwater Bethune founded the Hindu Female School in Calcutta (1849) and appointed reformer Ishwar Chandra Vidyasagar as its Secretary.',
    verifiedMcqAnswer: 'Ishwar Chandra Vidyasagar',
  },
  'UPSC CSE Prelims GS I|2021|Q47': {
    answer: 'Officers of the Indian National Army (INA) tried at the Red Fort (Nov 1945)',
    explanation: 'Major General Shah Nawaz Khan, Colonel Prem Kumar Sehgal, and Colonel Gurbaksh Singh Dhillon stood joint trial at Red Fort, sparking nationwide unity.',
  },
  'UPSC CSE Prelims GS I|2020|Q24': {
    answer: 'Chronology: Mahendravarman I (c. 600–630) → Gopala (c. 750) → Mihira Bhoja (c. 836–885) → Parantaka I (907–955)',
    explanation: 'Pallava revival under Mahendravarman I came first, followed by Pala founder Gopala, Pratihara zenith under Bhoja, and early Imperial Chola expansion under Parantaka I.',
  },
  'UPSC CSE Prelims GS I|2020|Q26': {
    answer: 'Sakharam Ganesh Deuskar’s "Desher Katha" (1904) warned against colonial mental conquest & inspired Swadeshi plays/songs',
    explanation: 'Written in Bengali by a Marathi scholar, Desher Katha popularized Dadabhai Naoroji’s Drain Theory among ordinary readers and was banned by the British in 1910.',
  },
  'UPSC CSE Prelims GS I|2020|Q28': {
    answer: 'Gopal Baba Walangkar — Published "Vital-Vidhvansak" (1888)',
    explanation: 'Ex-soldier and follower of Jyotirao Phule, Gopal Baba Walangkar launched Vital-Vidhvansak ("Destroyer of Brahmanical Pollution"), the first monthly targeting untouchability.',
    verifiedMcqAnswer: 'Gopal Baba Walangkar',
  },
  'UPSC CSE Prelims GS I|2020|Q30': {
    answer: 'Ashoka (Major Rock Edict XII) — Advised honouring other religious sects while restraining praise of one’s own',
    explanation: 'Ashoka’s Rock Edict XII explicitly states that whoever praises their own sect and disparages others actually harms their own sect.',
    verifiedMcqAnswer: 'Ashoka',
  },
  'UPSC CSE Prelims GS I|2020|Q32': {
    answer: 'Rakhmabai Case (1884) — Focused on Age of Consent & Restitution of Conjugal Rights',
    explanation: 'Dr. Rakhmabai’s courageous refusal to live in an unconsummated child marriage sparked debate in Britain and India, directly contributing to the Age of Consent Act of 1891.',
  },
  'UPSC CSE Prelims GS I|2020|Q34': {
    answer: 'Lord Wellesley founded Fort William College (1800) to train British civilians for administrative purpose in India',
    explanation: 'Wellesley wanted newly arrived young East India Company civil servants to learn Indian languages, law, and history before taking district postings.',
  },
  'UPSC CSE Prelims GS I|2020|Q35': {
    answer: 'Birsa Munda — Led the Ulgulan ("Great Tumult", 1899–1900) in Chotanagpur',
    explanation: 'Birsa Munda mobilized the Munda tribe against diku landlords, British forest laws, and forced labour (beth begari), leading to the Chotanagpur Tenancy Act (1908).',
  },
  'UPSC CSE Prelims GS I|2020|Q36': {
    answer: 'Only Kalidasa–Chandragupta II is correctly matched (Panini ≠ Pushyamitra Shunga; Amarasimha ≠ Harshavardhana)',
    explanation: 'Patanjali (not Panini) was Pushyamitra Shunga’s contemporary; Amarasimha belonged to Chandragupta II’s Navaratnas (not Harshavardhana’s court).',
    trap: 'Both Panini and Amarasimha were paired with the wrong rulers in UPSC 2020!',
  },
  'UPSC CSE Prelims GS I|2019|Q6': {
    answer: 'All India Anti-Untouchability League (Mahatma Gandhi) · All India Kisan Sabha (Swami Sahajanand Saraswati) · Self-Respect Movement (E. V. Ramasamy Naicker)',
    explanation: 'All three movement–leader pairs are classic 100%-correct anchors across both UPSC and TNPSC.',
  },
  'UPSC CSE Prelims GS I|2019|Q8': {
    answer: 'Kanaganahalli (Karnataka) — Site of stone portrait relief inscribed "Ranyo Ashoka"',
    explanation: 'Excavated by ASI near Sannati on the Bhima River, Kanaganahalli Mahastupa yielded the only known inscribed portrait sculpture of Emperor Ashoka.',
  },
  'UPSC CSE Prelims GS I|2019|Q13': {
    answer: 'Neither pair is correct — Nimbarka was NOT contemporary with Akbar, and Kabir lived BEFORE Shaikh Ahmad Sirhindi',
    explanation: 'Saint Nimbarka (11th–12th c.) predated Akbar (1542–1605) by centuries; Kabir (1440–1518) died decades before Shaikh Ahmad Sirhindi (1564–1624) was even born.',
  },
  'UPSC CSE Prelims GS I|2019|Q14': {
    answer: 'Gandhi worked to abolish indenture, supported WWI recruitment at Lord Chelmsford’s War Conference (1918), and saw Congress declared illegal after breaking the Salt Law (1930)',
    explanation: 'All three statements about Mahatma Gandhi’s career are historically accurate.',
  },
  'UPSC CSE Prelims GS I|2019|Q15': {
    answer: 'Tej Bahadur Sapru (President, All India Liberal Federation) · K. C. Neogy (Member, Constituent Assembly) · P. C. Joshi (General Secretary, Communist Party of India)',
    explanation: 'All three national movement figures are accurately matched with their institutional positions.',
  },
  'UPSC CSE Prelims GS I|2019|Q16': {
    answer: 'Mian Tansen — Title "Tansen" was given by Raja Vikramjit of Gwalior (NOT Akbar!); composed Dhrupads on Hindu deities, songs on patrons, and invented ragas',
    explanation: 'Akbar conferred the honorific "Mian" on Tansen, while Gwalior’s Raja Vikramjit had earlier given the title "Tansen".',
    trap: 'Statement 1 ("Tansen was the title given to him by Emperor Akbar") was FALSE — Raja Vikramjit of Gwalior gave it.',
  },
  'UPSC CSE Prelims GS I|2019|Q17': {
    answer: 'Jahangir — Shifted Mughal painting from illustrated manuscripts to albums (Muraqqas) and individual portraits',
    explanation: 'Under Jahangir, court artists like Mansur, Abul Hasan, and Bichitr perfected naturalistic studies of flora, fauna, and individual imperial portraits.',
    verifiedMcqAnswer: 'Jahangir',
  },
  'UPSC CSE Prelims GS I|2019|Q47': {
    answer: 'Jawaharlal Nehru — Prime Minister when the Ninth Schedule was introduced (1st Amendment, 1951)',
    explanation: 'Added by the First Constitutional Amendment Act (1951) to protect land reform and zamindari abolition laws from judicial challenge.',
    verifiedMcqAnswer: 'Jawaharlal Nehru',
  },
  'UPSC CSE Prelims GS I|2018|Q11': {
    answer: 'Lala Lajpat Rai — Wrote biographies of Mazzini, Garibaldi, Shivaji & Shrikrishna; lived in America; elected to Central Assembly',
    explanation: 'Lala Lajpat Rai (Punjab Kesari) spent WWI years in the USA founding the Indian Home Rule League of America and authored inspiring biographies.',
    verifiedMcqAnswer: 'Lala Lajpat Rai',
  },
  'UPSC CSE Prelims GS I|2018|Q19': {
    answer: 'Wood’s Despatch (1854) — Introduced Grants-in-Aid & Universities at Calcutta, Bombay, Madras (did NOT mandate English at ALL levels)',
    explanation: 'Sir Charles Wood recommended vernaculars at primary school level and English at higher/university level.',
  },
  'UPSC CSE Prelims GS I|2018|Q44': {
    answer: 'Annamacharya composed devotional kirtanas in praise of Lord Venkateswara (Annamacharya & Tyagaraja were NOT contemporaries)',
    explanation: 'Annamacharya (1408–1503) preceded Saint Tyagaraja (1767–1847) by nearly three centuries.',
  },
  'UPSC CSE Prelims GS I|2018|Q70': {
    answer: 'Ashok Mehta, T. S. Ramanujam, and G. G. Mehta — Founders of Hind Mazdoor Sabha (1948)',
    explanation: 'Founded in Howrah in December 1948 by socialist trade unionists led by Ashok Mehta, T. S. Ramanujam, and G. G. Mehta.',
  },
  'UPSC CSE Prelims GS I|2018|Q73': {
    answer: 'Jean-Baptiste Tavernier — French traveller and gem merchant who detailed Indian diamonds and diamond mines',
    explanation: 'Tavernier visited India six times during Shah Jahan and Aurangzeb’s reigns and documented the Golconda/Kollur mines and the Koh-i-Noor / Tavernier Blue diamonds.',
    verifiedMcqAnswer: 'Jean-Baptiste Tavernier',
  },
  'UPSC CSE Prelims GS I|2018|Q75': {
    answer: 'Subsidiary Alliance (Wellesley) aimed to maintain a large army at Indian cost, prevent Napoleonic threat, and assert British paramountcy (NOT secure a fixed income directly)',
    explanation: 'Indian states paid subsidies or ceded territory to fund British troops stationed in their borders and surrendered foreign relations.',
  },
  'UPSC CSE Prelims GS I|2018|Q80': {
    answer: 'Earliest milestone: Dinabandhu Mitra’s "Nil Darpan" (1860) → Satyendranath Tagore ICS (1863) → Swami Dayanand Arya Samaj (1875) → Bankim Chandra’s "Anandamath" (1882)',
    explanation: 'Remember the exact 19th-century chronology: Nil Darpan (1860), Satyendranath Tagore 1st Indian ICS (1863), Arya Samaj (1875), Anandamath (1882).',
  },
  'UPSC CSE Prelims GS I|2018|Q89': {
    answer: 'Calcutta Madrasah (Warren Hastings, 1781) is TRUE · Sanskrit College Benaras was Jonathan Duncan (NOT William Jones) · Fort William College was Lord Wellesley (NOT Arthur Wellesley)',
    explanation: 'William Jones founded the Asiatic Society of Bengal (1784); Richard Wellesley (Lord Wellesley, not his brother Arthur Wellesley) founded Fort William College (1800).',
  },
  'UPSC CSE Prelims GS I|2017|Q13': {
    answer: 'Alexander Read and Thomas Munro — Introduced the Ryotwari Settlement (NOT Lord Cornwallis)',
    explanation: 'Captain Alexander Read piloted Ryotwari in Baramahal (1792) and Sir Thomas Munro expanded it across Madras Presidency (1820).',
  },
  'UPSC CSE Prelims GS I|2017|Q24': {
    answer: 'N. M. Lokhande — Pioneered Indian labour movement & Bombay Mill Hands Association (1890); Factories Act 1881 mainly protected child labour',
    explanation: 'Narayan Meghaji Lokhande edited "Deenbandhu" and secured weekly Sunday holidays for Bombay textile workers.',
  },
  'UPSC CSE Prelims GS I|2017|Q26': {
    answer: 'Butler Committee (1927, Sir Harcourt Butler) — Improve relationship between the Government of India and the Indian Princely States',
    explanation: 'Examined British Paramountcy over princely states, concluding "Paramountcy must remain paramount."',
  },
  'UPSC CSE Prelims GS I|2017|Q37': {
    answer: 'Radhakanta Deb (1st President, British Indian Association) & Surendranath Banerjee (Founder, Indian Association) — Gazulu Lakshminarasu Chetty founded Madras Native Association (NOT Madras Mahajana Sabha)',
    explanation: 'Madras Mahajana Sabha (1884) was founded by M. Veeraraghavachariar, G. Subramania Iyer, and P. Anandacharlu — Gazulu Lakshminarasu Chetty founded the earlier Madras Native Association (1852).',
  },
  'UPSC CSE Prelims GS I|2016|Q9': {
    answer: 'Krishnadevaraya’s Vijayanagara Taxation — Land tax fixed according to quality/fertility of land; private workshop owners paid an industrial tax',
    explanation: 'Both statements on Vijayanagara’s differentiated land and workshop taxation are historically accurate.',
  },
  'UPSC CSE Prelims GS I|2016|Q39': {
    answer: 'James Prinsep (1837) — First deciphered Ashokan Brahmi edicts',
    explanation: 'Prinsep’s breakthrough unlocked Mauryan epigraphy and linked "Piyadassi" to Emperor Ashoka.',
    verifiedMcqAnswer: 'James Prinsep',
  },
  'UPSC CSE Prelims GS I|2016|Q49': {
    answer: 'Swadeshi and Boycott were first adopted as mass methods during the Agitation against Partition of Bengal (1905)',
    explanation: 'Not during the Simon Commission (1928) or Home Rule Movement (1916).',
  },
  'UPSC CSE Prelims GS I|2016|Q64': {
    answer: 'Montagu–Chelmsford Proposals (1918) — Constitutional Reforms (Government of India Act 1919)',
    explanation: 'Introduced provincial Dyarchy and bicameral central legislature.',
  },
  'UPSC CSE Prelims GS I|2016|Q69': {
    answer: 'Keshab Chandra Sen — Associated with Tabernacle of New Dispensation & Indian Reform Association (NOT Calcutta Unitarian Committee)',
    explanation: 'Calcutta Unitarian Committee (1823) was founded by Raja Ram Mohan Roy, Dwarkanath Tagore, and William Adam.',
  },
  'UPSC CSE Prelims GS I|2016|Q92': {
    answer: 'Surat Split (1907) — Extremists’ lack of faith in Moderates’ capacity to negotiate with the British Government',
    explanation: 'Deep tactical divide over extending Swadeshi & Boycott beyond Bengal and choosing the Congress President led to the 1907 Surat Split.',
  },
  'UPSC CSE Prelims GS I|2016|Q93': {
    answer: 'Cripps Plan (1942) — Proposed Dominion Status for India after World War II',
    explanation: 'Gandhi famously called Cripps’ postwar Dominion Status promise "a post-dated cheque on a crashing bank."',
  },
  'UPSC CSE Prelims GS I|2016|Q99': {
    answer: 'Srinivasa Ramanujan — Mathematician whose life inspired "The Man Who Knew Infinity"',
    explanation: 'Born in Erode, Tamil Nadu, Ramanujan made extraordinary contributions to number theory, infinite series, and continued fractions at Cambridge with G. H. Hardy.',
    verifiedMcqAnswer: 'S. Ramanujan',
  },
  'UPSC CSE Prelims GS I|2015|Q16': {
    answer: 'Rowlatt Satyagraha (1919) — Based on Sedition Committee recommendations (Sir Sidney Rowlatt); Gandhi utilized Home Rule League networks (Simon Commission came later in 1928!)',
    explanation: 'The Rowlatt Act permitted detention without trial; protests against it led directly to the Jallianwala Bagh massacre.',
  },
  'UPSC CSE Prelims GS I|2015|Q20': {
    answer: 'All three — Dadabhai Naoroji, G. Subramania Iyer, and R. C. Dutt — were early economic critics of British colonial rule',
    explanation: 'Together they documented the Drain of Wealth, deindustrialization, and excessive land revenue extraction.',
  },
  'UPSC CSE Prelims GS I|2015|Q39': {
    answer: 'Kosala and Magadha — Directly associated with the life of Gautama Buddha (Avanti & Gandhara were NOT)',
    explanation: 'Buddha attained Enlightenment in Magadha (Bodh Gaya) and spent the most monsoon retreats at Jetavana in Kosala (Shravasti).',
  },
  'UPSC CSE Prelims GS I|2015|Q41': {
    answer: 'Babur’s arrival (1526) established the Timurid dynasty in India (gunpowder & arch/dome were ALREADY present before Babur)',
    explanation: 'Only the Timurid dynasty establishment statement is true; gunpowder and true arches had arrived earlier under the Delhi Sultanate.',
  },
  'UPSC CSE Prelims GS I|2015|Q46': {
    answer: 'C. Rajagopalachari — Led the Salt March on the Tanjore coast (Tiruchirappalli to Vedaranyam, April 1930)',
    explanation: 'Rajaji led ~100 volunteers from Trichy to Vedaranyam to break the salt law in parallel with Gandhi’s Dandi March.',
    verifiedMcqAnswer: 'C. Rajagopalachari',
  },
  'UPSC CSE Prelims GS I|2015|Q47': {
    answer: 'Harihara I — Founded Vijayanagara (1336) on the south bank of Tungabhadra (a tributary of Krishna)',
    explanation: 'Guided by sage Vidyaranya, brothers Harihara I and Bukka Raya I founded the Sangama dynasty and Vijayanagara Empire.',
    verifiedMcqAnswer: 'Harihara I',
  },
  'UPSC CSE Prelims GS I|2015|Q48': {
    answer: 'Badruddin Tyabji was the first Muslim President of INC (1887, Madras) · Sarojini Naidu was the first INDIAN woman INC President (1925, Kanpur; Annie Besant was first woman overall in 1917)',
    explanation: 'Watch the distinction between First Woman President (Annie Besant, 1917) and First Indian Woman President (Sarojini Naidu, 1925).',
  },
  'TNPSC Group IV GS|2025|Q109': {
    answer: 'Chronology of Tamil Nadu Finance Ministers: V. R. Nedunchezhiyan → O. Panneerselvam → Palanivel Thiaga Rajan → Thangam Thennarasu',
    explanation: 'Tracks Tamil Nadu’s Finance Ministers across recent decades from Nedunchezhiyan (1980s–90s) through OPS (2011–21), PTR (2021–23), and Thangam Thennarasu (2023–present).',
  },
  'TNPSC Group IV GS|2025|Q116': {
    answer: 'Helena Blavatsky & Henry Steel Olcott founded the Theosophical Society (New York, 1875; Adyar HQ 1882) — Annie Besant statement is FALSE',
    explanation: 'Annie Besant joined later and became President in 1907; she was NOT one of the original 1875 founders.',
    trap: 'Claiming Annie Besant founded the Theosophical Society is a recurring TNPSC false statement.',
  },
  'TNPSC Group IV GS|2025|Q136': {
    answer: 'Chronology: P. V. Rajamannar (1969) → R. S. Sarkaria (1983) → M. N. Venkatachaliah (2000) → M. M. Punchhi (2007)',
    explanation: 'Key commissions examining Centre–State relations and the working of the Indian Constitution.',
  },
  'TNPSC Group IV GS|2025|Q177': {
    answer: 'Amoghavarsha I (Kavirajamarga) · Jinasena (Adipurana) · Gunabhadra (Mahapurana) · Banabhatta (Kadambari)',
    explanation: 'Classic Rashtrakuta & Vardhana literary pairings tested in TNPSC Group IV 2025.',
  },
  'TNPSC Group IV GS|2025|Q182': {
    answer: 'A. P. J. Abdul Kalam ↔ Vladimir Putin (2007) · Pranab Mukherjee ↔ Barack Obama (2015) · Ram Nath Kovind ↔ Cyril Ramaphosa (2019) · Droupadi Murmu ↔ Prabowo Subianto (2025)',
    explanation: 'Matches four Indian Presidents with their respective Republic Day Chief Guests.',
  },
  'TNPSC Group IV GS|2024|Q116': {
    answer: 'Chronology of Panchayati Raj Committees: Balwant Rai Mehta (1957) → Ashok Mehta (1977) → G. V. K. Rao (1985) → L. M. Singhvi (1986)',
    explanation: 'Balwant Rai (3-tier) → Ashok Mehta (2-tier) → G. V. K. Rao (District as planning unit) → L. M. Singhvi (constitutional recognition).',
  },
  'TNPSC Group IV GS|2022|Q101': {
    answer: 'Chronology of Madras Presidency CMs: A. Subbarayalu Reddiar (1920) → P. Subbarayan (1926) → B. Munuswamy Naidu (1930) → P. T. Rajan (1936) → C. Rajagopalachari (1937)',
    explanation: 'A. Subbarayalu Reddiar was the first Chief Minister of Madras Presidency after the 1920 Dyarchy elections.',
  },
  'TNPSC Group IV GS|2022|Q110': {
    answer: 'Chronology of Resistance Martyrs: Puli Thevar (1767) → Kuyili (1780) → Veerapandiya Kattabomman (1799) → Maruthu Brothers (1801)',
    explanation: 'Tracks Tamil Nadu’s anti-British Poligar resistance chronologically from Nerkattumseval to Sivagangai.',
  },
  'TNPSC Group IV GS|2022|Q113': {
    answer: 'S. R. Rao (Lothal) · R. S. Bisht (Dholavira/Banawali) · N. G. Majumdar (Chanhudaro) · Suraj Bhan (Mitathal)',
    explanation: 'High-yield Harappan site-to-excavator match.',
  },
  'TNPSC Group IV GS|2022|Q115': {
    answer: 'Periyar’s Journals Chronology: Kudi Arasu (1925) → Revolt (1928) → Puratchi (1933) → Pagutharivu (1934) → Viduthalai (1935)',
    explanation: 'Periyar launched Kudi Arasu alongside the Self-Respect Movement in 1925 and expanded across English and Tamil periodicals.',
  },
  'TNPSC Group IV GS|2022|Q118': {
    answer: 'National Economic Plans Chronology: M. Visvesvaraya Plan (1934) → Jawaharlal Nehru NPC (1938) → Gandhian Plan (1944)',
    explanation: 'Visvesvaraya published "Planned Economy for India" (1934), followed by INC’s National Planning Committee (1938) and S. N. Agarwal’s Gandhian Plan (1944).',
  },
  'TNPSC Group IV GS|2022|Q188': {
    answer: 'Varahamihira (Astronomer) · Kalidasa (Poet) · Amarasimha (Lexicographer) · Dhanvantari (Physician)',
    explanation: 'Four renowned scholars from Chandragupta II’s Gupta Navaratnas.',
  },
  'TNPSC Group IV GS|2014|Q142': {
    answer: 'David Wilkie (Painting) · Padma Subrahmanyam (Dance) · Abdul Waheed Khan (Music) · Auguste Rodin (Sculpture)',
    explanation: 'Matches each international/Indian master to their fine arts discipline.',
  },
  'TNPSC Group IV GS|2014|Q161': {
    answer: 'Prime Ministers Chronology: Jawaharlal Nehru (1947–64) → Lal Bahadur Shastri (1964–66) → Indira Gandhi (1966–77) → Morarji Desai (1977–79)',
    explanation: 'First four full-term Prime Ministers of independent India in chronological order.',
  },
  'TNPSC Group IV GS|2013|Q105': {
    answer: 'WWII Chronology: August Offer (1940) → C.R. Formula (1944) → Wavell Plan (1945) → Interim Government (1946)',
    explanation: 'Key constitutional negotiations from Linlithgow’s August Offer to Nehru’s Interim Government.',
  },
  'TNPSC Group IV GS|2013|Q106': {
    answer: 'Chronology: Nehru Report (1928) → Round Table Conferences (1930–32) → Individual Satyagraha (1940) → Attlee Announcement (Feb 1947)',
    explanation: 'Motilal Nehru chaired the 1928 Nehru Report; Clement Attlee announced British withdrawal by June 1948 in Feb 1947.',
  },
  'TNPSC Group IV GS|2013|Q143': {
    answer: 'R. K. Narayan (Malgudi Days) · Banabhatta (Harshacharita) · Kautilya (Arthashastra) · Dayananda Saraswati (Satyarth Prakash)',
    explanation: 'Classic Indian literature match across ancient, reform-era, and modern authors.',
  },
  'TNPSC Group IV GS|2013|Q189': {
    answer: 'Ashoka (Rock/Pillar Edicts) · Kharavela (Hathigumpha) · Samudragupta (Allahabad Pillar) · Rajendra Chola I (Tiruvalangadu / Thanjai)',
    explanation: 'Four cornerstone inscriptions spanning Mauryan, Kalinga, Gupta, and Imperial Chola eras.',
  },
  'TNPSC Group IV GS|2019|Q113': {
    answer: 'Bahadur Shah II (Delhi) · Begum Hazrat Mahal (Lucknow) · Rani Lakshmibai (Jhansi) · Tatya Tope (Kanpur / Gwalior)',
    explanation: 'Core regional leadership centres of the 1857 Revolt.',
  },
};

export function resolveQuestionStudyNote(params: {
  key: string;
  moduleId: SyllabusModuleId;
  whatToStudy: string;
  exam: string;
  year: number;
  figures: QuestionFigureEntry[];
  primaryAnswers: string[];
  distractors: string[];
  falseItems: string[];
}): { studyAnswer: string; studyExplanation: string; examTrapNote?: string; verifiedMcqAnswer?: string } {
  const curated = CURATED_QUESTION_NOTES[params.key];
  if (curated) {
    return {
      studyAnswer: curated.answer,
      studyExplanation: curated.explanation,
      examTrapNote: curated.trap,
      verifiedMcqAnswer: curated.verifiedMcqAnswer,
    };
  }

  const mod = SYLLABUS_MODULE_BY_ID[params.moduleId];
  const answerRoleItems = params.figures.filter((f) =>
    ['Answer', 'Reported answer', 'Tentative answer'].includes(f.role)
  );
  const correctMatchItems = params.figures.filter((f) =>
    ['Correct match', 'Correct statement', 'Matching item', 'Direct', 'Related study name'].includes(f.role)
  );
  const falseRoleItems = params.figures.filter((f) =>
    ['False pairing', 'False statement'].includes(f.role)
  );
  const stemItems = params.figures.filter((f) =>
    ['Named in stem', 'Named in prompt', 'Eponym', 'Named title', 'Named pact', 'Named policy', 'Era or movement cue', 'Text cue', 'Named in title'].includes(f.role)
  );

  let studyAnswer = '';
  if (answerRoleItems.length > 0) {
    studyAnswer = answerRoleItems.map((a) => a.name).join(', ');
  } else if (correctMatchItems.length > 0) {
    studyAnswer = correctMatchItems.map((c) => c.name).join(' · ');
  } else if (stemItems.length > 0) {
    studyAnswer = stemItems.map((s) => s.name).join(' · ');
  } else {
    studyAnswer = params.figures.map((f) => f.name).join(' · ');
  }

  // Strip trailing periods so explanations never produce double dots ("..")
  const cleanPrompt = params.whatToStudy.replace(/\.+$/, '').trim();
  const lowerStudy = cleanPrompt.toLowerCase();

  // Prioritize primary/answer figures over distractors when matching rich historical facts
  const targetFigures =
    answerRoleItems.length > 0
      ? answerRoleItems
      : correctMatchItems.length > 0
        ? correctMatchItems
        : params.figures;

  // 1) Search current module first, then all modules for an exact keyPoint mentioning the target figure
  const candidateLessons = [
    ...mod.lessons,
    ...SYLLABUS_MODULES.filter((m) => m.id !== mod.id).flatMap((m) => m.lessons),
  ];

  const promptKeywords = lowerStudy
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 4 && !['about', 'their', 'which', 'where', 'match', 'based', 'framed', 'paper', 'associated', 'identify'].includes(w));

  let relevantKeyPoint: string | undefined;
  let bestScore = 0;

  for (const lesson of candidateLessons) {
    for (const kp of lesson.keyPoints) {
      const lowerKp = kp.toLowerCase();
      let score = 0;
      for (const f of targetFigures) {
        if (lowerKp.includes(f.normalizedName.toLowerCase()) || lowerKp.includes(f.name.toLowerCase())) {
          score += 3;
        }
      }
      for (const kw of promptKeywords) {
        if (lowerKp.includes(kw)) score += 2;
      }
      if (score > bestScore && score >= 3) {
        bestScore = score;
        relevantKeyPoint = kp;
      }
    }
  }

  // 2) Check curated figure bios for target figure if no lesson keyPoint scored high enough
  const curatedBioFact =
    !relevantKeyPoint && targetFigures.length === 1
      ? CURATED_FIGURE_BIOS[targetFigures[0].normalizedName]?.keyFacts[0]
      : undefined;

  const matchingLesson = mod.lessons.find((l) =>
    targetFigures.some((f) =>
      l.keyPoints.some((kp) => kp.toLowerCase().includes(f.normalizedName.toLowerCase()))
    )
  );

  let studyExplanation = '';
  if (relevantKeyPoint) {
    studyExplanation = relevantKeyPoint;
  } else if (curatedBioFact) {
    studyExplanation = curatedBioFact;
  } else if (answerRoleItems.length > 0) {
    studyExplanation = `In ${params.exam} (${params.year}), "${studyAnswer}" is the verified exam key for: ${cleanPrompt}. Study this personality inside the ${mod.shortTitle} chapter for full chronology and institutional links.`;
  } else if (correctMatchItems.length > 0) {
    studyExplanation = `Core ${params.exam} (${params.year}) study focus: ${cleanPrompt}. Anchor figures directly tested: ${studyAnswer}. ${matchingLesson ? matchingLesson.examFocus : ''}`.trim();
  } else {
    studyExplanation = `Past-paper focus (${params.exam} ${params.year}): ${cleanPrompt}. Key reference figures in this prompt: ${studyAnswer}. ${matchingLesson ? matchingLesson.examFocus : ''}`.trim();
  }

  let examTrapNote: string | undefined;
  if (falseRoleItems.length > 0) {
    examTrapNote = `Exam Trap Alert: ${falseRoleItems.map((f) => `${f.name} (${f.role})`).join(', ')} appeared as a false statement or mismatched pairing in this paper — do not link them to the target fact.`;
  } else if (params.distractors.length > 0) {
    examTrapNote = `Common Distractors in this paper: ${params.distractors.join(', ')}. Know how each differs from ${studyAnswer}.`;
  }

  return {
    studyAnswer,
    studyExplanation,
    examTrapNote,
  };
}
