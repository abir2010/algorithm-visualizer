import { useState, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Slider } from '@/components/ui/slider.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Play, Pause, RotateCcw, Search, Target, Shuffle, SkipForward, SkipBack } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import CodeDisplay from './CodeDisplay.jsx'

const SearchingVisualizer = () => {
  const [array, setArray] = useState([])
  const [isPlaying, setIsPlaying] = useState(false)
  const [algorithm, setAlgorithm] = useState('linear')
  const [speed, setSpeed] = useState([50])
  const [arraySize, setArraySize] = useState([20])
  const [target, setTarget] = useState('')
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [foundIndex, setFoundIndex] = useState(-1)
  const [searchRange, setSearchRange] = useState({ left: -1, right: -1 })
  const [visitedIndices, setVisitedIndices] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const [totalSteps, setTotalSteps] = useState(0)
  const [searchResult, setSearchResult] = useState(null)
  
  // New state variables for enhanced features
  const [stepDescription, setStepDescription] = useState('')
  const [simulationMode, setSimulationMode] = useState('auto')
  const [animations, setAnimations] = useState([])
  const [canGoNext, setCanGoNext] = useState(false)
  const [canGoPrev, setCanGoPrev] = useState(false)

  const algorithms = {
    linear: { 
      name: 'Linear Search', 
      complexity: 'O(n)', 
      description: 'Searches through array elements one by one from start to end',
      requiresSorted: false
    },
    binary: { 
      name: 'Binary Search', 
      complexity: 'O(log n)', 
      description: 'Divides sorted array in half repeatedly to find target',
      requiresSorted: true
    },
    jump: { 
      name: 'Jump Search', 
      complexity: 'O(√n)', 
      description: 'Jumps ahead by fixed steps, then linear search in block',
      requiresSorted: true
    },
    interpolation: { 
      name: 'Interpolation Search', 
      complexity: 'O(log log n)', 
      description: 'Estimates position based on value distribution',
      requiresSorted: true
    },
    exponential: {
      name: 'Exponential Search',
      complexity: 'O(log n)',
      description: 'Finds range where element exists, then binary search',
      requiresSorted: true
    },
    ternary: {
      name: 'Ternary Search',
      complexity: 'O(log₃ n)',
      description: 'Divides array into three parts instead of two',
      requiresSorted: true
    },
    fibonacci: {
      name: 'Fibonacci Search',
      complexity: 'O(log n)',
      description: 'Uses Fibonacci numbers to divide the array',
      requiresSorted: true
    }
  }

  // Generate array (sorted or unsorted based on algorithm)
  const generateArray = useCallback(() => {
    const needsSorted = algorithms[algorithm]?.requiresSorted
    let newArray
    
    if (needsSorted) {
      // Generate sorted array
      newArray = Array.from({ length: arraySize[0] }, (_, i) => (i + 1) * 5)
    } else {
      // Generate random array
      newArray = Array.from({ length: arraySize[0] }, () => 
        Math.floor(Math.random() * 100) + 1
      )
    }
    
    setArray(newArray)
    setCurrentIndex(-1)
    setFoundIndex(-1)
    setSearchRange({ left: -1, right: -1 })
    setVisitedIndices([])
    setCurrentStep(0)
    setTotalSteps(0)
    setSearchResult(null)
    setIsPlaying(false)
    
    // Set a random target from the array
    if (newArray.length > 0) {
      const randomIndex = Math.floor(Math.random() * newArray.length)
      setTarget(newArray[randomIndex].toString())
    }
  }, [arraySize, algorithm])

  // Initialize array on component mount and algorithm change
  useEffect(() => {
    generateArray()
  }, [generateArray])

  // Linear Search Algorithm with step descriptions
  const linearSearch = async (arr, targetValue) => {
    const animations = []
    
    animations.push({
      type: 'start',
      description: `Starting Linear Search for target value ${targetValue} in array of ${arr.length} elements`
    })
    
    for (let i = 0; i < arr.length; i++) {
      animations.push({
        type: 'visit',
        index: i,
        found: arr[i] === targetValue,
        description: `Step ${i + 1}: Checking element at position ${i} (value: ${arr[i]})`
      })
      
      if (arr[i] === targetValue) {
        animations.push({
          type: 'found',
          index: i,
          description: `Found! Target value ${targetValue} found at position ${i}`
        })
        break
      } else {
        animations.push({
          type: 'compare',
          index: i,
          description: `${arr[i]} ≠ ${targetValue}. Continue searching...`
        })
      }
    }
    
    if (!animations.some(anim => anim.type === 'found')) {
      animations.push({
        type: 'not_found',
        description: `Search completed. Target value ${targetValue} not found in the array`
      })
    }
    
    return animations
  }

  // Binary Search Algorithm with step descriptions
  const binarySearch = async (arr, targetValue) => {
    const animations = []
    let left = 0
    let right = arr.length - 1
    let step = 1
    
    animations.push({
      type: 'start',
      description: `Starting Binary Search for target value ${targetValue} in sorted array`
    })
    
    while (left <= right) {
      animations.push({
        type: 'range',
        left: left,
        right: right,
        description: `Step ${step}: Searching in range [${left}, ${right}]`
      })
      
      const mid = Math.floor((left + right) / 2)
      
      animations.push({
        type: 'visit',
        index: mid,
        found: false,
        description: `Step ${step}: Checking middle element at position ${mid} (value: ${arr[mid]})`
      })
      
      if (arr[mid] === targetValue) {
        animations.push({
          type: 'found',
          index: mid,
          description: `Found! Target value ${targetValue} found at position ${mid}`
        })
        break
      } else if (arr[mid] < targetValue) {
        animations.push({
          type: 'compare',
          index: mid,
          description: `${arr[mid]} < ${targetValue}. Target is in right half. Searching right...`
        })
        left = mid + 1
      } else {
        animations.push({
          type: 'compare',
          index: mid,
          description: `${arr[mid]} > ${targetValue}. Target is in left half. Searching left...`
        })
        right = mid - 1
      }
      step++
    }
    
    if (!animations.some(anim => anim.type === 'found')) {
      animations.push({
        type: 'not_found',
        description: `Search completed. Target value ${targetValue} not found in the array`
      })
    }
    
    return animations
  }

  // Jump Search Algorithm with step descriptions
  const jumpSearch = async (arr, targetValue) => {
    const animations = []
    const n = arr.length
    let step = Math.floor(Math.sqrt(n))
    let prev = 0
    let jumpStep = 1
    
    animations.push({
      type: 'start',
      description: `Starting Jump Search for target value ${targetValue}. Jump size: ${step}`
    })
    
    // Jump search phase
    while (arr[Math.min(step, n) - 1] < targetValue) {
      animations.push({
        type: 'visit',
        index: Math.min(step, n) - 1,
        found: false,
        description: `Jump ${jumpStep}: Checking position ${Math.min(step, n) - 1} (value: ${arr[Math.min(step, n) - 1]}). ${arr[Math.min(step, n) - 1]} < ${targetValue}, continue jumping...`
      })
      
      prev = step
      step += Math.floor(Math.sqrt(n))
      jumpStep++
      
      if (prev >= n) break
    }
    
    animations.push({
      type: 'range',
      left: prev,
      right: Math.min(step, n) - 1,
      description: `Jump phase complete. Target should be in range [${prev}, ${Math.min(step, n) - 1}]. Starting linear search...`
    })
    
    // Linear search phase
    for (let i = prev; i < Math.min(step, n); i++) {
      animations.push({
        type: 'visit',
        index: i,
        found: arr[i] === targetValue,
        description: `Linear search step ${i - prev + 1}: Checking position ${i} (value: ${arr[i]})`
      })
      
      if (arr[i] === targetValue) {
        animations.push({
          type: 'found',
          index: i,
          description: `Found! Target value ${targetValue} found at position ${i}`
        })
        break
      }
    }
    
    if (!animations.some(anim => anim.type === 'found')) {
      animations.push({
        type: 'not_found',
        description: `Search completed. Target value ${targetValue} not found in the array`
      })
    }
    
    return animations
  }

  // Interpolation Search Algorithm with step descriptions
  const interpolationSearch = async (arr, targetValue) => {
    const animations = []
    let left = 0
    let right = arr.length - 1
    let step = 1
    
    animations.push({
      type: 'start',
      description: `Starting Interpolation Search for target value ${targetValue}`
    })
    
    while (left <= right && targetValue >= arr[left] && targetValue <= arr[right]) {
      animations.push({
        type: 'range',
        left: left,
        right: right,
        description: `Step ${step}: Searching in range [${left}, ${right}] with values [${arr[left]}, ${arr[right]}]`
      })
      
      if (left === right) {
        animations.push({
          type: 'visit',
          index: left,
          found: arr[left] === targetValue,
          description: `Step ${step}: Only one element left at position ${left} (value: ${arr[left]})`
        })
        
        if (arr[left] === targetValue) {
          animations.push({
            type: 'found',
            index: left,
            description: `Found! Target value ${targetValue} found at position ${left}`
          })
        }
        break
      }
      
      // Interpolation formula
      const pos = left + Math.floor(
        ((targetValue - arr[left]) / (arr[right] - arr[left])) * (right - left)
      )
      
      animations.push({
        type: 'visit',
        index: pos,
        found: false,
        description: `Step ${step}: Interpolation formula gives position ${pos} (value: ${arr[pos]})`
      })
      
      if (arr[pos] === targetValue) {
        animations.push({
          type: 'found',
          index: pos,
          description: `Found! Target value ${targetValue} found at position ${pos}`
        })
        break
      }
      
      if (arr[pos] < targetValue) {
        animations.push({
          type: 'compare',
          index: pos,
          description: `${arr[pos]} < ${targetValue}. Target is in right portion. Adjusting search range...`
        })
        left = pos + 1
      } else {
        animations.push({
          type: 'compare',
          index: pos,
          description: `${arr[pos]} > ${targetValue}. Target is in left portion. Adjusting search range...`
        })
        right = pos - 1
      }
      step++
    }
    
    if (!animations.some(anim => anim.type === 'found')) {
      animations.push({
        type: 'not_found',
        description: `Search completed. Target value ${targetValue} not found in the array`
      })
    }
    
    return animations
  }

  // New search algorithms with step descriptions
  const exponentialSearch = async (arr, targetValue) => {
    const animations = []
    
    animations.push({
      type: 'start',
      description: `Starting Exponential Search for target value ${targetValue}`
    })
    
    if (arr[0] === targetValue) {
      animations.push({
        type: 'found',
        index: 0,
        description: `Found! Target value ${targetValue} found at position 0`
      })
      return animations
    }
    
    let i = 1
    let step = 1
    while (i < arr.length && arr[i] <= targetValue) {
      animations.push({
        type: 'visit',
        index: i,
        found: false,
        description: `Step ${step}: Checking position ${i} (value: ${arr[i]}). Expanding range...`
      })
      i = i * 2
      step++
    }
    
    const left = Math.floor(i / 2)
    const right = Math.min(i, arr.length - 1)
    
    animations.push({
      type: 'range',
      left: left,
      right: right,
      description: `Range found: [${left}, ${right}]. Now performing binary search in this range...`
    })
    
    // Binary search in the found range
    const binaryAnimations = await binarySearchInRange(arr, targetValue, left, right, step)
    animations.push(...binaryAnimations)
    
    return animations
  }

  const ternarySearch = async (arr, targetValue) => {
    const animations = []
    let left = 0
    let right = arr.length - 1
    let step = 1
    
    animations.push({
      type: 'start',
      description: `Starting Ternary Search for target value ${targetValue}`
    })
    
    while (left <= right) {
      const mid1 = left + Math.floor((right - left) / 3)
      const mid2 = right - Math.floor((right - left) / 3)
      
      animations.push({
        type: 'range',
        left: left,
        right: right,
        description: `Step ${step}: Dividing range [${left}, ${right}] into three parts`
      })
      
      animations.push({
        type: 'visit',
        index: mid1,
        found: false,
        description: `Step ${step}: Checking first third at position ${mid1} (value: ${arr[mid1]})`
      })
      
      if (arr[mid1] === targetValue) {
        animations.push({
          type: 'found',
          index: mid1,
          description: `Found! Target value ${targetValue} found at position ${mid1}`
        })
        break
      }
      
      animations.push({
        type: 'visit',
        index: mid2,
        found: false,
        description: `Step ${step}: Checking second third at position ${mid2} (value: ${arr[mid2]})`
      })
      
      if (arr[mid2] === targetValue) {
        animations.push({
          type: 'found',
          index: mid2,
          description: `Found! Target value ${targetValue} found at position ${mid2}`
        })
        break
      }
      
      if (targetValue < arr[mid1]) {
        animations.push({
          type: 'compare',
          index: mid1,
          description: `${targetValue} < ${arr[mid1]}. Target is in left third. Searching left...`
        })
        right = mid1 - 1
      } else if (targetValue > arr[mid2]) {
        animations.push({
          type: 'compare',
          index: mid2,
          description: `${targetValue} > ${arr[mid2]}. Target is in right third. Searching right...`
        })
        left = mid2 + 1
      } else {
        animations.push({
          type: 'compare',
          index: mid1,
          description: `${arr[mid1]} < ${targetValue} < ${arr[mid2]}. Target is in middle third. Searching middle...`
        })
        left = mid1 + 1
        right = mid2 - 1
      }
      step++
    }
    
    if (!animations.some(anim => anim.type === 'found')) {
      animations.push({
        type: 'not_found',
        description: `Search completed. Target value ${targetValue} not found in the array`
      })
    }
    
    return animations
  }

  const fibonacciSearch = async (arr, targetValue) => {
    const animations = []
    const n = arr.length
    
    animations.push({
      type: 'start',
      description: `Starting Fibonacci Search for target value ${targetValue}`
    })
    
    // Generate Fibonacci numbers
    let fibMMm2 = 0  // (m-2)'th Fibonacci No.
    let fibMMm1 = 1  // (m-1)'th Fibonacci No.
    let fibM = fibMMm2 + fibMMm1  // m'th Fibonacci
    
    while (fibM < n) {
      fibMMm2 = fibMMm1
      fibMMm1 = fibM
      fibM = fibMMm2 + fibMMm1
    }
    
    let offset = -1
    let step = 1
    
    while (fibM > 1) {
      const i = Math.min(offset + fibMMm2, n - 1)
      
      animations.push({
        type: 'visit',
        index: i,
        found: false,
        description: `Step ${step}: Using Fibonacci numbers to check position ${i} (value: ${arr[i]})`
      })
      
      if (arr[i] < targetValue) {
        fibM = fibMMm1
        fibMMm1 = fibMMm2
        fibMMm2 = fibM - fibMMm1
        offset = i
        animations.push({
          type: 'compare',
          index: i,
          description: `${arr[i]} < ${targetValue}. Moving to right subarray using Fibonacci numbers...`
        })
      } else if (arr[i] > targetValue) {
        fibM = fibMMm2
        fibMMm1 = fibMMm1 - fibMMm2
        fibMMm2 = fibM - fibMMm1
        animations.push({
          type: 'compare',
          index: i,
          description: `${arr[i]} > ${targetValue}. Moving to left subarray using Fibonacci numbers...`
        })
      } else {
        animations.push({
          type: 'found',
          index: i,
          description: `Found! Target value ${targetValue} found at position ${i}`
        })
        return animations
      }
      step++
    }
    
    if (fibMMm1 && offset + 1 < n && arr[offset + 1] === targetValue) {
      animations.push({
        type: 'found',
        index: offset + 1,
        description: `Found! Target value ${targetValue} found at position ${offset + 1}`
      })
    } else {
      animations.push({
        type: 'not_found',
        description: `Search completed. Target value ${targetValue} not found in the array`
      })
    }
    
    return animations
  }

  // Helper function for exponential search
  const binarySearchInRange = async (arr, targetValue, left, right, startStep) => {
    const animations = []
    let step = startStep
    
    while (left <= right) {
      const mid = Math.floor((left + right) / 2)
      
      animations.push({
        type: 'visit',
        index: mid,
        found: false,
        description: `Binary search step ${step}: Checking position ${mid} (value: ${arr[mid]})`
      })
      
      if (arr[mid] === targetValue) {
        animations.push({
          type: 'found',
          index: mid,
          description: `Found! Target value ${targetValue} found at position ${mid}`
        })
        break
      } else if (arr[mid] < targetValue) {
        left = mid + 1
        animations.push({
          type: 'compare',
          index: mid,
          description: `${arr[mid]} < ${targetValue}. Searching right half...`
        })
      } else {
        right = mid - 1
        animations.push({
          type: 'compare',
          index: mid,
          description: `${arr[mid]} > ${targetValue}. Searching left half...`
        })
      }
      step++
    }
    
    return animations
  }

  // Execute search algorithm
  const startSearch = async () => {
    if (simulationMode === 'manual') {
      await prepareSteps()
      return
    }

    if (isPlaying) {
      setIsPlaying(false)
      return
    }

    const targetValue = parseInt(target)
    if (isNaN(targetValue)) {
      setSearchResult('Invalid target value')
      return
    }

    setIsPlaying(true)
    setCurrentIndex(-1)
    setFoundIndex(-1)
    setSearchRange({ left: -1, right: -1 })
    setVisitedIndices([])
    setSearchResult(null)
    setStepDescription('')

    let searchAnimations = []
    
    switch (algorithm) {
      case 'linear':
        searchAnimations = await linearSearch(array, targetValue)
        break
      case 'binary':
        searchAnimations = await binarySearch(array, targetValue)
        break
      case 'jump':
        searchAnimations = await jumpSearch(array, targetValue)
        break
      case 'interpolation':
        searchAnimations = await interpolationSearch(array, targetValue)
        break
      case 'exponential':
        searchAnimations = await exponentialSearch(array, targetValue)
        break
      case 'ternary':
        searchAnimations = await ternarySearch(array, targetValue)
        break
      case 'fibonacci':
        searchAnimations = await fibonacciSearch(array, targetValue)
        break
      default:
        searchAnimations = await linearSearch(array, targetValue)
    }

    setAnimations(searchAnimations)
    setTotalSteps(searchAnimations.length)

    // Execute animations with slower speed (1500ms)
    for (let i = 0; i < searchAnimations.length; i++) {
      const animation = searchAnimations[i]
      setCurrentStep(i + 1)
      setStepDescription(animation.description || '')

      switch (animation.type) {
        case 'visit':
          setCurrentIndex(animation.index)
          setVisitedIndices(prev => [...prev, animation.index])
          if (animation.found) {
            setFoundIndex(animation.index)
            setSearchResult(`Found ${targetValue} at index ${animation.index}`)
          }
          break
        case 'found':
          setFoundIndex(animation.index)
          setSearchResult(`Found ${targetValue} at index ${animation.index}`)
          break
        case 'range':
          setSearchRange({ left: animation.left, right: animation.right })
          break
        case 'not_found':
          setSearchResult(`Target ${targetValue} not found`)
          break
      }

      await new Promise(resolve => setTimeout(resolve, 1500)) // Slower speed
    }

    setIsPlaying(false)
  }

  // Manual simulation functions
  const prepareSteps = async () => {
    const targetValue = parseInt(target)
    if (isNaN(targetValue)) {
      setSearchResult('Invalid target value')
      return
    }

    setCurrentIndex(-1)
    setFoundIndex(-1)
    setSearchRange({ left: -1, right: -1 })
    setVisitedIndices([])
    setSearchResult(null)
    setCurrentStep(0)
    setStepDescription('Steps prepared. Click Next Step to begin.')

    let searchAnimations = []
    
    switch (algorithm) {
      case 'linear':
        searchAnimations = await linearSearch(array, targetValue)
        break
      case 'binary':
        searchAnimations = await binarySearch(array, targetValue)
        break
      case 'jump':
        searchAnimations = await jumpSearch(array, targetValue)
        break
      case 'interpolation':
        searchAnimations = await interpolationSearch(array, targetValue)
        break
      case 'exponential':
        searchAnimations = await exponentialSearch(array, targetValue)
        break
      case 'ternary':
        searchAnimations = await ternarySearch(array, targetValue)
        break
      case 'fibonacci':
        searchAnimations = await fibonacciSearch(array, targetValue)
        break
      default:
        searchAnimations = await linearSearch(array, targetValue)
    }

    setAnimations(searchAnimations)
    setTotalSteps(searchAnimations.length)
    setCanGoNext(searchAnimations.length > 0)
    setCanGoPrev(false)
  }

  const executeStep = (stepIndex) => {
    if (stepIndex < 0 || stepIndex >= animations.length) return

    const animation = animations[stepIndex]
    setStepDescription(animation.description || '')

    switch (animation.type) {
      case 'visit':
        setCurrentIndex(animation.index)
        setVisitedIndices(prev => {
          if (!prev.includes(animation.index)) {
            return [...prev, animation.index]
          }
          return prev
        })
        if (animation.found) {
          setFoundIndex(animation.index)
          setSearchResult(`Found ${parseInt(target)} at index ${animation.index}`)
        }
        break
      case 'found':
        setFoundIndex(animation.index)
        setSearchResult(`Found ${parseInt(target)} at index ${animation.index}`)
        break
      case 'range':
        setSearchRange({ left: animation.left, right: animation.right })
        break
      case 'not_found':
        setSearchResult(`Target ${parseInt(target)} not found`)
        break
    }
  }

  const nextStep = () => {
    if (currentStep < animations.length) {
      const newStep = currentStep + 1
      setCurrentStep(newStep)
      executeStep(newStep - 1)
      setCanGoPrev(true)
      setCanGoNext(newStep < animations.length)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      const newStep = currentStep - 1
      setCurrentStep(newStep)
      
      // Reset state and replay up to the previous step
      setCurrentIndex(-1)
      setFoundIndex(-1)
      setSearchRange({ left: -1, right: -1 })
      setVisitedIndices([])
      setSearchResult(null)
      
      for (let i = 0; i < newStep; i++) {
        executeStep(i)
      }
      
      setCanGoPrev(newStep > 1)
      setCanGoNext(true)
    }
  }

  const resetSearch = () => {
    setCurrentIndex(-1)
    setFoundIndex(-1)
    setSearchRange({ left: -1, right: -1 })
    setVisitedIndices([])
    setCurrentStep(0)
    setTotalSteps(0)
    setSearchResult(null)
    setStepDescription('')
    setIsPlaying(false)
    setAnimations([])
    setCanGoNext(false)
    setCanGoPrev(false)
  }

  const getElementColor = (index) => {
    if (foundIndex === index) return 'bg-green-500 text-white'
    if (currentIndex === index) return 'bg-red-500 text-white'
    if (visitedIndices.includes(index)) return 'bg-yellow-400 text-black'
    if (searchRange.left !== -1 && index >= searchRange.left && index <= searchRange.right) {
      return 'bg-blue-200 text-black'
    }
    return 'bg-slate-200 text-black'
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5 text-green-500" />
              Searching Algorithms
            </CardTitle>
            <CardDescription>
              {algorithms[algorithm]?.description}
            </CardDescription>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              {algorithms[algorithm]?.complexity}
            </Badge>
            {algorithms[algorithm]?.requiresSorted && (
              <Badge variant="secondary">Sorted Array</Badge>
            )}
            <Badge variant={isPlaying ? "destructive" : "secondary"}>
              {isPlaying ? "Searching" : "Ready"}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Algorithm</label>
            <Select value={algorithm} onValueChange={setAlgorithm} disabled={isPlaying}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(algorithms).map(([key, algo]) => (
                  <SelectItem key={key} value={key}>
                    {algo.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Simulation Mode</label>
            <Select value={simulationMode} onValueChange={setSimulationMode} disabled={isPlaying}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">Auto Play</SelectItem>
                <SelectItem value="manual">Manual Step</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Target Value</label>
            <Input
              type="number"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              disabled={isPlaying}
              placeholder="Enter target"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Speed: {speed[0]}%</label>
            <Slider
              value={speed}
              onValueChange={setSpeed}
              max={100}
              min={1}
              step={1}
              disabled={isPlaying}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Array Size: {arraySize[0]}</label>
            <Slider
              value={arraySize}
              onValueChange={setArraySize}
              max={50}
              min={5}
              step={1}
              disabled={isPlaying}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 justify-center">
          {simulationMode === 'auto' ? (
            <>
              <Button 
                onClick={startSearch}
                disabled={!target || isNaN(parseInt(target))}
                className="flex items-center gap-2"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pause' : 'Start'}
              </Button>
              <Button onClick={resetSearch} variant="outline" disabled={isPlaying}>
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
              <Button onClick={generateArray} variant="outline" disabled={isPlaying}>
                <Shuffle className="w-4 h-4" />
                Shuffle
              </Button>
            </>
          ) : (
            <>
              <Button 
                onClick={prepareSteps}
                disabled={!target || isNaN(parseInt(target))}
                className="flex items-center gap-2"
              >
                <Play className="w-4 h-4" />
                Prepare Steps
              </Button>
              <Button 
                onClick={prevStep} 
                disabled={!canGoPrev}
                variant="outline"
                className="flex items-center gap-2"
              >
                <SkipBack className="w-4 h-4" />
                Previous
              </Button>
              <Button 
                onClick={nextStep} 
                disabled={!canGoNext}
                className="flex items-center gap-2"
              >
                <SkipForward className="w-4 h-4" />
                Next Step
              </Button>
              <Button onClick={resetSearch} variant="outline">
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
              <Button onClick={generateArray} variant="outline">
                <Shuffle className="w-4 h-4" />
                Shuffle
              </Button>
            </>
          )}
        </div>

        {/* Step Description */}
        {stepDescription && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
          >
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
                {stepDescription}
              </p>
            </div>
          </motion.div>
        )}

        {/* Progress */}
        {totalSteps > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{currentStep} / {totalSteps} steps</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <motion.div 
                className="bg-green-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        {/* Search Result */}
        {searchResult && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-lg text-center font-medium ${
              foundIndex !== -1 
                ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
                : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
            }`}
          >
            <Target className="w-5 h-5 inline mr-2" />
            {searchResult}
          </motion.div>
        )}

        {/* Array Visualization */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 min-h-[200px]">
          <div className="flex flex-wrap gap-2 justify-center">
            <AnimatePresence>
              {array.map((value, index) => (
                <motion.div
                  key={`${index}-${value}`}
                  className={`${getElementColor(index)} transition-all duration-300 rounded-lg p-3 min-w-[60px] text-center font-medium border-2 ${
                    currentIndex === index ? 'border-red-600 scale-110' : 
                    foundIndex === index ? 'border-green-600 scale-110' : 
                    'border-transparent'
                  }`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.02 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-lg font-bold">{value}</div>
                  <div className="text-xs opacity-70">[{index}]</div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Search Range Indicator */}
        {searchRange.left !== -1 && searchRange.right !== -1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-sm text-slate-600 dark:text-slate-400"
          >
            Searching in range: [{searchRange.left}, {searchRange.right}]
          </motion.div>
        )}

        {/* Legend */}
        <div className="flex flex-wrap gap-4 justify-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-200 rounded"></div>
            <span>Unvisited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-200 rounded"></div>
            <span>Search Range</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-400 rounded"></div>
            <span>Visited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Current</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Found</span>
          </div>
        </div>

        {/* Code Display */}
        <CodeDisplay algorithm={algorithm} />
      </CardContent>
    </Card>
  )
}

export default SearchingVisualizer

