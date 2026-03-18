import React, { useState } from "react";
import { RiAccountCircleLine } from "react-icons/ri";


function Login() {
  const [id, setId] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login API call
    await new Promise((r) => setTimeout(r, 800));
    console.log("Logged in with ID:", id);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
        {/* Green circle icon */}
        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">

            <RiAccountCircleLine className="h-7 w-7 text-green-400"/>
         
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-900 mb-1">ShiftSync</h1>
        <p className="text-gray-500 text-sm mb-8">Sign in to mark attendance</p>

        {/* Single input box */}
        <form onSubmit={handleSubmit}>
          <label className="block text-left text-sm font-medium text-gray-700 mb-2">
            Name or Employee ID
          </label>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent mb-6"
            placeholder="e.g. John Doe EMP001"
            required
          />

          {/* Green button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white font-medium rounded-xl text-sm transition-colors"
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
