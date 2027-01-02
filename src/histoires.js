// « Le Maroc, une histoire par jour » — article du jour (FR/EN), données réutilisables.
// Chaque jour : ajouter une entrée ici + le fichier markdown dans histoires/.
export const HISTOIRES = [
  {
    jour: 1,
    lieu: { fr: 'Fès', en: 'Fez' },
    titre: {
      fr: "Fès, la capitale qui n'a jamais cessé d'apprendre",
      en: 'Fez, the Capital That Never Stopped Learning',
    },
    fichier: 'histoires/01-fes.md',
    photos: [
      { src: 'src/assets/histoires/fes-01.jpg', date: '1916-07', alt: { fr: 'Toits de la mosquée Karaouine à Fès, photographie de juillet 1916', en: 'Roofs of the Karaouine Mosque in Fez, photograph taken in July 1916' }, credit: "Médiathèque de l'architecture et du patrimoine, via Wikimedia Commons — Licence Ouverte 1.0 / CC BY-SA 4.0 (AP62T089272)" },
      { src: 'src/assets/histoires/fes-02.jpg', date: '1916-07', alt: { fr: 'Porte Bab Segma à Fès, arrivée des princes héritiers, juillet 1916', en: 'Bab Segma gate in Fez, arrival of the crown princes, July 1916' }, credit: "Médiathèque de l'architecture et du patrimoine, via Wikimedia Commons — Licence Ouverte 1.0 / CC BY-SA 4.0 (AP62T089277)" },
      { src: 'src/assets/histoires/fes-03.jpg', date: '1916-10', alt: { fr: 'Cérémonie de remise des présents au sultan Moulay Youssef par les chefs des tribus, Fès, octobre 1916', en: 'Ceremony of tribal chiefs presenting gifts to Sultan Moulay Youssef, Fez, October 1916' }, credit: "Commandant Laribe, Médiathèque de l'architecture et du patrimoine, via Wikimedia Commons — Licence Ouverte 1.0 / CC BY-SA 4.0 (AP62T066589)" },
    ],
  },
  {
    jour: 2,
    lieu: { fr: 'Chefchaouen', en: 'Chefchaouen' },
    titre: {
      fr: 'Chefchaouen, la ville bleue du Rif : une forteresse devenue refuge',
      en: 'Chefchaouen, the Blue City of the Rif: A Fortress That Became a Refuge',
    },
    fichier: 'histoires/02-chefchaouen.md',
    photos: [
      { src: 'src/assets/histoires/chefchaouen-01.jpg', alt: { fr: 'Porte en bois bleue entrouverte dans une arche bleue, médina de Chefchaouen', en: 'Half-open blue wooden door in a blue archway, Chefchaouen medina' }, credit: 'Oumaima Ben Chebtit oumi, via Wikimedia Commons — CC0' },
      { src: 'src/assets/histoires/chefchaouen-02.jpg', alt: { fr: 'Ruelle bleue et blanche de Chefchaouen (plaque « Calle Ibn Tofail »), un passant en djellaba de dos', en: 'Blue-and-white alley in Chefchaouen ("Calle Ibn Tofail" sign), a passer-by in a djellaba seen from behind' }, credit: 'Lin Wen Hung, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'src/assets/histoires/chefchaouen-03.jpg', alt: { fr: 'Ruelle en escalier bleue de Chefchaouen, entre murs bleu clair et indigo', en: 'Blue stepped alley in Chefchaouen, between pale-blue and indigo walls' }, credit: 'Adrian Farwell, via Wikimedia Commons — CC BY 3.0' },
    ],
  },
  {
    jour: 3,
    lieu: { fr: 'Aït-Ben-Haddou', en: 'Ait-Ben-Haddou' },
    titre: {
      fr: 'Aït-Ben-Haddou, le ksar de terre sur la route des caravanes',
      en: 'Ait-Ben-Haddou, the Earthen Ksar on the Caravan Route',
    },
    fichier: 'histoires/03-ait-ben-haddou.md',
    photos: [
      { src: 'src/assets/histoires/ait-ben-haddou-01.jpg', alt: { fr: "Le ksar de terre d'Aït-Ben-Haddou escaladant sa colline au-dessus des palmiers et du lit pierreux de l'oued Ounila", en: 'The earthen ksar of Ait-Ben-Haddou climbing its hill above palm trees and the stony Ounila riverbed' }, credit: 'Petar Milošević, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'src/assets/histoires/ait-ben-haddou-02.jpg', alt: { fr: "Les tours de terre du ksar d'Aït-Ben-Haddou au-dessus du lit pierreux de l'oued, ciel bleu profond", en: 'The earthen towers of the ksar of Ait-Ben-Haddou above the stony riverbed, under a deep blue sky' }, credit: 'Jerzy Strzelecki, via Wikimedia Commons — CC BY 3.0' },
      { src: 'src/assets/histoires/ait-ben-haddou-03.jpg', alt: { fr: "Aït-Ben-Haddou et son grenier au sommet vus de loin, entre collines ocre et jardins de la vallée de l'Ounila (2007)", en: 'Ait-Ben-Haddou and its hilltop granary seen from afar, between ochre hills and gardens in the Ounila Valley (2007)' }, credit: 'Wonker, via Wikimedia Commons — CC BY 2.0' },
    ],
  },
  {
    jour: 4,
    lieu: { fr: 'Essaouira', en: 'Essaouira' },
    titre: {
      fr: 'Essaouira, Mogador la fortifiée face aux alizés',
      en: 'Essaouira, Fortified Mogador Facing the Trade Winds',
    },
    fichier: 'histoires/04-essaouira.md',
    photos: [
      { src: 'src/assets/histoires/essaouira-01.jpg', alt: { fr: "Barques bleues serrées dans le port d'Essaouira devant la tour de pierre et les arches de la skala", en: 'Blue boats packed in Essaouira harbour in front of the stone tower and the skala arches' }, credit: 'Ahmed.magdy, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'src/assets/histoires/essaouira-02.jpg', alt: { fr: "Pêcheurs au milieu des coques bleues entassées dans le port d'Essaouira", en: 'Fishermen among the stacked blue hulls in Essaouira harbour' }, credit: 'Olivier Flambeau, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'src/assets/histoires/essaouira-03.jpg', alt: { fr: "Remparts et maisons blanches de la médina d'Essaouira vus depuis la côte rocheuse à marée basse", en: 'Ramparts and white houses of Essaouira medina seen from the rocky shore at low tide' }, credit: 'Kayaky, via Wikimedia Commons — CC BY 3.0' },
    ],
  },
  {
    jour: 5,
    lieu: { fr: 'Tafraoute', en: 'Tafraoute' },
    titre: {
      fr: "Tafraoute, le granit rose et les amandiers de l'Anti-Atlas",
      en: 'Tafraoute, Pink Granite and Almond Blossom in the Anti-Atlas',
    },
    fichier: 'histoires/05-tafraoute.md',
    photos: [
      { src: 'src/assets/histoires/tafraoute-01.jpg', alt: { fr: 'Maisons ocre et roses de Tafraoute et minaret devant les montagnes de granit rougeoyantes au soleil couchant', en: 'Ochre and pink houses of Tafraoute and a minaret before glowing red granite mountains at sunset' }, credit: 'Holger Uwe Schmitt, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'src/assets/histoires/tafraoute-02.jpg', alt: { fr: 'Rochers peints en bleu, turquoise et rose au milieu des blocs de granit ocre près de Tafraoute', en: 'Rocks painted blue, turquoise and pink among ochre granite boulders near Tafraoute' }, credit: 'Simohnt, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'src/assets/histoires/tafraoute-03.jpg', alt: { fr: 'Vue générale de Tafraoute et de ses arbres épars au pied des collines de granit sous un ciel nuageux', en: 'General view of Tafraoute and its scattered trees at the foot of granite hills under a cloudy sky' }, credit: 'Julian Nyča, via Wikimedia Commons — CC BY-SA 3.0' },
    ],
  },
  {
    jour: 6,
    lieu: { fr: 'Volubilis', en: 'Volubilis' },
    titre: {
      fr: 'Volubilis, la cité romaine aux mosaïques au pied du Zerhoun',
      en: 'Volubilis, the Roman City of Mosaics at the Foot of Mount Zerhoun',
    },
    fichier: 'histoires/06-volubilis.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Arch_of_Caracalla_%28Triumphal_Arch%29.jpg/960px-Arch_of_Caracalla_%28Triumphal_Arch%29.jpg', alt: { fr: "L'arc de Caracalla à Volubilis, inscription latine au sommet, ouvrant sur la plaine et les oliveraies", en: 'The Arch of Caracalla at Volubilis, Latin inscription at the top, opening onto the plain and olive groves' }, credit: 'CarlOttersen, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Mosaics_in_Volubilis.jpg/960px-Mosaics_in_Volubilis.jpg', alt: { fr: 'Grande mosaïque romaine encore en place à Volubilis, médaillons de personnages, colonnes et arc de Caracalla au fond', en: 'Large Roman mosaic still in place at Volubilis, medallions with figures, columns and the Arch of Caracalla behind' }, credit: 'CarlOttersen, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Decumanus_Maximus.jpg/960px-Decumanus_Maximus.jpg', alt: { fr: 'Le Decumanus Maximus de Volubilis, grande rue pavée bordée de colonnes et arcades, porte au fond', en: 'The Decumanus Maximus of Volubilis, paved main street lined with columns and arcades, gate in the distance' }, credit: 'Christian Rosenbaum, via Wikimedia Commons — CC BY-SA 3.0' },
    ],
  },
  {
    jour: 7,
    lieu: { fr: 'Meknès', en: 'Meknes' },
    titre: {
      fr: 'Meknès, la capitale de Moulay Ismaïl et de Bab Mansour',
      en: 'Meknes, the Capital of Moulay Ismail and Bab Mansour',
    },
    fichier: 'histoires/07-meknes.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Bab_Mansour_gate.jpg/960px-Bab_Mansour_gate.jpg', alt: { fr: 'Bab Mansour à Meknès, grande porte couverte de zellige vert et de calligraphie face à la place el-Hedim', en: 'Bab Mansour in Meknes, the great gate covered in green zellige and calligraphy facing el-Hedim square' }, credit: 'Jerzy Strzelecki, via Wikimedia Commons — CC BY 3.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Meknes_%285685102088%29.jpg/960px-Meknes_%285685102088%29.jpg', alt: { fr: 'Arches en enfilade des écuries Heri Souani à Meknès, murs de pisé ocre sous un olivier', en: 'Receding arches of the Heri Souani stables in Meknes, ochre rammed-earth walls beneath an olive tree' }, credit: 'puffin11k, via Wikimedia Commons — CC0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Royal_Granaries_and_Stables_Meknes_Morocco_161231_%2849682801411%29.jpg/960px-Royal_Granaries_and_Stables_Meknes_Morocco_161231_%2849682801411%29.jpg', alt: { fr: 'Intérieur voûté des greniers royaux Heri Souani à Meknès, arches successives vers la lumière', en: 'Vaulted interior of the Heri Souani royal granaries in Meknes, successive arches toward the light' }, credit: 'bobistraveling, via Wikimedia Commons — CC BY 2.0' },
    ],
  },
  {
    jour: 8,
    lieu: { fr: 'Rabat', en: 'Rabat' },
    titre: {
      fr: 'Rabat, la capitale entre fleuve et océan',
      en: 'Rabat, the Capital Between River and Ocean',
    },
    fichier: 'histoires/08-rabat.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Hassan_Tower%2C_Rabat_%28%D8%B5%D9%88%D9%85%D8%B9%D8%A9_%D8%AD%D8%B3%D8%A7%D9%86%29.jpg/960px-Hassan_Tower%2C_Rabat_%28%D8%B5%D9%88%D9%85%D8%B9%D8%A9_%D8%AD%D8%B3%D8%A7%D9%86%29.jpg', alt: { fr: 'La tour Hassan à Rabat, minaret almohade inachevé en pierre ocre aux motifs sculptés, palmier et colonnes au premier plan', en: 'The Hassan Tower in Rabat, unfinished Almohad minaret in ochre stone with carved patterns, palm tree and columns in the foreground' }, credit: 'Petar Milošević, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Rabat_Kasbah_Oudayas_%281%29.jpg/960px-Rabat_Kasbah_Oudayas_%281%29.jpg', alt: { fr: 'Murailles crénelées ocre de la kasbah des Oudayas à Rabat et sa porte monumentale sculptée, palmiers au premier plan', en: 'Ochre crenellated walls of the Kasbah of the Udayas in Rabat and its carved monumental gate, palm trees in the foreground' }, credit: 'Rémi Jouan, via Wikimedia Commons — CC BY-SA 3.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Rabat%2C_Chellah_necropolis_entrance.jpg/960px-Rabat%2C_Chellah_necropolis_entrance.jpg', alt: { fr: 'Porte monumentale du Chellah à Rabat, arc en fer à cheval sculpté entre deux tours de pierre', en: 'Monumental gate of the Chellah in Rabat, carved horseshoe arch between two stone towers' }, credit: 'Davide Cesare Veniani, via Wikimedia Commons — CC BY-SA 3.0' },
    ],
  },
  {
    jour: 9,
    lieu: { fr: 'El Jadida', en: 'El Jadida' },
    titre: {
      fr: 'El Jadida, Mazagan la cité portugaise et sa citerne de lumière',
      en: 'El Jadida, Mazagan the Portuguese City and Its Cistern of Light',
    },
    fichier: 'histoires/09-el-jadida.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/La_Citerne_portugaise.jpg/960px-La_Citerne_portugaise.jpg', alt: { fr: "La citerne portugaise d'El Jadida, voûtes de pierre et piliers reflétés dans l'eau au sol", en: 'The Portuguese cistern of El Jadida, stone vaults and pillars reflected in the water on the floor' }, credit: 'Guilandre, via Wikimedia Commons — CC BY-SA 3.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Bastion_in_Mazagan.jpg/960px-Bastion_in_Mazagan.jpg', alt: { fr: 'Remparts et porte voûtée grillagée de la cité portugaise de Mazagan à El Jadida sous un ciel bleu', en: 'Ramparts and grilled vaulted gate of the Portuguese city of Mazagan in El Jadida under a blue sky' }, credit: 'Reda benkhadra, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/A_view_of_small_fishing_boats_sitting_in_from_of_the_portuguese_city_in_El_jadida.jpg/960px-A_view_of_small_fishing_boats_sitting_in_from_of_the_portuguese_city_in_El_jadida.jpg', alt: { fr: "Barques de pêche rouges et bleues dans le port d'El Jadida devant les remparts de la cité portugaise", en: 'Red and blue fishing boats in El Jadida harbour in front of the Portuguese city ramparts' }, credit: 'Omalihy, via Wikimedia Commons — CC BY-SA 4.0' },
    ],
  },
  {
    jour: 10,
    lieu: { fr: 'Ouzoud', en: 'Ouzoud' },
    titre: {
      fr: 'Ouzoud, les cascades de 110 mètres au cœur des oliveraies',
      en: 'Ouzoud, the 110-Metre Waterfalls Among the Olive Groves',
    },
    fichier: 'histoires/10-ouzoud.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Ouzoud_Falls%2C_Morocco%2C_20250126_1354_7463.jpg/960px-Ouzoud_Falls%2C_Morocco%2C_20250126_1354_7463.jpg', alt: { fr: "Chute d'Ouzoud en gros plan, voile d'eau blanche sur la falaise rouge et brune couverte de mousse verte", en: 'Close-up of an Ouzoud fall, a white veil of water over the red-brown cliff covered in green moss' }, credit: 'Jakub Hałun, via Wikimedia Commons — CC BY 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Ouzoud_waterfalls_and_rainbow.jpg/960px-Ouzoud_waterfalls_and_rainbow.jpg', alt: { fr: "Deux chutes d'Ouzoud tombant de la falaise rouge, un arc-en-ciel dans la brume au pied des cascades", en: 'Two Ouzoud falls dropping from the red cliff, a rainbow in the mist at the foot of the waterfalls' }, credit: 'Elena Tatiana Chis, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Ouzoud_waterfalls_In_spring-Morocco.jpg/960px-Ouzoud_waterfalls_In_spring-Morocco.jpg', alt: { fr: "Vue d'ensemble des cascades d'Ouzoud au printemps, paliers d'eau entre falaises vertes et bassin au premier plan avec des barques", en: 'Overview of the Ouzoud waterfalls in spring, tiers of water between green cliffs and a basin in the foreground with boats' }, credit: 'Kasmii, via Wikimedia Commons — CC BY-SA 4.0' },
    ],
  },
  {
    jour: 11,
    lieu: { fr: 'Merzouga', en: 'Merzouga' },
    titre: {
      fr: "Merzouga, les dunes de 150 mètres de l'Erg Chebbi",
      en: 'Merzouga, the 150-Metre Dunes of Erg Chebbi',
    },
    fichier: 'histoires/11-merzouga.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Merzouga_Dunes_2011.jpg/960px-Merzouga_Dunes_2011.jpg', alt: { fr: "Crêtes de dunes orange de l'Erg Chebbi à Merzouga, ombres nettes et touffes d'herbe sèche au pied du sable", en: 'Orange dune crests of Erg Chebbi at Merzouga, sharp shadows and tufts of dry grass at the foot of the sand' }, credit: 'Bjørn Christian Tørrissen, via Wikimedia Commons — CC BY-SA 3.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Dunes_de_Merzouga.jpg/960px-Dunes_de_Merzouga.jpg', alt: { fr: 'Vue d’ensemble des dunes de Merzouga depuis la plaine caillouteuse, grande crête orange sous un ciel bleu pâle', en: 'Overview of the Merzouga dunes from the stony plain, a great orange crest under a pale blue sky' }, credit: 'Bernard Gagnon, via Wikimedia Commons — CC BY-SA 3.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Merzouga%2C_Dunes_du_Sahara_%28avril2005%29_%282%29.jpg/960px-Merzouga%2C_Dunes_du_Sahara_%28avril2005%29_%282%29.jpg', alt: { fr: 'Deux dromadaires montés par des visiteurs et guidés à pied sur une dune de Merzouga, empreintes dans le sable orange', en: 'Two dromedaries ridden by visitors and led on foot over a Merzouga dune, footprints in the orange sand' }, credit: 'Pierre André Leclercq, via Wikimedia Commons — CC BY-SA 4.0' },
    ],
  },
  {
    jour: 12,
    lieu: { fr: 'Tanger', en: 'Tangier' },
    titre: {
      fr: "Tanger en poésie, la ville d'Ibn Battuta",
      en: 'Tangier in Poetry, the City of Ibn Battuta',
    },
    fichier: 'histoires/12-tanger.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/84-TANGER.jpg/960px-84-TANGER.jpg', alt: { fr: 'Corniche de Tanger au crépuscule, baie et lumières de la ville', en: 'Tangier corniche at dusk, bay and city lights' }, credit: 'LAMALIF Group, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Ancien_Medina%2C_Tangier%2C_Morocco_-_panoramio.jpg/960px-Ancien_Medina%2C_Tangier%2C_Morocco_-_panoramio.jpg', alt: { fr: "Maisons blanches de l'ancienne médina de Tanger", en: 'White houses of the old medina of Tangier' }, credit: 'logopop, via Wikimedia Commons — CC BY-SA 3.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Cabo_Espartel%2C_Marruecos%2C_2015-12-11%2C_DD_03.JPG/960px-Cabo_Espartel%2C_Marruecos%2C_2015-12-11%2C_DD_03.JPG', alt: { fr: 'Côte du cap Spartel, à l’ouest de Tanger, entre Atlantique et Méditerranée', en: 'Cape Spartel coast west of Tangier, between Atlantic and Mediterranean' }, credit: 'Diego Delso, via Wikimedia Commons — CC BY-SA 4.0' },
    ],
  },
  {
    jour: 13,
    lieu: { fr: 'Asilah', en: 'Asilah' },
    titre: {
      fr: 'Asilah, la ville qui se repeint chaque année',
      en: 'Asilah, the Town That Repaints Itself Every Year',
    },
    fichier: 'histoires/13-asilah.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Assilah_Medina1.jpg/960px-Assilah_Medina1.jpg', alt: { fr: "Ruelle de la médina d'Asilah, murs blancs et bleus et portes colorées sous un ciel bleu", en: 'Alley in the medina of Asilah, white-and-blue walls and colourful doors under a blue sky' }, credit: 'Dans, via Wikimedia Commons — CC BY-SA 3.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Assilah_door.jpg/960px-Assilah_door.jpg', alt: { fr: "Porte verte en arc dans la médina d'Asilah, mur blanc couvert de mains et symboles peints en bleu foncé", en: 'Green arched door in the medina of Asilah, white wall covered with hands and symbols painted in dark blue' }, credit: 'Cesar.mx22, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Borj_Sidi_Mimoun_in_Asilah_city.jpg/960px-Borj_Sidi_Mimoun_in_Asilah_city.jpg', alt: { fr: "Canon sur les remparts d'Asilah face à l'océan Atlantique, maisons blanches en contrebas", en: 'Cannon on the ramparts of Asilah facing the Atlantic Ocean, white houses below' }, credit: 'OussamaHamama, via Wikimedia Commons — CC BY-SA 4.0' },
    ],
  },
  {
    jour: 14,
    lieu: { fr: 'Larache', en: 'Larache' },
    titre: {
      fr: "Larache et Lixus, le jardin des pommes d'or",
      en: 'Larache and Lixus, the Garden of the Golden Apples',
    },
    fichier: 'histoires/14-larache.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Lixus2.jpg/960px-Lixus2.jpg', alt: { fr: "Ruines de Lixus au premier plan, marais salants et Larache au loin vers l'océan", en: 'Ruins of Lixus in the foreground, salt pans and Larache in the distance towards the ocean' }, credit: 'El Mesbahi Mohamed, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Ruins_at_Lixus_archaeological_site_60.jpg/960px-Ruins_at_Lixus_archaeological_site_60.jpg', alt: { fr: 'Rangée de colonnes antiques sur le site archéologique de Lixus, sous un ciel bleu', en: 'Row of ancient columns at the archaeological site of Lixus, under a blue sky' }, credit: 'Ideophagous, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Larache_Plaza_de_Espana.jpg/960px-Larache_Plaza_de_Espana.jpg', alt: { fr: 'Rue de Larache bordée de palmiers menant à la place de la Libération, ancienne Plaza de España', en: 'Street in Larache lined with palm trees leading to Liberation Square, the former Plaza de España' }, credit: 'Dans, via Wikimedia Commons — CC BY-SA 3.0' },
    ],
  },
  {
    jour: 15,
    lieu: { fr: 'Kénitra', en: 'Kenitra' },
    titre: {
      fr: 'Kénitra, la ville du petit pont sur le Sebou',
      en: 'Kenitra, the City of the Little Bridge over the Sebou',
    },
    fichier: 'histoires/15-kenitra.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Sbou_River_-_Corniche_Kenitra.jpg/960px-Sbou_River_-_Corniche_Kenitra.jpg', alt: { fr: 'Corniche de Kénitra le long du Sebou, pelouse et promeneurs sous un ciel de nuages', en: 'Kenitra corniche along the Sebou, lawn and walkers under a cloudy sky' }, credit: 'Hakim Dahoune, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Avenue_Mohammed_V_%C3%A0_K%C3%A9nitra.jpg/960px-Avenue_Mohammed_V_%C3%A0_K%C3%A9nitra.jpg', alt: { fr: 'Avenue Mohammed V à Kénitra au crépuscule, immeubles et grue de chantier', en: 'Mohammed V Avenue in Kenitra at dusk, buildings and a construction crane' }, credit: 'Fauve, via Wikimedia Commons — CC BY 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Kasbah_Mehdia_Portail-wtajri.jpg/960px-Kasbah_Mehdia_Portail-wtajri.jpg', alt: { fr: 'Porte monumentale de la kasbah de Mehdia, battants de bois ouverts sur la lumière', en: 'Monumental gate of the kasbah of Mehdia, wooden doors open to the light' }, credit: 'Wafaa Tajri, via Wikimedia Commons — CC BY-SA 2.0' },
    ],
  },
  {
    jour: 16,
    lieu: { fr: 'Ben Guerir', en: 'Ben Guerir' },
    titre: {
      fr: 'Ben Guerir, la ville du phosphate devenue ville verte du savoir',
      en: 'Ben Guerir, the Phosphate City Turned Green City of Knowledge',
    },
    fichier: 'histoires/16-ben-guerir.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Ben_Guerir_-_Mohammed_VI_Polytechnic_University_UM6P.jpg/960px-Ben_Guerir_-_Mohammed_VI_Polytechnic_University_UM6P.jpg', alt: { fr: "Vue aérienne du campus de l'Université Mohammed VI Polytechnique à Ben Guerir, grande voile ondulée au-dessus de la cour, bâtiments ocre", en: 'Aerial view of the Mohammed VI Polytechnic University campus in Ben Guerir, large undulating canopy over the courtyard, ochre buildings' }, credit: 'Le360, via Wikimedia Commons — CC BY 3.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/UM6P_Campus_2_viewed_from_UM6P_Campus_1%2C_Mohammed_VI_Green_City%2C_Benguerir_%28Morocco%29.jpg/960px-UM6P_Campus_2_viewed_from_UM6P_Campus_1%2C_Mohammed_VI_Green_City%2C_Benguerir_%28Morocco%29.jpg', alt: { fr: 'Bâtiments ocre du campus UM6P dans la ville verte Mohammed VI à Ben Guerir, palmiers et végétation au premier plan sous un ciel bleu', en: 'Ochre UM6P campus buildings in the Mohammed VI Green City in Ben Guerir, palm trees and greenery in the foreground under a blue sky' }, credit: 'SkyeyIncrease, via Wikimedia Commons — CC0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/%D8%B3%D9%8A%D8%AF%D9%8A_%D8%A8%D9%88%D8%B9%D8%AB%D9%85%D8%A7%D9%86_%D8%A7%D9%84%D8%B1%D8%AD%D8%A7%D9%85%D9%86%D8%A9.jpg/960px-%D8%B3%D9%8A%D8%AF%D9%8A_%D8%A8%D9%88%D8%B9%D8%AB%D9%85%D8%A7%D9%86_%D8%A7%D9%84%D8%B1%D8%AD%D8%A7%D9%85%D9%86%D8%A9.jpg', alt: { fr: 'Terres de la plaine de Rehamna près de Sidi Bou Othmane avant la moisson, champs dorés et collines des Jbilet', en: 'Lands of the Rehamna plain near Sidi Bou Othmane before harvest, golden fields and the Jbilet hills' }, credit: 'Younes (يونس المحتفظ), via Wikimedia Commons — CC BY-SA 4.0' },
    ],
  },
  {
    jour: 17,
    lieu: { fr: 'Safi', en: 'Safi' },
    titre: {
      fr: "Safi, la capitale de la poterie face à l'Atlantique",
      en: 'Safi, the Pottery Capital Facing the Atlantic',
    },
    fichier: 'histoires/17-safi.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Safi_city%2C_Morocco.jpg/960px-Safi_city%2C_Morocco.jpg', alt: { fr: "Baie de Safi vue des hauteurs, digue du port en courbe sur l'Atlantique turquoise, ville et installations portuaires au loin, palmier au premier plan", en: 'Bay of Safi seen from the heights, curved harbour breakwater on the turquoise Atlantic, city and port facilities in the distance, palm tree in the foreground' }, credit: 'Mounir Neddi, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Poterie_de_Safi_Maroc_Morocco_Marueccos.JPG/960px-Poterie_de_Safi_Maroc_Morocco_Marueccos.JPG', alt: { fr: 'Boutique de poterie de Safi débordant de céramiques colorées, plats, bols et tajines émaillés bleu, vert, ocre et rouge sur les étagères', en: 'Safi pottery shop overflowing with colourful ceramics, glazed plates, bowls and tagines in blue, green, ochre and red on the shelves' }, credit: 'Princedesmers01, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Safi_les_remparts..JPG/960px-Safi_les_remparts..JPG', alt: { fr: 'Remparts de pierre de Safi, tour crénelée et porte voûtée grillagée de la forteresse portugaise sous un ciel clair', en: 'Stone ramparts of Safi, crenellated tower and gated arched doorway of the Portuguese fortress under a clear sky' }, credit: 'Princedesmers, via Wikimedia Commons — CC BY-SA 3.0' },
    ],
  },
  {
    jour: 18,
    lieu: { fr: 'Agadir', en: 'Agadir' },
    titre: {
      fr: "Agadir, la ville reconstruite face à l'Atlantique",
      en: 'Agadir, the City Rebuilt Facing the Atlantic',
    },
    fichier: 'histoires/18-agadir.md',
    photos: [
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Kasbah_of_Agadir_Oufella_%28cropped%29.jpg/960px-Kasbah_of_Agadir_Oufella_%28cropped%29.jpg', alt: { fr: "Murailles blanches crénelées de la kasbah d'Agadir Oufella au soleil couchant, esplanade pavée, dromadaire sellé d'orange et palmier", en: 'White crenellated walls of the Agadir Oufella kasbah at sunset, paved esplanade, camel with an orange saddle and a palm tree' }, credit: 'Mwintirew, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Souk_El_Had_Entrance.jpg/960px-Souk_El_Had_Entrance.jpg', alt: { fr: "Entrée monumentale du souk El Had à Agadir, portail portant le nom du souk en arabe, en latin et en tifinagh, portes fermées et passage piéton", en: "Monumental entrance of the Souk El Had in Agadir, gateway bearing the souk's name in Arabic, Latin and Tifinagh scripts, closed gates and a pedestrian crossing" }, credit: 'Anass Sedrati, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Agadir_bay.jpg/960px-Agadir_bay.jpg', alt: { fr: "Vue aérienne de la baie d'Agadir, longue plage de sable en courbe sur l'Atlantique turquoise, immeubles blancs aux toits rouges et corniche", en: 'Aerial view of Agadir bay, long curved sandy beach on the turquoise Atlantic, white buildings with red roofs and the seafront road' }, credit: 'AJSPARK4444, via Wikimedia Commons' },
    ],
  },
  {
    jour: 19,
    lieu: { fr: 'Taroudant', en: 'Taroudant' },
    titre: {
      fr: 'Taroudant, les remparts rouges du Souss',
      en: 'Taroudant, the Red Walls of the Souss',
    },
    fichier: 'histoires/19-taroudant.md',
    photos: [
      { src: 'https://lahbabiguide.com/wp-content/uploads/2026/12/taroudant-old-medina-1.jpg', alt: { fr: 'Remparts crénelés de Taroudant le long d’une avenue bordée de palmiers, tours carrées en pisé ocre sous un ciel bleu', en: 'Crenellated ramparts of Taroudant along a palm-lined avenue, square rammed-earth towers under a blue sky' }, credit: 'Bjørn Christian Tørrissen, via Wikimedia Commons — CC BY-SA 3.0' },
      { src: 'https://lahbabiguide.com/wp-content/uploads/2026/12/taroudant-old-medina-2.jpg', alt: { fr: 'Avenue bordée de palmiers entre les remparts de Taroudant, vue depuis les murs', en: 'Palm-lined avenue between the ramparts of Taroudant, seen from the walls' }, credit: 'Mounir naoufi, via Wikimedia Commons — CC BY-SA 4.0' },
      { src: 'https://lahbabiguide.com/wp-content/uploads/2026/12/taroudant-old-medina-3.jpg', alt: { fr: 'Porte historique des remparts de Taroudant à côté d’une ouverture plus récente pour la circulation, passants au premier plan', en: 'Historic gate in the ramparts of Taroudant beside a later traffic opening, people walking in the foreground' }, credit: 'Jongleur100, via Wikimedia Commons — domaine public' },
    ],
  },
];

const UI = {
  fr: { kicker: 'LE MAROC, UNE HISTOIRE PAR JOUR', devise: '« Chaque ville a une histoire. Chaque village a une mémoire. Chaque tradition raconte le Maroc. »', jour: 'Jour', photos: 'Photographies libres de droits', lire: "Lire l'histoire complète", sources: 'Sources citées dans l’article complet.' },
  en: { kicker: 'MOROCCO, ONE STORY A DAY', devise: '“Every city has a story. Every village has a memory. Every tradition tells Morocco.”', jour: 'Day', photos: 'Rights-free photographs', lire: 'Read the full story', sources: 'Sources cited in the full article.' },
  ar: { kicker: 'المغرب، قصة كل يوم', devise: '«لكل مدينة قصة. ولكل قرية ذاكرة. وكل تقليد يروي المغرب.»', jour: 'اليوم', photos: 'صور حرة الحقوق', lire: "Lire l'histoire complète (FR/EN)", sources: 'Sources citées dans l’article complet.' },
  es: { kicker: 'MARRUECOS, UNA HISTORIA AL DÍA', devise: '«Cada ciudad tiene una historia. Cada pueblo tiene una memoria. Cada tradición cuenta Marruecos.»', jour: 'Día', photos: 'Fotografías libres de derechos', lire: 'Leer la historia completa (FR/EN)', sources: 'Fuentes citadas en el artículo completo.' },
};

function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

export function renderHistoire(lang = 'fr') {
  const h = HISTOIRES[HISTOIRES.length - 1];
  const ui = UI[lang] || UI.fr;
  const articleLang = lang === 'en' ? 'en' : 'fr';
  const figs = h.photos.map((p) => `<figure><img src="${esc(p.src)}" alt="${esc(p.alt[articleLang])}" loading="lazy" decoding="async"><figcaption>${esc(p.alt[articleLang])} — ${esc(p.credit)}</figcaption></figure>`).join('');
  return `<p class="eyebrow">${esc(ui.kicker)}</p><h2 id="histoire-title">${esc(h.titre[articleLang])}</h2><p class="histoire-devise"><em>${esc(ui.devise)}</em></p><h3>${esc(ui.photos)}</h3><div class="histoire-photos">${figs}</div><p><a href="${esc(h.fichier)}">${esc(ui.lire)}</a> — ${esc(ui.sources)}</p>`;
}

if (typeof document !== 'undefined') {
  const section = document.getElementById('histoire-du-jour');
  if (section) {
    const draw = () => { section.innerHTML = renderHistoire(document.getElementById('language')?.value || 'fr'); };
    draw();
    document.getElementById('language')?.addEventListener('change', draw);
  }
}
