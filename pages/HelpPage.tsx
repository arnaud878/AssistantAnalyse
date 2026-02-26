import React from 'react';
import { Link } from 'react-router-dom';
import appConfig from '../config/app.config';

interface HelpPageProps {
  theme: 'light' | 'dark';
}

const HelpPage: React.FC<HelpPageProps> = ({ theme }) => {
  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === "dark"
        ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white"
        : "bg-gradient-to-br from-gray-50 via-white to-gray-50 text-gray-900"
    }`}>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className={`text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${
            theme === 'dark'
              ? appConfig.branding.primaryColor.dark
              : appConfig.branding.primaryColor.light
          }`}>
            📚 Guide d'Utilisation
          </h1>
          <Link
            to="/"
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white'
                : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white'
            }`}
          >
            ← Retour à l'application
          </Link>
        </div>

        {/* Content */}
        <div className={`rounded-3xl p-8 backdrop-blur-xl border ${
          theme === 'dark'
            ? 'bg-gray-900/40 border-gray-700/30'
            : 'bg-white/60 border-gray-200/50'
        }`}>
          
          {/* Introduction */}
          <section className="mb-10">
            <h2 className={`text-base font-bold mb-4 ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}>
              🎯 Bienvenue dans {appConfig.name}
            </h2>
            <p className={`text-sm leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {appConfig.name} est une application d'analyse de données intelligente propulsée par l'IA.
              Elle vous permet d'interagir avec vos données en langage naturel et d'obtenir des analyses
              détaillées avec des illustrations sous forme de graphiques et tableaux selon les données disponibles.
            </p>
          </section>

          {/* Fonctionnalités principales */}
          <section className="mb-10">
            <h2 className={`text-base font-bold mb-6 ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}>
              ✨ Fonctionnalités Principales
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Analyse Intelligente */}
              <div className={`p-6 rounded-2xl border ${
                theme === 'dark'
                  ? 'bg-gray-800/50 border-gray-700/50'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🤖</span>
                  <h3 className={`text-sm font-bold ${
                    theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                    Analyse Intelligente
                  </h3>
                </div>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Posez vos questions en langage naturel et obtenez des analyses détaillées de vos données.
                  L'IA comprend le contexte et fournit des réponses pertinentes.
                </p>
              </div>

              {/* Visualisations */}
              <div className={`p-6 rounded-2xl border ${
                theme === 'dark'
                  ? 'bg-gray-800/50 border-gray-700/50'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">📊</span>
                  <h3 className={`text-sm font-bold ${
                    theme === 'dark' ? 'text-green-400' : 'text-green-600'
                  }`}>
                    Graphiques & Tableaux
                  </h3>
                </div>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Visualisez vos données avec des graphiques interactifs et des tableaux formatés.
                  Les illustrations s'adaptent automatiquement au type de données.
                </p>
              </div>

              {/* Conversation Contextuelle */}
              <div className={`p-6 rounded-2xl border ${
                theme === 'dark'
                  ? 'bg-gray-800/50 border-gray-700/50'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">💬</span>
                  <h3 className={`text-sm font-bold ${
                    theme === 'dark' ? 'text-purple-400' : 'text-purple-600'
                  }`}>
                    Conversation Contextuelle
                  </h3>
                </div>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  L'assistant se souvient de toute la conversation et peut faire référence
                  aux échanges précédents pour des analyses plus approfondies.
                </p>
              </div>

              {/* Intégration Webhook */}
              <div className={`p-6 rounded-2xl border ${
                theme === 'dark'
                  ? 'bg-gray-800/50 border-gray-700/50'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🔗</span>
                  <h3 className={`text-sm font-bold ${
                    theme === 'dark' ? 'text-orange-400' : 'text-orange-600'
                  }`}>
                    Intégration Flexible
                  </h3>
                </div>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Connectez l'application à vos sources de données via webhook.
                  Configuration simple et sécurisée avec authentification personnalisée.
                </p>
              </div>
            </div>
          </section>

          {/* Guide d'utilisation étape par étape */}
          <section className="mb-10">
            <h2 className={`text-base font-bold mb-6 ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}>
              🚀 Comment Utiliser l'Application
            </h2>

            {/* Étape 1 */}
            <div className="mb-6">
              <h3 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${
                theme === 'dark' ? 'text-green-400' : 'text-green-600'
              }`}>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500 text-white text-xs font-bold">1</span>
                Démarrer une Conversation
              </h3>
              <p className={`ml-10 text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Cliquez sur <strong>"Nouvelle conversation"</strong> dans la barre latérale pour commencer.
                Chaque conversation est sauvegardée automatiquement et peut être reprise à tout moment.
              </p>
            </div>

            {/* Étape 2 */}
            <div className="mb-6">
              <h3 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${
                theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
              }`}>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white text-xs font-bold">2</span>
                Poser des Questions
              </h3>
              <div className={`ml-10 space-y-3 text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                <p>Tapez vos questions en langage naturel dans la zone de texte. L'assistant comprend des requêtes variées :</p>
                <ul className="list-disc ml-6 space-y-1">
                  <li><strong>Analyses statistiques :</strong> "Quelle est la moyenne des ventes ?"</li>
                  <li><strong>Visualisations :</strong> "Montre-moi un graphique des tendances"</li>
                  <li><strong>Comparaisons :</strong> "Compare les performances de cette année vs l'année dernière"</li>
                  <li><strong>Prédictions :</strong> "Quelles sont les prévisions pour le prochain trimestre ?"</li>
                  <li><strong>Résumés :</strong> "Résume les points clés de ces données"</li>
                </ul>
              </div>
            </div>

            {/* Étape 3 */}
            <div className="mb-6">
              <h3 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${
                theme === 'dark' ? 'text-purple-400' : 'text-purple-600'
              }`}>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500 text-white text-xs font-bold">3</span>
                Interpréter les Résultats
              </h3>
              <div className={`ml-10 space-y-3 text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                <p>Les réponses sont présentées de manière claire et structurée :</p>
                <ul className="list-disc ml-6 space-y-1">
                  <li><strong>Graphiques interactifs :</strong> Visualisations dynamiques des données</li>
                  <li><strong>Tableaux formatés :</strong> Données organisées et faciles à lire</li>
                  <li><strong>Explications détaillées :</strong> Contexte et insights sur les résultats</li>
                  <li><strong>Recommandations :</strong> Suggestions basées sur l'analyse</li>
                </ul>
              </div>
            </div>

            {/* Étape 4 */}
            <div className="mb-6">
              <h3 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${
                theme === 'dark' ? 'text-orange-400' : 'text-orange-600'
              }`}>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-500 text-white text-xs font-bold">4</span>
                Gérer l'Historique
              </h3>
              <div className={`ml-10 space-y-3 text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                <p>Toutes vos conversations sont sauvegardées localement :</p>
                <ul className="list-disc ml-6 space-y-1">
                  <li>Accédez à l'historique via la barre latérale gauche</li>
                  <li>Cliquez sur une conversation pour la reprendre</li>
                  <li>Supprimez les conversations avec l'icône 🗑️</li>
                  <li>Exportez les résultats en PDF avec le bouton d'export</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Configuration */}
          <section className="mb-10">
            <h2 className={`text-base font-bold mb-6 ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}>
              ⚙️ Configuration
            </h2>

            <div className={`p-6 rounded-2xl border ${
              theme === 'dark'
                ? 'bg-gray-800/50 border-gray-700/50'
                : 'bg-gray-50 border-gray-200'
            }`}>
              <p className={`mb-4 text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                L'application peut être configurée pour s'adapter à différents cas d'usage :
              </p>

              <ul className={`space-y-3 ml-6 text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <div>
                    <strong>Source de données :</strong> Connectez l'application à votre source de données via webhook.
                    Configurez l'URL et les headers d'authentification dans les paramètres (icône ⚙️).
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <div>
                    <strong>Personnalisation :</strong> L'application est réutilisable pour différents cas d'analyse.
                    Changez simplement le webhook pour adapter l'application à vos besoins spécifiques.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 font-bold">•</span>
                  <div>
                    <strong>Thème :</strong> Basculez entre le mode clair et sombre selon vos préférences
                    avec l'icône 🌓 en haut à droite.
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Astuces */}
          <section className="mb-10">
            <h2 className={`text-base font-bold mb-6 ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}>
              💡 Astuces et Conseils
            </h2>

            <div className="space-y-4">
              <div className={`p-4 rounded-xl border-l-4 ${
                theme === 'dark'
                  ? 'bg-blue-900/20 border-blue-500'
                  : 'bg-blue-50 border-blue-500'
              }`}>
                <p className={`font-semibold mb-1 text-xs ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
                  📝 Soyez précis dans vos questions
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Plus votre question est claire et détaillée, meilleure sera la réponse de l'assistant.
                </p>
              </div>

              <div className={`p-4 rounded-xl border-l-4 ${
                theme === 'dark'
                  ? 'bg-green-900/20 border-green-500'
                  : 'bg-green-50 border-green-500'
              }`}>
                <p className={`font-semibold mb-1 text-xs ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
                  🔄 Contexte conservé
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  L'assistant se souvient de toute la conversation. Vous pouvez faire référence à des questions précédentes.
                </p>
              </div>

              <div className={`p-4 rounded-xl border-l-4 ${
                theme === 'dark'
                  ? 'bg-purple-900/20 border-purple-500'
                  : 'bg-purple-50 border-purple-500'
              }`}>
                <p className={`font-semibold mb-1 text-xs ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`}>
                  🎨 Formatage automatique
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Les réponses sont automatiquement formatées en HTML élégant avec tableaux, listes et mise en forme.
                </p>
              </div>

              <div className={`p-4 rounded-xl border-l-4 ${
                theme === 'dark'
                  ? 'bg-orange-900/20 border-orange-500'
                  : 'bg-orange-50 border-orange-500'
              }`}>
                <p className={`font-semibold mb-1 text-xs ${theme === 'dark' ? 'text-orange-400' : 'text-orange-600'}`}>
                  🔐 Sécurité
                </p>
                <p className={`text-xs ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Vos données sont traitées de manière sécurisée. Les conversations sont stockées localement dans votre navigateur.
                </p>
              </div>
            </div>
          </section>

          {/* Support */}
          <section>
            <h2 className={`text-base font-bold mb-6 ${
              theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
            }`}>
              🆘 Besoin d'Aide ?
            </h2>

            <div className={`p-6 rounded-2xl border text-center ${
              theme === 'dark'
                ? 'bg-gray-800/50 border-gray-700/50'
                : 'bg-gray-50 border-gray-200'
            }`}>
              <p className={`text-sm mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                Si vous rencontrez des problèmes ou avez des questions, n'hésitez pas à nous contacter.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={appConfig.links.documentation}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-blue-600 hover:bg-blue-500 text-white'
                      : 'bg-blue-500 hover:bg-blue-400 text-white'
                  }`}
                >
                  📖 Documentation
                </a>
                <a
                  href={appConfig.links.support}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-green-600 hover:bg-green-500 text-white'
                      : 'bg-green-500 hover:bg-green-400 text-white'
                  }`}
                >
                  💬 Support
                </a>
                <a
                  href={appConfig.links.github}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-gray-700 hover:bg-gray-600 text-white'
                      : 'bg-gray-600 hover:bg-gray-500 text-white'
                  }`}
                >
                  🐙 GitHub
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className={`mt-8 text-center ${theme === 'dark' ? 'text-gray-500' : 'text-gray-600'}`}>
          <p>Version {appConfig.version} • {appConfig.subtitle}</p>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;

