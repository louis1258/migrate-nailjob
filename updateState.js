const mysql = require('mysql2/promise');
const { MongoClient } = require('mongodb');
const { Types } = require('mongoose');

// Config MongoDB
const mongoConfig = {
  url: 'mongodb://louis1258:Htn%22%401258@34.60.34.86:27017/nailjob?directConnection=true&authSource=admin&appName=mongosh+2.5.3',
  dbName: 'nailjob'
};

async function udpateState() {
  let mongoClient;

  try {

    mongoClient = new MongoClient(mongoConfig.url);
    await mongoClient.connect();
    const db = mongoClient.db(mongoConfig.dbName);
    const storesCollection = db.collection('stores');

    const stores = await storesCollection.find({state : 'OH'}).toArray();
    console.log(stores);
    const operations = stores.map(store => {
      return {
        updateOne: {
          filter: { _id: new Types.ObjectId(store._id) },
          update: { $set: { state: 'Ohio' } }
        }
      }
    });
    if (operations.length > 0) {
        const result = await storesCollection.bulkWrite(operations);
        console.log('Updated count:', result.modifiedCount);
      } else {
        console.log('No documents found with state = OH');
      }
      
    console.log('✅ Migration completed!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    if (mongoClient) await mongoClient.close();
  }
}

udpateState();
