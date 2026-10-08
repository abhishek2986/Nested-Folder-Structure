"use client";
import { Can } from "@casl/react";
import { Times } from "@primeicons/react/times";
import { Button } from "@primereact/ui/button";
import { Dialog } from "@primereact/ui/dialog";
import { InputText } from "@primereact/ui/inputtext";
import axios from "axios";
import { useState } from "react";
export default function ModalDemo({ handleReload }: any) {
  const [title, setTitle] = useState("");

  const handleInputdata = (e: any) => {
    setTitle(e.target.value);
  };
  const handleAddfolder = async() => {
    console.log(title);
    if (title.trim() === "") {
      return;
    }
    try {
      await axios.post("http://localhost:3000/folder", { title: title });
      setTitle("");
    } catch (error) {
      if(axios.isAxiosError(error)){
        if(error.response?.status===400){
          alert(error.response.data.message);
        }
      }
    }
    handleReload();
  };

  const addmainfoldercancel = () => {
    setTitle("");
  };
  return (
    <Can I="Create" a="Folder">
      <div className="addfoldercontainer">
        <div className="flex justify-center">
          <Dialog.Root modal dismissable>
            <Dialog.Trigger as={Button}>Add Main Folder </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop />
              <Dialog.Positioner>
                <Dialog.Popup style={{ width: "25rem" }}>
                  <Dialog.Header>
                    <Dialog.Title>Add Folder</Dialog.Title>
                    <Dialog.HeaderActions>
                      <Dialog.Close
                        as={Button}
                        iconOnly
                        variant="text"
                        rounded
                        severity="secondary"
                      >
                        <Times />
                      </Dialog.Close>
                    </Dialog.HeaderActions>
                  </Dialog.Header>
                  <Dialog.Content>
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-1">
                        <InputText
                          id="Addfolder"
                          onChange={(e: any) => handleInputdata(e)}
                          value={title}
                        />
                      </div>
                      <br />
                      <div className="flex justify-end gap-2 add_mainfolder_btn_space">
                        <Dialog.Close
                          as={Button}
                          severity="secondary"
                          onClick={addmainfoldercancel}
                        >
                          Cancel
                        </Dialog.Close>
                        <Dialog.Close as={Button} onClick={handleAddfolder}>
                          Save
                        </Dialog.Close>
                      </div>
                    </div>
                  </Dialog.Content>
                </Dialog.Popup>
              </Dialog.Positioner>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </Can>
  );
}
