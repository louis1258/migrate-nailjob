// Test Groq API
async function testGroq() {
  const apiKey = 'YOUR_GROQ_API_KEY'; // Cần đăng ký tại https://console.groq.com/
  
  try {
    console.log('🧪 Testing Groq API...');
    
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3-8b-8192',
        messages: [
          {
            role: 'user',
            content: 'Format this as markdown: "Looking for experienced workers doing powder, dip, water hands, high income depending on ability"'
          }
        ],
        max_tokens: 200,
        temperature: 0.7
      })
    });
    
    console.log('📡 Response status:', response.status);
    
    const data = await response.json();
    console.log('📡 Response data:', JSON.stringify(data, null, 2));
    
    if (data.choices && data.choices[0]) {
      console.log('✅ Success! Response:', data.choices[0].message.content);
    } else {
      console.log('❌ No response content');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

console.log(`
🤖 GROQ SETUP:

1. Đăng ký: https://console.groq.com/
2. Lấy API key
3. Cập nhật YOUR_GROQ_API_KEY trong code
4. Chạy: node test-groq.js

Free tier: $5 credit/tháng
`);

// testGroq(); // Uncomment sau khi có API key 