import axios from "axios";

const baseUrl = "http://localhost:3001/persons";

const getList = () => axios.get(baseUrl).then((response) => response.data);

const addItem = (newItem) =>
  axios.post(baseUrl, newItem).then((response) => response.data);

const removeItem = (targetId) =>
  axios.delete(`${baseUrl}/${targetId}`).then((response) => response.data);

const updateItem = (targetId, updatedValue) =>
  axios
    .put(`${baseUrl}/${targetId}`, updatedValue)
    .then((response) => response.data);

export default { getList, addItem, removeItem, updateItem };
