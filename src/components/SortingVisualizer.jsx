import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Slider } from '@/components/ui/slider.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Play, Pause, RotateCcw, Shuffle, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import CodeDisplay from './CodeDisplay.jsx'

const SortingVisualizer = () => {
  const [array, setArray] = useState([])
  const [isPlaying, setIsPlaying] = useState(false)
  const [algorithm, setAlgorithm] = useState('bubble')
  const [speed, setSpeed] = useState([50])
  const [arraySize, setArraySize] = useState([30])
  const [comparingIndices, setComparingIndices] = useState([])
  const [sortedIndices, setSortedIndices] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const [currentStepDescription, setCurrentStepDescription] = useState('')
  const [totalSteps, setTotalSteps] = useState(0)
  const [isManualMode, setIsManualMode] = useState(false)
  const [animations, setAnimations] = useState([])
  const [canGoNext, setCanGoNext] = useState(false)
  const [canGoPrev, setCanGoPrev] = useState(false)

  const algorithms = {
    bubble: { name: 'Bubble Sort', complexity: 'O(n²)', description: 'Compares adjacent elements and swaps them if they are in wrong order' },
    quick: { name: 'Quick Sort', complexity: 'O(n log n)', description: 'Divides array into partitions and sorts them recursively' },
    merge: { name: 'Merge Sort', complexity: 'O(n log n)', description: 'Divides array into halves and merges them in sorted order' },
    heap: { name: 'Heap Sort', complexity: 'O(n log n)', description: 'Uses binary heap data structure to sort elements' },
    insertion: { name: 'Insertion Sort', complexity: 'O(n²)', description: 'Builds sorted array one element at a time' },
    selection: { name: 'Selection Sort', complexity: 'O(n²)', description: 'Finds minimum element and places it at the beginning' },
    radix: { name: 'Radix Sort', complexity: 'O(d×n)', description: 'Sorts by individual digits or characters' },
    counting: { name: 'Counting Sort', complexity: 'O(n+k)', description: 'Counts occurrences of each element' },
    bucket: { name: 'Bucket Sort', complexity: 'O(n²)', description: 'Distributes elements into buckets and sorts them' }
  }

  // Generate random array
  const generateArray = useCallback(() => {
    const newArray = Array.from({ length: arraySize[0] }, () => 
      Math.floor(Math.random() * 300) + 10
    )
    setArray(newArray)
    setComparingIndices([])
    setSortedIndices([])
    setCurrentStep(0)
    setCurrentStepDescription('')
    setTotalSteps(0)
    setIsPlaying(false)
  }, [arraySize])

  // Initialize array on component mount
  useEffect(() => {
    generateArray()
  }, [generateArray])

  // Bubble Sort Algorithm
  const bubbleSort = async (arr) => {
    const animations = []
    const tempArray = [...arr]
    const n = tempArray.length

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        animations.push({
          type: 'compare',
          indices: [j, j + 1],
          description: `Comparing elements at positions ${j} (${tempArray[j]}) and ${j + 1} (${tempArray[j + 1]})`
        })

        if (tempArray[j] > tempArray[j + 1]) {
          animations.push({
            type: 'swap',
            indices: [j, j + 1],
            values: [tempArray[j + 1], tempArray[j]],
            description: `Swapping ${tempArray[j]} and ${tempArray[j + 1]} because ${tempArray[j]} > ${tempArray[j + 1]}`
          })
          
          // Swap elements
          const temp = tempArray[j]
          tempArray[j] = tempArray[j + 1]
          tempArray[j + 1] = temp
        } else {
          animations.push({
            type: 'no_swap',
            indices: [j, j + 1],
            description: `No swap needed: ${tempArray[j]} ≤ ${tempArray[j + 1]}`
          })
        }
      }
      animations.push({
        type: 'sorted',
        index: n - i - 1,
        description: `Element at position ${n - i - 1} (${tempArray[n - i - 1]}) is now in its correct position`
      })
    }
    animations.push({
      type: 'sorted',
      index: 0,
      description: `All elements are now sorted! Array is complete.`
    })

    return animations
  }

  // Quick Sort Algorithm
  const quickSort = async (arr) => {
    const animations = []
    const tempArray = [...arr]

    const partition = (low, high) => {
      const pivot = tempArray[high]
      let i = low - 1

      for (let j = low; j < high; j++) {
        animations.push({
          type: 'compare',
          indices: [j, high]
        })

        if (tempArray[j] < pivot) {
          i++
          if (i !== j) {
            animations.push({
              type: 'swap',
              indices: [i, j],
              values: [tempArray[j], tempArray[i]]
            })
            
            const temp = tempArray[i]
            tempArray[i] = tempArray[j]
            tempArray[j] = temp
          }
        }
      }

      animations.push({
        type: 'swap',
        indices: [i + 1, high],
        values: [tempArray[high], tempArray[i + 1]]
      })

      const temp = tempArray[i + 1]
      tempArray[i + 1] = tempArray[high]
      tempArray[high] = temp

      return i + 1
    }

    const quickSortHelper = (low, high) => {
      if (low < high) {
        const pi = partition(low, high)
        
        animations.push({
          type: 'sorted',
          index: pi
        })

        quickSortHelper(low, pi - 1)
        quickSortHelper(pi + 1, high)
      }
    }

    quickSortHelper(0, tempArray.length - 1)
    
    // Mark all as sorted
    for (let i = 0; i < tempArray.length; i++) {
      animations.push({
        type: 'sorted',
        index: i
      })
    }

    return animations
  }

  // Merge Sort Algorithm
  const mergeSort = async (arr) => {
    const animations = []
    const tempArray = [...arr]

    const merge = (left, mid, right) => {
      const leftArr = tempArray.slice(left, mid + 1)
      const rightArr = tempArray.slice(mid + 1, right + 1)
      
      let i = 0, j = 0, k = left

      while (i < leftArr.length && j < rightArr.length) {
        animations.push({
          type: 'compare',
          indices: [left + i, mid + 1 + j]
        })

        if (leftArr[i] <= rightArr[j]) {
          animations.push({
            type: 'overwrite',
            index: k,
            value: leftArr[i]
          })
          tempArray[k] = leftArr[i]
          i++
        } else {
          animations.push({
            type: 'overwrite',
            index: k,
            value: rightArr[j]
          })
          tempArray[k] = rightArr[j]
          j++
        }
        k++
      }

      while (i < leftArr.length) {
        animations.push({
          type: 'overwrite',
          index: k,
          value: leftArr[i]
        })
        tempArray[k] = leftArr[i]
        i++
        k++
      }

      while (j < rightArr.length) {
        animations.push({
          type: 'overwrite',
          index: k,
          value: rightArr[j]
        })
        tempArray[k] = rightArr[j]
        j++
        k++
      }
    }

    const mergeSortHelper = (left, right) => {
      if (left < right) {
        const mid = Math.floor((left + right) / 2)
        mergeSortHelper(left, mid)
        mergeSortHelper(mid + 1, right)
        merge(left, mid, right)
      }
    }

    mergeSortHelper(0, tempArray.length - 1)
    
    // Mark all as sorted
    for (let i = 0; i < tempArray.length; i++) {
      animations.push({
        type: 'sorted',
        index: i
      })
    }

    return animations
  }

  // Insertion Sort Algorithm
  const insertionSort = async (arr) => {
    const animations = []
    const tempArray = [...arr]
    const n = tempArray.length

    for (let i = 1; i < n; i++) {
      const key = tempArray[i]
      let j = i - 1

      animations.push({
        type: 'compare',
        indices: [i],
        description: `Selecting element at position ${i} (${key}) to insert into sorted portion`
      })

      while (j >= 0 && tempArray[j] > key) {
        animations.push({
          type: 'compare',
          indices: [j, j + 1],
          description: `Comparing ${tempArray[j]} with ${key}. Moving ${tempArray[j]} to the right`
        })

        tempArray[j + 1] = tempArray[j]
        animations.push({
          type: 'overwrite',
          index: j + 1,
          value: tempArray[j],
          description: `Moving ${tempArray[j]} from position ${j} to position ${j + 1}`
        })
        j--
      }

      tempArray[j + 1] = key
      animations.push({
        type: 'overwrite',
        index: j + 1,
        value: key,
        description: `Inserting ${key} at position ${j + 1}`
      })

      animations.push({
        type: 'sorted',
        index: i,
        description: `Elements from 0 to ${i} are now sorted`
      })
    }

    return animations
  }

  // Selection Sort Algorithm
  const selectionSort = async (arr) => {
    const animations = []
    const tempArray = [...arr]
    const n = tempArray.length

    for (let i = 0; i < n - 1; i++) {
      let minIdx = i
      animations.push({
        type: 'compare',
        indices: [i],
        description: `Starting selection from position ${i}. Current minimum: ${tempArray[i]}`
      })

      for (let j = i + 1; j < n; j++) {
        animations.push({
          type: 'compare',
          indices: [j, minIdx],
          description: `Comparing ${tempArray[j]} with current minimum ${tempArray[minIdx]}`
        })

        if (tempArray[j] < tempArray[minIdx]) {
          minIdx = j
          animations.push({
            type: 'compare',
            indices: [minIdx],
            description: `New minimum found: ${tempArray[minIdx]} at position ${minIdx}`
          })
        }
      }

      if (minIdx !== i) {
        animations.push({
          type: 'swap',
          indices: [i, minIdx],
          values: [tempArray[minIdx], tempArray[i]],
          description: `Swapping ${tempArray[i]} and ${tempArray[minIdx]}`
        })

        const temp = tempArray[i]
        tempArray[i] = tempArray[minIdx]
        tempArray[minIdx] = temp
      }

      animations.push({
        type: 'sorted',
        index: i,
        description: `Element at position ${i} (${tempArray[i]}) is now in its correct position`
      })
    }

    animations.push({
      type: 'sorted',
      index: n - 1,
      description: `All elements are now sorted!`
    })

    return animations
  }

  // Heap Sort Algorithm (simplified)
  const heapSort = async (arr) => {
    const animations = []
    const tempArray = [...arr]
    const n = tempArray.length

    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      await heapify(tempArray, n, i, animations)
    }

    // Extract elements from heap one by one
    for (let i = n - 1; i > 0; i--) {
      animations.push({
        type: 'swap',
        indices: [0, i],
        values: [tempArray[i], tempArray[0]],
        description: `Moving largest element ${tempArray[0]} to position ${i}`
      })

      const temp = tempArray[0]
      tempArray[0] = tempArray[i]
      tempArray[i] = temp

      animations.push({
        type: 'sorted',
        index: i,
        description: `Element at position ${i} is now sorted`
      })

      await heapify(tempArray, i, 0, animations)
    }

    animations.push({
      type: 'sorted',
      index: 0,
      description: `All elements are now sorted!`
    })

    return animations
  }

  const heapify = async (arr, n, i, animations) => {
    let largest = i
    const left = 2 * i + 1
    const right = 2 * i + 2

    if (left < n && arr[left] > arr[largest]) {
      largest = left
    }

    if (right < n && arr[right] > arr[largest]) {
      largest = right
    }

    if (largest !== i) {
      animations.push({
        type: 'swap',
        indices: [i, largest],
        values: [arr[largest], arr[i]],
        description: `Heapifying: swapping ${arr[i]} and ${arr[largest]}`
      })

      const temp = arr[i]
      arr[i] = arr[largest]
      arr[largest] = temp

      await heapify(arr, n, largest, animations)
    }
  }

  // Simplified implementations for other algorithms
  const radixSort = async (arr) => {
    const animations = []
    animations.push({
      type: 'compare',
      indices: [0],
      description: 'Radix Sort: Sorting by individual digits (implementation simplified for visualization)'
    })
    return await bubbleSort(arr) // Fallback to bubble sort for now
  }

  const countingSort = async (arr) => {
    const animations = []
    animations.push({
      type: 'compare',
      indices: [0],
      description: 'Counting Sort: Counting occurrences of each element (implementation simplified for visualization)'
    })
    return await bubbleSort(arr) // Fallback to bubble sort for now
  }

  const bucketSort = async (arr) => {
    const animations = []
    animations.push({
      type: 'compare',
      indices: [0],
      description: 'Bucket Sort: Distributing elements into buckets (implementation simplified for visualization)'
    })
    return await bubbleSort(arr) // Fallback to bubble sort for now
  }

  // Manual simulation functions
  const executeStep = (stepIndex) => {
    if (stepIndex < 0 || stepIndex >= animations.length) return

    const animation = animations[stepIndex]
    setCurrentStep(stepIndex + 1)

    switch (animation.type) {
      case 'compare':
        setComparingIndices(animation.indices)
        setCurrentStepDescription(animation.description || 'Comparing elements')
        break
      case 'swap':
        setArray(prev => {
          const newArray = [...prev]
          const [idx1, idx2] = animation.indices
          const [val1, val2] = animation.values
          newArray[idx1] = val1
          newArray[idx2] = val2
          return newArray
        })
        setCurrentStepDescription(animation.description || 'Swapping elements')
        break
      case 'no_swap':
        setCurrentStepDescription(animation.description || 'No swap needed')
        break
      case 'overwrite':
        setArray(prev => {
          const newArray = [...prev]
          newArray[animation.index] = animation.value
          return newArray
        })
        setCurrentStepDescription(animation.description || 'Updating element')
        break
      case 'sorted':
        setSortedIndices(prev => [...prev, animation.index])
        setCurrentStepDescription(animation.description || 'Element sorted')
        break
    }

    setCanGoNext(stepIndex < animations.length - 1)
    setCanGoPrev(stepIndex > 0)
  }

  const nextStep = () => {
    if (canGoNext) {
      executeStep(currentStep)
    }
  }

  const prevStep = () => {
    if (canGoPrev && currentStep > 1) {
      // Reset to previous state
      generateArray()
      // Execute all steps up to current - 2
      for (let i = 0; i < currentStep - 2; i++) {
        executeStep(i)
      }
    }
  }

  const resetToStart = () => {
    generateArray()
    setCurrentStep(0)
    setCurrentStepDescription('')
    setCanGoNext(animations.length > 0)
    setCanGoPrev(false)
  }

  // Execute sorting algorithm
  const startSorting = async () => {
    if (isPlaying) {
      setIsPlaying(false)
      return
    }

    setIsPlaying(true)
    setComparingIndices([])
    setSortedIndices([])

    let sortAnimations = []
    
    switch (algorithm) {
      case 'bubble':
        sortAnimations = await bubbleSort(array)
        break
      case 'quick':
        sortAnimations = await quickSort(array)
        break
      case 'merge':
        sortAnimations = await mergeSort(array)
        break
      case 'heap':
        sortAnimations = await heapSort(array)
        break
      case 'insertion':
        sortAnimations = await insertionSort(array)
        break
      case 'selection':
        sortAnimations = await selectionSort(array)
        break
      case 'radix':
        sortAnimations = await radixSort(array)
        break
      case 'counting':
        sortAnimations = await countingSort(array)
        break
      case 'bucket':
        sortAnimations = await bucketSort(array)
        break
      default:
        sortAnimations = await bubbleSort(array)
    }

    setAnimations(sortAnimations)
    setTotalSteps(sortAnimations.length)

    if (isManualMode) {
      // Manual mode - prepare for step-by-step execution
      setCurrentStep(0)
      setCanGoNext(sortAnimations.length > 0)
      setCanGoPrev(false)
      setIsPlaying(false)
      return
    }

    // Auto mode - execute all animations
    for (let i = 0; i < sortAnimations.length; i++) {
      const animation = sortAnimations[i]
      setCurrentStep(i + 1)

      switch (animation.type) {
        case 'compare':
          setComparingIndices(animation.indices)
          setCurrentStepDescription(animation.description || 'Comparing elements')
          break
        case 'swap':
          setArray(prev => {
            const newArray = [...prev]
            const [idx1, idx2] = animation.indices
            const [val1, val2] = animation.values
            newArray[idx1] = val1
            newArray[idx2] = val2
            return newArray
          })
          setCurrentStepDescription(animation.description || 'Swapping elements')
          break
        case 'no_swap':
          setCurrentStepDescription(animation.description || 'No swap needed')
          break
        case 'overwrite':
          setArray(prev => {
            const newArray = [...prev]
            newArray[animation.index] = animation.value
            return newArray
          })
          setCurrentStepDescription(animation.description || 'Updating element')
          break
        case 'sorted':
          setSortedIndices(prev => [...prev, animation.index])
          setCurrentStepDescription(animation.description || 'Element sorted')
          break
      }

      await new Promise(resolve => setTimeout(resolve, 201 - speed[0]))
    }

    setComparingIndices([])
    setIsPlaying(false)
  }

  const resetArray = () => {
    setIsPlaying(false)
    setCurrentStepDescription('')
    generateArray()
  }

  const getBarColor = (index) => {
    if (sortedIndices.includes(index)) return 'bg-green-500'
    if (comparingIndices.includes(index)) return 'bg-red-500'
    return 'bg-blue-500'
  }

  const maxHeight = Math.max(...array)

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-500" />
              Sorting Algorithms
            </CardTitle>
            <CardDescription>
              {algorithms[algorithm]?.description}
            </CardDescription>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge variant="outline">
              {algorithms[algorithm]?.complexity}
            </Badge>
            <Badge variant={isPlaying ? "destructive" : "secondary"}>
              {isPlaying ? "Running" : "Ready"}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
            <Select value={isManualMode ? 'manual' : 'auto'} onValueChange={(value) => setIsManualMode(value === 'manual')} disabled={isPlaying}>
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
            <label className="text-sm font-medium">Speed: {speed[0]}%</label>
            <Slider
              value={speed}
              onValueChange={setSpeed}
              max={100}
              min={1}
              step={1}
              disabled={isPlaying || isManualMode}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Array Size: {arraySize[0]}</label>
            <Slider
              value={arraySize}
              onValueChange={setArraySize}
              max={100}
              min={10}
              step={5}
              disabled={isPlaying}
            />
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex flex-wrap gap-2 justify-center">
          {isManualMode ? (
            <>
              <Button 
                onClick={startSorting}
                disabled={sortedIndices.length === array.length}
                variant="default"
              >
                <Play className="w-4 h-4 mr-2" />
                Prepare Steps
              </Button>
              <Button 
                onClick={prevStep}
                disabled={!canGoPrev}
                variant="outline"
              >
                Previous
              </Button>
              <Button 
                onClick={nextStep}
                disabled={!canGoNext}
                variant="outline"
              >
                Next Step
              </Button>
              <Button 
                onClick={resetToStart}
                variant="outline"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </>
          ) : (
            <>
              <Button 
                onClick={startSorting}
                disabled={sortedIndices.length === array.length && !isPlaying}
              >
                {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                {isPlaying ? 'Pause' : 'Start'}
              </Button>
              <Button onClick={resetArray} variant="outline" disabled={isPlaying}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            </>
          )}
          <Button onClick={generateArray} variant="outline" disabled={isPlaying}>
            <Shuffle className="w-4 h-4 mr-2" />
            Shuffle
          </Button>
        </div>

        {/* Current Step Description */}
        {currentStepDescription && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
                Step {currentStep}: {currentStepDescription}
              </span>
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
                className="bg-blue-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        {/* Visualization */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 min-h-[400px] flex items-end justify-center">
          <div className="flex items-end gap-1 max-w-full overflow-x-auto">
            <AnimatePresence>
              {array.map((value, index) => (
                <motion.div
                  key={`${index}-${value}`}
                  className={`${getBarColor(index)} transition-colors duration-300 rounded-t-sm min-w-[4px] flex items-end justify-center relative`}
                  style={{
                    height: `${(value / maxHeight) * 350}px`,
                    width: `${Math.max(800 / array.length, 4)}px`
                  }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  exit={{ scaleY: 0 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {array.length <= 50 && (
                    <span className="text-xs text-white font-medium absolute -top-6">
                      {value}
                    </span>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 justify-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span>Unsorted</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Comparing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span>Sorted</span>
          </div>
        </div>

        {/* Code Display */}
        <CodeDisplay algorithm={algorithm} algorithmType="sorting" />
      </CardContent>
    </Card>
  )
}

export default SortingVisualizer

