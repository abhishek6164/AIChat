const {
    GoogleGenerativeAI
} = require("@google/generative-ai");

// Initialize the Gemini API with direct API key
const genAI = new GoogleGenerativeAI('AIzaSyDo21ToEne8btxU9dwozHxwBS0r6_A1Qpk', {
    apiVersion: 'v1'
});

async function generateResponse(prompt) {
    try {
        if (!prompt || typeof prompt !== 'string') {
            throw new Error('Invalid prompt provided');
        }

        // For text-only input, use the gemini-pro model
        const model = genAI.getGenerativeModel({
            model: "models/gemini-pro",
            apiVersion: 'v1'
        });

        const result = await model.generateContent(prompt);

        if (!result || !result.response) {
            throw new Error('No response received from Gemini API');
        }

        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Gemini API Error:", error);
        if (error.message.includes('API key')) {
            throw new Error('Invalid API key configuration. Please check your environment variables.');
        } else if (error.message.includes('models/gemini-pro')) {
            throw new Error('Invalid model configuration. Using corrected model name gemini-1.0-pro');
        }
        throw error;
    }
}

module.exports = {
    generateResponse
};