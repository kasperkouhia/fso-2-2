import { useState } from "react";
import InputField from "./components/InputField";
import Form from "./components/Form";
import List from "./components/List";

function App() {
  const [persons, setPersons] = useState([
    { name: "Arto Hellas", number: "040-123456", id: 1 },
    { name: "Ada Lovelace", number: "39-44-5323523", id: 2 },
    { name: "Dan Abramov", number: "12-43-234345", id: 3 },
    { name: "Mary Poppendieck", number: "39-23-6423122", id: 4 },
  ]);
  const [filter, setFilter] = useState("");

  return (
    <div className="m-4 flex flex-col gap-2">
      <h1 className="text-4xl font-bold">Phonebook</h1>
      <InputField
        text="Filter"
        handleChange={(event) => setFilter(event.target.value)}
      />
      <Form list={persons} listSetter={setPersons} />
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-bold">Saved numbers</h2>
        <List list={persons} filter={filter} />
      </div>
    </div>
  );
}

export default App;
