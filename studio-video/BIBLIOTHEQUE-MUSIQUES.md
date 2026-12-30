# MAROC VIP — Bibliothèque de musiques autorisées (0 €)

Règle absolue : **jamais de musique protégée sans autorisation écrite.**
Chaque piste utilisée est consignée ici (titre, auteur, source, licence,
date de vérification, plateformes couvertes) avant publication.
Licences revérifiées le 17/12/2026 sur les pages de licence des sources.

## 1. Musique originale MAROC VIP (priorité, risque zéro)
- `musique/signature-maroc-vip.wav` — boucle 24 s, composition originale
  générée localement (`generer-signature.py`), maqâm hijaz + bendir.
- `musique/signature-courte.wav` — jingle 4,5 s, même origine.
- Droits : 100 % MAROC VIP, toutes plateformes, monétisation libre.

## 2. Sources libres vérifiées (ambiance marocaine/orientale)
| Source | Licence | Crédit | Plateformes | Vigilance |
|---|---|---|---|---|
| Pixabay Music | Pixabay Content License : usage commercial dans une œuvre plus large, modification libre | Non requis (apprécié) | YouTube, TikTok, Reels, Facebook, X | Pas de redistribution de la piste seule ; certains contributeurs enregistrent en Content ID → garder la preuve de licence |
| YouTube Audio Library | Licence YouTube standard ou Creative Commons selon piste | Seulement pistes CC, en description | **YouTube uniquement** (aucune garantie hors YouTube) | Ne pas réutiliser sur TikTok/Reels |
| Free Music Archive | Creative Commons piste par piste | Oui si BY (titre, auteur, source, licence) | Selon licence | Éviter NC (non commercial) et ND (pas de synchro vidéo) ; ne retenir que CC0/BY/BY-SA |
| Incompetech (Kevin MacLeod) | CC BY 4.0 | Oui, toujours | Toutes | Catalogue surtout occidental, peu d'ambiance marocaine |
| Wikimedia Commons | Licence par fichier (souvent CC BY-SA) | Oui | Toutes selon licence | Enregistrements traditionnels possibles ; vérifier chaque fichier, qualité variable |

Recherches d'ambiance à mener piste par piste : « gnawa », « andalusian »,
« oud », « amazigh », « chaabi », « sahara », « morocco », « maghreb »
sur Pixabay Music et Free Music Archive (filtre CC0/BY uniquement).

## 3. À proscrire
- Musiques des bibliothèques intégrées TikTok/Instagram réutilisées hors
  de leur plateforme (licence limitée à l'app et au type de compte).
- NoCopyrightSounds pour Shorts/TikTok/Reels (licence inadaptée).
- Toute piste « libre » sans page de licence identifiable.
- Enregistrements traditionnels marocains commerciaux (gnawa, chaâbi,
  andalou) sans autorisation : l'œuvre traditionnelle peut être ancienne,
  l'enregistrement, lui, est protégé.

## 4. Registre des pistes utilisées
| Date | Titre | Auteur | Source | Licence | Vidéo |
|---|---|---|---|---|---|
| 17/12/2026 | Signature MAROC VIP | MAROC VIP (synthèse locale) | studio-video/musique | Originale | test-jour-01-fes.mp4 |
| 20/12/2026 | Oud ancien de Walili | VIP Marocain (synthèse locale) | studio-video/musique/volubilis-oud-ancien.wav | Originale | volubilis-fr/en/ar.mp4 |
| 21/12/2026 | Tarija impériale de Meknès | VIP Marocain (synthèse locale) | studio-video/musique/meknes-tarija-imperiale.wav | Originale | meknes-fr/en/ar.mp4 |
| 22/12/2026 | Vague du Bouregreg | VIP Marocain (synthèse locale) | studio-video/musique/rabat-vague-bouregreg.wav | Originale | rabat-fr/en/ar.mp4 |
| 22/12/2026 soir | Darbouka des Lions | VIP Marocain (synthèse locale) | studio-video/musique/lions-darbouka-12e.wav | Originale | lions-12e-homme-ar.mp4 |
| 23/12/2026 | Reflet de Mazagan | VIP Marocain (synthèse locale) | studio-video/musique/el-jadida-reflet-mazagan.wav | Originale | el-jadida-fr/en/ar.mp4 |
| 23/12/2026 | Fête des trois rives | VIP Marocain (synthèse locale) | studio-video/musique/finale-2030-fete-trois-rives.wav | Originale | finale-2030-trois-pays-fr.mp4 |
| 23/12/2026 midi | Hilos de oro de Tetuán | VIP Marocain (synthèse locale) | studio-video/musique/caftan-hilos-oro-tetuan.wav | Originale | caftan-midi-es.mp4 |
| 23/12/2026 soir | Rails de l'Atlantique | VIP Marocain (synthèse locale) | studio-video/musique/villes-hotes-rails-atlantique.wav | Originale | villes-hotes-transport-en.mp4 |

| 24/12/2026 | Brume d'Ouzoud | VIP Marocain (synthèse locale) | studio-video/musique/ouzoud-brume.wav | Originale | ouzoud-fr.mp4 |
| 24/12/2026 | Rêve des jeunes Lions | VIP Marocain (synthèse locale) | studio-video/musique/finale-2030-reve-jeunes-lions.wav | Originale | finale-2030-jeunesse-ar.mp4 |

## RÈGLE BROKLIN 23/12/2026 — MUSIQUE + JOUR X (obligatoire)
- Musique OBLIGATOIRE, différente à chaque vidéo, clairement audible (intro musique seule ≥ -28 dB RMS, jamais piste quasi silencieuse type -43 dB).
- JAMAIS « Jour 1 / Jour 2 / Jour X / Day X » à l'écran, dans les titres, légendes ou voix. Annoncer le prochain lieu par son nom seulement.
- QC avant publication : ffprobe durée audio = durée vidéo (±0,5 s), décodage audio réel, RMS intro + total mesurés et consignés. Audio corrompu/absent = ne pas publier, refaire.
- Cause 23/12 : mix amix/apad a produit des MP4 VIP à timestamps audio corrompus (53 frames, durée audio 0,024 s) = pas de son chez Broklin. Versions corrigées dans videos/corrigees-23dec/.
| 24/12/2026 midi | Qraqeb Night Pulse | VIP Marocain (synthèse locale) | studio-video/musique/gnawa-qraqeb-night-pulse.wav | Originale | gnawa-midi-en.mp4 |
| 24/12/2026 soir | Diffa du soir | VIP Marocain (synthèse locale) | studio-video/musique/hospitalite-diffa-du-soir.wav | Originale | hospitalite-soir-fr.mp4 |
| 25/12/2026 | Souffle de l'Erg Chebbi (68 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/merzouga-souffle-erg-chebbi.wav | Originale | merzouga-en.mp4 |
| 25/12/2026 | Fiesta de las familias (118 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/finale-2030-fiesta-familias.wav | Originale | finale-2030-familias-es.mp4 |
| 25/12/2026 midi | Étoiles de Fès (100 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/zellige-etoiles-de-fes.wav | Originale | zellige-midi-ar.mp4 |
| 25/12/2026 soir | Tambours de León (112 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/histoire-mondial-tambours-de-leon.wav | Originale | histoire-mondial-soir-fr.mp4 |
| 26/12/2026 | Poème du Détroit (84 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/tanger-poeme-du-detroit.wav | Originale | tanger-fr.mp4 |
| 26/12/2026 | Countdown to Rabat (124 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/finale-2030-countdown-to-rabat.wav | Originale | finale-2030-flash-26dec-en.mp4 |
| 26/12/2026 midi | Rugido de las Leonas (108 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/lionnes-rugido-de-las-leonas.wav | Originale | lionnes-midi-es.mp4 |
| 26/12/2026 soir | Voix de Benslimane (96 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/petition-voix-de-benslimane.wav | Originale | petition-finale-soir-ar.mp4 |
| 27/12/2026 | Chaux et bleu d'Asilah (92 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/asilah-chaux-et-bleu.wav | Originale | asilah-fr.mp4 |
| 27/12/2026 | Cuatro demandas (116 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/finale-2030-cuatro-demandas.wav | Originale | finale-2030-demandas-27dec-es.mp4 |
| 27/12/2026 midi | Dubai Golden Lions (122 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/globe-dubai-golden-lions.wav | Originale | globe-dubai-midi-27dec-en.mp4 |
| 28/12/2026 midi | No.1 in the World (104 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/hakimi-no1-world.wav | Originale | hakimi-no1-midi-28dec-en.mp4 |
| 29/12/2026 | جسر سبو الصغير (90 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/kenitra-jisr-sebou.wav | Originale | kenitra-29dec-ar.mp4 |
| 29/12/2026 | Best Defender of the World (132 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/finale-2030-best-defender.wav | Originale | finale-2030-hakimi-defender-29dec-en.mp4 |
| 30/12/2026 | Plaine de Rehamna (96 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/ben-guerir-plaine-rehamna.wav | Originale | ben-guerir-30dec-fr.mp4 |
| 30/12/2026 | سعة الحلم (126 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/finale-2030-capacite.wav | Originale | finale-2030-capacite-30dec-ar.mp4 |
| 30/12/2026 midi | Del Atlas a los Alpes (114 BPM) | VIP Marocain (synthèse locale) | studio-video/musique/esqui-del-atlas-a-los-alpes.wav | Originale | esqui-midi-30dec-es.mp4 |
