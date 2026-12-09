import styled from "styled-components";

const Item = styled.div(({$isDone}) => `
  font-size: 15px;
  padding: 5px 0;
  display: flex;
  gap: 8px;
  align-items: center;
  cursor: pointer;

  ${$isDone ? `
    color: #B5B5BA;
    text-decoration: line-through;
  ` : ''}
`);

const Checkbox = styled.span`
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 6px;
  border: 2px solid #C4C4C4;
`;

const DeleteButton = styled.span`
  display: block;
  width: 20px;
  height: 20px;
  background-image: url(/images/svg/delete.svg);
`;

export const ListItem = ({title, onCheckboxClick, isDone}) => {
  return (
    <Item $isDone={isDone}>
      <Checkbox onClick={onCheckboxClick} />
      {title}
      <DeleteButton />
    </Item>
  )
}