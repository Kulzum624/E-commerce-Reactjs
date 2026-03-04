const FormInput = ({ label, name, type, defaultValue, size }) => {
  return (
    <div className='form-input-control'>
      <label className='form-label'>
        <span className='form-label-text'>{label}</span>
      </label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        className={`form-input ${size || ''}`}
      />
    </div>
  );
};
export default FormInput;
