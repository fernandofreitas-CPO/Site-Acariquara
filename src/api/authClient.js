// @ts-nocheck
const STORAGE_USERS_KEY = 'local_auth_users';
const STORAGE_SESSION_KEY = 'local_auth_session';
const STORAGE_OTP_KEY = 'local_auth_otp';
const STORAGE_RESET_KEY = 'local_auth_reset';
const STORAGE_TOKEN_KEY = 'local_auth_token';

const getUsers = () => JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '[]');
const saveUsers = (users) => localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
const getSession = () => JSON.parse(localStorage.getItem(STORAGE_SESSION_KEY) || 'null');
const clearSession = () => {
  localStorage.removeItem(STORAGE_SESSION_KEY);
  localStorage.removeItem(STORAGE_TOKEN_KEY);
};

const createToken = () => `${Math.random().toString(36).slice(2)}.${Date.now()}`;
const createOtpCode = () => '123456';

const findUser = (email) => getUsers().find((user) => user.email.toLowerCase() === email.toLowerCase());

const auth = {
  me: async () => {
    const session = getSession();
    if (!session) {
      throw new Error('Not authenticated');
    }
    return session;
  },

  loginViaEmailPassword: async (email, password) => {
    const user = findUser(email);
    if (!user || user.password !== password) {
      throw new Error('Invalid email or password');
    }
    const token = createToken();
    localStorage.setItem(STORAGE_TOKEN_KEY, token);
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify({ email: user.email, name: user.name || user.email, role: user.role || 'user' }));
    return { access_token: token };
  },

  loginWithProvider: (provider, redirectUrl = '/') => {
    const email = `${provider.toLowerCase()}@local.auth`;
    const session = {
      email,
      name: `${provider} User`,
      provider,
      role: 'user'
    };
    localStorage.setItem(STORAGE_TOKEN_KEY, createToken());
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(session));
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  },

  register: async ({ email, password }) => {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }
    if (findUser(email)) {
      throw new Error('A user with this email already exists');
    }
    const users = getUsers();
    users.push({ email, password, name: email.split('@')[0], role: 'user' });
    saveUsers(users);
    localStorage.setItem(`${STORAGE_OTP_KEY}:${email.toLowerCase()}`, createOtpCode());
    return { email };
  },

  verifyOtp: async ({ email, otpCode }) => {
    const storedOtp = localStorage.getItem(`${STORAGE_OTP_KEY}:${email.toLowerCase()}`);
    if (!storedOtp || storedOtp !== otpCode) {
      throw new Error('Invalid verification code');
    }
    const user = findUser(email);
    if (!user) {
      throw new Error('User not found');
    }
    const token = createToken();
    localStorage.setItem(STORAGE_TOKEN_KEY, token);
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify({ email: user.email, name: user.name || user.email, role: user.role || 'user' }));
    localStorage.removeItem(`${STORAGE_OTP_KEY}:${email.toLowerCase()}`);
    return { access_token: token };
  },

  resendOtp: async (email) => {
    const user = findUser(email);
    if (!user) {
      return;
    }
    localStorage.setItem(`${STORAGE_OTP_KEY}:${email.toLowerCase()}`, createOtpCode());
  },

  resetPasswordRequest: async (email) => {
    const user = findUser(email);
    if (!user) {
      return;
    }
    const resetToken = createToken();
    localStorage.setItem(`${STORAGE_RESET_KEY}:${resetToken}`, email.toLowerCase());
    return { resetToken };
  },

  resetPassword: async ({ resetToken, newPassword }) => {
    if (!resetToken || !newPassword) {
      throw new Error('Invalid reset request');
    }
    const email = localStorage.getItem(`${STORAGE_RESET_KEY}:${resetToken}`);
    if (!email) {
      throw new Error('Invalid or expired reset token');
    }
    const users = getUsers();
    const user = users.find((item) => item.email.toLowerCase() === email);
    if (!user) {
      throw new Error('User not found');
    }
    user.password = newPassword;
    saveUsers(users);
    localStorage.removeItem(`${STORAGE_RESET_KEY}:${resetToken}`);
    return { success: true };
  },

  setToken: (token) => {
    if (!token) {
      return;
    }
    localStorage.setItem(STORAGE_TOKEN_KEY, token);
  },

  logout: (redirectUrl) => {
    clearSession();
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  }
};

export const authClient = { auth };