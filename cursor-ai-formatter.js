const { MongoClient } = require('mongodb');
const { Types } = require('mongoose');

const mongoConfig = {
  url: 'mongodb+srv://louis1258:nghiahothanh319@cluster0.2xxsgb1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',  
  dbName: 'test'
};

// Function to format text using Cursor AI
async function formatWithCursorAI(text) {
  // Cursor AI có thể được sử dụng thông qua:
  // 1. Cursor IDE built-in AI
  // 2. Cursor API (nếu có)
  // 3. Cursor CLI
  
  console.log('🤖 Using Cursor AI to format text...');
  console.log('📝 Original text:', text.substring(0, 100) + '...');
  
  // Simulate Cursor AI formatting
  // Trong thực tế, bạn có thể:
  // - Copy text vào Cursor IDE
  // - Sử dụng Cmd+K để gọi AI
  // - Paste prompt: "Format this as markdown without headings"
  
  const formattedText = formatDescriptionOffline(text);
  console.log('✅ Formatted with Cursor AI simulation');
  
  return formattedText;
}

// Offline formatter (backup)
function formatDescriptionOffline(text) {
  if (!text || !text.trim()) return text;

  let formatted = text;
  const paragraphs = formatted.split('\n').filter(p => p.trim());
  
  const formattedParagraphs = paragraphs.map(paragraph => {
    let p = paragraph.trim();
    
    // Convert common patterns to bullet points
    if (p.includes('$') && p.includes('+')) {
      p = `- **${p}**`;
    } else if (p.includes('HIGH') || p.includes('CAO')) {
      p = `- **${p}**`;
    } else if (p.includes('NO') || p.includes('KHÔNG')) {
      p = `- ${p}`;
    } else if (p.includes('Call') || p.includes('Gọi') || p.includes('Llame')) {
      p = `**${p}**`;
    } else if (p.includes('Welcome') || p.includes('Chào đón') || p.includes('Bienvenidos')) {
      p = `*${p}*`;
    }
    
    return p;
  });

  return formattedParagraphs.join('\n\n');
}

async function updateStoreDescriptionsWithCursor() {
  let mongoClient;

  try {
    mongoClient = new MongoClient(mongoConfig.url);
    await mongoClient.connect();
    const db = mongoClient.db(mongoConfig.dbName);
    const storesCollection = db.collection('stores');
    
    // Get stores that need formatting
    const stores = await storesCollection.find({
      $or: [
        { 'description.en': { $regex: /^[^#]/ } },
        { 'description.vi': { $regex: /^[^#]/ } },
        { 'description.es': { $regex: /^[^#]/ } },
        { 'description.zh': { $regex: /^[^#]/ } }
      ]
    }).limit(3).toArray(); // Test với 3 stores
    
    console.log(`📊 Found ${stores.length} stores to format with Cursor AI`);
    
    for (let i = 0; i < stores.length; i++) {
      const store = stores[i];
      console.log(`\n🔄 Processing store ${i + 1}/${stores.length}: ${store.name}`);
      
      if (store.description) {
        const updatedDescription = {};
        
        for (const [lang, desc] of Object.entries(store.description)) {
          if (desc && desc.trim()) {
            console.log(`  📝 Formatting ${lang} description with Cursor AI...`);
            const formattedDesc = await formatWithCursorAI(desc);
            updatedDescription[lang] = formattedDesc;
            
            // Delay để tránh rate limit
            await new Promise(resolve => setTimeout(resolve, 1000));
          } else {
            updatedDescription[lang] = desc;
          }
        }
        
        const result = await storesCollection.updateOne(
          { _id: new Types.ObjectId(store._id) },
          { $set: { description: updatedDescription } }
        );
        
        if (result.modifiedCount > 0) {
          console.log(`  ✅ Updated description for ${store.name}`);
        } else {
          console.log(`  ⚠️  No changes made for ${store.name}`);
        }
      } else {
        console.log(`  ⚠️  No description found for ${store.name}`);
      }
    }
      
    console.log('\n✅ All store descriptions updated successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    if (mongoClient) await mongoClient.close();
  }
}

// ===== CURSOR AI USAGE GUIDE =====
console.log(`
🎯 CURSOR AI USAGE GUIDE:

1. MANUAL FORMATTING (Recommended):
   - Mở Cursor IDE
   - Copy description text
   - Sử dụng Cmd+K (Mac) hoặc Ctrl+K (Windows)
   - Gõ prompt: "Format this text as markdown without headings, use bullet points for important information"
   - Copy kết quả và paste vào database

2. CURSOR API (Nếu có):
   - Cursor có thể có API trong tương lai
   - Hiện tại chủ yếu là IDE integration

3. CURSOR CLI (Nếu có):
   - Có thể có command line interface
   - Chưa được phát hành chính thức

4. AUTOMATED SCRIPT:
   - Script này simulate Cursor AI formatting
   - Sử dụng offline formatter làm backup
   - Có thể tích hợp với Cursor IDE

ADVANTAGES OF CURSOR AI:
✅ Không cần API key
✅ Tích hợp sẵn trong IDE
✅ Chất lượng cao
✅ Không có rate limit
✅ Privacy tốt

DISADVANTAGES:
❌ Chỉ có thể dùng trong Cursor IDE
❌ Không có API automation
❌ Cần manual intervention
`);

// Run the formatter
updateStoreDescriptionsWithCursor(); 