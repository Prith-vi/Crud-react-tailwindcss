import {useState} from "react"

function getInitials(name){
  return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0,2)
}
export default function Content({contact,onUpdate,onDelete}) {
const [isEditing,setIsEditing] = useState(false)
const [editData,setEditData] = useState({...contact })

function handleChange(event) {
  const {name,value } = event.target
  setEditData(prev =>({...prev,[name]:value}))
}

function handleSave() {
  if (!editData.name.trim()) 
  return onUpdate(editData)
  setIsEditing(false)
}

function handleCancel() {
  setEditData({...contact})
  setIsEditing(false)
}
const editInputClass = `w-full px-2.5 xs:px-3 py-1.5 xs:py-2 rounded-lg text-xs xs:text-sm text-white bg-white/5 border border-white/15placeholder:text-white/25 focus:outline-none focus:border-[#C6BD8F] focus:shadow-[0_0_8px_rgba(198,189,143,0.25)] transition duration-200`

if (isEditing) {
      return(
      <div className="flex items-start gap-2 xs:gap-3 p-2.5 xs:p-3 sm:p-4 bg-linear-to-br from-[rgb(70,68,60)] to-[rgb(50,50,46)] border border-[rgba(198,189,143,0.3)] rounded-xl xs:rounded-2xl">
        <div className="card-avatar shrink-0 !w-9 !h-9 xs:!w-11 xs:!h-11 sm:!w-[52px] sm:!h-[52px] !text-sm xs:!text-base sm:!text-lg">
          {editData.src?<img src={editData.src} alt="avatar" className="w-full h-full object-cover"/>:<span>{getInitials(editData.name|| "?")}</span>}
        </div>
        <div className="flex-1 flex flex-col gap-1.5 xs:gap-2 min-w-0">
          <input className={editInputClass} name="name"  value={editData.name}  onChange={handleChange} placeholder="Full Name"/>
          <input className={editInputClass} name="phone" value={editData.phone} onChange={handleChange} placeholder="Phone"/>
          <input className={editInputClass} name="email" value={editData.email} onChange={handleChange} placeholder="Email"/>
          <input className={editInputClass} name="src"   value={editData.src}   onChange={handleChange} placeholder="Avatar URL"/>
        </div>
        <div className="flex flex-col gap-1.5 xs:gap-2 shrink-0">
          <button className="btn-save !w-7 !h-7 xs:!w-8 xs:!h-8 sm:!w-[34px] sm:!h-[34px] !text-xs xs:!text-sm"
            onClick={handleSave}>
            <i className="fa-solid fa-check"></i>
          </button>
          <button className="btn-cancel-card !w-7 !h-7 xs:!w-8 xs:!h-8 sm:!w-[34px] sm:!h-[34px] !text-xs xs:!text-sm"
            onClick={handleCancel}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>
    )
  }
  return (
    <div className=" flex items-center gap-2 xs:gap-3 sm:gap-4 p-2.5 xs:p-3 sm:p-4 bg-linear-to-br from-[rgb(58,57,57)] to-[rgb(44,44,44)] border border-white/8 rounded-xl xs:rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(0,0,0,0.5)] active:scale-[0.99]">
      <div className="card-avatar shrink-0 !w-9 !h-9 xs:!w-11 xs:!h-11 sm:!w-[52px] sm:!h-[52px] !text-sm xs:!text-base sm:!text-lg ">
        {contact.src?<img src={contact.src} alt={contact.name} className="w-full h-full object-cover"/>:<span>{getInitials(contact.name)}</span>}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className=" font-semibold text-white truncate text-sm xs:text-base sm:text-[17px] mb-0.5">{contact.name}</h3>
        <div className="flex flex-col xs:flex-col sm:flex-row sm:gap-4">{contact.phone &&(<p className="card-detail !text-[11px] xs:!text-xs sm:!text-sm truncate">
        <i className="fa-solid fa-phone"></i>{contact.phone}</p>)}
        {contact.email &&(<p className="card-detail !text-[11px] xs:!text-xs sm:!text-sm truncate">
        <i className="fa-solid fa-envelope"></i>{contact.email}</p>)}
        </div>
      </div>
      <div className="flex flex-col xs:flex-row sm:flex-col md:flex-row gap-1.5 xs:gap-2 shrink-0 ml-auto">
      <button className="btn-edit !w-7 !h-7 xs:!w-8 xs:!h-8 sm:!w-[34px] sm:!h-[34px] !text-xs xs:!text-sm active:scale-90 transition-transform" onClick={() => setIsEditing(true)} title="Edit">
      <i className="fa-solid fa-pen"></i></button>
      <button className="btn-delete !w-7 !h-7 xs:!w-8 xs:!h-8 sm:!w-[34px] sm:!h-[34px] !text-xs xs:!text-sm active:scale-90 transition-transform"
      onClick={onDelete} title="Delete"><i className="fa-solid fa-trash"></i></button>
      </div>
    </div>)
}