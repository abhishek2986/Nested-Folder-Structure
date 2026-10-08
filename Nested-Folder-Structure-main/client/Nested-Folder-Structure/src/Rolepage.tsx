import axios from "axios";
import { useEffect, useState } from "react";
import "./App.css";
import { Button } from "@primereact/ui/button";
import { Dialog } from "@primereact/ui/dialog";
import { InputText } from "@primereact/ui/inputtext";
import { Can } from "@casl/react";

export const RolePagePermission = () => {
  const [pages, setPages] = useState<any>([]);
  const [permission, setPermission] = useState<any>([]);
  const [roles, setRoles] = useState([]);
  const [addrole, setAddrole] = useState("");
  const [roleid, setRoleid] = useState("");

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

  const fetchRolePagePermission = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/role-page-permission",
      );
      if (response.data) {
        console.log(response.data);
        setRolePagePermission(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const ischecked = (pid: number, pageid: number) => {
    if (Array.isArray(rolepagepermission)) {
      return rolepagepermission.some(
        (curr: any) => curr.pid === pid && curr.pageid === pageid,
      );
    }
    // return rolepagepermission.some((curr) => curr.pid === pid && curr.pageid === pageid);
  };

  const handlepermissionsave = async () => {
    try {
      await axios.put(
        `http://localhost:3000/role-page-permission/${roleid}`,
        rolepagepermission,
      );
      fetchRolePagePermission();
    } catch (error) {
      console.log(error);
    }
  };

  const handlepermissionchange = (pid: number, pageid: number) => {
    if (ischecked(pid, pageid)) {
      setRolePagePermission(
        rolepagepermission.filter(
          (curr: any) => !(curr.pid === pid && curr.pageid === pageid),
        ),
      );
      console.log(rolepagepermission, "gh");
    } else {
      setRolePagePermission([
        ...rolepagepermission,
        { rid: roleid, pid: pid, pageid: pageid },
      ]);
    }
  };

  const handle_permission_dialoguebox_open = async (rid: string) => {
    setRoleid(rid);
    setRolePagePermission([]);
    try {
      const response = await axios.get(
        `http://localhost:3000/role-page-permission/${rid}`,
      );
      console.log(response.data);
      setRolePagePermission(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRoles();
    fetchPagesAndPermission();
    fetchRolePagePermission();
  }, []);

  return (
    <>
    
      <div className="flex justify-center">
                <Can I="Create" a="Role">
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
        </Can>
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
                <td className="rolepagepermission_btn">
                    <div className="flex justify-center">
                              <Can I="Delete" a="Role">
                                          <Dialog.Root>
                                            <Dialog.Trigger>
                                              <img src="delete.svg" height="27px" width="25px" alt="Logo" />
                                            </Dialog.Trigger>
                                            <Dialog.Portal>
                                              <Dialog.Backdrop />
                                              <Dialog.Positioner>
                                                <Dialog.Popup style={{ width: "26rem" }}>
                                                  <Dialog.Header>
                                                    <Dialog.Title>
                                                      Are you sure to delete the Role ?
                                                    </Dialog.Title>
                                                  </Dialog.Header>
                                                  <Dialog.Content>
                                                    <div className="flex flex-col gap-4">
                                                      <p className="text-surface-500 dark:text-surface-400 text-sm mt-0 mb-0">
                                                        This action cannot be undone. Role will be
                                                        permanently removed.
                                                      </p>
                                                      <br />
                                                      <div className="flex justify-end gap-2 conf_del_btn_space">
                                                        <Dialog.Close
                                                          as={Button}
                                                          severity="secondary"
                                                        >
                                                          Cancel
                                                        </Dialog.Close>
                                                        <Dialog.Close
                                                          as={Button}
                                                          severity="danger"
                                                          onClick={() =>
                                                            handleDeletebtn(Number(role.rid))
                                                          }
                                                        >
                                                          Delete
                                                        </Dialog.Close>
                                                      </div>
                                                    </div>
                                                  </Dialog.Content>
                                                </Dialog.Popup>
                                              </Dialog.Positioner>
                                            </Dialog.Portal>
                                          </Dialog.Root>
                                          </Can>
                                        </div>
                                       
<Can I="Update" a="Role">
                  <Dialog.Root>
                    <Dialog.Trigger
                      className="rolepagepermission_btn  btn"
                      onClick={() =>
                        handle_permission_dialoguebox_open(role.rid)
                      }
                    >
                      <img src="permission.svg" height="20px" alt="Logo" />{" "}
                    </Dialog.Trigger>
                    <Dialog.Portal>
                      <Dialog.Backdrop />
                      <Dialog.Positioner>
                        <Dialog.Popup style={{ width: "38rem" }}>
                          <Dialog.Header>
                            <Dialog.Title>
                              Manage {role.role_Name} Permission
                            </Dialog.Title>
                          </Dialog.Header>
                          <Dialog.Content>
                            <div className="flex flex-col gap-4">
                              <table>
                                <thead>
                                  <tr>
                                    <th>Page</th>
                                    {permission.map((permisn: any) => (
                                      <th key={permisn.pid}>{permisn.ptype}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {pages.map((page: any) => (
                                    <tr key={page.pageid}>
                                      <td>{page.page_name}</td>
                                      {permission.map((permisn: any) => (
                                        <td>
                                          <input
                                            type="checkbox"
                                            checked={ischecked(
                                              permisn.pid,
                                              page.pageid,
                                            )}
                                            onChange={() => {
                                              handlepermissionchange(
                                                permisn.pid,
                                                page.pageid,
                                              );
                                            }}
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
                              onClick={() => handlepermissionsave()}
                            >
                              Save Permission
                            </Dialog.Close>
                          </Dialog.Footer>
                        </Dialog.Popup>
                      </Dialog.Positioner>
                    </Dialog.Portal>
                  </Dialog.Root>
                  </Can>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};
