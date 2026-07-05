import {useState} from "react"
const Contact = {name: "",phone: "",email: "",src: "" }
const inputClass =
  `w-full px-4 py-2 xs:py-2.5 rounded-xl
  bg-transparent border border-white/60
  text-[rgba(245,222,179,0.85)] text-sm
  placeholder:text-white/35
  focus:outline-none focus:border-[rgb(198,189,143)]
  focus:shadow-[0_0_10px_rgba(198,189,143,0.35)]
  transition duration-200`;
export default function AddContacts({closeModal,onAddContact}){
  const [formData,setFormData] = useState(Contact)
  const [error,setError] = useState({})

function handleChange(event) {
  const {name, value } = event.target;
  setFormData(prev=>({...prev,[name]:value}));
  if (error[name]){setError(prev =>({...prev,[name]: ""}));
  }
}

function check() {
  let newData = {};
    if (formData.name === "" ) {
    newData.name = "Name is required";
    }

  if (formData.phone === "") {newData.phone = "Phone is required";
  }
  return newData;
}
function handleSubmit(event) {
event.preventDefault();
const data = check();

if (data.name||data.phone) {
  setError(data);
  return;
}

onAddContact(formData);
setFormData(Contact);
closeModal();
}
return (
  <div
  className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-smpx-6 xs:px-8 sm:px-10"
  onClick={e => e.target === e.currentTarget && closeModal()}>
    <form onSubmit={handleSubmit}
    className="flex flex-col items-center gap-3 w-full max-w-[320px] xs:max-w-[360px] sm:max-w-100 px-6 xs:px-8 sm:px-10 py-7 xs:py-8 sm:py-10
    rounded-2xl bg-linear-to-br from-[rgb(100,101,102)] via-[rgb(56,56,59)] to-[rgb(46,47,47)]shadow-[0_0_40px_rgba(255,255,255,0.2)]border border-white/10">
    <h2 className="text-base xs:text-lg sm:text-xl font-bold tracking-widest text-white text-center mb-1">Contact Details</h2>
    <div className="flex flex-col gap-3 w-full">
      <div className="flex flex-col gap-1">
          <input className={inputClass} type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange}/>
            {error.name && <span className="text-red-400 text-xs pl-1">{error.name}</span>}
            </div>

      <div className="flex flex-col gap-1">
        <input className={inputClass} type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange}/>
            {error.phone && <span className="text-red-400 text-xs pl-1">{error.phone}</span>}
            </div>
      
        <input className={inputClass} type="email" name="email" placeholder="Email ID" value={formData.email} onChange={handleChange}/>
        <input className={inputClass} type="text" name="src" placeholder="Avatar URL (optional)" value={formData.src} onChange={handleChange}/>
    </div>
    <div className="flex gap-3 w-full mt-1">
      <button type="button" onClick={closeModal} className="flex-1 py-2 xs:py-2.5 rounded-xl bg-transparent border border-white/25 text-white/55 text-sm cursor-pointer  hover:bg-white/5 active:scale-95 transition-all duration-20 ">
      Cancel</button>
      <button type="submit" className="flex-2 py-2 xs:py-2.5 rounded-xl bg-[rgb(198,189,143)] border-none text-zinc-900 text-sm font-bold tracking-wide cursor-pointer hover:shadow-[0_0_18px_rgba(198,189,143,0.55)] active:scale-95 transition-all duration-200"> 
      Add Contact</button>
    </div>
    </form>
  </div>
  )
}