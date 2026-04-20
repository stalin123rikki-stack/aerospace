"use client"

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Layout, 
  Settings, 
  ChevronRight, 
  Monitor, 
  Smartphone, 
  Save, 
  Rocket, 
  Copy, 
  Layers,
  Sparkles,
  Search,
  Grid,
  Type,
  ImageIcon,
  MousePointer2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { WebsiteProject, WebsitePage, WebsiteElement, Asset } from '@/types/editor';
import { ELEMENT_TEMPLATES } from '@/components/editor/ElementTemplates';
import { RenderElement } from '@/components/editor/RenderElement';
import { AIAssistant } from '@/components/editor/AIAssistant';
import { AssetLibrary } from '@/components/editor/AssetLibrary';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

const INITIAL_PROJECT: WebsiteProject = {
  id: 'project-1',
  name: 'My New Website',
  pages: [
    {
      id: 'page-1',
      name: 'Home',
      elements: [
        { id: 'el-1', type: 'hero', content: ELEMENT_TEMPLATES.hero.content! }
      ]
    }
  ],
  assets: []
};

export default function Workspace() {
  const [project, setProject] = useState<WebsiteProject>(INITIAL_PROJECT);
  const [activePageId, setActivePageId] = useState('page-1');
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isPublishing, setIsPublishing] = useState(false);
  const { toast } = useToast();

  const activePage = project.pages.find(p => p.id === activePageId) || project.pages[0];
  const selectedElement = activePage.elements.find(e => e.id === selectedElementId);

  // --- Page Management ---
  const addPage = () => {
    const newPage: WebsitePage = {
      id: `page-${Date.now()}`,
      name: `Untitled ${project.pages.length + 1}`,
      elements: []
    };
    setProject(prev => ({ ...prev, pages: [...prev.pages, newPage] }));
    setActivePageId(newPage.id);
  };

  const deletePage = (id: string) => {
    if (project.pages.length <= 1) return;
    setProject(prev => ({ ...prev, pages: prev.pages.filter(p => p.id !== id) }));
    if (activePageId === id) setActivePageId(project.pages[0].id);
  };

  const renamePage = (id: string, name: string) => {
    setProject(prev => ({
      ...prev,
      pages: prev.pages.map(p => p.id === id ? { ...p, name } : p)
    }));
  };

  const duplicatePage = (page: WebsitePage) => {
    const newPage: WebsitePage = {
      ...page,
      id: `page-${Date.now()}`,
      name: `${page.name} (Copy)`
    };
    setProject(prev => ({ ...prev, pages: [...prev.pages, newPage] }));
  };

  // --- Element Management ---
  const addElement = (type: string) => {
    const template = ELEMENT_TEMPLATES[type];
    if (!template) return;

    const newElement: WebsiteElement = {
      id: `el-${Date.now()}`,
      type: template.type!,
      content: { ...template.content }
    };

    setProject(prev => ({
      ...prev,
      pages: prev.pages.map(p => 
        p.id === activePageId 
          ? { ...p, elements: [...p.elements, newElement] }
          : p
      )
    }));
    setSelectedElementId(newElement.id);
  };

  const deleteElement = (id: string) => {
    setProject(prev => ({
      ...prev,
      pages: prev.pages.map(p => 
        p.id === activePageId 
          ? { ...p, elements: p.elements.filter(e => e.id !== id) }
          : p
      )
    }));
    setSelectedElementId(null);
  };

  const updateElementContent = (field: string, value: any) => {
    if (!selectedElementId) return;
    setProject(prev => ({
      ...prev,
      pages: prev.pages.map(p => 
        p.id === activePageId 
          ? { 
              ...p, 
              elements: p.elements.map(e => 
                e.id === selectedElementId 
                  ? { ...e, content: { ...e.content, [field]: value } }
                  : e
              ) 
            }
          : p
      )
    }));
  };

  // --- Project Management ---
  const handleSave = () => {
    toast({
      title: "Success",
      description: "Project saved successfully.",
    });
  };

  const handlePublish = () => {
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      toast({
        title: "Published!",
        description: "Your website is now live at webcanvas.studio/p/my-site",
      });
    }, 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden font-body">
      {/* Top Header */}
      <header className="h-14 border-b bg-white flex items-center justify-between px-4 z-20 shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-primary p-1.5 rounded-lg">
            <Layout className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-900 leading-none">WebCanvas Studio</span>
            <span className="text-[10px] text-muted-foreground">Workspace / {project.name}</span>
          </div>
        </div>

        <div className="flex items-center bg-muted/50 rounded-lg p-1">
          <Button 
            variant={viewMode === 'desktop' ? 'secondary' : 'ghost'} 
            size="sm" 
            className="h-8 w-8 p-0"
            onClick={() => setViewMode('desktop')}
          >
            <Monitor className="w-4 h-4" />
          </Button>
          <Button 
            variant={viewMode === 'mobile' ? 'secondary' : 'ghost'} 
            size="sm" 
            className="h-8 w-8 p-0"
            onClick={() => setViewMode('mobile')}
          >
            <Smartphone className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSave} className="gap-2 font-medium">
            <Save className="w-4 h-4" />
            Save
          </Button>
          <Button size="sm" onClick={handlePublish} disabled={isPublishing} className="gap-2 font-medium bg-accent hover:bg-accent/90">
            <Rocket className="w-4 h-4" />
            {isPublishing ? "Publishing..." : "Publish"}
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Page Management & Elements Library */}
        <aside className="w-72 border-r bg-white flex flex-col z-10">
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-6">
              {/* Pages Section */}
              <section>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pages</h3>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={addPage}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-1">
                  {project.pages.map((page) => (
                    <div 
                      key={page.id}
                      className={cn(
                        "group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all",
                        activePageId === page.id ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted"
                      )}
                      onClick={() => setActivePageId(page.id)}
                    >
                      <Layout className="w-4 h-4 opacity-70" />
                      <span className="text-sm flex-1 truncate">{page.name}</span>
                      <div className="hidden group-hover:flex items-center gap-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-5 w-5 text-muted-foreground hover:text-primary"
                          onClick={(e) => { e.stopPropagation(); duplicatePage(page); }}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-5 w-5 text-muted-foreground hover:text-destructive"
                          onClick={(e) => { e.stopPropagation(); deletePage(page.id); }}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <Separator />

              {/* Elements Library */}
              <section>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Add Elements</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { type: 'hero', icon: Grid, label: 'Hero' },
                    { type: 'text', icon: Type, label: 'Text' },
                    { type: 'features', icon: Layers, label: 'Features' },
                    { type: 'cta', icon: MousePointer2, label: 'CTA' },
                    { type: 'gallery', icon: ImageIcon, label: 'Gallery' },
                  ].map((el) => (
                    <button
                      key={el.type}
                      onClick={() => addElement(el.type)}
                      className="flex flex-col items-center justify-center p-3 rounded-xl border bg-slate-50 hover:bg-white hover:border-primary hover:text-primary hover:shadow-sm transition-all text-muted-foreground group"
                    >
                      <el.icon className="w-5 h-5 mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] font-medium">{el.label}</span>
                    </button>
                  ))}
                </div>
              </section>

              <Separator />

              {/* Asset Library Section */}
              <section>
                <AssetLibrary 
                  assets={project.assets} 
                  onAddAsset={(a) => setProject(prev => ({ ...prev, assets: [...prev.assets, a] }))}
                  onRemoveAsset={(id) => setProject(prev => ({ ...prev, assets: prev.assets.filter(a => a.id !== id) }))}
                  onSelect={(asset) => updateElementContent('imageUrl', asset.url)}
                />
              </section>
            </div>
          </ScrollArea>
        </aside>

        {/* Central Canvas */}
        <main className="flex-1 overflow-auto bg-background p-8 flex justify-center">
          <div 
            className={cn(
              "bg-white shadow-2xl transition-all duration-500 min-h-full border rounded-sm overflow-hidden flex flex-col",
              viewMode === 'desktop' ? "w-full max-w-6xl" : "w-[375px]"
            )}
          >
            <div className="bg-slate-50 border-b p-2 flex items-center justify-center">
              <div className="h-1.5 w-12 rounded-full bg-slate-200" />
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {activePage.elements.length > 0 ? (
                activePage.elements.map((el) => (
                  <RenderElement 
                    key={el.id} 
                    element={el} 
                    isSelected={selectedElementId === el.id}
                    onClick={() => setSelectedElementId(el.id)}
                  />
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground py-20 px-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 border-2 border-dashed">
                    <Plus className="w-6 h-6 opacity-30" />
                  </div>
                  <h4 className="font-semibold text-slate-800">Your page is empty</h4>
                  <p className="text-sm max-w-xs mt-1">Start by adding a Hero section or a Text block from the sidebar library.</p>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Right Sidebar - Properties & AI Tool */}
        <aside className="w-80 border-l bg-white flex flex-col">
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-6">
              {selectedElement ? (
                <>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold flex items-center gap-2">
                      <Settings className="w-4 h-4" />
                      Properties
                    </h3>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-destructive hover:bg-destructive/10"
                      onClick={() => deleteElement(selectedElementId!)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {selectedElement.content.title !== undefined && (
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500">Section Title</label>
                        <Input 
                          value={selectedElement.content.title}
                          onChange={(e) => updateElementContent('title', e.target.value)}
                        />
                      </div>
                    )}
                    {selectedElement.content.subtitle !== undefined && (
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500">Subtitle</label>
                        <Input 
                          value={selectedElement.content.subtitle}
                          onChange={(e) => updateElementContent('subtitle', e.target.value)}
                        />
                      </div>
                    )}
                    {selectedElement.content.description !== undefined && (
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500">Description</label>
                        <textarea 
                          className="w-full text-sm border rounded-md p-2 min-h-[100px]"
                          value={selectedElement.content.description}
                          onChange={(e) => updateElementContent('description', e.target.value)}
                        />
                      </div>
                    )}
                    {selectedElement.content.buttonText !== undefined && (
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500">Button Label</label>
                        <Input 
                          value={selectedElement.content.buttonText}
                          onChange={(e) => updateElementContent('buttonText', e.target.value)}
                        />
                      </div>
                    )}
                  </div>

                  <Separator />

                  <AIAssistant 
                    websitePurpose={project.name} 
                    onApplyContent={(text) => {
                      // Intelligently apply based on element structure
                      if (selectedElement.content.description !== undefined) {
                        updateElementContent('description', text);
                      } else if (selectedElement.content.title !== undefined) {
                        updateElementContent('title', text);
                      }
                      toast({ title: "AI Magic applied!", description: "Content updated." });
                    }}
                  />
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground py-12 text-center">
                  <MousePointer2 className="w-8 h-8 mb-4 opacity-20" />
                  <p className="text-sm">Select an element on the canvas to edit its properties.</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </aside>
      </div>
    </div>
  );
}