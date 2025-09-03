import { useState } from "react";
import List from "./components/List";

function App() {
  const [persons, setPersons] = useState([{ name: "Arto Hellas" }]);
  const [newName, setNewName] = useState("");

  return (
    <div className="m-4 flex flex-col gap-2">
      <h1 className="text-4xl font-bold">Phonebook</h1>
      <form
        className="flex flex-col gap-2"
        onChange={(event) => setNewName(event.target.value)}
        onSubmit={(event) => {
          event.preventDefault();
          if (persons.some((person) => person.name === newName)) {
            window.alert(`Entry "${newName}" already exists in the phonebook.`);
          } else {
            setPersons([...persons, { name: newName }]);
          }
        }}
      >
        <div>
          <label className="inline-block border-1 border-black px-2 py-1">
            Name: <input className="p-1" name="name" type="text"></input>
          </label>
        </div>
        <div>
          <button className="border-1 border-black px-4 py-2" type="submit">
            Add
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
