"use client";
import { Button } from "@primereact/ui/button";
import { Dialog } from "@primereact/ui/dialog";
import { InputText } from "@primereact/ui/inputtext";
import { Label } from "@primereact/ui/label";
import { ChevronDown } from "@primeicons/react/chevron-down";
import { Select, type SelectValueChangeEvent } from "@primereact/ui/select";
import "./App.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Can } from "@casl/react";

const Userpage = () => {
  const [Roledata, setRolesdata] = useState<any>([]);
  const [Roles, setRoles] = React.useState<string>("");
  const [adduser, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [edituser, setEdituser] = useState<any>(null);
  const [userdata, setUserdata] = useState<any>([]);
  const handledropbtn = () => {
    setRoles("");
  };

  const handleaddusers = async () => {
    try {
      await axios.post("http://localhost:3000/user/signup", {
        ...adduser,
        roleid: Roles,
      });
      setUser({ firstname: "", lastname: "", email: "", password: "" });
      setRoles("");
      handleusersdata();
    } catch (error) {
      console.log(error);
    }
  };

  const handleeditusers = async () => {
    try {
      await axios.patch(`http://localhost:3000/user/${edituser.id}`, {
        ...edituser,
        roleid: Roles,
      });
      setEdituser(null);
      setRoles("");
      handleusersdata();
    } catch (error) {
      console.log(error);
    }
  };

  const handlerolesdata = async () => {
    try {
      const response = await axios.get("http://localhost:3000/role");
      console.log(response.data);
      const formattedroles = response.data.map((curr: any) => ({
        label: curr.role_Name,
        value: curr.rid,
      }));
      setRolesdata(formattedroles);
    } catch (error) {
      console.log(error);
    }
  };

  const handleInputchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setUser((prev) => ({ ...prev, [id]: value }));
    console.log(adduser);
  };

  const handleusersdata = async () => {
    try {
      const response = await axios.get("http://localhost:3000/user");
      setUserdata(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.log(error);
    }
  };

  const getRolename = (roleid: number) => {
    const role = Roledata.find((curr: any) => curr.value === roleid);
    return role ? role.label : roleid;
  };

  const handleDeletebtn = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/user/${id}`);
      handleusersdata();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEditbtn = (user: any) => {
    setEdituser(user);
    setRoles(user.roleid);
  };

  const handle_editInputchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setEdituser((prev: any) => ({ ...prev, [id]: value }));
    console.log(edituser);
  };

  useEffect(() => {
    handlerolesdata();
    handleusersdata();
  }, []);
  return (
    <>
      <div className="flex justify-center">
        <Can I="Create" a="User">
          <Dialog.Root>
            <Dialog.Trigger as={Button} className="add_users_btn">
              Add Users
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop />
              <Dialog.Positioner>
                <Dialog.Popup style={{ width: "24rem" }}>
                  <Dialog.Header>
                    <Dialog.Title>Add Users</Dialog.Title>
                  </Dialog.Header>
                  <Dialog.Content>
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="firstname">Enter the First Name</Label>
                        <InputText
                          style={{ width: 300 }}
                          id="firstname"
                          data-autofocus
                          pt-root-onChange={handleInputchange}
                        />
                      </div>
                      <br />
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="lastname">Enter the Last Name</Label>
                        <InputText
                          style={{ width: 300 }}
                          id="lastname"
                          data-autofocus
                          pt-root-onChange={handleInputchange}
                        />
                      </div>
                      <br />
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="email">Enter the Email</Label>
                        <InputText
                          style={{ width: 300 }}
                          id="email"
                          pt-root-onChange={handleInputchange}
                        />
                      </div>
                      <br />
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="password">Enter the Password</Label>
                        <InputText
                          style={{ width: 300 }}
                          id="password"
                          pt-root-onChange={handleInputchange}
                        />
                      </div>
                      <br />
                      <div className="flex justify-center">
                        <Select.Root
                          value={Roles}
                          onValueChange={(e: SelectValueChangeEvent) =>
                            setRoles(e.value as string)
                          }
                          options={Roledata}
                          optionLabel="label"
                          optionValue="value"
                          className="w-full md:w-56"
                        >
                          <Select.Trigger>
                            <Select.Value placeholder="Select a Role" />
                            <Select.Indicator>
                              <ChevronDown />
                            </Select.Indicator>
                          </Select.Trigger>
                          <Select.Portal>
                            <Select.Positioner>
                              <Select.Popup>
                                <Select.List />
                              </Select.Popup>
                            </Select.Positioner>
                          </Select.Portal>
                        </Select.Root>
                      </div>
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
                    <Dialog.Close as={Button} onClick={handleaddusers}>
                      Save
                    </Dialog.Close>
                  </Dialog.Footer>
                </Dialog.Popup>
              </Dialog.Positioner>
            </Dialog.Portal>
          </Dialog.Root>
        </Can>
      </div>
      <br />
      <br />
      <br />
      <br />
      <div>
        <ul>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "#fff",
            }}
          >
            <thead>
              <tr>
                <th>FirstName</th>
                <th>LastName</th>
                <th>Email</th>
                <th>Password</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {userdata.map((curr: any) => (
                <tr key={curr.id}>
                  <td className="userpagetext">{curr.firstname}</td>
                  <td className="userpagetext">{curr.lastname}</td>
                  <td className="userpagetext">{curr.email}</td>
                  <td className="userpagetext">{curr.password}</td>
                  <td className="userpagetext">{getRolename(curr.roleid)}</td>
                  <td>
                    <span className="flex justify-center gap-2 btn_space">
                      <Can I="Update" a="User">
                        <Dialog.Root>
                          <Dialog.Trigger
                            className="btn"
                            onClick={() => handleEditbtn(curr)}
                          >
                            <img
                              src="edit.svg"
                              height="14px"
                              width="20px"
                              alt="Logo"
                            />
                          </Dialog.Trigger>
                          <Dialog.Portal>
                            <Dialog.Backdrop />
                            <Dialog.Positioner>
                              <Dialog.Popup style={{ width: "24rem" }}>
                                <Dialog.Header>
                                  <Dialog.Title>Add Users</Dialog.Title>
                                </Dialog.Header>
                                <Dialog.Content>
                                  <div className="flex flex-col gap-4">
                                    <div className="flex flex-col gap-1.5">
                                      <Label htmlFor="firstname">
                                        Enter the First Name
                                      </Label>
                                      <InputText
                                        style={{ width: 300 }}
                                        id="firstname"
                                        data-autofocus
                                        pt-root-onChange={
                                          handle_editInputchange
                                        }
                                        defaultValue={curr.firstname}
                                      />
                                    </div>
                                    <br />
                                    <div className="flex flex-col gap-1.5">
                                      <Label htmlFor="lastname">
                                        Enter the Last Name
                                      </Label>
                                      <InputText
                                        style={{ width: 300 }}
                                        id="lastname"
                                        data-autofocus
                                        pt-root-onChange={
                                          handle_editInputchange
                                        }
                                        defaultValue={curr.lastname}
                                      />
                                    </div>
                                    <br />
                                    <div className="flex flex-col gap-1.5">
                                      <Label htmlFor="email">
                                        Enter the Email
                                      </Label>
                                      <InputText
                                        style={{ width: 300 }}
                                        id="email"
                                        pt-root-onChange={
                                          handle_editInputchange
                                        }
                                        defaultValue={curr.email}
                                      />
                                    </div>
                                    <br />
                                    <div className="flex flex-col gap-1.5">
                                      <Label htmlFor="password">
                                        Enter the Password
                                      </Label>
                                      <InputText
                                        style={{ width: 300 }}
                                        id="password"
                                        pt-root-onChange={
                                          handle_editInputchange
                                        }
                                        defaultValue={curr.password}
                                      />
                                    </div>
                                    <br />
                                    <div className="flex justify-center">
                                      <Select.Root
                                        value={Roles}
                                        onValueChange={(
                                          e: SelectValueChangeEvent,
                                        ) => setRoles(e.value as string)}
                                        options={Roledata}
                                        optionLabel="label"
                                        optionValue="value"
                                        className="w-full md:w-56"
                                      >
                                        <Select.Trigger>
                                          <Select.Value placeholder="Select a Role" />
                                          <Select.Indicator>
                                            <ChevronDown />
                                          </Select.Indicator>
                                        </Select.Trigger>
                                        <Select.Portal>
                                          <Select.Positioner>
                                            <Select.Popup>
                                              <Select.List />
                                            </Select.Popup>
                                          </Select.Positioner>
                                        </Select.Portal>
                                      </Select.Root>
                                    </div>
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
                                    onClick={handleeditusers}
                                  >
                                    Save
                                  </Dialog.Close>
                                </Dialog.Footer>
                              </Dialog.Popup>
                            </Dialog.Positioner>
                          </Dialog.Portal>
                        </Dialog.Root>
                      </Can>
                      <Can I="Delete" a="User">
                        <div className="flex justify-center">
                          <Dialog.Root>
                            <Dialog.Trigger>
                              <img src="delete.svg" height="27px" alt="Logo" />
                            </Dialog.Trigger>
                            <Dialog.Portal>
                              <Dialog.Backdrop />
                              <Dialog.Positioner>
                                <Dialog.Popup style={{ width: "26rem" }}>
                                  <Dialog.Header>
                                    <Dialog.Title>
                                      Are you sure to delete the User ?
                                    </Dialog.Title>
                                  </Dialog.Header>
                                  <Dialog.Content>
                                    <div className="flex flex-col gap-4">
                                      <p className="text-surface-500 dark:text-surface-400 text-sm mt-0 mb-0">
                                        This action cannot be undone. User will
                                        be permanently removed.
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
                                            handleDeletebtn(Number(curr.id))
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
                        </div>
                      </Can>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ul>
      </div>
    </>
  );
};

export default Userpage;
