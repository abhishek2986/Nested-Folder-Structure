//create a dynamic rolepagepermissonpage

import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";
import { Button } from "@primereact/ui/button";
import { Dialog } from "@primereact/ui/dialog";
import { InputText } from "@primereact/ui/inputtext";

export const RolePagePermission = () => {
  const [pages, setPages] = useState<any>([]);
  const [permission, setPermission] = useState<any>([]);
  const [roles, setRoles] = useState([]);
  const [addrole, setAddrole] = useState("");
const [rolepagepermission, setRolePagePermission] = useState<any>([]);
  const fetchPagesAndPermission = async () => {
    try {
      const pageres = await axios.get("http://localhost:3000/page");
      const permisssionres = await axios.get(
        "http://localhost:3000/permission",
      );
      setPages(pageres.data);
      setPermission(permisssionres.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchRoles = async () => {
    try {
      const response = await axios.get("http://localhost:3000/role");
      if (response.data) {
        console.log(response.data);
        setRoles(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleaddroles = async () => {
    try {
      if (addrole.trim() === "") return;
      await axios.post("http://localhost:3000/role", { role_Name: addrole });
      fetchRoles();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeletebtn = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/role/${id}`);
      fetchRoles();
    } catch (error) {
      console.log(error);
    }
  };

  const handleInputchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddrole(e.target.value);
  };

  const handledropbtn = () => {
    setAddrole("");
  };

const fetchRolePagePermission=async()=>{
  try{
const response=await axios.get("http://localhost:3000/role-page-permission")
if(response.data){
  console.log(response.data);
setRolePagePermission(response.data)
}
  }catch(error){
    console.log(error);
  }
}



const isChecked = (pid: number, pageid: number) => {
}

const handlepermissionsave=async()=>{
  try{
await axios.post()
  }catch(error){
    console.log(error);
  }
}

const handlepermissionchange=(pid:number,pageid:number,rid:number)=>{
}


  useEffect(() => {
    fetchRoles();
    fetchPagesAndPermission();
    fetchRolePagePermission();
  }, []);


  return (
    <>
      <div className="flex justify-center">
        <Dialog.Root>
          <Dialog.Trigger as={Button} className="add_users_btn">
            Add Role
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop />
            <Dialog.Positioner>
              <Dialog.Popup style={{ width: "24rem" }}>
                <Dialog.Header>
                  <Dialog.Title>Add Role</Dialog.Title>
                </Dialog.Header>
                <Dialog.Content>
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <InputText
                        style={{ width: 300 }}
                        id="role"
                        data-autofocus
                        pt-root-onChange={handleInputchange}
                      />
                    </div>
                    <br />
                  </div>
                </Dialog.Content>
                <Dialog.Footer>
                  <Dialog.Close
                    as={Button}
                    severity="secondary"
                    variant="outlined"
                    pt-root-onClick={handledropbtn}
                  >
                    Cancel
                  </Dialog.Close>
                  <Dialog.Close as={Button} onClick={handleaddroles}>
                    Save
                  </Dialog.Close>
                </Dialog.Footer>
              </Dialog.Popup>
            </Dialog.Positioner>
          </Dialog.Portal>
        </Dialog.Root>
      </div>

      <div className="role_p_p_table">
        <table
          style={{
            width: "25%",
            borderCollapse: "collapse",
            background: "#fff",
          }}
        >
          <thead>
            <tr>
              <th>Roleid</th>
              <th>RoleName</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role: any) => (
              <tr key={role.rid}>
                <td>{role.rid}</td>
                <td>{role.role_Name}</td>
                <td className="rolepagepermission_btn  btn">
                  <button onClick={() => handleDeletebtn(role.rid)}>
                    Delete
                  </button>
                    <Dialog.Root>
                      <Dialog.Trigger className="rolepagepermission_btn  btn">
                        Permission
                      </Dialog.Trigger>
                      <Dialog.Portal>
                        <Dialog.Backdrop />
                        <Dialog.Positioner>
                          <Dialog.Popup style={{ width: "38rem" }}>
                            <Dialog.Header>
                              <Dialog.Title>Manage {role.role_Name}  Permission</Dialog.Title>
                                                  

                            </Dialog.Header>
                            <Dialog.Content>
                              <div className="flex flex-col gap-4">
                                <table>
                                  <thead>
                                    <tr>
                                      <th>Page</th>
                                      {permission.map((permisn:any) => (
                                        <th key={permisn.pid}>{permisn.ptype}</th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {pages.map((page:any) => (
                                      <tr key={page.pageid}>
                                        <td>{page.page_name}</td>
                                        {permission.map((permisn:any) => (
                                          <td>
                                            <input
                                              type="checkbox"
                                              value={permisn.pid}
                                              checked={isChecked(permisn.pid, page.pageid)}
                                              onChange={()=>{handlepermissionchange(permisn.pid,page.page.id,role.rid)}}
                                            />
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </Dialog.Content>
                            <Dialog.Footer>
                              <Dialog.Close
                                as={Button}
                                severity="secondary"
                                variant="outlined"
                                pt-root-onClick={handledropbtn}
                              >
                                Cancel
                              </Dialog.Close>
                              <Dialog.Close
                                as={Button}
                                onClick={()=>handlepermissionsave()}
                              >
                                Save Permission
                              </Dialog.Close>
                            </Dialog.Footer>
                          </Dialog.Popup>
                        </Dialog.Positioner>
                      </Dialog.Portal>
                    </Dialog.Root>               
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
