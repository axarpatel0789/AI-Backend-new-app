/**
 * OpenRouter Service
 * Handles all communication with OpenRouter API
 */

const axios = require('axios');
require('dotenv').config();

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const API_KEY = process.env.OPENROUTER_API_KEY;

// Use a simpler model that returns clean responses
const DEFAULT_MODEL = 'openai/gpt-4o-mini'; // Or 'google/gemini-2.0-flash-exp'

/**
 * Fix an error using OpenRouter AI
 */
async function fixError(error, codeContext) {
  try {
    console.log('🤖 Calling OpenRouter API...');

    const response = await axios.post(
      OPENROUTER_API_URL,
      {
        model: DEFAULT_MODEL,
        messages: [
          {
            role: 'system',
            content: 'You are a helpful coding assistant. Return ONLY the fixed code without any explanations, markdown, or additional text.'
          },
          {
            role: 'user',
            content: `Fix this code error:\nError: ${error}\n\nCode to fix:\n${codeContext}\n\nReturn ONLY the fixed code, nothing else.`
          }
        ],
        max_tokens: 300,
        temperature: 0.1
      },
      {
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:3000',
          'X-Title': 'Code Fixer API'
        },
        timeout: 30000
      }
    );

    console.log('✅ OpenRouter API call successful');
    
    // Extract just the fixed code
    const aiResponse = response.data;
    const fixedCode = aiResponse.choices?.[0]?.message?.content || '';
    
    // Clean up the response (remove markdown code blocks if present)
    const cleanFixedCode = fixedCode
      .replace(/```[\w]*\n?/g, '') // Remove code block markers
      .replace(/```/g, '')
      .trim();
    
    return {
      success: true,
      fixedCode: cleanFixedCode,
      rawResponse: aiResponse
    };

  } catch (error) {
    console.error('❌ OpenRouter API Error:', error.message);
    
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
      
      if (error.response.status === 401) {
        throw new Error('Invalid OpenRouter API key');
      }
    }
    
    throw new Error(`OpenRouter API error: ${error.message}`);
  }
}

/**
 * Get available models
 */
async function getModels() {
  try {
    console.log('📋 Fetching models from OpenRouter...');
    
    const response = await axios.get('https://openrouter.ai/api/v1/models', {
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'User-Agent': 'Code-Fixer-API/1.0'
      },
      timeout: 10000
    });
    
    console.log(`✅ Retrieved ${response.data.data?.length || 0} models`);
    return response.data;
    
  } catch (error) {
    console.error('❌ Failed to fetch models:', error.message);
    throw new Error(`Failed to fetch models: ${error.message}`);
  }
}

module.exports = {
  fixError,
  getModels
};