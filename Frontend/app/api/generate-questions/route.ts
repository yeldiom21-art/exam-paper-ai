import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { syllabus, courseCode, courseName, examFormat, marks } = await request.json()

    const prompt = `You are an expert MSBTE exam paper generator. Generate high-quality exam questions based on the following details:

Course Name: ${courseName}
Course Code: ${courseCode}
Exam Format: ${examFormat} marks
Total Questions Needed: ${examFormat === "70" ? "3-4" : "2-3"}

Syllabus Content:
${syllabus}

Requirements:
1. Create questions that follow MSBTE standards
2. Each question should have clear learning outcomes (CO1, CO2, CO3, etc.)
3. Assign appropriate marks to each question
4. Specify Bloom's taxonomy level (Remember, Understand, Apply, Analyze, Evaluate, Create)
5. Ensure questions cover different topics from the syllabus
6. Format as JSON array

Return ONLY valid JSON in this format:
[
  {
    "id": "Q1",
    "text": "Question text here",
    "marks": 4,
    "co": "CO1",
    "bloomLevel": "Understand",
    "subQuestions": [
      {
        "id": "a",
        "text": "Sub-question text",
        "marks": 2
      }
    ]
  }
]`

    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt: prompt,
      temperature: 0.7,
    })

    // Parse the JSON response
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    const questions = jsonMatch ? JSON.parse(jsonMatch[0]) : []

    return Response.json({ success: true, questions })
  } catch (error) {
    console.error("Error generating questions:", error)
    return Response.json({ success: false, error: "Failed to generate questions" }, { status: 500 })
  }
}
