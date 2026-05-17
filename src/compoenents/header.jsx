import React from "react";

const header = ({changeuser},pages) => {
    const loggeddinuserdata=JSON.parse(localStorage.getItem("loggedinuser"))
    function deluser(){
        localStorage.setItem('loggedinuser','')
        changeuser('login')
    }
  return (
    <div>
      <nav
        className="flex items-center justify-between px-8 py-4 
bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 
text-white shadow-lg"
      >
        <div>
          <h1 className="text-2xl font-bold">Hello,{loggeddinuserdata.data.fullName} 👋</h1>

          <p className="text-sm text-blue-100">Welcome back</p>
        </div>

        <button onClick={deluser}
          className="px-5 py-2 rounded-xl bg-red-500 hover:bg-red-600 
    transition-all font-semibold shadow-md"
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default header;
