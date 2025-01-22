import { useEffect } from 'react'

const useChangeNumbers = (containerName: string, numbers: string) => {
  useEffect(() => {
    console.log(111)
    const container = document.querySelector(containerName)
    const changedNumbers = document.querySelectorAll(numbers)
    if (container && changedNumbers) {
      const containerTop = container.getBoundingClientRect().top

      const onScroll = () => {
        if (window.pageYOffset > containerTop - window.innerHeight / 2) {
          window.removeEventListener('scroll', onScroll)
          changedNumbers.forEach(number => {
            const speed = Number((number as HTMLElement).dataset.speed)
            const interval = setInterval(function () {
              let start = Number(number.innerHTML)
              number.innerHTML = String(++start)
              const end = Number((number as HTMLElement).dataset.end)
              if (start == end) {
                clearInterval(interval)
              }
            }, speed)
          })
        }
      }
      window.addEventListener('scroll', onScroll)

      return () => window.removeEventListener('scroll', onScroll)
    }
  }, [])
}
export default useChangeNumbers
