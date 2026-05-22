const OpenAI = require('openai');

const generateRoast = async (score, categoryScores) => {
  // Fallback data if no API key or API fails
  const fallbackResponse = {
    roast: "Your screen time is higher than your credit score. You've convinced yourself that knowing niche internet micro-drama is a personality trait. Touch grass immediately.",
    personalityType: score > 70 ? "Doomscroller Supreme" : "Casual Scroller",
    dangerLevel: score > 80 ? "Terminal" : score > 50 ? "High" : "Moderate",
    advice: "Turn off your phone, go outside, and stare at a tree for 20 minutes without recording a TikTok about it.",
    memeIQ: Math.min(100, score + 15).toString()
  };

  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'your_openai_api_key_here') {
    console.log('OpenAI API key missing. Using fallback response.');
    return fallbackResponse;
  }

  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const prompt = `
      Analyze this user's internet habits based on their "Chronically Online" quiz results.
      Overall Score: ${score}/100 (100 is worst)
      Category Data: ${JSON.stringify(categoryScores)}

      Generate a futuristic, cyberpunk, and highly sarcastic analysis of their internet brainrot.
      Return the result in STRICT JSON format with exactly these keys:
      {
        "roast": "A funny, brutal 2-3 sentence roast of their internet habits",
        "personalityType": "A creative internet archetype title (e.g., Doomscrolling Goblin, TikTok Scholar)",
        "dangerLevel": "Must be exactly one of: Safe, Moderate, High, Terminal, Compromised",
        "advice": "1 sentence of humorous advice on how to touch grass",
        "memeIQ": "A number between 0 and 100 representing their internet culture knowledge"
      }
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview", // or gpt-3.5-turbo
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.8,
    });

    const aiData = JSON.parse(response.choices[0].message.content);
    
    // Ensure dangerLevel matches enum
    const validLevels = ['Safe', 'Moderate', 'High', 'Terminal', 'Compromised'];
    if (!validLevels.includes(aiData.dangerLevel)) {
      aiData.dangerLevel = 'High';
    }

    return aiData;

  } catch (error) {
    console.error('OpenAI generation error:', error);
    return fallbackResponse;
  }
};

module.exports = { generateRoast };
