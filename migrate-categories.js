const mysql = require('mysql2/promise');
const { MongoClient } = require('mongodb');

const mysqlConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nailsupply',
};

// Config MongoDB
const mongoConfig = {
  url: 'mongodb+srv://louis1258:nghiahothanh319@cluster0.2xxsgb1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
  dbName: 'test'
};

async function migrateCategories() {
  let mysqlConnection, mongoClient;

  try {
    // Kết nối MySQL
    mysqlConnection = await mysql.createConnection(mysqlConfig);

    // Kết nối MongoDB
    mongoClient = new MongoClient(mongoConfig.url);
    await mongoClient.connect();
    const db = mongoClient.db(mongoConfig.dbName);
    const categoryCollection = db.collection('categories');

    // Truy vấn danh sách category từ MySQL
    const [categories] = await mysqlConnection.execute(`
      SELECT category_name, category_alias, status
      FROM product_categories
    `);

    for (const category of categories) {
      const { category_name, status } = category;
      const result = await categoryCollection.updateOne(
        { name: category_name },
        { $set: { is_active: status === 1 } }
      );

      if (result.matchedCount > 0) {
        console.log(`✅ Updated: ${category_name} → is_active: ${status === 1}`);
      } else {
        console.log(`⚠️ Not found in MongoDB: ${category_name}`);
      }
    }

    console.log('✅ Migration completed!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    if (mysqlConnection) await mysqlConnection.end();
    if (mongoClient) await mongoClient.close();
  }
}

migrateCategories();
