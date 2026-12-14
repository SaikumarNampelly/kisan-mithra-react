import { Account, ID } from "appwrite";
import appwriteClient from ".";

class AppwriteAccount {
  constructor() {
    this.account = new Account(appwriteClient);
  }

  // Create account, log in to set role prefs (keeping session active for profile setup if needed)
  async createAppwriteAccount(email, password, fullname, role, keepSession = false) {
    try {
      const result = await this.account.create({
        userId: ID.unique(),
        email,
        password,
        name: fullname,
      });

      // Clear any stale existing session before creating a new one
      try {
        await this.account.deleteSession({ sessionId: "current" });
      } catch {
        // Ignore if no active session exists
      }

      // Login once to store role in prefs
      await this.account.createEmailPasswordSession({ email, password });
      await this.account.updatePrefs({ role });

      if (!keepSession) {
        await this.account.deleteSession({ sessionId: "current" });
      }

      return result;
    } catch (error) {
      console.error("Signup error:", error);
      throw error;
    }
  }

  // Get current logged-in user
  async getAppwriteUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.error("User Session not found!", error);
      throw error;
    }
  }

  // Login
  async createAppwriteEmailPasswordSession(email, password) {
    try {
      try {
        await this.account.deleteSession({ sessionId: "current" });
      } catch {
        // Ignore if no session exists
      }

      return await this.account.createEmailPasswordSession({ email, password });
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async createPasswordRecovery(email, redirectUrl) {
    return await this.account.createRecovery({ email, url: redirectUrl });
  }

  async updatePasswordRecovery(userId, secret, password) {
    return await this.account.updateRecovery({ userId, secret, password });
  }

  // Logout
  async logout() {
    try {
      return await this.account.deleteSession({
        sessionId: "current",
      });
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  }
}

export default AppwriteAccount;
