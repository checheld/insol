import { FC } from 'react'

interface IProps {
  name: string
  email: string
  aboutProject: string
  budget: string
}

export const EmailTemplate: FC<IProps> = ({ name, email, aboutProject, budget }) => (
  <div>
    <h3>
      <b>Name:</b> {name}
    </h3>
    <h3>
      <b>Email:</b> {email}
    </h3>
    <h3>
      <b>About:</b> {aboutProject}
    </h3>
    <h3>
      <b>Budget:</b> {budget}
    </h3>
  </div>
)
