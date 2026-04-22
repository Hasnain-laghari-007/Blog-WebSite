import config from "../config/Config";
import { Client, TablesDB, ID, Query, Storage } from "appwrite";

export class databaseService {
  client;
  database;
  storage;
  constructor() {
    this.client = new Client()
      .setEndpoint(config.appwriteURL)
      .setProject(config.projectID);
    this.database = new TablesDB(this.client);
    this.storage = new Storage(this.client);
  }
  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.database.createRow(
        config.databaseID,
        config.articlesCollectionID,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
          userId,
        },
      );
    } catch (error) {
      throw error;
    }
  }
  async UpdatePost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.database.updateRow(
        config.databaseID,
        config.articlesCollectionID,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
        },
      );
    } catch (error) {
      throw error;
    }
  }
  async deletePost(slug) {
    try {
      await this.database.deleteRow(
        config.databaseID,
        config.articlesCollectionID,
        slug,
      );
      return true;
    } catch (error) {
      console.log("Error is : ", error);
      return false;
    }
  }
  async getPost(slug) {
    try {
      return await this.database.getRow(
        config.databaseID,
        config.articlesCollectionID,
        slug,
      );
    } catch (error) {
      console.log("error occured while getting post : ", error);
      return false;
    }
  }
  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.database.listRows(
        config.databaseID,
        config.articlesCollectionID,
        queries,
      );
    } catch (error) {
      console.log("Error occurred while getting posts", error);
      return false;
    }
  }

  //Storage services

  async uploadFile(file) {
    try {
      return await this.storage.createFile(config.bucketID, ID.unique(), file);
    } catch (error) {
      console.log("Error occurred while uploading file : ", error);
      return false;
    }
  }

  async fileDelete(fileId) {
    try {
      await this.storage.deleteFile(config.bucketID, fileId);
      return true;
    } catch (error) {
      console.log("Error occurred while deleting file : ", error);
      return false;
    }
  }

  FilePreview(fileId) {
    return this.storage
      .getFilePreview(config.bucketID, fileId)
      .replace("/preview", "/view");
  }
}

const data_base_service = new databaseService();
export default data_base_service;
