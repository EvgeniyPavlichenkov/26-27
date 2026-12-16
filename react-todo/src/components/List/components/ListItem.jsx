import styled from "styled-components";
import { Loader } from "../../common/Loader";
import { useDeleteItem, useMarkAsDoneItem } from "../../../data/hooks/useItems";
import { FlagComponent } from "./FlagComponent";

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

export const ListItem = ({item, updateItems}) => {
  const {isLoading: isMarkAsDoneLoading, markAsDone} = useMarkAsDoneItem();
  const {isLoading: isDeleteLoading, deleteItem} = useDeleteItem();

  const onDeleteIconClick = (event) => {
    event.stopPropagation();
    if (confirm(`Вы действительно хотите удалить элемент "${item.title}"?`)) {
      deleteItem(item.id).then(updateItems);
    }
  }

  const isLoading = isMarkAsDoneLoading || isDeleteLoading;

  return (
    <Item $isDone={item.isDone} onClick={() => markAsDone(item.id).then(updateItems)}>
      <Checkbox />
      {item.title}
      <DeleteButton onClick={onDeleteIconClick} />
      {/* {isLoading ? <Loader /> : null} */}
      {isLoading && <Loader />}
      <FlagComponent  />
    </Item>
  )
}