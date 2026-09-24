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
import { INITIAL } from "./treenodes";

export default function DragDropSingleDemo() {
  const [nodes, setNodes] = React.useState<TreeNodeData[]>(INITIAL);
  const[parentdata,setParentdata]=React.useState([]);
  React.useEffect(() => {
    fetch_child_folderdata();
    fetch_parent_folderdata();
  }, []);
  const fetch_child_folderdata = async () => {
    try {
      const response = await axios.get("http://localhost:3000/childfolder");
      if (response.data) {
        setNodes(response.data);
      }
      // console.log(response.data)
    } catch (error) {
      console.log(error);
    }
  };

  const fetch_parent_folderdata = async () => {
    try {
      const response = await axios.get("http://localhost:3000/parentfolder");
      if (response.data) {
        setParentdata(response.data);
      }
      // console.log(response.data)
    } catch (error) {
      console.log(error);
    }
  };

  const map: any[] = [];
  const tree = [];
  function fetchdata(nodes: any) {
    parentdata.forEach((element: any) => {
      map[element.id] = {
        key: element.id,
        label: element.title,
        children: [],
      };
    });
    
 



    nodes.forEach((element:any)=>{
      {
if(element.parentfolder?.id==null){
  tree.push(map[element.id]);
}
}
 })
    console.log(map);
  }
 
  fetchdata(nodes);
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
                            <button className="sidepannel_btn">
                              <img src="add.svg" height="18px" alt="Logo" />
                            </button>
                            <button className="sidepannel_btn">
                              <img src="edit.svg" height="18px" alt="Logo" />
                            </button>
                            <button className="sidepannel_btn">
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
