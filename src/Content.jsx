import {useState} from "react"

export default function Content({contact,onUpdate,onDelete}) {
const [isEditing,setIsEditing] = useState(false)
const [editData,setEditData] = useState({...contact })

function handleChange(event) {
  const {newdata,value } = event.target
  setEditData(prev =>({...prev,[newdata]:value}))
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

if (isEditing) {
  return (
    <div className="bg-[linear-gradient(135deg,rgb(70,68,60),rgb(50,50,46))] border-[rgba(198,189,143,0.3)] items-start">
      <div className="edit-avatar">
        {editData.src ?(<img src={editData.src} alt="Avatar" />):(<i class="fa-solid fa-user"></i>)}
      </div>
      <div className="edit-fields">
        <input className="edit-input" name="name" value={editData.name} onChange={handleChange} placeholder="Full Name" />
        <input className="edit-input" name="phone" value={editData.phone} onChange={handleChange} placeholder="Phone" />
        <input className="edit-input" name="email" value={editData.email} onChange={handleChange} placeholder="Email" />
        <input className="edit-input" name="src" value={editData.src} onChange={handleChange} placeholder="Avatar URL" />
      </div>
      <div className="flex flex-col gap-2 ml-auto shrink-0">
        <button className="btn-save" onClick={handleSave}> <i className="fa-solid fa-check"></i></button>
        <button className="btn-cancel-card" onClick={handleCancel}><i className="fa-solid fa-xmark"></i></button>
      </div>
    </div>
  )
}

  return (
    <div className=" flex justify-around items-center mt-5 gap-4 py-3.5 px-4.5 bg-[linear-gradient(135deg,rgb(58,57,57),rgb(44,44,44))] border border-[rgba(255,255,255,0.08)] rounded-2xl ring-2">
      <div className="card-avatar">
        {contact.src ? (<img src={contact.src} alt={contact.name}/>):(<i class="fa-solid fa-user"></i>)}
      </div>
      <div className="flex gap-25  justify-between">
        <h3 className="text-[25px] text-blue-100">{contact.name}</h3>
        {contact.phone && (<p className="flex text-[20px] items-center gap-2 text-white "><span className="text-[20px] text-yellow-600"><i  className="fa-solid fa-phone"></i> </span>{contact.phone}</p>)}
        {contact.email && (<p className="flex text-[20px] items-center gap-2 text-shadow-amber-50"><span className="text-[25px] text-purple-300"><i className="fa-solid fa-envelope"></i></span> {contact.email}</p>)}
      </div><span></span>
      <div className="flex gap-4">
        <button className="hover:bg-amber-200  rounded-lg text-[18px] text-green-800"  onClick={() => setIsEditing(true)} title="Edit"><i className="fa-solid fa-pen "></i></button>
        <button className="hover:bg-amber-200  rounded-lg text-[18px] text-red-600" onClick={onDelete} title="Delete"><i className="fa-solid fa-trash"></i></button>
      </div>
    </div>
  )
}