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
    <header className="absolute top-0 left-0 z-10 flex items-center justify-center w-full h-14 xs:h-[64px] sm:h-[15vh] sm:min-h-17.5 sm:max-h-22.5  bg-[rgb(48,46,46)] shadow-[0px_0px_6px_rgba(255,255,255,0.4)] sm:rounded-tl-[25px] sm:rounded-tr-[25px] px-4 xs:px-5 sm:px-6 md:px-8">
      <div className="flex items-center flex-1 min-w-0 max-w-[75%]">
    <input type="search" placeholder="Search Contacts" value={search} onChange={e => onSearchChange(e.target.value)}
          className="
            flex-1 min-w-0
            h-8 xs:h-9 sm:h-11 md:h-12
            pl-3 xs:pl-4 sm:pl-5
            pr-10 xs:pr-11 sm:pr-14
            bg-[rgb(71,70,70)] text-white
            text-xs xs:text-sm sm:text-base md:text-lg
            tracking-wide
            placeholder:text-gray-400
            border-2 border-black rounded-full
            focus:outline-none
            focus:shadow-[0_0_12px_rgba(255,255,255,0.25)]
            transition-shadow duration-200
          "
        />
        <div className="
          relative right-4
          flex items-center justify-center
          h-8 xs:h-9 sm:h-11 md:h-12
          px-2.5 xs:px-3 sm:px-4
          bg-[rgb(27,25,25)] text-white
          text-sm xs:text-base sm:text-xl
          border-l-2 border-white/60
          rounded-r-full
          -ml-1
          cursor-pointer hover:bg-zinc-800
          transition-colors duration-200
          shrink-0
        ">
          <i className="fa-solid fa-magnifying-glass"></i>
        </div>

      </div>
      <button
        onClick={() => setShowModal(true)}
        className="
          flex items-center justify-center shrink-0
          w-8 h-8 xs:w-9 xs:h-9 sm:w-11 sm:h-11 md:w-12 md:h-12
          ml-3 xs:ml-4
          bg-[rgb(107,107,109)] text-white
          text-sm xs:text-base sm:text-lg md:text-xl
          rounded-full
          cursor-pointer
          hover:shadow-[0_0_16px_rgba(255,255,255,0.2)]
          active:scale-95
          transition-all duration-200
        "
      >
        <i className="fa-solid fa-plus"></i>
      </button>

      {showModal && (
        <AddContacts
          closeModal={()=>setShowModal(false)}
          onAddContact={onAddContact}/>
      )}
    </header>
  )
}