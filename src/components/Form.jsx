import { useState } from "react";
import listService from "../services/list";
import utils from "../utils/utils";
import InputField from "./InputField";

function Form(props) {
  const [newName, setNewName] = useState("");
  const [newNum, setNewNum] = useState("");

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();

        // New entries with empty name strings always return false
        const existingEntry = newName
          ? props.list.find((entry) => entry.name === newName)
          : false;

        if (existingEntry) {
          if (
            existingEntry.number !== newNum &&
            window.confirm(
              `An entry for ${newName} already exists in the phonebook. Replace the old number with a new one?`,
            )
          ) {
            listService
              .updateItem(existingEntry.id, {
                ...existingEntry,
                number: newNum,
              })
              .then((updatedItem) =>
                props.listSetter(
                  props.list.map((element) =>
                    element.id === updatedItem.id ? updatedItem : element,
                  ),
                ),
              )
              .then(
                utils.setTimedState(
                  props.notificationSetter,
                  `Number for ${newName} changed.`,
                ),
              );
          }
        } else {
          listService
            .addItem({ name: newName, number: newNum })
            .then((newItem) => props.listSetter([...props.list, newItem]))
            .then(
              utils.setTimedState(
                props.notificationSetter,
                `Added ${newName ? newName : "nameless entry"} to list.`,
              ),
            )
            .catch((error) => {
              utils.setTimedState(
                props.notificationSetter,
                `Unable to create new ${newName ? "" : "nameless "}entry${newName ? ` for ${newName}` : ""}.`,
              );
              console.error(
                "Could not create new entry in list.",
                `Code: ${error.code}`,
              );
            });
        }
      }}
    >
      <h2 className="text-xl font-bold">Add a new entry</h2>
      <InputField
        text="Name"
        handleChange={(event) => setNewName(event.target.value)}
      />
      <InputField
        text="Number"
        handleChange={(event) => setNewNum(event.target.value)}
      />
      <button
        className="self-start border-1 border-black px-4 py-2 hover:cursor-pointer hover:bg-black hover:text-white"
        type="submit"
      >
        Add entry
      </button>
    </form>
  );
}

export default Form;
