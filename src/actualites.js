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
        'Aujourd’hui, le zellige vit une seconde jeunesse dans l’architecture contemporaine, les hôtels et le design d’intérieur, au Maroc comme à l’international. Notre collection documentaire suit cette transmission, de l’atelier du maâlem aux projets des architectes.',
      ],
      en: [
        'Zellige is a mosaic of glazed terracotta tiles, cut one by one by the maâlem following geometric patterns handed down for generations. Documentary honesty: a 10th-century Fez origin belongs to tradition; the oldest dated Moroccan examples go back to the 12th century, the era of Marrakech’s Koutoubia, before the golden age of Fez’s Marinid madrasas.',
        'Fez remains the capital of zellige, with its “Zellige de Fès” label, but Meknes, Marrakech and Tetouan also carry their own schools. Symbolic meanings of the patterns are rarely documented by primary sources: VIP Marocain will not invent them.',
        'Today zellige enjoys a second youth in contemporary architecture, hotels and interior design, in Morocco and worldwide. Our documentary collection follows this transmission, from the maâlem’s workshop to architects’ projects.',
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
        'Ce qui n’est pas encore décidé, et que VIP Marocain n’annoncera pas avant la FIFA : la liste définitive des stades et des villes, le stade de la finale, le calendrier et la billetterie. Notre rubrique Maroc 2030 distingue systématiquement le confirmé, le proposé et l’en attente.',
      ],
      en: [
        'Confirmed by FIFA: the Extraordinary Congress of 11 December 2024 appointed Spain, Morocco and Portugal by acclamation as hosts of the 2030 World Cup. The first edition took place in Uruguay in 1930: for the centenary, three celebration matches will be played in Uruguay (Estadio Centenario, Montevideo), Argentina and Paraguay. All six nations qualify automatically.',
        'The joint bid, proposed by CAF and UEFA, was the sole bid retained by the FIFA Council on 4 October 2023. The tournament will feature 48 teams.',
        'What is not yet decided — and what VIP Marocain will not announce before FIFA does: the final list of stadiums and cities, the final venue, the schedule and ticketing. Our Morocco 2030 section systematically separates what is confirmed, proposed and pending.',
      ],
    },
    sources: [
      { titre: 'FIFA — Les hôtes 2030 et 2034 désignés (11/12/2024)', url: 'https://www.fifa.com/fr/tournaments/mens/worldcup/articles/nations-hotes-2030-2034-confirmees' },
      { titre: 'FIFA — Tout savoir sur la Coupe du Monde 2030', url: 'https://www.fifa.com/fr/tournaments/mens/worldcup/2030/articles/coupe-du-monde-2030-hotes-equipes-qualifiees-candidature-espagne-argentine-maroc-uruguay-portugal-paraguay' },
    ],
    associes: ['maroc-2030-stades'],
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
    <figure><img src="${esc(a.image.src)}" alt="${esc(a.image.alt[L])}" loading="lazy"><figcaption>${esc(a.image.credit)}</figcaption></figure>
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
}
