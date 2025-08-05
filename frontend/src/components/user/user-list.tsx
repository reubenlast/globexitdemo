import { useState, createContext, useContext, forwardRef } from "react";
import SearchInput from "../ui/search-input";
import { CloudAlert, Mail, Phone, UserX } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import useUserList from "@/hooks/use-user-list";
import type { IUser } from "@/types/user";
import { Skeleton } from "../ui/skeleton";
import EmptyState from "../ui/empty-state";
import ErrorState from "../ui/error-state";
import { Table, TableBody, TableCell, TableRow } from "../ui/table";

type ContextType = {
  search: string;
  setSearch: (search: string) => void;
  selectedUser: IUser | null;
  isDialogOpen: boolean;
  openUserDialog: (user: IUser) => void;
  closeUserDialog: () => void;
};

const Context = createContext({} as ContextType);

type UserListProviderProps = {
  children?: React.ReactNode;
};

export default function UserListProvider({ children }: UserListProviderProps) {
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const openUserDialog = (user: IUser) => {
    setSelectedUser(user);
    setIsDialogOpen(true);
  };

  const closeUserDialog = () => {
    setIsDialogOpen(false);
    setSelectedUser(null);
  };

  return (
    <Context.Provider
      value={{
        search,
        setSearch,
        selectedUser,
        isDialogOpen,
        openUserDialog,
        closeUserDialog,
      }}
    >
      {children}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedUser?.name}</DialogTitle>
          </DialogHeader>
          <Table className="text-lg">
            <TableBody>
              {[
                { label: "Phone", value: selectedUser?.phone },
                { label: "Email", value: selectedUser?.email },
                { label: "Hire Date", value: selectedUser?.hire_date },
                { label: "Position", value: selectedUser?.position_name },
                { label: "Department", value: selectedUser?.department },
              ].map((field, index) => (
                <TableRow key={index}>
                  <TableCell>{field.label}</TableCell>
                  <TableCell className="text-muted-foreground whitespace-pre-wrap">
                    {field.value}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow>
                <TableCell colSpan={2}></TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={2}>Additional Information</TableCell>
              </TableRow>
              <TableRow>
                <TableCell
                  colSpan={2}
                  className="text-muted-foreground whitespace-pre-wrap"
                >
                  {selectedUser?.address}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </DialogContent>
      </Dialog>
    </Context.Provider>
  );
}

const useUserListProvider = () => useContext(Context);

const UserSearchInput = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>((props, ref) => {
  const { search, setSearch } = useUserListProvider();
  return (
    <SearchInput
      ref={ref}
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      {...props}
    />
  );
});
UserSearchInput.displayName = "UserSearchInput";

const UserCard = ({ user }: { user: IUser }) => {
  const { openUserDialog } = useUserListProvider();
  const elements = [
    { icon: Phone, text: user.phone },
    { icon: Mail, text: user.email },
  ];
  return (
    <div
      key={user.id}
      className="shadow w-full md:w-[48%] lg:w-[32%] p-6 text-left rounded-2xl min-w-sm hover:shadow-lg hover:cursor-pointer transition-shadow duration-200"
      onClick={() => openUserDialog(user)}
    >
      <p className="text-2xl font-medium">{user.name}</p>
      <div className="flex flex-col gap-4 mt-6">
        {elements.map((el, index) => (
          <div key={index} className="flex flex-row gap-4 items-center">
            <el.icon className="inline-block text-purple-900" strokeWidth={1} />
            <p className="text-md text-muted-foreground">{el.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const UserList = () => {
  const { search } = useUserListProvider();
  const { data, isLoading, isError } = useUserList(search);

  if (isError) {
    return <ErrorState label="Failed to load users" Icon={CloudAlert} />;
  }

  return (
    <>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="w-full h-40" />
          ))}
        </div>
      ) : data && data.length > 0 ? (
        <div className="flex flex-wrap gap-4 px-2">
          {data.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <EmptyState
          label={search ? "No users found" : "No users"}
          Icon={search ? UserX : undefined}
        />
      )}
    </>
  );
};

export { UserListProvider, UserSearchInput, UserList };
