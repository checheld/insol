interface INumber {
  number: string
  subtitle: string
  text: string
}

interface IOffer {
  description: string
  technologies: string
  results: string
  review: string
}

interface ICase {
  numbers: INumber[]
  offer: IOffer
  quote: string
  author: string
}

export interface IProject {
  name: string
  year: string
  type: string
  description: string
  problem: string
  problemStrong: string
  tags: string[]
  image: string
  case: ICase
}
