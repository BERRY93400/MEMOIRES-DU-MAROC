// VIP Marocain — rubriques « Actualités du Maroc » et « Maroc 2030 ».
// Articles originaux FR/EN, sources citées, faits vérifiés (recherche/ du projet).
// Mise à jour hebdomadaire : ajouter une entrée ici + le fichier markdown dans actualites/.
export const CATEGORIES = {
  patrimoine: { fr: 'Patrimoine', en: 'Heritage', ar: 'التراث', es: 'Patrimonio' },
  culture: { fr: 'Culture', en: 'Culture', ar: 'الثقافة', es: 'Cultura' },
  histoire: { fr: 'Histoire', en: 'History', ar: 'التاريخ', es: 'Historia' },
  sport: { fr: 'Sport', en: 'Sport', ar: 'الرياضة', es: 'Deporte' },
  infrastructures: { fr: 'Infrastructures', en: 'Infrastructure', ar: 'البنية التحتية', es: 'Infraestructuras' },
};

export const ARTICLES = [
  {
    "id": "maroc-2030-quotas-fifa",
    "rubrique": "maroc2030",
    "categorie": "sport",
    "publie": "2026-12-17",
    "maj": "2026-12-17",
    "fichier": "actualites/maroc-2030-quotas-fifa.md",
    "image": {
      "src": "src/assets/vip/hero-vip.webp",
      "alt": {
        "fr": "Visuel VIP Marocain — le Maroc accueille le monde",
        "en": "VIP Marocain visual — Morocco welcomes the world"
      },
      "credit": "Visuel de présentation VIP Marocain (illustration)"
    },
    "titre": {
      "fr": "Mondial 2030 : la FIFA confirme la qualification du Maroc et les quotas par continent",
      "en": "2030 World Cup: FIFA confirms Morocco's qualification and continental quotas"
    },
    "resume": {
      "fr": "Le 16 décembre 2026 à Doha, le Conseil de la FIFA a confirmé la qualification automatique du Maroc et fixé les places : neuf directes pour l'Afrique, dont le Maroc, plus deux au barrage — jusqu'à onze équipes africaines possibles.",
      "en": "On 16 December 2026 in Doha, the FIFA Council confirmed Morocco's automatic qualification and set the quotas: nine direct places for Africa including Morocco, plus two play-off places — up to eleven African teams possible."
    },
    "corps": {
      "fr": [
        "Le 16 décembre 2026, à Doha, le Conseil de la FIFA a approuvé le règlement des qualifications de la Coupe du monde 2030 et la répartition des places. Le Maroc, coorganisateur avec l'Espagne et le Portugal, est automatiquement qualifié, comme l'Argentine, le Paraguay et l'Uruguay, hôtes des matches du centenaire.",
        "L'Afrique obtient neuf places directes, dont celle du Maroc, plus deux places au barrage intercontinental : jusqu'à onze sélections africaines pourraient donc participer au tournoi de 48 équipes. L'Europe reçoit seize places directes dont l'Espagne et le Portugal, l'Asie huit, l'Amérique du Nord et centrale six, l'Amérique du Sud six dont ses trois hôtes, et l'Océanie une, soit 46 places directes. Huit équipes disputeront le barrage centralisé en mars 2030 pour les deux dernières places.",
        "Autre décision : le classement mondial FIFA remplacera le tirage au sort comme dernier critère de départage dans les groupes de qualification. En revanche, la FIFA n'a toujours annoncé ni la liste définitive des stades et des villes, ni le stade de la finale : VIP Marocain distingue le confirmé de l'en attente et n'annoncera rien avant la FIFA."
      ],
      "en": [
        "On 16 December 2026 in Doha, the FIFA Council approved the 2030 World Cup qualification regulations and the allocation of places. Morocco, co-host with Spain and Portugal, qualifies automatically, as do Argentina, Paraguay and Uruguay, hosts of the centenary matches.",
        "Africa receives nine direct places, including Morocco's, plus two intercontinental play-off places: up to eleven African teams could therefore take part in the 48-team tournament. Europe receives sixteen direct places including Spain and Portugal, Asia eight, North and Central America six, South America six including its three hosts, and Oceania one — 46 direct places in total. Eight teams will contest the centralised play-off in March 2030 for the last two places.",
        "Another decision: the FIFA World Ranking will replace the drawing of lots as the final tiebreaker in qualifying groups. FIFA has still not announced the final list of stadiums and cities, nor the final venue: VIP Marocain separates what is confirmed from what is pending and will announce nothing before FIFA does."
      ]
    },
    "sources": [
      {
        "titre": "FIGC — Qualification rules for 2030 World Cup confirmed (16/12/2026)",
        "url": "https://www.figc.it/en/national-teams/news/qualification-rules-for-2030-world-cup-confirmed-vrg0cds4"
      },
      {
        "titre": "USA Today — FIFA confirms continental quotas for 48-team 2030 World Cup (16/12/2026)",
        "url": "https://www.usatoday.com/story/sports/soccer/worldcup/2026/12/16/fifa-48-team-format-2030-mens-world-cup/93261516007/"
      }
    ],
    "associes": [
      "maroc-2030-hotes-confirmes",
      "maroc-2030-stades"
    ]
  },
  {
    "id": "romans-marocains-booker-arabe-2027",
    "rubrique": "actualites",
    "categorie": "culture",
    "publie": "2026-12-17",
    "maj": "2026-12-17",
    "fichier": "actualites/romans-marocains-booker-arabe-2027.md",
    "image": {
      "src": "src/assets/vip/enf-livre.webp",
      "alt": {
        "fr": "Livre marocain — visuel de présentation",
        "en": "Moroccan book — presentation visual"
      },
      "credit": "Visuel de présentation VIP Marocain (illustration)"
    },
    "titre": {
      "fr": "Deux romans marocains dans la liste longue du Prix international de la fiction arabe 2027",
      "en": "Two Moroccan novels on the 2027 International Prize for Arabic Fiction longlist"
    },
    "resume": {
      "fr": "« Archive de l'ombre noire » de Tareq Bakari et « Comédie » de Youssef Fadel figurent parmi les seize romans de la liste longue 2027 du « Booker arabe », dévoilée le 15 décembre 2026.",
      "en": "“Archive of the Black Shadow” by Tareq Bakari and “Comedy” by Youssef Fadel are among the sixteen novels on the 2027 “Arabic Booker” longlist, revealed on 15 December 2026."
    },
    "corps": {
      "fr": [
        "Le 15 décembre 2026, le Prix international de la fiction arabe (IPAF), souvent surnommé « Booker arabe », a dévoilé la liste longue de son édition 2027 : seize romans choisis parmi 141 candidatures. Deux sont marocains : « Archive de l'ombre noire » de Tareq Bakari, paru chez Dar al-Adab, et « Comédie » de Youssef Fadel, publié par Al-Mutawassit.",
        "Les deux auteurs connaissent déjà le prix : Tareq Bakari avait atteint la liste courte en 2016, Youssef Fadel en 2014, avant une nouvelle présence en liste longue en 2021. Le jury de cinq membres est présidé par le romancier et universitaire algérien Waciny Laredj.",
        "La liste courte de six titres sera annoncée le 4 février 2027 à Bagdad, et le roman lauréat le 15 avril 2027 à Abou Dhabi. Le prix, doté de 50 000 dollars, est parrainé par le Centre de la langue arabe d'Abou Dhabi et fête sa vingtième édition. VIP Marocain suivra le parcours des deux romans marocains."
      ],
      "en": [
        "On 15 December 2026, the International Prize for Arabic Fiction (IPAF), often called the “Arabic Booker”, revealed the longlist for its 2027 edition: sixteen novels chosen from 141 submissions. Two are Moroccan: “Archive of the Black Shadow” by Tareq Bakari, published by Dar al-Adab, and “Comedy” by Youssef Fadel, published by Al-Mutawassit.",
        "Both authors know the prize well: Tareq Bakari was shortlisted in 2016, Youssef Fadel in 2014 and longlisted again in 2021. The five-member jury is chaired by Algerian novelist and academic Waciny Laredj.",
        "The six-title shortlist will be announced on 4 February 2027 in Baghdad, and the winning novel on 15 April 2027 in Abu Dhabi. The prize, worth 50,000 dollars, is sponsored by the Abu Dhabi Arabic Language Centre and celebrates its twentieth edition. VIP Marocain will follow both Moroccan novels."
      ]
    },
    "sources": [
      {
        "titre": "IPAF (officiel) — 2027 longlist and judges (15/12/2026)",
        "url": "https://en.arabicfiction.org/features-and-updates/international-prize-arabic-fiction-announces-2027-longlist-and-judges"
      },
      {
        "titre": "Publishing Perspectives — IPAF Announces 2027 Longlist (12/2026)",
        "url": "https://publishingperspectives.com/2026/12/international-prize-for-arabic-fiction-announces-2027-longlist/"
      }
    ],
    "associes": [
      "fes-jour-1",
      "caftan-unesco-2025"
    ]
  },
  {
    "id": "art-rupestre-rif-occidental",
    "rubrique": "actualites",
    "categorie": "patrimoine",
    "publie": "2026-12-17",
    "maj": "2026-12-17",
    "fichier": "actualites/art-rupestre-rif-occidental.md",
    "image": {
      "src": "src/assets/volubilis.jpg",
      "alt": {
        "fr": "Colonnes du Capitole de Volubilis, Maroc",
        "en": "Capitol columns of Volubilis, Morocco"
      },
      "credit": "Wikimedia Commons — Volubilis, Morocco (photo d'illustration du patrimoine marocain, pas du Rif)"
    },
    "titre": {
      "fr": "Art rupestre du Rif occidental : 24 sites inédits documentés, des centaines peut-être à découvrir",
      "en": "Western Rif rock art: 24 previously unrecorded sites documented, hundreds more may await discovery"
    },
    "resume": {
      "fr": "Une étude maroco-espagnole rapportée le 15 décembre 2026 documente 24 sites d'art rupestre inédits dans le Rif occidental ; les abris peints connus de la péninsule de Tanger passent de 1 à 17.",
      "en": "A Moroccan-Spanish study reported on 15 December 2026 documents 24 previously unrecorded rock art sites in the western Rif; known painted shelters on the Tangier Peninsula rise from 1 to 17."
    },
    "corps": {
      "fr": [
        "Une étude maroco-espagnole publiée dans la revue African Archaeological Review, rapportée le 15 décembre 2026, a documenté 24 sites d'art rupestre jamais enregistrés par la science dans les montagnes du Rif occidental. Avant ces prospections, un seul abri peint était connu dans la péninsule de Tanger : la grotte Sinar 1. Le nombre d'abris peints documentés passe ainsi à 17.",
        "Les chercheurs Hamza Benatia, Jorge Onrubia Pintado et Youssef Boukbout estiment que des centaines d'abris ornés pourraient encore exister dans la région. Il s'agit d'une hypothèse fondée sur les résultats de terrain, pas d'un comptage établi : VIP Marocain la présente comme telle.",
        "Les similitudes entre ces peintures et celles du sud de la péninsule ibérique renforcent l'idée d'échanges anciens entre les deux rives du détroit de Gibraltar. Documenter et protéger ces sites fragiles avant de les ouvrir au tourisme culturel sera l'enjeu des prochaines années."
      ],
      "en": [
        "A Moroccan-Spanish study published in the journal African Archaeological Review, reported on 15 December 2026, documented 24 rock art sites never previously recorded by science in the western Rif mountains. Before this fieldwork, only one painted shelter was known on the Tangier Peninsula: the Sinar 1 cave. The number of documented painted shelters now stands at 17.",
        "Researchers Hamza Benatia, Jorge Onrubia Pintado and Youssef Boukbout suggest that hundreds of decorated shelters may still exist in the region. This is a hypothesis based on field results, not an established count, and VIP Marocain presents it as such.",
        "Similarities between these paintings and those of southern Iberia strengthen the idea of ancient exchanges across the Strait of Gibraltar. Documenting and protecting these fragile sites before opening them to cultural tourism will be the challenge of the coming years."
      ]
    },
    "sources": [
      {
        "titre": "Boughaz Pulse — Western Rif rock art shelters (15/12/2026)",
        "url": "https://boughazpulse.com/en/news/western-rif-mountains-may-hold-hundreds-of-undocumented-rock-bd5462c1"
      },
      {
        "titre": "African Archaeological Review — étude citée (Benatia, Onrubia Pintado, Boukbout)",
        "url": "https://boughazpulse.com/en/news/western-rif-mountains-may-hold-hundreds-of-undocumented-rock-bd5462c1"
      }
    ],
    "associes": [
      "fes-jour-1",
      "zellige-art-eternel"
    ]
  },
  {
    id: 'caftan-unesco-2025', rubrique: 'actualites', categorie: 'patrimoine',
    publie: '2026-12-17', maj: '2026-12-17', fichier: 'actualites/caftan-unesco-2025.md',
    image: { src: 'src/assets/vip/fem-caftan.webp', alt: { fr: 'Caftan marocain brodé — visuel de présentation', en: 'Embroidered Moroccan caftan — presentation visual' }, credit: 'Visuel de présentation VIP Marocain (illustration, pas une photographie d’archive)' },
    titre: { fr: 'Le caftan marocain inscrit au patrimoine culturel immatériel de l’UNESCO', en: 'The Moroccan caftan inscribed on UNESCO’s Intangible Cultural Heritage list' },
    resume: { fr: 'Le 10 décembre 2025 à New Delhi, l’UNESCO a inscrit « Le Caftan marocain : art, traditions et savoir-faire » sur la Liste représentative du patrimoine culturel immatériel de l’humanité.', en: 'On 10 December 2025 in New Delhi, UNESCO inscribed “Moroccan Caftan: art, traditions and skills” on the Representative List of the Intangible Cultural Heritage of Humanity.' },
    corps: {
      fr: [
        'C’est officiel, et vérifié sur la fiche de l’UNESCO : « Le Caftan marocain : art, traditions et savoir-faire » (élément n° 02077) est inscrit depuis 2025 sur la Liste représentative du patrimoine culturel immatériel de l’humanité. La décision 20.COM 7.b.33 a été adoptée le 10 décembre 2025 à New Delhi, lors de la 20e session du Comité intergouvernemental.',
        'Le caftan est une longue tunique de cérémonie à ouverture centrale, fermée par des boutons noués main (aakad) et bordée de galons tressés (sfifa). Derrière chaque pièce, une chaîne de métiers : tisserands du brocart, du velours et de la soie, tailleurs, artisans des boutons et des galons, brodeuses. Les écoles régionales de Fès, Rabat-Salé, Tétouan, Marrakech et Oujda portent chacune leur signature.',
        'Précision importante : une inscription UNESCO reconnaît un savoir-faire vivant, elle ne confère ni propriété exclusive ni monopole. Le caftan marocain était déjà inscrit à l’inventaire national du patrimoine depuis 2014. VIP Marocain suivra la transmission de cet art, des ateliers des maâlems aux podiums de la haute couture.',
      ],
      en: [
        'It is official, verified on UNESCO’s own file: “Moroccan Caftan: art, traditions and skills” (element No. 02077) has been inscribed since 2025 on the Representative List of the Intangible Cultural Heritage of Humanity. Decision 20.COM 7.b.33 was adopted on 10 December 2025 in New Delhi, during the Committee’s 20th session.',
        'The caftan is a long ceremonial tunic with a central opening, closed with hand-knotted buttons (aakad) and edged with braided trim (sfifa). Behind every piece stands a chain of crafts: brocade, velvet and silk weavers, tailors, button and braid makers, embroiderers. The regional schools of Fez, Rabat-Salé, Tetouan, Marrakech and Oujda each carry their own signature.',
        'An important precision: a UNESCO inscription recognises a living skill; it grants neither exclusive ownership nor a monopoly. The Moroccan caftan had been on the national heritage inventory since 2014. VIP Marocain will follow this art from master artisans’ workshops to haute couture runways.',
      ],
    },
    sources: [
      { titre: 'UNESCO — Le Caftan marocain : art, traditions et savoir-faire (n° 02077)', url: 'https://ich.unesco.org/fr/RL/le-caftan-marocain-art-traditions-et-savoir-faire-02077' },
      { titre: 'UNESCO — Décision 20.COM 7.b.33', url: 'https://ich.unesco.org/fr/decisions/20.COM/7.B.33' },
      { titre: 'Maroc.ma (MAP, 10/12/2025) — Le Caftan marocain inscrit au Patrimoine culturel immatériel de l’UNESCO', url: 'https://maroc.ma/fr/actualites/le-caftan-marocain-inscrit-au-patrimoine-culturel-immateriel-de-lunesco' },
    ],
    associes: ['zellige-art-eternel', 'fes-jour-1'],
  },
  {
    id: 'fes-jour-1', rubrique: 'actualites', categorie: 'histoire',
    publie: '2026-12-17', maj: '2026-12-17', fichier: 'actualites/fes-jour-1.md',
    image: { src: 'src/assets/histoires/fes-01.jpg', alt: { fr: 'Toits de la mosquée Karaouine à Fès, photographie de juillet 1916', en: 'Roofs of the Karaouine Mosque in Fez, July 1916 photograph' }, credit: 'Médiathèque de l’architecture et du patrimoine, via Wikimedia Commons — Licence Ouverte 1.0 / CC BY-SA 4.0 (AP62T089272)' },
    titre: { fr: '« Le Maroc, une histoire par jour » démarre à Fès', en: '“Morocco, one story a day” begins in Fez' },
    resume: { fr: 'VIP Marocain lance sa série quotidienne : chaque jour à 9 h, un lieu du Maroc raconté avec sources et photographies anciennes authentiques. Jour 1 : Fès, la capitale qui n’a jamais cessé d’apprendre.', en: 'VIP Marocain launches its daily series: every day at 9 a.m., a Moroccan place told with sources and authentic historic photographs. Day 1: Fez, the capital that never stopped learning.' },
    corps: {
      fr: [
        'Le 17 décembre 2026, VIP Marocain a publié la première histoire de sa série quotidienne. Fès ouvre le voyage : médina classée au patrimoine mondial de l’UNESCO (n° 170), université Al Quaraouiyine fondée au IXe siècle — la date exacte, 857 ou 859, reste débattue — et trois photographies authentiques de 1916, libres de droits, montrant les toits de la Karaouine, la porte Bab Segma et la remise des présents au sultan Moulay Youssef.',
        'La série suivra un calendrier de 96 lieux distincts couvrant les 12 régions du Royaume, sans jamais répéter un lieu ni enchaîner deux jours dans la même région. Chaque article distingue les faits établis des traditions et signale ses incertitudes : à Fès, la pioche d’or et d’argent de la fondation est racontée comme une tradition, pas comme un fait.',
        'Chaque histoire paraît en français et en anglais sur le site, puis en formats adaptés sur Facebook, Instagram, X, TikTok et YouTube. Rendez-vous chaque matin à 9 h, heure de France.',
      ],
      en: [
        'On 17 December 2026, VIP Marocain published the first story of its daily series. Fez opens the journey: a medina listed as UNESCO World Heritage (No. 170), the University of al-Qarawiyyin founded in the 9th century — the exact year, 857 or 859, is still debated — and three authentic, rights-free 1916 photographs showing the Karaouine roofs, the Bab Segma gate and the presentation of gifts to Sultan Moulay Youssef.',
        'The series will follow a calendar of 96 distinct places across Morocco’s 12 regions, never repeating a place or spending two consecutive days in the same region. Every article separates established facts from traditions and flags its uncertainties: in Fez, the golden and silver pickaxe of the foundation is told as tradition, not fact.',
        'Each story appears in French and English on the site, then in adapted formats on Facebook, Instagram, X, TikTok and YouTube. Join us every morning at 9 a.m. French time.',
      ],
    },
    sources: [
      { titre: 'UNESCO — Médina de Fès (n° 170)', url: 'https://whc.unesco.org/fr/list/170/' },
      { titre: 'VIP Marocain — Jour 1 : Fès, article complet', url: 'histoires/01-fes.md' },
    ],
    associes: ['caftan-unesco-2025', 'zellige-art-eternel'],
  },
  {
    id: 'zellige-art-eternel', rubrique: 'actualites', categorie: 'patrimoine',
    publie: '2026-12-17', maj: '2026-12-17', fichier: 'actualites/zellige-art-eternel.md',
    image: { src: 'src/assets/vip/art-zellige.webp', alt: { fr: 'Motifs de zellige marocain — visuel de présentation', en: 'Moroccan zellige patterns — presentation visual' }, credit: 'Visuel de présentation VIP Marocain (illustration, pas une photographie d’archive)' },
    titre: { fr: 'Zellige marocain : l’art de transformer la terre en beauté éternelle', en: 'Moroccan zellige: the art of turning earth into eternal beauty' },
    resume: { fr: 'Mosaïques géométriques taillées pièce par pièce par les maâlems de Fès : le zellige habille palais, médersas et fontaines depuis des siècles et inspire aujourd’hui le design international.', en: 'Geometric mosaics cut piece by piece by the master craftsmen of Fez: zellige has dressed palaces, madrasas and fountains for centuries and now inspires international design.' },
    corps: {
      fr: [
        'Le zellige est une mosaïque de carreaux de terre cuite émaillée, taillés un à un par le maâlem selon des motifs géométriques transmis depuis des générations. Honnêteté documentaire : l’origine fassie au Xe siècle relève de la tradition ; les exemples marocains datés les plus anciens remontent au XIIe siècle, époque de la Koutoubia de Marrakech, avant l’âge d’or des médersas mérinides de Fès.',
        'Fès reste la capitale du zellige, avec son label « Zellige de Fès », mais Meknès, Marrakech et Tétouan portent aussi leurs écoles. Les significations symboliques des motifs sont rarement documentées par des sources primaires : VIP Marocain ne les inventera pas.',
        'Actualité de décembre 2026 : le Maroc prépare pour 2027 une candidature UNESCO consacrée à « l’art du zellige de Fès et de Tétouan », projet lancé le 14 novembre 2025 et confirmé par le ministre délégué à l’Artisanat le 7 décembre 2026 devant la Chambre des représentants. À ce stade, il s’agit d’un projet : aucune inscription marocaine n’est encore acquise, et VIP Marocain ne l’annoncera pas avant l’UNESCO.',
      ],
      en: [
        'Zellige is a mosaic of glazed terracotta tiles, cut one by one by the maâlem following geometric patterns handed down for generations. Documentary honesty: a 10th-century Fez origin belongs to tradition; the oldest dated Moroccan examples go back to the 12th century, the era of Marrakech’s Koutoubia, before the golden age of Fez’s Marinid madrasas.',
        'Fez remains the capital of zellige, with its “Zellige de Fès” label, but Meknes, Marrakech and Tetouan also carry their own schools. Symbolic meanings of the patterns are rarely documented by primary sources: VIP Marocain will not invent them.',
        'December 2026 news: Morocco is preparing a 2027 UNESCO nomination devoted to “the art of zellige of Fez and Tetouan”, a project launched on 14 November 2025 and confirmed by the minister delegate for crafts on 7 December 2026 before the House of Representatives. At this stage it remains a project: no Moroccan inscription is secured yet, and VIP Marocain will not announce one before UNESCO does.',
      ],
    },
    sources: [
      { titre: 'VIP Marocain — Dossier documentaire zellige (sources classées)', url: 'https://berry93400.github.io/MEMOIRES-DU-MAROC/' },
      { titre: 'UNESCO — Médina de Fès (n° 170)', url: 'https://whc.unesco.org/fr/list/170/' },
    ],
    associes: ['caftan-unesco-2025', 'fes-jour-1'],
  },
  {
    id: 'maroc-2030-hotes-confirmes', rubrique: 'maroc2030', categorie: 'sport',
    publie: '2026-12-17', maj: '2026-12-17', fichier: 'actualites/maroc-2030-hotes-confirmes.md',
    image: { src: 'src/assets/vip/hero-vip.webp', alt: { fr: 'Visuel VIP Marocain — le Maroc accueille le monde', en: 'VIP Marocain visual — Morocco welcomes the world' }, credit: 'Visuel de présentation VIP Marocain (illustration)' },
    titre: { fr: 'Coupe du monde 2030 : le Maroc, l’Espagne et le Portugal officiellement désignés hôtes', en: '2030 World Cup: Morocco, Spain and Portugal officially appointed hosts' },
    resume: { fr: 'Le 11 décembre 2024, la FIFA a désigné par acclamation le Maroc, l’Espagne et le Portugal hôtes de la Coupe du monde 2030, édition du centenaire, avec trois matches de célébration en Uruguay, Argentine et Paraguay.', en: 'On 11 December 2024, FIFA appointed Morocco, Spain and Portugal by acclamation as hosts of the 2030 World Cup, the centenary edition, with three celebration matches in Uruguay, Argentina and Paraguay.' },
    corps: {
      fr: [
        'C’est confirmé par la FIFA : le Congrès extraordinaire du 11 décembre 2024 a désigné par acclamation l’Espagne, le Maroc et le Portugal comme hôtes de la Coupe du Monde 2030. La première édition avait eu lieu en 1930 en Uruguay : pour le centenaire, trois matches de célébration se joueront en Uruguay (Estadio Centenario de Montevideo), en Argentine et au Paraguay. Les six nations sont automatiquement qualifiées.',
        'La candidature conjointe, proposée par la CAF et l’UEFA, était la candidature unique retenue par le Conseil de la FIFA le 4 octobre 2023. Le tournoi réunira 48 équipes.',
        'Mise à jour du 17 décembre 2026 : le 16 décembre à Doha, le Conseil de la FIFA a confirmé la qualification automatique des six hôtes et fixé les quotas — neuf places directes pour l’Afrique dont le Maroc, plus deux au barrage de mars 2030 (voir notre article dédié). Ce qui n’est pas encore décidé : la liste définitive des stades et des villes, le stade de la finale, le calendrier et la billetterie.',
      ],
      en: [
        'Confirmed by FIFA: the Extraordinary Congress of 11 December 2024 appointed Spain, Morocco and Portugal by acclamation as hosts of the 2030 World Cup. The first edition took place in Uruguay in 1930: for the centenary, three celebration matches will be played in Uruguay (Estadio Centenario, Montevideo), Argentina and Paraguay. All six nations qualify automatically.',
        'The joint bid, proposed by CAF and UEFA, was the sole bid retained by the FIFA Council on 4 October 2023. The tournament will feature 48 teams.',
        'Update of 17 December 2026: on 16 December in Doha, the FIFA Council confirmed the six hosts’ automatic qualification and set the quotas — nine direct places for Africa including Morocco, plus two play-off places in March 2030 (see our dedicated article). Still undecided: the final stadium and city list, the final venue, the schedule and ticketing.',
      ],
    },
    sources: [
      { titre: 'FIFA — Les hôtes 2030 et 2034 désignés (11/12/2024)', url: 'https://www.fifa.com/fr/tournaments/mens/worldcup/articles/nations-hotes-2030-2034-confirmees' },
      { titre: 'FIFA — Tout savoir sur la Coupe du Monde 2030', url: 'https://www.fifa.com/fr/tournaments/mens/worldcup/2030/articles/coupe-du-monde-2030-hotes-equipes-qualifiees-candidature-espagne-argentine-maroc-uruguay-portugal-paraguay' },
    ],
    associes: ['maroc-2030-quotas-fifa', 'maroc-2030-stades'],
  },
  {
    id: 'maroc-2030-stades', rubrique: 'maroc2030', categorie: 'infrastructures',
    publie: '2026-12-17', maj: '2026-12-17', fichier: 'actualites/maroc-2030-stades.md',
    image: { src: 'src/assets/vip/univers-medina.webp', alt: { fr: 'Médina marocaine — visuel de présentation', en: 'Moroccan medina — presentation visual' }, credit: 'Visuel de présentation VIP Marocain (illustration)' },
    titre: { fr: 'Stades marocains 2030 : six villes candidates, décision FIFA en attente', en: 'Moroccan stadiums 2030: six candidate cities, FIFA decision pending' },
    resume: { fr: 'Casablanca-Benslimane, Rabat, Tanger, Marrakech, Fès et Agadir figurent au dossier de candidature. Au 17 décembre 2026, la FIFA n’a pas publié la liste définitive ni choisi le stade de la finale.', en: 'Casablanca-Benslimane, Rabat, Tangier, Marrakech, Fez and Agadir feature in the bid. As of 17 December 2026, FIFA has not published the final list nor chosen the final venue.' },
    corps: {
      fr: [
        'Le dossier de candidature propose six stades marocains : le Grand Stade Hassan II à Benslimane (environ 115 000 places, en construction, livraison visée fin 2027), Tanger, Rabat (stade Prince Moulay Abdellah reconstruit, ouvert en septembre 2025), Fès, Agadir et Marrakech. Ces capacités, issues du dossier et de la presse, évolueront avec les travaux.',
        'Point de vigilance : au 17 décembre 2026, la FIFA n’a publié ni la sélection finale des stades et villes, ni la répartition des matches, ni le stade de la finale — la FIFA a déclaré en septembre 2026 qu’« aucune décision finale » n’avait été prise. Certains sites présentent la liste comme confirmée : tant que la FIFA ne publie pas sa sélection, il s’agit d’une proposition.',
        'Côté transports, la LGV Kénitra-Marrakech est en construction pour une mise en service annoncée en septembre 2029 ; la LGV Marrakech-Agadir relève d’un programme 2030-2035 et ne roulera pas pour le Mondial selon les sources consultées. VIP Marocain actualisera cette rubrique chaque semaine, sources officielles d’abord.',
      ],
      en: [
        'The bid proposes six Moroccan stadiums: the Grand Stade Hassan II in Benslimane (around 115,000 seats, under construction, delivery targeted for late 2027), Tangier, Rabat (the rebuilt Prince Moulay Abdellah Stadium, opened September 2025), Fez, Agadir and Marrakech. These capacities, from the bid and the press, will evolve as work progresses.',
        'A word of caution: as of 17 December 2026, FIFA has published neither the final stadium and city selection, nor the match allocation, nor the final venue — FIFA stated in September 2026 that “no final decision” had been taken. Some websites present the list as confirmed: until FIFA publishes its selection, it remains a proposal.',
        'On transport, the Kenitra–Marrakech high-speed line is under construction with opening announced for September 2029; the Marrakech–Agadir line belongs to a 2030–2035 programme and will not run for the World Cup according to consulted sources. VIP Marocain will update this section weekly, official sources first.',
      ],
    },
    sources: [
      { titre: 'FIFA — Tout savoir sur la Coupe du Monde 2030', url: 'https://www.fifa.com/fr/tournaments/mens/worldcup/2030/articles/coupe-du-monde-2030-hotes-equipes-qualifiees-candidature-espagne-argentine-maroc-uruguay-portugal-paraguay' },
      { titre: 'FIFA Legal — Coupe du Monde 2030', url: 'https://legal.fifa.com/fr/tournament-organisation/world-cup-2030' },
    ],
    associes: ['maroc-2030-hotes-confirmes'],
  },
];

const UI = {
  fr: { actuKicker: 'VIP MAROCAIN — MÉDIA CULTUREL', actuTitle: 'Actualités du Maroc', actuIntro: 'Culture, patrimoine, histoire et découvertes : des informations vérifiées, sources citées, mises à jour chaque semaine.', m2030Kicker: 'MAROC 2030', m2030Title: 'Maroc 2030 — En route vers la Coupe du monde', m2030Intro: 'Coorganisation avec l’Espagne et le Portugal, stades, villes, transports et Lions de l’Atlas : le confirmé et l’en attente, distingués sans invention.', publie: 'Publié le', maj: 'Mis à jour le', lire: 'Lire l’article complet', sources: 'Sources', associes: 'Articles associés', toutes: 'Toutes les catégories', repli: '' },
  en: { actuKicker: 'VIP MAROCAIN — CULTURAL MEDIA', actuTitle: 'Morocco News', actuIntro: 'Culture, heritage, history and discoveries: verified information, cited sources, updated weekly.', m2030Kicker: 'MOROCCO 2030', m2030Title: 'Morocco 2030 — On the Road to the World Cup', m2030Intro: 'Co-hosting with Spain and Portugal, stadiums, cities, transport and the Atlas Lions: confirmed and pending, separated without invention.', publie: 'Published', maj: 'Updated', lire: 'Read the full article', sources: 'Sources', associes: 'Related articles', toutes: 'All categories', repli: '' },
  ar: { actuKicker: 'VIP MAROCAIN', actuTitle: 'أخبار المغرب', actuIntro: 'ثقافة وتراث وتاريخ: معلومات موثقة بمصادر مذكورة، تُحدّث كل أسبوع. المقالات بالفرنسية والإنجليزية.', m2030Kicker: 'المغرب 2030', m2030Title: 'المغرب 2030 — في الطريق إلى كأس العالم', m2030Intro: 'التنظيم المشترك مع إسبانيا والبرتغال: المؤكد والمنتظر، دون اختراع. المقالات بالفرنسية والإنجليزية.', publie: 'نُشر في', maj: 'حُدّث في', lire: 'Lire l’article (FR/EN)', sources: 'المصادر', associes: 'مقالات ذات صلة', toutes: 'كل الفئات', repli: ' (FR/EN)' },
  es: { actuKicker: 'VIP MAROCAIN', actuTitle: 'Actualidad de Marruecos', actuIntro: 'Cultura, patrimonio e historia: información verificada con fuentes citadas, actualizada cada semana. Artículos en francés e inglés.', m2030Kicker: 'MARRUECOS 2030', m2030Title: 'Marruecos 2030 — Rumbo al Mundial', m2030Intro: 'Coorganización con España y Portugal: lo confirmado y lo pendiente, sin invenciones. Artículos en francés e inglés.', publie: 'Publicado el', maj: 'Actualizado el', lire: 'Leer el artículo (FR/EN)', sources: 'Fuentes', associes: 'Artículos relacionados', toutes: 'Todas las categorías', repli: ' (FR/EN)' },
};

function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
const articleLang = (lang) => (lang === 'en' ? 'en' : 'fr');
const byId = (id) => ARTICLES.find((a) => a.id === id);

export function renderArticle(a, lang = 'fr') {
  const ui = UI[lang] || UI.fr; const L = articleLang(lang);
  const cat = CATEGORIES[a.categorie]?.[lang] || CATEGORIES[a.categorie]?.fr || a.categorie;
  const paras = a.corps[L].map((p) => `<p>${esc(p)}</p>`).join('');
  const srcs = a.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.titre)}</a></li>`).join('');
  const rel = (a.associes || []).map(byId).filter(Boolean).map((r) => `<li><a href="#article-${esc(r.id)}">${esc(r.titre[L])}</a></li>`).join('');
  return `<article class="actu-card" id="article-${esc(a.id)}">
    <figure><img src="${esc(a.image.src)}" alt="${esc(a.image.alt[L])}" loading="lazy" decoding="async"><figcaption>${esc(a.image.credit)}</figcaption></figure>
    <p class="actu-meta"><span class="actu-cat">${esc(cat)}</span> · ${esc(ui.publie)} <time datetime="${esc(a.publie)}">${esc(a.publie)}</time> · ${esc(ui.maj)} <time datetime="${esc(a.maj)}">${esc(a.maj)}</time></p>
    <h3>${esc(a.titre[L])}${esc(ui.repli)}</h3>
    <p class="actu-resume">${esc(a.resume[L])}</p>
    <details><summary>${esc(ui.lire)}</summary>${paras}
    <h4>${esc(ui.sources)}</h4><ul class="actu-sources">${srcs}</ul>
    ${rel ? `<h4>${esc(ui.associes)}</h4><ul class="actu-related">${rel}</ul>` : ''}
    </details></article>`;
}

export function renderRubrique(rubrique, lang = 'fr', categorie = 'all') {
  const ui = UI[lang] || UI.fr;
  const is2030 = rubrique === 'maroc2030';
  const items = ARTICLES.filter((a) => a.rubrique === rubrique && (categorie === 'all' || a.categorie === categorie))
    .sort((x, y) => y.publie.localeCompare(x.publie));
  const cats = [...new Set(ARTICLES.filter((a) => a.rubrique === rubrique).map((a) => a.categorie))];
  const filters = cats.length > 1 ? `<div class="actu-filters" role="group" aria-label="Catégories"><button type="button" data-actu-cat="all" class="${categorie === 'all' ? 'active' : ''}">${esc(ui.toutes)}</button>${cats.map((c) => `<button type="button" data-actu-cat="${esc(c)}" class="${categorie === c ? 'active' : ''}">${esc(CATEGORIES[c]?.[lang] || c)}</button>`).join('')}</div>` : '';
  return `<p class="eyebrow">${esc(is2030 ? ui.m2030Kicker : ui.actuKicker)}</p>
    <h2 id="${is2030 ? 'maroc2030-title' : 'actualites-title'}">${esc(is2030 ? ui.m2030Title : ui.actuTitle)}</h2>
    <p class="actu-intro">${esc(is2030 ? ui.m2030Intro : ui.actuIntro)}</p>
    ${filters}<div class="actu-grid">${items.map((a) => renderArticle(a, lang)).join('')}</div>`;
}

if (typeof document !== 'undefined') {
  const state = { actualites: 'all', maroc2030: 'all' };
  const draw = () => {
    const lang = document.getElementById('language')?.value || 'fr';
    for (const [id, rub] of [['actualites', 'actualites'], ['maroc2030', 'maroc2030']]) {
      const section = document.getElementById(id);
      if (!section) continue;
      section.innerHTML = renderRubrique(rub, lang, state[rub]);
      section.querySelectorAll('[data-actu-cat]').forEach((b) => b.addEventListener('click', () => { state[rub] = b.dataset.actuCat; draw(); }));
    }
  };
  draw();
  document.getElementById('language')?.addEventListener('change', draw);
  // Repositionner sur l'ancre demandée après le rendu (décalage d'images au chargement).
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) requestAnimationFrame(() => setTimeout(() => target.scrollIntoView(), 350));
  }
}
