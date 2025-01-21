import { useEffect } from 'react'

const useChangeNumbers = (containerName: string, numbers: string) => {
  useEffect(() => {
    const container = document.querySelector(containerName)
    const changedNumbers = document.querySelectorAll(numbers)
    if (container && changedNumbers) {
      const containerTop = container.getBoundingClientRect().top
      window.addEventListener('scroll', function onScroll() {
        if (window.pageYOffset > containerTop - window.innerHeight / 2) {
          this.removeEventListener('scroll', onScroll)
          changedNumbers.forEach(number => {
            const speed = Number((number as HTMLElement).dataset.speed)
            const interval = setInterval(function () {
              let start = Number(number.innerHTML)
              number.innerHTML = String(++start)
              const end = Number((number as HTMLElement).dataset.end)
              if (start == end) clearInterval(interval)
            }, speed)
          })
        }
      })
    }
  }, [])
}
export default useChangeNumbers
