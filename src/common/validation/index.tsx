const isValidEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g

const validateEmail = (val: string): string => {
  if (val.trim() === '') return 'Email can not be empty'
  if (!val.match(isValidEmail)) return 'Email is not valid'
  return ''
}

const validateField = (val: string): string => {
  if (val.trim() === '') return 'Field can not be empty'
  if (val.length < 2) return 'Value should be at least 2 chars long'
  return ''
}

export { validateEmail, validateField }
