import { useState } from "react";

export default function Login() {
  const [seeLogin, setSeeLogin] = useState<"input" | "see" | "change">("input");
  const [login, setLogin] = useState<string>("0");
  const [password, setPassword] = useState<string>("0");
  return (
    <>
      {seeLogin == "input" ? (
        <form>
          <div>
            <label>Login</label>
            <input
              type="text"
              onChange={(e) => {
                setLogin(e.target.value);
              }}
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
          </div>
          <button
            onClick={() => {
              setSeeLogin("see");
            }}
          >
            Login
          </button>
        </form>
      ) : seeLogin == "see" ? (
        <div>
          <p>Login: {login}</p>
          <p>Password: {password}</p>
          <button
            onClick={() => {
              setSeeLogin("change");
            }}
          >
            Change data
          </button>
        </div>
      ) : (
        <form>
          <div>
            <label>Login</label>
            <input
              type="text"
              onChange={(e) => {
                setLogin(e.target.value);
              }}
              placeholder={login}
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              placeholder={password}
            />
          </div>
          <button
            onClick={() => {
              setSeeLogin("see");
            }}
          >
            Login
          </button>
        </form>
      )}
    </>
  );
}
