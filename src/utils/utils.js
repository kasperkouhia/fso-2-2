const setTimedState = (stateSetter, stateValue, stateDefaultValue = "") => {
  stateSetter(stateValue);
  setTimeout(() => stateSetter(stateDefaultValue), 5000);
};

export default { setTimedState };
