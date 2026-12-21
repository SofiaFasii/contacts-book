import { useDispatch, useSelector } from "react-redux";
import { deleteContact } from "../redux/contactsSlice";

export default function ContactList() {
  const dispatch = useDispatch();
  const contacts = useSelector(state => state.contacts)
  const filter = useSelector(state => state.filters)
  const filterContacts = contacts.filter(c => c.name.toLowerCase().includes(filter.toLowerCase()) || c.number.includes(filter))
  return (
    <>
      <ul>
        {filterContacts.map((contact) => (
          <li key={contact.id}>
            {contact.name}: {contact.number}
            <button onClick={() => dispatch(deleteContact(contact.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
