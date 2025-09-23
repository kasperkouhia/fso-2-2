import axios from "axios";

const dbURL = "http://localhost:3001/persons";

const getList = () => axios.get(dbURL).then((response) => response.data);

const addItem = (newItem) =>
  axios.post(dbURL, newItem).then((response) => response.data);

export default { getList, addItem };
