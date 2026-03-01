import { useDispatch } from 'react-redux';
import Button from '../../ui/Button';
import { deleteItem } from './cartSlice';

function DeleteItem({ pizzaId, onClick }) {
  const dispatch = useDispatch();

  function handleDeleteItem() {
    dispatch(deleteItem(pizzaId));
    if (onClick) onClick();
  }

  return (
    <Button type={'small'} onClick={handleDeleteItem}>
      Delete
    </Button>
  );
}

export default DeleteItem;
