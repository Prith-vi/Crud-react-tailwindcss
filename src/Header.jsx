import {useState,useEffect } from "react"
import AddContacts from "./AddContacts"

export default function Header({onAddContact,search,onSearchChange }) {
  const [showModal,setShowModal] = useState(false)

  useEffect(() => {
    if (showModal) {
      document.body.classList.add("no-scroll")
    } else {
      document.body.classList.remove("no-scroll")
    }
  }, [showModal])

  return (
    <header className="absolute top-0 left-0 flex w-full items-center justify-center h-[15vh] bg-[rgb(48,46,46)] shadow-[0px_0px_6px_white] rounded-tl-[25px] rounded-tr-[25px] z-10">
      <input className="  border-[5px] border-black w-[75%] h-17.5 rounded-[30px] px-6.75 bg-[rgb(71,70,70)] text-white text-[20px] tracking-[2px] placeholder:text-gray-300 placeholder:text-[18px] placeholder:m-1.25 outline-none"
      type="search" placeholder="Search Contacts" value={search} onChange={event => onSearchChange(event.target.value)}/>
      <i id="search-button" className="fa-solid fa-magnifying-glass"></i>
      <i id="add-user"  className="fa-solid fa-plus" onClick={() => setShowModal(true)}></i>
      {showModal && ( <AddContacts closeModal={() => setShowModal(false)} onAddContact={onAddContact}/> )}
    </header>
  )
}