import { useState } from "react";
import listService from "../services/list";
import InputField from "./InputField";

function Form(props) {
  const [newName, setNewName] = useState("");
  const [newNum, setNewNum] = useState("");

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        if (props.list.some((person) => person.name === newName)) {
          window.alert(`Entry "${newName}" already exists in the phonebook.`);
        } else {
          listService
            .addItem({ name: newName, number: newNum })
            .then((newItem) => props.listSetter([...props.list, newItem]));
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
  );
}

export default Form;
