function List(props) {
  const filteredList = props.list.filter((element) =>
    element.name.toUpperCase().startsWith(props.filter.toUpperCase()),
  );

  return (
    <>
      {props.list.length > 0 ? (
        <ul className="ml-4 flex flex-col gap-2">
          {filteredList.map((listItem, index) => (
            <li
              key={listItem.id ? `fetched-${listItem.id}` : `created-${index}`}
              className="list-inside list-[square]"
            >
              {listItem.name ? listItem.name : "No name"} -{" "}
              {listItem.number ? listItem.number : "No number"}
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
