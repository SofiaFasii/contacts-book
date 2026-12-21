import './App.css';
import { useSelector } from 'react-redux';
import { useLocalStorage } from './hooks/useLocalStorage';
import ContactForm from './components/ContactsForm';
import Filter from './components/Filter';
import ContactList from './components/ContactsList';

function App() {
  const contacts = useSelector(state => state.contacts)
  useLocalStorage("contact-storage", contacts)
  return (
    <div className='wrapper'>
      <h1>Phonebook</h1>
      <ContactForm/>
      <Filter/>
      <ContactList/>
    </div>
  );
}

export default App;
