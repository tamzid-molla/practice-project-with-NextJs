
import { MongoClient, ServerApiVersion } from 'mongodb';

export const dbConnect = (collectionName) => {
    const uri =process.env.MONGO_DB_URI;
    const client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      }
    });
    return client.db('simpleNext').collection(collectionName)
}

