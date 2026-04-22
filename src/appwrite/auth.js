import config from "../config/Config.js";

import { Client, Account, ID } from "appwrite";

export class AuthService {
  client;
  account;
  constructor() {
    this.client = new Client()
      .setEndpoint(config.appwriteURL)
      .setProject(config.projectID);
    this.account = new Account(this.client);
  }
  async createAccount({ email, password, name }) {
    try {
      const user = await this.account.create(
        ID.unique(),
        email,
        password,
        name,
      );
      if (user) {
        // call login method
        return this.login({ email, password });
      } else {
        return user;
      }
    } catch (error) {
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      throw error;
    }
  }

  async getUser() {
  try {
    return await this.account.get();
  } catch (error) {
    if (error.code === 401) {
      // user not logged in → normal case
      return null;
    }
    throw error;
  }
}

  
  async logout(){
    try {
        await this.account.deleteSessions()
    } catch (error) {
        throw error
    }
  }
}

const authService = new AuthService();

export default authService;
