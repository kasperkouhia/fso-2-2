import { useState, useEffect } from "react";
import InputField from "./components/InputField";
import Form from "./components/Form";
import List from "./components/List";

function App() {
  const dbURL = "http://localhost:3001/persons";
  const [persons, setPersons] = useState([]);
  useEffect(() => {
    fetch(dbURL, { method: "GET" })
      .then((response) => response.json())
      .then((data) => setPersons(data));
  }, []);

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
