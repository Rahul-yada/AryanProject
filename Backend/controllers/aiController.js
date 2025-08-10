// aiController.js
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, 
});


const askOpenAI = async (prompt) => {
  const result = await openai.chat.completions.create({
    model: 'gpt-4o-mini', // ✅ fast, cheap, modern model
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 150,
    temperature: 0.4,
  });

  return result.choices[0].message.content;
};

export const completeCode = async (req, res) => {
  try {
    const output = await askOpenAI(req.body.prompt);
    res.json({ success: true, result: output });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};


export const explainBug = async (req, res) => {
  const { code } = req.body;
  try {
    const output = await askOpenAI(`Explain the bug in this code:\n\n${code}`);
    res.json({ success: true, result: output });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};


export const suggestRefactor = async (req, res) => {
  const { code } = req.body;
  try {
    const output = await askOpenAI(`Suggest improvements and refactor this code:\n\n${code}`);
    res.json({ success: true, result: output });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};


export const summarizeFunction = async (req, res) => {
  const { code } = req.body;
  try {
    const output = await askOpenAI(`Summarize the purpose of this function:\n\n${code}`);
    res.json({ success: true, result: output });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
