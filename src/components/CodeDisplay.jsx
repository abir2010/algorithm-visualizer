import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Code2, Copy, Check } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'

const CodeDisplay = ({ algorithm }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('python')
  const [copied, setCopied] = useState(false)

  const codeTemplates = {
    sorting: {
      bubble: {
        python: `def bubble_sort(arr):
    """
    Bubble Sort Algorithm
    Time Complexity: O(n²)
    Space Complexity: O(1)
    """
    n = len(arr)
    
    # Traverse through all array elements
    for i in range(n - 1):
        # Last i elements are already sorted
        for j in range(n - i - 1):
            # Compare adjacent elements
            if arr[j] > arr[j + 1]:
                # Swap if they are in wrong order
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    
    return arr

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
sorted_numbers = bubble_sort(numbers.copy())
print(f"Sorted array: {sorted_numbers}")`,
        javascript: `function bubbleSort(arr) {
    /**
     * Bubble Sort Algorithm
     * Time Complexity: O(n²)
     * Space Complexity: O(1)
     */
    const n = arr.length;
    
    // Traverse through all array elements
    for (let i = 0; i < n - 1; i++) {
        // Last i elements are already sorted
        for (let j = 0; j < n - i - 1; j++) {
            // Compare adjacent elements
            if (arr[j] > arr[j + 1]) {
                // Swap if they are in wrong order
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    
    return arr;
}

// Example usage
const numbers = [64, 34, 25, 12, 22, 11, 90];
const sortedNumbers = bubbleSort([...numbers]);
console.log(\`Sorted array: \${sortedNumbers}\`);`,
        java: `public class BubbleSort {
    /**
     * Bubble Sort Algorithm
     * Time Complexity: O(n²)
     * Space Complexity: O(1)
     */
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        
        // Traverse through all array elements
        for (int i = 0; i < n - 1; i++) {
            // Last i elements are already sorted
            for (int j = 0; j < n - i - 1; j++) {
                // Compare adjacent elements
                if (arr[j] > arr[j + 1]) {
                    // Swap if they are in wrong order
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }
    
    public static void main(String[] args) {
        int[] numbers = {64, 34, 25, 12, 22, 11, 90};
        bubbleSort(numbers);
        
        System.out.print("Sorted array: ");
        for (int num : numbers) {
            System.out.print(num + " ");
        }
    }
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

/**
 * Bubble Sort Algorithm
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 */
void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    
    // Traverse through all array elements
    for (int i = 0; i < n - 1; i++) {
        // Last i elements are already sorted
        for (int j = 0; j < n - i - 1; j++) {
            // Compare adjacent elements
            if (arr[j] > arr[j + 1]) {
                // Swap if they are in wrong order
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}

int main() {
    vector<int> numbers = {64, 34, 25, 12, 22, 11, 90};
    bubbleSort(numbers);
    
    cout << "Sorted array: ";
    for (int num : numbers) {
        cout << num << " ";
    }
    cout << endl;
    
    return 0;
}`
      }
    },
    searching: {
      linear: {
        python: `def linear_search(arr, target):
    """
    Linear Search Algorithm
    Time Complexity: O(n)
    Space Complexity: O(1)
    """
    # Search through each element
    for i in range(len(arr)):
        # Check if current element matches target
        if arr[i] == target:
            return i  # Return index if found
    
    return -1  # Return -1 if not found

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
target = 22
result = linear_search(numbers, target)

if result != -1:
    print(f"Element {target} found at index {result}")
else:
    print(f"Element {target} not found")`,
        javascript: `function linearSearch(arr, target) {
    /**
     * Linear Search Algorithm
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     */
    // Search through each element
    for (let i = 0; i < arr.length; i++) {
        // Check if current element matches target
        if (arr[i] === target) {
            return i; // Return index if found
        }
    }
    
    return -1; // Return -1 if not found
}

// Example usage
const numbers = [64, 34, 25, 12, 22, 11, 90];
const target = 22;
const result = linearSearch(numbers, target);

if (result !== -1) {
    console.log(\`Element \${target} found at index \${result}\`);
} else {
    console.log(\`Element \${target} not found\`);
}`,
        java: `public class LinearSearch {
    /**
     * Linear Search Algorithm
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     */
    public static int linearSearch(int[] arr, int target) {
        // Search through each element
        for (int i = 0; i < arr.length; i++) {
            // Check if current element matches target
            if (arr[i] == target) {
                return i; // Return index if found
            }
        }
        
        return -1; // Return -1 if not found
    }
    
    public static void main(String[] args) {
        int[] numbers = {64, 34, 25, 12, 22, 11, 90};
        int target = 22;
        int result = linearSearch(numbers, target);
        
        if (result != -1) {
            System.out.println("Element " + target + " found at index " + result);
        } else {
            System.out.println("Element " + target + " not found");
        }
    }
}`,
        cpp: `#include <iostream>
#include <vector>
using namespace std;

/**
 * Linear Search Algorithm
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
int linearSearch(const vector<int>& arr, int target) {
    // Search through each element
    for (int i = 0; i < arr.size(); i++) {
        // Check if current element matches target
        if (arr[i] == target) {
            return i; // Return index if found
        }
    }
    
    return -1; // Return -1 if not found
}

int main() {
    vector<int> numbers = {64, 34, 25, 12, 22, 11, 90};
    int target = 22;
    int result = linearSearch(numbers, target);
    
    if (result != -1) {
        cout << "Element " << target << " found at index " << result << endl;
    } else {
        cout << "Element " << target << " not found" << endl;
    }
    
    return 0;
}`
      }
    }
  }

  const languages = {
    python: { name: 'Python', icon: '🐍' },
    javascript: { name: 'JavaScript', icon: '🟨' },
    java: { name: 'Java', icon: '☕' },
    cpp: { name: 'C++', icon: '⚡' }
  }

  const getCurrentCode = () => {
    // Handle sorting algorithms
    if (['bubble', 'quick', 'merge', 'heap', 'insertion', 'selection', 'radix', 'counting', 'bucket'].includes(algorithm)) {
      return codeTemplates.sorting?.[algorithm]?.[selectedLanguage] || getDefaultSortingCode(algorithm, selectedLanguage)
    }
    
    // Handle searching algorithms
    if (['linear', 'binary', 'jump', 'interpolation', 'exponential', 'ternary', 'fibonacci'].includes(algorithm)) {
      return getSearchingCode(algorithm, selectedLanguage)
    }
    
    // Handle tree algorithms
    if (['inorder', 'preorder', 'postorder', 'bfs', 'dfs', 'search', 'insert', 'delete'].includes(algorithm)) {
      return getTreeCode(algorithm, selectedLanguage)
    }
    
    // Handle graph algorithms
    if (['graph_dfs', 'graph_bfs', 'dijkstra', 'astar', 'bellman_ford', 'floyd_warshall'].includes(algorithm)) {
      return getGraphCode(algorithm, selectedLanguage)
    }
    
    return '// Code not available for this algorithm'
  }

  const getSearchingCode = (algorithm, language) => {
    const searchingCodes = {
      linear: {
        python: `def linear_search(arr, target):
    """
    Linear Search Algorithm
    Time Complexity: O(n)
    Space Complexity: O(1)
    """
    for i in range(len(arr)):
        if arr[i] == target:
            return i  # Return index if found
    return -1  # Return -1 if not found

# Example usage
numbers = [64, 34, 25, 12, 22, 11, 90]
target = 22
result = linear_search(numbers, target)

if result != -1:
    print(f"Element {target} found at index {result}")
else:
    print(f"Element {target} not found")`,
        javascript: `function linearSearch(arr, target) {
    /**
     * Linear Search Algorithm
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     */
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i; // Return index if found
        }
    }
    return -1; // Return -1 if not found
}

// Example usage
const numbers = [64, 34, 25, 12, 22, 11, 90];
const target = 22;
const result = linearSearch(numbers, target);

if (result !== -1) {
    console.log(\`Element \${target} found at index \${result}\`);
} else {
    console.log(\`Element \${target} not found\`);
}`
      },
      binary: {
        python: `def binary_search(arr, target):
    """
    Binary Search Algorithm
    Time Complexity: O(log n)
    Space Complexity: O(1)
    """
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return mid  # Found target
        elif arr[mid] < target:
            left = mid + 1  # Search right half
        else:
            right = mid - 1  # Search left half
    
    return -1  # Target not found

# Example usage (array must be sorted)
numbers = [11, 12, 22, 25, 34, 64, 90]
target = 22
result = binary_search(numbers, target)

if result != -1:
    print(f"Element {target} found at index {result}")
else:
    print(f"Element {target} not found")`,
        javascript: `function binarySearch(arr, target) {
    /**
     * Binary Search Algorithm
     * Time Complexity: O(log n)
     * Space Complexity: O(1)
     */
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            return mid; // Found target
        } else if (arr[mid] < target) {
            left = mid + 1; // Search right half
        } else {
            right = mid - 1; // Search left half
        }
    }
    
    return -1; // Target not found
}

// Example usage (array must be sorted)
const numbers = [11, 12, 22, 25, 34, 64, 90];
const target = 22;
const result = binarySearch(numbers, target);

if (result !== -1) {
    console.log(\`Element \${target} found at index \${result}\`);
} else {
    console.log(\`Element \${target} not found\`);
}`
      }
    }
    
    return searchingCodes[algorithm]?.[language] || `// ${algorithm} search code not available for ${language}`
  }

  const getTreeCode = (algorithm, language) => {
    const treeCodes = {
      inorder: {
        python: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def inorder_traversal(root):
    """
    In-order Traversal: Left -> Root -> Right
    Time Complexity: O(n)
    Space Complexity: O(h) where h is height
    """
    result = []
    
    def inorder(node):
        if node:
            inorder(node.left)   # Visit left subtree
            result.append(node.val)  # Visit root
            inorder(node.right)  # Visit right subtree
    
    inorder(root)
    return result

# Example usage
root = TreeNode(4)
root.left = TreeNode(2)
root.right = TreeNode(6)
root.left.left = TreeNode(1)
root.left.right = TreeNode(3)

print("In-order traversal:", inorder_traversal(root))`
      }
    }
    
    return treeCodes[algorithm]?.[language] || `// ${algorithm} tree code not available for ${language}`
  }

  const getGraphCode = (algorithm, language) => {
    const graphCodes = {
      graph_dfs: {
        python: `def dfs(graph, start, visited=None):
    """
    Depth-First Search Algorithm
    Time Complexity: O(V + E)
    Space Complexity: O(V)
    """
    if visited is None:
        visited = set()
    
    visited.add(start)
    print(start, end=' ')
    
    for neighbor in graph[start]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)
    
    return visited

# Example usage
graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D', 'E'],
    'C': ['A', 'F'],
    'D': ['B'],
    'E': ['B', 'F'],
    'F': ['C', 'E']
}

print("DFS traversal starting from A:")
dfs(graph, 'A')`
      }
    }
    
    return graphCodes[algorithm]?.[language] || `// ${algorithm} graph code not available for ${language}`
  }

  const getDefaultSortingCode = (algorithm, language) => {
    return `// ${algorithm} sort code not available for ${language}`
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(getCurrentCode())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy code:', err)
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <CardTitle className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-indigo-500" />
            Algorithm Implementation
          </CardTitle>
          
          <div className="flex items-center gap-2">
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(languages).map(([key, lang]) => (
                  <SelectItem key={key} value={key}>
                    <span className="flex items-center gap-2">
                      <span>{lang.icon}</span>
                      {lang.name}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button onClick={copyToClipboard} variant="outline" size="sm">
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="relative">
          <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
            <code>{getCurrentCode()}</code>
          </pre>
          
          <Badge 
            variant="secondary" 
            className="absolute top-2 right-2 bg-slate-800 text-slate-200"
          >
            {languages[selectedLanguage].name}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}

export default CodeDisplay

