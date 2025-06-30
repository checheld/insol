const name = 'session_id'
const value = 'true'

const getCookie = () => {
  const matches = document.cookie.match(
    new RegExp('(?:^|; )' + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + '=([^;]*)')
  )
  return !!matches
}

const setCookie = (isAccept: boolean) => {
  const date = new Date()
  if (isAccept) date.setMonth(date.getMonth() + 1)
  else date.setDate(date.getDate() + 1)

  const options = {
    path: 'insolgroup.dev',
    expires: date.toUTCString()
  }
  let updatedCookie = encodeURIComponent(name) + '=' + encodeURIComponent(value)

  for (const optionKey in options) {
    updatedCookie += '; ' + optionKey + '=' + options[optionKey as keyof typeof options]
  }

  document.cookie = updatedCookie
}

export { getCookie, setCookie }
