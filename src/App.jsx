import { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("eve.holt@reqres.in");
  const [password, setPassword] = useState("cityslicka");

  const handleLogin = () => {
    axios.post(
      "https://reqres.in/api/login",
      {
        email,
        password
      },
      {
        headers: {
          "x-api-key": "reqres-free-v1"
        }
      }
    )
    .then(({ data }) => {
      localStorage.setItem("token", data.token);
      alert("Успешно! Токен сохранён.");
    })
    .catch((err) => {
      alert("Ошибка: " + err.response.data.error);
    });
  };

  return (
    <div>
      <h2>Вход</h2>
    <label htmlFor="email">Email</label>
    <br />
      <input
        id="email"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <label htmlFor="password">Пароль</label>
      <br />
      <input
        id="password"
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <button onClick={handleLogin}>Войти</button>
    </div>
  );
}

export default App;

