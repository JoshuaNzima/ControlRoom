import { useState } from "react";
import axios from "axios";
import InputError from "@/components/input-error";
import TextLink from "@/components/text-link";
import { router } from "@inertiajs/react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("supervisor"); 
  const [error, setError] = useState("");

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");

  try {
    const response = await axios.post("/login", {
      email,
      password,
      role,
    });

    // Assuming your backend returns user info in response.data.user
    const user = response.data.user;

    switch (user.role) {
      case 'super-admin':
        router.visit('/super-admin');
        break;
      case 'supervisor':
        router.visit('/supervisor');
        break;
      default:
        router.visit('/dashboard');
    }

  } catch (err: any) {
    setError("Invalid credentials");
    console.error(err);
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Welcome Back
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <InputError
              message={error}
              className="text-red-500 text-sm mt-2"
            />
          )}

          {/* Actions */}
          <button
            type="submit"
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition duration-200"
          >
            Sign In
          </button>
        </form>

        {/* Links */}
        <div className="mt-5 text-center text-sm text-gray-600">
          <TextLink href="/forgot-password">Forgot password?</TextLink>
        </div>
      </div>
    </div>
  );
}
