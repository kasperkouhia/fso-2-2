import { useState, useEffect } from "react";
import listService from "./services/list";
import Notification from "./components/Notification";
import InputField from "./components/InputField";
import Form from "./components/Form";
import List from "./components/List";

function App() {
  const [persons, setPersons] = useState([]);
  useEffect(() => {
    listService.getList().then((response) => setPersons(response));
  }, []);

  const [filter, setFilter] = useState("");

  const [notification, setNotification] = useState("");

  return (
    <div className="m-4 flex flex-col gap-2">
      <h1 className="text-4xl font-bold">Phonebook</h1>
      {notification ? <Notification content={notification} /> : null}
      <InputField
        text="Filter"
        handleChange={(event) => setFilter(event.target.value)}
      />
      <Form
        list={persons}
        listSetter={setPersons}
        notificationSetter={setNotification}
      />
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-bold">Saved numbers</h2>
        <List
          list={persons}
          listSetter={setPersons}
          filter={filter}
          notificationSetter={setNotification}
        />
      </div>
    </div>
  );
}

export default App;
