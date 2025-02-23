export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    const API_KEY = process.env.GEMINI_API_KEY;

    try {
        const { message } = req.body;
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: message }] }]
            })
        });

        const data = await response.json();
        res.status(200).json({ reply: data?.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't understand that." });

    } catch (error) {
        console.error("API Error:", error);
        res.status(500).json({ error: "Failed to fetch AI response" });
    }
}
