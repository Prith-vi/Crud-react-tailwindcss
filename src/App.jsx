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
    <div className="flex justify-center items-start min-h-screen sm:items-center sm:p-4 md:p-6 lg:p-8">
    <div className=" relative w-full h-[100dvh] sm:w-[95vw]   sm:h-[92vh]  sm:rounded-2xl md:w-[85vw]   md:h-[90vh]  md:rounded-[25px] lg:w-[75vw] xl:w-[65vw] 2xl:w-[55vw] bg-zinc-900 border-0 sm:border-2 sm:border-white/20 shadow-[0_20px_80px_rgba(0,0,0,0.8)] overflow-hidden">
      <Header onAddContact={addContact} searchQuery={search} onSearchChange={setSearch}/>
      <div className="absolute left-0 right-0 bottom-0  top-[56px] xs:top-[64px] sm:top-[15vh]  overflow-y-auto flex flex-col  [&::-webkit-scrollbar]:w-[3px]  [&::-webkit-scrollbar-thumb]:bg-white/20  [&::-webkit-scrollbar-thumb]:rounded-full ">
      <Weather />
      <main className="flex flex-col gap-2 sm:gap-3 p-2 xs:p-3 sm:p-4 md:p-5">
      {filterContacts.length === 0 && contacts.length === 0 && (
      <div className="relative top-7 flex flex-col items-center justify-center gap-2 sm:gap-3 text-zinc-700 select-none py-12 sm:py-20 md:py-28 ">
      <i className="fa-solid fa-address-book text-3xl sm:text-4xl md:text-5xl mb-1 sm:mb-2"></i>
      <p className="text-base sm:text-lg md:text-xl font-semibold">No contacts yet</p>
      <span className="text-xs sm:text-sm text-zinc-600 text-center px-6">Click <strong className="text-zinc-500">+</strong> to add your first contact</span>
      </div>)}
      {filterContacts.length=== 0 && contacts.length > 0 && (
        <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 text-zinc-700 select-none py-12 sm:py-20">
        <i className="fa-solid fa-magnifying-glass text-3xl sm:text-4xl md:text-5xl mb-1 sm:mb-2"></i>
        <p className="text-base sm:text-lg md:text-xl font-semibold text-center px-4">No results for "{search}"</p>
        </div>)}
      {filterContacts.map(contact =>(<Content key={contact.id} contact={contact} onUpdate={updated => updateContact(contact.id, updated)} onDelete={()=>deleteContact(contact.id)}/>))}
        </main>
      </div>
    </div>
  </div>
  )
}