import React from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef();
    const passwordRef = useRef();
    const [form, setform] = useState({site:"", username:"", password:""})
    const [passwordArray, setPasswordArray] = useState([])

    const getPasswords = async () => {
      let req = await fetch("http://localhost:3000/")
      let passwords = await req.json();
      setPasswordArray(passwords)
    }
    

    useEffect(() => {
      getPasswords();
    }, [])


    const copyText= (text) => {
        toast('Copied to clipboard!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        });
      navigator.clipboard.writeText(text)
    }
    

    const showPassword = () => {
      passwordRef.current.type = "text"
      if (ref.current.src.includes("icons/eyecross.png")) {
        ref.current.src = "icons/eye.png"
        passwordRef.current.type = "password"
      } else {
        ref.current.src = "icons/eyecross.png"
        passwordRef.current.type = "text"
      }
    }

    const savePassword = async () => {
      
      await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })
      setPasswordArray([...passwordArray, {...form, id: uuidv4()}]);
      await fetch('http://localhost:3000/', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({...form, id: uuidv4()})
      })
      // localStorage.setItem("passwords", JSON.stringify(updatedArray));
      // console.log(updatedArray)
      
      setform({site:"", username:"", password:""})
      toast('Password saved!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        });
    };

    const deletePassword = async (id) => {
      let c = confirm("Do you really want to delete this password?")
      if (c) { 
        setPasswordArray(passwordArray.filter(item=>item.id!==id));
        // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id!==id)));
        let res = await fetch('url', {
        Method: 'DELETE',
        Headers: {
          Accept: 'application.json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({...form, id})
      })
      }
      toast('Password deleted!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        });
    };

    const editPassword = (id) => {
      setform(passwordArray.filter(i=>i.id===id)[0])
      setPasswordArray({...passwordArray.filter(item=>item.id!=id), id: id})
    };
    
    const handleChange = (e) => {
      setform({...form, [e.target.name]: e.target.value})
    }
    
    
	return (
		<>
        <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"/>
            <div className="bg-slate-100">
                <div className="container mx-auto max-w-3xl py-4">
                    <h1 className="text-center">
                        <span className='text-green-600 text-2xl'>&lt;</span>
                        <span className='text-2xl'>PassOP</span>
                        <span className='text-green-600 text-2xl'>/&gt;</span>
                    </h1>
                    <p className="text-center">Your own password Manager</p>
                    <div className="flex flex-col p-4 gap-5 items-center">
                        <input value={form.site} onChange={handleChange} placeholder="Enter website URL" type="text" className="rounded-full border border-green-800  px-4 py-2 w-full" name="site" id="1" />
                        <div className="flex justify-between gap-3 w-full">
                            <input value={form.username} onChange={handleChange} placeholder="Enter username" type="text" className="rounded-full border border-green-800 w-full px-4 py-2" name="username" id="2" />
                            <div className="w-full">
                                <div className="relative">
                                <span onClick={showPassword} className="absolute top-[5px] right-[5px] cursor-pointer">
                                    <img ref={ref} width={30} src="icons/eye.png" alt="eye" />
                                </span>
                                <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder="Enter Password" type="password" className="rounded-full border border-green-800 w-full  px-4 py-2" name="password" id="3" />
                                </div>
                            </div>
                        </div>
                        <button onClick={savePassword} className="flex justify-center items-center bg-green-500 rounded-full px-10 py-2 w-fit cursor-pointer">
                                <lord-icon
                                src="https://cdn.lordicon.com/efxgwrkc.json"
                                trigger="hover">
                            </lord-icon>Save Password
                        </button>
                    </div>

                    <div>
                      <h2 className="py-2 font-bold text-xl">Your Passwords</h2>
                      {passwordArray.length === 0 && <div>No passwords to show</div>}
                      {passwordArray.length != 0 && 
                      <table className="table-auto w-full rounded-md overflow-hidden">
                        <thead className="bg-green-800 text-white">
                          <tr>
                            <th className="py-2">Sites</th>
                            <th className="py-2">Username</th>
                            <th className="py-2">Password</th>
                            <th className="py-2">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="bg-green-50">
                          {passwordArray.map((item, index)=>{
                            return <tr key={index}>
                              <td className="text-center py-2 border-white border ">
                                <div className="flex items-center justify-center">
                                <a href="{item.site}" target="_blank">{item.site}</a>
                                  <div className="cursor-pointer" onClick={()=>{copyText(item.site)}}>
                                  <lord-icon
                                    style={{ "width": "25px", "height": "25px", "paddingTop": "6px", "paddingLeft": "3px" }}
                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                    trigger="hover" >
                                  </lord-icon></div>
                                </div>
                                </td>
                              <td className="text-center py-2 border-white border">
                                <div className="flex items-center justify-center">
                                {item.username}
                                <div className="cursor-pointer" onClick={()=>{copyText(item.username)}}>
                                  <lord-icon
                                    style={{ "width": "25px", "height": "25px", "paddingTop": "6px", "paddingLeft": "3px" }}
                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                    trigger="hover" >
                                  </lord-icon></div></div>
                                </td>
                              <td className="text-center py-2 border-white border">
                                <div className="flex items-center justify-center" >
                                {item.password}
                                <div className="cursor-pointer" onClick={()=>{copyText(item.password)}}>
                                  <lord-icon
                                    style={{ "width": "25px", "height": "25px", "paddingTop": "6px", "paddingLeft": "3px" }}
                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                    trigger="hover" >
                                  </lord-icon></div></div>
                                </td>
                                <td className="text-center py-2 border-white border">
                                    <span className="cursor-pointer mx-1" onClick={()=>{editPassword(item.id)}}><lord-icon
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{"width":"25px", "height":"25px"}}>
                                            </lord-icon></span>
                                    <span className="cursor-pointer mx-1" onClick={()=>{deletePassword(item.id)}}><lord-icon
                                                src="https://cdn.lordicon.com/skkahier.json"
                                                trigger="hover"
                                                style={{"width":"25px", "height":"25px"}}>
                                            </lord-icon></span>
                                </td>
                            </tr>
                          })}
                        </tbody>
                      </table>}
                    </div>
                </div>
            </div>
		</>
	);
};

export default Manager;
