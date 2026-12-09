import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;

export const Container = styled.div`
  padding: 41px 32px 57px;
  background-color: white;
  box-shadow: 0 0 14px 6px rgb(0 0 0 / 10%);
  width: 400px;
  position: relative;
`;

export const TopImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
`;