"use client";
import { ChevronDown } from "@primeicons/react/chevron-down";
import { ChevronRight } from "@primeicons/react/chevron-right";
import {
  Tree,
  type TreeNodeData,
  type TreeRootMoveEvent,
} from "@primereact/ui/tree";
import * as React from "react";
import { INITIAL } from "./treenodes";
import { Folder } from "@primeicons/react";
import { Sidebar } from "@primereact/ui/sidebar";
import { Button } from "@primereact/ui/button";

export default function DragDropSingleDemo() {
  const [nodes, setNodes] = React.useState<TreeNodeData[]>(INITIAL);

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
                    className="w-full md:w-120"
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
                            <Button size="small" severity="info" raised>
                              Edit
                            </Button>
                            <Button>Add</Button>
                            <Button>Delete</Button>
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
