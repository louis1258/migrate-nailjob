const mysql = require('mysql2/promise');
const { MongoClient, ObjectId } = require('mongodb');

const mysqlConfig = {
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'nailsupply',
};

const mongoConfig = {
  url: 'mongodb+srv://louis1258:nghiahothanh319@cluster0.2xxsgb1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0 ',
  dbName: 'test'
};

async function removeCategory() {
  let mysqlConnection, mongoClient;

  try {
    mysqlConnection = await mysql.createConnection(mysqlConfig);
    mongoClient = new MongoClient(mongoConfig.url);
    await mongoClient.connect();
    const db = mongoClient.db(mongoConfig.dbName);
    const categoryId = new ObjectId("685912d5f878f90c5c46864a");

    // ✅ Tìm danh sách _id của sản phẩm theo category
    const productsToDelete = await db.collection('products')
      .find({ category_id: categoryId }, { projection: { _id: 1 } })
      .toArray();

    const productIds = productsToDelete.map(p => p._id);

    // ✅ Xóa variant
    await db.collection('product_variants').deleteMany({ product_id: { $in: productIds } });

    // ✅ Xóa product
    await db.collection('products').deleteMany({ category_id: categoryId });

    console.log(`✅ Deleted ${productIds.length} products and related variants.`);
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    if (mysqlConnection) await mysqlConnection.end();
    if (mongoClient) await mongoClient.close();
  }
}

removeCategory();
