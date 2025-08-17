import { useState, useCallback, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Slider } from '@/components/ui/slider.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Play, Pause, RotateCcw, GitBranch, Plus, Minus, Shuffle, SkipForward, SkipBack } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import CodeDisplay from './CodeDisplay.jsx'

// Tree Node Class
class TreeNode {
  constructor(value) {
    this.value = value
    this.left = null
    this.right = null
    this.x = 0
    this.y = 0
    this.id = Math.random().toString(36).substr(2, 9)
  }
}

const TreeVisualizer = () => {
  const [tree, setTree] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [algorithm, setAlgorithm] = useState('inorder')
  const [speed, setSpeed] = useState([50])
  const [newNodeValue, setNewNodeValue] = useState('')
  const [deleteNodeValue, setDeleteNodeValue] = useState('')
  const [visitedNodes, setVisitedNodes] = useState([])
  const [currentNode, setCurrentNode] = useState(null)
  const [traversalOrder, setTraversalOrder] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const [totalSteps, setTotalSteps] = useState(0)
  const [treeNodes, setTreeNodes] = useState([])
  const [treeEdges, setTreeEdges] = useState([])
  
  // New state variables for enhanced features
  const [stepDescription, setStepDescription] = useState('')
  const [simulationMode, setSimulationMode] = useState('auto')
  const [animations, setAnimations] = useState([])
  const [canGoNext, setCanGoNext] = useState(false)
  const [canGoPrev, setCanGoPrev] = useState(false)

  const algorithms = {
    inorder: { 
      name: 'In-order Traversal', 
      complexity: 'O(n)', 
      description: 'Left → Root → Right traversal of binary tree',
      code: {
        python: `def inorder_traversal(root):
    """
    In-order Traversal Algorithm
    Time Complexity: O(n)
    Space Complexity: O(h) where h is height
    """
    result = []
    
    def inorder(node):
        if node:
            inorder(node.left)    # Visit left subtree
            result.append(node.val)  # Visit root
            inorder(node.right)   # Visit right subtree
    
    inorder(root)
    return result`,
        javascript: `function inorderTraversal(root) {
    const result = [];
    
    function inorder(node) {
        if (node) {
            inorder(node.left);    // Visit left subtree
            result.push(node.val); // Visit root
            inorder(node.right);   // Visit right subtree
        }
    }
    
    inorder(root);
    return result;
}`,
        java: `public List<Integer> inorderTraversal(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    inorderHelper(root, result);
    return result;
}

private void inorderHelper(TreeNode node, List<Integer> result) {
    if (node != null) {
        inorderHelper(node.left, result);   // Visit left subtree
        result.add(node.val);               // Visit root
        inorderHelper(node.right, result);  // Visit right subtree
    }
}`,
        cpp: `vector<int> inorderTraversal(TreeNode* root) {
    vector<int> result;
    inorderHelper(root, result);
    return result;
}

void inorderHelper(TreeNode* node, vector<int>& result) {
    if (node) {
        inorderHelper(node->left, result);   // Visit left subtree
        result.push_back(node->val);         // Visit root
        inorderHelper(node->right, result);  // Visit right subtree
    }
}`
      }
    },
    preorder: { 
      name: 'Pre-order Traversal', 
      complexity: 'O(n)', 
      description: 'Root → Left → Right traversal of binary tree',
      code: {
        python: `def preorder_traversal(root):
    """
    Pre-order Traversal Algorithm
    Time Complexity: O(n)
    Space Complexity: O(h) where h is height
    """
    result = []
    
    def preorder(node):
        if node:
            result.append(node.val)  # Visit root
            preorder(node.left)      # Visit left subtree
            preorder(node.right)     # Visit right subtree
    
    preorder(root)
    return result`,
        javascript: `function preorderTraversal(root) {
    const result = [];
    
    function preorder(node) {
        if (node) {
            result.push(node.val);  // Visit root
            preorder(node.left);    // Visit left subtree
            preorder(node.right);   // Visit right subtree
        }
    }
    
    preorder(root);
    return result;
}`
      }
    },
    postorder: { 
      name: 'Post-order Traversal', 
      complexity: 'O(n)', 
      description: 'Left → Right → Root traversal of binary tree',
      code: {
        python: `def postorder_traversal(root):
    """
    Post-order Traversal Algorithm
    Time Complexity: O(n)
    Space Complexity: O(h) where h is height
    """
    result = []
    
    def postorder(node):
        if node:
            postorder(node.left)     # Visit left subtree
            postorder(node.right)    # Visit right subtree
            result.append(node.val)  # Visit root
    
    postorder(root)
    return result`
      }
    },
    bfs: { 
      name: 'Breadth-First Search', 
      complexity: 'O(n)', 
      description: 'Level-order traversal using queue',
      code: {
        python: `def level_order_traversal(root):
    """
    Level Order Traversal (BFS)
    Time Complexity: O(n)
    Space Complexity: O(w) where w is max width
    """
    if not root:
        return []
    
    result = []
    queue = [root]
    
    while queue:
        node = queue.pop(0)
        result.append(node.val)
        
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)
    
    return result`
      }
    },
    insert: { 
      name: 'BST Insert', 
      complexity: 'O(log n)', 
      description: 'Insert node in Binary Search Tree',
      code: {
        python: `def insert_bst(root, val):
    """
    BST Insert Algorithm
    Time Complexity: O(log n) average, O(n) worst
    Space Complexity: O(log n) average, O(n) worst
    """
    if not root:
        return TreeNode(val)
    
    if val < root.val:
        root.left = insert_bst(root.left, val)
    else:
        root.right = insert_bst(root.right, val)
    
    return root`
      }
    },
    delete: { 
      name: 'BST Delete', 
      complexity: 'O(log n)', 
      description: 'Delete node from Binary Search Tree',
      code: {
        python: `def delete_bst(root, val):
    """
    BST Delete Algorithm
    Time Complexity: O(log n) average, O(n) worst
    Space Complexity: O(log n) average, O(n) worst
    """
    if not root:
        return root
    
    if val < root.val:
        root.left = delete_bst(root.left, val)
    elif val > root.val:
        root.right = delete_bst(root.right, val)
    else:
        # Node to delete found
        if not root.left:
            return root.right
        elif not root.right:
            return root.left
        
        # Node has two children
        min_node = find_min(root.right)
        root.val = min_node.val
        root.right = delete_bst(root.right, min_node.val)
    
    return root`
      }
    },
    search: { 
      name: 'BST Search', 
      complexity: 'O(log n)', 
      description: 'Search for value in Binary Search Tree',
      code: {
        python: `def search_bst(root, val):
    """
    BST Search Algorithm
    Time Complexity: O(log n) average, O(n) worst
    Space Complexity: O(log n) average, O(n) worst
    """
    if not root or root.val == val:
        return root
    
    if val < root.val:
        return search_bst(root.left, val)
    else:
        return search_bst(root.right, val)
    
    return None`
      }
    }
  }

  // Calculate node positions for visualization
  const calculatePositions = useCallback((node, x = 400, y = 50, level = 0, offset = 200) => {
    if (!node) return []
    
    const nodes = []
    const edges = []
    
    node.x = x
    node.y = y
    nodes.push({ ...node, level })
    
    if (node.left) {
      const leftX = x - offset / (level + 1)
      const leftY = y + 80
      edges.push({
        from: { x: node.x, y: node.y },
        to: { x: leftX, y: leftY },
        id: `${node.id}-${node.left.id}`
      })
      const leftResult = calculatePositions(node.left, leftX, leftY, level + 1, offset)
      nodes.push(...leftResult.nodes)
      edges.push(...leftResult.edges)
    }
    
    if (node.right) {
      const rightX = x + offset / (level + 1)
      const rightY = y + 80
      edges.push({
        from: { x: node.x, y: node.y },
        to: { x: rightX, y: rightY },
        id: `${node.id}-${node.right.id}`
      })
      const rightResult = calculatePositions(node.right, rightX, rightY, level + 1, offset)
      nodes.push(...rightResult.nodes)
      edges.push(...rightResult.edges)
    }
    
    return { nodes, edges }
  }, [])

  // Update tree visualization
  useEffect(() => {
    if (tree) {
      const result = calculatePositions(tree)
      setTreeNodes(result.nodes)
      setTreeEdges(result.edges)
    } else {
      setTreeNodes([])
      setTreeEdges([])
    }
  }, [tree, calculatePositions])

  // Create sample tree
  const createSampleTree = useCallback(() => {
    const root = new TreeNode(50)
    root.left = new TreeNode(30)
    root.right = new TreeNode(70)
    root.left.left = new TreeNode(20)
    root.left.right = new TreeNode(40)
    root.right.left = new TreeNode(60)
    root.right.right = new TreeNode(80)
    root.left.left.left = new TreeNode(10)
    root.left.right.right = new TreeNode(45)
    
    setTree(root)
    resetVisualization()
  }, [])

  // Initialize with sample tree
  useEffect(() => {
    createSampleTree()
  }, [createSampleTree])

  // Reset visualization state
  const resetVisualization = () => {
    setIsPlaying(false)
    setVisitedNodes([])
    setCurrentNode(null)
    setTraversalOrder([])
    setCurrentStep(0)
    setTotalSteps(0)
  }

  // In-order traversal
  const inorderTraversal = async (node, animations = []) => {
    if (!node) return animations
    
    await inorderTraversal(node.left, animations)
    animations.push({
      type: 'visit',
      node: node,
      order: animations.filter(a => a.type === 'visit').length + 1
    })
    await inorderTraversal(node.right, animations)
    
    return animations
  }

  // Pre-order traversal
  const preorderTraversal = async (node, animations = []) => {
    if (!node) return animations
    
    animations.push({
      type: 'visit',
      node: node,
      order: animations.filter(a => a.type === 'visit').length + 1
    })
    await preorderTraversal(node.left, animations)
    await preorderTraversal(node.right, animations)
    
    return animations
  }

  // Post-order traversal
  const postorderTraversal = async (node, animations = []) => {
    if (!node) return animations
    
    await postorderTraversal(node.left, animations)
    await postorderTraversal(node.right, animations)
    animations.push({
      type: 'visit',
      node: node,
      order: animations.filter(a => a.type === 'visit').length + 1
    })
    
    return animations
  }

  // Breadth-first search
  const bfsTraversal = async (root) => {
    if (!root) return []
    
    const animations = []
    const queue = [root]
    let order = 1
    
    while (queue.length > 0) {
      const node = queue.shift()
      animations.push({
        type: 'visit',
        node: node,
        order: order++
      })
      
      if (node.left) queue.push(node.left)
      if (node.right) queue.push(node.right)
    }
    
    return animations
  }

  // BST Search
  const bstSearch = async (node, target, animations = []) => {
    if (!node) {
      animations.push({
        type: 'notfound',
        message: `Value ${target} not found`
      })
      return animations
    }
    
    animations.push({
      type: 'visit',
      node: node,
      comparing: target
    })
    
    if (node.value === target) {
      animations.push({
        type: 'found',
        node: node,
        message: `Found ${target}`
      })
      return animations
    }
    
    if (target < node.value) {
      return await bstSearch(node.left, target, animations)
    } else {
      return await bstSearch(node.right, target, animations)
    }
  }

  // BST Insert
  const bstInsert = (node, value) => {
    if (!node) {
      return new TreeNode(value)
    }
    
    if (value < node.value) {
      node.left = bstInsert(node.left, value)
    } else if (value > node.value) {
      node.right = bstInsert(node.right, value)
    }
    
    return node
  }

  // BST Delete
  const bstDelete = (node, value) => {
    if (!node) return null
    
    if (value < node.value) {
      node.left = bstDelete(node.left, value)
    } else if (value > node.value) {
      node.right = bstDelete(node.right, value)
    } else {
      // Node to be deleted found
      if (!node.left) return node.right
      if (!node.right) return node.left
      
      // Node with two children
      const minRight = findMin(node.right)
      node.value = minRight.value
      node.right = bstDelete(node.right, minRight.value)
    }
    
    return node
  }

  const findMin = (node) => {
    while (node.left) {
      node = node.left
    }
    return node
  }

  // Execute algorithm
  const startAlgorithm = async () => {
    if (isPlaying) {
      setIsPlaying(false)
      return
    }

    if (!tree) return

    setIsPlaying(true)
    resetVisualization()

    let animations = []
    
    switch (algorithm) {
      case 'inorder':
        animations = await inorderTraversal(tree)
        break
      case 'preorder':
        animations = await preorderTraversal(tree)
        break
      case 'postorder':
        animations = await postorderTraversal(tree)
        break
      case 'bfs':
        animations = await bfsTraversal(tree)
        break
      case 'search':
        const searchValue = parseInt(newNodeValue)
        if (!isNaN(searchValue)) {
          animations = await bstSearch(tree, searchValue)
        }
        break
      case 'insert':
        const insertValue = parseInt(newNodeValue)
        if (!isNaN(insertValue)) {
          const newTree = bstInsert(tree, insertValue)
          setTree({ ...newTree })
          return
        }
        break
      case 'delete':
        const deleteValue = parseInt(deleteNodeValue)
        if (!isNaN(deleteValue)) {
          const newTree = bstDelete(tree, deleteValue)
          setTree(newTree ? { ...newTree } : null)
          return
        }
        break
      default:
        animations = await inorderTraversal(tree)
    }

    setTotalSteps(animations.length)

    // Execute animations
    for (let i = 0; i < animations.length; i++) {
      const animation = animations[i]
      setCurrentStep(i + 1)

      switch (animation.type) {
        case 'visit':
          setCurrentNode(animation.node)
          setVisitedNodes(prev => [...prev, animation.node.id])
          if (animation.order) {
            setTraversalOrder(prev => [...prev, { 
              value: animation.node.value, 
              order: animation.order 
            }])
          }
          break
        case 'found':
          setCurrentNode(animation.node)
          break
        case 'notfound':
          // Handle not found case
          break
      }

      await new Promise(resolve => setTimeout(resolve, 101 - speed[0]))
    }

    setCurrentNode(null)
    setIsPlaying(false)
  }

  const handleInsert = () => {
    const value = parseInt(newNodeValue)
    if (!isNaN(value)) {
      if (!tree) {
        setTree(new TreeNode(value))
      } else {
        const newTree = bstInsert(tree, value)
        setTree({ ...newTree })
      }
      setNewNodeValue('')
      resetVisualization()
    }
  }

  const handleDelete = () => {
    const value = parseInt(deleteNodeValue)
    if (!isNaN(value) && tree) {
      const newTree = bstDelete(tree, value)
      setTree(newTree ? { ...newTree } : null)
      setDeleteNodeValue('')
      resetVisualization()
    }
  }

  const getNodeColor = (nodeId) => {
    if (currentNode && currentNode.id === nodeId) return 'bg-red-500 text-white border-red-600'
    if (visitedNodes.includes(nodeId)) return 'bg-green-500 text-white border-green-600'
    return 'bg-blue-500 text-white border-blue-600'
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-purple-500" />
              Tree Algorithms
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

          {(algorithm === 'search' || algorithm === 'insert') && (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {algorithm === 'search' ? 'Search Value' : 'Insert Value'}
              </label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={newNodeValue}
                  onChange={(e) => setNewNodeValue(e.target.value)}
                  disabled={isPlaying}
                  placeholder="Enter value"
                />
                {algorithm === 'insert' && (
                  <Button onClick={handleInsert} disabled={isPlaying || !newNodeValue}>
                    <Plus className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          )}

          {algorithm === 'delete' && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Delete Value</label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={deleteNodeValue}
                  onChange={(e) => setDeleteNodeValue(e.target.value)}
                  disabled={isPlaying}
                  placeholder="Enter value"
                />
                <Button onClick={handleDelete} disabled={isPlaying || !deleteNodeValue}>
                  <Minus className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <Button 
              onClick={startAlgorithm}
              disabled={!tree || (algorithms[algorithm]?.type === 'operation' && !newNodeValue && !deleteNodeValue)}
              className="flex-1"
            >
              {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {isPlaying ? 'Pause' : 'Start'}
            </Button>
            <Button onClick={resetVisualization} variant="outline" disabled={isPlaying}>
              <RotateCcw className="w-4 h-4" />
            </Button>
            <Button onClick={createSampleTree} variant="outline" disabled={isPlaying}>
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
                className="bg-purple-500 h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}

        {/* Traversal Order */}
        {traversalOrder.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium">Traversal Order:</h4>
            <div className="flex flex-wrap gap-2">
              {traversalOrder.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {item.order}. {item.value}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Tree Visualization */}
        <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 min-h-[500px] overflow-auto">
          {tree ? (
            <div className="relative w-full h-[450px]">
              <svg className="absolute inset-0 w-full h-full">
                {/* Edges */}
                {treeEdges.map((edge) => (
                  <line
                    key={edge.id}
                    x1={edge.from.x}
                    y1={edge.from.y + 20}
                    x2={edge.to.x}
                    y2={edge.to.y + 20}
                    stroke="#64748b"
                    strokeWidth="2"
                    className="transition-all duration-300"
                  />
                ))}
              </svg>
              
              {/* Nodes */}
              <AnimatePresence>
                {treeNodes.map((node) => (
                  <motion.div
                    key={node.id}
                    className={`absolute w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300 ${getNodeColor(node.id)}`}
                    style={{
                      left: node.x - 24,
                      top: node.y - 24,
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {node.value}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center justify-center h-[450px] text-slate-500">
              <div className="text-center">
                <GitBranch className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>No tree to display</p>
                <p className="text-sm">Create a sample tree or insert nodes</p>
              </div>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 justify-center text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span>Unvisited</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span>Current</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-full"></div>
            <span>Visited</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default TreeVisualizer

