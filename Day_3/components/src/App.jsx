import "./App.css";
import profile from "./assets/card.png";

function App() {
  return (
    <div className="card">
      <img src={profile} alt="Profile" className="profile-img" />

      <h2>Pradeep Kumar</h2>

      <p>React Developer</p>
    </div>
  );
}

export default App;