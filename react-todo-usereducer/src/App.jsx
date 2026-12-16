
import { List } from './components/List';
import {Root} from './components/Root';
import { ItemsProvider } from './context/ItemsProvider/ItemsProvider';

export default function App() {
  return (
    <ItemsProvider>
      <Root>
        <List />
      </Root>
    </ItemsProvider>
  );
}


