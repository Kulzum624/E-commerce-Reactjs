const FormCheckbox = ({ label, name, defaultValue, size }) => {
  return (
    <div className='form-checkbox-control'>
      <label htmlFor={name} className='form-label'>
        <span className='form-label-text'>{label}</span>
      </label>
      <input
        type='checkbox'
        name={name}
        defaultChecked={defaultValue}
        className={`checkbox checkbox-primary ${size}`}
      />
    </div>
  );
};
export default FormCheckbox;
