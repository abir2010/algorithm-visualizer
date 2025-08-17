import { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en')

  const translations = {
    en: {
      // Header
      title: 'Algorithm Visualizer',
      subtitle: 'Interactive Learning Platform',
      realTimeVisualization: 'Real-time Visualization',
      
      // Main heading
      learnAlgorithmsVisually: 'Learn Algorithms Visually',
      description: 'Understand how algorithms work through interactive visualizations. Watch step-by-step execution of sorting, searching, tree, and graph algorithms.',
      
      // Categories
      sortingAlgorithms: 'Sorting Algorithms',
      sortingDescription: 'Visualize how different sorting algorithms organize data',
      searchingAlgorithms: 'Searching Algorithms', 
      searchingDescription: 'See how algorithms find elements in data structures',
      treeAlgorithms: 'Tree Algorithms',
      treeDescription: 'Explore tree traversal and manipulation algorithms',
      graphAlgorithms: 'Graph Algorithms',
      graphDescription: 'Understand graph traversal and pathfinding algorithms',
      
      // Controls
      algorithm: 'Algorithm',
      simulationMode: 'Simulation Mode',
      autoPlay: 'Auto Play',
      manualStep: 'Manual Step',
      speed: 'Speed',
      arraySize: 'Array Size',
      targetValue: 'Target Value',
      enterTarget: 'Enter target',
      
      // Buttons
      start: 'Start',
      pause: 'Pause',
      prepareSteps: 'Prepare Steps',
      nextStep: 'Next Step',
      previous: 'Previous',
      reset: 'Reset',
      shuffle: 'Shuffle',
      search: 'Search',
      
      // Algorithm names
      bubbleSort: 'Bubble Sort',
      quickSort: 'Quick Sort',
      mergeSort: 'Merge Sort',
      heapSort: 'Heap Sort',
      insertionSort: 'Insertion Sort',
      selectionSort: 'Selection Sort',
      radixSort: 'Radix Sort',
      countingSort: 'Counting Sort',
      bucketSort: 'Bucket Sort',
      linearSearch: 'Linear Search',
      binarySearch: 'Binary Search',
      jumpSearch: 'Jump Search',
      
      // Status
      ready: 'Ready',
      running: 'Running',
      completed: 'Completed',
      step: 'Step',
      progress: 'Progress',
      steps: 'steps',
      
      // Legend
      unsorted: 'Unsorted',
      comparing: 'Comparing',
      sorted: 'Sorted',
      visited: 'Visited',
      current: 'Current',
      found: 'Found',
      
      // Code section
      algorithmImplementation: 'Algorithm Implementation',
      copy: 'Copy',
      copied: 'Copied!',
      
      // Languages
      python: 'Python',
      javascript: 'JavaScript',
      java: 'Java',
      cpp: 'C++',
      
      // Footer
      builtWith: 'Built with React, Tailwind CSS, and shadcn/ui',
      interactiveLearning: 'Interactive Algorithm Learning'
    },
    bn: {
      // Header
      title: 'অ্যালগোরিদম ভিজুয়ালাইজার',
      subtitle: 'ইন্টারঅ্যাক্টিভ শিক্ষা প্ল্যাটফর্ম',
      realTimeVisualization: 'রিয়েল-টাইম ভিজুয়ালাইজেশন',
      
      // Main heading
      learnAlgorithmsVisually: 'ভিজুয়ালি অ্যালগোরিদম শিখুন',
      description: 'ইন্টারঅ্যাক্টিভ ভিজুয়ালাইজেশনের মাধ্যমে অ্যালগোরিদম কীভাবে কাজ করে তা বুঝুন। সর্টিং, সার্চিং, ট্রি এবং গ্রাফ অ্যালগোরিদমের ধাপে ধাপে এক্সিকিউশন দেখুন।',
      
      // Categories
      sortingAlgorithms: 'সর্টিং অ্যালগোরিদম',
      sortingDescription: 'বিভিন্ন সর্টিং অ্যালগোরিদম কীভাবে ডেটা সাজায় তা দেখুন',
      searchingAlgorithms: 'সার্চিং অ্যালগোরিদম',
      searchingDescription: 'অ্যালগোরিদম কীভাবে ডেটা স্ট্রাকচারে উপাদান খুঁজে পায় তা দেখুন',
      treeAlgorithms: 'ট্রি অ্যালগোরিদম',
      treeDescription: 'ট্রি ট্রাভার্সাল এবং ম্যানিপুলেশন অ্যালগোরিদম অন্বেষণ করুন',
      graphAlgorithms: 'গ্রাফ অ্যালগোরিদম',
      graphDescription: 'গ্রাফ ট্রাভার্সাল এবং পাথফাইন্ডিং অ্যালগোরিদম বুঝুন',
      
      // Controls
      algorithm: 'অ্যালগোরিদম',
      simulationMode: 'সিমুলেশন মোড',
      autoPlay: 'অটো প্লে',
      manualStep: 'ম্যানুয়াল স্টেপ',
      speed: 'গতি',
      arraySize: 'অ্যারে সাইজ',
      targetValue: 'টার্গেট ভ্যালু',
      enterTarget: 'টার্গেট লিখুন',
      
      // Buttons
      start: 'শুরু',
      pause: 'পজ',
      prepareSteps: 'স্টেপ প্রস্তুত করুন',
      nextStep: 'পরবর্তী স্টেপ',
      previous: 'পূর্ববর্তী',
      reset: 'রিসেট',
      shuffle: 'শাফল',
      search: 'সার্চ',
      
      // Algorithm names
      bubbleSort: 'বাবল সর্ট',
      quickSort: 'কুইক সর্ট',
      mergeSort: 'মার্জ সর্ট',
      heapSort: 'হিপ সর্ট',
      insertionSort: 'ইনসার্শন সর্ট',
      selectionSort: 'সিলেকশন সর্ট',
      radixSort: 'রেডিক্স সর্ট',
      countingSort: 'কাউন্টিং সর্ট',
      bucketSort: 'বাকেট সর্ট',
      linearSearch: 'লিনিয়ার সার্চ',
      binarySearch: 'বাইনারি সার্চ',
      jumpSearch: 'জাম্প সার্চ',
      
      // Status
      ready: 'প্রস্তুত',
      running: 'চলছে',
      completed: 'সম্পন্ন',
      step: 'স্টেপ',
      progress: 'অগ্রগতি',
      steps: 'স্টেপ',
      
      // Legend
      unsorted: 'অসাজানো',
      comparing: 'তুলনা করা হচ্ছে',
      sorted: 'সাজানো',
      visited: 'পরিদর্শিত',
      current: 'বর্তমান',
      found: 'পাওয়া গেছে',
      
      // Code section
      algorithmImplementation: 'অ্যালগোরিদম ইমপ্লিমেন্টেশন',
      copy: 'কপি',
      copied: 'কপি হয়েছে!',
      
      // Languages
      python: 'পাইথন',
      javascript: 'জাভাস্ক্রিপ্ট',
      java: 'জাভা',
      cpp: 'সি++',
      
      // Footer
      builtWith: 'React, Tailwind CSS, এবং shadcn/ui দিয়ে তৈরি',
      interactiveLearning: 'ইন্টারঅ্যাক্টিভ অ্যালগোরিদম শিক্ষা'
    }
  }

  const t = (key) => {
    return translations[language][key] || key
  }

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage)
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageContext

