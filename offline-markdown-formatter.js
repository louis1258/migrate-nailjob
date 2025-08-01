const { MongoClient } = require('mongodb');
const { Types } = require('mongoose');

const mongoConfig = {
  url: 'mongodb+srv://louis1258:nghiahothanh319@cluster0.2xxsgb1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',  
  dbName: 'test'
};

// Function to format text without AI
function formatDescriptionOffline(text) {
  if (!text || !text.trim()) return text;

  let formatted = text;

  // 1. Split into paragraphs
  const paragraphs = formatted.split('\n').filter(p => p.trim());
  
  // 2. Format each paragraph
  const formattedParagraphs = paragraphs.map(paragraph => {
    let p = paragraph.trim();
    
    // Convert common patterns to bullet points
    if (p.includes('$') && p.includes('+')) {
      // Salary information
      p = `- **${p}**`;
    } else if (p.includes('HIGH') || p.includes('CAO')) {
      // Important features
      p = `- **${p}**`;
    } else if (p.includes('NO') || p.includes('KHÔNG')) {
      // Benefits/features
      p = `- ${p}`;
    } else if (p.includes('Call') || p.includes('Gọi') || p.includes('Llame')) {
      // Contact information
      p = `**${p}**`;
    } else if (p.includes('Welcome') || p.includes('Chào đón') || p.includes('Bienvenidos')) {
      // Welcome message
      p = `*${p}*`;
    }
    
    return p;
  });

  // 3. Join with proper spacing
  return formattedParagraphs.join('\n\n');
}

async function updateStoreDescriptionsOffline() {
  let mongoClient;

  try {
    mongoClient = new MongoClient(mongoConfig.url);
    await mongoClient.connect();
    const db = mongoClient.db(mongoConfig.dbName);
    const storesCollection = db.collection('stores');
    
    // Get stores that haven't been formatted yet (check if they have markdown formatting)
    const stores = await storesCollection.find({
      $or: [
        { 'description.en': { $regex: /^[^#]/ } }, // Doesn't start with #
        { 'description.vi': { $regex: /^[^#]/ } },
        { 'description.es': { $regex: /^[^#]/ } },
        { 'description.zh': { $regex: /^[^#]/ } }
      ]
    }).toArray();
    
    console.log(`📊 Found ${stores.length} stores to format offline`);
    
    for (let i = 0; i < stores.length; i++) {
      const store = stores[i];
      console.log(`\n🔄 Processing store ${i + 1}/${stores.length}: ${store.name}`);
      
      if (store.description) {
        const updatedDescription = {};
        
        // Format description cho từng ngôn ngữ
        for (const [lang, desc] of Object.entries(store.description)) {
          if (desc && desc.trim()) {
            console.log(`  📝 Formatting ${lang} description...`);
            const formattedDesc = formatDescriptionOffline(desc);
            updatedDescription[lang] = formattedDesc;
          } else {
            updatedDescription[lang] = desc; // Giữ nguyên nếu empty
          }
        }
        
        // Cập nhật vào database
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
      
    console.log('\n✅ All store descriptions formatted offline successfully!');
  } catch (error) {
    console.error('❌ Offline formatting failed:', error);
  } finally {
    if (mongoClient) await mongoClient.close();
  }
}

// Run the offline formatter
updateStoreDescriptionsOffline(); 