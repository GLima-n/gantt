import { useEffect, useRef } from 'react';
import { gantt } from 'dhtmlx-gantt';
import 'dhtmlx-gantt/codebase/dhtmlxgantt.css';

const GanttChart = ({ tasks, links, onGanttReady }) => {
  const ganttContainer = useRef(null);

  useEffect(() => {
    gantt.config.date_format = "%Y-%m-%d %H:%i:%s";
    gantt.config.scale_unit = "day";
    gantt.config.date_scale = "%d %M";
    gantt.config.subscales = [
      { unit: "month", step: 1, date: "%F, %Y" }
    ];
    gantt.config.columns = [
      { name: "text", label: "Title", width: 200, tree: true },
      { name: "start_date", label: "Start date", width: 100 },
      { name: "assigned", label: "Assigned", width: 100 }
    ];

    gantt.init(ganttContainer.current);
    gantt.parse({ data: tasks, links: links });

    if (onGanttReady) {
      onGanttReady(gantt);
    }

    return () => {
      gantt.clearAll();
    };
  }, [tasks, links, onGanttReady]);

  return (
    <div 
      ref={ganttContainer} 
      className="w-full h-full min-h-[600px] border border-gray-300 rounded-lg"
    />
  );
};

export default GanttChart;
