import React, { createContext, useState, ReactNode } from 'react';
import { User } from '../Types/User';

interface UserContextState {
  users: User[];
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: number) => void;
  logged: boolean;
  setLogged: (value: boolean) => void;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  modal: boolean;
  setModal: (value: boolean) => void;
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const Context = createContext<UserContextState>({} as UserContextState);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [logged, setLogged] = useState<boolean>(false);
  const [currentTab, setCurrentTab] = useState<string>('login');
  const [modal, setModal] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const addUser = (user: User) => {
    setUsers([...users, user]);
  };

  const updateUser = (updated: User) => {
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const login = (email: string, password: string) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      setCurrentUser(found);
      setLogged(true);
      localStorage.setItem('curUserL', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setLogged(false);
    localStorage.setItem('curUserL', 'false');
  };

  return (
    <Context.Provider
      value={{
        users,
        addUser,
        updateUser,
        deleteUser,
        logged,
        setLogged,
        currentTab,
        setCurrentTab,
        modal,
        setModal,
        currentUser,
        setCurrentUser,
        login,
        logout,
      }}
    >
      {children}
    </Context.Provider>
  );
};