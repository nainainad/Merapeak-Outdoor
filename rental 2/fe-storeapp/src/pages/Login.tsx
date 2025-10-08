import React, {
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Trees,
  Tent,
} from "lucide-react";
import api, {
  login,
} from "../api/axios";
// Main Login component
const Login = () => {
  const navigate =
    useNavigate();
  const [
    email,
    setEmail,
  ] = useState("");
  const [
    password,
    setPassword,
  ] = useState("");
  const [
    showPassword,
    setShowPassword,
  ] = useState(false);
  const [
    loading,
    setLoading,
  ] = useState(false);
  const [
    error,
    setError,
  ] = useState("");

  const handleLogin =
    async (
      e: React.MouseEvent<HTMLButtonElement>
    ) => {
      e.preventDefault();
      setLoading(true);
      setError("");

      // Validasi input
      if (
        !email.trim() ||
        !password.trim()
      ) {
        setError(
          "Email dan password wajib diisi!"
        );
        setLoading(
          false
        );
        return;
      }

      try {
        const data =
          (await login({
            email,
            password,
          })) as {
            access_token?: string;
            message?: string;
          };

        if (
          data.access_token
        ) {
          // Login berhasil - simpan token
          localStorage.setItem(
            "adminToken",
            data.access_token
          );

          // Fetch profile data
          api.defaults.headers.common[
            "Authorization"
          ] = `Bearer ${data.access_token}`;
          const profileResponse =
            await api.get(
              "/admin/profile"
            );
          const userData =
            profileResponse.data as {
              adminId: number;
              email: string;
              nama: string;
              firstName?: string;
              lastName?: string;
              role: string;
            };

          console.log(
            "Profile response:",
            profileResponse
          );
          console.log(
            "UserData from API:",
            userData
          );

          // Validasi data user sebelum menyimpan
          if (
            !userData ||
            !userData.adminId ||
            !userData.email
          ) {
            console.error(
              "Invalid user data received from API:",
              userData
            );
            setError(
              "Data user tidak valid. Silakan coba lagi."
            );
            setLoading(
              false
            );
            return;
          }

          // Combine firstName and lastName for display name, fallback to nama if not available
          const displayName =
            `${
              userData.firstName ||
              ""
            } ${
              userData.lastName ||
              ""
            }`.trim() ||
            userData.nama ||
            "Admin";

          // Simpan data user
          const userObject =
            {
              id: userData.adminId,
              username:
                userData.email,
              name: displayName,
              role: userData.role,
              loginTime:
                new Date().toISOString(),
            };

          console.log(
            "User object to store:",
            userObject
          );
          localStorage.setItem(
            "adminUser",
            JSON.stringify(
              userObject
            )
          );

          console.log(
            "Login berhasil!"
          );

          // Dispatch custom event to notify App component of auth change
          window.dispatchEvent(
            new Event(
              "authChange"
            )
          );

          navigate(
            "/admin/dashboard"
          );
        } else {
          setError(
            "Login gagal: Token tidak diterima"
          );
        }
      } catch (err: any) {
        console.error(
          "Terjadi kesalahan:",
          err
        );
        if (
          err.response
            ?.data
            ?.message
        ) {
          setError(
            err.response
              .data
              .message
          );
        } else {
          setError(
            "Terjadi kesalahan koneksi. Pastikan backend berjalan."
          );
        }
      } finally {
        setLoading(
          false
        );
      }
    };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Trees Animation */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 text-gray-600 animate-pulse-slow">
          <Trees
            size={80}
          />
        </div>
        <div
          className="absolute top-40 right-20 text-gray-600 animate-pulse-slow"
          style={{
            animationDelay:
              "1s",
          }}
        >
          <Tent
            size={60}
          />
        </div>
        <div
          className="absolute bottom-20 left-20 text-gray-600 animate-pulse-slow"
          style={{
            animationDelay:
              "0.5s",
          }}
        >
          <Trees
            size={100}
          />
        </div>
        <div
          className="absolute bottom-40 right-10 text-gray-600 animate-pulse-slow"
          style={{
            animationDelay:
              "1.5s",
          }}
        >
          <Tent
            size={70}
          />
        </div>
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0">
        {[
          ...Array(20),
        ].map(
          (_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gray-500 rounded-full opacity-20 animate-bounce"
              style={{
                left: `${
                  Math.random() *
                  100
                }%`,
                top: `${
                  Math.random() *
                  100
                }%`,
                animationDelay: `${
                  Math.random() *
                  2
                }s`,
                animationDuration: `${
                  2 +
                  Math.random() *
                    2
                }s`,
              }}
            />
          )
        )}
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Welcome Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center mb-4">
            <div className="bg-gradient-to-r from-green-400 to-blue-500 p-3 rounded-full">
              <Tent className="text-white w-8 h-8" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            Hallo Admin!
          </h1>
          <p className="text-gray-300 text-lg">
            Sistem
            Manajemen
            Rental Alat
            Kemping
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-gray-600 bg-opacity-40 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-gray-500 border-opacity-20">
          <h2 className="text-2xl font-bold text-center text-white mb-8 tracking-wider">
            LOGIN
          </h2>

          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 border-opacity-50 text-red-200 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          <div className="space-y-6">
            {/* Email Input */}
            <div className="relative">
              <input
                type="email"
                value={
                  email
                }
                onChange={(
                  e
                ) =>
                  setEmail(
                    e
                      .target
                      .value
                  )
                }
                placeholder="Email"
                className="w-full px-6 py-4 bg-gray-300 bg-opacity-90 text-gray-800 rounded-full border-0 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-30 transition-all duration-300 placeholder-gray-600 font-medium text-lg"
                required
              />
            </div>

            {/* Password Input */}
            <div className="relative">
              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={
                  password
                }
                onChange={(
                  e
                ) =>
                  setPassword(
                    e
                      .target
                      .value
                  )
                }
                placeholder="Password"
                className="w-full px-6 py-4 bg-gray-300 bg-opacity-90 text-gray-800 rounded-full border-0 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-30 transition-all duration-300 placeholder-gray-600 font-medium text-lg pr-14"
                required
              />
              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                {showPassword ? (
                  <EyeOff
                    size={
                      20
                    }
                  />
                ) : (
                  <Eye
                    size={
                      20
                    }
                  />
                )}
              </button>
            </div>

            {/* Login Button */}
            <div className="pt-4">
              <button
                type="submit"
                onClick={
                  handleLogin
                }
                disabled={
                  loading
                }
                className="w-full bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white font-bold py-4 rounded-full transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed text-lg tracking-wider shadow-lg"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    MASUK...
                  </div>
                ) : (
                  "LOGIN"
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-sm">
            © 2025
            Camping
            Rental Admin
            System
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
