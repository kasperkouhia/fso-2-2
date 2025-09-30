import listService from "../services/list";
import utils from "../utils/utils";

function List(props) {
  const filteredList = props.list.filter((element) =>
    element.name.toUpperCase().startsWith(props.filter.toUpperCase()),
  );

  return (
    <>
      {props.list.length > 0 ? (
        <ul className="mx-4 grid grid-cols-[max-content] gap-2">
          {filteredList.map((listItem) => (
            <li
              key={listItem.id}
              className="flex items-center justify-between gap-4 border-1 border-black"
            >
              <span className="px-4 py-2">
                {listItem.name ? listItem.name : "No name"} -{" "}
                {listItem.number ? listItem.number : "No number"}
              </span>
              <button
                className="border-l-1 px-4 py-2 hover:cursor-pointer hover:bg-black hover:text-white"
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      `Delete ${listItem.name ? listItem.name : "nameless entry"}?`,
                    )
                  ) {
                    listService
                      .removeItem(listItem.id)
                      .then((response) =>
                        props.listSetter(
                          props.list.filter(
                            (element) => element.id !== response.id,
                          ),
                        ),
                      )
                      .then(
                        utils.setTimedState(
                          props.notificationSetter,
                          `Deleted ${listItem.name ? listItem.name : "nameless entry"} from list.`,
                        ),
                      )
                      .catch((error) => {
                        utils.setTimedState(
                          props.notificationSetter,
                          `Could not delete ${listItem.name ? listItem.name : "nameless entry"} from list.`,
                        );
                        console.error(
                          "Could not delete entry in list.",
                          `Code: ${error.code}`,
                        );
                      });
                  }
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ml-4">No entries found matching filter</p>
      )}
    </>
  );
}

export default List;
