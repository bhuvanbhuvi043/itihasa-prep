import type { FigureBio, RawExamRow } from '../types/study';

export const FIGURE_ALIASES: Record<string, string> = {
  'c. rajagopalachari (rajaji)': 'C. Rajagopalachari',
  'alauddin khalji': 'Ala-ud-din Khalji',
  'aurobindo ghose': 'Aurobindo Ghosh',
  'muhammad bin tughluq': 'Muhammad bin Tughlaq',
  'surendranath banerjea': 'Surendranath Banerjee',
  'vinayak damodar savarkar': 'V. D. Savarkar',
  'pitti theagaraya chetty': 'P. Theagaraya Chetty',
  'swami dayanand': 'Dayananda Saraswati',
  'rajendra i': 'Rajendra Chola I',
  'cornwallis': 'Lord Cornwallis',
  'm. a. jinnah': 'Muhammad Ali Jinnah',
  'major bannerman': 'John Bannerman',
  'colonel heron': 'Alexander Heron',
  'h. s. olcott': 'Henry Steel Olcott',
  'taimur (timur)': 'Timur',
  'stafford cripps (option only)': 'Stafford Cripps',
  'harsha (period marker)': 'Harshavardhana',
  'harshavardhana (period marker)': 'Harshavardhana',
  'nawab salimullah': 'Khwaja Salimullah',
  'arthur wellesley (printed name)': 'Arthur Wellesley',
  'napoleon (adjectival reference)': 'Napoleon',
  'prataparudra ii': 'Prataparudra',
  'amoghavarsha': 'Amoghavarsha I',
};

export function normalizeFigureName(rawName: string): string {
  const trimmed = rawName.trim();
  const alias = FIGURE_ALIASES[trimmed.toLowerCase()];
  return alias ?? trimmed;
}

export const CURATED_FIGURE_BIOS: Record<string, FigureBio> = {
  'Mahatma Gandhi': {
    era: '1869 – 1948',
    roleTitle: 'Leader of the Indian National Movement',
    worksOrTitles: 'Hind Swaraj, My Experiments with Truth, Songs from Prison, Young India, Harijan',
    keyFacts: [
      'Led Champaran (1917), Ahmedabad & Kheda (1918), Rowlatt Satyagraha (1919), Non-Cooperation (1920–22), Civil Disobedience / Dandi March (1930), and Quit India (1942).',
      'Signed Gandhi–Irwin Pact (5 Mar 1931) and Poona Pact with Dr. Ambedkar (Sept 1932), after which he launched the Harijan uplift programme.',
      'Translated ancient Indian lyrics as "Songs from Prison" in Yeravada Jail (1930); declared sedition Section 124A the "prince among political sections" during his 1922 trial.',
    ],
    examTip: 'Highest-frequency figure in the entire corpus (49 appearances). Watch chronology of movements, Round Table Conference (attended ONLY the 2nd), and Gandhi–Irwin terms.',
  },
  'Periyar E. V. Ramasamy': {
    era: '1879 – 1973',
    roleTitle: 'Founder of the Self-Respect Movement & Dravidar Kazhagam',
    worksOrTitles: 'Journals: Kudi Arasu (1925), Revolt (1928), Puratchi (1933), Pagutharivu (1934), Viduthalai (1935)',
    keyFacts: [
      'Led Erode toddy-shop picketing and Vaikom Satyagraha (1924, earning the title "Vaikom Veerar").',
      'Exited Congress (1925) after Cheranmadevi Gurukulam controversy and Kanchipuram session; launched Self-Respect Movement (1925) and Self-Respect Marriages.',
      'Conferred the title "Periyar" at the Nov 1938 Women’s Conference (with T. Neelambikai Ammaiyar); transformed Justice Party into Dravidar Kazhagam at Salem (1944).',
    ],
    examTip: '2nd most tested figure (27 appearances across TNPSC & UPSC 2025). Memorize journal launch order and 1924/1925/1938/1944 dates.',
  },
  'Jawaharlal Nehru': {
    era: '1889 – 1964',
    roleTitle: 'First Prime Minister of Independent India',
    worksOrTitles: 'Glimpses of World History, The Discovery of India, Toward Freedom',
    keyFacts: [
      'Chaired National Planning Committee (1938) and Lahore INC Session (1929, Purna Swaraj).',
      'Reacted to Mahatma Gandhi’s assassination with "The light has gone out of our lives" (30 Jan 1948).',
      'As Prime Minister, introduced the 1st Constitutional Amendment (1951) adding the Ninth Schedule.',
    ],
    examTip: 'Nehru (NOT Indira Gandhi) was PM when the Ninth Schedule was added in 1951. Also remember Glimpses of World History.',
  },
  'Thiruvalluvar': {
    era: 'c. 1st c. BCE – 2nd c. CE',
    roleTitle: 'Author of the Tirukkural',
    worksOrTitles: 'Tirukkural (1,330 couplets: Aram, Porul, Inbam)',
    keyFacts: [
      'Porutpal defines 6 essential limbs of a state (Army, People, Wealth, Ministers, Allies, Forts) and a ruler’s duty to bear bitter criticism.',
      'Arattuppal identifies Humility (Panivu) and Sweet Speech (Insol) as true jewels, Truth (Vaimai) as inner purity, and Love (Anbu) as support for virtue.',
      'Official portrait created by K. R. Venugopala Sharma; gold coin featuring Thiruvalluvar issued by F. W. Ellis; praised by P. Sundaram Pillai.',
    ],
    examTip: '19 appearances in TNPSC! Map each Kural metaphor (Ooruni village pond = wise man’s wealth; fire-sleep = poverty; timely help > world).',
  },
  'B. R. Ambedkar': {
    era: '1891 – 1956',
    roleTitle: 'Chief Architect of the Indian Constitution & Social Reformer',
    worksOrTitles: 'The Problem of the Rupee (1923), Annihilation of Caste; Biography: "Ambedkar: A Life" by Shashi Tharoor',
    keyFacts: [
      'Born at Mhow (Madhya Pradesh); represented Depressed Classes at all three Round Table Conferences and signed the Poona Pact (1932).',
      'Chaired the Constituent Assembly Drafting Committee (appointed 29 Aug 1947); described Directive Principles of State Policy (DPSP) as "novel features".',
      'His economic thesis "The Problem of the Rupee" guided the Hilton Young Commission in conceptualizing the Reserve Bank of India.',
    ],
    examTip: 'Watch distractors: Ambedkar was NOT Provisional President of Constituent Assembly (Sachchidananda Sinha was) and did NOT publish Vital-Vidhvansak (Walangkar did).',
  },
  'Annie Besant': {
    era: '1847 – 1933',
    roleTitle: 'Theosophist, Home Rule Leader & First Woman INC President',
    worksOrTitles: 'New India, Commonweal; Central Hindu College (Banaras, 1898)',
    keyFacts: [
      'Propagated Theosophical ideas and Home Rule through "New India" and "Commonweal" from Adyar, Madras.',
      'Launched All-India Home Rule League in Madras (Sept 1916); famously stated "Better bullock carts and freedom than a train de luxe with subjection."',
      'Became President of the Theosophical Society (1907) and first woman President of INC (Calcutta, 1917).',
    ],
    examTip: 'Classic TNPSC trap: Annie Besant did NOT found the Theosophical Society (Blavatsky & Olcott founded it in NY, 1875) nor Bombay Home Rule League (Tilak did).',
  },
  'V. O. Chidambaram Pillai': {
    era: '1872 – 1936',
    roleTitle: 'Swadeshi Pioneer & Kappalottiya Tamilan',
    worksOrTitles: 'Swadeshi Steam Navigation Company (1906), Chekkilutha Chemmal',
    keyFacts: [
      'Launched Swadeshi Steam Navigation Company at Tuticorin (1906) with ships SS Gallia and SS Lavo to challenge the British India Steam Navigation Co.',
      'Led the 1908 Coral Mill workers’ strike alongside Subramania Siva.',
      'Sentenced to double life transportation (40 years) for sedition and forced to pull the oil press in Coimbatore jail.',
    ],
    examTip: '14 appearances! Focus on Swadeshi economic nationalism, Coral Mill strike, double life sentence, and his Ottapidaram/Tuticorin roots.',
  },
  'Subhas Chandra Bose': {
    era: '1897 – 1945',
    roleTitle: 'Founder of Forward Bloc & Supreme Commander of INA',
    worksOrTitles: 'The Indian Struggle; Title: Netaji; Birth Anniversary: Parakram Diwas (23 Jan, Cuttack)',
    keyFacts: [
      'Resigned as INC President after Tripuri (1939) and founded the Forward Bloc to unite radical anti-imperialist forces.',
      'Reorganized the Indian National Army (Azad Hind Fauj) in Southeast Asia and established the Provisional Government of Free India (1943).',
      'Shah Nawaz, Khosla, and Mukherjee Commissions inquired into his 1945 disappearance.',
    ],
    examTip: 'Compare Bose’s armed struggle & Forward Bloc with Gandhian nonviolence (UPSC Mains & TNPSC Group I 2026).',
  },
  'C. Rajagopalachari': {
    era: '1878 – 1972',
    roleTitle: 'Freedom Fighter, Premier of Madras & First Indian Governor-General',
    worksOrTitles: 'Rajaji, C.R. Formula (1944), Swatantra Party (1959)',
    keyFacts: [
      'Led the Vedaranyam Salt March on the Tanjore coast during Civil Disobedience (April 1930).',
      'Served as Premier of Madras Presidency (1937–39), proposed the C.R. Formula (1944), and became the first & last Indian Governor-General (1948–50).',
      'Founded the conservative free-market Swatantra Party (1959) and served on the Tamil Nadu Harijan Sevak Sangh executive committee.',
    ],
    examTip: 'Remember both names ("C. Rajagopalachari" & "Rajaji"): Vedaranyam Salt March, 1937 Madras CM, 1944 C.R. Formula, First Indian Governor-General, Swatantra Party.',
  },
  'Indira Gandhi': {
    era: '1917 – 1984',
    roleTitle: 'First Woman Prime Minister of India',
    worksOrTitles: '20-Point Programme (1975), 42nd Constitutional Amendment (1976)',
    keyFacts: [
      'Served as Prime Minister 1966–77 and 1980–84; nationalized 14 banks (1969) and coal mines (1971–73).',
      '42nd Amendment Act ("Mini-Constitution", 1976) and 20-Point Programme (1975) were enacted during her premiership.',
      'Indira Gandhi Prize for Peace, Disarmament and Development (2013 awardee: Angela Merkel).',
    ],
    examTip: 'Indira Gandhi = 42nd Amendment (1976), NOT Ninth Schedule (Jawaharlal Nehru, 1951).',
  },
  'Ashoka': {
    era: 'r. 268 – 232 BCE',
    roleTitle: 'Mauryan Emperor & Patron of Dhamma',
    worksOrTitles: 'Major & Minor Rock Edicts, Pillar Edicts, Devanampiya Piyadassi',
    keyFacts: [
      'Inscriptions first deciphered by James Prinsep in 1837; portrait inscribed "Ranyo Ashoka" found at Kanaganahalli (Karnataka).',
      'Major Rock Edict II names Cholas, Pandyas, Satyaputras (Adiyaman), and Keralaputras; Rock Edict XII advises respect for all sects.',
      'Appointed Rajukas, Pradeshikas, Yuktas, and Dhamma Mahamatras to administer justice and Dhamma.',
    ],
    examTip: 'Always pair Rock Edict sites cleanly: Dhauli & Jaugada (Odisha), Erragudi (AP), Kalsi (Uttarakhand), Girnar (Gujarat).',
  },
  'Subramania Bharati': {
    era: '1882 – 1921',
    roleTitle: 'Mahakavi & Nationalist Journalist of Tamil Nadu',
    worksOrTitles: 'Papers: India, Vijaya, Chakravarthini; Poetry: Panchali Sabatham, Kannan Pattu, Kuyil Pattu',
    keyFacts: [
      'Sub-editor of Swadesamitran (under G. Subramania Iyer) and editor of revolutionary Tamil weekly "India" (published from Madras, later Pondicherry).',
      'Born at Ettayapuram; lived in exile in Pondicherry (1908–18) with Aurobindo and V. V. S. Aiyar.',
      'Wrote fiery patriotic, anti-caste, and women’s liberation poetry central to Tamil Renaissance.',
    ],
    examTip: 'Watch TNPSC false pairings: G. Subramania Iyer (NOT Bharati) founded The Hindu; Subramania Siva (NOT Bharati) gave the Russo-Japanese War quote.',
  },
  'Akbar': {
    era: 'r. 1556 – 1605',
    roleTitle: 'Mughal Emperor of Religious Synthesis',
    worksOrTitles: 'Sulh-i-Kul, Ibadat Khana (1575), Din-i-Ilahi (1582)',
    keyFacts: [
      'Ascended throne at age 13 under regent/guardian Bairam Khan; abolished Jizya (1564) and pilgrimage tax.',
      'Under Akbar’s patronage, Nizamuddin Panipati translated the Sanskrit Yogavasistha into Persian.',
      'Patronized Mian Tansen, Abul Fazl (Akbarnama / Ain-i-Akbari), and Mansabdari & Zabti (Todar Mal) systems.',
    ],
    examTip: 'Akbar did NOT introduce portrait albums (Jahangir did) and was NOT contemporary with Nimbarka or Guru Tegh Bahadur’s execution (Aurangzeb).',
  },
  'Veerapandiya Kattabomman': {
    era: '1760 – 1799',
    roleTitle: 'Palayakkarar of Panchalankurichi',
    worksOrTitles: 'Poligar Resistance Hero (1799)',
    keyFacts: [
      'Confronted Ramnad Collector W. C. Jackson in 1798 over tax arrears; later faced Major John Bannerman’s siege of Panchalankurichi.',
      'Minister Sivasubramanianar was executed at Nagalapuram; Kattabomman was betrayed by Pudukkottai ruler and hanged at Kayathar on 16 October 1799.',
      'Younger brother Oomaithurai (original name Kumaraswamy) continued the struggle with the Maruthu Brothers.',
    ],
    examTip: '9 appearances! Know exact roles: Jackson (Ramnad confrontation), Bannerman (execution at Kayathar), Sivasubramanianar (Nagalapuram).',
  },
  'Bal Gangadhar Tilak': {
    era: '1856 – 1920',
    roleTitle: 'Lokmanya & Leader of Extremist Nationalism',
    worksOrTitles: 'Kesari (Marathi), Mahratta (English), Gita Rahasya, Arctic Home in the Vedas',
    keyFacts: [
      'Founded the first Home Rule League in Bombay Presidency / Poona in April 1916 (before Annie Besant’s Madras League).',
      'Part of the Lal-Bal-Pal trio; declared "Swaraj is my birthright and I shall have it."',
      'Revived Ganapati and Shivaji festivals to mobilize mass patriotism.',
    ],
    examTip: 'Bombay/Poona Home Rule League = Tilak (April 1916); Madras/Adyar Home Rule League = Annie Besant (Sept 1916).',
  },
  'Muthulakshmi Reddy': {
    era: '1886 – 1968',
    roleTitle: 'First Woman Doctor, Legislator & Social Reformer of Tamil Nadu',
    worksOrTitles: 'Devadasi Abolition Bill (1930), Avvai Illam (1930), Adyar Cancer Institute (1954)',
    keyFacts: [
      'Recognized in TNPSC keys as Tamil Nadu’s first woman medical graduate (1912) and first woman member/Deputy President of Madras Legislative Council (1926).',
      'Introduced the bill to abolish the dedication of women to temples (Devadasi system) in 1930.',
      'Established Avvai Illam home for destitute girls (1930) and co-founded the Adyar Cancer Institute (1954).',
    ],
    examTip: '8 TNPSC appearances! Always pair Avvai Illam, Adyar Cancer Institute, and the 1930 Legislative Bill with Muthulakshmi Reddy.',
  },
  'K. Kamaraj': {
    era: '1903 – 1975',
    roleTitle: 'Freedom Fighter, Chief Minister of Madras State & Kingmaker',
    worksOrTitles: 'Karmaveerar, Mid-day Meal Scheme, Kamaraj Plan (1963)',
    keyFacts: [
      'Arrested in the 1933 Srivilliputhur bomb conspiracy case during the freedom struggle.',
      'Served continuously for 9 years as Chief Minister of Tamil Nadu (1954–1963), expanding rural primary schools and free mid-day meals.',
      'Proposed the Kamaraj Plan (1963) for senior leaders to step down and strengthen party work.',
    ],
    examTip: 'Remember: 9 years as Chief Minister (1954–63) and arrest in the Srivilliputhur case.',
  },
  'Bhagat Singh': {
    era: '1907 – 1931',
    roleTitle: 'Revolutionary Socialist & HSRA Ideologue',
    worksOrTitles: 'Why I Am an Atheist (1930), Naujawan Bharat Sabha (1926)',
    keyFacts: [
      'Founded Naujawan Bharat Sabha in Lahore (1926) and co-led Hindustan Socialist Republican Association (HSRA).',
      'Threw non-lethal bombs in the Central Legislative Assembly with Batukeshwar Dutt on 8 April 1929 against the Public Safety & Trade Disputes Bills.',
      'Executed on 23 March 1931 with Rajguru and Sukhdev (Gandhi–Irwin Pact did NOT commute his sentence).',
    ],
    examTip: '6 appearances: Naujawan Bharat Sabha, 1929 Assembly protest with Batukeshwar Dutt, and "Why I Am an Atheist".',
  },
  'C. N. Annadurai': {
    era: '1909 – 1969',
    roleTitle: 'Arignar Anna, Founder of DMK & Chief Minister of Tamil Nadu',
    worksOrTitles: 'Vaimaiye Vellum, Renamed Madras State to Tamil Nadu (1969)',
    keyFacts: [
      'Key orator of Self-Respect / DK (participated in 1948 Erode conference), founded DMK in 1949.',
      'Became Chief Minister in 1967; legalized Self-Respect marriages, adopted Two-Language Policy, and rendered national motto into Tamil as "Vaimaiye Vellum".',
      'Officially renamed Madras State as Tamil Nadu on 14 January 1969.',
    ],
    examTip: 'Remember 1967 Self-Respect Marriage Act, "Vaimaiye Vellum", and 14 Jan 1969 Tamil Nadu renaming.',
  },
  'G. Subramania Iyer': {
    era: '1855 – 1916',
    roleTitle: 'Journalist, Economic Critic & Co-founder of The Hindu',
    worksOrTitles: 'The Hindu (1878), Swadesamitran (1882)',
    keyFacts: [
      'Co-founded The Hindu (1878) and launched Tamil daily Swadesamitran (1882), mentoring Subramania Bharati.',
      'Moved the very first resolution at the inaugural Indian National Congress session (1885).',
      'Recognized alongside Dadabhai Naoroji and R. C. Dutt as one of the earliest economic critics of British colonial rule (UPSC 2015).',
    ],
    examTip: '6 appearances across TNPSC & UPSC! Both The Hindu & Swadesamitran belong to G. Subramania Iyer.',
  },
  'Krishnadevaraya': {
    era: 'r. 1509 – 1529',
    roleTitle: 'Emperor of Vijayanagara (Tuluva Dynasty)',
    worksOrTitles: 'Amuktamalyada (Telugu), Jambavati Kalyanam (Sanskrit), Andhra Bhoja',
    keyFacts: [
      'Authored Amuktamalyada and patronized the Ashtadiggajas (eight Telugu poets including Allasani Peddana).',
      'Permitted Portuguese governor Albuquerque to build a fort at Bhatkal (1510) in exchange for Arabian horses.',
      'Reformed Vijayanagara taxation: land tax varied by soil fertility, and private workshop owners paid an industrial tax.',
    ],
    examTip: 'Do not confuse Krishnadevaraya (Bhatkal fort, Amuktamalyada) with Devaraya I (Tungabhadra dam/canal).',
  },
  'Puli Thevar': {
    era: '1715 – 1767',
    roleTitle: 'Palayakkarar of Nerkattumseval & First Anti-British Rebel in TN',
    worksOrTitles: 'Western Palayam Confederacy (Nerkattumseval, Vasudevanallur, Panayur)',
    keyFacts: [
      'First Tamil ruler to defy British East India Company kist collection and defeat Colonel Alexander Heron (1755).',
      'Commander Ondiveeran served under him; Sivagiri remained outside Puli Thevar’s confederacy.',
      'Fought Yusuf Khan (1761); Nerkattumseval was finally captured by Colonel Donald Campbell in 1767.',
    ],
    examTip: 'Earliest Palayakkarar martyr (1767). Always link Nerkattumseval, Ondiveeran, and Colonel Campbell to Puli Thevar.',
  },
  'Rabindranath Tagore': {
    era: '1861 – 1941',
    roleTitle: 'Gurudev, Nobel Laureate & Nationalist Visionary',
    worksOrTitles: 'Gitanjali, Jana Gana Mana (translated at Madanapalle, 1919), Visva-Bharati',
    keyFacts: [
      'Popularized the Raksha Bandhan solidarity protest during the 1905 Partition of Bengal.',
      'Translated Jana Gana Mana from Bengali to English ("The Morning Song of India") at Besant Theosophical College, Madanapalle in 1919 (UPSC 2021).',
      'Renounced his British Knighthood in May 1919 to protest the Jallianwala Bagh massacre.',
    ],
    examTip: 'Remember all three anchors: 1905 Raksha Bandhan, 1919 Madanapalle translation, 1919 Knighthood renunciation.',
  },
  'Ramalinga Adigal': {
    era: '1823 – 1874',
    roleTitle: 'Vallalar — Saint-Reformer of Tamil Nadu',
    worksOrTitles: 'Thiruvarutpa, Samarasa Suddha Sanmarga Sangam (1865), Sathya Dharma Salai (1867)',
    keyFacts: [
      'Preached universal compassion (Jeeva Karunyam) and rejected caste, sectarianism, and animal sacrifice.',
      'Founded Sathya Dharma Salai free kitchen at Vadalur (1867) where the hearth still burns continuously, and Sathya Gnana Sabha (1872).',
      'Devotional songs compiled as Thiruvarutpa ("Songs of Divine Grace").',
    ],
    examTip: 'Frequently matched with Thiruvarutpa, Jeeva Karunyam, Vadalur, and Samarasa Suddha Sanmarga Sangam.',
  },
  'Samudragupta': {
    era: 'r. 335 – 375 CE',
    roleTitle: 'Gupta Emperor ("Napoleon of India")',
    worksOrTitles: 'Allahabad Pillar Inscription (Prayaga Prashasti by Harisena), Kaviraja',
    keyFacts: [
      'Court poet Harisena inscribed Samudragupta’s conquests of Aryavarta (north) and Dakshinapatha (south) on the Allahabad Pillar.',
      'Performed Ashvamedha sacrifice and issued gold coins depicting him playing the Veena.',
    ],
    examTip: 'Samudragupta = Allahabad Pillar Inscription; his grandson Kumaragupta I founded Nalanda.',
  },
  'Dayananda Saraswati': {
    era: '1824 – 1883',
    roleTitle: 'Founder of Arya Samaj',
    worksOrTitles: 'Satyarth Prakash, "Go Back to the Vedas", Martin Luther of Hinduism',
    keyFacts: [
      'Founded Arya Samaj in Bombay in 1875 (later shifted HQ to Lahore); championed Vedic monotheism, widow remarriage, and girls’ education.',
      'Authored Satyarth Prakash ("Light of Truth") and launched the Shuddhi movement.',
    ],
    examTip: 'Matched consistently with Arya Samaj, Satyarth Prakash, and honorific "Martin Luther of Hinduism".',
  },
  'Jyotirao Phule': {
    era: '1827 – 1890',
    roleTitle: 'Anti-Caste Reformer & Founder of Satyashodhak Samaj',
    worksOrTitles: 'Gulamgiri (1873), Satyashodhak Samaj (1873), Sarvajanik Satyadharma',
    keyFacts: [
      'Founded Satyashodhak Samaj (Truth-Seekers’ Society) in Pune in 1873 to challenge caste hierarchy.',
      'Authored Gulamgiri (dedicated to American abolitionists) and opened India’s first girls’ school (1848) with Savitribai Phule.',
    ],
    examTip: 'UPSC Mains 2025 & TNPSC regular: Satyashodhak Samaj + Gulamgiri (NOT Vital-Vidhvansak, which was Gopal Baba Walangkar).',
  },
  'Moovalur Ramamirtham': {
    era: '1883 – 1962',
    roleTitle: 'Anti-Devadasi Reformer & Freedom Fighter',
    worksOrTitles: 'Dasigal Mosavalai (novel), Campaign against Devadasi System',
    keyFacts: [
      'Born at Baloor / Moovalur (Mayiladuthurai / Thiruvarur region — tested in TNPSC Group IIIA 2023).',
      'Led grassroots agitation supporting Dr. Muthulakshmi Reddy’s legislation to abolish the Devadasi system.',
      'Participated in Self-Respect Movement and anti-Hindi agitation; Tamil Nadu’s Marriage Assistance / Higher Education scheme is named in her honour.',
    ],
    examTip: 'Remember: Grassroots campaigner against Devadasi system & author of Dasigal Mosavalai.',
  },
  'Shivaji': {
    era: '1627/1630 – 1680',
    roleTitle: 'Chhatrapati & Founder of the Maratha Empire',
    worksOrTitles: 'Birthplace: Shivneri · Mentor: Dadaji Kondadev · Coronation: Raigad (1674)',
    keyFacts: [
      'Born at Shivneri Fort; tutored and guarded by Dadaji Kondadev and mother Jijabai.',
      'Sacked Surat twice (1664, 1670); crowned Chhatrapati at Raigad Fort in June 1674.',
      'Administered Maratha Swarajya via the Ashtapradhan council and Chauth / Sardeshmukhi revenues.',
    ],
    examTip: 'All 3 TNPSC facts recur: Birthplace = Shivneri, Coronation = Raigad (1674), Mentor = Dadaji Kondadev.',
  },
  'Sher Shah Suri': {
    era: 'r. 1540 – 1545',
    roleTitle: 'Founder of the Sur Empire',
    worksOrTitles: 'Original Name: Farid · Silver Rupiya · Grand Trunk Road',
    keyFacts: [
      'Original name was Farid Khan; defeated Humayun at Chausa (1539) and Kannauj (1540).',
      'Introduced the standardized silver coin "Rupiya" (basis of modern Indian currency), Patta & Kabuliyat land records, and sarais along the Grand Trunk Road.',
    ],
    examTip: 'Two guaranteed TNPSC Group IV points: Original name = Farid; introduced silver Rupiya.',
  },
  'Sir Syed Ahmad Khan': {
    era: '1817 – 1898',
    roleTitle: 'Founder of the Aligarh Movement',
    worksOrTitles: 'Muhammadan Anglo-Oriental College (Aligarh, 1875), Tahzib-ul-Akhlaq',
    keyFacts: [
      'Established Scientific Society (1864) and MAO College at Aligarh (1875), which became Aligarh Muslim University (1920).',
      'Promoted modern Western scientific education among Indian Muslims and wrote Causes of the Indian Revolt (Asbab-e-Baghawat-e-Hind).',
    ],
    examTip: 'Aligarh Movement & MAO College = Sir Syed Ahmad Khan (not Nawab Abdul Latif, who founded Muhammadan Literary Society in Calcutta).',
  },
  'Raja Ram Mohan Roy': {
    era: '1772 – 1833',
    roleTitle: 'Father of Modern India & Founder of Brahmo Samaj',
    worksOrTitles: 'Brahmo Samaj (1828), Atmiya Sabha (1815), Sambad Kaumudi, Mirat-ul-Akbar',
    keyFacts: [
      'Founded Brahmo Samaj (1828) advocating monotheism, rationalism, modern science, and gender equality; campaigned for abolition of Sati (1829).',
      'Respected Eastern philosophical roots (Upanishads) while embracing Western scientific rationalism (UPSC 2025 Q11).',
    ],
    examTip: 'Recognize his synthesis of Eastern philosophy + Western science and his founding of Brahmo Samaj (1828).',
  },
  'Sardar Vallabhbhai Patel': {
    era: '1875 – 1950',
    roleTitle: 'Iron Man of India & First Deputy Prime Minister',
    worksOrTitles: 'Bardoli Satyagraha (1928), Karachi INC President (1931), Integration of Princely States',
    keyFacts: [
      'Presided over the historic 1931 Karachi Session of the Indian National Congress (adopted Fundamental Rights & National Economic Programme resolutions).',
      'As Home Minister & States Minister, integrated over 560 princely states into the Indian Union (1947–49).',
    ],
    examTip: '1931 Karachi INC President = Sardar Vallabhbhai Patel (often tested with Nehru & Azad as distractors).',
  },
  'Lord Curzon': {
    era: 'Viceroy 1899 – 1905',
    roleTitle: 'British Viceroy of India',
    worksOrTitles: 'Partition of Bengal (1905), Pusa Agricultural Research Institute (1905), Ancient Monuments Act (1904)',
    keyFacts: [
      'Ordered the Partition of Bengal (16 Oct 1905), sparking the Swadeshi & Boycott Movement.',
      'Established India’s first Imperial Agricultural Research Institute at Pusa (Bihar, 1905) and passed the Indian Universities Act (1904).',
    ],
    examTip: 'Both 1905 Bengal Partition and Pusa Agricultural Research Centre belong to Lord Curzon.',
  },
  'Lord Cornwallis': {
    era: 'Gov-Gen 1786 – 1793',
    roleTitle: 'Governor-General of Bengal',
    worksOrTitles: 'Permanent Settlement (1793), Cornwallis Code, Civil Services Father',
    keyFacts: [
      'Introduced the 1793 Permanent Settlement in Bengal, Bihar, and Odisha recognizing zamindars as hereditary landowners under strict Sunset Law rules.',
      'Separated revenue collection from judicial administration under the Cornwallis Code.',
    ],
    examTip: 'Cornwallis = Permanent Settlement (1793), NOT Ryotwari Settlement (Read & Munro).',
  },
  'Lord Wellesley': {
    era: 'Gov-Gen 1798 – 1805',
    roleTitle: 'Governor-General of Bengal',
    worksOrTitles: 'Subsidiary Alliance (1798), Fort William College (1800)',
    keyFacts: [
      'Introduced Subsidiary Alliance to keep British troops funded by Indian rulers, counter Napoleonic/French influence, and establish British paramountcy.',
      'Founded Fort William College at Calcutta (1800) to train British civil servants in Indian languages and administration.',
    ],
    examTip: 'Subsidiary Alliance did NOT directly secure fixed land income for the Company (UPSC 2018 trap).',
  },
  'Lord Dalhousie': {
    era: 'Gov-Gen 1848 – 1856',
    roleTitle: 'Governor-General of India',
    worksOrTitles: 'Doctrine of Lapse, Indian Railways (1853), Telegraph, PWD',
    keyFacts: [
      'Built modern communications infrastructure: first railway (Bombay–Thane, 1853), electric telegraph, uniform postage, and Public Works Department.',
      'Annexed Satara, Sambalpur, Jhansi, Nagpur via Doctrine of Lapse and Awadh on grounds of misgovernance (1856), fueling the 1857 Revolt.',
    ],
    examTip: 'Key UPSC Mains theme: evaluate Dalhousie’s dual legacy of modern infrastructure and aggressive annexations.',
  },
  'Parantaka I': {
    era: 'r. 907 – 955 CE',
    roleTitle: 'Imperial Chola Ruler',
    worksOrTitles: 'Madurai Kondan, Chidambaram Gold Roof, Uttaramerur Inscriptions',
    keyFacts: [
      'Captured Madurai from the Pandyas earning the title "Madurai Kondan".',
      'Covered the roof of the Chidambaram Nataraja temple (Ponnambalam) with gold.',
      'Issued the famous Uttaramerur inscriptions detailing Kudavolai village-assembly elections.',
    ],
    examTip: 'Both "Madurai Kondan" and Chidambaram gold roof are Parantaka I (NOT Rajaraja I or Aditya I).',
  },
  'Rajaraja Chola I': {
    era: 'r. 985 – 1014 CE',
    roleTitle: 'Greatest Imperial Chola Monarch',
    worksOrTitles: 'Brihadeeswarar (Big) Temple at Thanjavur (1010 CE), Mummudi Chola',
    keyFacts: [
      'Constructed the UNESCO World Heritage Brihadeeswarar Temple (Big Temple) at Thanjavur.',
      'Patronized Nambiyandar Nambi to recover and compile the Saiva Tirumurai.',
    ],
    examTip: 'Big Temple = Rajaraja I; Tirumurai compiler = Nambiyandar Nambi; Srivijaya naval campaign = Rajendra I.',
  },
  'Rajendra Chola I': {
    era: 'r. 1014 – 1044 CE',
    roleTitle: 'Imperial Chola Conqueror (Gangaikondan & Kadaram Kondan)',
    worksOrTitles: 'Gangaikonda Cholapuram, 1025 CE Srivijaya Naval Expedition',
    keyFacts: [
      'Led the famous overseas Chola naval campaign against the Srivijaya Empire in Southeast Asia (1025 CE — UPSC 2025 Q16!).',
      'Marched to the Ganga and founded the capital Gangaikonda Cholapuram.',
    ],
    examTip: 'Indian ruler who campaigned against Srivijaya = Rajendra Chola I.',
  },
  'Mahendravarman I': {
    era: 'r. 600 – 630 CE',
    roleTitle: 'Pallava King, Playwright & Architect',
    worksOrTitles: 'Son of Simhavishnu · Titles: Mattavilasa, Vichitrachitta, Chitrakarapuli',
    keyFacts: [
      'Son and successor of Simhavishnu; pioneered Dravidian rock-cut cave temples (Mandagapattu inscription).',
      'Authored Sanskrit farce Mattavilasa Prahasana and associated with the Kudumiyanmalai music inscription (guru Rudracharya).',
    ],
    examTip: 'Watch UPSC 2025 Q14 (Pallava ruler with three titles = Mahendravarman I) & TNPSC 2019 (Son of Simhavishnu).',
  },
  'Velu Nachiyar': {
    era: '1730 – 1796',
    roleTitle: 'Queen of Sivagangai & First Indian Queen to Fight the British',
    worksOrTitles: 'Allies: Gopala Nayak, Hyder Ali, Maruthu Brothers, Kuyili',
    keyFacts: [
      'Daughter of Chellamuthu Sethupathi of Ramnad and wife of Muthu Vaduganatha Thevar of Sivagangai.',
      'Protected by Gopala Nayak of Virupakshi, aided by Hyder Ali’s cavalry and Kuyili’s supreme sacrifice to recapture Sivagangai in 1780.',
    ],
    examTip: 'Verify every ally carefully: Gopala Nayak, Hyder Ali, Maruthu Brothers, and Kuyili.',
  },
  'Maruthu Brothers': {
    era: 'd. 24 Oct 1801',
    roleTitle: 'Periya & Chinna Maruthu — Leaders of the 1801 South Indian Rebellion',
    worksOrTitles: 'Tiruchirappalli Proclamation (June 1801), Sivagangai & Kalaiyar Koil',
    keyFacts: [
      'Sheltered Oomaithurai (Kumaraswamy) after Kattabomman’s fall and formed the South Indian Confederacy.',
      'Issued the Tiruchirappalli Proclamation (1801) appealing to all castes and regions against British rule; hanged at Tirupathur Fort (24 Oct 1801).',
    ],
    examTip: 'Forts/Sites: Sivagangai & Kalaiyar Koil strongholds; executed at Tirupathur Fort (1801).',
  },
  'Dheeran Chinnamalai': {
    era: '1756 – 1805',
    roleTitle: 'Kongu Nadu Resistance Commander (Theerthagiri)',
    worksOrTitles: 'Odanilai Fort, Sankagiri Fort (31 July 1805), Allied with Tipu Sultan',
    keyFacts: [
      'Allied with Tipu Sultan against the East India Company; built Odanilai Fort and won guerrilla battles at Cauvery, Odanilai, and Arachalur.',
      'Betrayed by his cook Nallappan and hanged at Sankagiri Fort on 31 July 1805.',
    ],
    examTip: 'Always pair Dheeran Chinnamalai with Kongu Nadu, Odanilai, Tipu Sultan, and Sankagiri Fort.',
  },
  'Rettaimalai Srinivasan': {
    era: '1859 – 1945',
    roleTitle: 'Thatha — Pioneer of Adi Dravida Movement',
    worksOrTitles: 'Adi Dravida Mahajana Sabha (1893), Paraiyan, Rao Sahib / Rao Bahadur / Diwan Bahadur',
    keyFacts: [
      'Founded the Adi Dravida Mahajana Sabha in 1893 and published the newspaper "Paraiyan".',
      'Recipient of Rao Sahib (1926), Rao Bahadur (1930), and Diwan Bahadur (1936) honours; attended Round Table Conferences alongside Dr. Ambedkar.',
    ],
    examTip: 'Rao Sahib + Rao Bahadur + Diwan Bahadur honour trio = Rettaimalai Srinivasan (TNPSC 2024 Q124).',
  },
  'Iyothee Thass': {
    era: '1845 – 1914',
    roleTitle: 'Tamil Anti-Caste Philosopher & Buddhist Revivalist',
    worksOrTitles: 'Dravida Mahajana Sabha (1891, Nilgiris), Oru Paisa Tamizhan (1907)',
    keyFacts: [
      'Convened the first Dravida Mahajana Sabha conference in the Nilgiris (1891).',
      'Published the Tamil weekly "Oru Paisa Tamizhan" (later "Tamizhan") and pioneered Sakya Buddhist Society in Madras.',
    ],
    examTip: 'Distinguish Dravida Mahajana Sabha (Iyothee Thass, 1891) from Adi Dravida Mahajana Sabha (Rettaimalai Srinivasan, 1893).',
  },
  'M. Singaravelar': {
    era: '1860 – 1946',
    roleTitle: 'First Communist of South India & Labour Pioneer',
    worksOrTitles: 'Thozhilalan (Tamil labour weekly), First May Day in India (Madras, 1923)',
    keyFacts: [
      'Published the Tamil labour newspaper "Thozhilalan" (Worker) to educate and organize Madras workers.',
      'Organized India’s very first May Day celebration at Marina Beach, Madras on 1 May 1923 and collaborated with Periyar’s Self-Respect socialist phase.',
    ],
    examTip: 'Publisher of Tamil paper "Thozhilalan" = M. Singaravelar (TNPSC Group IV 2024 Q175).',
  },
  'Subramania Siva': {
    era: '1884 – 1925',
    roleTitle: 'Tamil Nadu Swadeshi Orator & Revolutionary',
    worksOrTitles: 'Tuticorin Coral Mill Strike (1908), Bharatamata Ashram (Papparapatti), Gnanabhanu',
    keyFacts: [
      'Partnered with V. O. Chidambaram Pillai in the 1908 Tuticorin Coral Mill workers’ strike and Swadeshi speeches.',
      'Cited Japan’s victory in the Russo-Japanese War (1905) to argue that Asian nations could achieve Swaraj (TNPSC Group I 2025 Q84).',
    ],
    examTip: 'Linked with Tuticorin strike, Papparapatti Bharatamata Ashram, and the Russo-Japanese War Swaraj quote.',
  },
  'Rukmini Lakshmipathi': {
    era: '1892 – 1951',
    roleTitle: 'First Woman Salt Satyagraha Prisoner & First Woman Minister of Madras',
    worksOrTitles: 'Vedaranyam Salt Satyagraha (1930)',
    keyFacts: [
      'First woman penalized and imprisoned in Tamil Nadu for defying British salt laws during the 1930 Vedaranyam Civil Disobedience campaign.',
      'Later became the first woman Minister in the Madras Presidency cabinet (1946).',
    ],
    examTip: 'Remember: Woman penalized for defying salt laws in Tamil Nadu = Rukmini Lakshmipathi (Group II 2022 & IIIA 2023).',
  },
  'Gazulu Lakshminarasu Chetty': {
    era: '1806 – 1868',
    roleTitle: 'Founder of the Madras Native Association (1852)',
    worksOrTitles: 'Madras Native Association (1852), The Crescent (newspaper)',
    keyFacts: [
      'Founded Madras Native Association (1852) — the first political association in South India — to petition the British Parliament against EIC revenue torture.',
      'Published "The Crescent" to voice Indian civic grievances.',
    ],
    examTip: 'Appears in UPSC 2017, TNPSC Group I 2022, and Group II 2026: always pair with Madras Native Association (1852).',
  },
  'Chittaranjan Das': {
    era: '1870 – 1925',
    roleTitle: 'Deshbandhu — Barrister & Co-founder of Swaraj Party',
    worksOrTitles: 'Alipore Bomb Case Defence (1908), Swaraj Party (1923)',
    keyFacts: [
      'Successfully defended Aurobindo Ghosh in the Alipore Bomb Conspiracy Case (1908–09).',
      'Co-founded the Swaraj Party (1923) with Motilal Nehru to contest legislative councils after Non-Cooperation was suspended.',
    ],
    examTip: 'Alipore Bomb Case defence lawyer = Chittaranjan Das (TNPSC 2024 Q123); Swaraj Party co-founder with Motilal Nehru.',
  },
  'Dadabhai Naoroji': {
    era: '1825 – 1917',
    roleTitle: 'Grand Old Man of India & Drain Theory Economist',
    worksOrTitles: 'Poverty and Un-British Rule in India (1901)',
    keyFacts: [
      'Authored "Poverty and Un-British Rule in India", formulating the Drain of Wealth theory.',
      'First Indian elected to the British House of Commons (1892) and presided over 3 INC sessions (1886, 1893, 1906 — Calcutta Swaraj resolution).',
    ],
    examTip: 'Author of Poverty and Un-British Rule in India = Dadabhai Naoroji.',
  },
  'Alexander Cunningham': {
    era: '1814 – 1893',
    roleTitle: 'First Surveyor of the Archaeological Survey of India',
    worksOrTitles: 'Father of Indian Archaeology · ASI Founded (1861)',
    keyFacts: [
      'Appointed first Archaeological Surveyor of India in 1861 and later first Director-General of ASI (1871).',
      'Conducted systematic surveys of Sarnath, Sanchi, Bharhut, and early Harappan seals.',
    ],
    examTip: 'First surveyor of ASI = Alexander Cunningham (NOT John Marshall or Charles Masson).',
  },
  'James Prinsep': {
    era: '1799 – 1840',
    roleTitle: 'Epigraphist & Secretary of Asiatic Society of Bengal',
    worksOrTitles: 'Decipherment of Ashokan Brahmi & Kharosthi Edicts (1837)',
    keyFacts: [
      'First scholar to decipher Ashoka’s Brahmi and Kharosthi scripts (1837), identifying "Devanampiya Piyadassi" with Emperor Ashoka.',
    ],
    examTip: 'Deciphered Ashokan edicts = James Prinsep (UPSC 2016 Q39).',
  },
  'P. Sundaram Pillai': {
    era: '1855 – 1897',
    roleTitle: 'Manonmaniam Sundaranar — Tamil Scholar & Dramatist',
    worksOrTitles: 'Manonmaniam (1891, Tamil Thai Vazhthu), Praise for Tirukkural',
    keyFacts: [
      'Authored the landmark verse drama "Manonmaniam" (1891), whose invocation "Neerarum Kadaludutha" became Tamil Nadu’s state anthem.',
      'Wrote the celebrated praise of Thiruvalluvar and the universal glory of Tirukkural.',
    ],
    examTip: 'Both Manonmaniam and Tirukkural praise attribution belong to P. Sundaram Pillai.',
  },
};

export function synthesizeFigureBio(displayName: string, appearances: RawExamRow[]): FigureBio {
  const curated = CURATED_FIGURE_BIOS[displayName];
  if (curated) return curated;

  const firstPassRows = appearances.filter((r) => r.isFirstPass);
  const sampleRows = firstPassRows.length > 0 ? firstPassRows : appearances;
  const uniqueStudies = Array.from(new Set(sampleRows.map((r) => r.whatToStudy))).slice(0, 4);
  const topics = Array.from(new Set(appearances.map((r) => r.topic))).slice(0, 3);
  const years = Array.from(new Set(appearances.map((r) => r.year))).sort((a, b) => a - b);
  const yearSpan = years.length > 1 ? `${years[0]}–${years[years.length - 1]}` : `${years[0] ?? ''}`;

  const primaryRole = firstPassRows.length > 0
    ? `Direct Exam Topic (${topics.join(', ')})`
    : `Exam Option / Reference (${topics.join(', ')})`;

  const keyFacts = uniqueStudies.map((study) => `Tested focus: ${study}`);
  if (firstPassRows.length === 0) {
    keyFacts.push(
      `Appeared primarily as a distractor, option, or contextual stem reference (${appearances.length}×) — know why ${displayName} is distinct from the target answer in those questions.`
    );
  }

  return {
    era: `Exam Years: ${yearSpan}`,
    roleTitle: primaryRole,
    keyFacts,
    examTip:
      firstPassRows.length > 0
        ? `Appeared in ${firstPassRows.length} First-Pass question(s) across ${topics[0] ?? 'History'}. Review each linked question below for exact matchings.`
        : `Appears as a recurring distractor/option in ${topics[0] ?? 'History'}. Learn to eliminate ${displayName} cleanly when spotting exam traps.`,
  };
}
