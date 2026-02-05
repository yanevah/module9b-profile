// src/App.jsx
import UserProfile from "./UserProfile";
import ContactCard from "./ContactCard"; // import the new component

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f4f6f8",
        gap: "40px", // space between the two cards
        padding: "20px"
      }}
    >
      <UserProfile />
      <ContactCard />
    </div>
  );
}

export default App;
