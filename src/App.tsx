import React, { useCallback, useState } from "react";
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";

type TagNode = {
  name: string;
  data?: string;
  children?: TagNode[];
};

const initialTree: TagNode = {
  name: "root",
  children: [
    {
      name: "child1",
      children: [
        { name: "child1-child1", data: "c1-c1 Hello" },
        { name: "child1-child2", data: "c1-c2 JS" },
      ],
    },
    { name: "child2", data: "c2 World" },
  ],
};

function clone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}

function prune(node: TagNode): TagNode {
  const out: TagNode = { name: node.name };
  if (node.data !== undefined) out.data = node.data;
  if (Array.isArray(node.children)) out.children = node.children.map(prune);
  return out;
}

function getNodeByPath(root: TagNode, path: number[]): TagNode | null {
  let cur: TagNode = root;
  for (let i = 0; i < path.length; i++) {
    const idx = path[i];
    if (!cur.children || !cur.children[idx]) return null;
    cur = cur.children[idx];
  }
  return cur;
}

export default function App() {
  const [tree, setTree] = useState<TagNode>(() => clone(initialTree));
  const [exported, setExported] = useState(() =>
    JSON.stringify(prune(clone(initialTree)), null, 2)
  );

  const onUpdate = useCallback((updater: (draft: TagNode) => void) => {
    setTree((prev) => {
      const copy = clone(prev);
      updater(copy);
      return copy;
    });
  }, []);

  const handleExport = () => {
    setExported(JSON.stringify(prune(tree), null, 2));
  };

  const handleReset = () => {
    const fresh = clone(initialTree);
    setTree(fresh);
    setExported(JSON.stringify(prune(fresh), null, 2)); // show initial export instead of clearing
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Nested Tags — Assignment small change</h1>
      <div className="flex gap-2 mb-4">
        <button
          onClick={handleExport}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          Export
        </button>
        <button onClick={handleReset} className="bg-gray-200 px-3 py-1 rounded">
          Reset
        </button>
      </div>

      <div className="bg-white p-4 rounded shadow-sm">
        <TagView node={tree} path={[]} onUpdate={onUpdate} />
      </div>

      <div className="mt-4">
        <label className="block font-medium mb-2">Exported JSON</label>
        <textarea
          readOnly
          value={exported}
          rows={12}
          className="w-full font-mono p-3 border rounded"
          aria-label="Exported JSON"
        />
      </div>
    </div>
  );
}

function TagView({
  node,
  path,
  onUpdate,
}: {
  node: TagNode;
  path: number[];
  onUpdate: (u: (d: TagNode) => void) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [editingName, setEditingName] = useState(false);

  const toggle = () => setCollapsed((s) => !s);

  const handleDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate((draft) => {
      const target = getNodeByPath(draft, path);
      if (target) target.data = e.target.value;
    });
  };

  const handleAddChild = () => {
    onUpdate((draft) => {
      const target = getNodeByPath(draft, path);
      if (!target) return;
      if (target.data !== undefined) {
        delete (target as any).data;
        target.children = [{ name: "New Child", data: "Data" }];
        return;
      }
      if (!Array.isArray(target.children)) target.children = [];
      target.children.push({ name: "New Child", data: "Data" });
    });
  };

  const saveName = (value: string) => {
    onUpdate((draft) => {
      const target = getNodeByPath(draft, path);
      if (target) target.name = value;
    });
    setEditingName(false);
  };

  const onNameKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter")
      saveName((e.target as HTMLInputElement).value.trim() || node.name);
    if (e.key === "Escape") setEditingName(false);
  };

  return (
    <>
      <div className="tag border-l pl-4 mb-3">
        <div className="tag-header flex items-center bg-blue-600 text-white px-3 py-2 rounded">
          {/* <button
          onClick={toggle}
          className={`mr-3 w-6 h-6 flex items-center justify-center rounded-full font-bold transition 
    ${
      collapsed
        ? "bg-gray-400 hover:bg-gray-500"
        : "bg-blue-500 hover:bg-blue-600"
    } text-white shadow-sm`}
        >
          {collapsed ? ">" : "v"}
        </button> */}
          <button
            onClick={toggle}
            aria-label={collapsed ? "Expand" : "Collapse"}
            className="mr-3 w-6 h-6 flex items-center justify-center
                   rounded-full font-bold text-white shadow-sm
                   bg-blue-500 hover:bg-blue-600 transition"
          >
            {collapsed ? (
              <ChevronRightIcon className="w-4 h-4" />
            ) : (
              <ChevronDownIcon className="w-4 h-4" />
            )}
          </button>

          {editingName ? (
            <input
              className="rounded px-2 py-1 text-black"
              defaultValue={node.name}
              autoFocus
              onBlur={(e) => saveName(e.target.value.trim() || node.name)}
              onKeyDown={onNameKey}
            />
          ) : (
            <div
              className="font-semibold cursor-pointer"
              onClick={() => setEditingName(true)}
            >
              {node.name}
            </div>
          )}

          <div className="flex-1" />

          <button
            onClick={handleAddChild}
            className="bg-white text-blue-600 px-2 py-1 rounded"
          >
            Add Child
          </button>
        </div>

        {!collapsed && (
          <div className="tag-body p-3">
            {node.data !== undefined && (
              <input
                value={node.data}
                onChange={handleDataChange}
                className="w-full p-2 border rounded"
              />
            )}

            {Array.isArray(node.children) && (
              <div className="children mt-3 space-y-2">
                {node.children.map((child, i) => (
                  <TagView
                    key={i}
                    node={child}
                    path={[...path, i]}
                    onUpdate={onUpdate}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
