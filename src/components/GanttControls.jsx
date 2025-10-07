import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { Switch } from '@/components/ui/switch.jsx';
import { Label } from '@/components/ui/label.jsx';

const GanttControls = ({ onScaleChange, onResourcesToggle, onCriticalPathToggle, onResourcesViewToggle }) => {
  const [scale, setScale] = useState('day');
  const [resourcesDiagram, setResourcesDiagram] = useState(false);
  const [criticalPath, setCriticalPath] = useState(false);
  const [resourcesView, setResourcesView] = useState(false);

  const handleScaleChange = (newScale) => {
    setScale(newScale);
    onScaleChange?.(newScale);
  };

  const handleResourcesDiagramToggle = (checked) => {
    setResourcesDiagram(checked);
    onResourcesToggle?.(checked);
  };

  const handleCriticalPathToggle = (checked) => {
    setCriticalPath(checked);
    onCriticalPathToggle?.(checked);
  };

  const handleResourcesViewToggle = (checked) => {
    setResourcesView(checked);
    onResourcesViewToggle?.(checked);
  };

  return (
    <div className="flex flex-wrap items-center gap-6 p-4 bg-white border-b border-gray-200">
      {/* Controle de Escala */}
      <div className="flex items-center gap-2">
        <Label htmlFor="scale-select" className="text-sm font-medium">
          Scale:
        </Label>
        <Select value={scale} onValueChange={handleScaleChange}>
          <SelectTrigger className="w-24" id="scale-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day">day</SelectItem>
            <SelectItem value="week">week</SelectItem>
            <SelectItem value="month">month</SelectItem>
            <SelectItem value="year">year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Diagrama de Recursos */}
      <div className="flex items-center gap-2">
        <Switch
          id="resources-diagram"
          checked={resourcesDiagram}
          onCheckedChange={handleResourcesDiagramToggle}
        />
        <Label htmlFor="resources-diagram" className="text-sm font-medium">
          Resources diagram
        </Label>
      </div>

      {/* Caminho Crítico */}
      <div className="flex items-center gap-2">
        <Switch
          id="critical-path"
          checked={criticalPath}
          onCheckedChange={handleCriticalPathToggle}
        />
        <Label htmlFor="critical-path" className="text-sm font-medium">
          Critical path
        </Label>
      </div>

      {/* Visualização de Recursos */}
      <div className="flex items-center gap-2">
        <Switch
          id="resources-view"
          checked={resourcesView}
          onCheckedChange={handleResourcesViewToggle}
        />
        <Label htmlFor="resources-view" className="text-sm font-medium">
          Resources view
        </Label>
      </div>

      {/* Seletor de Idioma */}
      <div className="flex items-center gap-2 ml-auto">
        <Select defaultValue="english">
          <SelectTrigger className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="english">English</SelectItem>
            <SelectItem value="portuguese">Português</SelectItem>
            <SelectItem value="spanish">Español</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default GanttControls;
