/* Contenu du portfolio : projets, compétences, parcours (FR / EN).
   Pour ajouter un projet : copier un objet de PROJECTS et remplir les champs. */

window.SKILLS = {
  python:   { fr: 'Python', en: 'Python' },
  pytorch:  { fr: 'PyTorch', en: 'PyTorch' },
  sklearn:  { fr: 'Scikit-learn', en: 'Scikit-learn' },
  boosting: { fr: 'XGBoost / LightGBM', en: 'XGBoost / LightGBM' },
  pandas:   { fr: 'Pandas', en: 'Pandas' },
  nlp:      { fr: 'NLP', en: 'NLP' },
  llm:      { fr: 'LLM · Gemini', en: 'LLM · Gemini' },
  rag:      { fr: 'RAG', en: 'RAG' },
  vector:   { fr: 'Bases vectorielles', en: 'Vector stores' },
  cv:       { fr: 'Vision par ordinateur', en: 'Computer vision' },
  graphs:   { fr: 'Graphes (NetworkX)', en: 'Graphs (NetworkX)' },
  ts:       { fr: 'Séries temporelles', en: 'Time series' },
  search:   { fr: 'IA de jeu & recherche', en: 'Game AI & search' },
  optim:    { fr: 'Optimisation (CEM, Optuna)', en: 'Optimisation (CEM, Optuna)' },
  mlops:    { fr: 'MLOps', en: 'MLOps' },
  fastapi:  { fr: 'FastAPI', en: 'FastAPI' },
  react:    { fr: 'React / Next.js', en: 'React / Next.js' },
  postgres: { fr: 'PostgreSQL', en: 'PostgreSQL' },
  docker:   { fr: 'Docker', en: 'Docker' }
};

window.DOMAINS = [
  { id: 'all',    fr: 'Tous', en: 'All' },
  { id: 'llm',    fr: 'LLM & RAG', en: 'LLM & RAG' },
  { id: 'nlp',    fr: 'Langues africaines', en: 'African languages' },
  { id: 'vision', fr: 'Vision & robotique', en: 'Vision & robotics' },
  { id: 'ml',     fr: 'ML & données', en: 'ML & data' },
  { id: 'games',  fr: 'IA de jeu', en: 'Game AI' }
];

window.PROJECTS = [
  {
    id: 'ece', featured: true, domains: ['llm'], year: '2026',
    skills: ['python', 'rag', 'llm', 'vector', 'fastapi', 'react', 'postgres', 'docker'],
    title: { fr: 'ECO-Compliance Engine', en: 'ECO-Compliance Engine' },
    kind: { fr: 'Audit juridique par RAG', en: 'Legal audit with RAG' },
    role: { fr: 'Projet personnel · conception et développement complets', en: 'Personal project · end-to-end design and build' },
    summary: {
      fr: 'Une entreprise dépose son cahier des charges, sa politique de confidentialité ou ses CGU. Le moteur les confronte aux textes officiels (OHADA, UEMOA, CEDEAO, droit béninois) et rend un rapport sourcé jusqu’à l’article.',
      en: 'A company uploads its specifications, privacy policy or terms. The engine checks them against official texts (OHADA, WAEMU, ECOWAS, Beninese law) and returns a report sourced down to the article.'
    },
    highlights: {
      fr: ['Recherche hybride par article : pgvector (HNSW) + recherche plein texte PostgreSQL en français.',
           'Textes abrogés exclus et conflits entre normes signalés au lieu d’être tranchés en silence.',
           'Aucun point n’est déclaré conforme sans preuve trouvée dans le dossier ; chaque constat passe en revue humaine.'],
      en: ['Article-level hybrid search: pgvector (HNSW) + PostgreSQL French full-text search.',
           'Repealed texts are excluded and conflicts between norms are flagged instead of silently resolved.',
           'Nothing is marked compliant without evidence found in the file; every finding goes through human review.']
    },
    metrics: [
      { value: 640, prefix: '~', fr: 'articles du Code du numérique indexés au démarrage', en: 'Digital Code articles indexed at startup' },
      { value: 5, fr: 'étapes dans le pipeline asynchrone Celery', en: 'stages in the async Celery pipeline' }
    ],
    pipeline: {
      fr: ['Dépôt du dossier', 'Extraction et découpage par clauses', 'Recherche hybride par article', 'Hiérarchie des normes et validité', 'Score de risque et rapport sourcé', 'Revue humaine horodatée'],
      en: ['File upload', 'Extraction and clause splitting', 'Article-level hybrid search', 'Norm hierarchy and validity', 'Risk score and sourced report', 'Timestamped human review']
    },
    stack: ['FastAPI', 'Celery', 'PostgreSQL + pgvector', 'Redis', 'MinIO', 'Next.js 15', 'Docker'],
    links: [{ fr: 'Code source', en: 'Source code', url: 'https://github.com/MaximusDonald/ece' }]
  },
  {
    id: 'fonfr', featured: true, domains: ['nlp'], year: '2026',
    skills: ['python', 'pytorch', 'nlp', 'fastapi'],
    title: { fr: 'Traduction fongbé → français', en: 'Fon → French translation' },
    kind: { fr: 'Traduction automatique neuronale', en: 'Neural machine translation' },
    role: { fr: 'Mini-projet NLP (INF1522) · binôme, modélisation et API', en: 'NLP course project (INF1522) · pair work, modelling and API' },
    summary: {
      fr: 'Six modèles encodeur-décodeur LSTM entraînés et comparés pour traduire le fongbé, une langue peu dotée du Bénin. Une API et une interface web permettent de traduire et de mettre les modèles côte à côte.',
      en: 'Six LSTM encoder-decoder models trained and compared to translate Fon, a low-resource language of Benin. An API and a web interface let you translate and compare the models side by side.'
    },
    highlights: {
      fr: ['Jeu de test isolé avant l’entraînement, phrases sources tirées par groupes pour éviter toute fuite.',
           'Passage à SentencePiece BPE : plus aucun mot inconnu et 29 % de paramètres en moins.',
           'Scores BLEU et chrF calculés par script, jamais saisis à la main.'],
      en: ['Test set held out before training, source sentences split by group to prevent leakage.',
           'Switch to SentencePiece BPE: no more unknown words and 29% fewer parameters.',
           'BLEU and chrF computed by script, never typed in by hand.']
    },
    chart: {
      fr: 'BLEU sur le corpus de test, par version', en: 'Test BLEU by model version', max: 25,
      items: [
        { label: 'LSTM', value: 1.28 }, { label: '+ attention', value: 1.59 }, { label: '2 couches', labelEn: '2 layers', value: 3.07 },
        { label: 'V2 · 150k paires', labelEn: 'V2 · 150k pairs', value: 13.24 }, { label: 'V4 · BPE', value: 20.35, best: true }
      ]
    },
    metrics: [
      { value: 20.35, decimals: 2, fr: 'BLEU (chrF 39,05) pour le meilleur modèle', en: 'BLEU (chrF 39.05) for the best model' },
      { value: 141, suffix: 'k', fr: 'paires de phrases d’entraînement', en: 'training sentence pairs' }
    ],
    pipeline: {
      fr: ['Nettoyage et split sans fuite', 'Tokenisation BPE 8k', 'Seq2Seq LSTM + attention', 'Évaluation BLEU / chrF', 'API FastAPI et comparateur'],
      en: ['Cleaning and leak-free split', '8k BPE tokenisation', 'Seq2Seq LSTM + attention', 'BLEU / chrF evaluation', 'FastAPI API and comparator']
    },
    stack: ['PyTorch', 'SentencePiece', 'sacreBLEU', 'FastAPI', 'Google Colab'],
    links: [], private: true
  },
  {
    id: 'xonet', featured: true, domains: ['nlp'], year: '2026',
    skills: ['python', 'sklearn', 'nlp'],
    title: { fr: 'XoNet', en: 'XoNet' },
    kind: { fr: 'Analyse de sentiment en fongbé', en: 'Sentiment analysis for Fon' },
    role: { fr: 'Projet d’équipe · IFRI-AI-Classes', en: 'Team project · IFRI-AI-Classes' },
    summary: {
      fr: 'Classe une phrase en fongbé comme neutre, négative ou positive. Le corpus fusionne trois sources (dialogues, traductions, textes littéraires) et l’application propose un clavier pour les caractères ɛ, ɔ, ɖ.',
      en: 'Classifies a Fon sentence as neutral, negative or positive. The corpus merges three sources (dialogues, translations, literary texts) and the app ships a keyboard for the ɛ, ɔ, ɖ characters.'
    },
    highlights: {
      fr: ['Combiner n-grammes de caractères et de mots capte les tons et diacritiques propres au fongbé.',
           '+5,3 points de F1 macro sans toucher au corpus, uniquement par la représentation.',
           'API REST qui renvoie la classe, la confiance et la répartition des probabilités.'],
      en: ['Mixing character and word n-grams captures the tones and diacritics specific to Fon.',
           '+5.3 macro-F1 points without changing the corpus, from the representation alone.',
           'REST API returning the class, the confidence and the probability split.']
    },
    chart: {
      fr: 'F1 macro sur 13 069 phrases de test', en: 'Macro F1 on 13,069 test sentences', max: 80, unit: '%',
      items: [ { label: 'V1 · vote', labelEn: 'V1 · voting', value: 65.2 }, { label: 'V2 · SVC', value: 66.59 }, { label: 'V3 · hybride', labelEn: 'V3 · hybrid', value: 70.51, best: true } ]
    },
    metrics: [
      { value: 87126, fr: 'phrases fongbé annotées', en: 'annotated Fon sentences' },
      { value: 75.39, decimals: 2, suffix: ' %', fr: 'd’exactitude sur le jeu de test', en: 'test accuracy' }
    ],
    pipeline: {
      fr: ['Fusion de 3 corpus', 'Annotation en 3 classes', 'TF-IDF caractères + mots', 'LinearSVC calibré', 'API et interface web'],
      en: ['Merge of 3 corpora', '3-class annotation', 'Character + word TF-IDF', 'Calibrated LinearSVC', 'API and web interface']
    },
    stack: ['Scikit-learn', 'TF-IDF', 'LinearSVC', 'Flask'],
    links: [{ fr: 'Code source', en: 'Source code', url: 'https://github.com/IFRI-AI-Classes/XoNet' }]
  },
  {
    id: 'rightcom', featured: true, domains: ['llm'], year: '2026',
    skills: ['python', 'rag', 'llm', 'vector', 'fastapi'],
    title: { fr: 'RightCom RAG', en: 'RightCom RAG' },
    kind: { fr: 'Assistant interne · stage', en: 'Internal assistant · internship' },
    role: { fr: 'Stage développeur IA · Rightcom Distribution', en: 'AI developer internship · Rightcom Distribution' },
    summary: {
      fr: 'Un chatbot qui répond en langage naturel à partir des documents internes de l’entreprise (PDF, Word). Chacun ne voit que les documents auxquels son rôle donne accès.',
      en: 'A chatbot that answers in natural language from the company’s internal documents (PDF, Word). Each user only sees the documents their role gives access to.'
    },
    highlights: {
      fr: ['Synchronisation automatique avec Google Drive : un document ajouté est indexé sans action manuelle.',
           'Gestion des rôles (RBAC) appliquée jusqu’à la recherche dans la base vectorielle.',
           'Livré avec spécifications, manuel utilisateur et analyse des risques.'],
      en: ['Automatic Google Drive sync: a new document is indexed with no manual step.',
           'Role-based access control (RBAC) enforced down to the vector search.',
           'Delivered with specifications, a user manual and a risk analysis.']
    },
    pipeline: {
      fr: ['Synchronisation Google Drive', 'Découpage et embeddings Gemini', 'Index ChromaDB', 'Filtrage par rôle', 'Réponse Gemini sourcée'],
      en: ['Google Drive sync', 'Chunking and Gemini embeddings', 'ChromaDB index', 'Role-based filtering', 'Sourced Gemini answer']
    },
    stack: ['FastAPI', 'ChromaDB', 'Gemini 2.5', 'SQLAlchemy', 'Google Drive API'],
    links: [], private: true
  },
  {
    id: 'dataprep', featured: true, domains: ['llm', 'ml'], year: '2026', status: { fr: 'En cours', en: 'In progress' },
    skills: ['python', 'llm', 'pandas', 'fastapi', 'react', 'postgres'],
    title: { fr: 'DataPrep AI Copilot', en: 'DataPrep AI Copilot' },
    kind: { fr: 'Préparation de données assistée', en: 'Assisted data preparation' },
    role: { fr: 'Projet personnel · backend et frontend', en: 'Personal project · backend and frontend' },
    summary: {
      fr: 'On importe un CSV, l’outil calcule les statistiques, repère les problèmes (valeurs manquantes, aberrantes, types) et un LLM écrit le code Pandas qui corrige chacun d’eux.',
      en: 'You upload a CSV, the tool computes the statistics, spots the issues (missing values, outliers, types) and an LLM writes the Pandas code that fixes each one.'
    },
    highlights: {
      fr: ['Le code n’est pas tiré d’un catalogue figé : il est généré selon le contexte métier et le modèle visé.',
           'Après chaque correction, le dataset est rediagnostiqué pour repérer les problèmes résolus en cascade.',
           'On peut discuter avec l’IA pour imposer une contrainte ou demander une explication.'],
      en: ['Code is not picked from a fixed catalogue: it is generated for the business context and target model.',
           'After each fix the dataset is re-diagnosed to catch issues resolved as a side effect.',
           'You can chat with the AI to add a constraint or ask for an explanation.']
    },
    pipeline: {
      fr: ['Import CSV', 'Analyse exploratoire', 'Diagnostic des problèmes', 'Code Pandas généré', 'Exécution contrôlée', 'Nouveau diagnostic'],
      en: ['CSV upload', 'Exploratory analysis', 'Issue diagnosis', 'Generated Pandas code', 'Controlled execution', 'Fresh diagnosis']
    },
    stack: ['FastAPI', 'Pandas', 'Gemini', 'PostgreSQL', 'React 19', 'Recharts'],
    links: [
      { fr: 'Démo', en: 'Demo', url: 'https://dataprep-frontend.vercel.app' },
      { fr: 'Code du frontend', en: 'Frontend code', url: 'https://github.com/MaximusDonald/dataprep-frontend' }
    ]
  },
  {
    id: 'robot', featured: true, domains: ['vision', 'games'], year: '2026', status: { fr: 'Bras à finaliser', en: 'Arm in progress' },
    skills: ['python', 'cv', 'search'],
    title: { fr: 'Bras robotique joueur d’échecs', en: 'Chess-playing robotic arm' },
    kind: { fr: 'Vision et décision temps réel', en: 'Real-time vision and decisions' },
    role: { fr: 'Club IA & IoT, IFRI · responsable de la vision et du moteur d’échecs', en: 'AI & IoT Club, IFRI · led the vision and chess engine modules' },
    summary: {
      fr: 'Une caméra suit l’échiquier, déduit le coup joué par l’humain et choisit la réponse. Le coup part ensuite au bras robotique par liaison série.',
      en: 'A camera watches the board, infers the human’s move and picks the reply. The move is then sent to the robotic arm over a serial link.'
    },
    highlights: {
      fr: ['Les 64 cases sont extraites par homographie après calibration sur plateau vide.',
           'Le coup est déduit en croisant les cases qui changent avec les coups légaux, sans classer chaque pièce.',
           'Bibliothèque d’ouvertures, tables de finales et Stockfish selon la phase de jeu ; LED d’état pour le joueur.'],
      en: ['The 64 squares are extracted by homography after calibrating on an empty board.',
           'The move is inferred by matching changed squares with legal moves, without classifying each piece.',
           'Opening book, endgame tablebases and Stockfish depending on the phase; status LEDs for the player.']
    },
    pipeline: {
      fr: ['Flux caméra stable', 'Homographie 64 cases', 'Différence d’occupation', 'Coup légal retrouvé', 'Ouvertures · Stockfish · finales', 'Envoi UART au bras'],
      en: ['Stable camera feed', '64-square homography', 'Occupancy difference', 'Legal move matched', 'Openings · Stockfish · endgames', 'UART to the arm']
    },
    stack: ['OpenCV', 'YOLO', 'python-chess', 'Stockfish', 'Arduino Braccio'],
    links: [{ fr: 'Code source', en: 'Source code', url: 'https://github.com/IFRI-AI-Classes/Robotic-Arm' }]
  },
  {
    id: 'datatour', domains: ['ml'], year: '2026',
    skills: ['python', 'boosting', 'sklearn', 'pandas', 'graphs'],
    title: { fr: 'Fraude Mobile Money', en: 'Mobile Money fraud' },
    kind: { fr: 'Hackathon DataTour 2026 · 13ᵉ national', en: 'DataTour 2026 hackathon · 13th nationwide' },
    role: { fr: 'Compétition nationale, Bénin', en: 'National competition, Benin' },
    summary: {
      fr: 'Détecter les transactions frauduleuses dans des données Mobile Money réelles, où la fraude est rare. Évaluation en PR-AUC.',
      en: 'Detect fraudulent transactions in real Mobile Money data, where fraud is rare. Scored with PR-AUC.'
    },
    highlights: {
      fr: ['La fraude ne concernait qu’une seule catégorie d’opération : une règle déterministe filtre d’abord, le modèle ne voit que ce segment.',
           'XGBoost (dart, lossguide) combiné à une régression logistique.',
           'Variables temporelles, comportementales et issues du graphe des transactions.'],
      en: ['Fraud only occurred in one operation category: a deterministic gate filters first, the model only sees that segment.',
           'XGBoost (dart, lossguide) combined with a logistic regression.',
           'Temporal and behavioural features plus features from the transaction graph.']
    },
    metrics: [
      { value: 0.356, decimals: 3, fr: 'PR-AUC final', en: 'final PR-AUC' },
      { value: 13, suffix: 'ᵉ', suffixEn: 'th', fr: 'au classement national', en: 'nationwide' }
    ],
    pipeline: {
      fr: ['Transactions brutes', 'Filtre par catégorie', 'Variables temporelles et graphe', 'XGBoost + régression logistique', 'Soumission PR-AUC'],
      en: ['Raw transactions', 'Category gate', 'Temporal and graph features', 'XGBoost + logistic regression', 'PR-AUC submission']
    },
    stack: ['XGBoost', 'Scikit-learn', 'NetworkX', 'Pandas'],
    links: []
  },
  {
    id: 'food', domains: ['ml'], year: '2026',
    skills: ['python', 'boosting', 'sklearn', 'pandas', 'ts', 'mlops'],
    title: { fr: 'Prix des denrées au Bénin', en: 'Food prices in Benin' },
    kind: { fr: 'Prévision et MLOps', en: 'Forecasting and MLOps' },
    role: { fr: 'Projet d’équipe · baselines, réentraînement et interface', en: 'Team project · baselines, retraining and interface' },
    summary: {
      fr: 'Prévoit le prix du maïs, du riz, du gari ou de la tomate sur les marchés béninois à 1, 2 ou 3 mois, à partir des relevés du PAM de 2002 à 2026.',
      en: 'Forecasts the price of maize, rice, gari or tomato in Beninese markets 1, 2 or 3 months ahead, from WFP records spanning 2002–2026.'
    },
    highlights: {
      fr: ['Random Forest et LightGBM comparés à des baselines naïves, saisonnières et SARIMA.',
           'Réentraînement mensuel automatique : un nouveau modèle ne remplace l’ancien que s’il ne dégrade aucun produit de plus de 15 %.',
           'Application Streamlit avec intervalle de confiance et comparaison entre marchés.'],
      en: ['Random Forest and LightGBM benchmarked against naive, seasonal and SARIMA baselines.',
           'Automatic monthly retraining: a new model only replaces the old one if no product degrades by more than 15%.',
           'Streamlit app with confidence bands and market comparison.']
    },
    pipeline: {
      fr: ['Relevés PAM 2002–2026', '14 variables sans fuite', 'RF / LightGBM par horizon', 'Champion contre challenger', 'Application Streamlit'],
      en: ['WFP records 2002–2026', '14 leak-free features', 'RF / LightGBM per horizon', 'Champion vs challenger', 'Streamlit app']
    },
    stack: ['LightGBM', 'Random Forest', 'SARIMA', 'Streamlit'],
    links: [{ fr: 'Code source', en: 'Source code', url: 'https://github.com/Patrickdoch130207/benin-food-price-forecast' }]
  },
  {
    id: 'chess', domains: ['games'], year: '2026',
    skills: ['python', 'pytorch', 'search'],
    title: { fr: 'ChessResNet', en: 'ChessResNet' },
    kind: { fr: 'Moteur d’échecs supervisé', en: 'Supervised chess engine' },
    role: { fr: 'Projet personnel', en: 'Personal project' },
    summary: {
      fr: 'Un réseau convolutif à deux têtes prédit le meilleur coup et l’évaluation d’une position, appris sur des parties Lichess.',
      en: 'A two-headed convolutional network predicts the best move and the evaluation of a position, learned from Lichess games.'
    },
    highlights: {
      fr: ['Environ 7,2 millions de paramètres, 4 672 coups encodés en sortie.',
           'Entraînement en précision mixte FP16 avec AdamW sur GPU.',
           'Interface de jeu en Pygame.'],
      en: ['About 7.2 million parameters, 4,672 encoded output moves.',
           'Mixed-precision FP16 training with AdamW on GPU.',
           'Playable Pygame interface.']
    },
    chart: {
      fr: 'Précision de prédiction du coup', en: 'Move prediction accuracy', max: 100, unit: '%',
      items: [ { label: 'Top-1', value: 48 }, { label: 'Top-5', value: 86.5, best: true } ]
    },
    metrics: [
      { value: 44, suffix: ' M', fr: 'positions d’entraînement', en: 'training positions' }
    ],
    pipeline: {
      fr: ['Parties Lichess', 'Encodage des positions', 'ResNet policy / value', 'Entraînement AMP FP16', 'Interface Pygame'],
      en: ['Lichess games', 'Position encoding', 'ResNet policy / value', 'AMP FP16 training', 'Pygame interface']
    },
    stack: ['PyTorch', 'python-chess', 'Pygame', 'Google Colab'],
    links: [{ fr: 'Notebook', en: 'Notebook', url: 'https://github.com/MaximusDonald/medipass/blob/main/Chess.ipynb' }]
  },
  {
    id: 'pokemon', domains: ['games'], year: '2026',
    skills: ['python', 'search', 'optim'],
    title: { fr: 'Agent Pokémon TCG', en: 'Pokémon TCG agent' },
    kind: { fr: 'Compétition Kaggle', en: 'Kaggle competition' },
    role: { fr: 'Compétition Kaggle · catégories simulation et stratégie', en: 'Kaggle competition · simulation and strategy tracks' },
    summary: {
      fr: 'Un agent qui joue au jeu de cartes Pokémon dans le simulateur officiel : évaluation des menaces, choix des attaques et des retraites, optimisation du deck.',
      en: 'An agent that plays the Pokémon card game in the official simulator: threat assessment, attack and retreat choices, deck optimisation.'
    },
    highlights: {
      fr: ['Poids de la fonction d’évaluation appris par méthode d’entropie croisée (CEM).',
           'Recherche à un coup en s’appuyant sur l’API du simulateur.',
           'Banc d’essai A/B sur 300 à 900 parties avec intervalles de Wilson : une idée n’est gardée que si l’écart est net.'],
      en: ['Evaluation weights learned with the cross-entropy method (CEM).',
           'One-ply search built on the simulator API.',
           'A/B harness over 300–900 games with Wilson intervals: an idea is only kept if the gap is clear.']
    },
    metrics: [
      { value: 900, fr: 'parties max. par test A/B', en: 'games max. per A/B test' }
    ],
    pipeline: {
      fr: ['État de la partie', 'Modèle de menace', 'Recherche à un coup', 'Poids appris par CEM', 'Test A/B + IC de Wilson'],
      en: ['Game state', 'Threat model', 'One-ply search', 'CEM-learned weights', 'A/B test + Wilson CI']
    },
    stack: ['Python', 'Optuna', 'Simulateur C++'],
    links: [], private: true
  },
  {
    id: 'learnquiz', domains: ['llm'], year: '2026',
    skills: ['llm', 'fastapi', 'react', 'postgres'],
    title: { fr: 'LearnQuiz', en: 'LearnQuiz' },
    kind: { fr: 'Plateforme éducative', en: 'Learning platform' },
    role: { fr: 'Projet personnel', en: 'Personal project' },
    summary: {
      fr: 'Transforme un cours en PDF, Markdown ou texte en quiz et en résumé. Un tuteur IA explique les erreurs et répond aux questions sur le cours.',
      en: 'Turns a PDF, Markdown or text course into quizzes and a summary. An AI tutor explains mistakes and answers questions about the course.'
    },
    highlights: {
      fr: ['QCM, vrai/faux et questions ouvertes générés par Gemini.', 'Tableau de bord de progression et connexion Google OAuth.'],
      en: ['MCQ, true/false and open questions generated by Gemini.', 'Progress dashboard and Google OAuth sign-in.']
    },
    pipeline: {
      fr: ['Import du cours', 'Résumé Gemini', 'Génération du quiz', 'Correction et tuteur', 'Suivi de progression'],
      en: ['Course upload', 'Gemini summary', 'Quiz generation', 'Grading and tutor', 'Progress tracking']
    },
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Gemini'],
    links: [
      { fr: 'Démo', en: 'Demo', url: 'https://learnquiz-frontend.onrender.com' },
      { fr: 'Code source', en: 'Source code', url: 'https://github.com/MaximusDonald/LearnQuiz' }
    ]
  },
  {
    id: 'vision', domains: ['llm', 'vision'], year: '2026',
    skills: ['llm', 'cv', 'fastapi'],
    title: { fr: 'Vision Assistant', en: 'Vision Assistant' },
    kind: { fr: 'Assistant multimodal temps réel', en: 'Real-time multimodal assistant' },
    role: { fr: 'Projet personnel', en: 'Personal project' },
    summary: {
      fr: 'Décrit une scène à partir d’une image, répond aux questions sur ce qu’il voit et lit la réponse à voix haute.',
      en: 'Describes a scene from an image, answers questions about what it sees and reads the answer aloud.'
    },
    highlights: {
      fr: ['Streaming par WebSocket avec cache d’images pour limiter les appels à l’API.', 'Synthèse vocale avec Edge-TTS.'],
      en: ['WebSocket streaming with an image cache to limit API calls.', 'Speech synthesis with Edge-TTS.']
    },
    pipeline: {
      fr: ['Image ou flux', 'Cache et déduplication', 'Analyse Gemini Vision', 'Questions sur la scène', 'Réponse vocale'],
      en: ['Image or stream', 'Cache and dedup', 'Gemini Vision analysis', 'Questions about the scene', 'Spoken answer']
    },
    stack: ['FastAPI', 'WebSocket', 'Gemini', 'Edge-TTS'],
    links: [{ fr: 'Code source', en: 'Source code', url: 'https://github.com/MaximusDonald/Vision-assistant-backend' }]
  },
  {
    id: 'mindlens', domains: ['llm', 'vision'], year: '2026',
    skills: ['llm', 'cv', 'fastapi'],
    title: { fr: 'MindLens', en: 'MindLens' },
    kind: { fr: 'Analyse multimodale structurée', en: 'Structured multimodal analysis' },
    role: { fr: 'Projet personnel', en: 'Personal project' },
    summary: {
      fr: 'Analyse une photo d’infrastructure, un graphique ou un document et rend un raisonnement en quatre temps : observation, analyse, déduction, recommandations.',
      en: 'Analyses a photo of infrastructure, a chart or a document and returns four-step reasoning: observation, analysis, inference, recommendations.'
    },
    highlights: {
      fr: ['Sortie JSON validée pour un affichage fiable.', 'API FastAPI asynchrone, réponse en moins de 4 secondes.'],
      en: ['Validated JSON output for reliable rendering.', 'Async FastAPI API, answers in under 4 seconds.']
    },
    pipeline: {
      fr: ['Image ou document', 'Prompt structuré', 'Gemini multimodal', 'Validation JSON', 'Rapport lisible'],
      en: ['Image or document', 'Structured prompt', 'Multimodal Gemini', 'JSON validation', 'Readable report']
    },
    stack: ['FastAPI', 'Gemini', 'Pydantic'],
    links: [{ fr: 'Code source', en: 'Source code', url: 'https://github.com/MaximusDonald/mindlens-backend' }]
  },
  {
    id: 'civil', domains: ['vision'], year: '2026',
    skills: ['llm', 'cv', 'react'],
    title: { fr: 'CivilEstimateur', en: 'CivilEstimateur' },
    kind: { fr: 'Lecture de plans pour le BTP', en: 'Floor-plan reading for construction' },
    role: { fr: 'Projet d’équipe · lecture des plans par modèle de vision', en: 'Team project · floor-plan reading with a vision model' },
    summary: {
      fr: 'Estime les quantités et le devis du gros œuvre d’une maison au Bénin. Un modèle de vision lit le plan soumis et préremplit les dimensions, que l’utilisateur confirme.',
      en: 'Estimates the structural quantities and cost of a house in Benin. A vision model reads the submitted plan and pre-fills the dimensions for the user to confirm.'
    },
    highlights: {
      fr: ['L’outil recommande et alerte, il ne décide jamais à la place de l’utilisateur.', 'Pipeline de lecture découpé par vue pour réduire les erreurs de cotes.'],
      en: ['The tool recommends and warns, it never decides for the user.', 'Plan-reading pipeline split by view to reduce dimension errors.']
    },
    pipeline: {
      fr: ['Plan soumis', 'Découpage par vue', 'Lecture des cotes par vision', 'Confirmation utilisateur', 'Métré et devis'],
      en: ['Submitted plan', 'Split by view', 'Dimension reading by vision', 'User confirmation', 'Quantities and estimate']
    },
    stack: ['Claude Vision', 'React', 'Express'],
    links: [{ fr: 'Code source', en: 'Source code', url: 'https://github.com/eudes225-01/civilestimateurF' }]
  }
];

window.TIMELINE = [
  {
    date: { fr: 'Novembre 2026', en: 'November 2026' }, tag: { fr: 'Projet', en: 'Project' },
    title: { fr: 'ECO-Compliance Engine', en: 'ECO-Compliance Engine' },
    text: { fr: 'Moteur d’audit juridique par RAG, déployé avec ~640 articles de loi indexés.', en: 'RAG legal audit engine, deployed with ~640 indexed law articles.' },
    project: 'ece'
  },
  {
    date: { fr: 'Juillet – Août 2026', en: 'July – August 2026' }, tag: { fr: 'Kaggle', en: 'Kaggle' },
    title: { fr: 'Pokémon TCG AI Battle Challenge', en: 'Pokémon TCG AI Battle Challenge' },
    text: { fr: 'Agent de jeu évalué par tests A/B sur des centaines de parties.', en: 'Game agent evaluated through A/B tests over hundreds of games.' },
    project: 'pokemon'
  },
  {
    date: { fr: '22 juin – 21 juillet 2026', en: 'June 22 – July 21, 2026' }, tag: { fr: 'Stage', en: 'Internship' },
    title: { fr: 'Développeur IA · Rightcom Distribution', en: 'AI developer · Rightcom Distribution' },
    text: { fr: 'Conception d’un chatbot sur mesure pour automatiser l’interaction client et les requêtes internes, à partir des documents de l’entreprise.', en: 'Built a custom chatbot to automate customer interaction and internal requests from the company’s documents.' },
    project: 'rightcom'
  },
  {
    date: { fr: 'Juin – Juillet 2026', en: 'June – July 2026' }, tag: { fr: 'Club IA & IoT', en: 'AI & IoT Club' },
    title: { fr: 'Bras robotique joueur d’échecs', en: 'Chess-playing robotic arm' },
    text: { fr: 'Module de vision et moteur d’échecs pour le robot du club.', en: 'Vision module and chess engine for the club’s robot.' },
    project: 'robot'
  },
  {
    date: { fr: 'Mai – Juin 2026', en: 'May – June 2026' }, tag: { fr: '13ᵉ national', en: '13th nationwide' },
    title: { fr: 'Hackathon DataTour 2026', en: 'DataTour 2026 hackathon' },
    text: { fr: 'Détection de fraude Mobile Money, PR-AUC de 0,35597545.', en: 'Mobile Money fraud detection, PR-AUC of 0.35597545.' },
    project: 'datatour'
  },
  {
    date: { fr: '2024 – aujourd’hui', en: '2024 – present' }, tag: { fr: 'Formation', en: 'Education' },
    title: { fr: 'Licence Informatique, option IA · IFRI', en: 'BSc Computer Science, AI track · IFRI' },
    text: { fr: 'Institut de Formation et de Recherche en Informatique, Université d’Abomey-Calavi.', en: 'Institut de Formation et de Recherche en Informatique, University of Abomey-Calavi.' }
  }
];

window.COMMUNITY = [
  { title: { fr: 'NASA Space Apps Challenge', en: 'NASA Space Apps Challenge' },
    text: { fr: 'Avec Sirius Space Association : démo et pitch d’un moteur de recherche sur la biologie spatiale.', en: 'With Sirius Space Association: demo and pitch of a space-biology search engine.' } },
  { title: { fr: 'Build with AI 2026', en: 'Build with AI 2026' },
    text: { fr: 'Ateliers Google Developer Groups sur Gemini et les outils d’IA de Google.', en: 'Google Developer Groups workshops on Gemini and Google’s AI tools.' } },
  { title: { fr: 'Club IA & IoT · IFRI', en: 'AI & IoT Club · IFRI' },
    text: { fr: 'Projets d’équipe en robotique et en traitement des langues béninoises.', en: 'Team projects in robotics and Beninese language processing.' } }
];
