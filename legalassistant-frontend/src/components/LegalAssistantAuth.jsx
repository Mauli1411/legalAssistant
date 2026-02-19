//src/components/LegalAssistantAuth.jsx
// import React, { useState } from 'react';
// import { Scale, Lock, Mail, User, Eye, EyeOff, Building2 } from 'lucide-react';

// export default function LegalAssistantAuth() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [showPassword, setShowPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     firm: ''
//   });

// //   const handleSubmit = () => {
// //     console.log('Form submitted:', formData);
// //     alert(isLogin ? 'Login successful!' : 'Account created successfully!');
// //   };
// const handleSubmit = async (e) => {
//   e.preventDefault();

//   const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
//   const payload = isLogin
//     ? { email: formData.email, password: formData.password }
//     : { name: formData.name, email: formData.email, password: formData.password, firm: formData.firm };

//   try {
//     const response = await fetch(`${process.env.REACT_APP_API_URL}${endpoint}`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(payload),
//     });

//     if (!response.ok) {
//       throw new Error(`HTTP error! Status: ${response.status}`);
//     }

//     const data = await response.json();
//     console.log("✅ Success:", data);

//     alert(isLogin ? "Login successful!" : "Account created successfully!");
//     window.location.href = "/dashboard";

//   } catch (error) {
//     console.error("❌ Error:", error);
//     alert("Something went wrong! Check console for details.");
//   }
// };


//   const handleChange = (field, value) => {
//     setFormData({
//       ...formData,
//       [field]: value
//     });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
//       {/* Background Pattern */}
//       <div className="absolute inset-0 opacity-10">
//         <div className="absolute inset-0" style={{
//           backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255,255,255,0.05) 50px, rgba(255,255,255,0.05) 51px)`
//         }}></div>
//       </div>

//       <div className="w-full max-w-md relative z-10">
//         {/* Logo and Header */}
//         <div className="text-center mb-8">
//           <div className="flex justify-center mb-4">
//             <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-4 rounded-2xl shadow-2xl">
//               <Scale className="w-12 h-12 text-slate-900" />
//             </div>
//           </div>
//           <h1 className="text-4xl font-bold text-white mb-2">LegalAI Assistant</h1>
//           <p className="text-slate-300">Your intelligent legal companion</p>
//         </div>

//         {/* Auth Card */}
//         <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//           {/* Tab Switcher */}
//           <div className="flex border-b border-slate-200">
//             <button
//               onClick={() => setIsLogin(true)}
//               className={`flex-1 py-4 font-semibold transition-all ${
//                 isLogin
//                   ? 'text-blue-900 border-b-2 border-amber-500 bg-slate-50'
//                   : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
//               }`}
//             >
//               Login
//             </button>
//             <button
//               onClick={() => setIsLogin(false)}
//               className={`flex-1 py-4 font-semibold transition-all ${
//                 !isLogin
//                   ? 'text-blue-900 border-b-2 border-amber-500 bg-slate-50'
//                   : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
//               }`}
//             >
//               Sign Up
//             </button>
//           </div>

//           {/* Form */}
//           <div className="p-8">
//             <div className="space-y-5">
//               {/* Name Field (Sign Up Only) */}
//               {!isLogin && (
//                 <div>
//                   <label className="block text-sm font-medium text-slate-700 mb-2">
//                     Full Name
//                   </label>
//                   <div className="relative">
//                     <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
//                     <input
//                       type="text"
//                       value={formData.name}
//                       onChange={(e) => handleChange('name', e.target.value)}
//                       className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
//                       placeholder="John Doe"
//                     />
//                   </div>
//                 </div>
//               )}

//               {/* Email Field */}
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-2">
//                   Email Address
//                 </label>
//                 <div className="relative">
//                   <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
//                   <input
//                     type="email"
//                     value={formData.email}
//                     onChange={(e) => handleChange('email', e.target.value)}
//                     className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
//                     placeholder="you@lawfirm.com"
//                   />
//                 </div>
//               </div>

//               {/* Law Firm Field (Sign Up Only) */}
//               {!isLogin && (
//                 <div>
//                   <label className="block text-sm font-medium text-slate-700 mb-2">
//                     Law Firm / Organization
//                   </label>
//                   <div className="relative">
//                     <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
//                     <input
//                       type="text"
//                       value={formData.firm}
//                       onChange={(e) => handleChange('firm', e.target.value)}
//                       className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
//                       placeholder="Smith & Associates"
//                     />
//                   </div>
//                 </div>
//               )}

//               {/* Password Field */}
//               <div>
//                 <label className="block text-sm font-medium text-slate-700 mb-2">
//                   Password
//                 </label>
//                 <div className="relative">
//                   <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
//                   <input
//                     type={showPassword ? 'text' : 'password'}
//                     value={formData.password}
//                     onChange={(e) => handleChange('password', e.target.value)}
//                     className="w-full pl-11 pr-12 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
//                     placeholder="••••••••"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
//                   >
//                     {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                   </button>
//                 </div>
//               </div>

//               {/* Forgot Password (Login Only) */}
//               {isLogin && (
//                 <div className="flex justify-end">
//                   <button
//                     type="button"
//                     className="text-sm text-amber-600 hover:text-amber-700 font-medium"
//                   >
//                     Forgot password?
//                   </button>
//                 </div>
//               )}

//               {/* Terms (Sign Up Only) */}
//               {!isLogin && (
//                 <div className="flex items-start">
//                   <input
//                     type="checkbox"
//                     id="terms"
//                     className="mt-1 mr-2 accent-amber-500"
//                   />
//                   <label htmlFor="terms" className="text-sm text-slate-600">
//                     I agree to the{' '}
//                     <span className="text-amber-600 hover:text-amber-700 font-medium cursor-pointer">
//                       Terms of Service
//                     </span>{' '}
//                     and{' '}
//                     <span className="text-amber-600 hover:text-amber-700 font-medium cursor-pointer">
//                       Privacy Policy
//                     </span>
//                   </label>
//                 </div>
//               )}

//               {/* Submit Button */}
//               <button
//                 onClick={handleSubmit}
//                 className="w-full bg-gradient-to-r from-blue-900 to-blue-800 text-white py-3 rounded-lg font-semibold hover:from-blue-800 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//               >
//                 {isLogin ? 'Login to Dashboard' : 'Create Account'}
//               </button>
//             </div>

//             {/* Divider */}
//             <div className="relative my-6">
//               <div className="absolute inset-0 flex items-center">
//                 <div className="w-full border-t border-slate-300"></div>
//               </div>
//               <div className="relative flex justify-center text-sm">
//                 <span className="px-4 bg-white text-slate-500">Or continue with</span>
//               </div>
//             </div>

//             {/* Social Login */}
//             <div className="grid grid-cols-2 gap-3">
//               <button className="flex items-center justify-center px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-all">
//                 <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
//                   <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
//                   <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
//                   <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
//                   <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
//                 </svg>
//                 <span className="text-sm font-medium text-slate-700">Google</span>
//               </button>
//               <button className="flex items-center justify-center px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-all">
//                 <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
//                   <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//                 </svg>
//                 <span className="text-sm font-medium text-slate-700">Facebook</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="text-center mt-6 text-slate-300 text-sm">
//           <p>© 2025 LegalAI Assistant. All rights reserved.</p>
//         </div>
//       </div>
//     </div>
//   );
// }


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function LegalAssistantAuth() {
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({ name: "", email: "", password: "" });
//   const navigate = useNavigate();

//   const toggleForm = () => setIsLogin(!isLogin);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const url = isLogin
//       ? `${process.env.REACT_APP_API_URL}/api/auth/login`
//       : `${process.env.REACT_APP_API_URL}/api/auth/register`;

//     const body = isLogin
//       ? { email: formData.email, password: formData.password }
//       : { name: formData.name, email: formData.email, password: formData.password };

//     try {
//       const res = await fetch(url, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(body),
//       });

//       if (!res.ok) throw new Error("Invalid credentials");

//       const data = await res.json();

//       if (isLogin) {
//         localStorage.setItem("token", data.token);
//         navigate("/dashboard");
//       } else {
//         alert("Registration successful! Please login now.");
//         setIsLogin(true);
//       }
//     } catch (err) {
//       alert("Error: " + err.message);
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <div className="bg-white p-8 rounded-xl shadow-lg w-96">
//         <h2 className="text-2xl font-bold text-center mb-6">
//           {isLogin ? "Login" : "Sign Up"}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {!isLogin && (
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               className="w-full border p-2 rounded"
//               onChange={handleChange}
//               required
//             />
//           )}
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             className="w-full border p-2 rounded"
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             className="w-full border p-2 rounded"
//             onChange={handleChange}
//             required
//           />

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//           >
//             {isLogin ? "Login" : "Sign Up"}
//           </button>
//         </form>

//         <p className="text-center mt-4">
//           {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
//           <button onClick={toggleForm} className="text-blue-500 underline">
//             {isLogin ? "Sign Up" : "Login"}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default LegalAssistantAuth;


import React, { useState } from "react";
import { Scale, Lock, Mail, User, Eye, EyeOff, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LegalAssistantAuth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    firm: "",
  });

  const navigate = useNavigate();
  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          ...(isLogin
            ? {}
            : {
                name: formData.name,
                role: "LAWYER",
              }),
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        alert(errorText || "Something went wrong!");
        return;
      }

      const data = await response.json();

    //   if (isLogin) {
    //     localStorage.setItem("token", data.token);
    //     alert("Login successful!");
    //     navigate("/dashboard");
    //   } else {
    //     alert("Account created successfully! Please log in.");
    //     setIsLogin(true);
    //   }
//     if (isLogin) {
//   // ✅ Save token and email for later API calls
//   localStorage.setItem("token", data.token);
//   localStorage.setItem("email", data.email);

//   alert("Login successful!");

//   // Redirect to dashboard
//   window.location.href = "/dashboard";
// } else {
//   alert("Account created successfully! Please log in.");
//   setIsLogin(true);
// }
if (isLogin) {
  // ✅ Save token and full user info for later pages
  localStorage.setItem("token", data.token);

  // If backend returns user details, store them; else use entered email
  const userData = {
    email: data.email || formData.email,
    name: data.name || "Lawyer",
    role: data.role || "LAWYER",
  };
  localStorage.setItem("user", JSON.stringify(userData));

  alert("Login successful!");
  window.location.href = "/dashboard";
} else {
  alert("Account created successfully! Please log in.");
  setIsLogin(true);
}


    } catch (error) {
      console.error("Error:", error);
      alert("Server error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(255,255,255,0.05) 50px, rgba(255,255,255,0.05) 51px)`,
          }}
        ></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-4 rounded-2xl shadow-2xl">
              <Scale className="w-12 h-12 text-slate-900" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">LegalAI Assistant</h1>
          <p className="text-slate-300">Your intelligent legal companion</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-4 font-semibold transition-all ${
                isLogin
                  ? "text-blue-900 border-b-2 border-amber-500 bg-slate-50"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-4 font-semibold transition-all ${
                !isLogin
                  ? "text-blue-900 border-b-2 border-amber-500 bg-slate-50"
                  : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              }`}
            >
              Sign Up
            </button>
          </div>

          <form className="p-8 space-y-5" onSubmit={handleSubmit}>
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  placeholder="you@lawfirm.com"
                />
              </div>
            </div>

            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Law Firm / Organization
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    value={formData.firm}
                    onChange={(e) => handleChange("firm", e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                    placeholder="Smith & Associates"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  className="w-full pl-11 pr-12 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-900 to-blue-800 text-white py-3 rounded-lg font-semibold hover:from-blue-800 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {isLogin ? "Login to Dashboard" : "Create Account"}
            </button>
          </form>
        </div>

        <div className="text-center mt-6 text-slate-300 text-sm">
          <p>© 2025 LegalAI Assistant. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
