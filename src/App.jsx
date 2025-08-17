import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Play, Pause, RotateCcw, Settings, Zap, BarChart3, GitBranch, Network } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import SortingVisualizer from './components/SortingVisualizer.jsx'
import SearchingVisualizer from './components/SearchingVisualizer.jsx'
import TreeVisualizer from './components/TreeVisualizer.jsx'
import GraphVisualizer from './components/GraphVisualizer.jsx'
import LanguageSwitcher from './components/LanguageSwitcher.jsx'
import { LanguageProvider, useLanguage } from './contexts/LanguageContext.jsx'
import './App.css'

function AppContent() {
  const [activeTab, setActiveTab] = useState('sorting')
  const { t } = useLanguage()

  const algorithmCategories = [
    {
      id: 'sorting',
      title: t('sortingAlgorithms'),
      description: t('sortingDescription'),
      icon: BarChart3,
      color: 'bg-blue-500',
      algorithms: [t('bubbleSort'), t('quickSort'), t('mergeSort'), t('heapSort')]
    },
    {
      id: 'searching',
      title: t('searchingAlgorithms'),
      description: t('searchingDescription'),
      icon: Zap,
      color: 'bg-green-500',
      algorithms: [t('linearSearch'), t('binarySearch'), t('jumpSearch')]
    },
    {
      id: 'trees',
      title: t('treeAlgorithms'),
      description: t('treeDescription'),
      icon: GitBranch,
      color: 'bg-purple-500',
      algorithms: ['DFS', 'BFS', 'BST Operations', 'AVL Tree']
    },
    {
      id: 'graphs',
      title: t('graphAlgorithms'),
      description: t('graphDescription'),
      icon: Network,
      color: 'bg-orange-500',
      algorithms: ['DFS', 'BFS', 'Dijkstra', 'A* Search']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {t('title')}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">{t('subtitle')}</p>
              </div>
            </motion.div>
            
            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <Badge variant="secondary" className="hidden sm:flex">
                <Zap className="w-3 h-3 mr-1" />
                {t('realTimeVisualization')}
              </Badge>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-slate-900 via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-slate-100 dark:via-blue-400 dark:to-purple-400">
            {t('learnAlgorithmsVisually')}
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-8">
            {t('description')}
          </p>
        </motion.section>

        {/* Algorithm Categories Overview */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {algorithmCategories.map((category, index) => {
            const IconComponent = category.icon
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="cursor-pointer"
                onClick={() => setActiveTab(category.id)}
              >
                <Card className={`h-full transition-all duration-300 hover:shadow-xl border-2 ${
                  activeTab === category.id 
                    ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                    : 'border-transparent hover:border-slate-300'
                }`}>
                  <CardHeader className="text-center">
                    <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                    <CardDescription className="text-sm">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1">
                      {category.algorithms.slice(0, 3).map((algo) => (
                        <Badge key={algo} variant="outline" className="text-xs">
                          {algo}
                        </Badge>
                      ))}
                      {category.algorithms.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{category.algorithms.length - 3}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </motion.section>

        {/* Algorithm Visualizers */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="w-full">
            {/* Tab Navigation */}
            <div className="grid w-full grid-cols-4 mb-8 bg-muted p-1 rounded-lg">
              {algorithmCategories.map((category) => {
                const IconComponent = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveTab(category.id)}
                    className={`flex items-center justify-center space-x-2 px-4 py-2 rounded-md transition-all duration-200 ${
                      activeTab === category.id
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="hidden sm:inline">{category.title.split(' ')[0]}</span>
                  </button>
                )
              })}
            </div>

            {/* Tab Content */}
            <div className="mt-0">
              {activeTab === 'sorting' && <SortingVisualizer />}
              {activeTab === 'searching' && <SearchingVisualizer />}
              {activeTab === 'trees' && <TreeVisualizer />}
              {activeTab === 'graphs' && <GraphVisualizer />}
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-lg border-t border-slate-200 dark:border-slate-700 mt-16">
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-slate-600 dark:text-slate-400">
            {t('builtWith')} • {t('interactiveLearning')}
          </p>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App

