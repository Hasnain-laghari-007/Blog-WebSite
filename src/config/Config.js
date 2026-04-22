const config = {
  appwriteURL: import.meta.env.VITE_APPWRITE_URL || "",
  projectID: import.meta.env.VITE_APPWRITE_PROJECT_ID || "",
  databaseID: import.meta.env.VITE_APPWRITE_DATABASE_ID || "",
  articlesCollectionID: import.meta.env.VITE_APPWRITE_COLLECTION_ID || "",
  bucketID: import.meta.env.VITE_APPWRITE_BUCKET_ID || ""
}

export default config