import { useState } from "react";
import InputField from "./components/InputField";
import List from "./components/List";

function App() {
  const [persons, setPersons] = useState([{ name: "Arto Hellas" }]);
  const [newName, setNewName] = useState("");
  const [newNum, setNewNum] = useState("");

  return (
    <div className="m-4 flex flex-col gap-2">
      <h1 className="text-4xl font-bold">Phonebook</h1>
      <form
        className="flex flex-col gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (persons.some((person) => person.name === newName)) {
            window.alert(`Entry "${newName}" already exists in the phonebook.`);
          } else {
            setPersons([...persons, { name: newName, number: newNum }]);
          }
        }}
      >
        <div className="flex flex-col gap-2">
          <InputField
            text="Name"
            handleChange={(event) => setNewName(event.target.value)}
          />
          <InputField
            text="Number"
            handleChange={(event) => setNewNum(event.target.value)}
          />
        </div>
        <div>
          <button
            className="border-1 border-black px-4 py-2 hover:cursor-pointer hover:bg-black hover:text-white"
            type="submit"
          >
            Add name
          </button>
        </div>
      </form>
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-bold">Numbers</h2>
        <p>Currently saved numbers:</p>
        <List listItems={persons} />
      </div>
    </div>
  );
}

export default App;
