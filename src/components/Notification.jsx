function Notification(props) {
  return (
    <span className="w-fit border-1 border-black px-4 py-2">
      {props.content}
    </span>
  );
}

export default Notification;
