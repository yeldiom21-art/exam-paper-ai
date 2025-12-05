export async function extractTextFromPDF(file: File): Promise<string> {
  try {
    // Since we can't parse PDFs in the browser without external libraries,
    // we'll read the file as text and extract readable content
    const text = await file.text()

    if (!text || text.trim().length === 0) {
      throw new Error("File appears to be empty or not a valid text file")
    }

    return text
  } catch (error) {
    console.error("[v0] File reading error:", error)
    throw new Error(
      "Unable to read file content. Please ensure the PDF is text-based (not scanned images). You can also manually paste the syllabus content instead.",
    )
  }
}
