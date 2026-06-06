import "./index.css"
import {useState} from "react"
const Contact = {name: "",phone: "",email: "",src: "" }
const inputClass =
  `w-80  text-l rounded-[10px] bg-transparent border border-white 
  text-[rgba(245,222,179,0.8)] placeholder:text-[rgba(255,255,255,0.4)] 
  focus:outline-none focus:border-[rgb(198,189,143)] 
  focus:shadow-[0_0_10px_rgba(198,189,143,0.4)] transition`;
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
  <div className="absolute top-57.5 left-75.5 " onClick={e =>e.target === e.currentTarget && closeModal()}>
  <form className=" h-90 w-87.5 box-border flex flex-col gap-4 px-27 py-15 rounded-2xl
  bg-linear-to-br from-[rgb(100,101,102)] via-[rgb(56,56,59)] to-[rgb(46,47,47)]
  shadow-[0_0_45px_white]" onSubmit={handleSubmit}>
  <h2 className="relative top-2 text-xl tracking-widest text-[aliceblue] text-center">Contact Details</h2>
  <div className="flex items-center flex-col gap-6 p-2">
    <input className={inputClass} type="text"name="name"placeholder="Full Name"value={formData.name}onChange={handleChange}/>
    {error.name && <span className="text-[12px] text-[rgb(242,236,236)] pl-1">{error.name}</span>}
    <input className={inputClass}type="tel"name="phone"placeholder="Phone Number"value={formData.phone}onChange={handleChange}/>
    {error.phone && <span className="text-[12px] text-[rgb(255,110,110)] pl-1">{error.phone}</span>}
    <input className={inputClass}type="email"name="email"placeholder="Email ID"value={formData.email}onChange={handleChange}/>
    <input className={inputClass}type="text"name="src"placeholder="Avatar URL"value={formData.src}onChange={handleChange}/>
  </div>
  <div className="relative flex left-14 flex-col w-60 gap-2.5 mt-2">
    <button type="button" className="flex-1 px-4 py-2.5 rounded-[10px] bg-transparent border border-white/30 text-white/60 text-[16px] cursor-pointer transition-colors duration-200 hover:bg-[rgba(255,255,255,0.08)]" onClick={closeModal}>Cancel</button>
    <button type="submit" className="flex-1 p-23.5 rounded-[10px] bg-[rgb(198,189,143)] border-0 text-[rgb(37,36,36)] text-[16px] font-bold tracking-[1px] cursor-pointer transition-opacity duration-200 hover:shadow-[0_0_18px_rgba(198,189,143,0.6)]">Add Contact</button>
  </div>
</form>
</div>
  )
}