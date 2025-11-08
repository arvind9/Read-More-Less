import {useState} from 'react'
import {
  BgContainer,
  Heading,
  Text,
  Image,
  Description,
  Button,
} from './styledComponents'

const ReadMore = props => {
  const {reactHooksDescription} = props
  const [isReadMore, setIsReadMore] = useState(false)

  const lessDescription = reactHooksDescription.slice(0, 171)

  const onClickMore = () => setIsReadMore(prevState => !prevState)

  return (
    <BgContainer>
      <Heading>React Hooks</Heading>
      <Text>Hooks are a new addition to React</Text>
      <Image
        src="https://assets.ccbp.in/frontend/hooks/react-hooks-img.png"
        alt="react hooks"
      />
      <Description>
        {isReadMore ? reactHooksDescription : lessDescription}
      </Description>
      <Button type="button" onClick={onClickMore}>
        {isReadMore ? 'Read Less' : 'Read More'}
      </Button>
    </BgContainer>
  )
}

export default ReadMore
