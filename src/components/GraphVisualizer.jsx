import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Slider } from '@/components/ui/slider.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Play, Pause, RotateCcw, Network, Shuffle, MapPin } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const GraphVisualizer = () => {
  const [graph, setGraph] = useState({ nodes: [], edges: [] })
  const [isPlaying, setIsPlaying] = useState(false)
  const [algorithm, setAlgorithm] = useState('dfs')
  const [speed, setSpeed] = useState([50])
  const [startNode, setStartNode] = useState(0)
  const [endNode, setEndNode] = useState(null)
  const [visitedNodes, setVisitedNodes] = useState([])
  const [currentNode, setCurrentNode] = useState(null)
  const [visitedEdges, setVisitedEdges] = useState([])
  const [currentPath, setCurrentPath] = useState([])
  const [finalPath, setFinalPath] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const [totalSteps, setTotalSteps] = useState(0)
  const [distances, setDistances] = useState({})

  const algorithms = {
    dfs: { 
      name: 'Depth-First Search', 
      complexity: 'O(V + E)', 
      description: 'Explores as far as possible along each branch before backtracking',
      needsEnd: false
    },
    bfs: { 
      name: 'Breadth-First Search', 
      complexity: 'O(V + E)', 
      description: 'Explores all neighbors at current depth before moving to next depth',
      needsEnd: false
    },
    dijkstra: { 
      name: "Dijkstra's Algorithm", 
      complexity: 'O((V + E) log V)', 
      description: 'Finds shortest path between nodes using weighted edges',
      needsEnd: true
    },
    astar: { 
      name: 'A* Search', 
      complexity: 'O(b^d)', 
      description: 'Uses heuristic to find optimal path more efficiently',
      needsEnd: true
    }
  }

  // Create sample graph
  const createSampleGraph = useCallback(() => {
    const nodes = [
      { id: 0, x: 150, y: 100, label: 'A' },
      { id: 1, x: 300, y: 50, label: 'B' },
      { id: 2, x: 450, y: 100, label: 'C' },
      { id: 3, x: 100, y: 250, label: 'D' },
      { id: 4, x: 250, y: 200, label: 'E' },
      { id: 5, x: 400, y: 250, label: 'F' },
      { id: 6, x: 550, y: 200, label: 'G' },
      { id: 7, x: 300, y: 350, label: 'H' }
    ]

    const edges = [
      { from: 0, to: 1, weight: 4 },
      { from: 0, to: 3, weight: 3 },
      { from: 1, to: 2, weight: 2 },
      { from: 1, to: 4, weight: 5 },
      { from: 2, to: 6, weight: 3 },
      { from: 3, to: 4, weight: 2 },
      { from: 3, to: 7, weight: 6 },
      { from: 4, to: 5, weight: 1 },
      { from: 4, to: 7, weight: 4 },
      { from: 5, to: 6, weight: 2 },
      { from: 5, to: 7, weight: 3 },
      { from: 6, to: 7, weight: 1 }
    ]

    setGraph({ nodes, edges })
    setEndNode(nodes.length - 1)
    resetVisualization()
  }, [])

  // Initialize with sample graph
  useEffect(() => {
    createSampleGraph()
  }, [createSampleGraph])

  // Reset visualization state
  const resetVisualization = () => {
    setIsPlaying(false)
    setVisitedNodes([])
    setCurrentNode(null)
    setVisitedEdges([])
    setCurrentPath([])
    setFinalPath([])
    setCurrentStep(0)
    setTotalSteps(0)
    setDistances({})
  }

  // Get neighbors of a node
  const getNeighbors = (nodeId) => {
    return graph.edges
      .filter(edge => edge.from === nodeId || edge.to === nodeId)
      .map(edge => ({
        node: edge.from === nodeId ? edge.to : edge.from,
        weight: edge.weight,
        edge: edge
      }))
  }

  // Calculate heuristic (Euclidean distance) for A*
  const heuristic = (nodeId, targetId) => {
    const node = graph.nodes.find(n => n.id === nodeId)
    const target = graph.nodes.find(n => n.id === targetId)
    if (!node || !target) return 0
    
    const dx = node.x - target.x
    const dy = node.y - target.y
    return Math.sqrt(dx * dx + dy * dy) / 50 // Normalize
  }

  // Depth-First Search
  const dfsAlgorithm = async (start) => {
    const animations = []
    const visited = new Set()
    const stack = [start]
    
    while (stack.length > 0) {
      const current = stack.pop()
      
      if (visited.has(current)) continue
      
      animations.push({
        type: 'visit',
        node: current,
        path: [...stack, current]
      })
      
      visited.add(current)
      
      const neighbors = getNeighbors(current)
      for (const neighbor of neighbors.reverse()) {
        if (!visited.has(neighbor.node)) {
          animations.push({
            type: 'explore',
            edge: neighbor.edge
          })
          stack.push(neighbor.node)
        }
      }
    }
    
    return animations
  }

  // Breadth-First Search
  const bfsAlgorithm = async (start) => {
    const animations = []
    const visited = new Set()
    const queue = [start]
    
    while (queue.length > 0) {
      const current = queue.shift()
      
      if (visited.has(current)) continue
      
      animations.push({
        type: 'visit',
        node: current,
        path: [current]
      })
      
      visited.add(current)
      
      const neighbors = getNeighbors(current)
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor.node)) {
          animations.push({
            type: 'explore',
            edge: neighbor.edge
          })
          queue.push(neighbor.node)
        }
      }
    }
    
    return animations
  }

  // Dijkstra's Algorithm
  const dijkstraAlgorithm = async (start, end) => {
    const animations = []
    const distances = {}
    const previous = {}
    const unvisited = new Set()
    
    // Initialize
    graph.nodes.forEach(node => {
      distances[node.id] = node.id === start ? 0 : Infinity
      previous[node.id] = null
      unvisited.add(node.id)
    })
    
    while (unvisited.size > 0) {
      // Find unvisited node with minimum distance
      let current = null
      let minDistance = Infinity
      
      for (const nodeId of unvisited) {
        if (distances[nodeId] < minDistance) {
          minDistance = distances[nodeId]
          current = nodeId
        }
      }
      
      if (current === null || distances[current] === Infinity) break
      
      animations.push({
        type: 'visit',
        node: current,
        distances: { ...distances }
      })
      
      unvisited.delete(current)
      
      if (current === end) {
        // Reconstruct path
        const path = []
        let temp = end
        while (temp !== null) {
          path.unshift(temp)
          temp = previous[temp]
        }
        
        animations.push({
          type: 'path',
          path: path
        })
        break
      }
      
      // Update distances to neighbors
      const neighbors = getNeighbors(current)
      for (const neighbor of neighbors) {
        if (unvisited.has(neighbor.node)) {
          const newDistance = distances[current] + neighbor.weight
          
          animations.push({
            type: 'explore',
            edge: neighbor.edge,
            distance: newDistance
          })
          
          if (newDistance < distances[neighbor.node]) {
            distances[neighbor.node] = newDistance
            previous[neighbor.node] = current
          }
        }
      }
    }
    
    return animations
  }

  // A* Algorithm
  const astarAlgorithm = async (start, end) => {
    const animations = []
    const gScore = {}
    const fScore = {}
    const previous = {}
    const openSet = new Set([start])
    const closedSet = new Set()
    
    // Initialize
    graph.nodes.forEach(node => {
      gScore[node.id] = node.id === start ? 0 : Infinity
      fScore[node.id] = node.id === start ? heuristic(start, end) : Infinity
      previous[node.id] = null
    })
    
    while (openSet.size > 0) {
      // Find node in openSet with lowest fScore
      let current = null
      let minFScore = Infinity
      
      for (const nodeId of openSet) {
        if (fScore[nodeId] < minFScore) {
          minFScore = fScore[nodeId]
          current = nodeId
        }
      }
      
      if (current === null) break
      
      animations.push({
        type: 'visit',
        node: current,
        gScore: gScore[current],
        fScore: fScore[current]
      })
      
      if (current === end) {
        // Reconstruct path
        const path = []
        let temp = end
        while (temp !== null) {
          path.unshift(temp)
          temp = previous[temp]
        }
        
        animations.push({
          type: 'path',
          path: path
        })
        break
      }
      
      openSet.delete(current)
      closedSet.add(current)
      
      // Check neighbors
      const neighbors = getNeighbors(current)
      for (const neighbor of neighbors) {
        if (closedSet.has(neighbor.node)) continue
        
        const tentativeGScore = gScore[current] + neighbor.weight
        
        animations.push({
          type: 'explore',
          edge: neighbor.edge,
          gScore: tentativeGScore
        })
        
        if (!openSet.has(neighbor.node)) {
          openSet.add(neighbor.node)
        } else if (tentativeGScore >= gScore[neighbor.node]) {
          continue
        }
        
        previous[neighbor.node] = current
        gScore[neighbor.node] = tentativeGScore
        fScore[neighbor.node] = gScore[neighbor.node] + heuristic(neighbor.node, end)
      }
    }
    
    return animations
  }

  // Execute algorithm
  const startAlgorithm = async () => {
    if (isPlaying) {
      setIsPlaying(false)
      return
    }

    if (graph.nodes.length === 0) return

    setIsPlaying(true)
    resetVisualization()

    let animations = []
    
    switch (algorithm) {
      case 'dfs':
        animations = await dfsAlgorithm(startNode)
        break
      case 'bfs':
        animations = await bfsAlgorithm(startNode)
        break
      case 'dijkstra':
        if (endNode !== null) {
          animations = await dijkstraAlgorithm(startNode, endNode)
        }
        break
      case 'astar':
        if (endNode !== null) {
          animations = await astarAlgorithm(startNode, endNode)
        }
        break
      default:
        animations = await dfsAlgorithm(startNode)
    }

    setTotalSteps(animations.length)

    // Execute animations
    for (let i = 0; i < animations.length; i++) {
      const animation = animations[i]
      setCurrentStep(i + 1)

      switch (animation.type) {
        case 'visit':
          setCurrentNode(animation.node)
          setVisitedNodes(prev => [...prev, animation.node])
          if (animation.path) {
            setCurrentPath(animation.path)
          }
          if (animation.distances) {
            setDistances(animation.distances)
          }
          break
        case 'explore':
          setVisitedEdges(prev => [...prev, `${animation.edge.from}-${animation.edge.to}`])
          break
        case 'path':
          setFinalPath(animation.path)
          break
      }

      await new Promise(resolve => setTimeout(resolve, 101 - speed[0]))
    }

    setCurrentNode(null)
    setCurrentPath([])
    setIsPlaying(false)
  }

  const getNodeColor = (nodeId) => {
    if (nodeId === startNode) return 'bg-green-500 text-white border-green-600'
    if (nodeId === endNode && algorithms[algorithm]?.needsEnd) return 'bg-red-500 text-white border-red-600'
    if (finalPath.includes(nodeId)) return 'bg-purple-500 text-white border-purple-600'
    if (currentNode === nodeId) return 'bg-yellow-500 text-black border-yellow-600'
    if (visitedNodes.includes(nodeId)) return 'bg-blue-500 text-white border-blue-600'
    return 'bg-slate-300 text-black border-slate-400'
  }

  const getEdgeColor = (edge) => {
    const edgeKey = `${edge.from}-${edge.to}`
    const reverseKey = `${edge.to}-${edge.from}`
    
    if (finalPath.length > 1) {
      for (let i = 0; i < finalPath.length - 1; i++) {
        if ((finalPath[i] === edge.from && finalPath[i + 1] === edge.to) ||
            (finalPath[i] === edge.to && finalPath[i + 1] === edge.from)) {
          return '#8b5cf6' // Purple for final path
        }
      }
    }
    
    if (visitedEdges.includes(edgeKey) || visitedEdges.includes(reverseKey)) {
      return '#3b82f6' // Blue for visited
    }
    
    return '#64748b' // Default gray
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Network className="w-5 h-5 text-orange-500" />
              Graph Algorithms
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
            <label className="text-sm font-medium">Start Node</label>
            <Select value={startNode.toString()} onValueChange={(value) => setStartNode(parseInt(value))} disabled={isPlaying}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {graph.nodes.map(node => (
                  <SelectItem key={node.id} value={node.id.toString()}>
                    {node.label} ({node.id})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {algorithms[algorithm]?.needsEnd && (
            <div className="space-y-2">
              <label className="text-sm font-medium">End Node</label>
              <Select value={endNode?.toString() || ''} onValueChange={(value) => setEndNode(parseInt(value))} disabled={isPlaying}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {graph.nodes.map(node => (
                    <SelectItem key={node.id} value={node.id.toString()}>
                      {node.label} ({node.id})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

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

          <div className="flex gap-2">
            <Button 
              onClick={startAlgorithm}
              disabled={graph.nodes.length === 0 || (algorithms[algorithm]?.needsEnd && endNode === null)}
              className="flex-1"
            >
              {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isPlaying ? 'Pause' : 'Start'}
            </Button>
            <Button onClick={resetVisualization} variant="outline" disabled={isPlaying}>
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button onClick={createSampleGraph} variant="outline" disabled={isPlaying}>
              <Shuffle className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Progress */}
        {totalSteps > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{currentStep} / {totalSteps} steps</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <motion.div 
                className="bg-orange-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        {/* Final Path */}
        {finalPath.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Shortest Path:</h4>
            <div className="flex flex-wrap gap-2">
              {finalPath.map((nodeId, index) => {
                const node = graph.nodes.find(n => n.id === nodeId)
                return (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
                  >
                    {node?.label}
                    {index < finalPath.length - 1 && <span>→</span>}
                  </motion.div>
                )
              })}
            </div>
          </div>
        )}

        {/* Graph Visualization */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 min-h-[500px] overflow-auto">
          <div className="relative w-full h-[450px]">
            <svg className="absolute inset-0 w-full h-full">
              {/* Edges */}
              {graph.edges.map((edge, index) => {
                const fromNode = graph.nodes.find(n => n.id === edge.from)
                const toNode = graph.nodes.find(n => n.id === edge.to)
                if (!fromNode || !toNode) return null
                
                const midX = (fromNode.x + toNode.x) / 2
                const midY = (fromNode.y + toNode.y) / 2
                
                return (
                  <g key={index}>
                    <line
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={getEdgeColor(edge)}
                      strokeWidth="3"
                      className="transition-all duration-300"
                    />
                    {/* Weight label */}
                    <circle
                      cx={midX}
                      cy={midY}
                      r="12"
                      fill="white"
                      stroke={getEdgeColor(edge)}
                      strokeWidth="2"
                    />
                    <text
                      x={midX}
                      y={midY + 4}
                      textAnchor="middle"
                      className="text-xs font-bold fill-current"
                    >
                      {edge.weight}
                    </text>
                  </g>
                )
              })}
            </svg>
            
            {/* Nodes */}
            <AnimatePresence>
              {graph.nodes.map((node) => (
                <motion.div
                  key={node.id}
                  className={`absolute w-16 h-16 rounded-full flex flex-col items-center justify-center font-bold text-sm border-2 transition-all duration-300 cursor-pointer ${getNodeColor(node.id)}`}
                  style={{
                    left: node.x - 32,
                    top: node.y - 32,
                  }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => {
                    if (!isPlaying) {
                      if (algorithms[algorithm]?.needsEnd && endNode === null) {
                        setEndNode(node.id)
                      } else {
                        setStartNode(node.id)
                      }
                    }
                  }}
                >
                  <span className="text-lg">{node.label}</span>
                  {distances[node.id] !== undefined && distances[node.id] !== Infinity && (
                    <span className="text-xs opacity-75">d:{distances[node.id]}</span>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 justify-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-300 rounded-full"></div>
            <span>Unvisited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span>Start</span>
          </div>
          {algorithms[algorithm]?.needsEnd && (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span>End</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
            <span>Current</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span>Visited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
            <span>Path</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default GraphVisualizer

