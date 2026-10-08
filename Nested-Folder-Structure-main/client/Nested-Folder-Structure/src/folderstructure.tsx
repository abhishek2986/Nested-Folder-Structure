"use client";
import { Can } from "@casl/react";

import { ChevronDown } from "@primeicons/react/chevron-down";
import { ChevronRight } from "@primeicons/react/chevron-right";
import {
  Tree,
  type TreeNodeData,
  type TreeRootMoveEvent,
} from "@primereact/ui/tree";
import * as React from "react";
import { Folder } from "@primeicons/react";
import { Sidebar } from "@primereact/ui/sidebar";
import "./App.css";
import axios from "axios";
// import { INITIAL } from "./treenodes";
import { Button } from "@primereact/ui/button";
import { Dialog } from "@primereact/ui/dialog";
import { InputText } from "@primereact/ui/inputtext";
export default function DragDropSingleDemo({ reload }: any) {
  const [nodes, setNodes] = React.useState<TreeNodeData[]>([]);
  const [editinput, setEditInput] = React.useState("");
  const [addsubfolderinput, setSubfolderInput] = React.useState("");
  const createtree = (data: any[]) => {
    const map: any = {};
    const tree = [];
    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      map[item.id] = {
        key: item.id,
        label: item.title,
        children: [],
      };
    }

    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      if (item.parentId === null) {
        tree.push(map[item.id]);
      } else {
        map[item.parentId].children.push(map[item.id]);
      }
    }
    return tree;
  };
  const fetchdata = async () => {
    try {
      const response = await axios.get("http://localhost:3000/folder");
      if (response.data) {
        const treedata = createtree(response.data);
        setNodes(treedata);
      }
      // console.log(response.data)
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await axios.get("http://localhost:3000/folder");
        if (response.data) {
          const treedata = createtree(response.data);
          setNodes(treedata);
        }
        // console.log(response.data)
      } catch (error) {
        console.log(error);
      }
    };
    fetchdata();
  }, [reload]);

  const handledelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/folder/${id}`);
    } catch (error) {
      console.log(error);
    }
    fetchdata();
  };

  const handlesubfolderadding = async (parentId: any) => {
    if (addsubfolderinput.trim() === "") return;
    try {
      await axios.post("http://localhost:3000/folder", {
        title: addsubfolderinput.trim(),
        parentId: parentId ? Number(parentId) : null,
      });
      setSubfolderInput("");
      fetchdata();
    } catch (error) {
      console.log("Error adding folder:", error);
    }
  };

  const handle_edit = async (parentId: number) => {
    try {
      await axios.patch(`http://localhost:3000/folder/${parentId}`, {
        title: editinput.trim(),
      });
      fetchdata();
    } catch (error) {
      console.log("Error adding folder:", error);
    }
  };

  const handle_edit_input = (e: any) => {
    setEditInput(e.target.value);
  };

  const handle_add_input = (e: any) => {
    setSubfolderInput(e.target.value);
  };

  return (
    <>
      <Sidebar.Layout>
        <Sidebar.Root id="main" collapsible="offcanvas">
          <Sidebar.Aside>
            <Sidebar.Panel>
              <Sidebar.Content>
                <Sidebar.Group>
                  <Tree.Root
                    value={nodes}
                    draggable
                    droppable
                    onMove={(e: TreeRootMoveEvent) => setNodes(e.value)}
                    defaultExpandedKeys={{ "0": true, "1": true }}
                    className="w-full"
                  >
                    <Tree.Nodes>
                      {({ node }) => (
                        <Tree.Node uKey={node.key}>
                          <Tree.DropIndicator position="before" />
                          <Tree.Content>
                            <Tree.Toggle>
                              <Tree.ToggleIndicator match="expanded">
                                <ChevronDown />
                              </Tree.ToggleIndicator>
                              <Tree.ToggleIndicator match="collapsed">
                                <ChevronRight />
                              </Tree.ToggleIndicator>
                            </Tree.Toggle>
                            <Folder />
                            <Tree.Label>{node.label}</Tree.Label>
                            <Can I="Create" a="Folder">
                              <div className="flex justify-center">
                                <Dialog.Root>
                                  <Dialog.Trigger>
                                    <img
                                      src="add.svg"
                                      height="18px"
                                      alt="Logo"
                                    />
                                  </Dialog.Trigger>
                                  <Dialog.Portal>
                                    <Dialog.Backdrop />
                                    <Dialog.Positioner>
                                      <Dialog.Popup style={{ width: "24rem" }}>
                                        <Dialog.Header>
                                          <Dialog.Title>
                                            Add SubFolder
                                          </Dialog.Title>
                                          <Dialog.HeaderActions>
                                            <Dialog.Close
                                              as={Button}
                                              rounded
                                              variant="text"
                                              iconOnly
                                            ></Dialog.Close>
                                          </Dialog.HeaderActions>
                                        </Dialog.Header>
                                        <Dialog.Content>
                                          <div className="flex flex-col gap-4">
                                            <div className="flex flex-col gap-1.5">
                                              <InputText
                                                id="name"
                                                data-autofocus
                                                onChange={(e) =>
                                                  handle_add_input(e)
                                                }
                                              />
                                            </div>
                                          </div>
                                        </Dialog.Content>
                                        <Dialog.Footer>
                                          <Dialog.Close
                                            as={Button}
                                            severity="secondary"
                                            variant="outlined"
                                          >
                                            Cancel
                                          </Dialog.Close>
                                          <Dialog.Close
                                            as={Button}
                                            pt-root-onClick={() =>
                                              handlesubfolderadding(
                                                Number(node.key),
                                              )
                                            }
                                          >
                                            Save
                                          </Dialog.Close>
                                        </Dialog.Footer>
                                      </Dialog.Popup>
                                    </Dialog.Positioner>
                                  </Dialog.Portal>
                                </Dialog.Root>
                              </div>
                            </Can>
                            <Can I="Update" a="Folder">
                              <div className="flex justify-center">
                                <Dialog.Root>
                                  <Dialog.Trigger>
                                    <img
                                      src="edit.svg"
                                      height="18px"
                                      alt="Logo"
                                    />
                                  </Dialog.Trigger>
                                  <Dialog.Portal>
                                    <Dialog.Backdrop />
                                    <Dialog.Positioner>
                                      <Dialog.Popup style={{ width: "24rem" }}>
                                        <Dialog.Header>
                                          <Dialog.Title>
                                            Edit SubFolder
                                          </Dialog.Title>
                                          <Dialog.HeaderActions>
                                            <Dialog.Close
                                              as={Button}
                                              rounded
                                              variant="text"
                                              iconOnly
                                            ></Dialog.Close>
                                          </Dialog.HeaderActions>
                                        </Dialog.Header>
                                        <Dialog.Content>
                                          <div className="flex flex-col gap-4">
                                            <div className="flex flex-col gap-1.5">
                                              <InputText
                                                id="name"
                                                defaultValue={node.label}
                                                data-autofocus
                                                onChange={(e) =>
                                                  handle_edit_input(e)
                                                }
                                              />
                                            </div>
                                          </div>
                                        </Dialog.Content>
                                        <Dialog.Footer>
                                          <Dialog.Close
                                            as={Button}
                                            severity="secondary"
                                            variant="outlined"
                                          >
                                            Cancel
                                          </Dialog.Close>
                                          <Dialog.Close
                                            as={Button}
                                            pt-root-onClick={() =>
                                              handle_edit(Number(node.key))
                                            }
                                          >
                                            Save
                                          </Dialog.Close>
                                        </Dialog.Footer>
                                      </Dialog.Popup>
                                    </Dialog.Positioner>
                                  </Dialog.Portal>
                                </Dialog.Root>
                              </div>
                            </Can>
                            <Can I="Delete" a="Folder">
                              <div className="flex justify-center">
                                <Dialog.Root>
                                  <Dialog.Trigger>
                                    <img
                                      src="delete.svg"
                                      height="18px"
                                      alt="Logo"
                                    />
                                  </Dialog.Trigger>
                                  <Dialog.Portal>
                                    <Dialog.Backdrop />
                                    <Dialog.Positioner>
                                      <Dialog.Popup style={{ width: "26rem" }}>
                                        <Dialog.Header>
                                          <Dialog.Title>
                                            Delete your Folder ?
                                          </Dialog.Title>
                                        </Dialog.Header>
                                        <Dialog.Content>
                                          <div className="flex flex-col gap-4">
                                            <p className="text-surface-500 dark:text-surface-400 text-sm mt-0 mb-0">
                                              This action cannot be undone. All
                                              of your subfolders will be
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
                                                  handledelete(Number(node.key))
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
                          </Tree.Content>
                          <Tree.DropIndicator position="after" />
                        </Tree.Node>
                      )}
                    </Tree.Nodes>
                  </Tree.Root>
                </Sidebar.Group>
              </Sidebar.Content>
            </Sidebar.Panel>
          </Sidebar.Aside>
        </Sidebar.Root>
      </Sidebar.Layout>
    </>
  );
}
