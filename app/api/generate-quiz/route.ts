import { NextRequest, NextResponse } from "next/server"
import { GoogleGenAI } from "@google/genai"

export async function POST(request: NextRequest) {
  try {
    const { subjectName, count = 10 } = await request.json()

    if (!subjectName) {
      return NextResponse.json({ error: "Subject name is required" }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      console.warn("No GEMINI_API_KEY found, using realistic mock questions")
      
      const subj = subjectName.toLowerCase()
      let mockQuestions = []

      if (subj.includes("data structure") || subj.includes("dsa")) {
        mockQuestions = [
          {
            question_text: "What is the time complexity of searching for an element in a balanced Binary Search Tree?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
            correct_answer: 2,
            explanation: "In a balanced BST, every comparison eliminates half of the tree, leading to a logarithmic time complexity."
          },
          {
            question_text: "Which data structure operates on a Last In, First Out (LIFO) principle?",
            options: ["Queue", "Stack", "Linked List", "Tree"],
            correct_answer: 1,
            explanation: "A Stack always removes the most recently added element first."
          },
          {
            question_text: "Which data structure uses a Hash Function?",
            options: ["Hash Table", "Binary Tree", "Heap", "Graph"],
            correct_answer: 0,
            explanation: "Hash Tables use a hash function to compute the index of an array where the value can be found."
          },
          {
            question_text: "What is the worst-case time complexity of QuickSort?",
            options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
            correct_answer: 2,
            explanation: "QuickSort degrades to O(n^2) when the pivot choice is always the smallest or largest element (e.g. sorted array)."
          },
          {
            question_text: "Which of these is a non-linear data structure?",
            options: ["Array", "Linked List", "Stack", "Graph"],
            correct_answer: 3,
            explanation: "Graphs and Trees are non-linear because elements are not arranged sequentially."
          },
          {
            question_text: "What structure is best suited to implement a priority queue?",
            options: ["Array", "Linked List", "Heap", "Stack"],
            correct_answer: 2,
            explanation: "Heaps maintain a partial order that allows extraction of the highest/lowest priority element in O(log n) time."
          },
          {
            question_text: "What is the term for a node in a tree that has no children?",
            options: ["Root", "Branch", "Leaf", "Stem"],
            correct_answer: 2,
            explanation: "A leaf node is a terminal node that does not have any child nodes pointing to it."
          },
          {
            question_text: "In a min-heap, where is the smallest element located?",
            options: ["At the root", "At a leaf", "In the left subtree", "In the right subtree"],
            correct_answer: 0,
            explanation: "The heap property of a min-heap ensures that the parent is always smaller than its children, making the root the absolute minimum."
          },
          {
            question_text: "Which algorithm is used to find the shortest path in a weighted graph?",
            options: ["Breadth-First Search", "Dijkstra's Algorithm", "Depth-First Search", "Binary Search"],
            correct_answer: 1,
            explanation: "Dijkstra's algorithm finds the shortest paths from a source node to all other nodes in a graph."
          },
          {
            question_text: "What is a collision in a Hash Table?",
            options: ["When table is full", "When keys are deleted", "When two different keys map to the same index", "When the hash function fails to compile"],
            correct_answer: 2,
            explanation: "A collision occurs when the hash function produces the exact same hash code for two different inputs."
          }
        ]
        mockQuestions = mockQuestions.slice(0, count)
      } else {
        // Generic realistic fallback
        mockQuestions = Array.from({ length: count }).map((_, i) => ({
          question_text: `What is the most crucial principle of ${subjectName} in practice? (Mock Question ${i + 1})`,
          options: [
            "Consistency and continuous integration",
            "Randomized iteration and testing",
            "Deprecating obsolete modules immediately",
            "Ignoring edge cases to optimize speed"
          ],
          correct_answer: 0,
          explanation: `This is a highly realistic simulated explanation for ${subjectName}. Note: Without Gemini API Key, these questions are hardcoded placeholders.`
        }))
      }

      return NextResponse.json(mockQuestions)
    }

    const ai = new GoogleGenAI({ apiKey })

    const prompt = `Generate exactly ${count} multiple-choice quiz questions for the subject "${subjectName}".
Return ONLY a valid JSON array of objects. Do not wrap in markdown or add side comments.
Each object must match this schema exactly:
{
  "question_text": "string, the question itself",
  "options": ["string", "string", "string", "string"], // MUST be exactly 4 strings
  "correct_answer": number, // integer 0, 1, 2, or 3 representing the index of the correct option
  "explanation": "string, explaining why the answer is correct"
}`

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    })

    let text = response.text || ""
    text = text.replace(/```json/gi, "").replace(/```/g, "").trim()
    
    let questions
    try {
      questions = JSON.parse(text)
    } catch (err) {
      console.error("Failed to parse JSON from AI:", text)
      throw new Error("Failed to parse JSON response from the AI model")
    }

    return NextResponse.json(questions)
  } catch (error) {
    console.error("Generate quiz error:", error)
    return NextResponse.json(
      { error: "Failed to generate questions" },
      { status: 500 }
    )
  }
}
