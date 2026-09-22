'use client';
import { ChevronDown } from '@primeicons/react/chevron-down';
import { ChevronRight } from '@primeicons/react/chevron-right';
import { Folder } from '@primeicons/react/folder';
import { Plus } from '@primeicons/react/plus';
import { Button } from '@primereact/ui/button';
import { Tree, type TreeNodeData } from '@primereact/ui/tree';
import * as React from 'react';
import './App.css'
export default function EmptyDemo() {
    const [nodes, setNodes] = React.useState<TreeNodeData[]>([]);

    const addNode = () => {
        const next: TreeNodeData = { key: `root-${nodes.length}`, label: `New Folder ${nodes.length + 1}` };

        setNodes((prev) => [...prev, next]);
    };

    return (
        <Tree.Root value={nodes} className="w-full md:w-120">
            <Tree.Nodes>
                {({ node }) => (
                    <Tree.Node uKey={node.key}>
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
                        </Tree.Content>
                    </Tree.Node>
                )}
            </Tree.Nodes>
            <Tree.Empty>
                <div className="flex flex-col items-center  items-center  rounded-lg w-32 h-32 justify-center gap-3 py-10 text-center">
                    
                    <div className='addfoldercontainer'>
                        <Button className="addfolder" size="normal" onClick={addNode}>
                        <Plus />
                        New Folder
                    </Button>
                        </div>
                </div>
            </Tree.Empty>
        </Tree.Root>
    );
}
