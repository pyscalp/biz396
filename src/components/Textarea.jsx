/**
 * @typedef {Object} TextareaProps
 * @property {string} id - The unique ID for the textarea.
 * @property {string} label - The label text for the textarea.
 * @property {string} [placeholder=''] - The placeholder text for the textarea.
 * @property {string} [className=''] - Additional CSS classes for the textarea.
 * @property {number} [rows=4] - The number of visible text lines.
 * @property {Object} [register] - The register function from react-hook-form.
 * @property {Object} [error] - The error object from react-hook-form.
 */

/**
 * Reusable Textarea component for forms, integrated with react-hook-form.
 * @param {TextareaProps} props - The properties for the Textarea component.
 * @returns {JSX.Element} The rendered textarea field.
 */
function Textarea({ id, label, placeholder = '', className = '', rows = 4, register, error }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      <textarea
        id={id}
        placeholder={placeholder}
        rows={rows}
        className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-primary ${className} ${error ? 'border-red-500' : ''}`}
        {...(register && register(id))}
      ></textarea>
      {error && <p className="text-red-500 text-xs italic mt-1">{error.message}</p>}
    </div>
  );
}

export default Textarea;