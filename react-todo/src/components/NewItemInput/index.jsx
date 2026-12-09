import { useState } from "react";
import styled from "styled-components"

const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: '';
    display: block;
    width: 20px;
    height: 20px;
    background-color: #E2E2E2;
    border-radius: 6px;
  }
`;

const Input = styled.input`
  outline: none;
`;

export const NewItemInput = ({saveNewItem}) => {

  const [value, setValue] = useState('');

  const onInputValueChanged = (e) => {
    setValue(e.nativeEvent.target.value);
  }

  const onInputKeyPress = (keyboardEvent) => {
    if (keyboardEvent.code !== 'Enter') {
      return;
    }

    if (value === '') {
      alert('Значение не может быть пустым!');
      return;
    }

    saveNewItem(value);
    setValue('');
  }

  return (
    <Container>
      <Input 
        placeholder="Новая задача..."
        onChange={onInputValueChanged}
        value={value}
        onKeyDown={onInputKeyPress}
      />
    </Container>
  );
}