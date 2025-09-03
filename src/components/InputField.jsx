function InputField(props) {
  return (
    <label className="inline-block max-w-80 border-1 border-black">
      <span className="inline-block w-1/3 bg-black px-4 py-2 text-white">
        {props.text}:
      </span>
      <input
        className="px-4 py-2 focus:outline-none"
        type="text"
        onChange={props.handleChange}
      ></input>
    </label>
  );
}

export default InputField;
