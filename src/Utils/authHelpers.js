import AppwriteAccount from "../Appwrite/Account.Services";

const appwriteAccount = new AppwriteAccount();

/**
 * Signs in with email/password and recovers gracefully if an existing browser session is active.
 */
export async function signInWithEmailPassword(
  email,
  password,
  { replaceSession = false } = {}
) {
  const trimmedEmail = email.trim();

  if (replaceSession) {
    try {
      await appwriteAccount.logout();
    } catch {
      // Ignore if no remote session was active
    }
  }

  try {
    const session = await appwriteAccount.createAppwriteEmailPasswordSession(
      trimmedEmail,
      password
    );
    if (!session) throw new Error("Session not created");
  } catch (error) {
    const message = error?.message || "";
    const hasActiveSessionConflict =
      error?.type === "user_session_already_exists" ||
      /session is active/i.test(message);

    if (!hasActiveSessionConflict) {
      throw error;
    }

    await appwriteAccount.logout();
    const retrySession = await appwriteAccount.createAppwriteEmailPasswordSession(
      trimmedEmail,
      password
    );
    if (!retrySession) throw new Error("Session not created");
  }

  const user = await appwriteAccount.getAppwriteUser();
  if (!user) throw new Error("User fetch failed");
  return user;
}

/**
 * Triggers Appwrite password recovery email back to /reset-password.
 */
export async function requestPasswordRecoveryEmail(email) {
  const trimmedEmail = email.trim();
  if (!trimmedEmail) {
    throw new Error("Enter your email first");
  }

  return appwriteAccount.createPasswordRecovery(
    trimmedEmail,
    `${window.location.origin}/reset-password`
  );
}

export async function fetchCurrentAppwriteUser() {
  return appwriteAccount.getAppwriteUser();
}

export async function signOutCurrentSession() {
  return appwriteAccount.logout();
}
