import WorkflowCanvas from "./components/canvas/WorkflowCanvas";

function App() {
  return (
    <div className="h-screen w-screen flex bg-slate-50">
      {/* Left Sidebar */}
      <aside className="w-64 border-r border-slate-200 bg-white p-4">
        <h1 className="text-lg font-semibold mb-4">HR Workflow Designer</h1>

        <p className="text-xs text-slate-500">
          Yahan baad me node types (Start, Task, Approval, Automated, End) ke
          buttons aayenge.
        </p>
      </aside>

      {/* Right: Canvas Area */}
      <main className="flex-1">
        <WorkflowCanvas />
      </main>
    </div>
  );
}

export default App;
