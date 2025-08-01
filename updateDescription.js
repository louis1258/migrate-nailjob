const { MongoClient } = require('mongodb');
const { Types } = require('mongoose');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const mongoConfig = {
//   url: 'mongodb://louis1258:Htn%22%401258@34.60.34.86:27017/nailjob?directConnection=true&authSource=admin&appName=mongosh+2.5.3',
    url: 'mongodb+srv://louis1258:nghiahothanh319@cluster0.2xxsgb1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',  
    dbName: 'test'
};

const genAI = new GoogleGenerativeAI('AIzaSyCfeox9_EM4bSyeh-2wrSy5EgIcgsBMQik');

async function callGemini() {
    const prompt = `
Tôi có đoạn text như sau:

"xin chao, toi la thanh nghia. toi dang hoc ve api cua chatgpt, va toi muon biet cach format lai van ban nay thanh dang markdown, co tieu de, doan, va gach dau dong cho ro rang."

Làm ơn format lại giúp tôi theo dạng markdown rõ ràng.
    `;

    async function makeRequest() {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    }

    try {
        const response = await makeRequest();
        console.log(response);
    } catch (error) {
        if (error.message.includes('quota')) {
            console.error('❌ Gemini API quota exceeded. Please check your usage limits.');
        } else if (error.message.includes('rate') || error.message.includes('429')) {
            console.error('❌ Rate limit exceeded. Please wait a moment and try again.');
            console.log('⏳ Waiting 3 seconds before retrying...');
            await new Promise(resolve => setTimeout(resolve, 3000));
            try {
                const retryResponse = await makeRequest();
                console.log('✅ Retry successful:');
                console.log(retryResponse);
            } catch (retryError) {
                console.error('❌ Retry also failed:', retryError.message);
            }
        } else {
            console.error('❌ Gemini API error:', error.message);
        }
    }
  }

//     // callGemini();
  
  async function formatDescriptionWithGemini(description) {
    const prompt = `
Format lại đoạn văn bản sau thành dạng markdown rõ ràng, KHÔNG tạo tiêu đề chính, chỉ chia thành các đoạn văn và bullet points cho dễ đọc:

"${description}"

Yêu cầu:
- KHÔNG tạo tiêu đề chính (#)
- Chia thành các đoạn văn rõ ràng
- Sử dụng bullet points (-) cho các thông tin quan trọng
- Giữ nguyên ý nghĩa và thông tin
- Format chuyên nghiệp và dễ đọc
- Bắt đầu trực tiếp với nội dung, không có heading
    `;

    async function makeRequest() {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    }

    try {
        const response = await makeRequest();
        return response;
    } catch (error) {
        if (error.message.includes('quota')) {
            console.error('❌ Gemini API quota exceeded. Please check your usage limits.');
        } else if (error.message.includes('rate') || error.message.includes('429')) {
            console.error('❌ Rate limit exceeded. Please wait a moment and try again.');
            console.log('⏳ Waiting 3 seconds before retrying...');
            await new Promise(resolve => setTimeout(resolve, 3000));
            try {
                const retryResponse = await makeRequest();
                return retryResponse;
            } catch (retryError) {
                console.error('❌ Retry also failed:', retryError.message);
                return description; // Trả về description gốc nếu fail
            }
        } else {
            console.error('❌ Gemini API error:', error.message);
            return description; // Trả về description gốc nếu fail
        }
    }
  }

  async function updateStoreDescriptions() {
    let mongoClient;

  try {
    mongoClient = new MongoClient(mongoConfig.url);
    await mongoClient.connect();
    const db = mongoClient.db(mongoConfig.dbName);
    const storesCollection = db.collection('stores');
    const stores = await storesCollection.find({}).toArray();
    
    console.log(`📊 Found ${stores.length} stores to update`);
    
    for (let i = 0; i < stores.length; i++) {
      const store = stores[i];
      console.log(`\n🔄 Processing store ${i + 1}/${stores.length}: ${store.name}`);
      
      if (store.description) {
        const updatedDescription = {};
        
        // Format description cho từng ngôn ngữ
        for (const [lang, desc] of Object.entries(store.description)) {
          if (desc && desc.trim()) {
            console.log(`  📝 Formatting ${lang} description...`);
            await new Promise(resolve => setTimeout(resolve, 5000));
            const formattedDesc = await formatDescriptionWithGemini(desc);
            updatedDescription[lang] = formattedDesc;
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Delay để tránh rate limit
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
      
    console.log('\n✅ All store descriptions updated successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    if (mongoClient) await mongoClient.close();
  }
}

updateStoreDescriptions();
