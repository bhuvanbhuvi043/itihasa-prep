import type { ModuleTextbookEnrichment } from '../types/study';

export const TEXTBOOK_ENRICHMENT_PART_2: Record<
  | 'tn-resistance'
  | 'social-reform'
  | 'tn-reform'
  | 'freedom-struggle'
  | 'post-independence-culture',
  ModuleTextbookEnrichment
> = {
  'tn-resistance': {
    moduleId: 'tn-resistance',
    estimatedMinutes: 30,
    chapterIntroduction:
      'More than half a century before the Great Revolt of 1857 shook northern India, the southern Tamil country waged a fierce, sustained, and remarkably coordinated series of anti-colonial wars against the English East India Company. Rooted in the Palayakkarar (Poligar) feudal-military order established under the Madurai Nayaks, this resistance moved from localized defence of hereditary kaval (policing) and revenue rights under Puli Thevar to the visionary diplomatic reconquest of Sivagangai by Queen Velu Nachiyar, the defiance of Veerapandiya Kattabomman, the sweeping South Indian Confederacy forged by the Maruthu Brothers, the Kongu guerrilla campaign of Dheeran Chinnamalai, and finally the historic 1806 Vellore Sepoy Mutiny. Studying this chapter in textbook sequence explains why Tamil Nadu occupies a foundational place in India’s freedom struggle.',
    learningObjectives: [
      'Understand the origin, revenue obligations, kaval duties, and Eastern–Western division of the 72 Palayams instituted by Viswanatha Nayak and Ariyanatha Mudaliyar.',
      'Trace Puli Thevar’s Western Confederacy, the role of Ondiveeran, and the complex career of Commandant Marudhanayagam (Yusuf Khan).',
      'Examine Queen Velu Nachiyar’s eight-year exile, alliance with Hyder Ali and Gopala Nayak, and Kuyili’s decisive self-sacrifice in reclaiming Sivagangai (1780).',
      'Follow the First and Second Poligar Wars (1799–1801), the Tiruchirappalli Proclamation (1801), Dheeran Chinnamalai’s Kongu resistance, and the Vellore Mutiny of 10 July 1806.',
    ],
    lessonProse: {
      'tnr-1': {
        paragraphs: [
          'The Palayakkarar (anglicised by the British as "Poligar") system was originally perfected in the Kakatiya kingdom of Warangal and introduced into the Madurai country around 1529 CE by Viswanatha Nayak with the administrative counsel of his able Dalavoy (minister-general), Ariyanatha Mudaliyar. The Madurai territory was divided into 72 military-administrative estates called Palayams, each entrusted to a chieftain known as a Palayakkarar. In return for hereditary control over their domain, the Palayakkarars were obliged to collect land revenue, maintain law and order through the traditional policing institution called Padikaval or Arasu Kaval, construct irrigation tanks, and supply armed troops to the Madurai ruler whenever required. Historically, revenue was shared in three parts: one-third remitted to the Nayak of Madurai, one-third spent on maintaining the chieftain’s standing troops, and one-third retained for personal and local administration.',
          'Geographically and politically, the Tamil Palayams were grouped into two major blocs: the Eastern Palayams—such as Panchalankurichi, Ettayapuram, Nagalapuram, and Sattur—largely held by Telugu-speaking Nayak chieftains, and the Western Palayams—such as Nerkattumseval, Uthumalai, Thalavankottai, Naduvakurichi, Singampatti, and Seithur—held mainly by Tamil Maravar chieftains. The crisis began when the Nawab of Arcot (Muhammad Ali Wallajah), deeply indebted to the English East India Company after the Carnatic Wars, assigned the right to collect tribute (kist) from the southern Palayakkarars to the Company. To the Palayakkarars, who viewed themselves as sovereign hereditary rulers descended from ancient local lineages, paying tribute to an alien trading company backed by a foreign army was both humiliating and illegitimate.',
          'When Colonel Heron led a Company expedition in March 1755 alongside Mahfuz Khan (the Nawab’s elder brother) to subdue Tirunelveli, Puli Thevar of Nerkattumseval refused to submit and became the first Indian chieftain to organize an armed confederacy against British hegemony. Though Heron initially retreated due to lack of artillery and was later dismissed by the Company, Puli Thevar forged a powerful Western Maravar Confederacy and even sought alliances with Hyder Ali of Mysore and the French. At the decisive Battle of Kalakadu (1755), Puli Thevar’s forces—aided by 2,000 soldiers sent by the ruler of Travancore—routed Mahfuz Khan’s army. Celebrated for tactical brilliance alongside Puli Thevar was Ondiveeran, his fearless commander who reportedly severed his own trapped hand inside an enemy camp rather than betray his chieftain.',
          'The British turned the tide by deploying Yusuf Khan (born Marudhanayagam Pillai in Panaiyur, Ramanathapuram), a brilliant military commander who had risen through Company ranks as Commandant of native sepoys. After awaiting heavy siege guns from Tiruchirappalli, Yusuf Khan assaulted and captured Puli Thevar’s three major forts—Nerkattumseval, Vasudevanallur, and Panayur—on 16 May 1761. Ironically, when Yusuf Khan later asserted independent authority as Governor of Madurai and opened negotiations with the French and the Palayakkarars, the British and the Nawab besieged him and hanged him for treason in 1764. Puli Thevar returned from exile to recapture Nerkattumseval in 1764, only to be defeated finally by Captain Campbell in 1767; he disappeared into exile and died undefeated in spirit.',
        ],
        subSections: [
          {
            heading: 'Administrative Pillars of a Palayam',
            body: 'Each Palayakkarar exercised judicial, fiscal, and police authority within his estate. The Kaval system gave local communities protection in exchange for a small customary grain fee (Kaval-pichai). When the British dismantled Kaval rights after 1801, rural security collapsed for decades.',
          },
          {
            heading: 'Why the Western Confederacy Failed to Unite All 72 Palayams',
            body: 'While Puli Thevar rallied almost all Western Maravar Palayams, the Eastern Palayams—particularly Ettayapuram and Panchalankurichi (at that time)—and the rulers of Pudukkottai and Sivagiri stayed aloof or sided with the Nawab and the Company, illustrating how regional rivalries aided early British expansion.',
          },
        ],
        primarySource: {
          quote:
            'Puli Thevar was the earliest chieftain in the Tamil country to demonstrate that British military prestige could be challenged through regional confederation and local terrain mastery.',
          attribution: 'Tamil Nadu State Archive & Samacheer Kalvi Modern History Synthesis',
        },
      },
      'tnr-2': {
        paragraphs: [
          'Born in 1730 as the only child of Raja Chellamuthu Sethupathy and Rani Sakandhimuthathal of the royal house of Ramanathapuram, Velu Nachiyar was trained from childhood like a crown prince rather than confined to palace seclusion. She mastered traditional martial arts including Valari (throwing stick), Silambam (staff fighting), horse riding, and archery, while also acquiring fluency in Tamil, English, French, and Urdu—a multilingual competence that later proved vital in her diplomatic correspondence with Hyder Ali of Mysore. At the age of sixteen, she married Muthu Vaduganathar, the Raja of Sivagangai, and bore a daughter, Vellachi Nachiyar.',
          'In 1772, the Nawab of Arcot and Company forces commanded by Lieutenant-Colonel Joseph Smith (with Major Bonjour) invaded Sivagangai without warning, ostensibly over tribute arrears. In the fierce Battle of Kalaiyarkoil (June 1772), Raja Muthu Vaduganathar was killed fighting bravely. Refusing to surrender, Queen Velu Nachiyar escaped with her daughter and took refuge under the protection of Gopala Nayak of Virupakshi near Dindigul, where she spent eight years (1772–1780) meticulously rebuilding a liberation army rather than accepting a British pension. During this exile, she was guided by her loyal minister Dalavoy Thandavarayan Pillai and allied closely with the Maruthu Brothers (Periya Maruthu and Chinna Maruthu).',
          'Velu Nachiyar’s greatest diplomatic stroke was her direct appeal in fluent Urdu to Hyder Ali, the Sultan of Mysore, who was impressed by her courage and political clarity. Hyder Ali ordered Syed Karki, his commandant at Dindigul Fort, to provide her with 5,000 infantry, 5,000 cavalry, and artillery support. Simultaneously, Velu Nachiyar raised an exclusive women’s military wing named "Udaiyaal"—in honour of a young woman shepherd who had been killed by British soldiers for refusing to reveal the Queen’s whereabouts—and placed it under the command of her trusted commander Kuyili.',
          'In 1780, Velu Nachiyar launched a coordinated assault on Sivagangai. On Vijayadasami day, when women devotees were permitted to enter the fortified Sivagangai palace temple (Rajarajeswari Amman shrine), Kuyili and her Udaiyaal fighters slipped inside concealing weapons under garlands and offerings. Knowing that the British garrison’s superiority lay in its heavily guarded ammunition storehouse, Kuyili doused herself in ghee and oil from temple lamps, set herself ablaze, and leaped directly into the British gunpowder magazine. The massive explosion shattered the Company’s munitions and morale, enabling Velu Nachiyar and the Maruthu Brothers to storm the fort and reclaim Sivagangai. Crowned Queen with the support of the Maruthu Brothers as her chief ministers, Velu Nachiyar became the first Indian queen to wage war against the British and actually win back her kingdom, ruling until she handed authority to her daughter and the Maruthu Brothers in the 1790s.',
        ],
        subSections: [
          {
            heading: 'Role of Gopala Nayak & The Dindigul League',
            body: 'Gopala Nayak of Virupakshi (Dindigul) was not merely Velu Nachiyar’s host; he later anchored the Dindigul League connecting Lakshmi Nayak of Manaparai and Poojai Nayak of Devadanapatti to coordinate anti-Company resistance across southern Madurai and Coimbatore.',
          },
        ],
        primarySource: {
          quote:
            'Eight years of exile did not break Velu Nachiyar; instead, she forged a multi-lingual diplomatic alliance with Mysore and deployed the first recorded female suicide-squad tactical blow against a colonial armoury.',
          attribution: 'Historical Assessment of the 1780 Sivagangai Reconquest',
        },
      },
      'tnr-3': {
        paragraphs: [
          'Veerapandiya Kattabomman ascended the throne of Panchalankurichi (in present-day Thoothukudi district) at age thirty in 1790 following his father Jagavira Pandya Kattabomman. Initially, Kattabomman sought peaceful coexistence, but the Carnatic Treaty of 1781 and the 1792 settlement transferred full revenue-collection power over Tirunelveli Palayams to the East India Company, which appointed British Collectors to enforce harsh monetary demands. By 1798, Kattabomman’s tribute arrears stood at 3,310 pagodas—not out of mere defiance, but because severe drought had devastated peasant harvests. Collector W. C. Jackson, an arrogant Company official stationed at Ramanathapuram, summoned Kattabomman repeatedly and forced him to follow his camp across Kuttalam, Srivilliputtur, and Chokkampatti before finally granting an interview at Ramalinga Vilasam Palace in Ramanathapuram on 19 September 1798.',
          'At Ramanathapuram, Jackson kept Kattabomman standing for nearly three hours and attempted to arrest him when he protested. A violent scuffle erupted at the palace gates: Lieutenant Clarke was killed, Kattabomman’s minister Sivasubramanianar was captured, and Kattabomman escaped with the heroic aid of his brother Oomaithurai (Kumarasamy), who broke into the fort with armed men. When Kattabomman petitioned the Madras Council, Governor Edward Clive appointed a three-member enquiry committee (William Brown, William Oram, and John Casamajor), which actually found Collector Jackson guilty of high-handed misconduct, dismissed Jackson, released Sivasubramanianar, and appointed S. R. Lushington in his place. However, Kattabomman’s refusal to abandon the South Indian League led by Maruthu Pandiyar convinced Lord Wellesley to eliminate Panchalankurichi permanently.',
          'In September 1799, Major Bannerman marched on Panchalankurichi Fort with heavy artillery and issued an ultimatum on 5 September. When Bannerman’s emissary Ramalinganar secretly surveyed the fort’s weak points, Bannerman breached the walls. Kattabomman evacuated to Kallarpatti, where Sivasubramanianar was captured and executed at Nagalapuram on 13 September 1799. Kattabomman took shelter in the Thirukalambur forests of Pudukkottai, but Raja Vijaya Raghunatha Tondaiman of Pudukkottai—loyal to the British—betrayed his whereabouts. After a summary mock trial before assembled Palayakkarars at Kayathar, Veerapandiya Kattabomman walked fearlessly to the tamarind tree gallows and was hanged on 16 October 1799.',
          'Far from ending resistance, Kattabomman’s martyrdom ignited the far larger Second Poligar War (1800–1801). In February 1801, Kattabomman’s mute younger brother Oomaithurai and Sevathaiah escaped from Palayamkottai prison, rebuilt Panchalankurichi, and joined hands with the Maruthu Brothers (Periya Maruthu / Vellai Maruthu and Chinna Maruthu) of Sivagangai. On 16 June 1801, Chinna Maruthu issued the historic Tiruchirappalli Proclamation (Jambudweepa Proclamation), pasting copies on the walls of the Nawab’s palace at Tiruchi Fort and the Srirangam temple—calling upon all Indians across caste, creed, and region ("all inhabitants of the island of Jambu") to unite against the "low wretches" of the European Company. Alarmed by this pan-Indian appeal, the British mobilized massive reinforcements from Bengal, Ceylon, and Malaya under Colonels Agnew and Innes. After brutal fighting at Kalaiyarkoil and Panchalankurichi, the Maruthu Brothers were captured and hanged at the Fort of Tirupathur on 24 October 1801, while Oomaithurai and Sevathaiah were beheaded at Panchalankurichi on 16 November 1801. Seventy-three rebel leaders were exiled to Penang (Prince of Wales Island), and the Carnatic Treaty of 31 July 1801 formally abolished the Palayakkarar system and vested direct control of Tamil Nadu in the British.',
        ],
        subSections: [
          {
            heading: 'Why the Tiruchirappalli Proclamation (1801) Is Landmark',
            body: 'Issued 56 years before Bahadur Shah Zafar’s 1857 Azamgarh Proclamation, Chinna Maruthu’s Tiruchirappalli Proclamation is the earliest recorded manifesto in Indian history explicitly transcending caste, religion, and dynastic boundaries to urge collective liberation from British rule.',
          },
          {
            heading: 'Aftermath: Demolition of Panchalankurichi',
            body: 'To erase the symbol of Tamil defiance, Company troops razed Panchalankurichi Fort to the ground, ploughed the site with donkeys, and sowed castor seeds and salt—yet folk ballads (Kattabomman Kummi) kept the hero alive in popular memory.',
          },
        ],
        primarySource: {
          quote:
            'Let all the people of Jambudweepa—Hindus and Muslims alike—rise above petty divisions and strike together to expel the European traders who have turned rulers into beggars.',
          attribution: 'Essence of the Tiruchirappalli Proclamation issued by Chinna Maruthu, June 1801',
        },
      },
      'tnr-4': {
        paragraphs: [
          'While southern Tamil Nadu fought the Poligar Wars, the Kongu Nadu region (Coimbatore, Erode, Salem, and Karur) rose under Dheeran Chinnamalai (born Theerthagiri in 1756 at Melapalayam near Kangeyam). Trained in silambam, archery, horse riding, and modern European warfare tactics learned from French officers allied with Tipu Sultan, Theerthagiri earned the title "Chinnamalai" after intercepting taxes collected by Tipu’s Diwan Mohammed Ali between Sivamalai and Chennimalai and declaring, "Tell your Sultan that Chinnamalai between Sivamalai and Chennimalai took the tax!" Rather than fighting Tipu, however, Chinnamalai allied with Mysore against the common British enemy and fought courageously alongside Tipu’s forces in the Third and Fourth Anglo-Mysore Wars.',
          'After Tipu Sultan’s fall at Srirangapatna in 1799, Dheeran Chinnamalai refused to accept British annexation of Kongu Nadu. Constructing a strategic fortress at Odanilai near Arachalur, he conducted relentless guerrilla warfare against Company columns. He scored three celebrated victories against British detachments: along the Cauvery banks (1801), at Odanilai (1802), and at Arachalur (1804). Unable to defeat him on the battlefield, the British bribed his cook Nallappan to betray him while he was hiding near Karumalai. Arrested along with his brothers, Dheeran Chinnamalai was hanged at Sankagiri Fort on 31 July 1805 (Aadi Perukku day).',
          'Just one year later, the accumulated grief of dispossessed Tamil Palayakkarars, the exiled sons of Tipu Sultan housed inside Vellore Fort, and the wounded dignity of Indian sepoys converged in the Vellore Mutiny of 10 July 1806—widely hailed by historians such as V. D. Savarkar and K. K. Pillay as the true "Prelude to the 1857 Revolt." The immediate spark was the new military dress regulations introduced by Commander-in-Chief Sir John Cradock with the approval of Madras Governor Lord William Bentinck: sepoys were forbidden from wearing caste marks (tilak/vibhuti) or earrings, ordered to trim moustaches to a uniform pattern, and forced to wear a new round leather hat (Agnew’s Turban) fitted with a leather cockade made from cow and pig hide—deeply offensive to both Hindu and Muslim soldiers.',
          'At 2:00 AM on 10 July 1806, Indian sepoys of the 1st and 23rd Regiments stationed inside Vellore Fort rose in coordinated revolt, aided by Jamadar Sheikh Kasim and Subedar Sheikh Adam. Colonel Fancourt (commander of the garrison), Colonel MeKerras, Major Armstrong, and over a hundred European officers and troops were killed; the sepoys pulled down the Union Jack, hoisted the Tiger Flag of Mysore, and proclaimed Tipu Sultan’s son Fateh Hyder as their ruler. However, Major Cootes, who escaped the fort, rode swiftly to Arcot and alerted Colonel Robert Rollo Gillespie. Within hours, Gillespie galloped to Vellore with the 19th Dragoons and horse artillery, blew open the fort gates, and crushed the uprising with extreme brutality, killing nearly 800 sepoys inside the fort and executing surviving ringleaders by blowing them from cannons. Though suppressed within a day, the shockwaves caused the East India Company to recall both Governor William Bentinck and General John Cradock, withdraw the offensive dress code immediately, and shift Tipu Sultan’s family to Calcutta.',
        ],
        subSections: [
          {
            heading: 'Causes of the 1806 Vellore Mutiny in Structured Order',
            body: '1) Political: Annexation of Mysore (1799) and abolition of Tamil Palayams (1801) left thousands of former soldiers jobless and resentful. 2) Economic: Low sepoy pay, poor promotion prospects, and rural agrarian distress. 3) Immediate / Socio-Religious: General Cradock’s New Military Regulations and Agnew’s leather-cockade turban.',
          },
          {
            heading: 'Why Vellore 1806 Failed Within 24 Hours',
            body: 'The revolt broke out earlier than planned (original date was reportedly 12 July), lacked a synchronized external relief army outside Vellore Fort, and was rapidly overwhelmed by Colonel Gillespie’s cavalry stationed just 16 miles away at Arcot.',
          },
        ],
        primarySource: {
          quote:
            'The Vellore Mutiny of 1806 was neither an isolated barracks riot nor a mere turban dispute; it was the first concerted military attempt in southern India to restore indigenous sovereignty.',
          attribution: 'Modern Historiography on the 1806 Vellore Uprising',
        },
      },
    },
    referenceTables: [
      {
        id: 'tnr-table-leaders',
        title: 'Early Tamil Anti-Colonial Leaders, Strongholds & Turning Points',
        caption: 'Frequently tested match-the-following details across TNPSC Group I, II, IIA & IV.',
        headers: ['Leader', 'Stronghold / Region', 'Key Event / Battle', 'Fate & Date'],
        rows: [
          ['Puli Thevar', 'Nerkattumseval (Western Palayam)', 'Battle of Kalakadu (1755); Western Confederacy', 'Defeated by Capt. Campbell (1767); died in exile'],
          ['Velu Nachiyar & Kuyili', 'Sivagangai (exile at Virupakshi)', 'Reclaimed Sivagangai with Hyder Ali & Udaiyaal wing (1780)', 'Ruled Sivagangai; natural death (1796); Kuyili martyred 1780'],
          ['Veerapandiya Kattabomman', 'Panchalankurichi (Eastern Palayam)', 'Ramanathapuram confrontation (1798); First Poligar War (1799)', 'Hanged at Kayathar (16 Oct 1799); betrayed by Pudukkottai Raja'],
          ['Maruthu Brothers', 'Sivagangai (Kalaiyarkoil)', 'Tiruchirappalli Proclamation (16 June 1801); South Indian Confederacy', 'Hanged at Tirupathur Fort (24 Oct 1801)'],
          ['Oomaithurai & Sevathaiah', 'Panchalankurichi', 'Escaped Palayamkottai jail (Feb 1801); Second Poligar War', 'Beheaded at Panchalankurichi (16 Nov 1801)'],
          ['Dheeran Chinnamalai', 'Odanilai (Kongu Nadu)', 'Victories at Cauvery (1801), Odanilai (1802), Arachalur (1804)', 'Hanged at Sankagiri Fort (31 July 1805); betrayed by cook Nallappan'],
        ],
      },
      {
        id: 'tnr-table-vellore',
        title: 'Vellore Mutiny (10 July 1806) — Key Officials & Facts',
        caption: 'Direct one-liner questions frequently ask for the exact officer names and immediate consequences.',
        headers: ['Aspect', 'Verified Fact'],
        rows: [
          ['Madras Governor during Mutiny', 'Lord William Bentinck (recalled after the mutiny)'],
          ['Commander-in-Chief', 'Sir John Cradock (issued offensive military dress code; recalled)'],
          ['Immediate Trigger', 'Agnew’s Turban (leather cockade of cow/pig skin), ban on tilak/earrings & beard trim'],
          ['First European Officer Killed', 'Colonel Fancourt (Garrison Commander of Vellore Fort)'],
          ['Flag Hoisted & Proclaimed Ruler', 'Mysore Tiger Flag; Fateh Hyder (Tipu Sultan’s son) proclaimed ruler'],
          ['Officer Who Crushed Revolt', 'Colonel Robert Rollo Gillespie (arrived from Arcot via Major Cootes’ alert)'],
        ],
      },
    ],
    glossary: [
      { term: 'Palayam', meaning: 'A feudal-military territory or camp granted by the Madurai Nayaks to a chieftain in return for tribute and armed service.' },
      { term: 'Padikaval / Arasu Kaval', meaning: 'Traditional hereditary village and regional policing duty performed by Palayakkarars for local security.' },
      { term: 'Kist / Peshkash', meaning: 'Periodic monetary tribute demanded by the Nawab of Arcot and later the English East India Company from Palayakkarars.' },
      { term: 'Udaiyaal', meaning: 'The all-women military wing formed by Queen Velu Nachiyar and led by Kuyili, named after a martyred shepherdess.' },
      { term: 'Tiruchirappalli Proclamation (1801)', meaning: 'Historic anti-British call to unity issued by Chinna Maruthu addressing all inhabitants of Jambudweepa across caste and religion.' },
      { term: 'Carnatic Treaty (31 July 1801)', meaning: 'Agreement by which the British took direct civil and military control of the Carnatic and formally abolished the Palayakkarar system.' },
    ],
  },

  'social-reform': {
    moduleId: 'social-reform',
    estimatedMinutes: 32,
    chapterIntroduction:
      'The nineteenth century witnessed an unprecedented intellectual and moral awakening across India, often called the Indian Renaissance. Confronted simultaneously by entrenched social evils—such as Sati, female infanticide, child marriage, enforced widowhood, caste untouchability, and illiteracy—and by colonial criticism of Indian civilization, a succession of visionary reformers re-examined India’s own philosophical heritage through the lens of rationalism, humanism, and universal equality. This chapter traces both the reformist streams (Brahmo Samaj, Prarthana Samaj, Aligarh Movement) and the revivalist/radical streams (Arya Samaj, Ramakrishna Mission, Theosophical Society, Satyashodhak Samaj, and Narayana Guru’s movement), linking each pioneer to their exact institutions, journals, and landmark social legislation.',
    learningObjectives: [
      'Trace the Bengal Renaissance from Raja Ram Mohan Roy’s Atmiya Sabha and Brahmo Samaj through Henry Vivian Derozio’s Young Bengal and Ishwar Chandra Vidyasagar’s widow-remarriage campaign.',
      'Compare the philosophies, splits, and educational contributions of Brahmo Samaj, Prarthana Samaj, Arya Samaj, Ramakrishna Mission, and the Theosophical Society.',
      'Examine radical anti-caste movements led by Jyotiba Phule, Savitribai Phule, Sri Narayana Guru, and Ayyankali alongside women reformers like Pandita Ramabai and Begum Rokeya.',
      'Differentiate key Islamic and Parsi reform currents (Aligarh, Deoband, Wahabi, Rahnumai Mazdayasnan Sabha) and match every 19th-century social law to its exact year and Governor-General.',
    ],
    lessonProse: {
      'sr-1': {
        paragraphs: [
          'Raja Ram Mohan Roy (1772–1833), rightly acclaimed as the "Father of Modern India" and the "Morning Star of the Indian Renaissance," laid the intellectual foundations of modern Indian social reform. Steeped in Sanskrit, Persian, Arabic, English, Greek, and Hebrew, he argued that pure ancient Vedantic scriptures taught strict monotheism and never sanctioned idol worship, caste rigidity, or Sati. In 1809 he published his Persian treatise Tuhfat-ul-Muwahhidin ("A Gift to Monotheists") and in 1814–15 founded the Atmiya Sabha (Society of Friends) in Calcutta to debate theological and social questions. In 1820 he published Precepts of Jesus, separating Christ’s moral teachings from miracle stories. On 20 August 1828, he established the Brahmo Sabha—soon known as the Brahmo Samaj—dedicated to the worship of one formless Eternal Being without images, sacrifices, or priestly intermediaries.',
          'Ram Mohan Roy’s most celebrated humanitarian triumph was his relentless campaign against Sati (widow immolation), using both scriptural citations and press agitation through his Bengali weekly Sambad Kaumudi (1821) and Persian journal Mirat-ul-Akhbar (1822). His persistent advocacy enabled Governor-General Lord William Bentinck to enact Regulation XVII on 4 December 1829, declaring Sati illegal and punishable as culpable homicide. Equally passionate about modern scientific education, Roy supported David Hare in establishing the Hindu College (1817) and opened the Vedanta College (1825). He died in Bristol, England in 1833 while representing the Mughal Emperor Akbar II (who conferred the title "Raja" on him) before the British Crown.',
          'After Roy’s death, Debendranath Tagore revitalized the movement by merging his Tattvabodhini Sabha (founded 1839, with its journal Tattvabodhini Patrika) into the Brahmo Samaj in 1843. Later, the dynamic orator Keshab Chandra Sen joined in 1858 and popularized Brahmo ideals across Bengal, Madras, and Bombay—leading to the Veda Samaj (1864) in Madras and the Prarthana Samaj (1867) in Bombay. Ideological differences over radical anti-caste measures triggered the First Split in 1866: Keshab formed the Brahmo Samaj of India, while Debendranath’s group became the Adi Brahmo Samaj. When Keshab controversially married his underage 13-year-old daughter to the Maharaja of Cooch Behar in 1878—violating the Native Marriage Act of 1872 he himself had championed—disillusioned followers led by Ananda Mohan Bose and Sivanath Sastri broke away to form the Sadharan Brahmo Samaj (1878).',
          'Parallel to Brahmo reform, two powerful forces reshaped Bengal’s conscience. First, Henry Vivian Derozio (1809–1831), a young Anglo-Indian teacher at Hindu College, inspired the fiery "Young Bengal Movement," urging students through the Academic Association to question blind authority, defend press freedom, and champion women’s rights. Second, Pandit Ishwar Chandra Vidyasagar (1820–1891), Principal of Sanskrit College, combined deep traditional Sanskrit scholarship with fierce humanism. Rather than attacking tradition from outside, Vidyasagar cited the Parashara Smriti to prove that Hindu scriptures permitted widow remarriage. His tireless petitions led Lord Dalhousie’s government to draft and Lord Canning to pass the Hindu Widows’ Remarriage Act (Act XV of 1856). Vidyasagar personally supervised over 25 widow remarriages, founded around 35 girls’ schools including the Metropolitan Institution, and helped J. E. D. Bethune run the Bethune School (1849) for girls.',
        ],
        subSections: [
          {
            heading: 'Prarthana Samaj in Maharashtra (1867)',
            body: 'Founded in Bombay by Atmaram Pandurang with Keshab Chandra Sen’s inspiration, and guided intellectually by Justice Mahadev Govind Ranade and R. G. Bhandarkar, Prarthana Samaj pursued four concrete pillars: disapproval of caste, widow remarriage, women’s education, and raising the age of marriage. Ranade also co-founded the Widow Remarriage Association (1861), Poona Sarvajanik Sabha (1870), and Deccan Education Society (1884).',
          },
        ],
        primarySource: {
          quote:
            'I regret to say that the present system of religion adhered to by the Hindus is not well calculated to promote their political interest... It is necessary that some change should take place in their religion, at least for the sake of their political advantage and social comfort.',
          attribution: 'Raja Ram Mohan Roy, Letter of 1828',
        },
      },
      'sr-2': {
        paragraphs: [
          'In the latter half of the nineteenth century, reform expanded from Western-influenced rationalism into confident indigenous revivalism aimed at regenerating Indian society from its own spiritual roots. Swami Dayananda Saraswati (born Mul Shankar in Tankara, Gujarat in 1824) founded the Arya Samaj in Bombay on 10 April 1875, later shifting its headquarters to Lahore in 1877 where it gained immense following across Punjab and northern India. Declaring "Go Back to the Vedas," Dayananda asserted that the four Vedas were the infallible repository of true monotheistic knowledge, while rejecting Puranic idolatry, priestly hegemony, child marriage, untouchability, and caste by birth (advocating guna-karma or merit-based varna instead). His magnum opus Satyarth Prakash ("Light of Truth") laid out this uncompromising vision, alongside the Shuddhi (reconversion) movement and the famous political assertion "India for the Indians."',
          'After Dayananda’s death in 1883, Arya Samaj split in 1893 over two issues: meat-eating versus vegetarianism, and the model of education. The College Party led by Lala Hansraj and Lala Lajpat Rai established the Dayananda Anglo-Vedic (DAV) College in Lahore (1886), blending modern English science with Vedic ethics. The Mahatma Party led by Swami Shraddhananda (Munshi Ram) and Pandit Lekh Ram founded the Gurukul Kangri at Haridwar (1902), reviving ancient residential Sanskrit-medium education in an austere forest setting.',
          'Meanwhile, in Bengal, the illiterate temple mystic Sri Ramakrishna Paramahamsa (Gadadhar Chattopadhyay, 1836–1886) of Dakshineswar Kali Temple preached the harmony of all religions ("Jato mat, tato path" — as many faiths, so many paths) and taught that serving suffering humanity is the highest worship of God ("Shiva Jnane Jiva Seva"). His chief disciple, Swami Vivekananda (Narendranath Datta, 1863–1902), carried this Practical Vedanta to the world stage with his electrifying address at the World’s Parliament of Religions in Chicago on 11 September 1893, beginning with "Sisters and Brothers of America." Returning to India as a cultural icon, Vivekananda founded the Ramakrishna Mission on 1 May 1897 with headquarters at Belur Math (Howrah), combining monastic discipline with organized humanitarian relief—hospitals, schools, and famine aid—while urging Indian youth to reject social apathy ("Arise, awake, and stop not till the goal is reached").',
          'A third major international cultural bridge was the Theosophical Society, founded in New York in 1875 by Madame Helena Petrovna Blavatsky and Colonel Henry Steel Olcott. Moving to India in 1879, they established its International Headquarters at Adyar, Madras in 1882. The Society aimed to form a universal brotherhood without distinction of race or creed, study comparative religion, and investigate unexplained laws of nature. Under Dr. Annie Besant—who arrived in India in 1893 and became President in 1907—the movement energized Indian pride, founded the Central Hindu College at Banaras in 1898 (later developed by Pandit Madan Mohan Malaviya into Banaras Hindu University in 1916), and later linked spiritual revival directly to the Home Rule Movement (1916).',
        ],
        subSections: [
          {
            heading: 'Comparing Reformist vs Revivalist Currents',
            body: 'Brahmo Samaj and Prarthana Samaj leaned strongly on Western Enlightenment rationalism and British legislation to reform Hindu practice. Arya Samaj, Ramakrishna Mission, and Theosophy drew pride from ancient Indian scriptures (Vedas and Upanishads) to counter colonial cultural arrogance, yet still strongly opposed untouchability, child marriage, and women’s subjugation.',
          },
        ],
        primarySource: {
          quote:
            'So long as the millions live in hunger and ignorance, I hold every man a traitor who, having been educated at their expense, pays not the least heed to them.',
          attribution: 'Swami Vivekananda, Letter to Indian Disciples (1894)',
        },
      },
      'sr-3': {
        paragraphs: [
          'While upper-caste reformers initially focused on widowhood and religious orthodoxy, a transformative wave of non-Brahmin and Dalit pioneers attacked the caste system at its structural roots. In Maharashtra, Mahatma Jyotirao Govindrao Phule (1827–1890), from the Mali (gardener) community, emerged as the fearless voice of the Shudras and Ati-Shudras. In 1848, alongside his pioneering wife Savitribai Phule—India’s first female school teacher—Jyotiba opened the first school for girls at Bhide Wada in Pune, enduring stones and abuse on the streets. In 1873 he founded the Satyashodhak Samaj ("Truth-Seekers’ Society") to liberate lower castes from priestly exploitation and promote weddings without Brahmin priests. His fiery 1873 book Gulamgiri ("Slavery"), dedicated to the American abolitionists who fought Negro slavery, exposed caste hierarchy as an ancient system of mental and economic bondage.',
          'In Kerala, where extreme caste gradations enforced both untouchability and unapproachability (theendal), Sri Narayana Guru (1856–1928) from the Ezhava community launched a dignified spiritual and social revolution. In 1888, defying orthodox monopoly over temple consecration, he consecrated a Shiva idol himself at Aruvippuram; when challenged by Brahmins, he replied calmly that he had consecrated an "Ezhava Shiva." In 1903 he founded the Sree Narayana Dharma Paripalana Yogam (SNDP) to expand education and civic rights, famously declaring: "One Caste, One Religion, One God for Mankind" (Oru Jathi, Oru Matham, Oru Daivam Manushyanu). Alongside him, Ayyankali (1863–1941) founded the Sadhu Jana Paripalana Sangham (1907), rode a bullock cart (Villuvandi) down prohibited public roads in 1893 to assert Dalit freedom of movement, and led Kerala’s first agricultural workers’ strike to secure school admission for Pulaya children.',
          'Nineteenth-century reform also produced extraordinary women trailblazers who refused to remain passive subjects of male reform. Pandita Ramabai (1858–1922)—a Sanskrit prodigy honored with the titles "Pandita" and "Saraswati"—founded the Arya Mahila Samaj in Pune (1882) and the Sharada Sadan in Bombay (1889) to shelter and educate high-caste widows, besides publishing The High-Caste Hindu Woman (1887). In Bengal, Begum Rokeya Sakhawat Hossain (1880–1932) authored the pioneering feminist utopia Sultana’s Dream (1905) and founded the Sakhawat Memorial Girls’ School (1911). In Maharashtra, Tarabai Shinde authored Stri Purush Tulana (1882), India’s first modern feminist critique of patriarchal double standards, while Dr. D. K. Karve established the first Indian Women’s University (SNDT) in 1916.',
          'Parallel reform currents reshaped India’s Muslim, Sikh, and Parsi communities. Sir Syed Ahmad Khan (1817–1898) spearheaded the Aligarh Movement to reconcile Islam with modern Western science and English education; he founded the Scientific Society (1864), the journal Tahzib-ul-Akhlaq, and the Muhammadan Anglo-Oriental (MAO) College at Aligarh in 1875 (which became Aligarh Muslim University in 1920). In contrast, the Deoband Movement—founded in 1866 by Muhammad Qasim Nanautavi and Rashid Ahmad Gangohi at Darul Uloom Deoband—sought orthodox Islamic revival, welcomed the Indian National Congress (1888), and opposed British rule. Among Parsis, Dadabhai Naoroji, Naoroji Furdunji, and S. S. Bengalee established the Rahnumai Mazdayasnan Sabha (1851) with its journal Rast Goftar ("Truth Teller") to uplift Parsi women and modernize customs. Among Sikhs, the Singh Sabha Movement (1873) and later the Akali Movement (1920–25) liberated gurdwaras from corrupt hereditary Mahants, culminating in the Sikh Gurdwaras Act of 1925.',
        ],
        subSections: [
          {
            heading: 'Landmark 19th-Century Social Reform Legislation',
            body: 'Exam questions routinely test the exact chronological sequence of British-era social laws: Regulation XVII Abolishing Sati (1829, Bentinck) → Hindu Widows’ Remarriage Act (1856, drafted by Dalhousie / passed under Canning) → Native Marriage Act (1872, Northbrook) → Age of Consent Act (1891, Lansdowne, spurred by B. M. Malabari, raising girls’ marriageable age from 10 to 12) → Sarda Act / Child Marriage Restraint Act (1929, Irwin, setting 14 for girls and 18 for boys).',
          },
        ],
        primarySource: {
          quote:
            'Without education, wisdom was lost; without wisdom, morals were lost; without morals, development was lost; without development, wealth was lost; without wealth, the Shudras were ruined. So much has happened through one lack of education.',
          attribution: 'Mahatma Jyotirao Phule, Shetkarayacha Asud (Cultivator’s Whipcord, 1883)',
        },
      },
    },
    referenceTables: [
      {
        id: 'sr-table-orgs',
        title: '19th-Century Socio-Religious Reform Organizations — Complete Exam Matrix',
        caption: 'High-yield TNPSC & UPSC match-the-following table covering founders, years, places, and journals.',
        headers: ['Organization', 'Year & Place', 'Founder(s)', 'Key Journal / Work / Motto'],
        rows: [
          ['Atmiya Sabha / Brahmo Samaj', '1815 / 1828, Calcutta', 'Raja Ram Mohan Roy', 'Sambad Kaumudi, Mirat-ul-Akhbar; monotheism & anti-Sati'],
          ['Tattvabodhini Sabha', '1839, Calcutta', 'Debendranath Tagore', 'Tattvabodhini Patrika; Vedantic rationalism'],
          ['Rahnumai Mazdayasnan Sabha', '1851, Bombay', 'Naoroji Furdunji, Dadabhai Naoroji, S. S. Bengalee', 'Rast Goftar; Parsi social & women’s reform'],
          ['Veda Samaj', '1864, Madras', 'K. Sridharalu Naidu & Chembeti Sridharalu', '"Brahmo Samaj of South India"; later Brahmo Samaj of Southern India'],
          ['Deoband School (Darul Uloom)', '1866, Saharanpur (UP)', 'M. Q. Nanautavi & Rashid Ahmad Gangohi', 'Orthodox Islamic revival; pro-Congress & anti-British'],
          ['Prarthana Samaj', '1867, Bombay', 'Atmaram Pandurang (guided by M. G. Ranade)', '4-point social reform; anti-caste & widow remarriage'],
          ['Satyashodhak Samaj', '1873, Pune', 'Mahatma Jyotirao Phule', 'Gulamgiri (1873); anti-Brahminical social equality'],
          ['Arya Samaj', '1875, Bombay (HQ Lahore 1877)', 'Swami Dayananda Saraswati', 'Satyarth Prakash; "Go Back to the Vedas"; Shuddhi & DAV'],
          ['Aligarh Movement (MAO College)', '1875, Aligarh', 'Sir Syed Ahmad Khan', 'Tahzib-ul-Akhlaq; modern Western education for Muslims'],
          ['Theosophical Society', '1875 NY (1882 Adyar HQ)', 'H. P. Blavatsky & Col. H. S. Olcott (later Annie Besant)', 'New India, Commonweal; Central Hindu College (1898)'],
          ['Ramakrishna Mission', '1897, Belur Math', 'Swami Vivekananda', 'Prabuddha Bharata, Udbodhana; Practical Vedanta & service'],
          ['SNDP Yogam', '1903, Kerala', 'Sri Narayana Guru', '"One Caste, One Religion, One God for Mankind"'],
        ],
      },
      {
        id: 'sr-table-laws',
        title: 'Chronology of British-Era Social Reform Legislation',
        caption: 'Memorize exact years, reformers who campaigned, and the Governor-General / Viceroy in office.',
        headers: ['Act / Regulation', 'Year', 'Key Indian Campaigner', 'Governor-General / Viceroy'],
        rows: [
          ['Bengal Regulation XVII (Abolition of Sati)', '1829', 'Raja Ram Mohan Roy', 'Lord William Bentinck'],
          ['Indian Slavery Act (Act V)', '1843', 'Abolitionist movement', 'Lord Ellenborough'],
          ['Hindu Widows’ Remarriage Act (Act XV)', '1856', 'Ishwar Chandra Vidyasagar', 'Drafted by Dalhousie; passed by Lord Canning'],
          ['Native Marriage Act (Civil Marriage)', '1872', 'Keshab Chandra Sen', 'Lord Northbrook'],
          ['Age of Consent Act (Girls age 10 → 12)', '1891', 'Behramji M. Malabari', 'Lord Lansdowne'],
          ['Sarda Act (Child Marriage Restraint: 14G / 18B)', '1929 (eff. 1930)', 'Harbilas Sarda & women’s groups', 'Lord Irwin'],
        ],
      },
    ],
    glossary: [
      { term: 'Satyarth Prakash', meaning: 'Swami Dayananda Saraswati’s Hindi treatise ("Light of Truth") expounding Arya Samaj philosophy and Vedic monotheism.' },
      { term: 'Shuddhi Movement', meaning: 'Reconversion campaign initiated by Arya Samaj to bring converted Hindus back into the Vedic fold.' },
      { term: 'Gulamgiri', meaning: 'Jyotiba Phule’s landmark 1873 Marathi book ("Slavery") critiquing caste hierarchy and dedicated to American abolitionists.' },
      { term: 'Sadharan Brahmo Samaj', meaning: 'Democratic branch formed in 1878 by Ananda Mohan Bose and Sivanath Sastri after Keshab Chandra Sen’s Cooch Behar marriage controversy.' },
      { term: 'Aruvippuram Installation (1888)', meaning: 'Sri Narayana Guru’s revolutionary act of consecrating a Shiva idol as an Ezhava, breaking Brahmin monopoly over temples.' },
      { term: 'Practical Vedanta', meaning: 'Swami Vivekananda’s doctrine uniting Upanishadic non-dualism with active social service to uplift the poor and downtrodden.' },
    ],
  },

  'tn-reform': {
    moduleId: 'tn-reform',
    estimatedMinutes: 34,
    chapterIntroduction:
      'Tamil Nadu’s social reform trajectory is unique in modern Indian history: it combined ancient Tamil egalitarian mysticism, an early Tamil linguistic renaissance, pioneering Dalit intellectual activism, legislative social justice under the Justice Party, and the uncompromising rationalist revolution led by Thanthai Periyar E. V. Ramasamy. Far from being merely a political narrative, the Dravidian and social-justice movement transformed everyday Tamil life—introducing the Mid-Day Meal Scheme, women’s voting rights, the Communal Government Orders (reservations), abolition of the Devadasi system, Self-Respect Marriages, and the naming of Tamil Nadu. Because Unit VIII and Unit IX carry heavy weightage in TNPSC Group I, II, IIA, and IV exams, every leader, conference, journal, Chief Minister, and social Act is explained here in complete textbook sequence.',
    learningObjectives: [
      'Understand the spiritual egalitarianism of Ramalinga Adigal (Vallalar) and the pioneering Dalit emancipation work of Ayothidasar (Iyothee Thass) and Rettaimalai Srinivasan.',
      'Trace the formation of the South Indian Liberal Federation (Justice Party, 1916), its Madras Presidency Chief Ministers (1920–1937), and its path-breaking legislation.',
      'Study Periyar E. V. Ramasamy’s journey from Congress and Vaikom Satyagraha (1924) to the Self-Respect Movement (1925), Anti-Hindi Agitation (1937), and Dravidar Kazhagam (1944).',
      'Connect women reformers (Dr. Muthulakshmi Reddy, Moovalur Ramamirtham), labour leader Singaravelar, and C. N. Annadurai’s DMK era reforms.',
    ],
    lessonProse: {
      'tnref-1': {
        paragraphs: [
          'Modern Tamil social reform began in the spiritual humanism of Ramalinga Adigal, revered universally as Vallalar (1823–1874). Born in Marudhur near Chidambaram, Vallalar rejected caste divisions, ritual orthodoxy, and sectarian barriers, proclaiming Jeeva Karunyam (compassion toward all living beings) as the essence of true spirituality. In 1856 (reorganized in 1865) he founded the Samarasa Vedha Sanmarga Sangam (later Samarasa Suddha Sanmarga Satya Sangam) to promote universal brotherhood across religions. Deeply anguished by the devastating Madras famine of 1866, he established the Satya Dharma Salai (free feeding house) at Vadalur on 23 May 1867—whose hearth fire has burned continuously ever since to feed all visitors regardless of caste or creed. In 1872 he constructed the Satya Gnana Sabhai (Hall of True Wisdom) at Vadalur, where God is worshipped purely as Arutperunjothi (Supreme Grace of Light) without idols. His voluminous devotional poems, compiled as Thiruvarutpa ("Songs of Grace"), remain a cornerstone of Tamil compassion.',
          'Parallel to Vallalar’s mysticism emerged the pioneering intellectual articulation of Dalit (Panchama / Adi Dravida) identity by Pandit Iyothee Thass (Kathavarayan, 1845–1914). A brilliant Siddha physician and polyglot scholar of Tamil, Pali, Sanskrit, and English, Iyothee Thass argued that Tamil Dalits were originally ancient Tamil Buddhists ("Poorva Bouddhargal") who were marginalized by Brahminical caste hierarchy. He founded the Advaidananda Sabha (1870), started the Dravida Mahajana Sabha with Rettaimalai Srinivasan in 1891 (holding its historic first conference at the Nilgiris), and established the Sakya Buddhist Society in Madras in 1898 after taking Buddhist initiation in Sri Lanka with Colonel Olcott. In 1907 he launched the influential weekly Tamil magazine Oru Paisa Tamizhan (later Tamizhan), publishing sharp historical and social critiques until his death in 1914—earning recognition as the forerunner of the Dravidian and Ambedkarite movements.',
          'Equally pivotal in translating Dalit grievances into constitutional representation was Diwan Bahadur Rettaimalai Srinivasan (1859–1945), fondly called "Thatha" (Grandfather). Born in Kozhiyalam near Maduranthagam, he founded the Paraiyar Mahajana Sabha in 1893 (later Adi Dravida Mahajana Sabha) and edited the weekly newspaper Paraiyan (1893–1900) to champion the dignity, land rights, and education of the Depressed Classes. Having worked closely with Mahatma Gandhi in South Africa as a translator and clerk, Rettaimalai Srinivasan later stood alongside Dr. B. R. Ambedkar as the sole representative of South Indian Depressed Classes at the First and Second Round Table Conferences in London (1930–1931) and was a key signatory to the Poona Pact of 1932. He also published his concise autobiography Jeeviya Saritha Surukkam in 1939—one of the earliest Dalit autobiographies in India. Alongside him, M. C. Rajah (Mylai Chinnathambi Pillai Rajah) became the first elected Depressed Class member in the Madras Legislative Council (1920), formed the All India Depressed Classes Association (1928), and negotiated the Rajah–Moonje Pact (1932).',
        ],
        subSections: [
          {
            heading: 'Early Tamil Linguistic & Cultural Revival (19th Century)',
            body: 'Before political Dravidianism, scholars revived pride in classical Tamil antiquity: C. W. Damodaram Pillai and U. V. Swaminatha Iyer rescued Sangam manuscripts from palm leaves; Robert Caldwell’s Comparative Grammar of the Dravidian Languages (1856) proved Tamil’s independent antiquity; P. Sundaranar wrote Manonmaniam (1891, whose invocation became Tamil Nadu’s state anthem); and Maraimalai Adigal (1876–1950) launched the Tanittamil Iyakkam (Pure Tamil Movement, 1916) to purge Sanskrit loanwords from Tamil.',
          },
        ],
        primarySource: {
          quote:
            'Whenever I beheld withering crops, my own heart withered in anguish (Vaadiya payirai kandapothellam vaadinen).',
          attribution: 'Ramalinga Adigal (Vallalar), Thiruvarutpa',
        },
      },
      'tnref-2': {
        paragraphs: [
          'By the early twentieth century, non-Brahmin communities—who constituted over 95 percent of the Madras Presidency population—found themselves severely underrepresented in higher education, the legal profession, and provincial civil services. To address this structural imbalance, Dr. C. Natesan (Natesa Mudaliar) first established the Madras United League (1912), which grew into the Madras Dravidian Association (1914) and opened the "Dravidian Home" hostel in Triplicane (1916) to help non-Brahmin students pursue college education. On 20 November 1916, around thirty prominent non-Brahmin leaders—led by Sir Pitti Theagaraya Chetty, Dr. T. M. Nair, and Dr. C. Natesan—met at Victoria Public Hall in Madras and founded the South Indian Liberal Federation (SILF). To propagate its views, the Federation launched three newspapers: Justice (English, edited by T. M. Nair), Dravidan (Tamil, edited by Bakthavatsalam Pillai), and Andhra Prakasika (Telugu, edited by A. C. Parthasarathi Naidu). Soon, the party became popularly known after its English daily as the Justice Party.',
          'In December 1916, Sir P. Theagaraya Chetty issued the landmark Non-Brahmin Manifesto, articulating the socio-economic grievances of non-Brahmins and demanding communal representation in legislatures and government employment. When the Montagu–Chelmsford Reforms (Government of India Act, 1919) introduced Dyarchy and direct elections in 1920—and the Indian National Congress boycotted the polls during Non-Cooperation—the Justice Party won 63 of 98 elected seats in the Madras Legislative Council. A. Subbarayalu Reddiar became the first Chief Minister of Madras Presidency (Dec 1920 – July 1921), succeeded due to ill health by the Raja of Panagal (P. Ramarayaningar, 1921–1926), whose ministry enacted the party’s most historic social reforms. After an interlude under independent Chief Minister Dr. P. Subbarayan (1926–1930, supported by the Swarajists), the Justice Party returned to power under B. Munusamy Naidu (1930–1932), the Raja of Bobbili (1932–1936), and briefly P. T. Rajan (1936) and Kurma Venkata Reddy Naidu (1937) before the Congress under C. Rajagopalachari swept the 1937 elections.',
          'The legislative legacy of the Justice Party (1920–1937) transformed Madras into India’s laboratory of social justice. First, it passed the First and Second Communal Government Orders (G.O. No. 613 on 16 September 1921 and G.O. No. 658 on 15 August 1922), inaugurating institutional reservation for non-Brahmins, Muslims, Indian Christians, and Depressed Classes in public jobs. Second, in 1921, Madras became the very first province in British India to grant women the right to vote—paving the way for Dr. Muthulakshmi Reddy to become India’s first woman legislator in 1926. Third, to end nepotism in recruitment, the Panagal Ministry created the Staff Selection Board in 1924, which evolved into the Madras Public Service Commission (1929)—the precursor to TNPSC and a model for the Union Public Service Commission. Fourth, it enacted the Hindu Religious Endowments (HRE) Act of 1926 to bring temple finances under public committee oversight, introduced the pioneering Mid-Day Meal Scheme in Madras Corporation schools (starting at Thousand Lights, 1920) under P. Theagaraya Chetty, established Andhra University (1926) and Annamalai University (1929), abolished the requirement of Sanskrit knowledge for medical college admission, and distributed free Panchami land pattas to Depressed Classes.',
        ],
        subSections: [
          {
            heading: 'Why the Justice Party Declined in 1937',
            body: 'Over time, the Justice Party’s leadership became dominated by wealthy zamindars and landlords (like the Raja of Bobbili), appeared pro-British to nationalist voters during the Civil Disobedience era, and suffered internal factionalism—allowing C. Rajagopalachari’s Congress to win the 1937 Provincial Autonomy elections.',
          },
        ],
        primarySource: {
          quote:
            'We are not against any community; we ask only that every community in this Presidency receive its fair share in education, public administration, and political representation.',
          attribution: 'Core Principle of the Non-Brahmin Manifesto, December 1916',
        },
      },
      'tnref-3': {
        paragraphs: [
          'Erode Venkatappa Ramasamy (1879–1973), universally revered as Thanthai Periyar ("Great One"), revolutionized Tamil society by challenging not merely political dominance but the very ideological foundations of caste, patriarchy, and blind superstition. Born into a prosperous merchant family in Erode, he initially served as Chairman of the Erode Municipality (1917–1919) and joined the Indian National Congress in 1919 at C. Rajagopalachari’s persuasion. An ardent Gandhian during Non-Cooperation, Periyar burned foreign cloth, wore heavy khadi, picketed toddy shops—even cutting down 500 coconut trees on his own farm to support prohibition—and served as President of the Tamil Nadu Congress Committee (TNCC). In 1924, he led the heroic Vaikom Satyagraha in Travancore to secure the right of lower castes to walk on roads surrounding the Vaikom Mahadeva Temple, getting arrested twice and earning the celebrated title "Vaikom Veerar" (Hero of Vaikom) from Navasakthi editor Thiru. Vi. Ka.',
          'Periyar’s decisive break with the Congress came from two painful realizations: first, the Cheranmahadevi Gurukulam controversy (1925), where V. V. S. Aiyar’s Congress-funded boarding school enforced separate dining for Brahmin and non-Brahmin boys; and second, the repeated rejection of his resolution demanding communal representation (reservation) in education and government jobs at the Kanchipuram Congress Conference (November 1925). Walking out of the Congress, Periyar launched the Self-Respect Movement (Suyamariyathai Iyakkam) in 1925 and founded its iconic Tamil weekly Kudi Arasu ("Republic") on 2 May 1925—followed later by Revolt (English, 1928), Puratchi (1933), Pagutharivu (1934), and Viduthalai (1935). The Self-Respect Movement rejected caste hierarchies, priestly rituals, and gender subordination, introducing simple, rationalist Self-Respect Marriages (Suyamariyathai Thirumanam) conducted in Tamil without Sanskrit mantras, priests, or dowry, while advocating inter-caste marriages, widow remarriage, divorce rights, women’s property rights, and birth control.',
          'At the First Self-Respect Provincial Conference in Chengalpattu (February 1929), presided over by W. P. A. Soundarapandian, landmark resolutions were passed calling for equal property rights for women, removal of caste suffixes from personal names, and appointment of women as teachers in primary schools. In November 1938, at a historic Tamil Nadu Women’s Conference in Madras presided over by Neelambikai Ammaiyar (with Meenambal Sivaraj and Dharmambal), women leaders formally conferred the title "Periyar" upon E. V. Ramasamy. Earlier, in 1937–1939, when Rajaji’s Congress ministry made Hindi compulsory in Madras schools, Periyar spearheaded the massive Anti-Hindi Agitation—resulting in his imprisonment and the martyrdom of Thalamuthu and Natarajan—until Governor Lord Erskine withdrew compulsory Hindi in February 1940.',
          'Elected President of the declining Justice Party in December 1938 while still in Bellary jail, Periyar infused it with radical mass energy. At the historic Salem Conference on 27 August 1944, accepting a resolution moved by his chief lieutenant C. N. Annadurai, Periyar renamed the Justice Party as Dravidar Kazhagam (DK), transformed it into a non-electoral social-reform movement, and urged members to renounce British titles like Rao Bahadur and Diwan Bahadur. In June 1970, UNESCO honored Periyar as "The Prophet of the New Age, the Socrates of South-East Asia, Father of Social Reform Movement and Arch Enemy of Ignorance, Superstitions, Meaningless Customs and Base Manners."',
        ],
        subSections: [
          {
            heading: 'Periyar’s Journals & Pen Names',
            body: 'Periyar edited Kudi Arasu (1925), Revolt (1928), Puratchi (1933), Pagutharivu (1934), and Viduthalai (1935), often writing sharp rationalist critiques under the pen name "Chitraputran." He also popularized Tamil script reform (simplifying compound vowels like ணா, றா, லை, னை), which the Tamil Nadu government officially adopted in 1978.',
          },
        ],
        primarySource: {
          quote:
            'Self-respect is the birthright of every human being; political freedom without social equality merely replaces a white master with a local oppressor.',
          attribution: 'Thanthai Periyar E. V. Ramasamy, Kudi Arasu Editorial Philosophy',
        },
      },
      'tnref-4': {
        paragraphs: [
          'The Tamil social-justice awakening owed much of its moral power to extraordinary women reformers and labour pioneers. Dr. Muthulakshmi Reddy (1886–1968)—born in Pudukkottai—shattered barrier after barrier: she became the first woman student at Madras Medical College (1907), India’s first female medical graduate (1912), and in 1926 the first woman nominated to any legislative council in British India (serving as Deputy President of the Madras Legislative Council). Drawing on her medical and legislative authority, she moved the historic bill to abolish the exploitative Devadasi (Pottukattu) system in 1930—which finally became law as the Madras Devadasis (Prevention of Dedication) Act on 9 October 1947. She also co-founded the Women’s Indian Association (1917), opened Avvai Home (1930) in Adyar for orphaned girls, and founded the world-renowned Adyar Cancer Institute (1954).',
          'Working closely with Dr. Muthulakshmi Reddy and Periyar in the campaign against the Devadasi system was Moovalur Ramamirtham Ammaiyar (1883–1962), born in Tiruvarur and raised in Moovalur near Mayiladuthurai. Having escaped the Devadasi system herself, she organized conferences of Isai Vellalar women, exposed exploitation through her autobiographical novel Dasigalin Mosavalai ("Web of Deceit of the Devadasis," 1936), and later inspired the Tamil Nadu Government’s Moovalur Ramamirtham Ammaiyar Marriage Assistance Scheme (now revamped as the Pudhumai Penn higher-education scholarship). Alongside her stood Dr. S. Dharmambal (1890–1959), a Siddha physician honored as "Veera Tamilannai" who launched the Elavu Vaaram ("Week of Mourning") protest to secure equal pay for Tamil teachers on par with English teachers and promoted widow remarriage.',
          'On the labour and socialist front, M. Singaravelar (1860–1946)—born in Madras to a fishing community—became South India’s foremost pioneer of trade unionism and early Indian Communism. Influenced by Buddhism and Marxism, Singaravelar organized India’s very first May Day (International Workers’ Day) celebration on 1 May 1923 at Madras Marina Beach, hoisting the red flag for the first time in India. He founded the Labour Kisan Party of Hindustan (1923), published the Tamil labour journal Thozhilalan ("Worker"), collaborated closely with Periyar during the Erode Plan (1931–32) to infuse socialist ideas into the Self-Respect Movement, and presided over the historic Kanpur Communist Conference (1925).',
          'Translating the Dravidian movement’s ideals into electoral democracy was Conjeevaram Natarajan Annadurai (1909–1969), affectionately known as "Arignar Anna" (Scholar Anna). Initially Periyar’s brilliant orator and editor of Viduthalai and Dravida Nadu (1942), Anna differed with Periyar on two key points: Anna viewed 15 August 1947 as a day of joy rather than mourning, and objected to Periyar’s 1949 marriage to Maniammai. On 17 September 1949, Anna founded the Dravida Munnetra Kazhagam (DMK) at Robinson Park, Madras. Leading the DMK to a historic electoral victory in 1967—ending uninterrupted Congress rule in Madras—Chief Minister Annadurai legalized Self-Respect Marriages (Hindu Marriage Tamil Nadu Amendment Act, 1967), introduced the subsidised One Rupee a Measure Rice (Padiyarisi) scheme, adopted the Two-Language Formula (Tamil and English), hosted the Second World Tamil Conference in Madras (1968), and fulfilled the decades-long aspiration of Tamil speakers by renaming Madras State as "Tamil Nadu" with effect from 14 January 1969.',
        ],
        subSections: [
          {
            heading: 'Madras Labour Union (1918) & B. P. Wadia',
            body: 'Before Singaravelar’s 1923 May Day, B. P. Wadia—a close associate of Annie Besant—and Thiru. Vi. Kalyanasundaranar founded the Madras Labour Union in April 1918 among Buckingham & Carnatic (B&C) Mill workers: the first organized trade union in India.',
          },
        ],
        primarySource: {
          quote:
            'Duty, Dignity, and Discipline (Kadamai, Kanniyam, Kattupaadu) must guide every citizen who wishes to build a just society.',
          attribution: 'Arignar C. N. Annadurai, Founding Motto of the DMK',
        },
      },
    },
    referenceTables: [
      {
        id: 'tnref-table-cms',
        title: 'Madras Presidency & Tamil Nadu Milestone Chief Ministers (1920–1969)',
        caption: 'Essential chronological sequence for TNPSC Unit VIII & Unit IX questions.',
        headers: ['Chief Minister / Premier', 'Tenure', 'Party', 'Landmark Reforms / Events'],
        rows: [
          ['A. Subbarayalu Reddiar', 'Dec 1920 – Jul 1921', 'Justice Party', 'First Chief Minister of Madras Presidency under Dyarchy'],
          ['Raja of Panagal (P. Ramarayaningar)', '1921 – 1926', 'Justice Party', 'Communal G.O.s (1921–22), Staff Selection Board (1924), HRE Act (1926), Women’s suffrage (1921)'],
          ['Dr. P. Subbarayan', '1926 – 1930', 'Independent (Swarajist support)', 'Muthiah Mudaliar’s revised Communal G.O. (1928); Madras Public Service Commission (1929); Annamalai Univ. (1929)'],
          ['B. Munusamy Naidu / Raja of Bobbili', '1930–32 / 1932–36', 'Justice Party', 'Depression-era administration; decline of zamindar faction'],
          ['C. Rajagopalachari (Rajaji)', '1937 – 1939', 'INC', 'Sales Tax (first in India), Prohibition in Salem, Temple Entry Act (1939), Compulsory Hindi controversy'],
          ['O. P. Ramaswamy Reddiyar', '1947 – 1949', 'INC', 'First CM of post-Independence Madras; Devadasi Abolition Act (Oct 1947); Zamindari Abolition Act (1948)'],
          ['K. Kamaraj (Perunthalaivar)', '1954 – 1963', 'INC', 'Reopened closed schools, Mid-Day Meal Scheme statewide, free uniforms, K-Plan (1963), industrial & dam expansion'],
          ['C. N. Annadurai (Arignar Anna)', '1967 – 1969', 'DMK', 'Legalized Self-Respect Marriages (1967), Two-Language Policy, Renamed state "Tamil Nadu" (14 Jan 1969)'],
        ],
      },
      {
        id: 'tnref-table-pioneers',
        title: 'Tamil Nadu Social Reformers, Organizations & Journals',
        caption: 'Direct factual matches tested repeatedly in TNPSC Group I–IV papers.',
        headers: ['Reformer', 'Organization / Institution', 'Journal / Book', 'Signature Contribution'],
        rows: [
          ['Ramalinga Adigal (Vallalar)', 'Samarasa Suddha Sanmarga Sangam; Satya Dharma Salai (1867)', 'Thiruvarutpa', 'Jeeva Karunyam; Vadalur free feeding hearth & Satya Gnana Sabhai (1872)'],
          ['Iyothee Thass Pandithar', 'Dravida Mahajana Sabha (1891); Sakya Buddhist Society (1898)', 'Oru Paisa Tamizhan (1907)', 'Pioneer of Adi-Dravida Tamil Buddhist identity & anti-caste scholarship'],
          ['Rettaimalai Srinivasan', 'Paraiyar Mahajana Sabha (1893)', 'Paraiyan (1893); Jeeviya Saritha Surukkam (1939)', 'Round Table Conference delegate (1930–31); Poona Pact signatory (1932)'],
          ['Periyar E. V. Ramasamy', 'Self-Respect Movement (1925); Dravidar Kazhagam (1944)', 'Kudi Arasu, Revolt, Puratchi, Pagutharivu, Viduthalai', 'Vaikom Satyagraha (1924), Self-Respect Marriages, rationalism & women’s equality'],
          ['Dr. Muthulakshmi Reddy', 'Avvai Home (1930); Adyar Cancer Institute (1954)', 'Legislative Bills & Reports', 'First woman MLA (1926); spearheaded abolition of Devadasi system'],
          ['M. Singaravelar', 'Labour Kisan Party of Hindustan (1923)', 'Thozhilalan', 'Celebrated India’s first May Day at Madras Marina (1 May 1923)'],
        ],
      },
    ],
    glossary: [
      { term: 'Communal G.O. (1921 & 1922)', meaning: 'Pioneering Justice Party government orders reserving seats in public employment for non-Brahmins, minorities, and Depressed Classes.' },
      { term: 'Vaikom Satyagraha (1924)', meaning: 'Non-violent temple-road entry agitation in Travancore where Periyar led Tamil volunteers and earned the title "Vaikom Veerar."' },
      { term: 'Self-Respect Marriage', meaning: 'Rationalist wedding conducted in Tamil without Brahmin priests, Sanskrit rituals, or dowry; legally validated in Tamil Nadu in 1967.' },
      { term: 'Cheranmahadevi Gurukulam Issue (1925)', meaning: 'Controversy over caste-segregated dining in V. V. S. Aiyar’s Congress-funded school that hastened Periyar’s exit from Congress.' },
      { term: 'Tanittamil Iyakkam (1916)', meaning: 'Pure Tamil Movement pioneered by Maraimalai Adigal and his daughter Neelambikai Ammaiyar to preserve Tamil linguistic purity.' },
      { term: 'Devadasi Abolition Act (1947)', meaning: 'Madras legislation championed by Dr. Muthulakshmi Reddy and Moovalur Ramamirtham banning dedication of women to temples.' },
    ],
  },

  'freedom-struggle': {
    moduleId: 'freedom-struggle',
    estimatedMinutes: 42,
    chapterIntroduction:
      'The Indian National Movement (1885–1947) was the largest mass anti-colonial struggle in modern world history. Evolving from early constitutional petitions and economic critiques of colonial drain into vibrant Swadeshi boycotts, courageous revolutionary underground networks, and nationwide Gandhian non-violent satyagrahas, the movement united diverse regions, languages, classes, and genders in the quest for Purna Swaraj (Complete Independence). Because this module accounts for the single largest share of questions in both UPSC CSE Prelims and TNPSC Group I–IV exams, this textbook chapter examines every phase in full causal continuity—including Tamil Nadu’s indispensable contribution through V. O. Chidambaranar, Subramania Bharati, Subramania Siva, Vanchinathan, Rajaji, and Tiruppur Kumaran, right through Netaji Subhas Chandra Bose’s Azad Hind Fauj and the final transfer of power in 1947.',
    learningObjectives: [
      'Trace pre-Congress political associations, the founding of the Indian National Congress (1885), the Economic Drain Theory, and the Moderate–Extremist ideological divide culminating in the 1907 Surat Split.',
      'Study Tamil Nadu’s militant Swadeshi era—V.O.C.’s Swadeshi Steam Navigation Company, Bharati’s nationalist press, the Ashe Murder (1911), Vedaranyam Salt March (1930), and Tiruppur Kumaran.',
      'Understand revolutionary nationalism (Anushilan Samiti, Ghadar Party, HSRA, Bhagat Singh, Surya Sen) and the Home Rule Leagues of Tilak and Annie Besant (1916).',
      'Master Mahatma Gandhi’s complete mass-movement arc—Champaran, Kheda, Ahmedabad, Rowlatt & Jallianwala Bagh, Non-Cooperation, Civil Disobedience, Quit India—and Subhas Chandra Bose’s Forward Bloc, INA, and 1945–1947 negotiations.',
    ],
    lessonProse: {
      'fs-1': {
        paragraphs: [
          'Organized Indian nationalism did not emerge overnight in 1885; it matured through regional associations formed by English-educated professionals, landlords, and journalists who recognized that British rule operated systematically to serve imperial economic interests. Early landmarks included the Landholders’ Society (1838), the Madras Native Association (1852, founded by Gazulu Lakshminarasu Chetty), the East India Association in London (1866, founded by Dadabhai Naoroji), the Poona Sarvajanik Sabha (1870, M. G. Ranade), the Indian Association of Calcutta (1876, Surendranath Banerjea and Ananda Mohan Bose), the Madras Mahajana Sabha (May 1884, M. Veeraraghavachariar, G. Subramania Iyer, and P. Ananda Charlu), and the Bombay Presidency Association (1885, Pherozeshah Mehta, K. T. Telang, and Badruddin Tyabji). Provoked by Lord Lytton’s reactionary policies—the Vernacular Press Act (1878), Arms Act (1878), reduction of the ICS upper age limit to 19, and the Ilbert Bill controversy (1883)—nationalist leaders realized the need for an all-India platform.',
          'On 28 December 1885, seventy-two delegates from across India assembled at Gokuldas Tejpal Sanskrit College in Bombay, convened with the organizational initiative of retired British civil servant Allan Octavian Hume, to establish the Indian National Congress (INC). Womesh Chandra Bonnerjee presided over the first session; notably, Madras sent 22 delegates, and G. Subramania Iyer (founder of The Hindu in 1878 and Swadesamitran in 1882) moved the very first resolution. Subsequent historic early presidents underscored the Congress’s all-India secular character: Dadabhai Naoroji (Calcutta, 1886), Badruddin Tyabji (first Muslim President, Madras, 1887), and George Yule (first European President, Allahabad, 1888).',
          'During the Moderate Phase (1885–1905), leaders like Dadabhai Naoroji, M. G. Ranade, Gopal Krishna Gokhale, Pherozeshah Mehta, and Romesh Chunder Dutt worked through "3 Ps"—Prayer, Petition, and Protest—demanding expansion of legislative councils, simultaneous ICS exams in India and England, and reduction of military spending. Their most profound and lasting contribution was the Economic Critique of British Imperialism: Dadabhai Naoroji’s monumental Poverty and Un-British Rule in India (1901) and R. C. Dutt’s Economic History of India demonstrated the "Drain of Wealth" theory, proving scientifically that India’s poverty was not natural but the direct product of one-way colonial remittances ("Home Charges"), de-industrialization of Indian textiles, and excessive land revenue.',
          'The turning point came when Viceroy Lord Curzon announced the Partition of Bengal on 16 October 1905—officially citing administrative convenience, but secretly intending to split the politically vibrant Bengali-speaking population along religious lines (East Bengal & Assam vs West Bengal). The reaction ignited the Swadeshi and Boycott Movement (1905–1908), led by the Extremist triumvirate "Lal-Bal-Pal"—Lala Lajpat Rai (Punjab), Bal Gangadhar Tilak (Maharashtra), and Bipin Chandra Pal (Bengal)—alongside Aurobindo Ghosh. Tilak thundered, "Swaraj is my birthright and I shall have it!" and used Ganapati (1893) and Shivaji (1895) festivals plus his newspapers Kesari (Marathi) and Mahratta (English) to mobilize ordinary citizens. Strategic disagreements over extending Swadeshi nationwide and selecting the Congress President led to the bitter Surat Split of December 1907 (presided over by Rash Behari Ghosh), where Moderates and Extremists parted ways for nine years until reuniting at the Lucknow Session of 1916.',
        ],
        subSections: [
          {
            heading: 'Role of the Early Nationalist Press',
            body: 'Before mass rallies, newspapers awakened national consciousness: The Hindu (1878) & Swadesamitran (1882) by G. Subramania Iyer; Amrita Bazar Patrika (1868, Sisir Kumar Ghosh—switched overnight to English to evade the 1878 Vernacular Press Act); Bengalee (Surendranath Banerjea); Kesari & Mahratta (Tilak); Rast Goftar (Dadabhai Naoroji); and Indian Mirror (Devendranath Tagore).',
          },
        ],
        primarySource: {
          quote:
            'The material drain from India is like a sponge soaking up all the good things from the banks of the Ganges and squeezing them down on the banks of the Thames.',
          attribution: 'John Sullivan (quoted by Dadabhai Naoroji in Drain Theory analyses)',
        },
      },
      'fs-2': {
        paragraphs: [
          'Tamil Nadu emerged as one of the fiercest southern strongholds of the Swadeshi Movement following Bipin Chandra Pal’s electrifying lectures on Madras Marina Beach in 1907. At the epicentre stood V. O. Chidambaram Pillai (V.O.C., 1872–1936), a brilliant lawyer from Ottapidaram honored as "Kappalottiya Tamizhan" (The Tamil Helmsman). Challenging the British India Steam Navigation Company’s coastal monopoly, V.O.C. launched the Swadeshi Steam Navigation Company in October 1906 at Tuticorin (Thoothukudi) and purchased two ships, S.S. Gallia and S.S. Lawoe, to operate between Tuticorin and Colombo. In February–March 1908, V.O.C. and fiery orator Subramania Siva organized the historic Coral Mill Workers’ Strike in Tuticorin—one of India’s earliest political-industrial strikes—winning higher wages and shorter hours.',
          'Alarmed by the Tirunelveli Uprising after V.O.C. and Subramania Siva were arrested on 12 March 1908 for planning to celebrate Bipin Chandra Pal’s release, British judge A. F. Pinhey handed V.O.C. a savage double life sentence (40 years of transportation, later reduced on appeal). Inside Coimbatore Central Jail, V.O.C. was subjected to inhuman rigours, famously yoked like an ox to pull an oil press (Chekkilutha Semmal), yet he composed enduring Tamil works and translated Tirukkural commentaries. Meanwhile, Subramania Siva—who later contracted leprosy in British prisons and was barred from travelling by train—walked across Tamil Nadu preaching patriotism and founded the Bharata Mata Ashram at Papparapatti (Dharmapuri).',
          'Giving immortal voice to this revolution was Mahakavi C. Subramania Bharati (1882–1921) of Ettayapuram. Serving as sub-editor of Swadesamitran and editor of the fiery weekly India (printed on red paper to signal revolutionary urgency) and the English journal Bala Bharata, Bharati fused Tamil literary genius with anti-colonial freedom, women’s emancipation, and abolition of caste. To escape British arrest warrants in 1908, Bharati shifted to French Pondicherry—which became a vibrant sanctuary for Tamil revolutionaries including V. V. S. Aiyar (who had worked at India House, London with Savarkar) and Aurobindo Ghosh. From Pondicherry, revolutionary ideas inspired the Bharata Mata Association founded by Nilakanta Brahmachari. On 17 June 1911, Vanchinathan (a forest guard from Shencottah trained in pistol shooting by V. V. S. Aiyar) assassinated Robert William D’Escourt Ashe, the repressive Collector of Tirunelveli, at Maniyachi Railway Junction (now Vanchi Maniyachi) before shooting himself to avoid capture.',
          'During the Gandhian era, Tamil Nadu sustained unbroken heroism. In April 1930, C. Rajagopalachari (Rajaji) led 100 hand-picked satyagrahis on the 150-mile Vedaranyam Salt March from Tiruchirappalli to Vedaranyam (13–30 April 1930), accompanied by the iconic marching song "Kaththiyindri Raththamindri Yuddham Ondru Varugudhu" composed by Namakkal Kavignar V. Ramalingam Pillai. Simultaneously, T. Prakasam and K. Nageswara Rao organized salt protests at Udayavanam near Madras, and Rukmini Lakshmipathi became the first woman imprisoned in the Salt Satyagraha. In 1927, S. N. Somayajulu led the Neill Statue Satyagraha in Madras demanding removal of Colonel James Neill’s offensive statue (finally shifted to the Madras Museum by Rajaji in 1937). On 11 January 1932, young weaver O. K. S. R. Kumaraswamy—immortalized as "Tiruppur Kumaran" (Kodi Kaatha Kumaran)—was fatally lathi-charged during a banned Desh Bandhu Youth Association march in Tiruppur, dying with his fingers locked tightly around the Indian nationalist flag.',
        ],
        subSections: [
          {
            heading: 'Other High-Yield Tamil Freedom Fighters',
            body: 'S. Satyamurti ("Silver-tongued orator", political mentor of K. Kamaraj, campaigned vigorously for the 1937 election and Poondi Reservoir—Satyamurti Sagar); K. Kamaraj (jailed in Vedaranyam and Quit India, later Chief Minister); Ambujammal & Padmasani Ammal (women’s khadi & satyagraha pioneers); and Captain Lakshmi Sahgal & Janaki Thevar (leaders of the INA Rani of Jhansi Regiment).',
          },
        ],
        primarySource: {
          quote:
            'A war is coming without a sword and without bloodshed; all who believe in truth’s eternity, come join this march!',
          attribution: 'Namakkal Kavignar V. Ramalingam Pillai, Marching Song of the 1930 Vedaranyam Salt Satyagraha',
        },
      },
      'fs-3': {
        paragraphs: [
          'When British repression crushed open Swadeshi protests after 1908, idealistic young Indians turned to underground revolutionary societies modeled on Irish nationalists and Russian nihilists. In Maharashtra, the Chapekar Brothers (Damodar and Balkrishna) had already assassinated Plague Commissioner Rand in Pune (1897), while Vinayak Damodar Savarkar organized Mitra Mela (1899) and the secret Abhinav Bharat Society (1904). In Bengal, Pramathanath Mitra, Barindra Kumar Ghosh, and Bhupendranath Dutta nurtured the Anushilan Samiti (1902) and Jugantar group. On 30 April 1908, eighteen-year-old Khudiram Bose and Prafulla Chaki hurled a bomb in Muzaffarpur targeting Magistrate Douglas Kingsford; Khudiram’s fearless martyrdom at the gallows galvanized Bengal, while Aurobindo Ghosh was acquitted in the Alipore Bomb Conspiracy Case thanks to the brilliant defence by Chittaranjan Das. Abroad, Shyamji Krishna Varma founded India House and The Indian Sociologist in London (1905)—where Madan Lal Dhingra shot Curzon Wyllie (1909)—while Madame Bhikaji Cama ("Mother of Indian Revolution") unfurled India’s earliest tricolour flag at the International Socialist Congress in Stuttgart, Germany in August 1907.',
          'During World War I, Indian migrants and ex-soldiers on North America’s Pacific coast founded the Ghadar Party in San Francisco in November 1913 under Lala Hardayal, Sohan Singh Bhakna, and Kartar Singh Sarabha, publishing the weekly Ghadar ("Revolt") to spark an armed uprising inside British Indian regiments. Though the planned February 1915 revolt was betrayed and the Komagata Maru incident (1914) deepened outrage, the Ghadar spirit laid secular, egalitarian revolutionary foundations in Punjab. In the 1920s, disillusionment after the sudden withdrawal of Non-Cooperation sparked a Second Revolutionary Wave led by the Hindustan Republican Association (HRA, founded 1924 by Ram Prasad Bismil, Sachindra Nath Sanyal, and Jogesh Chandra Chatterjee). After executing the famous Kakori Train Robbery (9 August 1925), key leaders including Bismil, Ashfaqulla Khan, Roshan Singh, and Rajendra Lahiri were hanged.',
          'Reorganizing the survivors at Feroz Shah Kotla in Delhi in September 1928, Chandrashekhar Azad and Bhagat Singh renamed the body the Hindustan Socialist Republican Association (HSRA), embracing explicit socialist goals alongside independence. When Lala Lajpat Rai died following brutal police lathi charges during an anti-Simon Commission protest in Lahore (November 1928), Bhagat Singh, Rajguru, and Sukhdev assassinated Assistant Superintendent J. P. Saunders in December 1928. On 8 April 1929, Bhagat Singh and Batukeshwar Dutt threw harmless smoke bombs into the Central Legislative Assembly "to make the deaf hear" against the Public Safety and Trade Disputes Bills, courting arrest to use the courtroom as a national pulpit. While Jatin Das died after a historic 63-day prison hunger strike for political prisoners’ rights (September 1929), Bhagat Singh, Rajguru, and Sukhdev were executed in Lahore Central Jail on 23 March 1931 (Shaheed Diwas). Simultaneously in Bengal, schoolteacher "Masterda" Surya Sen led the daring Chittagong Armoury Raid (18 April 1930) alongside brave women revolutionaries like Pritilata Waddedar and Kalpana Dutta.',
          'Operating constitutionally yet forcefully during World War I was the Home Rule Movement (1916–1918), which bridged the political vacuum between Swadeshi and Gandhi’s arrival. Two separate yet complementary leagues were formed to avoid friction: Bal Gangadhar Tilak launched his Indian Home Rule League in April 1916 (headquartered at Poona, covering Maharashtra excluding Bombay city, Karnataka, Central Provinces, and Berar), while Dr. Annie Besant founded her All-India Home Rule League in September 1916 (headquartered at Adyar, Madras, covering the rest of India with George Arundale as organizing secretary and B. P. Wadia & C. P. Ramaswami Aiyar as key aides). Through her newspapers New India and Commonweal, Besant popularized "Home Rule" (self-government within the Empire). The movement achieved two major victories: it facilitated the Lucknow Pact of December 1916—reuniting Moderates and Extremists and forging Congress–Muslim League unity—and compelled Secretary of State Edwin Montagu to issue the historic August Declaration of 20 August 1917 promising "progressive realization of responsible government in India."',
        ],
        subSections: [
          {
            heading: 'Why Bhagat Singh Marked an Ideological Leap',
            body: 'In essays like "Why I Am an Atheist" and his Naujawan Bharat Sabha (1926) manifesto, Bhagat Singh moved beyond individual heroism to argue that revolution was "not the cult of the bomb and pistol," but a systemic transformation ending both foreign rule and economic exploitation of peasants and workers.',
          },
        ],
        primarySource: {
          quote:
            'It takes a loud voice to make the deaf hear. Revolution is an inalienable right of mankind; freedom is an imperishable birthright of all.',
          attribution: 'HSRA Leaflet thrown in the Central Legislative Assembly by Bhagat Singh & B. K. Dutt, 8 April 1929',
        },
      },
      'fs-4': {
        paragraphs: [
          'Returning from twenty-one years of anti-apartheid Satyagraha in South Africa on 9 January 1915 (celebrated today as Pravasi Bharatiya Divas), Mohandas Karamchand Gandhi followed the advice of his political mentor Gopal Krishna Gokhale and spent a full year travelling across India to understand ordinary rural life. Between 1917 and 1918, Gandhi tested his weapon of Satyagraha (truth-force) in three localized struggles—remembered by aspirants as "CAK": first, the Champaran Satyagraha (Bihar, 1917, invited by Rajkumar Shukla), his first Civil Disobedience in India, abolishing the oppressive Tinkathia system forcing peasants to grow indigo on 3/20th of their land; second, the Ahmedabad Mill Strike (February–March 1918), his first Hunger Strike, winning a 35% plague-bonus wage hike for textile workers; and third, the Kheda Satyagraha (Gujarat, March 1918, assisted by Sardar Vallabhbhai Patel), his first Non-Cooperation, winning revenue suspension during crop failure.',
          'Gandhi entered all-India mass politics in 1919 against the draconian Rowlatt Act (Anarchical and Revolutionary Crimes Act), which authorized detention without trial ("No Dalil, No Vakil, No Appeal"). Protests peaked in Punjab: on Baisakhi day, 13 April 1919, Brigadier-General Reginald Dyer blocked the sole narrow exit of Jallianwala Bagh in Amritsar and ordered troops to fire without warning upon a peaceful crowd protesting the arrest of Dr. Saifuddin Kitchlew and Dr. Satyapal, killing hundreds. In protest, Rabindranath Tagore renounced his British Knighthood, and Gandhi returned his Kaiser-i-Hind medal. Uniting this outrage with Muslim anger over the dismemberment of the Ottoman Caliphate (Khilafat Movement led by the Ali Brothers—Shaukat Ali and Muhammad Ali), Gandhi launched the Non-Cooperation Movement (1 August 1920, ratified at the Nagpur Session, Dec 1920). Millions boycotted British courts, schools, titles, and foreign cloth while establishing national institutions like Jamia Millia Islamia, Kashi Vidyapeeth, and Gujarat Vidyapeeth. However, when an angry mob torched a police station killing 22 policemen at Chauri Chaura (Gorakhpur, 5 February 1922), Gandhi abruptly suspended the movement (12 February 1922), insisting that non-violence was non-negotiable. Following the suspension, C. R. Das and Motilal Nehru formed the Swaraj Party (1 January 1923) to enter legislatures and "wreck reforms from within," while "No-Changers" (Patel, Rajendra Prasad, Rajaji) focused on constructive village work.',
          'The next political storm erupted in 1927–1928 with the all-white Simon Commission ("Go Back Simon"), followed by the Motilal Nehru Report (1928) demanding Dominion Status. At the historic Lahore Congress Session (December 1929), presided over by Jawaharlal Nehru on the banks of the Ravi, Congress formally declared Purna Swaraj (Complete Independence) and celebrated 26 January 1930 as the first Independence Day. Launching the Civil Disobedience Movement, Gandhi undertook the iconic 240-mile Dandi Salt March from Sabarmati Ashram to Dandi (12 March – 6 April 1930) with 78 chosen followers, breaking the colonial salt monopoly by picking up natural salt. Across India, women poured onto the streets under Sarojini Naidu (Dharasana Salt Works raid), Khan Abdul Ghaffar Khan ("Frontier Gandhi") led the Red Shirts (Khudai Khidmatgar) in NWFP, and Rani Gaidinliu fought in Manipur. Following the Gandhi–Irwin Pact (5 March 1931), Gandhi attended the Second Round Table Conference in London as sole Congress representative, but talks deadlocked over communal electorates. When British Prime Minister Ramsay MacDonald announced the Communal Award (August 1932) creating separate electorates for Depressed Classes, Gandhi undertook a fast unto death in Yerwada Jail, leading to the Poona Pact (24 September 1932) with Dr. B. R. Ambedkar—replacing separate electorates with increased reserved seats within joint electorates.',
          'During World War II, after Viceroy Linlithgow dragged India into war without consulting Indian leaders (1939), Congress ministries resigned, the August Offer (1940) failed, Gandhi launched Individual Satyagraha (Oct 1940: Acharya Vinoba Bhave first, Jawaharlal Nehru second, Brahma Dutt third), and the Cripps Mission (March 1942)—dismissed by Gandhi as a "post-dated cheque on a crashing bank"—collapsed. On 8 August 1942, at Gowalia Tank Maidan (August Kranti Maidan) in Bombay, the AICC passed the historic Quit India Resolution, where Gandhi delivered his stirring mantra: "Do or Die" (Karo ya Maro). With the entire senior leadership arrested before dawn on 9 August ("Operation Zero Hour"), young socialist and underground leaders—Jayaprakash Narayan, Ram Manohar Lohia, Aruna Asaf Ali (who hoisted the tricolour at Gowalia Tank), and Usha Mehta (who ran the secret Congress Radio)—sustained nationwide defiance, while parallel national governments (Prati Sarkars) functioned in Ballia (Chittu Pandey), Tamluk (Jatiya Sarkar), and Satara (Nana Patil).',
        ],
        subSections: [
          {
            heading: 'Quick Sequence of the Three Round Table Conferences (1930–1932)',
            body: '1st RTC (Nov 1930 – Jan 1931): Boycotted by Congress; Dr. B. R. Ambedkar & Rettaimalai Srinivasan attended. 2nd RTC (Sep–Dec 1931): Gandhi attended as sole Congress delegate (Sarojini Naidu attended for Indian women). 3rd RTC (Nov–Dec 1932): Boycotted by Congress; led to the White Paper and the Government of India Act, 1935. Notably, Dr. B. R. Ambedkar and Tej Bahadur Sapru attended all three RTCs.',
          },
        ],
        primarySource: {
          quote:
            'Here is a mantra, a short one, that I give you. You may imprint it on your hearts and let every breath of yours give expression to it. The mantra is: "Do or Die." We shall either free India or die in the attempt.',
          attribution: 'Mahatma Gandhi, Quit India Speech at Gowalia Tank, Bombay, 8 August 1942',
        },
      },
      'fs-5': {
        paragraphs: [
          'Subhas Chandra Bose (1897–1945), revered nationwide as Netaji, represented the uncompromising, militant-socialist wing of the Indian National Movement. Born in Cuttack, Odisha, he secured fourth rank in the prestigious Indian Civil Service (ICS) exam in England in 1920, yet resigned immediately to serve the freedom struggle under his political mentor Deshbandhu Chittaranjan Das. Elected Congress President at the Haripura Session (1938), Bose set up the landmark National Planning Committee (chaired by Jawaharlal Nehru) to blueprint independent India’s industrial future. When Bose sought re-election at the Tripuri Session (1939), he defeated Gandhi’s preferred candidate Pattabhi Sitaramayya—prompting Gandhi’s famous remark, "Pattabhi’s defeat is my defeat." Facing deadlock over the Congress Working Committee, Bose resigned in April 1939 (Rajendra Prasad succeeded him) and founded the All India Forward Bloc on 3 May 1939 to rally radical left-wing nationalists.',
          'Placed under house arrest in Calcutta during World War II, Bose executed his legendary "Great Escape" in January 1941 disguised as a Pathan insurance agent named Ziauddin, travelling via Peshawar and Kabul to Moscow and Berlin. In Germany, he founded the Free India Centre and Azad Hind Radio, where Indian prisoners of war first greeted him as "Netaji" and coined the iconic greeting "Jai Hind." Meanwhile, in Southeast Asia, Captain Mohan Singh had organized Indian prisoners of war captured by Japan after the fall of Singapore (February 1942) into the first Indian National Army (INA), while veteran revolutionary Rash Behari Bose led the Indian Independence League. In July 1943, after a perilous 90-day submarine voyage from Germany to Japan, Netaji arrived in Singapore, formally assumed supreme command of the INA from Rash Behari Bose, and delivered his electrifying call: "Delhi Chalo!" and "Give me blood, and I shall give you freedom!"',
          'On 21 October 1943, Subhas Chandra Bose proclaimed the Provisional Government of Free India (Arzi Hukumat-e-Azad Hind) in Singapore, recognized by Japan and eight other Axis-aligned nations, and organized INA brigades named Gandhi, Nehru, Azad, and Subhas alongside the trailblazing all-women Rani of Jhansi Regiment commanded by Dr. Captain Lakshmi Sahgal (Swaminathan) of Madras. After Japan transferred administrative custody of the Andaman and Nicobar Islands—which Netaji renamed Shaheed and Swaraj Islands—INA troops fought alongside Japanese forces in the Imphal–Kohima campaign, with Colonel Shaukat Malik hoisting the Indian tricolour on Indian mainland soil at Moirang (Manipur) on 14 April 1944. Though harsh monsoons, supply collapse, and Japan’s defeat forced an INA retreat—and Netaji was reported killed in a plane crash at Taihoku (Taipei) on 18 August 1945—the INA’s deepest strategic triumph came right after the war.',
          'When the British put three INA officers—Major General Shah Nawaz Khan (a Muslim), Colonel Prem Kumar Sahgal (a Hindu), and Colonel Gurbaksh Singh Dhillon (a Sikh)—on public court-martial trial at Delhi’s Red Fort in November 1945, an unprecedented wave of Hindu-Muslim-Sikh solidarity swept India. Top Congress lawyers led by Bhulabhai Desai, Tej Bahadur Sapru, Kailash Nath Katju, Asaf Ali, and Jawaharlal Nehru defended them. Combined with the Royal Indian Navy (RIN) Mutiny on HMIS Talwar in Bombay (February 1946), the British realized they could no longer rely on the Indian armed forces to hold the Raj. Rapid negotiations followed: the Cabinet Mission Plan (1946: Pethick-Lawrence, Stafford Cripps, A. V. Alexander) proposed a three-tier federal Union and Constituent Assembly; the Interim Government took office under Jawaharlal Nehru (2 September 1946); Prime Minister Clement Attlee announced British withdrawal by June 1948 (20 February 1947); and Viceroy Lord Mountbatten unveiled the 3 June Plan (Mountbatten Plan), enacted by the British Parliament as the Indian Independence Act (18 July 1947), bringing free India into existence at midnight on 15 August 1947.',
        ],
        subSections: [
          {
            heading: 'Final Constitutional Countdown (1944–1947)',
            body: 'C. R. Formula (1944) → Wavell Plan & Simla Conference (June 1945) → INA Red Fort Trials (Nov 1945) → RIN Mutiny (Feb 1946) → Cabinet Mission (Mar–May 1946) → Direct Action Day (16 Aug 1946) → Interim Government (2 Sep 1946) → Attlee’s Statement (20 Feb 1947) → Mountbatten / 3 June Plan (1947) → Radcliffe Boundary Award & Independence (15 Aug 1947).',
          },
        ],
        primarySource: {
          quote:
            'Freedom is not given; it is taken. Give me blood, and I promise you freedom! On to Delhi (Delhi Chalo)!',
          attribution: 'Netaji Subhas Chandra Bose, Address to the Indian National Army in Burma, July 1944',
        },
      },
    },
    referenceTables: [
      {
        id: 'fs-table-sessions',
        title: 'Landmark Indian National Congress (INC) Sessions (1885–1946)',
        caption: 'Among the most frequently tested chronological & president-matching questions in UPSC and TNPSC.',
        headers: ['Year & Venue', 'President', 'Historic Significance'],
        rows: [
          ['1885, Bombay', 'W. C. Bonnerjee', 'Founding session (72 delegates); A. O. Hume General Secretary'],
          ['1887, Madras', 'Badruddin Tyabji', 'First Muslim President of INC'],
          ['1888, Allahabad', 'George Yule', 'First European President of INC'],
          ['1905, Banaras / 1906, Calcutta', 'G. K. Gokhale / Dadabhai Naoroji', 'Swadeshi endorsed; "Swaraj" first explicitly adopted as goal (1906)'],
          ['1907, Surat', 'Rash Behari Ghosh', 'Surat Split between Moderates and Extremists'],
          ['1916, Lucknow', 'Ambica Charan Mazumdar', 'Lucknow Pact: Moderate–Extremist reunion + Congress–League accord'],
          ['1917, Calcutta', 'Dr. Annie Besant', 'First Woman President of INC'],
          ['1924, Belgaum', 'Mahatma Gandhi', 'Only INC session ever presided over by Mahatma Gandhi'],
          ['1925, Kanpur', 'Sarojini Naidu', 'First Indian Woman President of INC'],
          ['1929, Lahore', 'Jawaharlal Nehru', 'Purna Swaraj resolution; 26 Jan 1930 declared Independence Day'],
          ['1931, Karachi', 'Sardar Vallabhbhai Patel', 'Resolutions on Fundamental Rights & National Economic Programme'],
          ['1938, Haripura / 1939, Tripuri', 'Subhas Chandra Bose', 'National Planning Committee (1938); Bose resigned after Tripuri → Forward Bloc'],
          ['1946, Meerut', 'J. B. Kripalani', 'President at the time of Indian Independence (August 1947)'],
        ],
      },
      {
        id: 'fs-table-movements',
        title: 'Major Gandhian Movements & Parallel Tamil Nadu Landmarks',
        caption: 'Connect all-India phases directly with Tamil Nadu exam events.',
        headers: ['National Movement', 'Years', 'Key National Trigger & Turning Point', 'Parallel Tamil Nadu Landmark'],
        rows: [
          ['Swadeshi & Boycott', '1905–1908', 'Curzon’s Partition of Bengal (16 Oct 1905); Lal-Bal-Pal', 'V.O.C.’s Swadeshi Steam Navigation Co. (1906); Coral Mill Strike (1908); Bharati’s India'],
          ['Home Rule Movement', '1916–1918', 'Tilak (Poona) & Annie Besant (Adyar); Montagu Declaration (1917)', 'Adyar HQ; New India & Commonweal; Madras Dravidian debates'],
          ['Non-Cooperation & Khilafat', '1920–1922', 'Rowlatt Act & Jallianwala Bagh (1919); halted after Chauri Chaura (Feb 1922)', 'Periyar led toddy-shop picketing; Rajaji & S. Srinivasa Iyengar led Madras boycott'],
          ['Civil Disobedience (Salt)', '1930–1934', 'Dandi March (12 Mar–6 Apr 1930); Gandhi–Irwin Pact (1931); Poona Pact (1932)', 'Rajaji’s Vedaranyam Salt March (Apr 1930); Rukmini Lakshmipathi; Tiruppur Kumaran (1932)'],
          ['Quit India Movement', '1942–1944', 'Failure of Cripps Mission; "Do or Die" (8 Aug 1942); Underground Radio', 'Kamaraj’s underground network; Kulasekarapattinam & Devakottai uprisings'],
        ],
      },
    ],
    glossary: [
      { term: 'Drain of Wealth Theory', meaning: 'Dadabhai Naoroji’s economic analysis proving Britain systematically transferred India’s surplus capital to England without equivalent return.' },
      { term: 'Tinkathia System', meaning: 'Exploitative plantation rule in Champaran (Bihar) forcing peasants to cultivate indigo on 3/20th of their land, abolished after Gandhi’s 1917 Satyagraha.' },
      { term: 'Purna Swaraj', meaning: 'Complete Independence declared as Congress’s goal at the Lahore Session (Dec 1929) under Jawaharlal Nehru.' },
      { term: 'Poona Pact (1932)', meaning: 'Agreement signed between B. R. Ambedkar and Madan Mohan Malaviya (for Gandhi) replacing separate electorates for Depressed Classes with increased reserved seats.' },
      { term: 'Forward Bloc (1939)', meaning: 'Left-wing political platform founded by Subhas Chandra Bose after resigning the Congress presidency following the Tripuri crisis.' },
      { term: 'Red Fort Trials (1945)', meaning: 'Public court-martial of INA officers Shah Nawaz Khan, P. K. Sahgal, and G. S. Dhillon that sparked nationwide patriotic unity.' },
    ],
  },

  'post-independence-culture': {
    moduleId: 'post-independence-culture',
    estimatedMinutes: 30,
    chapterIntroduction:
      'Winning political freedom on 15 August 1947 was only the beginning of modern nation-building. Independent India faced monumental challenges: drafting a sovereign democratic Constitution guaranteeing justice and equality for every citizen, integrating over 560 princely states, reorganizing states along linguistic lines, nurturing grassroots village democracy through Panchayati Raj, balancing Centre–State federalism, and lifting millions out of poverty through planned economic development. Alongside this constitutional and institutional journey, this chapter covers India’s rich cultural heritage—classical music, dance, painting, science, literature—and key world-history thinkers who regularly appear in TNPSC and UPSC general studies papers.',
    learningObjectives: [
      'Master the composition, landmark dates, key committees, and architects of the Constituent Assembly of India led by Dr. Rajendra Prasad and Dr. B. R. Ambedkar.',
      'Trace post-Independence political consolidation—Sardar Patel’s integration of princely states, linguistic reorganization, India’s Prime Ministers, and landmark Indian "Firsts."',
      'Compare every major Panchayati Raj Committee (Balwant Rai Mehta to L. M. Singhvi), Centre–State Relations Commission (Rajamannar, Sarkaria, Punchhi), and Five-Year Plan model.',
      'Connect Indian classical arts, Carnatic music pioneers, Nobel laureates, scientists, and world-history figures frequently asked in static GK and UPSC/TNPSC Culture questions.',
    ],
    lessonProse: {
      'pic-1': {
        paragraphs: [
          'The Constitution of India was drafted by the Constituent Assembly, constituted in November 1946 under the framework of the Cabinet Mission Plan. Its 389 original members (reduced to 299 after Partition) were partly elected indirectly by provincial legislative assemblies through proportional representation and partly nominated by princely states. The Assembly held its historic first sitting on 9 December 1946, with its oldest member Dr. Sachchidananda Sinha serving as temporary Chairman (following French convention). On 11 December 1946, Dr. Rajendra Prasad was elected permanent President, H. C. Mukherjee (and later V. T. Krishnamachari) served as Vice-President, and Sir Benegal Narsing (B. N.) Rau was appointed Constitutional Advisor—preparing the crucial initial structural draft. On 13 December 1946, Jawaharlal Nehru moved the visionary "Objectives Resolution," adopted unanimously on 22 January 1947, which later became the philosophical core of our Preamble.',
          'The actual text of the world’s longest written Constitution was painstakingly sculpted by the seven-member Drafting Committee, appointed on 29 August 1947 under the chairmanship of Dr. Bhimrao Ramji Ambedkar ("Father of the Indian Constitution" and "Modern Manu"). The other six members—frequently tested in TNPSC and UPSC matching questions—were N. Gopalaswami Ayyangar, Alladi Krishnaswami Ayyar, Dr. K. M. Munshi, Syed Mohammad Saadullah, N. Madhava Rau (who replaced B. L. Mitter), and T. T. Krishnamachari (who replaced D. P. Khaitan upon his death in 1948). Over 2 years, 11 months, and 18 days across 11 sessions, the Assembly scrutinized 7,635 amendments before adopting the Constitution on 26 November 1949 (Constitution Day / Samvidhan Divas) and bringing it fully into force on 26 January 1950 (Republic Day)—deliberately chosen to honour the 1930 Purna Swaraj Day.',
          'India’s constitutional architects drew eclectically from global democratic experience while adapting every provision to Indian realities: the structural blueprint (federal scheme, Governor’s office, judiciary, Public Service Commissions) came largely from the Government of India Act, 1935; Parliamentary government, rule of law, and single citizenship from the United Kingdom; Fundamental Rights, judicial review, and impeachment from the United States; Directive Principles of State Policy (DPSP) from Ireland; Federation with a strong Centre and residuary powers from Canada; Concurrent List and joint sitting from Australia; Emergency suspension of rights from Weimar Germany; Constitutional Amendment procedure from South Africa; Fundamental Duties (added later by the 42nd Amendment, 1976 via Swaran Singh Committee) from the USSR; and the Preamble ideals of Liberty, Equality, and Fraternity from the French Revolution.',
          'Beyond the original Assembly, leading constitutional scholars shaped how Indian federalism and rights are studied in competitive exams: K. C. Wheare famously characterized India as "Quasi-Federal"; Granville Austin called Indian federalism "Cooperative Federalism" and described the Constitution as a "seamless web" of democracy, social revolution, and national unity; Sir Ivor Jennings called it a "federation with a strong centralizing tendency"; and Nani Palkhivala hailed the Preamble as the "Identity Card of the Constitution." Equally memorable is Dr. Ambedkar’s description of Article 32 (Right to Constitutional Remedies) as "the very heart and soul of the Constitution."',
        ],
        subSections: [
          {
            heading: 'Major Constituent Assembly Committees & Chairmen',
            body: 'Union Powers, Union Constitution & States Committees: Jawaharlal Nehru · Provincial Constitution & Advisory Committee on Fundamental Rights/Minorities: Sardar Vallabhbhai Patel · Rules of Procedure & Steering Committee: Dr. Rajendra Prasad · Fundamental Rights Sub-Committee: J. B. Kripalani · Minorities Sub-Committee: H. C. Mukherjee · Drafting Committee: Dr. B. R. Ambedkar.',
          },
        ],
        primarySource: {
          quote:
            'If I was asked to name any particular article in this Constitution as the most important—an article without which this Constitution would be a nullity—I could not refer to any other article except this one (Article 32). It is the very soul of the Constitution and the very heart of it.',
          attribution: 'Dr. B. R. Ambedkar, Constituent Assembly Debates, 9 December 1948',
        },
      },
      'pic-2': {
        paragraphs: [
          'The most urgent survival test for newly independent India was the political integration of 565 princely states, which Britain had technically released from paramountcy. Serving as Deputy Prime Minister and Home Minister, Sardar Vallabhbhai Patel—known as the "Iron Man of India" and the "Bismarck of India"—worked seamlessly with States Department Secretary V. P. Menon to persuade almost every prince to sign the Instrument of Accession before 15 August 1947. Only three states resisted initially, each resolved decisively: Junagadh integrated via a popular plebiscite (February 1948); Hyderabad was integrated through police action known as "Operation Polo" (September 1948); and Jammu & Kashmir acceded on 26 October 1947 when Maharaja Hari Singh signed the Instrument of Accession following tribal invasion from Pakistan. Later, French enclaves (Pondicherry, Karaikal, Mahe, Yanam) transferred de facto in 1954 (de jure 1962), and Portuguese Goa, Daman, and Diu were liberated through "Operation Vijay" in December 1961.',
          'Simultaneously, public demand grew for redrawing colonial provincial boundaries along linguistic lines. Though early panels—the S. K. Dhar Commission (1948) and the JVP Committee (Jawaharlal Nehru, Vallabhbhai Patel, Pattabhi Sitaramayya, 1948)—cautioned against linguistic division, the martyrdom of Potti Sriramulu after a 56-day hunger strike compelled the creation of Andhra State (India’s first linguistic state) on 1 October 1953. Consequently, the government appointed the States Reorganisation Commission (December 1953) chaired by Justice Fazl Ali with H. N. Kunzru and K. M. Panikkar. Implementing its recommendations via the States Reorganisation Act (1956) and the 7th Constitutional Amendment, India abolished the A-B-C-D state categories and created 14 states and 6 Union Territories.',
          'India’s democratic maturity was anchored by its founding leadership and constitutional milestones. Jawaharlal Nehru (1947–1964) established parliamentary conventions, the Non-Aligned Movement (NAM, with Tito and Nasser, Belgrade 1961), Panchsheel principles (1954), and premier institutions (IITs, AIIMS, BARC, ISRO’s precursor INCOSPAR). Lal Bahadur Shastri (1964–1966) gave the stirring slogan "Jai Jawan, Jai Kisan" during the 1965 War and initiated the Green and White Revolutions. Indira Gandhi (1966–1977, 1980–1984) nationalized 14 banks (1969), abolished Privy Purses (26th Amendment, 1971), led India to victory in the 1971 Bangladesh Liberation War, oversaw the Smiling Buddha nuclear test at Pokhran (1974), and faced the Emergency (1975–1977), after which Morarji Desai headed India’s first non-Congress Janata government (1977–1979). Later, Rajiv Gandhi lowered the voting age from 21 to 18 (61st Amendment, 1988) and pioneered telecom and IT, while P. V. Narasimha Rao and Finance Minister Dr. Manmohan Singh ushered in the transformative 1991 Liberalization, Privatization, and Globalization (LPG) economic reforms.',
          'Competitive exams also regularly test India’s landmark "Firsts" across governance and public life: Dr. Rajendra Prasad (first President), Dr. S. Radhakrishnan (first Vice-President), C. Rajagopalachari (first and only Indian Governor-General of free India), G. V. Mavalankar (first Lok Sabha Speaker), Sukumar Sen (first Chief Election Commissioner), Justice Harilal J. Kania (first Chief Justice of India), Sarojini Naidu (first woman Governor of an Indian state—UP), Sucheta Kripalani (first woman Chief Minister—UP), Vijayalakshmi Pandit (first woman President of the UN General Assembly), Justice Fathima Beevi (first woman Supreme Court Judge), and V. N. Narahari Rao (first CAG of India).',
        ],
        subSections: [
          {
            heading: 'Landmark Supreme Court & Constitutional Milestones',
            body: 'Shankari Prasad (1951) → Golaknath (1967) → Kesavananda Bharati (24 April 1973, 13-judge bench propounding the "Basic Structure Doctrine") → Maneka Gandhi (1978, expanding Article 21 to "due process") → Minerva Mills (1980, harmony between Fundamental Rights and DPSP) → S. R. Bommai (1994, curbing misuse of President’s Rule under Article 356).',
          },
        ],
        primarySource: {
          quote:
            'Long years ago we made a tryst with destiny, and now the time comes when we shall redeem our pledge... At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.',
          attribution: 'Jawaharlal Nehru, Constituent Assembly Address, Midnight of 14–15 August 1947',
        },
      },
      'pic-3': {
        paragraphs: [
          'True to Mahatma Gandhi’s dream of Gram Swaraj and Article 40 of the Directive Principles, independent India built a multi-tier system of democratic decentralization. After the Community Development Programme (1952) failed to evoke mass participation, the Balwant Rai Mehta Committee (1957) recommended a three-tier Panchayati Raj system (Gram Panchayat at village, Panchayat Samiti at block, Zila Parishad at district). Accepting this, Prime Minister Jawaharlal Nehru inaugurated India’s first Panchayati Raj system at Nagaur, Rajasthan on 2 October 1959, followed immediately by Andhra Pradesh (11 October 1959). Subsequent panels refined the framework: the Ashok Mehta Committee (1977) proposed a two-tier model (Zila Parishad & Mandal Panchayat) with open party participation; the G. V. K. Rao Committee (1985) warned against "grass without roots" bureaucratization; and the L. M. Singhvi Committee (1986) recommended granting explicit Constitutional status to Panchayats. This vision triumphed with the 73rd Constitutional Amendment Act (1992, effective 24 April 1993 — National Panchayati Raj Day), adding Part IX and the 11th Schedule (29 subjects), alongside the 74th Amendment Act adding Part IX-A and the 12th Schedule (18 subjects) for Urban Local Bodies.',
          'Balancing India’s quasi-federal union required periodic review of Centre–State relations. Pioneering this debate, the Tamil Nadu Government under M. Karunanidhi appointed India’s very first state-level committee—the Rajamannar Committee (1969, chaired by Dr. P. V. Rajamannar with Dr. A. Lakshmanaswami Mudaliar and P. Chandra Reddy)—which boldy recommended establishing an Inter-State Council, abolishing Articles 356/357/365, and transferring key subjects to the State List. At the national level, the Sarkaria Commission (appointed 1983, report 1988, headed by Justice R. S. Sarkaria) advocated "cooperative federalism," sparing use of Article 356 only as a last resort, appointing non-partisan Governors after consulting the Chief Minister, and setting up a permanent Inter-State Council under Article 263 (implemented in 1990). Later, the Punchhi Commission (2007–2010, chaired by former CJI Madan Mohan Punchhi) recommended fixed five-year tenures and impeachment procedures for Governors.',
          'On the economic front, inspired by Soviet planning and the pre-Independence Bombay Plan (1944), India established the Planning Commission (an extra-constitutional advisory body chaired ex-officio by the Prime Minister) on 15 March 1950, and the National Development Council (NDC) in August 1952. Twelve Five-Year Plans guided India’s growth from 1951 to 2017: the First Plan (1951–56, Harrod–Domar model) prioritized agriculture and giant multipurpose dams like Bhakra-Nangal and Hirakud; the Second Plan (1956–61, P. C. Mahalanobis model) prioritized heavy industry (Bhilai, Durgapur, Rourkela steel plants); the Third Plan (1961–66, Gadgil Yojana) was disrupted by wars (1962, 1965) and severe drought, leading to three Annual Plans ("Plan Holiday," 1966–69) during which Dr. M. S. Swaminathan spearheaded India’s Green Revolution; the Fifth Plan (1974–79, D. P. Dhar) popularized "Garibi Hatao" (Poverty Eradication); and the Eighth Plan (1992–97) introduced indicative planning following the 1991 LPG reforms. On 1 January 2015, the Planning Commission was replaced by NITI Aayog (National Institution for Transforming India) to foster cooperative and competitive federalism.',
        ],
        subSections: [
          {
            heading: 'Key Features of the 73rd Constitutional Amendment (1992)',
            body: 'Mandatory Gram Sabha; uniform 3-tier Panchayats (states with population under 20 lakh may skip intermediate tier); fixed 5-year term with elections within 6 months of dissolution; minimum one-third reservation for women (now 50% in Tamil Nadu & several states); reservation for SC/ST proportional to population; State Election Commission (Art. 243K) and State Finance Commission (Art. 243I).',
          },
        ],
        primarySource: {
          quote:
            'True democracy cannot be worked by twenty men sitting at the centre. It has to be worked from below by the people of every village.',
          attribution: 'Mahatma Gandhi, Harijan (1948), Philosophical Inspiration for Article 40 & the 73rd Amendment',
        },
      },
      'pic-4': {
        paragraphs: [
          'India’s artistic and musical heritage represents one of the world’s longest unbroken living traditions, grounded in Bharata Muni’s ancient treatise Natyasastra (c. 2nd century BCE – 2nd century CE). Indian classical music bifurcated during the medieval period into Hindustani (North Indian, shaped by Amir Khusrau, Tansen, and Gharana lineages) and Carnatic (South Indian, systematized by Purandara Dasa—"Pitamaha of Carnatic Music"—and elevated to timeless perfection by the "Trinity of Carnatic Music" born in Tiruvarur, Tamil Nadu: Tyagaraja, Muthuswami Dikshitar, and Syama Sastri). Alongside them, Tamil Isai (ancient Pann music) was preserved by the Thevaram trio and championed in modern times by Abraham Pandithar and Raja Sir Annamalai Chettiar.',
          'The Sangeet Natak Akademi recognizes eight classical dance forms of India, each tied to a specific region and aesthetic grammar—frequently matched in UPSC and TNPSC exams: Bharatanatyam (Tamil Nadu, revived from Sadir by E. Krishna Iyer and Rukmini Devi Arundale at Kalakshetra, 1936), Kathakali and Mohiniyattam (Kerala), Kuchipudi (Andhra Pradesh), Odissi (Odisha), Manipuri (Manipur), Kathak (North India), and Sattriya (Assam, founded by Vaishnava saint Srimanta Sankardeva). In visual arts, India’s mural heritage shines from Ajanta and Ellora (Maharashtra) and Bagh (Madhya Pradesh) to Sittanavasal Jain murals (Pudukkottai, Tamil Nadu) and Brihadeeswarar Chola frescoes, while modern Indian painting was transformed by Raja Ravi Varma (oil portraiture of Indian epics) and Abanindranath Tagore (Bengal School of Art, famous for painting "Bharat Mata" in 1905).',
          'Modern India also produced towering figures in science, literature, and cinema who carried Indian intellect globally. In science, Sir C. V. Raman won Asia’s first Nobel Prize in Science (Physics, 1930) for discovering the Raman Effect (28 February, celebrated as National Science Day); Srinivasa Ramanujan revolutionized number theory; Satyendra Nath Bose pioneered quantum statistics (Bose–Einstein Condensate / Bosons); Dr. Homi J. Bhabha fathered India’s Atomic Energy Programme; Dr. Vikram Sarabhai founded ISRO and India’s Space Programme; Dr. M. S. Swaminathan led India’s Green Revolution; Dr. Verghese Kurien spearheaded Operation Flood (White Revolution); and Dr. A. P. J. Abdul Kalam ("Missile Man of India" and 11th President) guided the Integrated Guided Missile Development Programme (Agni, Prithvi). In literature, Rabindranath Tagore became Asia’s first Nobel Laureate (Literature, 1913 for Gitanjali), while Tamil literary giants like Bharathidasan ("Puratchi Kavingnar"), Kalki Krishnamurthy, Pudhumaipithan, and Jayakanthan enriched modern Indian letters.',
          'Finally, UPSC and TNPSC General Studies papers frequently reference foundational World History figures whose revolutions and ideas influenced India’s own Constitution and freedom struggle: Montesquieu (The Spirit of the Laws — Separation of Powers), Jean-Jacques Rousseau (The Social Contract — "Man is born free, and everywhere he is in chains," inspiring the French Revolution of 1789), Voltaire (freedom of expression), Karl Marx & Friedrich Engels (Communist Manifesto, 1848 & Das Kapital), Giuseppe Mazzini and Garibaldi (Italian Unification, deeply inspiring Savarkar and Lala Lajpat Rai), Abraham Lincoln (American abolition & Gettysburg definition of democracy), Vladimir Lenin (1917 Bolshevik Revolution), Woodrow Wilson (Fourteen Points & League of Nations), and Nelson Mandela (South African anti-apartheid icon inspired by Gandhi).',
        ],
        subSections: [
          {
            heading: 'Indian & Indian-Origin Nobel Laureates (Must-Know Chronology)',
            body: 'Rabindranath Tagore (Literature, 1913) · C. V. Raman (Physics, 1930) · Hargobind Khorana (Medicine, 1968) · Mother Teresa (Peace, 1979) · Subrahmanyan Chandrasekhar (Physics, 1983) · Amartya Sen (Economics, 1998) · Venkatraman Ramakrishnan (Chemistry, 2009) · Kailash Satyarthi (Peace, 2014) · Abhijit Banerjee (Economics, 2019).',
          },
        ],
        primarySource: {
          quote:
            'Where the mind is without fear and the head is held high; where knowledge is free... into that heaven of freedom, my Father, let my country awake.',
          attribution: 'Rabindranath Tagore, Gitanjali (Nobel Prize in Literature, 1913)',
        },
      },
    },
    referenceTables: [
      {
        id: 'pic-table-committees',
        title: 'Panchayati Raj & Centre–State Relations Committees',
        caption: 'Exact years, chairpersons, and signature recommendations tested across TNPSC & UPSC Polity.',
        headers: ['Committee / Commission', 'Year', 'Category', 'Signature Recommendation'],
        rows: [
          ['Balwant Rai Mehta Committee', '1957', 'Panchayati Raj', '3-tier Panchayati Raj (Gram, Block, District); launched at Nagaur (2 Oct 1959)'],
          ['Ashok Mehta Committee', '1977', 'Panchayati Raj', '2-tier model (Zila Parishad & Mandal Panchayat); official party participation'],
          ['G. V. K. Rao Committee', '1985', 'Panchayati Raj', 'District as basic planning unit; warned of "grass without roots"'],
          ['L. M. Singhvi Committee', '1986', 'Panchayati Raj', 'Constitutional recognition for Panchayats & Nyaya Panchayats'],
          ['Rajamannar Committee (TN Govt)', '1969', 'Centre–State', 'First state-level federal review; proposed abolishing Art. 356 & forming Inter-State Council'],
          ['Sarkaria Commission', '1983 (Rep. 1988)', 'Centre–State', 'Permanent Inter-State Council (Art. 263); use Art. 356 only as last resort'],
          ['Punchhi Commission', '2007 (Rep. 2010)', 'Centre–State', 'Fixed 5-year tenure & impeachment process for Governors; localized emergency'],
        ],
      },
      {
        id: 'pic-table-plans',
        title: 'Key Five-Year Plans & Classical Culture Quick-Match',
        caption: 'High-yield static pairings for Group I, II, IV and UPSC Prelims.',
        headers: ['Plan / Cultural Domain', 'Period / Region', 'Architect / Exponent', 'Core Exam Fact'],
        rows: [
          ['First Five-Year Plan', '1951–1956', 'Harrod–Domar Model', 'Agriculture, irrigation, Bhakra-Nangal & Hirakud dams; exceeded growth target'],
          ['Second Five-Year Plan', '1956–1961', 'P. C. Mahalanobis', 'Rapid heavy industrialization; Bhilai (USSR), Durgapur (UK), Rourkela (Germany) steel plants'],
          ['Fifth Five-Year Plan', '1974–1979', 'D. P. Dhar', 'Garibi Hatao (poverty eradication) & self-reliance; Minimum Needs Programme'],
          ['Eighth Five-Year Plan', '1992–1997', 'Rao–Manmohan Model', 'Post-1991 LPG reforms; indicative planning & human resource development'],
          ['Carnatic Music Trinity', '18th–19th c., Tiruvarur (TN)', 'Tyagaraja, Dikshitar, Syama Sastri', 'Pillar composers of South Indian classical music; Purandara Dasa = Pitamaha'],
          ['Classical Dances of South India', 'TN / Kerala / AP', 'Rukmini Devi Arundale (Kalakshetra)', 'Bharatanatyam (TN), Kathakali & Mohiniyattam (Kerala), Kuchipudi (AP)'],
        ],
      },
    ],
    glossary: [
      { term: 'Objectives Resolution (1946)', meaning: 'Historic charter moved by Jawaharlal Nehru on 13 December 1946 defining India as a sovereign democratic republic; basis of the Preamble.' },
      { term: 'Basic Structure Doctrine (1973)', meaning: 'Landmark Supreme Court ruling in Kesavananda Bharati holding that Parliament cannot amend away the Constitution’s foundational identity.' },
      { term: 'Operation Polo (1948)', meaning: 'Five-day Indian police action that integrated the princely state of Hyderabad into the Indian Union.' },
      { term: '73rd Constitutional Amendment (1992)', meaning: 'Landmark law granting constitutional status to Panchayati Raj Institutions via Part IX and the 11th Schedule (29 subjects).' },
      { term: 'Mahalanobis Model', meaning: 'Economic strategy of the Second Five-Year Plan (1956–61) prioritizing heavy capital-goods industries for long-term self-reliance.' },
      { term: 'NITI Aayog (2015)', meaning: 'National Institution for Transforming India—policy think-tank replacing the Planning Commission to promote cooperative federalism.' },
    ],
  },
};
