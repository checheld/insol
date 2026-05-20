interface INumber {
  number: string
  subtitle: string
  text: string
}

interface IOffer {
  description: {
    span: string
    b: string
    span1: string
    b1: string
    span2: string
    b2?: string
  }
  technologies: string
  results: string
  review?: string
}

interface ICase {
  numbers: INumber[]
  offer: IOffer
  quote?: string
  author?: string
}

export interface IProject {
  name: string
  identifier: string
  year: string
  type: string
  problem: {
    span: string
    b: string
    span1?: string
    b1?: string
    span2?: string
  }
  tags: string[]
  image: string
  case: ICase
}

export interface Attachment {
  ContentType: string
  Filename: string
  Base64Content: string
}
