/**
 * Kit C2 de la tâche 1 du TCF Canada (message de 60 à 120 mots), fourni par l'utilisateur le 06/12/2026.
 * Sert aux semaines « Expression écrite, tâche 1 » : un template et un sujet par séance, et l'onglet Sujets.
 */

export interface KitTemplate {
  n: number;
  titre: string;
  registre: string;
  /** Une ou deux versions (accepter / décliner, amical / formel). */
  versions: Array<{ nom?: string; texte: string }>;
  marqueurs: string;
}

export const KIT_BREF =
  "Un message de 60 à 120 mots (courriel, mot, note) en 10 à 12 minutes. La consigne fixe un destinataire, un but et 2 à 4 éléments à traiter. Visez 90 à 120 mots : sous 80, la copie paraît pauvre ; au-delà de 120, vous sortez de la consigne.";

export const KIT_NOTATION = [
  "La consigne est-elle remplie ? Chaque élément demandé a sa phrase. Un élément oublié plafonne la note, quel que soit le style.",
  "Le registre est-il juste ? Tu ou vous, salutation et clôture cohérentes du début à la fin.",
  "Le message est-il efficace ? Le destinataire sait quoi faire, quand et pourquoi.",
  "La langue est-elle riche et correcte ? C'est seulement ici que le C2 se joue.",
];

export const KIT_MARQUEURS: Array<[string, string, string]> = [
  ["Précision lexicale", "Un verbe exact à la place d'un verbe passe-partout", "décrocher un poste, reporter un rendez-vous, se charger de"],
  ["Syntaxe variée", "Subjonctif, conditionnel passé, participe, relative, gérondif", "que je puisse, j'aurais aimé, ayant appris, en espérant"],
  ["Justification", "Chaque demande ou proposition a sa raison", "apportez votre badge, qui nous donne droit au tarif de groupe"],
  ["Anticipation", "Le message prévoit la suite : plan B, échéance, alternative", "en cas de pluie, nous nous replierons chez moi"],
];

export const KIT_ATTENTION =
  "Le C2 ne vient pas des mots rares. Une formule trop soutenue dans un message amical sonne faux et fait baisser la note. Un C2 amical reste naturel ; il est simplement précis et bien construit.";

/** [critère, amical, semi-formel, formel] */
export const KIT_REGISTRES: Array<[string, string, string, string]> = [
  ["Pour qui", "Ami, famille, voisin proche", "Collègues, connaissances, voisins, membres d'un club", "Entreprise, service client, administration, recruteur, inconnu"],
  ["Pronom", "Tu (ou vous pluriel pour un groupe d'amis)", "Vous", "Vous"],
  ["Salutation", "Salut Grâce, · Coucou Marc, · Cher Paul, · Chère Awa,", "Bonjour à tous, · Chers collègues, · Bonjour Madame Koné,", "Madame, Monsieur, · Madame la Directrice, · Monsieur,"],
  ["1re phrase", "J'espère que tu vas bien et que [allusion personnelle] !", "J'espère que vous allez bien. · Je me permets de vous écrire au sujet de…", "Je me permets de vous écrire afin de… · Suite à…, je souhaiterais…"],
  ["Ton", "Chaleureux, exclamations, un peu d'humour", "Courtois, direct, efficace", "Neutre, précis, sans exclamation"],
  ["Clôture", "À très vite, · Je t'embrasse, · Bises, · Au plaisir de te lire,", "Bien cordialement, · Belle journée à tous, · Au plaisir de vous y retrouver,", "Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées."],
  ["Signature", "Prénom seul", "Prénom, ou prénom + nom", "Prénom + nom"],
];

export const KIT_REGLE_REGISTRE =
  "Avant d'écrire une ligne, lisez le destinataire dans la consigne et choisissez le registre. On n'en change plus ensuite : un « tu » qui devient « vous », c'est un point perdu.";

export const KIT_FORMULES = [
  "Standard : Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.",
  "Avec une attente : Dans l'attente de votre réponse, je vous prie d'agréer, …",
  "Après une réclamation : Comptant sur votre diligence, je vous prie d'agréer, …",
  "Après une demande de faveur : En vous remerciant par avance de l'attention que vous porterez à ma demande, je vous prie d'agréer, …",
  "À un supérieur : Veuillez agréer, Madame la Directrice, l'expression de ma haute considération.",
  "Règle : la formule reprend exactement l'appel du début (Madame, Monsieur en haut → Madame, Monsieur en bas).",
];

export const KIT_GROUPE =
  "Un message à des collègues ou à plusieurs amis se met au pluriel du début à la fin : Chers collègues → vous êtes partants → Au plaisir de vous y retrouver. C'est l'erreur faite sur le sujet du cinéma.";

/** [fonction, amical, semi-formel et formel] */
export const KIT_CONNECTEURS: Array<[string, string, string]> = [
  ["Annoncer le but", "Je t'écris pour… · Je profite de ce petit mot pour…", "Je me permets de vous écrire afin de… · Je vous contacte au sujet de… · Suite à…"],
  ["Donner la cause", "vu que… · comme… (en début de phrase) · avec… (+ nom)", "étant donné que… · dans la mesure où… · en raison de… (+ nom) · compte tenu de…"],
  ["Ajouter", "en plus, · et puis, · sans compter que…", "par ailleurs, · en outre, · de surcroît, · qui plus est,"],
  ["Séquencer", "d'abord, ensuite, pour finir · avant de…", "en premier lieu, · dans un second temps, · enfin,"],
  ["Conclure, déduire", "du coup (trop oral) → alors, · donc", "c'est pourquoi… · par conséquent, · de ce fait, · dès lors,"],
  ["Opposer, nuancer", "par contre (oral) → en revanche, · mais bon, → cela dit,", "en revanche, · toutefois, · néanmoins, · pour autant,"],
  ["Concéder", "même si…", "bien que… (+ subj.) · quand bien même… (+ cond.)"],
  ["Exprimer le but", "pour que… (+ subj.) · histoire de…", "afin que… (+ subj.) · de manière à… · en vue de… (+ nom)"],
  ["Poser une condition", "si jamais… · au cas où… (+ cond.)", "à condition que… (+ subj.) · sous réserve de… · pour peu que… (+ subj.)"],
  ["Prévoir un plan B", "et s'il pleut, on… · sinon,", "en cas de…, (+ nom) · à défaut, · faute de quoi…"],
  ["Fixer une échéance", "dis-moi d'ici…", "je vous saurais gré de me répondre avant le… · dans les meilleurs délais"],
];

export const KIT_TROIS_CONNECTEURS = [
  "Que + subjonctif à valeur de but, après une demande : Dis-moi d'ici mercredi si tu viens, que je puisse réserver. Très naturel, même en amical.",
  "D'autant plus… que : Ton aide m'a d'autant plus touché que je ne m'y attendais pas.",
  "Faute de quoi : Merci de me répondre avant vendredi, faute de quoi je devrai annuler la réservation.",
];

/** [la consigne dit…, type (n° du template), registre habituel] */
export const KIT_AIGUILLAGE: Array<[string, string, string]> = [
  ["invitez, proposez une sortie, organisez", "1. Inviter", "Amical ou semi-formel"],
  ["répondez à une invitation", "2. Accepter ou décliner", "Selon l'invitation reçue"],
  ["renseignez-vous, demandez des informations", "3. Demander des informations", "Formel"],
  ["demandez un service, un prêt, une aide", "4. Demander un service", "Amical ou semi-formel"],
  ["répondez à une annonce, proposez votre aide", "5. Postuler, se proposer", "Formel"],
  ["remerciez", "6. Remercier", "Amical ou formel"],
  ["plaignez-vous, signalez un problème", "7. Réclamer", "Formel"],
  ["excusez-vous, annulez, reportez", "8. S'excuser, reporter", "Amical ou formel"],
  ["conseillez, recommandez", "9. Conseiller", "Amical"],
  ["annoncez une nouvelle", "10. Annoncer", "Amical"],
  ["félicitez", "11. Féliciter", "Amical ou semi-formel"],
  ["informez vos voisins, vos collègues", "12. Informer un groupe", "Semi-formel"],
];

export const KIT_TEMPLATES: KitTemplate[] = [
  {
    n: 1, titre: "Inviter", registre: "Amical",
    versions: [{ texte: "Salut [prénom],\nJ'espère que tu vas bien et que [allusion : ta semaine n'a pas été trop chargée] !\nJe viens de [décrocher un poste / boucler un projet] et j'aimerais marquer le coup avec les personnes qui comptent pour moi. C'est pourquoi je t'invite à [activité], [jour] à partir de [heure], [lieu + repère].\nAu programme : [étape 1], [étape 2], avant de [étape 3].\nDe mon côté, je me charge de [ce que je fournis]. Pourrais-tu apporter [objet] ? Si tu as [objet facultatif], il sera le bienvenu !\nEn cas de [pluie], nous nous replierons [plan B].\nDis-moi d'ici [jour] si tu es partant(e), que je puisse [réserver / prévoir assez pour tout le monde].\nAu plaisir de t'y voir, [Prénom]" }],
    marqueurs: "marquer le coup, se charger de, se replier, que je puisse (subjonctif de but)",
  },
  {
    n: 2, titre: "Accepter ou décliner une invitation", registre: "Amical",
    versions: [
      { nom: "Accepter", texte: "Cher [prénom],\nQuelle belle idée ! C'est avec grand plaisir que j'accepte ton invitation pour [événement] le [date].\nPour ne pas arriver les mains vides, je propose d'apporter [contribution]. Dis-moi si cela te convient, ou s'il manque plutôt [autre chose].\nUne petite question pratique : [question sur l'heure, le lieu, le code vestimentaire] ?\nJ'ai hâte d'y être, [Prénom]" },
      { nom: "Décliner", texte: "Cher [prénom],\nMerci mille fois pour ton invitation, qui m'a beaucoup touché. Malheureusement, je ne pourrai pas me joindre à vous le [date] : [raison précise].\nCrois bien que j'aurais adoré [ce que je vais manquer]. Pour me rattraper, que dirais-tu de [proposition : un déjeuner la semaine suivante] ?\nJe vous souhaite [vœu], et j'attends avec impatience [photos / récit].\nJe t'embrasse, [Prénom]" },
    ],
    marqueurs: "mise en relief C'est avec grand plaisir que…, conditionnel passé j'aurais adoré, relative qui m'a beaucoup touché",
  },
  {
    n: 3, titre: "Demander des informations", registre: "Formel",
    versions: [{ texte: "Madame, Monsieur,\nAyant pris connaissance de [annonce / offre] parue sur [support], je me permets de vous écrire afin d'obtenir de plus amples informations. [Profil en une phrase : Adulte débutant, je souhaite…]\nJe souhaiterais savoir, en premier lieu, [question 1]. Par ailleurs, pourriez-vous m'indiquer [question 2] ? Enfin, dans la mesure où [contrainte personnelle], serait-il envisageable de [question 3] ?\nJe vous saurais gré de bien vouloir me répondre avant le [date], afin que je puisse [prendre mes dispositions].\nDans l'attente de votre retour, je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.\n[Prénom Nom]" }],
    marqueurs: "participe Ayant pris connaissance, je vous saurais gré de, serait-il envisageable de, afin que + subjonctif",
  },
  {
    n: 4, titre: "Demander un service", registre: "Amical",
    versions: [{ texte: "Salut [prénom],\nJ'espère que tout va bien de ton côté !\nJ'aurais un petit service à te demander. [Situation : Je pars à … du … au …] et je n'ai trouvé personne pour [besoin]. Serais-tu d'accord pour [service précis] ?\nConcrètement, il s'agirait de [tâches précises], ce qui ne devrait pas te prendre plus de [durée].\nBien entendu, si cela te dérange le moins du monde, n'hésite surtout pas à me le dire : je comprendrais tout à fait. Et pour te remercier, je t'invite à [contrepartie].\nDis-moi ce que tu en penses d'ici [jour].\nMerci d'avance, [Prénom]" }],
    marqueurs: "conditionnel de politesse J'aurais… / Serais-tu…, il s'agirait de, le moins du monde, la porte de sortie offerte (je comprendrais tout à fait)",
  },
  {
    n: 5, titre: "Postuler, se proposer", registre: "Formel",
    versions: [{ texte: "Madame, Monsieur,\nVotre annonce parue sur [support] a retenu toute mon attention. [Profil en apposition : Bénévole depuis…], je serais ravi de mettre mes compétences au service de [votre festival / votre association].\nFort d'une expérience de [durée] en [domaine], j'ai eu l'occasion non seulement de [réalisation chiffrée 1], mais aussi de [réalisation 2]. Je pourrais ainsi vous épauler aussi bien sur [mission 1] que sur [mission 2].\nCe qui m'attire tout particulièrement dans votre projet, c'est [élément précis]. Je suis disponible [dates], y compris [soirs / week-ends], et me tiens à votre disposition pour un entretien, à votre convenance.\nJe vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.\n[Prénom Nom]" }],
    marqueurs: "apposition, fort de, non seulement… mais aussi, aussi bien… que, mise en relief Ce qui… c'est…, la phrase-pont vers le poste",
  },
  {
    n: 6, titre: "Remercier", registre: "Amical",
    versions: [{ texte: "Cher / Chère [prénom],\nJe tenais à te remercier du fond du cœur pour [service rendu]. Sans toi, je n'aurais jamais pu [ce que j'ai réussi].\nGrâce à [ton aide], [résultat concret]. Ce geste m'a d'autant plus touché que [raison : je ne m'y attendais pas].\nPour te rendre la pareille, que dirais-tu de [proposition] ? C'est bien le moins que je puisse faire !\nEncore mille mercis, [Prénom]" }],
    marqueurs: "conditionnel passé je n'aurais jamais pu, d'autant plus… que, rendre la pareille, le moins que je puisse (subjonctif après superlatif)",
  },
  {
    n: 7, titre: "Réclamer, signaler un problème", registre: "Formel",
    versions: [{ texte: "Madame, Monsieur,\nJe me vois contraint de vous signaler un incident survenu le [date] concernant [commande n°… / service].\nEn effet, [faits précis et datés]. Or, [ce qui était promis]. Ce désagrément m'a occasionné [conséquence : frais, perte de temps].\nPar conséquent, je vous demande de bien vouloir [solution précise] dans les plus brefs délais, faute de quoi je me verrai dans l'obligation de [recours].\nComptant sur votre diligence, je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.\n[Prénom Nom]" }],
    marqueurs: "je me vois contraint de, or (argumentatif), occasionner, faute de quoi, diligence ; ton ferme mais jamais agressif",
  },
  {
    n: 8, titre: "S'excuser, annuler, reporter", registre: "Amical ou formel",
    versions: [
      { nom: "Amical", texte: "Chère [prénom],\nC'est à regret que je dois renoncer à [événement] le [date] : [imprévu précis] m'empêche malheureusement d'y assister.\nCrois bien que j'aurais adoré [ce que je vais manquer]. Pour me faire pardonner, que dirais-tu de [nouvelle date] ? Je m'occupe de tout.\nJe t'embrasse, [Prénom]" },
      { nom: "Formel (reporter un rendez-vous)", texte: "Madame,\nJe suis au regret de devoir reporter notre rendez-vous du [date]. En effet, [raison brève et professionnelle].\nJe vous prie de bien vouloir excuser ce contretemps. Seriez-vous disponible le [date 1] ou le [date 2] ? Je m'adapterai bien entendu à vos disponibilités.\nEn vous renouvelant mes excuses, je vous prie d'agréer, Madame, l'expression de mes salutations distinguées.\n[Prénom Nom]" },
    ],
    marqueurs: "c'est à regret que, je suis au regret de, contretemps, deux dates proposées (anticipation)",
  },
  {
    n: 9, titre: "Conseiller", registre: "Amical",
    versions: [{ texte: "Salut [prénom],\nMerci pour ta confiance ! Tu me demandes s'il vaut la peine de [question]. Pour avoir moi-même [expérience vécue], je ne peux que t'encourager à [conseil général].\nÀ ta place, je commencerais par [conseil 1], car [raison]. Ensuite, n'hésite pas à [conseil 2] : c'est le meilleur moyen de [bénéfice].\nEn revanche, méfie-toi de [piège] : j'ai appris à mes dépens que [leçon].\nQuoi que tu décides, je reste à ton écoute. [Prénom]" }],
    marqueurs: "infinitif passé pour avoir moi-même…, conditionnel je commencerais, à mes dépens, quoi que + subjonctif",
  },
  {
    n: 10, titre: "Annoncer une nouvelle", registre: "Amical",
    versions: [{ texte: "Salut [prénom],\nJe ne pouvais pas attendre pour t'annoncer la nouvelle : [nouvelle] !\nAprès [des mois de préparation], [détail du résultat]. Je n'en reviens toujours pas.\nConcrètement, cela signifie que [changement]. Ce sera l'occasion de [projet].\nAvant que je ne [parte / déménage], j'aimerais beaucoup [proposition]. Dis-moi quand tu es disponible.\nJe t'embrasse, [Prénom]" }],
    marqueurs: "je n'en reviens pas, avant que + subjonctif (avec ne explétif), ce sera l'occasion de",
  },
  {
    n: 11, titre: "Féliciter", registre: "Amical ou semi-formel",
    versions: [{ texte: "Cher [prénom],\nJe viens d'apprendre [la nouvelle] et je tenais à te féliciter chaleureusement !\nCe succès n'a rien d'un hasard : [effort ou qualité de la personne]. Je me souviens encore de [souvenir précis], et je suis d'autant plus fier de toi que [raison].\nIl faut fêter ça comme il se doit : que dirais-tu de [proposition] ?\nEncore bravo, et tous mes vœux de réussite pour la suite, [Prénom]" }],
    marqueurs: "n'avoir rien d'un hasard, d'autant plus… que, comme il se doit",
  },
  {
    n: 12, titre: "Informer un groupe : voisins, collègues", registre: "Semi-formel",
    versions: [{ texte: "Chers voisins, / Chers collègues,\nJe me permets de vous informer que [événement : des travaux auront lieu dans mon appartement] du [date] au [date].\nCes travaux risquent d'occasionner [gêne : du bruit] entre [heure] et [heure]. Je ferai en sorte que la gêne soit réduite au minimum.\nPour toute question ou en cas de difficulté, n'hésitez pas à [me joindre au … / sonner au …].\nJe vous remercie par avance de votre compréhension.\nBien cordialement, [Prénom Nom], [appartement / service]" }],
    marqueurs: "occasionner, faire en sorte que + subjonctif, réduite au minimum ; pluriel tenu de bout en bout",
  },
];

/** [acte, B2 (à dépasser), C2 amical, C2 formel] */
export const KIT_EXPRESSIONS: Array<[string, string, string, string]> = [
  ["Proposer", "Tu veux venir ?", "Ça te dirait de… · Que dirais-tu de… · Et si on en profitait pour…", "Serait-il envisageable de… · Je me permets de vous proposer…"],
  ["Demander", "Tu peux… ?", "Est-ce que ça t'ennuierait de… · Pourrais-tu me rendre un petit service ?", "Je vous saurais gré de bien vouloir… · Auriez-vous l'amabilité de…"],
  ["Remercier", "Merci beaucoup", "Je ne sais pas comment te remercier · Tu m'as tiré une sacrée épine du pied", "Je vous suis très reconnaissant de… · Je tiens à vous exprimer toute ma gratitude pour…"],
  ["S'excuser", "Désolé", "Je m'en veux terriblement de… · Pardonne-moi pour ce contretemps", "Je vous prie de bien vouloir m'excuser pour… · Je suis au regret de…"],
  ["Regretter", "C'est dommage", "Quel dommage que… (+ subj.) · J'aurais tellement aimé…", "Je déplore vivement que… (+ subj.) · Il est regrettable que… (+ subj.)"],
  ["Conseiller", "Tu dois…", "À ta place, je… (cond.) · Je ne saurais trop te conseiller de…", "Il me semblerait judicieux de… · Je vous recommande vivement de…"],
  ["Mettre en garde", "Fais attention", "Méfie-toi de… · Gare à… · Ne tombe pas dans le piège de…", "Je me permets d'attirer votre attention sur…"],
  ["Rassurer", "Ne t'inquiète pas", "Rassure-toi, … · Il n'y a vraiment pas de quoi s'en faire", "Soyez assuré que… · Je ferai en sorte que… (+ subj.)"],
  ["Se plaindre", "Ce n'est pas normal", "Ça m'a franchement agacé que… (+ subj.)", "Je ne peux que déplorer… · Je m'étonne que… (+ subj.)"],
  ["Exprimer la joie", "Je suis content", "Je suis ravi ! · Je n'en reviens pas ! · Je suis aux anges", "C'est avec une grande satisfaction que…"],
  ["Fixer une échéance", "Réponds vite", "Dis-moi d'ici… que je puisse…", "Je vous saurais gré de me répondre avant le… · dans les meilleurs délais"],
  ["Relancer", "Tu as vu mon message ?", "Je reviens vers toi au sujet de… · Je me permets de te relancer pour…", "Sans nouvelles de votre part à ce jour, je me permets de revenir vers vous concernant…"],
];

export const KIT_IDIOMES =
  "Une par message, pas plus (registre amical) : marquer le coup · rendre la pareille · tirer une épine du pied · mettre les petits plats dans les grands · ça tombe à pic · je compte sur toi · ce n'est que partie remise · être aux anges";

/** [au lieu de…, écrivez…] */
export const KIT_VERBES: Array<[string, string]> = [
  ["faire une fête", "organiser, marquer le coup"],
  ["avoir un poste", "décrocher, obtenir"],
  ["s'occuper de", "se charger de, prendre en charge"],
  ["changer la date", "reporter, décaler"],
  ["ne pas venir", "renoncer à, se désister"],
  ["dire", "annoncer, préciser, signaler"],
  ["causer (un problème)", "occasionner, entraîner"],
  ["aider", "épauler, donner un coup de main (amical)"],
];

/** [piège, exemple tiré des copies, correction, réflexe] */
export const KIT_PIEGES: Array<[string, string, string, string]> = [
  ["Accord au pluriel oublié", "Cher collègue… si vous êtes partant", "Chers collègues… partants", "Groupe = pluriel du début à la fin"],
  ["Faute de frappe", "Je re donne rendez-vous", "Je te donne rendez-vous", "2 minutes de relecture, mot à mot"],
  ["Genre d'un nom", "L'entré", "L'entrée", "Vérifier les noms en -ée : entrée, journée, soirée, arrivée"],
  ["Accents", "diner, s'il te plait", "dîner, s'il te plaît", "Liste : dîner, plaît, âge, tâche, fête, même, prêt"],
  ["Majuscules", "Décembre · ? si vous avez", "décembre · ? Si vous avez", "Mois et jours en minuscule ; majuscule après . ? !"],
  ["Nombres", "1200, 3000 XOF", "1 200, 3 000 FCFA", "Espace pour les milliers ; FCFA dans un message"],
  ["Article en trop", "le samedi prochain", "samedi prochain", "Pas d'article devant prochain / dernier"],
  ["Préposition", "la migration du SIRH · un moyen pour", "vers le SIRH · un moyen de", "Noter chaque erreur de préposition dans le carnet"],
  ["Mot vague", "vos différents horaires · l'organisation et la logistique", "les horaires de vos cours · les réservations", "Un mot précis vaut mieux que deux vagues"],
  ["Répétition", "l'association × 3", "Elios… cette structure… ses réseaux", "Pronom, synonyme ou possessif"],
  ["Demande sans raison", "Pouvez-vous apporter vos badges ?", "…votre badge, qui nous donne droit au tarif de groupe", "Chaque demande a son « parce que »"],
  ["Expérience sans lien", "J'ai confectionné 1 200 paquets", "…Je pourrais ainsi vous épauler sur la logistique", "Chaque fait dit à quoi il sert au destinataire"],
  ["Formule recopiée", "que je puisse prévoir en conséquence (cinéma)", "que je puisse réserver en conséquence", "Adapter toujours le verbe à la situation"],
  ["Trop court", "Pique-nique : environ 65 mots", "Viser 90 à 120 mots", "Ajouter un plan B, une raison ou un détail concret"],
];

export const KIT_RELECTURE = [
  "Consigne : chaque élément demandé a sa phrase ?",
  "Registre : tu ou vous partout, appel et formule finale assortis ?",
  "Accords : sujets au pluriel, participes, adjectifs (partants, la bienvenue).",
  "Accents et majuscules.",
  "Mots oubliés ou doublés : lire chaque mot du bout du doigt.",
];

export const KIT_MODELES: Array<{ titre: string; consigne: string; texte: string; pourquoi: string }> = [
  {
    titre: "Amical · Remercier (environ 110 mots)",
    consigne: "Votre voisin a gardé votre chat pendant vos vacances. Remerciez-le et proposez-lui quelque chose en retour.",
    texte: "Cher Koffi,\nJe tenais à te remercier du fond du cœur d'avoir gardé Mimi pendant mes deux semaines à Yamoussoukro. Sans toi, je n'aurais jamais pu partir l'esprit tranquille.\nÀ mon retour, j'ai retrouvé une chatte en pleine forme et un appartement impeccable : tu as même arrosé mes plantes ! Ce geste m'a d'autant plus touché que je sais à quel point ton emploi du temps est chargé.\nPour te rendre la pareille, que dirais-tu d'un dîner chez moi samedi soir ? Je mettrai les petits plats dans les grands. Et si un jour tu dois t'absenter, compte sur moi pour veiller sur ton appartement.\nEncore mille mercis, Romaric",
    pourquoi: "Infinitif passé (d'avoir gardé), conditionnel passé (je n'aurais jamais pu), d'autant plus… que, un détail concret et inattendu (les plantes), une seule expression imagée, et une proposition qui va plus loin que la consigne. Le ton reste chaleureux, jamais guindé.",
  },
  {
    titre: "Semi-formel · Informer un groupe (environ 115 mots)",
    consigne: "Une collègue quitte l'entreprise. Écrivez à vos collègues pour organiser une collecte : l'occasion, le montant, la date limite.",
    texte: "Chers collègues,\nComme vous le savez sans doute, Awa nous quitte à la fin du mois pour rejoindre notre filiale de Dakar. Après six années passées à nos côtés, il me semble naturel de marquer le coup.\nC'est pourquoi je me permets d'organiser une collecte afin de lui offrir un cadeau souvenir. Chacun est libre de participer à hauteur de ses moyens ; à titre indicatif, une contribution de 5 000 FCFA permettrait de lui offrir une belle pièce d'artisanat local.\nVous pouvez déposer votre participation à mon bureau d'ici le vendredi 18 décembre, afin que je puisse effectuer l'achat à temps. Bien entendu, la plus grande discrétion est de mise !\nBien cordialement, Romaric",
    pourquoi: "Participe passé apposé (Après six années passées à nos côtés), à hauteur de ses moyens, à titre indicatif, conditionnel de suggestion (permettrait), afin que + subjonctif, être de mise. Pluriel et vouvoiement tenus de bout en bout.",
  },
  {
    titre: "Formel · Réclamer (environ 105 mots)",
    consigne: "L'ordinateur commandé en ligne est arrivé abîmé. Écrivez au service client : décrivez le problème et dites ce que vous attendez.",
    texte: "Madame, Monsieur,\nJe me vois contraint de vous signaler un incident concernant ma commande n° 45872, livrée le 2 décembre.\nEn effet, à l'ouverture du colis, j'ai constaté que l'écran de l'ordinateur portable était fissuré. Or, votre site garantit un emballage soigné. Ce désagrément me prive d'un outil indispensable à mon activité professionnelle.\nPar conséquent, je vous demande de bien vouloir procéder au remplacement de l'appareil ou, à défaut, à son remboursement intégral, dans les plus brefs délais. Vous trouverez ci-joint les photos du colis et de l'écran.\nComptant sur votre diligence, je vous prie d'agréer, Madame, Monsieur, mes salutations distinguées.\nRomaric Tokpa",
    pourquoi: "Or argumentatif (le fait contre la promesse), conséquence concrète, deux solutions hiérarchisées (ou, à défaut), preuve jointe, verbes précis (constater, procéder à, priver de). Ferme, factuel, sans agressivité.",
  },
];

/** Plan d'entraînement du kit : semaine 1 amicale, semaine 2 formelle et simulations. */
export const KIT_PLAN: Array<{ jour: string; template: number | null; label: string; sujet: string }> = [
  { jour: "Lundi", template: 6, label: "Remercier", sujet: "Ton voisin a gardé ton chat pendant tes vacances." },
  { jour: "Mardi", template: 4, label: "Demander un service", sujet: "Tu pars une semaine : demande à un ami d'arroser tes plantes et de relever ton courrier." },
  { jour: "Mercredi", template: 2, label: "Décliner", sujet: "Un ami t'invite à son anniversaire, mais tu as un examen le lendemain." },
  { jour: "Jeudi", template: 9, label: "Conseiller", sujet: "Une amie hésite à reprendre ses études à 30 ans." },
  { jour: "Vendredi", template: 10, label: "Annoncer", sujet: "Annonce à un ami que tu pars travailler à l'étranger." },
  { jour: "Samedi", template: 11, label: "Féliciter", sujet: "Ton cousin vient d'obtenir son permis de conduire." },
  { jour: "Dimanche", template: null, label: "Test", sujet: "2 sujets amicaux tirés au hasard, 12 minutes chacun, sans regarder les templates." },
  { jour: "Lundi", template: 3, label: "Demander des informations", sujet: "Écris à une école de langues : cours du soir, tarifs, certification." },
  { jour: "Mardi", template: 7, label: "Réclamer", sujet: "Ton abonnement internet est coupé depuis 5 jours et tu travailles à distance." },
  { jour: "Mercredi", template: 8, label: "Reporter (formel)", sujet: "Reporte un entretien d'embauche à cause d'un imprévu." },
  { jour: "Jeudi", template: 12, label: "Informer un groupe", sujet: "Préviens tes voisins d'une fête chez toi samedi soir." },
  { jour: "Vendredi", template: 5, label: "Postuler", sujet: "Une bibliothèque cherche un bénévole pour animer des ateliers numériques." },
  { jour: "Samedi", template: 1, label: "Inviter (semi-formel)", sujet: "Invite ton équipe à un déjeuner de fin d'année." },
  { jour: "Dimanche", template: null, label: "Simulation", sujet: "Tâche 1 + tâche 2 + tâche 3 enchaînées, 60 minutes au total." },
];

export const KIT_SEANCE =
  "10 min pour revoir le template (à voix haute, puis de mémoire), 12 min d'écriture chronométrée, 8 min de relecture avec la grille des pièges ; envoyer la copie à Claude.";

export const KIT_REPERES = [
  "Fin du 1er tour (amical) : une copie amicale de 90 à 120 mots en 12 minutes, sans faute d'accord ni d'accent.",
  "Fin du 2e tour (formel) : les 12 types reconnus en 10 secondes, et une tâche 1 au niveau C1+ quel que soit le registre.",
  "Objectif : 11/20 à l'écrit fin décembre, puis 13 à 14/20 fin janvier.",
];

/** Jour du plan du kit pour la séance n (1 à 5) du tour t (0 = amical, 1 = formel). */
export const kitPlanFor = (tour: number, seance: number) => KIT_PLAN[(tour % 2) * 7 + (seance - 1)];
export const kitTemplate = (n: number | null) => KIT_TEMPLATES.find((t) => t.n === n) ?? null;
