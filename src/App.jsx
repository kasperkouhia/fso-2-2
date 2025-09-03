import { useState } from "react";
import InputField from "./components/InputField";
import List from "./components/List";

function App() {
  const [persons, setPersons] = useState([
    { name: "Arto Hellas", number: "040-123456", id: 1 },
    { name: "Ada Lovelace", number: "39-44-5323523", id: 2 },
    { name: "Dan Abramov", number: "12-43-234345", id: 3 },
    { name: "Mary Poppendieck", number: "39-23-6423122", id: 4 },
  ]);
  const [newName, setNewName] = useState("");
  const [newNum, setNewNum] = useState("");
  const [filtered, setFiltered] = useState([...persons]);

  return (
    <div className="m-4 flex flex-col gap-2">
      <h1 className="text-4xl font-bold">Phonebook</h1>
      <InputField
        text="Filter"
        handleChange={(event) =>
          setFiltered(
            persons.filter((element) =>
              element.name
                .toUpperCase()
                .startsWith(event.target.value.toUpperCase()),
            ),
          )
        }
      />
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
          <h2 className="text-xl font-bold">Add a new number</h2>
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
        <h2 className="text-xl font-bold">Saved numbers</h2>
        <List list={filtered} />
      </div>
    </div>
  );
}

export default App;
