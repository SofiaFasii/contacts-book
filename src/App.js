import './App.css';
import ContactForm from './components/ContactsForm';
import Filter from './components/Filter';
import ContactList from './components/ContactsList';

function App() {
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
