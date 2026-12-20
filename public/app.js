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
    question: "Que signifie la liberté au sens de l'article 4 de la Déclaration des droits de l'homme et du citoyen de 1789 ?",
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
    question: "Qu'est-ce que l'antisémitisme ?",
    choices: ["Une forme de racisme et de haine dirigée contre les Juifs", "Toute critique d'une décision politique", "Une différence de pratique religieuse", "Le refus de participer à une fête nationale"],
    answer: 0,
    explanation: "L'antisémitisme est une forme spécifique de racisme, fondée sur des préjugés, des stéréotypes et des discriminations contre les Juifs."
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
    question: "Quel exemple illustre la solidarité entre les générations ?",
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
    explanation: "Le paiement des impôts finance les services publics dont tous bénéficient."
  },
  {
    id: "defense-nation",
    category: "Valeurs",
    question: "Que suppose aussi le principe de solidarité envers la Nation ?",
    choices: ["Participer à la défense de la Nation en cas de nécessité", "Adhérer à une organisation religieuse", "Être élu à une fonction publique", "Effectuer son service dans une mairie"],
    answer: 0,
    explanation: "Chaque citoyen français doit participer à la défense de la Nation en cas de nécessité."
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
    question: "Quelles règles s'appliquent au financement public des lieux de culte ?",
    choices: ["L'État ne finance en principe ni la construction d'un édifice religieux ni un personnel religieux ; il existe des exceptions historiques et patrimoniales", "L'État finance la construction de tous les lieux de culte", "L'État paie systématiquement les personnels religieux", "Aucune exception n'est possible, même pour restaurer un monument classé"],
    answer: 0,
    explanation: "Des accords historiques particuliers s'appliquent en Alsace-Moselle ; la restauration d'un monument religieux classé au patrimoine peut également être financée."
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
    explanation: "Des tracts religieux peuvent être distribués dans la rue tant que l'ordre public n'est pas troublé."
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
    explanation: "Un usager ne peut pas exiger que le fonctionnement d'un service public soit adapté à sa religion."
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
    explanation: "Un élève ne peut pas refuser une règle de fonctionnement ou un enseignement du programme scolaire en raison de sa religion."
  },
  {
    id: "democratie-souverainete",
    category: "Démocratie",
    question: "À qui appartient la souveraineté nationale et comment s'exerce-t-elle ?",
    choices: ["Au peuple, qui l'exerce par ses représentants et par référendum", "Au Président de la République seul", "Aux tribunaux", "Aux collectivités locales uniquement"],
    answer: 0,
    explanation: "La souveraineté nationale appartient au peuple, qui l'exerce par ses représentants et par référendum."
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
    explanation: "Les citoyens majeurs disposant de leurs droits civils et politiques peuvent voter et se présenter aux élections, dans les conditions prévues par la loi."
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
    question: "Lequel de ces exemples illustre l'action sociale de l'État ?",
    choices: ["L'école gratuite et la Sécurité sociale", "L'obligation d'adhérer à une association", "L'interdiction des élections locales", "La suppression des services publics"],
    answer: 0,
    explanation: "L'école gratuite, le logement social, les aides à l'emploi et la Sécurité sociale sont des exemples de l'action sociale de l'État."
  },
  {
    id: "domaines-social",
    category: "République sociale",
    question: "Dans quels domaines l'État mène-t-il des actions sociales ?",
    choices: ["L'éducation, le logement, l'emploi et la santé", "Le sport professionnel uniquement", "La religion et les croyances personnelles", "La défense et les relations diplomatiques uniquement"],
    answer: 0,
    explanation: "L'État mène des actions sociales dans les domaines de l'éducation, du logement, de l'emploi et de la santé."
  },
  {
    id: "etat-de-droit",
    category: "Institutions",
    question: "Que signifie l'expression « État de droit » ?",
    choices: ["Les autorités comme les citoyens doivent respecter la loi", "Le gouvernement peut agir sans respecter la Constitution", "Les juges peuvent remplacer les élections", "Les lois ne s'appliquent qu'aux citoyens français"],
    answer: 0,
    explanation: "Dans un État de droit, l'action de l'État est encadrée par la Constitution et les lois, qui s'appliquent à tous."
  },
  {
    id: "separation-pouvoirs",
    category: "Institutions",
    question: "Quel pouvoir a pour mission de voter les lois ?",
    choices: ["Le pouvoir législatif, exercé par le Parlement", "Le pouvoir exécutif, exercé par les tribunaux", "Le pouvoir judiciaire, exercé par le gouvernement", "Le pouvoir municipal, exercé par les préfets"],
    answer: 0,
    explanation: "Le Parlement exerce le pouvoir législatif. Le gouvernement met en œuvre les lois et les juges rendent la justice."
  },
  {
    id: "president-mandat",
    category: "Institutions",
    question: "Comment le président de la République est-il élu et pour quelle durée ?",
    choices: ["Au suffrage universel direct pour cinq ans, renouvelable une fois", "Par le Sénat pour six ans, sans limite de renouvellement", "Par le gouvernement pour quatre ans", "Par les maires pour sept ans, renouvelable sans limite"],
    answer: 0,
    explanation: "Le président est élu directement par les électeurs pour un mandat de cinq ans, renouvelable une fois."
  },
  {
    id: "parlement-role",
    category: "Institutions",
    question: "Quelles sont les deux missions principales du Parlement ?",
    choices: ["Voter les lois et contrôler l'action du gouvernement", "Diriger les communes et nommer les préfets", "Rendre les jugements et organiser les élections", "Élire le président et administrer les régions"],
    answer: 0,
    explanation: "Le Parlement comprend l'Assemblée nationale et le Sénat. Il vote les lois et contrôle le gouvernement."
  },
  {
    id: "senat-election",
    category: "Institutions",
    question: "Comment les sénateurs sont-ils élus ?",
    choices: ["Au suffrage universel indirect par des élus", "Au suffrage universel direct par tous les électeurs", "Par le président de la République", "Par le Conseil constitutionnel"],
    answer: 0,
    explanation: "Les sénateurs sont élus au suffrage indirect par des élus, contrairement aux députés qui sont élus directement."
  },
  {
    id: "conseil-constitutionnel",
    category: "Institutions",
    question: "Quel est notamment le rôle du Conseil constitutionnel ?",
    choices: ["Vérifier la conformité des lois à la Constitution", "Diriger le gouvernement", "Juger tous les litiges entre particuliers", "Organiser les services des mairies"],
    answer: 0,
    explanation: "Le Conseil constitutionnel contrôle notamment que les lois respectent la Constitution et veille à la régularité de certaines élections."
  },
  {
    id: "inscription-electorale",
    category: "Institutions",
    question: "Quelle démarche faut-il accomplir pour pouvoir voter en France ?",
    choices: ["Être inscrit sur les listes électorales", "Obtenir une autorisation du préfet à chaque élection", "Adhérer à un parti politique", "Présenter un diplôme à la mairie"],
    answer: 0,
    explanation: "En plus de remplir les conditions légales, il faut être inscrit sur les listes électorales, en mairie ou en ligne."
  },
  {
    id: "identite-bureau-vote",
    category: "Institutions",
    question: "Comment se déroule le vote dans un bureau de vote ?",
    choices: ["L'électeur choisit son bulletin à l'abri des regards puis le dépose dans l'urne", "L'électeur annonce publiquement son choix au président", "Un agent choisit le bulletin à la place de l'électeur", "Le bulletin est remis sans enveloppe à un autre électeur"],
    answer: 0,
    explanation: "Le vote est personnel et secret : l'électeur choisit son bulletin dans l'isoloir puis le dépose dans l'urne."
  },
  {
    id: "piece-identite-bureau-vote",
    category: "Institutions",
    question: "Quel document faut-il généralement présenter pour justifier son identité au bureau de vote ?",
    choices: ["Une pièce d'identité", "Un contrat de travail", "Un diplôme", "Une carte Vitale"],
    answer: 0,
    explanation: "Une pièce d'identité est généralement demandée. Elle n'est pas obligatoire dans les communes de moins de 1 000 habitants."
  },
  {
    id: "vote-femmes",
    category: "Histoire",
    question: "En quelle année les Françaises ont-elles voté pour la première fois ?",
    choices: ["En 1945", "En 1789", "En 1848", "En 1958"],
    answer: 0,
    explanation: "Le droit de vote des femmes a été reconnu en 1944. Les Françaises ont voté pour la première fois en 1945."
  },
  {
    id: "maire-mandat",
    category: "Institutions",
    question: "Qui élit le maire d'une commune ?",
    choices: ["Le conseil municipal élu par les habitants", "Le président de la République", "Le préfet du département", "Le Conseil constitutionnel"],
    answer: 0,
    explanation: "Les habitants élisent les conseillers municipaux, qui élisent ensuite le maire. Leur mandat dure six ans."
  },
  {
    id: "prefet-representant",
    category: "Institutions",
    question: "Qui représente l'État dans un département ?",
    choices: ["Le préfet", "Le maire de la plus grande commune", "Le président du conseil départemental", "Le sénateur élu dans le département"],
    answer: 0,
    explanation: "Le préfet représente l'État dans le département et veille notamment à l'application des lois."
  },
  {
    id: "communes-competences",
    category: "Institutions",
    question: "Laquelle de ces missions relève notamment de la commune ?",
    choices: ["Tenir les registres d'état civil et gérer les écoles primaires publiques", "Organiser la défense nationale", "Définir la politique étrangère", "Voter les lois nationales"],
    answer: 0,
    explanation: "Les communes gèrent notamment les écoles primaires publiques, les routes communales et l'état civil."
  },
  {
    id: "departement-region-competences",
    category: "Institutions",
    question: "Quel domaine relève notamment de la région ?",
    choices: ["Les lycées, les transports régionaux et la formation professionnelle", "Les passeports et la politique étrangère", "Les écoles maternelles uniquement", "Les décisions de justice"],
    answer: 0,
    explanation: "Les régions interviennent notamment dans les transports publics, les lycées, le développement économique et la formation professionnelle."
  },
  {
    id: "decentralisation",
    category: "Institutions",
    question: "Que désigne la décentralisation en France ?",
    choices: ["Le transfert de compétences de l'État vers des collectivités territoriales", "La suppression des communes et des régions", "Le transfert des tribunaux aux entreprises", "Le remplacement des élections par des nominations"],
    answer: 0,
    explanation: "La décentralisation confie certaines compétences et moyens aux communes, départements, régions et collectivités d'outre-mer."
  },
  {
    id: "regions-france",
    category: "Géographie",
    question: "Combien la France compte-t-elle de régions en incluant l'outre-mer ?",
    choices: ["18", "13", "27", "101"],
    answer: 0,
    explanation: "Le livret compte 13 régions métropolitaines et 5 régions d'outre-mer, soit 18 au total."
  },
  {
    id: "union-europeenne-naissance",
    category: "Institutions",
    question: "Quel traité a créé l'Union européenne en 1992 ?",
    choices: ["Le traité de Maastricht", "Le traité de Versailles", "Le traité de Rome de 1957", "Le traité de Paris de 1919"],
    answer: 0,
    explanation: "Le traité de Maastricht, signé en 1992, a créé l'Union européenne."
  },
  {
    id: "union-europeenne-membres",
    category: "Institutions",
    question: "Combien l'Union européenne compte-t-elle d'États membres dans le livret de 2026 ?",
    choices: ["27", "15", "18", "50"],
    answer: 0,
    explanation: "L'Union européenne compte 27 États membres."
  },
  {
    id: "parlement-europeen",
    category: "Institutions",
    question: "À quelle fréquence les citoyens de l'Union européenne élisent-ils les députés européens ?",
    choices: ["Tous les cinq ans", "Tous les deux ans", "Tous les six ans", "Tous les dix ans"],
    answer: 0,
    explanation: "Les députés du Parlement européen sont élus au suffrage universel direct tous les cinq ans."
  },
  {
    id: "citoyennete-europeenne",
    category: "Institutions",
    question: "Quel droit la citoyenneté européenne donne-t-elle notamment aux citoyens de l'Union ?",
    choices: ["Circuler, travailler ou étudier dans les autres pays de l'Union", "Voter aux élections nationales dans tous les pays de l'Union", "Utiliser une monnaie unique dans tous les pays européens", "S'installer sans condition dans n'importe quel pays du monde"],
    answer: 0,
    explanation: "Les citoyens de l'Union peuvent notamment circuler, travailler et étudier dans les autres États membres."
  },
  {
    id: "europeens-elections-locales",
    category: "Institutions",
    question: "À quelles élections un citoyen de l'Union européenne installé dans un autre État membre peut-il notamment participer ?",
    choices: ["Aux élections municipales et européennes dans son pays de résidence", "À toutes les élections nationales de ce pays", "Uniquement à l'élection présidentielle française", "À aucune élection hors de son pays d'origine"],
    answer: 0,
    explanation: "Les citoyens de l'Union peuvent notamment voter aux élections municipales et européennes dans leur pays de résidence."
  },
  {
    id: "hymne-union-europeenne",
    category: "Culture et patrimoine",
    question: "Quel morceau est l'hymne de l'Union européenne ?",
    choices: ["L'Ode à la joie, tirée de la Neuvième symphonie de Beethoven", "La Marseillaise de Rouget de Lisle", "Le Boléro de Maurice Ravel", "L'Hymne à l'amour d'Édith Piaf"],
    answer: 0,
    explanation: "L'hymne de l'Union européenne est l'Ode à la joie, extraite de la Neuvième symphonie de Beethoven."
  },
  {
    id: "drapeau-union-europeenne",
    category: "Culture et patrimoine",
    question: "Que représentent les douze étoiles du drapeau européen ?",
    choices: ["L'unité et l'harmonie entre les peuples d'Europe", "Les douze pays fondateurs de l'Union", "Les douze régions de France", "Les douze mois de la présidence européenne"],
    answer: 0,
    explanation: "Les douze étoiles symbolisent l'unité et l'harmonie entre les Européens."
  },
  {
    id: "euro-circulation",
    category: "Institutions",
    question: "Depuis quand les pièces et billets en euros sont-ils en circulation ?",
    choices: ["Depuis 2002", "Depuis 1957", "Depuis 1992", "Depuis 2020"],
    answer: 0,
    explanation: "Les pièces et billets en euros sont entrés en circulation le 1er janvier 2002 dans les pays concernés."
  },
  {
    id: "journee-europe",
    category: "Culture et patrimoine",
    question: "À quelle date la Journée de l'Europe est-elle célébrée ?",
    choices: ["Le 9 mai", "Le 14 juillet", "Le 1er mai", "Le 21 juin"],
    answer: 0,
    explanation: "La Journée de l'Europe, célébrée le 9 mai, rappelle la paix et l'unité en Europe."
  },
  {
    id: "textes-droits-fondamentaux",
    category: "Droits et devoirs",
    question: "Quel texte de 1789 est l'une des principales références des droits fondamentaux en France ?",
    choices: ["La Déclaration des droits de l'homme et du citoyen", "Le traité de Maastricht", "Le Code de la route", "La Charte de la laïcité à l'École"],
    answer: 0,
    explanation: "La Déclaration des droits de l'homme et du citoyen de 1789 fait partie des textes qui garantissent les droits fondamentaux."
  },
  {
    id: "liberte-expression-limites",
    category: "Droits et devoirs",
    question: "Quelle affirmation décrit correctement la liberté d'expression ?",
    choices: ["Elle est protégée, mais la loi sanctionne certains abus comme l'incitation à la haine", "Elle autorise les menaces et les appels à la violence", "Elle ne s'applique qu'aux journalistes", "Elle est interdite sur les réseaux sociaux"],
    answer: 0,
    explanation: "La liberté d'expression est fondamentale, mais elle s'exerce dans le respect des limites prévues par la loi."
  },
  {
    id: "liberte-presse",
    category: "Droits et devoirs",
    question: "Quelle règle s'applique à la liberté de la presse en France ?",
    choices: ["Les journalistes peuvent informer librement, dans les limites fixées par la loi", "La presse ne peut pas critiquer les institutions", "Les articles doivent être approuvés par le gouvernement", "La presse peut publier des propos diffamatoires sans conséquence"],
    answer: 0,
    explanation: "La presse est libre, mais des abus tels que la diffamation ou l'incitation à commettre des crimes peuvent être sanctionnés."
  },
  {
    id: "vie-privee-secret-medical",
    category: "Droits et devoirs",
    question: "Que protège notamment le droit au respect de la vie privée ?",
    choices: ["L'intimité et la confidentialité des informations médicales", "Le droit de révéler le dossier médical d'autrui", "La publication obligatoire de la vie familiale", "La surveillance sans limite par toute personne"],
    answer: 0,
    explanation: "Le respect de la vie privée comprend notamment la protection de l'intimité et le secret médical."
  },
  {
    id: "plainte-atteinte-vie-privee",
    category: "Droits et devoirs",
    question: "Où peut-on porter plainte en cas d'atteinte à sa vie privée ?",
    choices: ["Auprès de la police nationale ou de la gendarmerie nationale", "Auprès du Parlement européen", "Uniquement auprès de son employeur", "Auprès du conseil municipal lors d'une élection"],
    answer: 0,
    explanation: "Une personne qui estime que sa vie privée a été violée peut déposer plainte auprès des forces de sécurité intérieure."
  },
  {
    id: "presomption-innocence",
    category: "Droits et devoirs",
    question: "Quand une personne est-elle présumée innocente ?",
    choices: ["Tant qu'elle n'a pas été déclarée coupable par une décision de justice", "Jusqu'à son arrestation uniquement", "Seulement si elle possède la nationalité française", "Après avoir payé une amende"],
    answer: 0,
    explanation: "La présomption d'innocence s'applique jusqu'à ce qu'une condamnation soit prononcée."
  },
  {
    id: "aide-juridictionnelle",
    category: "Droits et devoirs",
    question: "À quoi sert l'aide juridictionnelle ?",
    choices: ["À aider financièrement une personne aux ressources limitées pour accéder à la justice", "À financer les campagnes électorales", "À payer les impôts d'une entreprise", "À indemniser automatiquement toute victime"],
    answer: 0,
    explanation: "L'aide juridictionnelle peut prendre en charge des frais de justice, notamment l'assistance d'un avocat, selon les conditions prévues."
  },
  {
    id: "defenseur-des-droits",
    category: "Droits et devoirs",
    question: "Dans quelles situations peut-on notamment saisir le Défenseur des droits ?",
    choices: ["En cas de litige avec une administration, de discrimination ou d'atteinte aux droits", "Pour faire annuler toute loi votée par le Parlement", "Pour obtenir un logement sans démarche", "Pour remplacer un juge dans un procès pénal"],
    answer: 0,
    explanation: "Le Défenseur des droits est une autorité indépendante qui intervient notamment pour défendre les droits des usagers et lutter contre les discriminations."
  },
  {
    id: "association-loi-1901",
    category: "Droits et devoirs",
    question: "Quelle loi reconnaît en France la liberté de créer ou de rejoindre une association ?",
    choices: ["La loi du 1er juillet 1901", "La loi du 9 décembre 1905", "La loi du 15 mars 2004", "La loi du 4 octobre 1958"],
    answer: 0,
    explanation: "La loi du 1er juillet 1901 encadre la liberté d'association."
  },
  {
    id: "declaration-manifestation",
    category: "Droits et devoirs",
    question: "Quelle démarche est généralement nécessaire avant une manifestation sur la voie publique ?",
    choices: ["La déclarer à l'administration afin de préciser notamment son parcours et ses organisateurs", "Demander à chaque passant une autorisation écrite", "Obtenir l'accord préalable de tous les partis politiques", "Déposer un bulletin de vote à la mairie"],
    answer: 0,
    explanation: "Une déclaration préalable permet à l'administration d'anticiper les conditions de déroulement et de préserver l'ordre public."
  },
  {
    id: "charte-environnement",
    category: "Droits et devoirs",
    question: "Que prévoit notamment la Charte de l'environnement de 2004 ?",
    choices: ["Le droit de vivre dans un environnement équilibré et le devoir de le protéger", "L'interdiction de toute activité agricole", "Le droit de jeter ses déchets dans la nature", "La suppression des règles de protection de la santé"],
    answer: 0,
    explanation: "La Charte de l'environnement reconnaît des droits et affirme le devoir de chacun de contribuer à la protection de l'environnement."
  },
  {
    id: "lois-applicables-a-tous",
    category: "Droits et devoirs",
    question: "À qui les lois et règlements français s'appliquent-ils sur le territoire ?",
    choices: ["À toutes les personnes concernées, quelle que soit leur nationalité", "Uniquement aux citoyens français", "Uniquement aux personnes qui votent", "Seulement aux agents publics"],
    answer: 0,
    explanation: "La loi et les règlements s'appliquent à tous sur le territoire, et pas uniquement aux citoyens français."
  },
  {
    id: "se-renseigner-sur-les-lois",
    category: "Droits et devoirs",
    question: "Quel site officiel permet de consulter les lois françaises en vigueur ?",
    choices: ["Légifrance", "France Travail", "Le site du Tour de France", "Le portail de la Sécurité sociale uniquement"],
    answer: 0,
    explanation: "Les textes de loi sont consultables sur Légifrance ; Vie-publique.fr explique aussi le fonctionnement des institutions et les principales règles."
  },
  {
    id: "vote-devoir-civique",
    category: "Droits et devoirs",
    question: "Le vote est-il obligatoire en France ?",
    choices: ["Non, mais c'est un droit et un devoir civique important", "Oui, sous peine de prison", "Oui, uniquement aux élections municipales", "Non, car seuls les élus peuvent voter"],
    answer: 0,
    explanation: "Le vote n'est pas obligatoire en France, mais il permet aux citoyens de participer à la vie démocratique."
  },
  {
    id: "assistance-personne-danger",
    category: "Droits et devoirs",
    question: "Que doit faire une personne témoin d'une situation de danger grave ?",
    choices: ["Porter assistance ou appeler les secours si elle peut le faire sans se mettre en danger", "Partir sans prévenir personne", "Attendre que la victime fasse seule toutes les démarches", "Intervenir uniquement si elle est fonctionnaire"],
    answer: 0,
    explanation: "Le devoir d'assistance implique d'aider une personne en danger dans la mesure de ses possibilités, sans risquer sa propre vie."
  },
  {
    id: "contraventions-delits-crimes",
    category: "Droits et devoirs",
    question: "Comment le droit pénal classe-t-il les infractions ?",
    choices: ["En contraventions, délits et crimes, selon leur gravité", "En infractions civiles, régionales et européennes", "En fautes administratives uniquement", "En infractions mineures et majeures seulement"],
    answer: 0,
    explanation: "Les contraventions sont les infractions les moins graves, les délits sont plus graves et les crimes sont les plus graves."
  },
  {
    id: "journee-defense-citoyennete",
    category: "Droits et devoirs",
    question: "À quel âge les jeunes Français doivent-ils se faire recenser pour participer à la Journée défense et citoyenneté ?",
    choices: ["À partir de 16 ans", "À partir de 10 ans", "À 18 ans seulement", "Après leur premier emploi"],
    answer: 0,
    explanation: "Le recensement à la mairie à partir de 16 ans permet notamment de participer à la Journée défense et citoyenneté."
  },
  {
    id: "service-militaire-obligatoire",
    category: "Histoire",
    question: "Depuis quelle année le service militaire n'est-il plus obligatoire en France ?",
    choices: ["Depuis 1997", "Depuis 1945", "Depuis 1958", "Depuis 2002"],
    answer: 0,
    explanation: "Le livret indique que le service militaire obligatoire a pris fin en 1997."
  },
  {
    id: "clovis",
    category: "Histoire",
    question: "Pourquoi Clovis est-il une figure importante du début de l'histoire de France ?",
    choices: ["Il a unifié plusieurs royaumes francs et adopté le christianisme", "Il a signé le traité de Maastricht", "Il a construit la tour Eiffel", "Il a proclamé la Cinquième République"],
    answer: 0,
    explanation: "Clovis a contribué à l'unification de royaumes francs et a adopté le christianisme."
  },
  {
    id: "jeanne-arc",
    category: "Histoire",
    question: "À quel conflit Jeanne d'Arc a-t-elle participé ?",
    choices: ["La guerre de Cent Ans entre la France et l'Angleterre", "La Première Guerre mondiale", "La guerre de Prusse de 1870", "La guerre d'Algérie"],
    answer: 0,
    explanation: "Jeanne d'Arc a joué un rôle dans la guerre de Cent Ans et est devenue une figure nationale."
  },
  {
    id: "edit-nantes",
    category: "Histoire",
    question: "Quel était l'objectif de l'édit de Nantes promulgué par Henri IV en 1598 ?",
    choices: ["Mettre fin aux guerres de religion entre catholiques et protestants", "Créer l'Union européenne", "Abolir la peine de mort", "Instaurer le suffrage universel"],
    answer: 0,
    explanation: "L'édit de Nantes a mis fin aux guerres de religion entre catholiques et protestants."
  },
  {
    id: "louis-xiv-versailles",
    category: "Histoire",
    question: "Quel roi est associé au château de Versailles et au surnom de « Roi-Soleil » ?",
    choices: ["Louis XIV", "Henri IV", "Louis XVI", "Napoléon III"],
    answer: 0,
    explanation: "Louis XIV, dit le Roi-Soleil, a notamment fait construire le château de Versailles."
  },
  {
    id: "philosophes-lumieres",
    category: "Histoire",
    question: "Quelle idée les philosophes des Lumières ont-ils notamment défendue ?",
    choices: ["La tolérance, la liberté de pensée et le refus de l'arbitraire", "Le pouvoir absolu sans contrôle", "La suppression de toute éducation", "L'interdiction des idées nouvelles"],
    answer: 0,
    explanation: "Les philosophes des Lumières ont défendu la tolérance et la liberté de pensée, influençant les idées de la Révolution française."
  },
  {
    id: "bastille-1789",
    category: "Histoire",
    question: "Que s'est-il passé le 14 juillet 1789 ?",
    choices: ["Le peuple de Paris a pris la Bastille, marquant le début de la Révolution française", "La Constitution de la Cinquième République a été adoptée", "La France a été libérée de l'occupation allemande", "Le traité de Rome a été signé"],
    answer: 0,
    explanation: "La prise de la Bastille, le 14 juillet 1789, symbolise le début de la Révolution française."
  },
  {
    id: "ddhc-1789",
    category: "Histoire",
    question: "Quel texte majeur a été adopté pendant la Révolution française en 1789 ?",
    choices: ["La Déclaration des droits de l'homme et du citoyen", "La Charte de l'environnement", "Le traité de Maastricht", "Le Code de la route"],
    answer: 0,
    explanation: "La Déclaration des droits de l'homme et du citoyen de 1789 affirme notamment les libertés et l'égalité en droits."
  },
  {
    id: "premiere-republique",
    category: "Histoire",
    question: "En quelle année la Première République a-t-elle été proclamée ?",
    choices: ["En 1792", "En 1789", "En 1804", "En 1848"],
    answer: 0,
    explanation: "La Première République a débuté en 1792, après la fin de la monarchie constitutionnelle."
  },
  {
    id: "code-civil-napoleon",
    category: "Histoire",
    question: "À qui doit-on notamment le Code civil promulgué en 1804 ?",
    choices: ["À Napoléon Bonaparte", "À Charles de Gaulle", "À Jules Ferry", "À Victor Schoelcher"],
    answer: 0,
    explanation: "Napoléon Bonaparte est à l'origine du Code civil de 1804, qui a structuré de nombreuses règles juridiques."
  },
  {
    id: "abolition-esclavage",
    category: "Histoire",
    question: "En quelle année l'esclavage a-t-il été aboli dans les colonies françaises, sous l'impulsion de Victor Schoelcher ?",
    choices: ["En 1848", "En 1789", "En 1905", "En 1945"],
    answer: 0,
    explanation: "L'abolition de l'esclavage dans les colonies françaises date de 1848."
  },
  {
    id: "jules-ferry-ecole",
    category: "Histoire",
    question: "À qui associe-t-on les lois rendant l'école publique gratuite, laïque et obligatoire à la fin du XIXe siècle ?",
    choices: ["À Jules Ferry", "À Napoléon III", "À Victor Hugo", "À Robert Badinter"],
    answer: 0,
    explanation: "Les lois de Jules Ferry ont généralisé l'école publique gratuite, laïque et obligatoire."
  },
  {
    id: "premiere-guerre-mondiale",
    category: "Histoire",
    question: "Quelles sont les dates de la Première Guerre mondiale ?",
    choices: ["1914-1918", "1870-1871", "1939-1945", "1954-1962"],
    answer: 0,
    explanation: "La Première Guerre mondiale s'est déroulée de 1914 à 1918."
  },
  {
    id: "armistice-11-novembre",
    category: "Histoire",
    question: "Que commémore la France le 11 novembre ?",
    choices: ["L'armistice de 1918 et la mémoire des morts pour la France", "La fin de la Seconde Guerre mondiale", "La prise de la Bastille", "La création de la Sécurité sociale"],
    answer: 0,
    explanation: "Le 11 novembre 1918 marque l'armistice qui met fin aux combats de la Première Guerre mondiale."
  },
  {
    id: "appel-18-juin",
    category: "Histoire",
    question: "Quel événement est associé à l'appel du général de Gaulle du 18 juin 1940 ?",
    choices: ["Le début de la Résistance française à l'occupation", "La signature de la Constitution de 1958", "La fin de la guerre d'Algérie", "La création de la Cinquième République"],
    answer: 0,
    explanation: "Depuis Londres, Charles de Gaulle a appelé à poursuivre le combat contre l'occupation allemande."
  },
  {
    id: "debarquement-normandie",
    category: "Histoire",
    question: "Quand le débarquement allié en Normandie a-t-il eu lieu ?",
    choices: ["Le 6 juin 1944", "Le 14 juillet 1789", "Le 8 mai 1945", "Le 11 novembre 1918"],
    answer: 0,
    explanation: "Le débarquement allié en Normandie a commencé le 6 juin 1944 et a contribué à la libération de la France."
  },
  {
    id: "regime-vichy",
    category: "Histoire",
    question: "Quelle caractéristique décrit le régime de Vichy entre 1940 et 1944 ?",
    choices: ["Un régime autoritaire qui a collaboré avec l'Allemagne nazie", "Un gouvernement élu après la Libération", "Une institution de l'Union européenne", "Un régime démocratique dirigé par la Résistance"],
    answer: 0,
    explanation: "Le régime de Vichy était autoritaire et a collaboré avec l'Allemagne nazie, notamment dans la déportation des Juifs."
  },
  {
    id: "majorite-18-1974",
    category: "Histoire",
    question: "En quelle année l'âge de la majorité civile a-t-il été abaissé de 21 à 18 ans en France ?",
    choices: ["En 1974", "En 1944", "En 1958", "En 1981"],
    answer: 0,
    explanation: "La majorité civile a été abaissée à 18 ans en 1974."
  },
  {
    id: "loi-veil-1975",
    category: "Histoire",
    question: "Quelle personnalité a défendu la loi de 1975 dépénalisant l'interruption volontaire de grossesse ?",
    choices: ["Simone Veil", "Simone de Beauvoir", "Marie Curie", "George Sand"],
    answer: 0,
    explanation: "Simone Veil, alors ministre de la Santé, a porté la loi de 1975 sur l'IVG."
  },
  {
    id: "abolition-peine-mort",
    category: "Histoire",
    question: "Qui a défendu l'abolition de la peine de mort, adoptée en France en 1981 ?",
    choices: ["Robert Badinter", "Jules Ferry", "Jean Moulin", "Victor Schoelcher"],
    answer: 0,
    explanation: "Robert Badinter, ministre de la Justice, a défendu l'abolition de la peine de mort en 1981."
  },
  {
    id: "mariage-tous-2013",
    category: "Histoire",
    question: "Quelle évolution légale a eu lieu en France en 2013 ?",
    choices: ["Le mariage a été ouvert aux couples de même sexe", "Le service militaire obligatoire a été rétabli", "Le droit de vote des femmes a été reconnu", "La Cinquième République a été créée"],
    answer: 0,
    explanation: "La loi de 2013 a ouvert le mariage et l'adoption aux couples de même sexe."
  },
  {
    id: "frontieres-france-metropolitaine",
    category: "Géographie",
    question: "Lequel de ces pays partage une frontière terrestre avec la France métropolitaine ?",
    choices: ["La Belgique", "Le Portugal", "La Pologne", "La Suède"],
    answer: 0,
    explanation: "La France métropolitaine partage notamment une frontière avec la Belgique, l'Espagne, l'Italie, l'Allemagne et la Suisse."
  },
  {
    id: "loire-fleuve",
    category: "Géographie",
    question: "Quel est le plus long fleuve de France ?",
    choices: ["La Loire", "La Seine", "Le Rhin", "La Garonne"],
    answer: 0,
    explanation: "La Loire est le plus long fleuve français."
  },
  {
    id: "mont-blanc",
    category: "Géographie",
    question: "Quel sommet est le plus haut de France métropolitaine ?",
    choices: ["Le mont Blanc", "Le puy de Dôme", "Le mont Ventoux", "Le pic du Midi"],
    answer: 0,
    explanation: "Le mont Blanc, dans les Alpes, est le plus haut sommet de France métropolitaine."
  },
  {
    id: "guyane-amazonie",
    category: "Géographie",
    question: "Dans quel territoire français se trouve la forêt amazonienne ?",
    choices: ["En Guyane", "En Normandie", "En Corse", "En Alsace"],
    answer: 0,
    explanation: "La Guyane, territoire français d'Amérique du Sud, abrite une vaste partie de la forêt amazonienne."
  },
  {
    id: "france-puissance-maritime",
    category: "Géographie",
    question: "Pourquoi les territoires d'outre-mer donnent-ils à la France une présence maritime mondiale ?",
    choices: ["Ils étendent sa présence sur plusieurs océans", "Ils suppriment toutes les frontières maritimes", "Ils rendent la France indépendante des autres pays", "Ils se situent tous en Europe"],
    answer: 0,
    explanation: "Les territoires d'outre-mer donnent à la France une présence sur plusieurs océans et contribuent à sa puissance maritime."
  },
  {
    id: "france-conseil-securite-onu",
    category: "Géographie",
    question: "Quel statut la France détient-elle au Conseil de sécurité de l'ONU ?",
    choices: ["Membre permanent avec un droit de veto", "Membre associé sans droit de vote", "Présidente permanente de l'ONU", "Membre temporaire élu chaque année"],
    answer: 0,
    explanation: "La France est l'un des membres permanents du Conseil de sécurité de l'ONU et dispose d'un droit de veto."
  },
  {
    id: "louvre-joconde",
    category: "Culture et patrimoine",
    question: "Dans quel musée parisien peut-on voir La Joconde de Léonard de Vinci ?",
    choices: ["Au musée du Louvre", "Au musée d'Orsay", "Au musée Rodin", "Au musée de l'Armée"],
    answer: 0,
    explanation: "La Joconde est exposée au musée du Louvre, installé dans un ancien palais royal."
  },
  {
    id: "orsay-impressionnisme",
    category: "Culture et patrimoine",
    question: "Quel musée parisien est particulièrement connu pour ses collections impressionnistes ?",
    choices: ["Le musée d'Orsay", "Le musée du Quai Branly", "Le musée de l'Orangerie uniquement", "Le musée de la Marine"],
    answer: 0,
    explanation: "Le musée d'Orsay possède une importante collection de peintures impressionnistes et postimpressionnistes."
  },
  {
    id: "journees-patrimoine",
    category: "Culture et patrimoine",
    question: "À quel moment de l'année ont généralement lieu les Journées européennes du patrimoine ?",
    choices: ["En septembre", "En janvier", "En avril", "En décembre"],
    answer: 0,
    explanation: "Chaque année en septembre, ces journées permettent de visiter des lieux et monuments parfois fermés au public."
  },
  {
    id: "tour-eiffel-1889",
    category: "Culture et patrimoine",
    question: "Pour quel événement la tour Eiffel a-t-elle été construite ?",
    choices: ["L'Exposition universelle de 1889", "Les Jeux olympiques de 1924", "La fête nationale de 1880", "L'Exposition universelle de 1900"],
    answer: 0,
    explanation: "La tour Eiffel a été conçue pour l'Exposition universelle de 1889."
  },
  {
    id: "mont-saint-michel",
    category: "Culture et patrimoine",
    question: "Quel site normand est une abbaye construite sur un îlot rocheux et classée à l'UNESCO ?",
    choices: ["Le Mont-Saint-Michel", "Le palais des Papes", "Le château de Chambord", "Le pont du Gard"],
    answer: 0,
    explanation: "L'abbaye du Mont-Saint-Michel est un site patrimonial classé au patrimoine mondial de l'UNESCO."
  },
  {
    id: "fete-musique",
    category: "Culture et patrimoine",
    question: "À quelle date a lieu la Fête de la musique ?",
    choices: ["Le 21 juin", "Le 1er mai", "Le 9 mai", "Le 11 novembre"],
    answer: 0,
    explanation: "La Fête de la musique, lancée en 1982, a lieu chaque année le 21 juin."
  },
  {
    id: "fete-travail",
    category: "Culture et patrimoine",
    question: "Quelle fête est célébrée en France le 1er mai ?",
    choices: ["La fête du Travail", "La fête de l'Europe", "La fête de la musique", "La fête nationale"],
    answer: 0,
    explanation: "Le 1er mai est la fête du Travail, également appelée fête des Travailleurs."
  },
  {
    id: "tour-france-1903",
    category: "Culture et patrimoine",
    question: "En quelle année a eu lieu la première édition du Tour de France ?",
    choices: ["En 1903", "En 1889", "En 1924", "En 1958"],
    answer: 0,
    explanation: "La première édition du Tour de France s'est déroulée en 1903."
  },
  {
    id: "coupes-monde-football",
    category: "Culture et patrimoine",
    question: "En quelles années l'équipe de France masculine a-t-elle remporté la Coupe du monde de football mentionnée dans le livret ?",
    choices: ["En 1998 et en 2018", "En 1982 et en 2006", "En 2002 et en 2010", "En 1978 et en 2022"],
    answer: 0,
    explanation: "Les Bleus ont remporté la Coupe du monde en 1998 puis en 2018."
  },
  {
    id: "jo-paris-2024",
    category: "Culture et patrimoine",
    question: "Quand Paris a-t-elle de nouveau accueilli les Jeux olympiques et paralympiques après ceux de 1924 ?",
    choices: ["En 2024", "En 2000", "En 2012", "En 2030"],
    answer: 0,
    explanation: "Paris a accueilli les Jeux olympiques et paralympiques en 2024, cent ans après l'édition de 1924."
  },
  {
    id: "gastronomie-unesco",
    category: "Culture et patrimoine",
    question: "Quel aspect de la gastronomie française est inscrit au patrimoine culturel immatériel de l'UNESCO ?",
    choices: ["Le repas gastronomique des Français", "Tous les plats servis dans les restaurants", "La production de chaque fromage", "La vente de vin dans les commerces"],
    answer: 0,
    explanation: "Le repas gastronomique des Français, associé aux moments importants et au partage, est inscrit au patrimoine immatériel de l'UNESCO."
  },
  {
    id: "francophonie-oif",
    category: "Culture et patrimoine",
    question: "Quel est notamment le rôle de l'Organisation internationale de la Francophonie ?",
    choices: ["Promouvoir la langue française et les cultures francophones", "Diriger les élections françaises", "Remplacer les universités nationales", "Réglementer tous les médias francophones"],
    answer: 0,
    explanation: "L'Organisation internationale de la Francophonie rassemble des États et gouvernements autour de la promotion du français et de sa culture."
  },
  {
    id: "marie-curie",
    category: "Culture et patrimoine",
    question: "Quel domaine scientifique a rendu Marie Curie célèbre ?",
    choices: ["L'étude de la radioactivité", "La découverte de la pénicilline", "L'invention de l'aviation", "La théorie de la relativité"],
    answer: 0,
    explanation: "Marie Curie, scientifique née en Pologne et naturalisée française, a contribué aux recherches sur la radioactivité et reçu deux prix Nobel."
  },
  {
    id: "achat-immobilier-notaire",
    category: "Vie quotidienne",
    question: "Quel professionnel doit formaliser l'achat d'un bien immobilier en France ?",
    choices: ["Un notaire", "Un enseignant", "Un conseiller municipal", "Un agent de police"],
    answer: 0,
    explanation: "L'achat d'un bien immobilier doit faire l'objet d'un acte signé chez un notaire."
  },
  {
    id: "locataire-loyer",
    category: "Vie quotidienne",
    question: "Quelle obligation incombe notamment à un locataire ?",
    choices: ["Payer le loyer et les charges prévus dans le bail", "Réaliser tous les travaux sans prévenir le propriétaire", "Fixer seul le montant du loyer", "Vendre le logement à la fin du bail"],
    answer: 0,
    explanation: "Le locataire doit notamment payer le loyer et les charges. Certains travaux nécessitent l'accord du propriétaire."
  },
  {
    id: "logement-social",
    category: "Vie quotidienne",
    question: "De quoi dépend notamment l'accès à un logement social ?",
    choices: ["De conditions de ressources fixées par la réglementation", "Du nombre de voyages effectués", "De l'adhésion à un parti politique", "De la possession d'un véhicule"],
    answer: 0,
    explanation: "L'accès à un logement social dépend notamment de plafonds de ressources et d'une demande de logement."
  },
  {
    id: "responsabilite-civile",
    category: "Vie quotidienne",
    question: "Que signifie la responsabilité civile ?",
    choices: ["L'obligation de réparer un dommage causé à une autre personne", "L'obligation de voter à chaque élection", "Le droit de conduire sans assurance", "La responsabilité de rédiger les lois"],
    answer: 0,
    explanation: "La responsabilité civile oblige à réparer certains dommages matériels, corporels ou moraux causés à autrui."
  },
  {
    id: "conduire-conditions",
    category: "Vie quotidienne",
    question: "Quels éléments sont nécessaires pour conduire un véhicule motorisé sur la voie publique ?",
    choices: ["Un permis valide et un véhicule assuré et en règle", "Un abonnement aux transports collectifs", "Une autorisation du conseil municipal", "Un passeport et un diplôme"],
    answer: 0,
    explanation: "Il faut notamment un permis valide, un véhicule assuré et les documents et contrôles obligatoires à jour."
  },
  {
    id: "transports-titre",
    category: "Vie quotidienne",
    question: "Que faut-il généralement avoir pour utiliser un transport collectif payant ?",
    choices: ["Un titre de transport valide", "Un permis de conduire", "Une carte d'identité européenne", "Une autorisation de l'employeur"],
    answer: 0,
    explanation: "L'utilisation des transports collectifs est généralement conditionnée au paiement d'un titre de transport."
  },
  {
    id: "carte-vitale",
    category: "Vie quotidienne",
    question: "À quoi sert notamment la carte Vitale ?",
    choices: ["À justifier ses droits auprès de l'Assurance Maladie", "À remplacer une carte d'identité", "À payer les impôts locaux", "À s'inscrire sur les listes électorales"],
    answer: 0,
    explanation: "La carte Vitale permet de justifier ses droits à l'Assurance Maladie et facilite le remboursement des soins."
  },
  {
    id: "securite-sociale-1945",
    category: "Vie quotidienne",
    question: "Quand la Sécurité sociale a-t-elle été créée en France ?",
    choices: ["En 1945, à la Libération", "En 1789, pendant la Révolution", "En 1958, avec la Cinquième République", "En 2002, avec l'euro"],
    answer: 0,
    explanation: "La Sécurité sociale a été créée en 1945 et repose sur un principe de solidarité."
  },
  {
    id: "urgence-112",
    category: "Vie quotidienne",
    question: "Quel numéro permet de joindre les services d'urgence dans l'Union européenne ?",
    choices: ["112", "3018", "3919", "196"],
    answer: 0,
    explanation: "Le 112 est le numéro d'appel d'urgence européen, gratuit et joignable à tout moment."
  },
  {
    id: "urgence-samu",
    category: "Vie quotidienne",
    question: "Quel numéro faut-il appeler pour joindre le SAMU en France ?",
    choices: ["15", "17", "18", "115"],
    answer: 0,
    explanation: "Le 15 permet de joindre le SAMU. Le 17 correspond à la police et le 18 aux sapeurs-pompiers."
  },
  {
    id: "urgence-114",
    category: "Vie quotidienne",
    question: "Quel numéro d'urgence est accessible par SMS aux personnes malentendantes ?",
    choices: ["114", "15", "112", "119"],
    answer: 0,
    explanation: "Le 114 permet notamment aux personnes sourdes ou malentendantes de contacter les secours par SMS."
  },
  {
    id: "tri-dechets",
    category: "Vie quotidienne",
    question: "Qui organise les règles locales de collecte et de tri des déchets ?",
    choices: ["Les collectivités locales", "Les tribunaux", "Les partis politiques", "Les établissements scolaires uniquement"],
    answer: 0,
    explanation: "Les collectivités locales organisent la collecte et le tri. Les consignes peuvent varier d'une commune à l'autre."
  },
  {
    id: "dechets-compost",
    category: "Vie quotidienne",
    question: "Depuis 2024, quelle pratique de tri est obligatoire pour les particuliers et les professionnels ?",
    choices: ["Trier les déchets alimentaires et les déchets verts destinés au compostage", "Mettre tous les déchets dans un seul sac", "Brûler les déchets ménagers à domicile", "Déposer les déchets dans la nature"],
    answer: 0,
    explanation: "Le tri à la source des déchets alimentaires et des déchets verts destinés au compostage est généralisé depuis 2024."
  },
  {
    id: "mobilite-ecologique",
    category: "Vie quotidienne",
    question: "Quel choix contribue à réduire les émissions liées aux déplacements ?",
    choices: ["Prendre les transports collectifs, marcher ou faire du vélo pour les trajets adaptés", "Utiliser systématiquement une voiture individuelle", "Laisser tourner le moteur à l'arrêt", "Remplacer chaque trajet à pied par un trajet en voiture"],
    answer: 0,
    explanation: "Les transports collectifs, la marche et le vélo réduisent l'usage de la voiture individuelle et ses émissions."
  },
  {
    id: "code-travail",
    category: "Travail",
    question: "Quel texte fixe les principales règles applicables aux relations de travail en France ?",
    choices: ["Le Code du travail", "Le Code de la route", "Le Code électoral uniquement", "Le règlement intérieur de chaque mairie"],
    answer: 0,
    explanation: "Le Code du travail fixe les droits et obligations essentiels des salariés et des employeurs."
  },
  {
    id: "smic",
    category: "Travail",
    question: "Que désigne le SMIC ?",
    choices: ["Le salaire minimum horaire garanti par la loi", "Une aide au logement", "Une durée maximale de congé", "Un diplôme professionnel"],
    answer: 0,
    explanation: "Le SMIC est le salaire minimum interprofessionnel de croissance, c'est-à-dire le salaire horaire minimum légal."
  },
  {
    id: "cdd-cdi",
    category: "Travail",
    question: "Quelle différence distingue principalement un CDD d'un CDI ?",
    choices: ["Le CDD est conclu pour une durée déterminée, le CDI pour une durée indéterminée", "Le CDD concerne uniquement les fonctionnaires", "Le CDI ne donne pas droit à un salaire", "Le CDD est toujours permanent"],
    answer: 0,
    explanation: "Le contrat à durée déterminée répond à un besoin temporaire, tandis que le contrat à durée indéterminée n'a pas de terme prévu."
  },
  {
    id: "prudhommes",
    category: "Travail",
    question: "Quel tribunal règle les litiges individuels entre un salarié et un employeur ?",
    choices: ["Le conseil de prud'hommes", "Le tribunal de police", "La cour d'assises", "Le Conseil constitutionnel"],
    answer: 0,
    explanation: "Le conseil de prud'hommes est compétent pour les litiges individuels liés au contrat de travail."
  },
  {
    id: "france-travail",
    category: "Travail",
    question: "Quel organisme accompagne notamment les personnes dans leur recherche d'emploi ?",
    choices: ["France Travail", "Le Conseil constitutionnel", "La Banque de France", "Le conseil régional uniquement"],
    answer: 0,
    explanation: "France Travail accompagne les demandeurs d'emploi, peut proposer des formations et verse l'ARE lorsque les conditions sont remplies."
  },
  {
    id: "fonction-publique-trois",
    category: "Travail",
    question: "Quelles sont les trois fonctions publiques en France ?",
    choices: ["La fonction publique d'État, territoriale et hospitalière", "La fonction publique scolaire, privée et européenne", "La fonction publique communale, commerciale et judiciaire", "La fonction publique nationale, sportive et agricole"],
    answer: 0,
    explanation: "La fonction publique comprend les fonctions publiques d'État, territoriale et hospitalière."
  },
  {
    id: "concours-fonction-publique",
    category: "Travail",
    question: "Sur quelle base l'accès à un emploi public doit-il être décidé ?",
    choices: ["Les compétences et les qualités, sans discrimination", "La religion du candidat", "L'origine familiale du candidat", "L'appartenance obligatoire à un parti"],
    answer: 0,
    explanation: "L'accès aux emplois publics est ouvert sans discrimination et repose sur les compétences, dans le respect des conditions du concours."
  },
  {
    id: "conventions-collectives",
    category: "Travail",
    question: "Que définissent notamment les conventions collectives ?",
    choices: ["Des règles négociées pour une branche ou une activité professionnelle", "Les lois applicables aux élections nationales", "Les règles de circulation routière", "Les décisions des tribunaux pour chaque entreprise"],
    answer: 0,
    explanation: "Les conventions collectives sont négociées entre représentants des salariés et des employeurs et adaptent certaines règles à une activité."
  },
  {
    id: "syndicat-travail",
    category: "Travail",
    question: "Quel droit un salarié possède-t-il concernant les organisations syndicales ?",
    choices: ["Le droit d'adhérer à un syndicat pour être représenté", "L'obligation d'adhérer au syndicat choisi par l'employeur", "L'interdiction de se faire représenter", "Le droit de créer une loi nationale"],
    answer: 0,
    explanation: "Les travailleurs peuvent rejoindre une organisation syndicale afin de défendre leurs droits et d'être représentés."
  },
  {
    id: "mariage-civil",
    category: "Vie familiale",
    question: "Quel mariage est reconnu par la loi française ?",
    choices: ["Le mariage civil célébré à la mairie", "Une cérémonie religieuse seule", "Une déclaration entre amis", "Un mariage célébré uniquement dans une ambassade étrangère"],
    answer: 0,
    explanation: "En France, seul le mariage civil célébré en mairie est reconnu par la loi."
  },
  {
    id: "mariage-age-polygamie",
    category: "Vie familiale",
    question: "Quelle règle s'applique au mariage en France ?",
    choices: ["Il est en principe possible à partir de 18 ans et la polygamie est interdite", "Il est obligatoire avant 18 ans", "Il peut unir une personne à plusieurs conjoints simultanément", "Il doit être autorisé par le conseil municipal après chaque année"],
    answer: 0,
    explanation: "Le mariage est en principe possible à partir de 18 ans. La polygamie est interdite par la loi."
  },
  {
    id: "etat-civil",
    category: "Vie familiale",
    question: "Quel service communal enregistre notamment les naissances, les mariages et les décès ?",
    choices: ["Le service de l'état civil", "Le conseil de prud'hommes", "Le commissariat européen", "Le conseil régional"],
    answer: 0,
    explanation: "Le service d'état civil de la commune dresse et conserve les actes de naissance, de mariage et de décès."
  },
  {
    id: "autorite-parentale",
    category: "Vie familiale",
    question: "Quel est l'objectif principal de l'autorité parentale ?",
    choices: ["Protéger l'intérêt de l'enfant et favoriser son éducation et son bien-être", "Permettre aux parents de décider sans tenir compte de l'enfant", "Autoriser les violences physiques comme sanction", "Remplacer les droits de l'enfant jusqu'à sa majorité"],
    answer: 0,
    explanation: "L'autorité parentale regroupe des droits et des devoirs exercés dans l'intérêt de l'enfant, pour sa sécurité, sa santé et son éducation."
  },
  {
    id: "convention-droits-enfant",
    category: "Vie familiale",
    question: "Quel texte international adopté en 1989 énonce les droits fondamentaux de l'enfant ?",
    choices: ["La Convention internationale des droits de l'enfant", "La Charte de l'Atlantique", "Le traité de Rome", "Le Code de la route"],
    answer: 0,
    explanation: "La Convention internationale des droits de l'enfant, adoptée dans le cadre de l'ONU en 1989, protège notamment son droit à l'identité, à la santé et à l'éducation."
  },
  {
    id: "instruction-obligatoire",
    category: "Vie familiale",
    question: "Entre quels âges l'instruction est-elle obligatoire en France ?",
    choices: ["De 3 à 16 ans", "De 6 à 14 ans", "De 5 à 18 ans", "De 16 à 21 ans"],
    answer: 0,
    explanation: "L'instruction est obligatoire de 3 à 16 ans et les parents doivent veiller au respect de cette obligation."
  },
  {
    id: "etapes-scolarite",
    category: "Vie familiale",
    question: "Quel établissement accueille généralement les élèves après l'école élémentaire ?",
    choices: ["Le collège", "L'université", "La mairie", "Le conseil régional"],
    answer: 0,
    explanation: "Après l'école élémentaire, les élèves poursuivent généralement leur scolarité au collège."
  },
  {
    id: "protection-enfants",
    category: "Vie familiale",
    question: "Quelle obligation incombe aux parents dans l'exercice de l'autorité parentale ?",
    choices: ["Protéger l'enfant et assurer son éducation sans violence", "Laisser l'enfant sans protection face aux dangers", "Publier ses informations privées sans précaution", "L'empêcher systématiquement d'aller à l'école"],
    answer: 0,
    explanation: "Les parents doivent veiller à la sécurité, à la santé, à l'éducation et au bien-être de l'enfant. Les violences sont interdites."
  },
  {
    id: "numerique-cyberharcelement",
    category: "Vie familiale",
    question: "Pourquoi les parents doivent-ils accompagner les enfants dans l'usage des écrans et d'Internet ?",
    choices: ["Pour prévenir les risques pour leur santé et les protéger notamment du cyberharcèlement", "Pour empêcher tout usage éducatif du numérique", "Pour publier leurs informations personnelles", "Pour remplacer l'instruction scolaire"],
    answer: 0,
    explanation: "Un usage excessif ou non accompagné peut affecter la santé et la vie des enfants ; l'éducation numérique aide à prévenir le cyberharcèlement."
  },
  {
    id: "divorce-autorite-parentale",
    category: "Vie familiale",
    question: "Après une séparation, que devient en principe l'autorité parentale ?",
    choices: ["Elle continue d'être exercée par les deux parents, sauf décision contraire d'un juge", "Elle est automatiquement supprimée", "Elle est toujours transférée au maire", "Elle appartient uniquement à l'école"],
    answer: 0,
    explanation: "La séparation ne met pas fin à l'autorité parentale commune, sauf décision de justice contraire."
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
let activeCategory = "Toutes les questions";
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
    `<option value="Toutes les questions">Toutes les questions · ${questions.length} questions</option>`,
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
  activeQuestions = category === "Toutes les questions"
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
document.querySelector("#revisionNav").addEventListener("click", () => startCategory("Toutes les questions"));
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
