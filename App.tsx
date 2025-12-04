import React, { useState, useEffect } from 'react';
import { 
  Plus, Calendar, Pill, ArrowLeft, Trash2, CheckCircle2, 
  Droplets, Syringe, ChevronDown, AlertCircle
} from 'lucide-react';
import { SeniorToggle } from './components/SeniorToggle';
import { Button } from './components/Button';
import { MedicationService } from './services/storage';
import { Medication, ViewState, MedType, MedColor } from './types';

// --- Logo Component ---
const AvisaMedLogo = ({ isSeniorMode }: { isSeniorMode: boolean }) => (
  <div className="flex items-center gap-3 select-none">
    {/* Icon: Orange Bubble with White Pill */}
    <div className={`relative flex items-center justify-center bg-[#E85D25] rounded-full text-white shadow-sm ${isSeniorMode ? 'w-16 h-16' : 'w-12 h-12'}`}>
       <Pill className={`transform -rotate-45 ${isSeniorMode ? 'w-10 h-10' : 'w-7 h-7'}`} fill="currentColor" strokeWidth={1.5} />
       {/* Little tail for speech bubble effect */}
       <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-[#E85D25] transform rotate-45 rounded-sm"></div>
    </div>
    {/* Text */}
    <span className={`font-extrabold text-slate-800 tracking-tight ${isSeniorMode ? 'text-4xl' : 'text-3xl'}`}>
      Avisamed
    </span>
  </div>
);

// --- Icons Map ---
const ColorMap: Record<MedColor, string> = {
  white: 'bg-white border-slate-200',
  yellow: 'bg-yellow-400 border-yellow-500',
  red: 'bg-red-500 border-red-600',
  blue: 'bg-blue-500 border-blue-600',
  green: 'bg-green-500 border-green-600'
};

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [isSeniorMode, setIsSeniorMode] = useState<boolean>(false);
  const [medications, setMedications] = useState<Medication[]>([]);
  
  // Delete Modal State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [medToDelete, setMedToDelete] = useState<string | null>(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formType, setFormType] = useState<MedType>('tablet');
  const [formColor, setFormColor] = useState<MedColor>('white');
  const [formDosage, setFormDosage] = useState('');
  const [formUnit, setFormUnit] = useState('mg');
  const [formTime, setFormTime] = useState('');
  const [formFrequency, setFormFrequency] = useState('1 vez ao dia');
  const [formInstructions, setFormInstructions] = useState('');

  // Initial Load
  useEffect(() => {
    refreshMedications();
  }, []);

  const refreshMedications = () => {
    setMedications(MedicationService.getAll());
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formName.trim()) {
      alert("Por favor, digite o nome do medicamento.");
      return;
    }

    if (!formDosage.trim()) {
      alert("Por favor, digite a dosagem do medicamento.");
      return;
    }

    if (formFrequency !== 'Só quando precisar' && !formTime) {
      alert("Por favor, selecione o horário do primeiro uso.");
      return;
    }

    const newMed: Medication = {
      id: Date.now().toString(),
      name: formName,
      type: formType,
      color: formColor,
      dosage: formDosage,
      dosageUnit: formUnit,
      time: formTime,
      frequency: formFrequency,
      instructions: formInstructions
    };

    MedicationService.add(newMed);
    
    // Reset Form
    setFormName('');
    setFormType('tablet');
    setFormColor('white');
    setFormDosage('');
    setFormUnit('mg');
    setFormTime('');
    setFormFrequency('1 vez ao dia');
    setFormInstructions('');
    
    refreshMedications();
    setView('home');
  };

  const promptDelete = (id: string) => {
    setMedToDelete(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (medToDelete) {
      MedicationService.delete(medToDelete);
      refreshMedications();
      setDeleteModalOpen(false);
      setMedToDelete(null);
    }
  };

  // UI Utilities
  const getContainerClass = () => isSeniorMode ? "max-w-md mx-auto min-h-screen bg-slate-50 text-xl" : "max-w-md mx-auto min-h-screen bg-slate-50";
  const getHeaderClass = () => isSeniorMode ? "pt-8 pb-6 px-6" : "pt-6 pb-4 px-6";
  const getTitleClass = () => isSeniorMode ? "text-4xl font-bold text-teal-900" : "text-2xl font-bold text-slate-800";
  
  const getDashboardCardClass = (colorClass: string) => `
    relative overflow-hidden w-full text-left rounded-3xl transition-all duration-200 active:scale-95 shadow-sm border border-slate-100
    ${isSeniorMode ? 'p-8 min-h-[160px]' : 'p-5 min-h-[120px]'}
    ${colorClass}
  `;

  // --- Views ---

  const renderHome = () => (
    <div className="flex flex-col h-full animate-fade-in">
      <div className="flex-1 flex flex-col gap-5 px-6 pt-4">
        
        <div className="mb-2">
          <h2 className={`font-bold text-slate-700 ${isSeniorMode ? 'text-3xl' : 'text-xl'}`}>
            O que vamos fazer hoje?
          </h2>
        </div>

        <button onClick={() => setView('add')} className={getDashboardCardClass("bg-teal-600 text-white")}>
           <div className="flex justify-between items-start">
              <div>
                <h3 className={`font-bold ${isSeniorMode ? 'text-3xl' : 'text-xl'}`}>Cadastrar Remédio</h3>
                <p className={`opacity-90 mt-1 ${isSeniorMode ? 'text-xl' : 'text-sm'}`}>Adicionar novo medicamento</p>
              </div>
              <div className="bg-white/20 p-3 rounded-full">
                <Plus size={isSeniorMode ? 40 : 24} />
              </div>
           </div>
        </button>

        <button onClick={() => setView('schedule')} className={getDashboardCardClass("bg-white text-slate-800")}>
           <div className="flex justify-between items-start">
              <div>
                <h3 className={`font-bold ${isSeniorMode ? 'text-3xl' : 'text-xl'}`}>Cronograma</h3>
                <p className={`text-slate-500 mt-1 ${isSeniorMode ? 'text-xl' : 'text-sm'}`}>Ver horários de hoje</p>
              </div>
              <div className="bg-blue-50 p-3 rounded-full">
                <Calendar className="text-blue-600" size={isSeniorMode ? 40 : 24} />
              </div>
           </div>
        </button>

        <button onClick={() => setView('list')} className={getDashboardCardClass("bg-white text-slate-800")}>
           <div className="flex justify-between items-start">
              <div>
                <h3 className={`font-bold ${isSeniorMode ? 'text-3xl' : 'text-xl'}`}>Meus Remédios</h3>
                <p className={`text-slate-500 mt-1 ${isSeniorMode ? 'text-xl' : 'text-sm'}`}>Ver coleção completa</p>
              </div>
              <div className="bg-purple-50 p-3 rounded-full">
                <Pill className="text-purple-600" size={isSeniorMode ? 40 : 24} />
              </div>
           </div>
        </button>
      </div>
    </div>
  );

  const renderAdd = () => {
    const TabletIcon = ({ size }: { size?: number }) => (
      <div style={{ width: size, height: size }} className="rounded-full border-4 border-current" />
    );

    const TypeCard = ({ type, label, icon, color }: { type: MedType, label: string, icon: React.ReactNode, color: string }) => (
      <button
        type="button"
        onClick={() => setFormType(type)}
        className={`
          relative flex flex-col items-center justify-center border-2 rounded-2xl transition-all
          ${isSeniorMode ? 'p-6 gap-3' : 'p-4 gap-2'}
          ${formType === type 
            ? 'border-teal-500 bg-teal-50 text-teal-700' 
            : 'border-slate-100 bg-white text-slate-400 hover:border-slate-200'}
        `}
      >
        <div className={formType === type ? color : 'text-slate-300'}>
          {React.cloneElement(icon as React.ReactElement<any>, { size: isSeniorMode ? 40 : 32 })}
        </div>
        <span className={`font-semibold ${isSeniorMode ? 'text-xl' : 'text-sm'}`}>{label}</span>
        {formType === type && (
          <div className="absolute top-2 right-2 text-teal-500">
            <CheckCircle2 size={isSeniorMode ? 24 : 16} fill="currentColor" className="text-white" />
          </div>
        )}
      </button>
    );

    const frequencyOptions = [
      '4 em 4 horas',
      '6 em 6 horas',
      '8 em 8 horas',
      '12 em 12 horas',
      '1 vez ao dia',
      'Só quando precisar'
    ];

    return (
      <div className="px-6 pb-20 animate-fade-in">
        <form onSubmit={handleSave} className="flex flex-col gap-8">
          
          <div className="space-y-3">
            <label className={`block font-bold text-slate-800 ${isSeniorMode ? 'text-2xl' : 'text-base'}`}>
              Nome do medicamento *
            </label>
            <input 
              required
              type="text" 
              placeholder="Ex: Losartana"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className={`w-full rounded-xl border-2 border-slate-200 focus:border-teal-500 focus:ring-0 outline-none transition-colors bg-white ${isSeniorMode ? 'p-5 text-2xl' : 'p-4 text-base'}`}
            />
          </div>

          <div className="space-y-3">
            <label className={`block font-bold text-slate-800 ${isSeniorMode ? 'text-2xl' : 'text-base'}`}>
              Tipo do Remédio
            </label>
            <div className="grid grid-cols-2 gap-3">
              <TypeCard type="tablet" label="Comprimido" icon={<TabletIcon />} color="text-blue-500" />
              <TypeCard type="capsule" label="Cápsula" icon={<Pill />} color="text-green-500" />
              <TypeCard type="liquid" label="Líquido" icon={<Droplets />} color="text-yellow-500" />
              <TypeCard type="injection" label="Injeção" icon={<Syringe />} color="text-red-500" />
            </div>
          </div>

          <div className="space-y-3">
            <label className={`block font-bold text-slate-800 ${isSeniorMode ? 'text-2xl' : 'text-base'}`}>
              Cor do Remédio
            </label>
            <div className="flex gap-4 items-center justify-start flex-wrap">
              {(Object.keys(ColorMap) as MedColor[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFormColor(c)}
                  className={`
                    rounded-full transition-transform
                    ${isSeniorMode ? 'w-16 h-16' : 'w-12 h-12'}
                    ${ColorMap[c]} border-2
                    ${formColor === c ? 'ring-4 ring-slate-200 scale-110 shadow-md' : 'opacity-70 hover:opacity-100'}
                  `}
                  aria-label={`Cor ${c}`}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className={`block font-bold text-slate-800 ${isSeniorMode ? 'text-2xl' : 'text-base'}`}>
              Dosagem *
            </label>
            <div className="flex gap-3">
              <input 
                required
                type="text" 
                placeholder="Ex: 500"
                value={formDosage}
                onChange={(e) => setFormDosage(e.target.value)}
                className={`flex-1 rounded-xl border-2 border-slate-200 focus:border-teal-500 focus:ring-0 outline-none transition-colors bg-white ${isSeniorMode ? 'p-5 text-2xl' : 'p-4 text-base'}`}
              />
              <div className="relative">
                <select 
                  value={formUnit}
                  onChange={(e) => setFormUnit(e.target.value)}
                  className={`appearance-none bg-white rounded-xl border-2 border-slate-200 focus:border-teal-500 outline-none font-bold text-slate-700 pr-10 ${isSeniorMode ? 'p-5 text-2xl w-32' : 'p-4 text-base w-24'}`}
                >
                  <option value="mg">mg</option>
                  <option value="g">g</option>
                  <option value="ml">ml</option>
                  <option value="cp">cp</option>
                  <option value="gotas">gts</option>
                </select>
                <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none ${isSeniorMode ? 'w-6 h-6' : 'w-4 h-4'}`} />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className={`block font-bold text-slate-800 ${isSeniorMode ? 'text-2xl' : 'text-base'}`}>
              Intervalo entre doses
            </label>
            <div className="flex flex-col gap-3">
              {frequencyOptions.map((freq) => (
                <label 
                  key={freq}
                  className={`
                    flex items-center gap-4 border-2 rounded-xl cursor-pointer transition-colors
                    ${isSeniorMode ? 'p-5' : 'p-4'}
                    ${formFrequency === freq ? 'border-teal-500 bg-teal-50' : 'border-slate-100 bg-white hover:border-slate-200'}
                  `}
                >
                  <div className={`
                    rounded-full border-2 flex items-center justify-center
                    ${isSeniorMode ? 'w-8 h-8' : 'w-5 h-5'}
                    ${formFrequency === freq ? 'border-teal-500' : 'border-slate-300'}
                  `}>
                    {formFrequency === freq && <div className={`rounded-full bg-teal-500 ${isSeniorMode ? 'w-4 h-4' : 'w-2.5 h-2.5'}`} />}
                  </div>
                  <input 
                    type="radio" 
                    name="freq" 
                    className="hidden" 
                    checked={formFrequency === freq} 
                    onChange={() => setFormFrequency(freq)} 
                  />
                  <span className={`font-medium text-slate-700 ${isSeniorMode ? 'text-xl' : 'text-base'}`}>{freq}</span>
                </label>
              ))}
            </div>
          </div>

          {formFrequency !== 'Só quando precisar' && (
             <div className="space-y-3">
              <label className={`block font-bold text-slate-800 ${isSeniorMode ? 'text-2xl' : 'text-base'}`}>
                 Horário do primeiro uso *
              </label>
              <input 
                required
                type="time" 
                value={formTime}
                onChange={(e) => setFormTime(e.target.value)}
                className={`w-full rounded-xl border-2 border-slate-200 focus:border-teal-500 focus:ring-0 outline-none transition-colors bg-white ${isSeniorMode ? 'p-5 text-2xl' : 'p-4 text-base'}`}
              />
            </div>
          )}

          <div className="space-y-3">
            <label className={`block font-bold text-slate-800 ${isSeniorMode ? 'text-2xl' : 'text-base'}`}>
              Instruções (Opcional)
            </label>
            <textarea
              rows={isSeniorMode ? 4 : 3}
              placeholder="Ex: Tomar após as refeições..."
              value={formInstructions}
              onChange={(e) => setFormInstructions(e.target.value)}
              className={`w-full rounded-xl border-2 border-slate-200 focus:border-teal-500 focus:ring-0 outline-none transition-colors bg-white resize-none ${isSeniorMode ? 'p-5 text-2xl' : 'p-4 text-base'}`}
            />
          </div>

          <div className={`mt-4 ${isSeniorMode ? 'space-y-6' : 'space-y-3'}`}>
            <Button type="submit" fullWidth isSeniorMode={isSeniorMode}>
              Salvar Medicamento
            </Button>
            <Button type="button" variant="secondary" fullWidth isSeniorMode={isSeniorMode} onClick={() => setView('home')}>
              Cancelar
            </Button>
          </div>
        </form>
      </div>
    );
  };

  const getIconForType = (type: MedType, isSenior: boolean) => {
    const size = isSenior ? 32 : 24;
    switch(type) {
      case 'capsule': return <Pill size={size} />;
      case 'liquid': return <Droplets size={size} />;
      case 'injection': return <Syringe size={size} />;
      default: return <div className={`border-4 rounded-full ${isSenior ? 'w-8 h-8' : 'w-6 h-6'}`} />;
    }
  };

  const getColorClass = (color: MedColor) => {
     switch(color) {
       case 'blue': return 'text-blue-500';
       case 'red': return 'text-red-500';
       case 'green': return 'text-green-500';
       case 'yellow': return 'text-yellow-500';
       default: return 'text-slate-400';
     }
  };

  const renderSchedule = () => {
    const sortedMeds = [...medications].sort((a, b) => a.time.localeCompare(b.time));

    return (
      <div className="px-6 pb-20 animate-fade-in">
        {sortedMeds.length === 0 ? (
          <div className="text-center py-20 opacity-50">
            <CheckCircle2 size={isSeniorMode ? 80 : 48} className="mx-auto text-teal-300 mb-4" />
            <p className={isSeniorMode ? 'text-2xl' : 'text-base'}>Nenhum lembrete para hoje!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {sortedMeds.map((med) => (
              <div key={med.id} className={`bg-white shadow-sm border border-slate-100 rounded-2xl flex items-center justify-between ${isSeniorMode ? 'p-6' : 'p-5'}`}>
                <div className="flex items-center gap-4">
                  {/* Icon Box */}
                  <div className={`rounded-full bg-slate-50 flex items-center justify-center ${isSeniorMode ? 'w-20 h-20' : 'w-14 h-14'} ${getColorClass(med.color)}`}>
                    {getIconForType(med.type, isSeniorMode)}
                  </div>
                  <div>
                    <div className={`font-mono font-bold text-teal-600 flex items-center gap-2 ${isSeniorMode ? 'text-3xl mb-1' : 'text-lg'}`}>
                      {med.time}
                    </div>
                    <h3 className={`font-bold text-slate-800 leading-tight ${isSeniorMode ? 'text-2xl' : 'text-lg'}`}>{med.name}</h3>
                    {med.dosage && (
                      <p className={`text-slate-500 ${isSeniorMode ? 'text-xl' : 'text-sm'}`}>
                        {med.dosage}{med.dosageUnit} • {med.frequency}
                      </p>
                    )}
                  </div>
                </div>
                <div className={`h-8 w-8 rounded-full border-2 border-slate-200 flex items-center justify-center ${isSeniorMode ? 'scale-150 mr-2' : ''}`}>
                  <div className="w-full h-full rounded-full hover:bg-teal-100 cursor-pointer transition-colors"></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderList = () => (
    <div className="px-6 pb-20 animate-fade-in">
       {medications.length === 0 ? (
          <div className="text-center py-20 opacity-50">
            <Pill size={isSeniorMode ? 80 : 48} className="mx-auto text-purple-300 mb-4" />
            <p className={isSeniorMode ? 'text-2xl' : 'text-base'}>Sua caixa de remédios está vazia.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {medications.map((med) => (
              <div key={med.id} className={`flex items-center gap-3 ${isSeniorMode ? 'mb-4' : 'mb-2'}`}>
                {/* Main Card */}
                <div className={`flex-1 bg-white shadow-sm rounded-2xl border border-slate-100 flex items-center gap-4 ${isSeniorMode ? 'p-6' : 'p-4'}`}>
                  <div className={`flex items-center justify-center ${getColorClass(med.color)}`}>
                    {getIconForType(med.type, isSeniorMode)}
                  </div>
                  <div>
                    <h3 className={`font-bold text-slate-800 ${isSeniorMode ? 'text-2xl' : 'text-base'}`}>{med.name}</h3>
                    <p className={`text-slate-500 ${isSeniorMode ? 'text-xl' : 'text-xs'}`}>
                      {med.dosage}{med.dosageUnit} • {med.instructions || 'Sem instruções'}
                    </p>
                  </div>
                </div>
                
                {/* Isolated Delete Button */}
                <button 
                  type="button"
                  onClick={() => promptDelete(med.id)}
                  className={`
                    flex items-center justify-center 
                    bg-red-50 text-red-500 border-2 border-red-100
                    hover:bg-red-100 active:scale-95
                    rounded-2xl shadow-sm transition-all
                    ${isSeniorMode ? 'w-24 h-full min-h-[100px]' : 'w-14 h-14'}
                  `}
                  aria-label="Deletar"
                >
                  <Trash2 size={isSeniorMode ? 32 : 22} />
                </button>
              </div>
            ))}
          </div>
        )}
    </div>
  );

  return (
    <div className={getContainerClass()}>
      {/* Header */}
      <header className={`flex justify-between items-center sticky top-0 bg-slate-50/95 backdrop-blur-sm z-20 ${getHeaderClass()}`}>
        <div className="flex-1">
          {view === 'home' ? (
            <AvisaMedLogo isSeniorMode={isSeniorMode} />
          ) : (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setView('home')} 
                className={`text-slate-500 hover:text-teal-600 transition-colors ${isSeniorMode ? 'p-2' : ''}`}
              >
                <ArrowLeft size={isSeniorMode ? 40 : 28} />
              </button>
              <h1 className={`${getTitleClass()} ml-2`}>
                {view === 'add' && 'Novo'}
                {view === 'schedule' && 'Hoje'}
                {view === 'list' && 'Lista'}
              </h1>
            </div>
          )}
        </div>
        
        {/* Grandpa Button */}
        <div className="pl-4">
          <SeniorToggle isSeniorMode={isSeniorMode} toggle={() => setIsSeniorMode(!isSeniorMode)} />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full">
        {view === 'home' && renderHome()}
        {view === 'add' && renderAdd()}
        {view === 'schedule' && renderSchedule()}
        {view === 'list' && renderList()}
      </main>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 animate-fade-in backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 shadow-2xl w-full max-w-sm text-center border-2 border-slate-100">
             <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
               <AlertCircle size={32} className="text-red-500" />
             </div>
             <h3 className={`font-bold text-slate-800 mb-2 ${isSeniorMode ? 'text-2xl' : 'text-xl'}`}>Remover Medicamento?</h3>
             <p className={`text-slate-500 mb-8 ${isSeniorMode ? 'text-xl' : 'text-sm'}`}>
               Você tem certeza que deseja excluir este item da sua lista?
             </p>
             <div className="flex flex-col gap-3">
                <Button variant="danger" fullWidth isSeniorMode={isSeniorMode} onClick={confirmDelete}>
                  Sim, remover
                </Button>
                <Button variant="secondary" fullWidth isSeniorMode={isSeniorMode} onClick={() => setDeleteModalOpen(false)}>
                  Cancelar
                </Button>
             </div>
          </div>
        </div>
      )}

      {/* Gradient fade at bottom */}
      <div className="fixed bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-slate-100 to-transparent pointer-events-none"></div>
    </div>
  );
}