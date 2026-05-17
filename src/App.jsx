import React, { useContext, useEffect, useState } from "react";
import Sellerdashboard from "./dashboard/sellerdashboard";
import Userdashboard from "./dashboard/userdashboard";
import Header from "./compoenents/header";
import Register from "./compoenents/register";
import Userlogin from "./compoenents/userlogin";
import { setlocalstorage } from "./localstorage/localstorage";
import { data } from "./context/context";
import userdashboard from "./dashboard/userdashboard";
const App = () => {
  const [logindata, setlogindata] = useState("register");
  const [loggedinuserdata, setloggedinuserdata] = useState(null);
  const details = useContext(data);
  useEffect(function () {
    const data = localStorage.getItem("loggedinuser");
    if (data) {
      const storeddata = JSON.parse(data);
      setlogindata(storeddata.role);
      setloggedinuserdata(storeddata.data);
    }
  }, []);
  const handlelogin = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (e) => e.email === email && e.password === password,
    );
    if (user) {
      setlogindata("user");
      localStorage.setItem(
        "loggedinuser",
        JSON.stringify({ role: "user", data: user }),
      );
    } else {
      const user = details.sellers.find(
        (e) => e.email === email && e.password === password,
      );
      if (user) {
        setlogindata("seller");
        localStorage.setItem(
          "loggedinuser",
          JSON.stringify({ role: "seller", data: user }),
        );
      } else {
        alert("invalid credentials");
      }
    }
  };
  return (
    <div>
      {logindata == "register" && <Register pages={setlogindata} />}
      {logindata == "login" && (
        <Userlogin pages={setlogindata} login={handlelogin} />
      )}
      {logindata == "user" && <Userdashboard changeuser={setlogindata} />}
      {logindata == "seller" && <Sellerdashboard changeuser={setlogindata} />}
    </div>
  );
};

export default App;
