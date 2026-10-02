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

export const Userpage = () => {
  const [Roledata, setRolesdata] = useState<any>();
  const [Roles, setRoles] = React.useState<string>("");
  const [adduser, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [userdata, setUserdata] = useState<any>([]);
  const handledropbtn = () => {
    setRoles("");
  };

  const handleaddusers = () => {
    try {
      axios.post("http://localhost:3000/user/signup", {
        ...adduser,
        roleid: Roles,
      });
      setUser({ firstname: "", lastname: "", email: "", password: "" });
      setRoles("");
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
      const response = await axios.get("http://localhost:3000/user/signup");
      setUserdata(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    handlerolesdata();
    handleusersdata();
  }, []);
  return (
    <>
      <div className="flex justify-center">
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
      </div>
      <div>
        {userdata.forEach
          ((curr: any) => {
          <ul>
            <li>
              <table>
                <thead>
                  <th>FirstName</th>
                  <th>LastName</th>
                  <th>Email</th>
                  <th>Password</th>
                  <th>RoleId</th>
                </thead>
                <tbody>
                  <tr>
                    <td>{curr.id}</td>
                    <td>{curr.firstname}</td>
                    <td>{curr.lastname}</td>
                    <td>{curr.email}</td>
                    <td>{curr.password}</td>
                    <td>{curr.roleid}</td>
                  </tr>
                </tbody>
              </table>
            </li>
          </ul>;
        })}
      </div>
    </>
  );
};

export default Userpage;
