const questions = [
  {
    id: "devise",
    category: "Valeurs",
    question: "Quelle est la devise de la République française ?",
    choices: ["Liberté, égalité, fraternité", "Unité, justice, solidarité", "Travail, famille, patrie", "Paix, démocratie, progrès"],
    answer: 0,
    explanation: "La devise « Liberté, Égalité, Fraternité » rassemble les valeurs fondatrices de la République."
  },
  {
    id: "liberte-ddhc",
    category: "Valeurs",
    question: "Selon l'article 4 de la Déclaration des droits de l'homme et du citoyen de 1789, que signifie la liberté ?",
    choices: ["Pouvoir faire tout ce qui ne nuit pas à autrui", "Pouvoir agir sans aucune règle", "Pouvoir imposer ses opinions aux autres", "Pouvoir choisir les lois que l'on respecte"],
    answer: 0,
    explanation: "La liberté consiste à faire tout ce qui ne nuit pas à autrui, dans le cadre défini par la loi."
  },
  {
    id: "egalite",
    category: "Valeurs",
    question: "Que garantit le principe d'égalité républicaine ?",
    choices: ["Les mêmes droits pour tous, sans discrimination", "Les mêmes opinions pour tous les citoyens", "Les mêmes métiers et les mêmes revenus", "Les mêmes croyances religieuses"],
    answer: 0,
    explanation: "Les citoyens ont les mêmes droits, quelles que soient notamment leur origine, leur religion, leur opinion ou leur orientation sexuelle."
  },
  {
    id: "discrimination",
    category: "Valeurs",
    question: "Qu'appelle-t-on une discrimination ?",
    choices: ["Un traitement différent dans une situation comparable, fondé sur un critère personnel", "Une différence d'opinion entre deux citoyens", "Une décision prise par un juge", "Une règle identique pour tous les usagers"],
    answer: 0,
    explanation: "Une discrimination consiste à traiter différemment une personne dans une situation comparable, par exemple en raison de son origine ou de son sexe."
  },
  {
    id: "antisemitisme",
    category: "Valeurs",
    question: "Comment le livret définit-il l'antisémitisme ?",
    choices: ["Une forme de racisme et de haine dirigée contre les Juifs", "Toute critique d'une décision politique", "Une différence de pratique religieuse", "Le refus de participer à une fête nationale"],
    answer: 0,
    explanation: "Le livret décrit l'antisémitisme comme une forme spécifique de racisme, fondée sur des préjugés, des stéréotypes et des discriminations contre les Juifs."
  },
  {
    id: "recrutement",
    category: "Valeurs",
    question: "Sur quels critères un employeur doit-il fonder une décision d'embauche ou de promotion ?",
    choices: ["Sur des raisons professionnelles, et non personnelles", "Sur l'origine ou la religion du candidat", "Sur les opinions politiques du candidat", "Sur la situation familiale uniquement"],
    answer: 0,
    explanation: "Les décisions de l'employeur doivent reposer sur des raisons professionnelles, pas sur des critères personnels discriminatoires."
  },
  {
    id: "fraternite",
    category: "Valeurs",
    question: "Sur quoi repose la fraternité républicaine ?",
    choices: ["La volonté de vivre ensemble et de se reconnaître comme concitoyens", "L'obligation de partager la même religion", "L'absence de différences entre les habitants", "L'appartenance à une même famille"],
    answer: 0,
    explanation: "La fraternité est civique : elle unit les citoyens malgré leurs différences d'origine ou de religion."
  },
  {
    id: "solidarite",
    category: "Valeurs",
    question: "Quel exemple illustre la solidarité intergénérationnelle mentionnée dans le livret ?",
    choices: ["Les cotisations des salariés contribuent au versement des retraites", "Les citoyens votent lors d'une élection", "Les mairies affichent le drapeau français", "Les élèves étudient la Marseillaise"],
    answer: 0,
    explanation: "Le système de retraite est un exemple de solidarité entre générations : les cotisations participent au financement des pensions."
  },
  {
    id: "solidarite-collective",
    category: "Valeurs",
    question: "Comment les obligations fiscales participent-elles à la solidarité collective ?",
    choices: ["Elles contribuent au financement des services publics dont tous bénéficient", "Elles financent uniquement les associations privées", "Elles remplacent les lois communes", "Elles servent à choisir les représentants"],
    answer: 0,
    explanation: "Le livret présente le paiement des impôts comme un acte solidaire qui finance les services publics au bénéfice de tous."
  },
  {
    id: "defense-nation",
    category: "Valeurs",
    question: "Selon le livret, que suppose aussi le principe de solidarité envers la Nation ?",
    choices: ["Participer à la défense de la Nation en cas de nécessité", "Adhérer à une organisation religieuse", "Être élu à une fonction publique", "Effectuer son service dans une mairie"],
    answer: 0,
    explanation: "Le livret indique que chaque citoyen français doit participer à la défense de la Nation en cas de nécessité."
  },
  {
    id: "fete-nationale",
    category: "Symboles",
    question: "À quelle date la fête nationale française est-elle célébrée ?",
    choices: ["Le 14 juillet", "Le 9 décembre", "Le 4 octobre", "Le 11 novembre"],
    answer: 0,
    explanation: "Depuis 1880, le 14 juillet est la fête nationale. Cette date commémore la prise de la Bastille et la Fête de la Fédération."
  },
  {
    id: "14-juillet",
    category: "Symboles",
    question: "Quels événements le 14 juillet commémore-t-il ?",
    choices: ["La prise de la Bastille en 1789 et la Fête de la Fédération en 1790", "La proclamation de la République en 1792 et le sacre de Napoléon", "La signature de la Constitution de 1958", "La fin de la Première Guerre mondiale"],
    answer: 0,
    explanation: "La fête nationale rappelle la prise de la Bastille, le 14 juillet 1789, et la Fête de la Fédération célébrée un an plus tard."
  },
  {
    id: "marseillaise",
    category: "Symboles",
    question: "Qui a composé La Marseillaise, et en quelle année ?",
    choices: ["Rouget de Lisle, en 1792", "Victor Hugo, en 1848", "Claude Debussy, en 1880", "Jean-Jacques Rousseau, en 1789"],
    answer: 0,
    explanation: "Rouget de Lisle a écrit l'hymne national en 1792."
  },
  {
    id: "langue-officielle",
    category: "Symboles",
    question: "Quelle est la langue officielle de la République française ?",
    choices: ["Le français", "Le français et l'anglais", "La langue de chaque région", "Le français et le latin"],
    answer: 0,
    explanation: "Le français est la seule langue officielle de la République."
  },
  {
    id: "drapeau",
    category: "Symboles",
    question: "Quelles sont les couleurs du drapeau français ?",
    choices: ["Bleu, blanc, rouge", "Vert, blanc, rouge", "Bleu, jaune, rouge", "Noir, blanc, rouge"],
    answer: 0,
    explanation: "Le drapeau tricolore bleu, blanc, rouge est devenu le drapeau officiel de la France en 1794."
  },
  {
    id: "marianne",
    category: "Symboles",
    question: "Que symbolise Marianne ?",
    choices: ["La République et la liberté", "La justice européenne", "La monarchie française", "La neutralité religieuse"],
    answer: 0,
    explanation: "Marianne, souvent représentée avec un bonnet phrygien, est un symbole de la République et de la liberté."
  },
  {
    id: "coq",
    category: "Symboles",
    question: "Quel symbole national est reconnu mais n'a pas de statut officiel dans la Constitution ?",
    choices: ["Le coq", "Le drapeau tricolore", "La langue française", "La Marseillaise"],
    answer: 0,
    explanation: "Le coq est largement reconnu comme symbole national, mais la Constitution ne lui donne pas de statut officiel."
  },
  {
    id: "principes-constitution",
    category: "Principes",
    question: "Quels sont les quatre principes de la République énoncés par la Constitution ?",
    choices: ["Indivisible, laïque, démocratique et sociale", "Libre, solidaire, fédérale et neutre", "Unie, religieuse, monarchique et sociale", "Indépendante, égalitaire, présidentielle et laïque"],
    answer: 0,
    explanation: "L'article 1er de la Constitution de 1958 définit la France comme une République indivisible, laïque, démocratique et sociale."
  },
  {
    id: "constitution-date",
    category: "Principes",
    question: "De quand date la Constitution qui définit les principes actuels de la République ?",
    choices: ["Du 4 octobre 1958", "Du 14 juillet 1789", "Du 9 décembre 1905", "Du 15 mars 2004"],
    answer: 0,
    explanation: "La Constitution de la Ve République a été adoptée le 4 octobre 1958."
  },
  {
    id: "indivisibilite",
    category: "Principes",
    question: "Que signifie le principe d'indivisibilité de la République ?",
    choices: ["Les mêmes lois, droits et devoirs s'appliquent partout en France", "Chaque région peut choisir ses propres lois nationales", "Les citoyens ne peuvent pas voter par référendum", "L'État ne peut pas être organisé en collectivités territoriales"],
    answer: 0,
    explanation: "La République est une et indivisible : les citoyens, en métropole comme outre-mer, sont soumis aux mêmes lois et ont les mêmes droits et devoirs."
  },
  {
    id: "constitution-droit",
    category: "Principes",
    question: "Dans la hiérarchie des normes, quelle est la place de la Constitution ?",
    choices: ["Au sommet, au-dessus des lois", "Au même niveau que les règlements municipaux", "En dessous de toutes les lois", "Elle n'a pas de valeur juridique"],
    answer: 0,
    explanation: "La Constitution est au sommet de la hiérarchie des normes et fixe les règles fondamentales de l'État."
  },
  {
    id: "role-constitution",
    category: "Principes",
    question: "Que fixe notamment la Constitution française ?",
    choices: ["Les droits et libertés, et le partage des pouvoirs de l'État", "Les convictions religieuses de chaque citoyen", "Le programme scolaire de chaque établissement", "Les règles propres à chaque entreprise privée"],
    answer: 0,
    explanation: "La Constitution fixe les droits et libertés et encadre le fonctionnement des pouvoirs, notamment le gouvernement, le Parlement et les tribunaux."
  },
  {
    id: "laicite-conscience",
    category: "Laïcité",
    question: "Que garantit la laïcité à chaque personne ?",
    choices: ["La liberté d'avoir une religion, d'en changer ou de ne pas en avoir", "L'obligation d'adhérer à une religion", "L'interdiction de parler de ses convictions en public", "La priorité d'une religion dans les services publics"],
    answer: 0,
    explanation: "La liberté de conscience permet à chacun de croire, de ne pas croire, de changer de religion et de manifester ses convictions dans les limites prévues par la loi."
  },
  {
    id: "jour-laicite",
    category: "Laïcité",
    question: "Quel jour la laïcité est-elle officiellement célébrée en France ?",
    choices: ["Le 9 décembre", "Le 14 juillet", "Le 4 octobre", "Le 1er mai"],
    answer: 0,
    explanation: "La laïcité est officiellement célébrée le 9 décembre."
  },
  {
    id: "separation-eglises-etat",
    category: "Laïcité",
    question: "Quelle loi établit la séparation des Églises et de l'État ?",
    choices: ["La loi de 1905", "La loi de 1880", "La loi de 1958", "La loi de 2010"],
    answer: 0,
    explanation: "La loi de 1905 organise la séparation des Églises et de l'État."
  },
  {
    id: "neutralite-etat",
    category: "Laïcité",
    question: "Que signifie la neutralité de l'État en matière de religion ?",
    choices: ["L'État ne favorise aucune religion et traite les citoyens de la même manière", "L'État choisit une religion officielle", "Les usagers doivent cacher leurs convictions dans les services publics", "Les associations religieuses sont toutes interdites"],
    answer: 0,
    explanation: "L'État et les services publics sont neutres ; les usagers sont traités de la même manière, quelles que soient leurs convictions."
  },
  {
    id: "financement-religieux",
    category: "Laïcité",
    question: "Quelle affirmation sur le financement public des lieux de culte correspond au livret ?",
    choices: ["L'État ne finance en principe ni la construction d'un édifice religieux ni un personnel religieux ; il existe des exceptions historiques et patrimoniales", "L'État finance la construction de tous les lieux de culte", "L'État paie systématiquement les personnels religieux", "Aucune exception n'est possible, même pour restaurer un monument classé"],
    answer: 0,
    explanation: "Le livret cite des accords historiques particuliers en Alsace-Moselle et la possibilité de financer la restauration d'un monument religieux classé au patrimoine."
  },
  {
    id: "proselitisme",
    category: "Laïcité",
    question: "Le prosélytisme religieux est-il autorisé en France ?",
    choices: ["Oui, s'il n'y a ni contrainte ni trouble à l'ordre public ; il est interdit dans les services publics", "Non, dans tous les lieux et toutes les situations", "Oui, y compris en faisant pression sur les autres", "Seulement à l'intérieur des écoles publiques"],
    answer: 0,
    explanation: "Il est possible de chercher à convaincre, mais pas de contraindre autrui. Le prosélytisme est interdit dans les services publics au nom de la neutralité."
  },
  {
    id: "tracts-religieux",
    category: "Laïcité",
    question: "Peut-on distribuer des tracts sur une religion dans la rue ?",
    choices: ["Oui, tant que cela ne trouble pas l'ordre public", "Non, toute discussion religieuse est interdite dans la rue", "Seulement avec l'accord d'un service public", "Oui, même si cela perturbe l'ordre public"],
    answer: 0,
    explanation: "Le livret précise que des tracts religieux peuvent être distribués dans la rue tant que l'ordre public n'est pas troublé."
  },
  {
    id: "blasphème",
    category: "Laïcité",
    question: "Le blasphème est-il un délit en France ?",
    choices: ["Non : on peut critiquer ou caricaturer une religion", "Oui, dans tous les cas", "Oui, mais seulement dans la presse", "Non, car toute expression est sans limites"],
    answer: 0,
    explanation: "Le blasphème n'est pas un délit. La liberté d'expression a toutefois des limites, notamment la diffamation et l'incitation à la haine."
  },
  {
    id: "limites-expression",
    category: "Laïcité",
    question: "Laquelle de ces expressions peut être sanctionnée par la loi ?",
    choices: ["L'incitation à la haine raciale, ethnique ou religieuse", "La critique d'une croyance religieuse", "Une caricature d'une religion", "Le fait de ne pas avoir de religion"],
    answer: 0,
    explanation: "L'incitation à la haine fait partie des limites de la liberté d'expression ; la critique d'une religion, en elle-même, est permise."
  },
  {
    id: "espace-public",
    category: "Laïcité",
    question: "Dans l'espace public, une personne peut-elle porter un signe religieux ?",
    choices: ["Oui, sous réserve du respect de l'ordre public et de la loi sur la dissimulation du visage", "Non, les signes religieux y sont toujours interdits", "Seulement si elle est en service public", "Oui, sans aucune règle ni exception"],
    answer: 0,
    explanation: "Dans la rue ou les transports, chacun peut manifester ses convictions. La loi de 2010 interdit toutefois la dissimulation du visage dans l'espace public."
  },
  {
    id: "service-public-usagers",
    category: "Laïcité",
    question: "Une personne qui se rend dans un service public comme usager peut-elle porter un signe religieux ?",
    choices: ["Oui, en respectant les règles de fonctionnement du service", "Non, la neutralité s'impose de la même façon aux usagers et aux agents", "Seulement avec une autorisation du maire", "Oui, mais uniquement dans les bâtiments scolaires"],
    answer: 0,
    explanation: "La neutralité s'impose aux agents publics, pas aux usagers, qui peuvent porter un signe religieux dans le respect des règles du service."
  },
  {
    id: "adaptation-service",
    category: "Laïcité",
    question: "Un usager peut-il exiger qu'un service public modifie son fonctionnement au nom de sa religion ?",
    choices: ["Non, il doit respecter les règles communes du service", "Oui, le service doit toujours s'adapter à chaque croyance", "Oui, si l'usager porte un signe religieux", "Seulement dans une mairie"],
    answer: 0,
    explanation: "Le livret indique qu'il n'est pas possible d'exiger une adaptation du service public au nom d'une religion."
  },
  {
    id: "neutralite-locaux",
    category: "Laïcité",
    question: "Quels signes ne doivent pas être exposés dans les locaux des services publics ?",
    choices: ["Les signes ou emblèmes religieux, politiques ou philosophiques", "Les informations pratiques destinées aux usagers", "Les drapeaux officiels lors des cérémonies", "Les horaires d'ouverture"],
    answer: 0,
    explanation: "La neutralité s'applique aussi aux bâtiments : aucun signe ou emblème religieux, politique ou philosophique ne doit être exposé dans les espaces de service."
  },
  {
    id: "agents-publics",
    category: "Laïcité",
    question: "Quelle règle de laïcité s'applique à un agent public pendant son travail ?",
    choices: ["Il doit rester neutre et ne pas manifester ses convictions religieuses", "Il peut manifester ses convictions s'il le souhaite", "Il doit respecter uniquement les règles de sa religion", "Il doit porter un signe religieux discret"],
    answer: 0,
    explanation: "Les agents des services publics sont soumis à une obligation de neutralité dans l'exercice de leurs fonctions."
  },
  {
    id: "travail-prive",
    category: "Laïcité",
    question: "Dans une entreprise privée, quand l'expression religieuse d'un salarié peut-elle être limitée ?",
    choices: ["Si la restriction est justifiée, par exemple par la sécurité ou la nature des tâches", "Dès que l'employeur n'est pas de la même religion", "Elle ne peut jamais être limitée", "Uniquement sur décision d'un autre salarié"],
    answer: 0,
    explanation: "Les salariés du privé peuvent manifester leurs convictions, sous réserve notamment du bon fonctionnement de l'entreprise et des restrictions justifiées par les tâches ou la sécurité."
  },
  {
    id: "conge-fete-religieuse",
    category: "Laïcité",
    question: "Un salarié peut-il demander une autorisation d'absence pour une fête religieuse ?",
    choices: ["Oui ; l'employeur peut refuser si sa décision n'est pas discriminatoire", "Non, aucune absence n'est permise pour ce motif", "Oui, l'employeur est toujours obligé de l'accepter", "Seulement si tous les collègues font la même demande"],
    answer: 0,
    explanation: "Un salarié ou un agent public peut demander une absence ; un refus peut être motivé notamment par le règlement intérieur ou les nécessités de service, sans discrimination."
  },
  {
    id: "laicite-ecole",
    category: "Laïcité",
    question: "Que prévoit la loi de 2004 dans les établissements scolaires publics ?",
    choices: ["L'interdiction des signes ou tenues manifestant ostensiblement une religion", "L'interdiction de tout signe religieux, même discret", "L'obligation de suivre la religion de l'école", "L'interdiction d'enseigner les règles communes"],
    answer: 0,
    explanation: "La loi du 15 mars 2004 interdit les signes ou tenues qui manifestent ostensiblement une appartenance religieuse ; les signes discrets sont autorisés."
  },
  {
    id: "charte-laicite-ecole",
    category: "Laïcité",
    question: "À qui s'adresse la Charte de la laïcité à l'École ?",
    choices: ["Aux personnels de l'établissement, aux élèves et à leurs parents", "Uniquement aux élèves majeurs", "Uniquement aux professeurs", "Aux usagers des mairies et des hôpitaux"],
    answer: 0,
    explanation: "La Charte rappelle les règles applicables aux personnels de l'établissement, aux élèves et aux parents d'élèves."
  },
  {
    id: "enseignement-ecole",
    category: "Laïcité",
    question: "Un élève peut-il refuser un enseignement du programme scolaire en invoquant sa religion ?",
    choices: ["Non, il doit respecter les règles communes et le programme", "Oui, pour toute matière qui ne correspond pas à ses convictions", "Oui, si ses parents le demandent", "Seulement dans une école privée"],
    answer: 0,
    explanation: "Le livret précise qu'on ne peut pas refuser, en raison de sa religion, une règle de fonctionnement ou un enseignement du programme scolaire."
  },
  {
    id: "democratie-souverainete",
    category: "Démocratie",
    question: "À qui appartient la souveraineté nationale selon l'article 3 de la Constitution ?",
    choices: ["Au peuple, qui l'exerce par ses représentants et par référendum", "Au Président de la République seul", "Aux tribunaux", "Aux collectivités locales uniquement"],
    answer: 0,
    explanation: "L'article 3 indique que la souveraineté nationale appartient au peuple, qui l'exerce par ses représentants ou par la voie du référendum."
  },
  {
    id: "suffrage",
    category: "Démocratie",
    question: "Quelle est la différence entre le suffrage direct et le suffrage indirect ?",
    choices: ["En suffrage direct, les citoyens élisent leurs représentants ; en indirect, des élus les choisissent", "Le suffrage direct est réservé aux élus", "Le suffrage indirect ne fait jamais intervenir de vote", "Il n'y a aucune différence"],
    answer: 0,
    explanation: "Dans le suffrage direct, les électeurs choisissent directement leurs représentants ; dans le suffrage indirect, des élus votent à leur tour."
  },
  {
    id: "droit-vote",
    category: "Démocratie",
    question: "À partir de quel âge peut-on voter en France, sous réserve de remplir les conditions légales ?",
    choices: ["18 ans", "16 ans", "21 ans", "25 ans"],
    answer: 0,
    explanation: "Les citoyens ayant au moins 18 ans et disposant de leurs droits civils et politiques peuvent voter dans les conditions fixées par la loi."
  },
  {
    id: "candidature-election",
    category: "Démocratie",
    question: "Sous réserve des conditions fixées par la loi, qui peut se présenter à une élection ?",
    choices: ["Un citoyen d'au moins 18 ans disposant de ses droits civils et politiques", "Toute personne dès 16 ans, sans autre condition", "Uniquement les personnes déjà élues", "Uniquement les personnes qui travaillent dans un service public"],
    answer: 0,
    explanation: "Le livret indique que les citoyens majeurs disposant de leurs droits civils et politiques peuvent voter et se présenter aux élections, dans les conditions prévues par la loi."
  },
  {
    id: "republique-sociale",
    category: "République sociale",
    question: "Que signifie le caractère social de la République ?",
    choices: ["L'État agit pour favoriser l'égalité des chances et soutenir les personnes fragiles", "L'État garantit le même salaire à tous", "Les services publics sont réservés aux personnes sans emploi", "L'État intervient uniquement dans l'organisation des élections"],
    answer: 0,
    explanation: "La République sociale cherche à rendre l'égalité réelle, notamment par l'éducation, le logement, l'emploi et la santé."
  },
  {
    id: "solidarite-sociale",
    category: "République sociale",
    question: "Lequel de ces exemples illustre l'action sociale de l'État décrite dans le livret ?",
    choices: ["L'école gratuite et la Sécurité sociale", "L'obligation d'adhérer à une association", "L'interdiction des élections locales", "La suppression des services publics"],
    answer: 0,
    explanation: "Le livret cite notamment l'école gratuite, le logement social, les aides à l'emploi et la Sécurité sociale."
  },
  {
    id: "domaines-social",
    category: "République sociale",
    question: "Dans quels domaines le livret donne-t-il des exemples d'action sociale de l'État ?",
    choices: ["L'éducation, le logement, l'emploi et la santé", "Le sport professionnel uniquement", "La religion et les croyances personnelles", "La défense et les relations diplomatiques uniquement"],
    answer: 0,
    explanation: "Le livret cite l'école gratuite, le logement social, les aides à l'emploi et la Sécurité sociale comme exemples."
  }
];

const STORAGE_KEY = `revision-civique-progress-v1:${window.revisionCiviqueUserId}`;
const categories = [...new Set(questions.map((question) => question.category))];

function shuffled(values) {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

const answerPositions = shuffled(questions.map((question, index) => index % 4));
const choiceOrders = new Map(questions.map((question, index) => {
  const wrongChoices = shuffled(question.choices
    .map((_, choiceIndex) => choiceIndex)
    .filter((choiceIndex) => choiceIndex !== question.answer));
  wrongChoices.splice(answerPositions[index], 0, question.answer);
  return [question.id, wrongChoices];
}));
const categorySelect = document.querySelector("#categorySelect");
const quizContent = document.querySelector("#quizContent");
const sessionCounter = document.querySelector("#sessionCounter");
const sessionTrack = document.querySelector("#sessionTrack");
const topicList = document.querySelector("#topicList");
const categoryProgress = document.querySelector("#categoryProgress");
const sessionAnswers = new Map();
let progress = loadProgress();
let activeQuestions = [...questions];
let activeCategory = "Tout le livret";
let questionIndex = 0;
let sessionComplete = false;

function loadProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return stored && typeof stored.answers === "object" && stored.answers !== null
      ? stored
      : { answers: {} };
  } catch {
    return { answers: {} };
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function getQuestionProgress(questionId) {
  return progress.answers[questionId] || { attempts: 0, correct: 0, lastCorrect: null };
}

function recordAnswer(question, isCorrect) {
  const previous = getQuestionProgress(question.id);
  progress.answers[question.id] = {
    attempts: previous.attempts + 1,
    correct: previous.correct + Number(isCorrect),
    lastCorrect: isCorrect
  };
  saveProgress();
}

function getStats() {
  const mastered = questions.filter((question) => getQuestionProgress(question.id).correct > 0).length;
  const viewed = questions.filter((question) => getQuestionProgress(question.id).attempts > 0).length;
  const answers = questions.reduce((total, question) => {
    const saved = getQuestionProgress(question.id);
    return {
      attempts: total.attempts + saved.attempts,
      correct: total.correct + saved.correct
    };
  }, { attempts: 0, correct: 0 });

  return {
    mastered,
    viewed,
    attempts: answers.attempts,
    successRate: answers.attempts ? Math.round((answers.correct / answers.attempts) * 100) : null,
    percent: Math.round((mastered / questions.length) * 100)
  };
}

function getQuestionsToReview() {
  return questions.filter((question) => {
    const saved = getQuestionProgress(question.id);
    return saved.attempts > 0 && saved.lastCorrect === false;
  });
}

function showView(view) {
  const isDashboard = view === "dashboard";
  document.querySelector("#homeDashboard").hidden = !isDashboard;
  document.querySelector(".intro").hidden = isDashboard;
  document.querySelector(".dashboard").hidden = isDashboard;

  const navButtons = [
    ["#dashboardNav", isDashboard],
    ["#revisionNav", view === "revision"],
    ["#examNav", view === "exam"],
    ["#errorsNav", view === "errors"]
  ];
  navButtons.forEach(([selector, active]) => {
    const button = document.querySelector(selector);
    button.classList.toggle("is-active", active);
    if (active) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });
}

function renderCategoryProgress() {
  categoryProgress.innerHTML = categories.map((category, index) => {
    const categoryQuestions = questions.filter((question) => question.category === category);
    const mastered = categoryQuestions.filter((question) => getQuestionProgress(question.id).correct > 0).length;
    const viewed = categoryQuestions.filter((question) => getQuestionProgress(question.id).attempts > 0).length;
    const percent = Math.round((mastered / categoryQuestions.length) * 100);
    return `<button class="category-progress-item" type="button" data-category="${category}" aria-label="Réviser ${category}, ${mastered} question(s) maîtrisée(s) sur ${categoryQuestions.length}">
      <span class="category-number">${index + 1}</span>
      <span class="category-progress-content">
        <span class="category-progress-name">${category}</span>
        <span class="category-progress-track" aria-hidden="true"><span style="width: ${percent}%"></span></span>
        <span class="category-progress-detail">${mastered} maîtrisée(s) · ${viewed} vue(s) · ${categoryQuestions.length} questions</span>
      </span>
      <span class="category-progress-percent">${percent} %</span>
    </button>`;
  }).join("");

  categoryProgress.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => startCategory(button.dataset.category));
  });
}

function renderStats() {
  const stats = getStats();
  const reviewCount = getQuestionsToReview().length;
  document.querySelector("#masteredCount").textContent = stats.mastered;
  document.querySelector("#totalCount").textContent = questions.length;
  document.querySelector("#masteryPercent").textContent = `${stats.percent}%`;
  document.querySelector("#masteryRing").style.setProperty("--progress", `${stats.percent}%`);
  document.querySelector("#masteryRing").setAttribute("aria-label", `${stats.percent} % des questions maîtrisées`);
  document.querySelector("#attemptCount").textContent = stats.attempts;
  document.querySelector("#successRate").textContent = stats.successRate === null ? "—" : `${stats.successRate}%`;
  document.querySelector("#viewedCount").textContent = stats.viewed;
  document.querySelector("#dashboardTotalCount").textContent = questions.length;
  document.querySelector("#dashboardMasteredCount").textContent = stats.mastered;
  document.querySelector("#dashboardMasteryPercent").textContent = `${stats.percent}%`;
  document.querySelector("#dashboardMasteryRing").style.setProperty("--progress", `${stats.percent}%`);
  document.querySelector("#dashboardMasteryRing").setAttribute("aria-label", `${stats.percent} % des questions maîtrisées`);
  document.querySelector("#reviewCount").textContent = reviewCount;
  document.querySelector("#errorActionCount").textContent = reviewCount;
  document.querySelector("#dashboardSuccessRate").textContent = `${stats.successRate === null ? 0 : stats.successRate} %`;

  topicList.innerHTML = categories.map((category) => {
    const count = questions.filter((question) => question.category === category).length;
    const active = category === activeCategory ? " is-active" : "";
    return `<button class="topic-button${active}" type="button" data-category="${category}" aria-pressed="${category === activeCategory}">
      <span class="topic-dot" aria-hidden="true"></span>
      <span class="topic-name">${category}</span>
      <span class="topic-count">${count}</span>
    </button>`;
  }).join("");

  document.querySelector("#topicCount").textContent = `${categories.length} thèmes`;
  topicList.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => startCategory(button.dataset.category));
  });
  renderCategoryProgress();
}

function populateCategories() {
  categorySelect.innerHTML = [
    `<option value="Tout le livret">Tout le livret · ${questions.length} questions</option>`,
    ...categories.map((category) => {
      const count = questions.filter((question) => question.category === category).length;
      return `<option value="${category}">${category} · ${count} questions</option>`;
    })
  ].join("");
  categorySelect.addEventListener("change", () => startCategory(categorySelect.value));
}

function startCategory(category) {
  const customOption = categorySelect.querySelector("[data-custom]");
  if (customOption) {
    customOption.remove();
  }
  activeCategory = category;
  activeQuestions = category === "Tout le livret"
    ? [...questions]
    : questions.filter((question) => question.category === category);
  questionIndex = 0;
  sessionComplete = false;
  sessionAnswers.clear();
  categorySelect.value = category;
  document.querySelector("#dashboardStatus").textContent = "";
  showView("revision");
  renderStats();
  renderQuestion();
}

function startQuestions(questionIds, label) {
  activeCategory = label;
  activeQuestions = questions.filter((question) => questionIds.includes(question.id));
  questionIndex = 0;
  sessionComplete = false;
  sessionAnswers.clear();
  const customOption = categorySelect.querySelector("[data-custom]");
  if (customOption) {
    customOption.remove();
  }
  if (categories.includes(label)) {
    categorySelect.value = label;
  } else {
    const option = document.createElement("option");
    option.value = "__custom";
    option.dataset.custom = "true";
    option.textContent = `${label} · ${activeQuestions.length} questions`;
    categorySelect.append(option);
    categorySelect.value = option.value;
  }
  document.querySelector("#dashboardStatus").textContent = "";
  showView(label === "Examen blanc" ? "exam" : label === "Mes erreurs" ? "errors" : "revision");
  renderStats();
  renderQuestion();
}

function renderQuestion() {
  if (sessionComplete || activeQuestions.length === 0) {
    renderCompletion();
    return;
  }

  const question = activeQuestions[questionIndex];
  const selectedAnswer = sessionAnswers.get(question.id);
  const answered = selectedAnswer !== undefined;
  const answerIndex = choiceOrders.get(question.id).indexOf(question.answer);
  const isCorrect = answered && selectedAnswer === answerIndex;
  const letters = ["A", "B", "C", "D"];

  sessionCounter.textContent = `Question ${questionIndex + 1} sur ${activeQuestions.length}`;
  sessionTrack.style.width = `${(questionIndex / activeQuestions.length) * 100}%`;
  quizContent.innerHTML = `
    <div class="question-area">
      <div class="question-label">${question.category}<span aria-hidden="true">·</span>Question ${String(questionIndex + 1).padStart(2, "0")}</div>
      <h2 class="question-title">${question.question}</h2>
      <div class="answers" role="group" aria-label="Choisissez une réponse">
        ${choiceOrders.get(question.id).map((choiceIndex, index) => {
          const correctChoice = answered && index === answerIndex;
          const wrongChoice = answered && index === selectedAnswer && !isCorrect;
          const stateClass = correctChoice ? " is-correct" : wrongChoice ? " is-wrong" : "";
          const mark = correctChoice ? "✓" : wrongChoice ? "×" : "";
          return `<button class="answer-option${stateClass}" type="button" data-answer="${index}" ${answered ? "disabled" : ""}>
            <span class="answer-letter">${letters[index]}</span>
            <span class="answer-text">${question.choices[choiceIndex]}</span>
            <span class="answer-mark" aria-hidden="true">${mark}</span>
          </button>`;
        }).join("")}
      </div>
      ${answered ? `<div class="feedback ${isCorrect ? "is-correct" : "is-wrong"}" role="status">
        <span class="feedback-icon" aria-hidden="true">${isCorrect ? "✓" : "!"}</span>
        <div>
          <span class="feedback-title">${isCorrect ? "Bonne réponse !" : "À retenir"}</span>
          <p>${question.explanation}</p>
        </div>
      </div>` : ""}
      <div class="quiz-navigation">
        <button class="button button-secondary" id="previousQuestion" type="button" ${questionIndex === 0 ? "disabled" : ""}>← Précédente</button>
        <button class="button button-primary" id="nextQuestion" type="button">${questionIndex === activeQuestions.length - 1 ? "Terminer la série" : answered ? "Question suivante →" : "Passer cette question →"}</button>
      </div>
    </div>`;

  quizContent.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => answerQuestion(question, Number(button.dataset.answer)));
  });
  quizContent.querySelector("#previousQuestion").addEventListener("click", () => {
    if (questionIndex > 0) {
      questionIndex -= 1;
      renderQuestion();
    }
  });
  quizContent.querySelector("#nextQuestion").addEventListener("click", () => {
    if (questionIndex < activeQuestions.length - 1) {
      questionIndex += 1;
      renderQuestion();
    } else {
      sessionComplete = true;
      sessionTrack.style.width = "100%";
      renderQuestion();
    }
  });
}

function answerQuestion(question, selectedAnswer) {
  if (sessionAnswers.has(question.id)) {
    return;
  }

  sessionAnswers.set(question.id, selectedAnswer);
  recordAnswer(question, selectedAnswer === choiceOrders.get(question.id).indexOf(question.answer));
  renderStats();
  renderQuestion();
}

function renderCompletion() {
  const answered = activeQuestions.filter((question) => sessionAnswers.has(question.id));
  const sessionQuestionIds = activeQuestions.map((question) => question.id);
  const correct = answered.filter((question) => sessionAnswers.get(question.id) === choiceOrders.get(question.id).indexOf(question.answer)).length;
  const missedIds = answered
    .filter((question) => sessionAnswers.get(question.id) !== choiceOrders.get(question.id).indexOf(question.answer))
    .map((question) => question.id);
  const summary = answered.length
    ? `${correct} bonne${correct > 1 ? "s" : ""} réponse${correct > 1 ? "s" : ""} sur ${answered.length} tentée${answered.length > 1 ? "s" : ""}.`
    : "Vous pourrez retrouver votre progression dans le tableau de bord.";

  sessionCounter.textContent = "Série terminée";
  sessionTrack.style.width = "100%";
  quizContent.innerHTML = `
    <div class="completion">
      <span class="completion-icon" aria-hidden="true">✳</span>
      <p class="eyebrow">Fin de la série</p>
      <h2>Bravo pour votre révision !</h2>
      <p>${summary} Vos réponses sont enregistrées dans votre progression.</p>
      <div class="completion-actions">
        ${missedIds.length ? `<button class="button button-secondary" id="reviewMissed" type="button">Revoir mes erreurs (${missedIds.length})</button>` : ""}
        <button class="button button-primary" id="restartSession" type="button">Recommencer cette série</button>
      </div>
    </div>`;

  quizContent.querySelector("#restartSession").addEventListener("click", () => startQuestions(sessionQuestionIds, activeCategory));
  const reviewButton = quizContent.querySelector("#reviewMissed");
  if (reviewButton) {
    reviewButton.addEventListener("click", () => startQuestions(missedIds, "Mes erreurs"));
  }
}

document.querySelector("#resetProgress").addEventListener("click", () => {
  if (!window.confirm("Effacer toute votre progression enregistrée sur cet appareil ?")) {
    return;
  }
  localStorage.removeItem(STORAGE_KEY);
  progress = { answers: {} };
  sessionAnswers.clear();
  renderStats();
  renderQuestion();
});

document.querySelector("#dashboardNav").addEventListener("click", () => {
  document.querySelector("#dashboardStatus").textContent = "";
  showView("dashboard");
});
document.querySelector("#revisionNav").addEventListener("click", () => startCategory("Tout le livret"));
document.querySelector("#examNav").addEventListener("click", () => document.querySelector("#startExam").click());
document.querySelector("#errorsNav").addEventListener("click", () => document.querySelector("#reviewErrors").click());
document.querySelector("#startExam").addEventListener("click", () => {
  const examQuestions = shuffled(questions).slice(0, 40);
  startQuestions(examQuestions.map((question) => question.id), "Examen blanc");
});
document.querySelector("#startRandom").addEventListener("click", () => {
  const randomQuestions = shuffled(questions).slice(0, 20);
  startQuestions(randomQuestions.map((question) => question.id), "Série aléatoire");
});
document.querySelector("#reviewErrors").addEventListener("click", () => {
  const missedQuestions = getQuestionsToReview();
  if (missedQuestions.length === 0) {
    showView("dashboard");
    document.querySelector("#dashboardStatus").textContent = "Aucune erreur à retravailler pour le moment. Continuez vos révisions !";
    return;
  }
  startQuestions(missedQuestions.map((question) => question.id), "Mes erreurs");
});

showView("dashboard");
populateCategories();
renderStats();
renderQuestion();
