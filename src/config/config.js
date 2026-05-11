const conf={
    projectId: String(import.meta.env.VITE_PROJECT_ID),
    appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
    databaseId: String(import.meta.env.VITE_DATABASE_ID),
    collectionTableId: String(import.meta.env.VITE_COLLECTION_TABLE_ID),
    bucketId: String(import.meta.env.VITE_BUCKET_ID)
}
export default conf;