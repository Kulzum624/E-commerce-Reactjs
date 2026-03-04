const FormSelect = ({ label, name, list, defaultValue, size }) => {
  return (
    <div className='form-input-control'>
      <label className='form-label'>
        <span className='form-label-text'>{label}</span>
      </label>
      <select
        name={name}
        id={name}
        className={`form-input ${size || ''}`}
        defaultValue={defaultValue}
      >
        {list.map((item) => {
          return (
            <option key={item} value={item}>
              {item}
            </option>
          );
        })}
      </select>
    </div>
  );
};
export default FormSelect;
