import { GoogleGenAI } from "@google/genai";
import type { ChatMessage } from "../types";

let ai: GoogleGenAI | null = null;

function getAi() {
    if (!ai) {
        if (!import.meta.env.VITE_API_KEY) {
            throw new Error("VITE_API_KEY environment variable not set");
        }
        ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });
    }
    return ai;
}

export async function reformatWithGemini(text: string, theme: "light" | "dark"): Promise<string> {
    const aiInstance = getAi();

    // Define theme-specific styling instructions
    const themeColors = theme === "dark"
        ? {
            bg: "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900",
            text: "text-gray-100",
            accent: "text-blue-400",
            border: "border-gray-700",
            cardBg: "bg-gray-800/50",
            headingGradient: "from-blue-400 to-blue-600"
          }
        : {
            bg: "bg-gradient-to-br from-gray-50 via-white to-gray-50",
            text: "text-gray-900",
            accent: "text-blue-600",
            border: "border-gray-300",
            cardBg: "bg-white/80",
            headingGradient: "from-blue-600 to-blue-800"
          };

    const chat = aiInstance.chats.create({
        model: "gemini-2.5-flash",
        config: {
            systemInstruction: `You are an expert in converting plain text or JSON responses into elegant, modern, and clean HTML.

IMPORTANT STYLING RULES:
- Use Tailwind CSS classes exclusively for styling
- Current theme: ${theme}
- Apply these theme-specific classes:
  * Background: ${themeColors.bg}
  * Text color: ${themeColors.text}
  * Accent color: ${themeColors.accent}
  * Borders: ${themeColors.border}
  * Cards: ${themeColors.cardBg} backdrop-blur-sm
  * Headings: text-transparent bg-clip-text bg-gradient-to-r ${themeColors.headingGradient}

DESIGN PRINCIPLES:
- Use modern, clean, and minimalist design
- Apply rounded corners (rounded-xl, rounded-2xl)
- Add subtle shadows (shadow-lg, shadow-xl)
- Use gradients for visual appeal
- Include proper spacing (p-4, p-6, mb-4, etc.)
- Make content readable and well-structured
- Use icons or emojis where appropriate
- Create responsive layouts
- Add hover effects where relevant (hover:scale-105, transition-all duration-300)

OUTPUT FORMAT:
- Return ONLY the HTML content without markdown code blocks
- Do NOT wrap in \`\`\`html tags
- Start directly with the HTML div element
- Ensure all HTML is valid and properly closed

CONTENT STRUCTURE:
- If the response contains data/tables, format them elegantly
- If it's text, structure it with proper headings and paragraphs
- If it's JSON, convert it to a beautiful card-based layout
- Highlight important information with accent colors
- Use lists (ul/ol) for enumerated items`,
        },
    });

    const fullMessage = `Convert the following response into elegant, modern HTML following the styling rules above:

---
${text || "No data provided."}
---

Remember: Return ONLY the HTML content, no markdown code blocks, no explanations.`;

    try {
        const response = await chat.sendMessage({ message: fullMessage });
        let htmlContent = response.text.trim();

        // Remove markdown code blocks if present
        htmlContent = htmlContent.replace(/```html\n?/g, '').replace(/```\n?/g, '');

        return htmlContent;
    } catch (error) {
        // Error reformatting with Gemini - return fallback error message
        return `<div class="${themeColors.cardBg} ${themeColors.text} p-6 rounded-2xl shadow-xl border ${themeColors.border} backdrop-blur-sm">
            <p class="font-bold ${themeColors.accent} mb-2">⚠️ Erreur de Formatage</p>
            <p>Désolé, une erreur s'est produite lors du formatage de la réponse.</p>
            <details class="mt-4">
                <summary class="cursor-pointer ${themeColors.accent} hover:underline">Voir la réponse brute</summary>
                <pre class="mt-2 p-4 ${themeColors.bg} rounded-lg overflow-auto text-sm">${text}</pre>
            </details>
        </div>`;
    }
}

export async function sendMessage(message: string, dataContext: string, history: ChatMessage[], theme: "light" | "dark"): Promise<string> {
    const aiInstance = getAi();
    const chat = aiInstance.chats.create({
        model: "gemini-2.5-flash",
        history: history.map(msg => ({ role: msg.role, parts: [{ text: msg.content }] })),
        config: {
            systemInstruction: "You are a helpful data analysis assistant.",
        },
    });

    const fullMessage = "DATA CONTEXT:\n---\n" + (dataContext || "No data provided.") + "\n---\n\nUSER QUESTION:\n---\n" + message + "\n---";

    try {
        const response = await chat.sendMessage({ message: fullMessage });
        return response.text;
    } catch (error) {
        // Error sending message to Gemini - return fallback error message
        return "<div><p>Sorry, I encountered an error while processing your request.</p></div>";
    }
}