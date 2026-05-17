import React, { useState } from "react";

const register = ({pages}) => {
  const [fullName, setfullName] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  function submithandle(e) {
    e.preventDefault();
    const newuser={fullName,email,password}
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(newuser)
    localStorage.setItem("users", JSON.stringify(users));
     pages('login')
  }
  function changepage(){
    pages('login')
  }
  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-slate-900">
              Create Account
            </h1>
            <p className="text-slate-500 mt-2">Register to get started</p>
          </div>

          <form className="space-y-6" onSubmit={function(e){
            submithandle(e)
          }}>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name
              </label>

              <input
                value={fullName}
                onChange={function (e) {
                  setfullName(e.target.value);
                }}
                type="text"
                placeholder="Enter your full name"
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50 
          focus:outline-none focus:ring-4 focus:ring-violet-100 
          focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email
              </label>

              <input
                value={email}
                onChange={function (e) {
                  setemail(e.target.value);
                }}
                type="email"
                placeholder="Enter your email"
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50 
          focus:outline-none focus:ring-4 focus:ring-violet-100 
          focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <input
                value={password}
                onChange={function(e){
                    setpassword(e.target.value)
                }}
                type="password"
                placeholder="Create a password"
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 bg-slate-50 
          focus:outline-none focus:ring-4 focus:ring-violet-100 
          focus:border-violet-500 transition-all"
              />
            </div>

            <button
              className="w-full py-4 rounded-2xl bg-gradient-to-r 
        from-violet-600 to-purple-600 text-white font-semibold text-lg 
        hover:scale-[1.01] transition-all shadow-lg"
            >
              Register
            </button>
          </form>

          <p className="text-center text-slate-500 mt-8">
            Already have an account?
            <span onClick={changepage}>Login</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default register;
