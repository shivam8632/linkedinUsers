import UserList from "./components/UserList";
import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen">
      <div className="w-full mx-auto">
        <header className="py-2 px-3 lg:px-4 bg-black">
          <h1 className="text-3xl font-semibold text-white">
            Profiles — LinkedIn-style CRUD
          </h1>
          <p className="text-sm text-white">
            Headless UI modals, Redux state, axios mock API.
          </p>
        </header>
        <main>
          <UserList />
        </main>
      </div>
    </div>
  );
}
