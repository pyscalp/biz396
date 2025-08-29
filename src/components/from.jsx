// src/components/Input.jsx
/**
 * @typedef {Object} InputProps
 * @property {string} id - The unique ID for the input.
 * @property {string} label - The label text for the input.
 * @property {string} [type='text'] - The type of the input (e.g., 'text', 'email', 'password').
 * @property {string} [placeholder=''] - The placeholder text for the input.
 * @property {string} [className=''] - Additional CSS classes for the input.
 * @property {Object} [register] - The register function from react-hook-form.
 * @property {Object} [error] - The error object from react-hook-form.
 */

/**
 * Reusable Input component for forms, integrated with react-hook-form.
 * @param {InputProps} props - The properties for the Input component.
 * @returns {JSX.Element} The rendered input field.
 */
function Input({ id, label, type = 'text', placeholder = '', className = '', register, error }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-primary ${className} ${error ? 'border-red-500' : ''}`}
        {...(register && register(id))}
      />
      {error && <p className="text-red-500 text-xs italic mt-1">{error.message}</p>}
    </div>
  );
}

export default Input;