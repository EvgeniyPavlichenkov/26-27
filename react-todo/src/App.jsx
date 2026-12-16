
import { useState } from 'react';
import { List } from './components/List';
import {Root} from './components/Root';
import { ValueContext } from './context/ValueContext';

export default function App() {
  const [value, setValue] = useState(0);
  
  return (
    <Root>
      <ValueContext value={{value, setValue}}>
        <List />
      </ValueContext>
    </Root>
  );
}


