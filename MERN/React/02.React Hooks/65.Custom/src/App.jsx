import useOnlineStatus from "./hooks/useOnlineStatus";

function App() {
  const isOnline = useOnlineStatus();

  return (
    <div>
      <h2>
        {isOnline
          ? "🟢 You are Online"
          : "🔴 You are Offline"}
      </h2>
    </div>
  );
}

export default App;