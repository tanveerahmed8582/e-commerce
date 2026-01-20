const FormValidators = (e) => {
  let { name, value } = e.target;
  switch (name) {
    case "name":
      if (!value || value.length === 0) return name + " Feild is Mendatory";
      else if (value.length < 3 || value.length > 200)
        return name + " Feild length must be 3-200 Characters";
      else return "";
    default:
      return "";
  }
};
export default FormValidators;
