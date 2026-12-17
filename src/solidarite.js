// VIP Marocain — rubrique « Solidarité Maroc — Ensemble pour le Maroc ».
// Règles absolues : aucune collecte ouverte, aucun don encaissé, aucune coordonnée
// bancaire, VIP Marocain n'est pas une association caritative, aucun bénéficiaire
// inventé. Participation gratuite via l'espace communauté existant (#vip-maroc).
export const ETAT_COLLECTE = 'aucune'; // 'aucune' tant qu'aucun organisme validé

const SITE = 'https://berry93400.github.io/MEMOIRES-DU-MAROC/';

const UI = {
  fr: {
    kicker: 'VIP MAROCAIN — SOLIDARITÉ', title: 'Solidarité Maroc — Ensemble pour le Maroc ❤️🇲🇦',
    intro: 'VIP Marocain ne se contente pas de faire découvrir le Maroc : notre communauté internationale veut aussi contribuer positivement à son patrimoine, à ses habitants et à son avenir. En toute transparence, sans pression, et sans aucun frais pour VIP Marocain.',
    visionTitle: 'Notre vision',
    vision: ['Éducation : soutenir des projets éducatifs pour les enfants et les jeunes.', 'Patrimoine : aider à préserver les traditions, les monuments et les savoir-faire.', 'Artisans : soutenir les artisans et les initiatives locales qui font vivre l’artisanat marocain.', 'Populations dans le besoin : contribuer à des projets solidaires concrets et vérifiés.'],
    charteTitle: 'Charte de transparence obligatoire',
    charte: 'Avant tout projet présenté ici, nous publierons : le nom de l’association ou de l’organisme bénéficiaire, son identité juridique et ses coordonnées vérifiées, l’objectif précis du projet, le montant recherché, les sommes collectées et leur utilisation lorsqu’elles sont vérifiables, ainsi que les justificatifs et comptes rendus disponibles. Nous n’inventerons jamais une association, un bénéficiaire, un projet ou un résultat.',
    etat: 'Aucune collecte ouverte à ce jour — les projets seront présentés uniquement après validation de l’organisme bénéficiaire et du cadre légal.',
    statut: 'VIP Marocain est un média culturel, pas une association caritative. Nous ne collectons aucune coordonnée bancaire sur ce site et n’encaissons aucun don sur un compte personnel. Si un projet est validé un jour, les dons passeront directement par une solution légale et sécurisée au nom de l’organisme bénéficiaire, et resteront volontaires, sans pression.',
    gratuitTitle: 'Participer gratuitement, dès aujourd’hui',
    gratuit: ['Partager les histoires et les actualités du Maroc autour de vous.', 'Envoyer un témoignage ou un souvenir du Maroc.', 'Proposer une photographie, avec votre autorisation.', 'Faire découvrir une ville, un village ou une tradition.', 'Recommander un artisan ou une association à vérifier.', 'Rejoindre la communauté internationale VIP Marocain.'],
    participer: 'Participer via l’espace communauté', histoires: 'Découvrir l’histoire du jour', actualites: 'Lire les actualités',
    partager: 'Partager VIP Marocain', partageTexte: 'Découvrez VIP Marocain — une histoire du Maroc chaque jour 🇲🇦',
    bilanTitle: 'Rapport public de solidarité',
    bilanVide: 'Aucun projet soutenu à ce jour. Lorsqu’un projet validé existera, ce bilan publiera en toute transparence les dons reçus et leur utilisation, avec l’accord de l’organisme concerné.',
  },
  en: {
    kicker: 'VIP MAROCAIN — SOLIDARITY', title: 'Solidarity Morocco — Together for Morocco ❤️🇲🇦',
    intro: 'VIP Marocain does more than showcase Morocco: our international community also wants to contribute positively to its heritage, its people and its future. Fully transparently, without pressure, and at no cost to VIP Marocain.',
    visionTitle: 'Our vision',
    vision: ['Education: support educational projects for children and young people.', 'Heritage: help preserve traditions, monuments and know-how.', 'Artisans: support the artisans and local initiatives that keep Moroccan craftsmanship alive.', 'People in need: contribute to concrete, verified solidarity projects.'],
    charteTitle: 'Mandatory transparency charter',
    charte: 'Before any project is presented here, we will publish: the name of the beneficiary association or organisation, its verified legal identity and contact details, the precise goal of the project, the amount sought, the sums collected and their use when verifiable, and the available supporting documents and reports. We will never invent an association, a beneficiary, a project or a result.',
    etat: 'No fundraising is open at this time — projects will be presented only after validation of the beneficiary organisation and of the legal framework.',
    statut: 'VIP Marocain is a cultural media outlet, not a charity. We never collect bank details on this site and never receive donations into a personal account. If a project is ever validated, donations will go directly through a legal, secure solution in the beneficiary organisation’s name, and will remain voluntary, without pressure.',
    gratuitTitle: 'Take part for free, starting today',
    gratuit: ['Share Morocco’s stories and news around you.', 'Send a testimony or a memory of Morocco.', 'Offer a photograph, with your permission.', 'Introduce a city, a village or a tradition.', 'Recommend an artisan or an association for us to verify.', 'Join the international VIP Marocain community.'],
    participer: 'Take part via the community space', histoires: 'Discover today’s story', actualites: 'Read the news',
    partager: 'Share VIP Marocain', partageTexte: 'Discover VIP Marocain — a story of Morocco every day 🇲🇦',
    bilanTitle: 'Public solidarity report',
    bilanVide: 'No project supported yet. When a validated project exists, this report will transparently publish donations received and their use, with the agreement of the organisation concerned.',
  },
  ar: {
    kicker: 'VIP MAROCAIN — التضامن', title: 'تضامن المغرب — معاً من أجل المغرب ❤️🇲🇦',
    intro: 'لا يكتفي VIP Marocain بالتعريف بالمغرب: مجتمعنا الدولي يريد أيضاً المساهمة إيجابياً في تراثه وسكانه ومستقبله، بشفافية تامة ودون أي ضغط ودون أي تكلفة على VIP Marocain.',
    visionTitle: 'رؤيتنا',
    vision: ['التعليم: دعم المشاريع التعليمية للأطفال والشباب.', 'التراث: المساعدة في الحفاظ على التقاليد والمعالم والحرف.', 'الحرفيون: دعم الحرفيين والمبادرات المحلية.', 'المحتاجون: المساهمة في مشاريع تضامنية ملموسة وموثقة.'],
    charteTitle: 'ميثاق الشفافية الإلزامي',
    charte: 'قبل عرض أي مشروع هنا، سننشر: اسم الجمعية أو الجهة المستفيدة، هويتها القانونية وبياناتها الموثقة، الهدف الدقيق للمشروع، المبلغ المطلوب، المبالغ المجموعة واستعمالها متى أمكن التحقق منها، والوثائق والتقارير المتاحة. لن نخترع أبداً جمعية أو مستفيداً أو مشروعاً أو نتيجة.',
    etat: 'لا توجد أي عملية جمع مفتوحة حالياً — لن تُعرض المشاريع إلا بعد التحقق من الجهة المستفيدة ومن الإطار القانوني.',
    statut: 'VIP Marocain وسيلة إعلام ثقافية وليس جمعية خيرية. لا نجمع أي بيانات بنكية على هذا الموقع ولا نتلقى أي تبرع في حساب شخصي. وإذا تم التحقق من مشروع يوماً ما، فستمر التبرعات مباشرة عبر حل قانوني وآمن باسم الجهة المستفيدة، وستبقى طوعية دون ضغط.',
    gratuitTitle: 'شارك مجاناً، ابتداءً من اليوم',
    gratuit: ['شارك قصص المغرب وأخباره من حولك.', 'أرسل شهادة أو ذكرى عن المغرب.', 'اقترح صورة، بإذنك.', 'عرّف بمدينة أو قرية أو تقليد.', 'رشّح حرفياً أو جمعية للتحقق منها.', 'انضم إلى مجتمع VIP Marocain الدولي.'],
    participer: 'شارك عبر فضاء المجتمع', histoires: 'اكتشف قصة اليوم', actualites: 'اقرأ الأخبار',
    partager: 'شارك VIP Marocain', partageTexte: 'اكتشف VIP Marocain — قصة من المغرب كل يوم 🇲🇦',
    bilanTitle: 'التقرير العمومي للتضامن',
    bilanVide: 'لا يوجد أي مشروع مدعوم حتى الآن. وعندما يوجد مشروع موثق، سينشر هذا التقرير بشفافية التبرعات المستلمة واستعمالها، بموافقة الجهة المعنية.',
  },
  es: {
    kicker: 'VIP MAROCAIN — SOLIDARIDAD', title: 'Solidaridad Marruecos — Juntos por Marruecos ❤️🇲🇦',
    intro: 'VIP Marocain no solo da a conocer Marruecos: nuestra comunidad internacional también quiere contribuir positivamente a su patrimonio, a sus habitantes y a su futuro. Con total transparencia, sin presión y sin ningún coste para VIP Marocain.',
    visionTitle: 'Nuestra visión',
    vision: ['Educación: apoyar proyectos educativos para niños y jóvenes.', 'Patrimonio: ayudar a preservar tradiciones, monumentos y saberes.', 'Artesanos: apoyar a los artesanos y las iniciativas locales.', 'Personas necesitadas: contribuir a proyectos solidarios concretos y verificados.'],
    charteTitle: 'Carta de transparencia obligatoria',
    charte: 'Antes de presentar cualquier proyecto aquí, publicaremos: el nombre de la asociación u organismo beneficiario, su identidad jurídica y datos verificados, el objetivo preciso del proyecto, el importe buscado, las sumas recaudadas y su uso cuando sean verificables, y los justificantes e informes disponibles. Nunca inventaremos una asociación, un beneficiario, un proyecto o un resultado.',
    etat: 'Ninguna colecta abierta por ahora: los proyectos se presentarán únicamente tras validar el organismo beneficiario y el marco legal.',
    statut: 'VIP Marocain es un medio cultural, no una asociación caritativa. No recogemos datos bancarios en este sitio ni recibimos donaciones en una cuenta personal. Si un proyecto se valida algún día, las donaciones pasarán directamente por una solución legal y segura a nombre del organismo beneficiario, y seguirán siendo voluntarias, sin presión.',
    gratuitTitle: 'Participa gratis, desde hoy',
    gratuit: ['Comparte las historias y noticias de Marruecos.', 'Envía un testimonio o un recuerdo de Marruecos.', 'Propón una fotografía, con tu autorización.', 'Da a conocer una ciudad, un pueblo o una tradición.', 'Recomienda un artesano o una asociación para verificar.', 'Únete a la comunidad internacional VIP Marocain.'],
    participer: 'Participar vía el espacio comunidad', histoires: 'Descubrir la historia del día', actualites: 'Leer la actualidad',
    partager: 'Compartir VIP Marocain', partageTexte: 'Descubre VIP Marocain: una historia de Marruecos cada día 🇲🇦',
    bilanTitle: 'Informe público de solidaridad',
    bilanVide: 'Ningún proyecto apoyado hasta hoy. Cuando exista un proyecto validado, este informe publicará con transparencia las donaciones recibidas y su uso, con el acuerdo del organismo interesado.',
  },
};

function esc(s) { return String(s).replace(/[&<>\"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

export function renderSolidarite(lang = 'fr') {
  const ui = UI[lang] || UI.fr;
  const txt = encodeURIComponent(ui.partageTexte);
  const url = encodeURIComponent(SITE);
  const share = [
    ['WhatsApp', `https://wa.me/?text=${txt}%20${url}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    ['X', `https://twitter.com/intent/tweet?text=${txt}&url=${url}`],
    ['E-mail', `mailto:?subject=${txt}&body=${url}`],
  ].map(([n, h]) => `<a class="sol-share" href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>`).join('');
  return `<p class="eyebrow">${esc(ui.kicker)}</p>
    <h2 id="solidarite-title">${esc(ui.title)}</h2>
    <p class="actu-intro">${esc(ui.intro)}</p>
    <div class="actu-grid">
      <article class="actu-card"><h3>${esc(ui.visionTitle)}</h3><ul>${ui.vision.map((v) => `<li>${esc(v)}</li>`).join('')}</ul></article>
      <article class="actu-card"><h3>${esc(ui.charteTitle)}</h3><p>${esc(ui.charte)}</p>
        <p class="sol-etat" role="status"><strong>${esc(ui.etat)}</strong></p><p>${esc(ui.statut)}</p></article>
      <article class="actu-card"><h3>${esc(ui.gratuitTitle)}</h3><ul>${ui.gratuit.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>
        <p class="sol-actions"><a class="sol-cta" href="#vip-maroc">${esc(ui.participer)}</a>
        <a href="#histoire-du-jour">${esc(ui.histoires)}</a> · <a href="#actualites">${esc(ui.actualites)}</a></p>
        <h4>${esc(ui.partager)}</h4><p class="sol-shares">${share}</p></article>
      <article class="actu-card"><h3>${esc(ui.bilanTitle)}</h3><p class="sol-bilan-vide">${esc(ui.bilanVide)}</p></article>
    </div>`;
}

if (typeof document !== 'undefined') {
  const draw = () => {
    const section = document.getElementById('solidarite');
    if (!section) return;
    section.innerHTML = renderSolidarite(document.getElementById('language')?.value || 'fr');
  };
  draw();
  document.getElementById('language')?.addEventListener('change', draw);
}
