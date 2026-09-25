"use client";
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

export default function DragDropSingleDemo({ reload }: any) {
  const [nodes, setNodes] = React.useState<TreeNodeData[]>([]);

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
    const folderTitle = prompt("Enter subfolder name");

    if (!folderTitle || folderTitle.trim() === "") return;
    try {
      await axios.post("http://localhost:3000/folder", {
        title: folderTitle.trim(),
        parentId: parentId ? Number(parentId) : null,
      });
      fetchdata();
    } catch (error) {
      console.log("Error adding folder:", error);
    }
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
                            <button
                              className="sidepannel_btn"
                              onClick={() =>
                                handlesubfolderadding(Number(node.key))
                              }
                            >
                              <img src="add.svg" height="18px" alt="Logo" />
                            </button>
                            <button className="sidepannel_btn">
                              <img src="edit.svg" height="18px" alt="Logo" />
                            </button>
                            <button
                              className="sidepannel_btn"
                              onClick={() => handledelete(Number(node.key))}
                            >
                              <img src="delete.svg" height="18px" alt="Logo" />
                            </button>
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
