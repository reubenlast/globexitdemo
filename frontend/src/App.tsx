import "./App.css";
import { ScrollArea } from "./components/ui/scroll-area";
import UserListProvider, {
  UserList,
  UserSearchInput,
} from "./components/user/user-list";

function App() {
  return (
    <div className="h-screen max-w-7xl py-14 mx-auto">
      <UserListProvider>
        <div className="h-full flex flex-col gap-4">
          <div className="sticky top-0 bg-white z-10">
            <UserSearchInput />
          </div>
          <ScrollArea className="h-full">
            <UserList />
          </ScrollArea>
        </div>
      </UserListProvider>
    </div>
  );
}

export default App;
