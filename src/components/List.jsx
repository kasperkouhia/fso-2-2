function List(props) {
  return (
    <>
      {props.list.length > 0 ? (
        <ul className="ml-4 flex flex-col gap-2">
          {props.list.map((listItem, index) => (
            <li key={`li-${index}`} className="list-inside list-[square]">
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
