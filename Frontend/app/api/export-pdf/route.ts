import { jsPDF } from "jspdf"

export async function POST(request: Request) {
  try {
    const { questions, paperDetails } = await request.json()

    const doc = new jsPDF()
    let yPos = 20

    // Header
    doc.setFontSize(16)
    doc.text(paperDetails.examTitle, 15, yPos)
    yPos += 10

    // Course Info
    doc.setFontSize(11)
    doc.text(`Course: ${paperDetails.courseName} (${paperDetails.courseCode})`, 15, yPos)
    yPos += 7
    doc.text(`Total Marks: ${paperDetails.examFormat}`, 15, yPos)
    yPos += 7
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 15, yPos)
    yPos += 15

    // Questions
    doc.setFontSize(10)
    questions.forEach((question: any, index: number) => {
      const lines = doc.splitTextToSize(`${question.id}. ${question.text}`, 170)

      if (yPos + lines.length * 7 > 270) {
        doc.addPage()
        yPos = 20
      }

      doc.text(lines, 15, yPos)
      yPos += lines.length * 7

      doc.setFontSize(9)
      doc.text(`Marks: ${question.marks} | ${question.co} | ${question.bloomLevel}`, 15, yPos)
      doc.setFontSize(10)
      yPos += 10
    })

    // Download
    const fileName = `${paperDetails.courseCode}_${paperDetails.examFormat}marks_${new Date().getTime()}.pdf`
    doc.save(fileName)

    return Response.json({ success: true, fileName })
  } catch (error) {
    console.error("Error generating PDF:", error)
    return Response.json({ success: false, error: "Failed to generate PDF" }, { status: 500 })
  }
}
