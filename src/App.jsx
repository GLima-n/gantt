import { useState, useRef, useEffect } from 'react';
import { gantt } from 'dhtmlx-gantt';
import GanttChart from './components/GanttChart';
import GanttControls from './components/GanttControls';
import './App.css';

function App() {
  const [ganttInstance, setGanttInstance] = useState(null);

  // Dados de exemplo baseados na demo da Webix
  const sampleTasks = [
    {
      id: 1,
      text: "Project A",
      start_date: "2018-06-10 00:00:00",
      duration: 6,
      progress: 0.85,
      open: true
    },
    {
      id: 2,
      text: "Design",
      start_date: "2018-06-10 00:00:00",
      duration: 1,
      progress: 1,
      parent: 1,
      assigned: "Stephan"
    },
    {
      id: 3,
      text: "Approval",
      start_date: "2018-06-11 00:00:00",
      duration: 1,
      progress: 1,
      parent: 1,
      assigned: ""
    },
    {
      id: 4,
      text: "Coding",
      start_date: "2018-06-10 00:00:00",
      duration: 3,
      progress: 0.2,
      parent: 1,
      assigned: "Mark"
    },
    {
      id: 5,
      text: "Testing",
      start_date: "2018-06-13 00:00:00",
      duration: 1,
      progress: 0,
      parent: 1,
      assigned: "Mark"
    },
    {
      id: 6,
      text: "Fixing",
      start_date: "2018-06-14 00:00:00",
      duration: 1,
      progress: 0,
      parent: 1,
      assigned: ""
    },
    {
      id: 7,
      text: "Deploy",
      start_date: "2018-06-15 00:00:00",
      duration: 1,
      progress: 0,
      parent: 1,
      assigned: ""
    },
    {
      id: 8,
      text: "Project B",
      start_date: "2018-06-10 00:00:00",
      duration: 6,
      progress: 0,
      open: true
    },
    {
      id: 9,
      text: "Split parent task",
      start_date: "2018-06-10 00:00:00",
      duration: 6,
      progress: 0,
      open: true
    }
  ];

  const sampleLinks = [
    { id: 1, source: 2, target: 3, type: "0" },
    { id: 2, source: 3, target: 4, type: "0" },
    { id: 3, source: 4, target: 5, type: "0" },
    { id: 4, source: 5, target: 6, type: "0" },
    { id: 5, source: 6, target: 7, type: "0" }
  ];

  const handleGanttReady = (instance) => {
    setGanttInstance(instance);
  };

  const handleScaleChange = (scale) => {
    if (!ganttInstance) return;

    switch (scale) {
      case 'day':
        ganttInstance.config.scale_unit = "day";
        ganttInstance.config.date_scale = "%d %M";
        ganttInstance.config.subscales = [
          { unit: "month", step: 1, date: "%F, %Y" }
        ];
        break;
      case 'week':
        ganttInstance.config.scale_unit = "week";
        ganttInstance.config.date_scale = "Week #%W";
        ganttInstance.config.subscales = [
          { unit: "month", step: 1, date: "%F, %Y" }
        ];
        break;
      case 'month':
        ganttInstance.config.scale_unit = "month";
        ganttInstance.config.date_scale = "%F, %Y";
        ganttInstance.config.subscales = [];
        break;
      case 'year':
        ganttInstance.config.scale_unit = "year";
        ganttInstance.config.date_scale = "%Y";
        ganttInstance.config.subscales = [];
        break;
      default:
        ganttInstance.config.scale_unit = "day";
        ganttInstance.config.date_scale = "%d %M";
        ganttInstance.config.subscales = [
          { unit: "month", step: 1, date: "%F, %Y" }
        ];
        break;
    }
    ganttInstance.render();
  };

  const handleResourcesToggle = (enabled) => {
    console.log('Resources diagram:', enabled);
    // Implementação para diagrama de recursos, se necessário.
  };

  const handleCriticalPathToggle = (enabled) => {
    if (!ganttInstance) return;
    ganttInstance.config.highlight_critical_path = enabled;
    ganttInstance.render();
    console.log('Critical path:', enabled);
  };

  const handleResourcesViewToggle = (enabled) => {
    console.log('Resources view:', enabled);
    // Implementação para visualização de recursos, se necessário.
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">
              Gráfico Gantt - Réplica da Demo Webix
            </h1>
          </div>
        </div>
      </header>

      {/* Controles */}
      <GanttControls
        onScaleChange={handleScaleChange}
        onResourcesToggle={handleResourcesToggle}
        onCriticalPathToggle={handleCriticalPathToggle}
        onResourcesViewToggle={handleResourcesViewToggle}
      />

      {/* Gráfico Gantt */}
      <main className="max-w-7xl mx-auto p-4">
        <div className="bg-white rounded-lg shadow-sm">
          <GanttChart
            tasks={sampleTasks}
            links={sampleLinks}
            onGanttReady={handleGanttReady}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-8 py-4 text-center text-sm text-gray-500">
        <p>Réplica da demo do gráfico Gantt da Webix usando DHTMLX Gantt</p>
      </footer>
    </div>
  );
}

export default App;
