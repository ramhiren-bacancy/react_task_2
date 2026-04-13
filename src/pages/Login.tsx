import { use, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate()

  function handleSubmit() {
    if (name !== "Hiren") {
      setErr("Enter Valid Name");
      return;
    }
    if (password != "123") {
      setErr("Enter valid Pass");
      return;
    }

    localStorage.setItem("token", "jhfiusuirewri");

    navigate("/home", {replace:true})

  }

  return (
    <>
      <p className="font-bold text-center text-3xl">Login Form</p>
      <form
        onSubmit={() => handleSubmit()}
        className="border-white text-black flex flex-col gap-2"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Your name"
          className="border border-b-blue-200 text-white"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Your Pass"
          className="border border-b-blue-200 text-white"
        />
        <button className="bg-green-500 text-black rounded- px-2">
          Submit
        </button>
      </form>
    </>
  );
};

export default Login;
