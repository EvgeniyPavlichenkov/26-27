
import {QueryClientProvider, QueryClient} from '@tanstack/react-query'
import { List } from './components/List';
import {Root} from './components/Root';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Root>
        <List />
      </Root>
    </QueryClientProvider>
  );
}


