function List(props) {
  return (
    <ul className="ml-4 flex flex-col gap-2">
      {props.listItems.map((listItem, index) => (
        <li key={`li-${index}`} className="list-inside list-disc">
          {listItem.name}
        </li>
      ))}
    </ul>
  );
}

export default List;
