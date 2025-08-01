// Using built-in fetch (Node.js 18+)

async function testDeepSeek() {
  const apiKey = 'sk-972de5ad5fb94217994764289ac57767';
  
  try {
    console.log('🧪 Testing DeepSeek API...');
    
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'user',
            content: 'Hello, can you format this text as markdown: "Looking for experienced workers doing powder, dip, water hands, high income depending on ability"'
          }
        ],
        max_tokens: 200,
        temperature: 0.7
      })
    });
    
    console.log('📡 Response status:', response.status);
    console.log('📡 Response headers:', response.headers);
    
    const data = await response.json();
    console.log('📡 Response data:', JSON.stringify(data, null, 2));
    
    if (data.choices && data.choices[0]) {
      console.log('✅ Success! Response:', data.choices[0].message.content);
    } else {
      console.log('❌ No response content');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('❌ Full error:', error);
  }
}

testDeepSeek(); 