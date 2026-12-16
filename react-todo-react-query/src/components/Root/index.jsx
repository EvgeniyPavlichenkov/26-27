import {Container, TopImage, Wrapper} from './styles';

export const Root = ({children}) => {
  return (
    <Wrapper>
      <Container>
        <TopImage src='/images/png/topImage.png' />
        {children}
      </Container>
    </Wrapper>
  );
}