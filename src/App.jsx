import { useState } from "react"
import Header from "./Header"
import Content from "./Content"
import Weather from "./weather"

export default function App() {
const [contacts, setContacts] = useState([])
const [search, setSearch] = useState("")

function addContact(contact) {
  setContacts(prev => [...prev, { ...contact, id: Date.now() }])
}

function updateContact(id, updatedContact) {
  setContacts(prev =>prev.map(c => (c.id === id ? { ...c, ...updatedContact } : c)))
}

function deleteContact(id) {
  setContacts(prev => prev.filter(c => c.id !== id))
}

const Search = search.toLowerCase();
const filterContacts = [];

for (let i = 0; i < contacts.length; i++) {
  const contact = contacts[i];
if (contact.name.toLowerCase().includes(Search)||contact.phone.includes(Search)||contact.email.toLowerCase().includes(Search)){
filterContacts.push(contact);}
}

return (
<div className="flex justify-center items-center min-h-screen">
 <div className="relative w-[65vw] h-screen my-7.5 bg-zinc-900 border-2 border-white/20 rounded-[25px] shadow-[10px_30px_200px_rgba(0,0,0,0.85)] overflow-hidden">
  <Header onAddContact={addContact} searchQuery={search} onSearchChange={setSearch}/>
    <div className="contact-scroll absolute top-[15vh] left-0 right-0 bottom-0 overflow-y-auto flex flex-col"><Weather/>
      <main className="flex flex-col gap-3 p-5">
        {filterContacts.length === 0 && contacts.length === 0 && (
        <div className="relative top-30 flex flex-col items-center justify-center gap-3 text-zinc-700 select-none py-20">
          <i className="fa-solid fa-address-book text-5xl mb-2"></i>
          <p className="text-xl font-semibold">No contacts yet</p>
          <span className="text-sm text-zinc-700">Click <strong className="text-zinc-500">+</strong> to add your first contact</span>
        </div>
        )}
        {filterContacts.length === 0 && contacts.length > 0 && (
        <div className="flex flex-col items-center justify-center gap-3 text-zinc-700 select-none py-20">
          <i className="fa-solid fa-magnifying-glass text-5xl mb-2"></i>
          <p className="text-xl font-semibold">No results for "{search}"</p>
        </div>)}
        {filterContacts.map(contact => (
          <Content key={contact.id} contact={contact}onUpdate={updated => updateContact(contact.id, updated)}
          onDelete={() => deleteContact(contact.id)}/>
        ))}
      </main>

    </div>
  </div>
</div>  )}