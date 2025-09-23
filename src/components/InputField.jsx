function InputField(props) {
  return (
    <label className="inline-block max-w-80 border-1 border-black">
      <span className="inline-block w-1/3 bg-black px-4 py-2 text-white">
        {props.text}:
      </span>
      <input
        className="w-2/3 px-4 py-2 focus:outline-none"
        name={props.text.toLowerCase()}
        type="text"
        autoComplete="on"
        onChange={props.handleChange}
      />
    </label>
  );
}

export default InputField;
