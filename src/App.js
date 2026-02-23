// Statik değerleri alın ve prop'ları kullanarak dinamik hale getirelim.
// 1. Her bir form elementi için şu değerleri dinamik hale getirin:
//    - 'label id', 'label text', 'input placeholder', 'input type', 'input description' gibi değerleri prop olarak geçirilebilir yapın.
// 2. Tailwind kullanarak aşağıdaki değişiklikleri yapın:
//    - Her bir form elementi arasında daha fazla boşluk bırakmak için margin  kullanın.
//    - Input alanlarına hover sırasında bir border ekleyin ve odaklandığında daha belirgin bir renk kullanın.
// 3. App bileşeninde iki farklı form elementi kullanarak, birinciyi "Email", ikincisini "Password" olarak yapılandırın.

function FormInput({ id, label, type, placeholder, description }) {
  return (
    <div className='max-w-sm p-8'>
      <label
        htmlFor={id}
        className='block text-sm font-medium leading-6 text-gray-900'
      >
        {label}
      </label>
      <div className='mt-2'>
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          className='block w-full rounded-md border border-gray-300 py-1.5 text-gray-900 shadow-sm hover:border-gray-500 focus:ring-2 focus:ring-inset focus:ring-indigo-600 focus:border-indigo-600 sm:text-sm sm:leading-6 px-2'
        />
      </div>
      <p className='mt-2 text-sm text-gray-500'>
        {description}
      </p>
    </div>
  )
}

export default function App() {
  return (
    <form>
      <FormInput id='email' label='Email' type='email' placeholder='you@example.com' description='Bunu sadece spam için kullanacağız.' />
      <FormInput id='password' label='Password' type='password' placeholder='********' description='Bunu sadece spam için kullanacağız.' />
    </form>
  )
}
