import { AuthProvider } from "react-admin";
import axios from "axios";

interface LoginParams {
  username: string;
  password: string;
}

interface CheckParamsErr {
  status: number;
}

export const authProvider: AuthProvider = {
  // 🔐 Khi user đăng nhập
  login: async ({ username, password }: LoginParams) => {
    try {
      const response = await axios.post(
        "http://localhost:8080/api/login",
        {
          email: username,
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        },
      );

      const token = response.data["jwt-token"];
      if (!token) {
        throw new Error("Token không tồn tại trong phản hồi.");
      }

      // ✅ Lưu token và username
      localStorage.setItem("jwt-token", token);
      localStorage.setItem("username", username);

      // ✅ Lấy thông tin user để lưu cartId
      const userResponse = await axios.get(
        `http://localhost:8080/api/public/users/email/${username}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const cartId = userResponse.data.cart?.cartId;
      if (cartId) {
        localStorage.setItem("cartId", cartId);
      }

      return Promise.resolve();
    } catch (error: any) {
      console.error("❌ Login failed:", error);
      return Promise.reject(
        new Error("Sai tài khoản hoặc mật khẩu. Vui lòng thử lại."),
      );
    }
  },

  // 🚪 Khi user logout
  logout: () => {
    localStorage.removeItem("jwt-token");
    localStorage.removeItem("username");
    localStorage.removeItem("cartId");
    return Promise.resolve();
  },

  // 🚫 Khi API trả lỗi (401 / 403)
  checkError: ({ status }: CheckParamsErr) => {
    if (status === 401 || status === 403) {
      localStorage.removeItem("jwt-token");
      localStorage.removeItem("username");
      localStorage.removeItem("cartId");
      return Promise.reject();
    }
    return Promise.resolve();
  },

  // ✅ Kiểm tra đăng nhập
  checkAuth: () => {
    return localStorage.getItem("jwt-token")
      ? Promise.resolve()
      : Promise.reject();
  },

  // 🔐 Kiểm tra quyền (tạm thời cho phép tất cả)
  getPermissions: () => Promise.resolve(),
};
