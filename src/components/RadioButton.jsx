import "../styles/RadioButton.css";

const RadioButton = ({
  label,
  name,
  value,
  checked,
  onChange,
}) => {
  return (
    <label className="radio-option">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <span>{label}</span>
    </label>
  );
};

export default RadioButton;