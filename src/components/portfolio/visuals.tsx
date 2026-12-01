import {
  AppWindow,
  ArrowRight,
  Check,
  Code2,
  Database,
  GitBranch,
  Globe,
  LayoutDashboard,
  Network,
  Server,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

function WindowHeader({ title }: { title: string }) {
  return (
    <div className="interface-top">
      <i className="window-dot" />
      <i className="window-dot" />
      <i className="window-dot" />
      <span>{title}</span>
    </div>
  );
}

export function TechnologyScene() {
  return (
    <div
      className="tech-scene"
      role="img"
      aria-label="Illustrative connected CRM dashboard, C# code, and automated approval workflow"
    >
      <div className="interface crm-window">
        <WindowHeader title="Dynamics 365 · Sales" />
        <div className="crm-body">
          <div className="crm-rail">
            <LayoutDashboard size={13} />
            <Users size={13} />
            <Database size={13} />
            <AppWindow size={13} />
          </div>
          <div className="crm-main">
            <div className="crm-title">
              Sales overview{" "}
              <span>
                <LayoutDashboard size={12} />
              </span>
            </div>
            <div className="crm-subtitle">A clearer view of your business</div>
            <div className="crm-metrics">
              <div>
                Active leads<strong>128</strong>
              </div>
              <div>
                Opportunities<strong>36</strong>
              </div>
              <div>
                Growth<strong>24%</strong>
              </div>
            </div>
            <div className="chart-bars">
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="scene-badge">
        <Database size={13} className="text-primary" /> Microsoft Dataverse
      </div>
      <div className="interface workflow-window">
        <WindowHeader title="Power Automate" />
        <div className="workflow-body">
          <div className="workflow-title">
            <Zap size={14} className="text-primary" /> Connected. Automated.
          </div>
          <div className="workflow-node">
            <Database size={13} />
            <span>When a record is created</span>
            <Check size={11} className="check" />
          </div>
          <div className="workflow-line" />
          <div className="workflow-node">
            <GitBranch size={13} />
            <span>Start an approval</span>
            <Check size={11} className="check" />
          </div>
          <div className="workflow-line" />
          <div className="workflow-node">
            <Check size={13} />
            <span>Update & notify the team</span>
            <Check size={11} className="check" />
          </div>
        </div>
      </div>
      <div className="interface code-window">
        <WindowHeader title="BusinessLogic.cs" />
        <pre>
          <em>public class</em> BusinessSolution{"\n"}
          {"{\n"}
          {"  "}
          <em>async Task</em> Execute() {"\n"}
          {"  {\n"}
          {"    "}
          <b>await</b> ConnectSystems();{"\n"}
          {"    "}
          <b>await</b> AutomateWorkflow();{"\n"}
          {"  }\n"}
          {"}"}
        </pre>
      </div>
      <span className="scene-caption">ILLUSTRATIVE SOLUTION ARCHITECTURE</span>
    </div>
  );
}

export function ProjectVisual({ id }: { id: string }) {
  return (
    <div
      className={`project-visual ${id}`}
      role="img"
      aria-label={`Illustrative ${id === "shell" ? "UNIX terminal" : id === "lowlevel" ? "C programming code" : "server architecture"} visualization, not a project screenshot`}
    >
      {id === "devops" ? (
        <div className="network-visual">
          <div className="network-node">
            <Globe size={14} /> HTTPS request
          </div>
          <ArrowRight size={13} className="rotate-90 text-primary" />
          <div className="network-node">
            <Network size={14} /> Load balancer
          </div>
          <div className="network-connector" />
          <div className="network-nodes">
            <div className="network-node">
              <Server size={14} /> Server 01
            </div>
            <div className="network-node">
              <Server size={14} /> Server 02
            </div>
          </div>
        </div>
      ) : (
        <div className="terminal-illustration">
          <WindowHeader
            title={id === "shell" ? "elysee@unix: ~/simple_shell" : "linked_list.c · C"}
          />
          <pre>
            {id === "shell" ? (
              <>
                <span>$ ./hsh</span>
                {"\n"}hsh $ echo "Hello, world"{"\n"}Hello, world{"\n"}
                <span>hsh $ pwd</span>
                {"\n"}/home/elysee/simple_shell{"\n"}hsh $ <span>▍</span>
              </>
            ) : (
              <>
                <span>/* A closer look at the fundamentals */</span>
                {"\n"}typedef struct node {"\n"}
                {"  "}int value;{"\n"}
                {"  "}struct node *next;{"\n"}
                {"} node_t;\n"}
                <span>// Learn. Build. Understand.</span>
              </>
            )}
          </pre>
        </div>
      )}
      <span className="project-visual-label">
        ILLUSTRATIVE {id === "devops" ? "ARCHITECTURE" : "CODE PREVIEW"}
      </span>
    </div>
  );
}

export function TechnologyStrip() {
  return (
    <div className="technology-strip">
      <div className="site-container technology-inner">
        <span className="tech-strip-label">
          THE TECHNOLOGIES
          <br />
          BEHIND THE SOLUTIONS
        </span>
        <span className="technology-name">
          <AppWindow size={19} />
          Dynamics 365
        </span>
        <span className="technology-name">
          <Workflow size={20} />
          Power Platform
        </span>
        <span className="technology-name">
          <Code2 size={20} />
          C# / .NET
        </span>
        <span className="technology-name">
          <Code2 size={20} />
          JavaScript
        </span>
        <span className="technology-name">
          <GitBranch size={19} />
          Python
        </span>
        <span className="technology-name">
          <Database size={19} />
          Dataverse
        </span>
      </div>
    </div>
  );
}
