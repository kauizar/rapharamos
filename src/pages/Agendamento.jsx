
import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { CalendarDays, Clock, User, Phone, ShoppingCart, Info, CheckCircle, ChevronDown, ChevronUp, ArrowLeft, MessageCircle, DollarSign, Copy, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { createAgendamento, getAgendamentos } from '@/lib/database';

// Configuration with Durations (Hours)
const categories = [
  {
    name: 'Cabelo',
    duration: 3,
    services: [
      { id: 'corte-feminino-pontas', name: 'Corte Feminino – Pontas', price: 50.00 },
      { id: 'corte-so-franja', name: 'Corte Só Franja', price: 20.00 },
      { id: 'corte-franja-pontas', name: 'Corte Franja + Pontas', price: 80.00 },
      { id: 'contorno-loiro-iluminado', name: 'Contorno Loiro ou Iluminado', price: 250.00 },
    ]
  },
  {
    name: 'Personalizados',
    duration: 3,
    description: 'Sujeito a alteração de acordo com a quantidade de cabelo e tamanho!',
    services: [
      { id: 'aplicacao-coloracao', name: 'Aplicação de Coloração', price: 120.00, isStartingPrice: true },
      { id: 'correcao-cor', name: 'Correção de Cor', price: 250.00, isStartingPrice: true },
      { id: 'luzes', name: 'Luzes', price: 500.00, isStartingPrice: true },
      { id: 'morena-iluminada', name: 'Morena Iluminada', price: 500.00, isStartingPrice: true },
      { id: 'contorno-topo', name: 'Contorno + Topo', price: 400.00, isStartingPrice: true },
      { id: 'progressiva-sem-formol', name: 'Progressiva Sem Formol', price: 220.00, isStartingPrice: true },
      { id: 'selagem-botox', name: 'Selagem ou Botox', price: 150.00, isStartingPrice: true },
      { id: 'tratamento-personalizado-fios', name: 'Tratamento Personalizado para os Fios', price: 100.00, isStartingPrice: true },
      { id: 'sessao-terapia-personalizada', name: 'Sessão de Tratamento Terapêutico Personalizado', price: 170.00, isStartingPrice: true },
    ]
  },
  {
    name: 'Terapia Capilar',
    duration: 1,
    specialType: 'whatsapp',
    whatsappUrl: 'https://wa.me/5513996558690?text=Ol%C3%A1!%20Quero%20saber%20como%20funciona%20a%20terapia%20capilar',
    services: []
  },
  {
    name: 'Sobrancelha',
    duration: 1,
    services: [
      { id: 'design-sobrancelha-henna', name: 'Design de Sobrancelha com Henna', price: 40.00 },
      { id: 'design-sobrancelha-simples', name: 'Design de Sobrancelha Simples', price: 30.00 },
    ]
  }
];

const generateCalendarDays = () => {
  const days = [];
  const today = new Date();
  // CRITICAL: Normalize to midnight to avoid DST or time-shift issues during day addition
  today.setHours(0, 0, 0, 0); 
  
  let count = 0;
  let current = new Date(today);
  
  // 25 days excluding Sundays
  while (count < 25) {
    if (current.getDay() !== 0) { // 0 is Sunday
      days.push(new Date(current));
      count++;
    }
    current.setDate(current.getDate() + 1);
  }
  return days;
};

const TIME_SLOTS = [
  "08:00", "09:00", "10:00", "11:00", "12:00", 
  "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"
];

function Agendamento() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  
  const [expandedSections, setExpandedSections] = useState({
    info: true,
    services: false,
    details: false
  });

  const [bookingCategory, setBookingCategory] = useState(null);
  const [calendarDays] = useState(generateCalendarDays());
  const [existingBookings, setExistingBookings] = useState([]);

  // States
  const [personalInfo, setPersonalInfo] = useState(() => {
    try {
      const stored = localStorage.getItem('personalInfo');
      return stored ? JSON.parse(stored) : { name: '', phone: '' };
    } catch { return { name: '', phone: '' }; }
  });

  const [selectedServices, setSelectedServices] = useState([]);
  const [appointmentDetails, setAppointmentDetails] = useState({ date: '', time: '' });
  
  // Payment States
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);
  const PIX_KEY = "13 99655-8690";

  // Load bookings from Supabase
  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAgendamentos();
        // Transform keys to match internal logic (supabase returns lowercase keys, we use date/hora/categoria)
        const formattedData = data.map(b => ({
            ...b,
            date: b.data,
            time: b.hora,
            category: b.categoria
        }));
        setExistingBookings(formattedData);
      } catch (err) {
        console.error("Failed to fetch bookings", err);
      }
    }
    loadData();
  }, []);

  // Persistence
  useEffect(() => localStorage.setItem('personalInfo', JSON.stringify(personalInfo)), [personalInfo]);

  const toggleSection = (sectionKey) => {
    setExpandedSections(prev => ({ ...prev, [sectionKey]: !prev[sectionKey] }));
  };

  const handleInfoChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (service, categoryName) => {
    if (bookingCategory !== categoryName) {
        setBookingCategory(categoryName);
        setSelectedServices([service]);
        setAppointmentDetails({ date: '', time: '' });
    } else {
        setSelectedServices(prev => {
            const exists = prev.find(s => s.id === service.id);
            if (exists) return prev.filter(s => s.id !== service.id);
            return [...prev, service];
        });
    }
  };

  const isSlotBlocked = (dateStr, timeStr) => {
    if (!existingBookings.length) return false;
    if (!bookingCategory) return false;

    const activeCatData = categories.find(c => c.name === bookingCategory);
    const duration = activeCatData ? activeCatData.duration : 1;
    
    const slotHour = parseInt(timeStr.split(':')[0], 10);
    const slotEnd = slotHour + duration; 

    return existingBookings.some(booking => {
      if (booking.category !== bookingCategory) return false;
      if (booking.date !== dateStr) return false;

      const bookingStart = parseInt(booking.time.split(':')[0], 10);
      const bookingCategoryData = categories.find(c => c.name === booking.category);
      const bookingDuration = bookingCategoryData ? bookingCategoryData.duration : 1;
      const bookingEnd = bookingStart + bookingDuration;

      return slotHour < bookingEnd && bookingStart < slotEnd;
    });
  };

  const handleDateSelect = (dateStr) => {
    setAppointmentDetails(prev => ({ ...prev, date: dateStr, time: '' }));
  };

  const handleTimeSelect = (timeStr) => {
    setAppointmentDetails(prev => ({ ...prev, time: timeStr }));
  };

  const calculateTotal = () => selectedServices.reduce((sum, s) => sum + s.price, 0);

  const scrollCalendar = (direction) => {
    if (scrollRef.current) {
        const scrollAmount = 200;
        if (direction === 'left') {
            scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        } else {
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    }
  };

  const handleInitiateBooking = (e) => {
    e.preventDefault();
    
    // Validation
    if (!personalInfo.name || !personalInfo.phone) {
        toast({ title: "Faltam informações!", description: "Preencha seu nome e telefone.", variant: "destructive" });
        setExpandedSections(prev => ({ ...prev, info: true }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    if (selectedServices.length === 0) {
        toast({ title: "Selecione um serviço!", description: "Escolha pelo menos um serviço.", variant: "destructive" });
        setExpandedSections(prev => ({ ...prev, services: true }));
        return;
    }
    if (!appointmentDetails.date || !appointmentDetails.time) {
        toast({ title: "Escolha um horário!", description: "Selecione data e hora.", variant: "destructive" });
        setExpandedSections(prev => ({ ...prev, details: true }));
        return;
    }

    const total = calculateTotal();
    const signal = total * 0.40; // 40%
    setPaymentAmount(signal);
    setShowPaymentDialog(true);
  };

  const confirmBooking = async () => {
    const totalAmount = calculateTotal();
    const signalAmount = totalAmount * 0.40;

    const newBooking = {
        customerName: personalInfo.name,
        customerPhone: personalInfo.phone,
        date: appointmentDetails.date, // Already 'YYYY-MM-DD' correct local string
        time: appointmentDetails.time,
        category: bookingCategory,
        services: selectedServices,
        totalAmount: totalAmount,
        signalAmount: signalAmount,
        status: 'confirmed',
        confirmedAt: new Date().toISOString()
    };

    try {
        await createAgendamento(newBooking);
        
        // Refresh local bookings list to reflect new block immediately
        const formattedNew = {
             ...newBooking,
             date: newBooking.date,
             time: newBooking.time,
             category: newBooking.category
        };
        setExistingBookings(prev => [...prev, formattedNew]);
        
        setShowPaymentDialog(false);
        setShowSuccessOverlay(true);

        setTimeout(() => {
            navigate('/');
        }, 3000);

    } catch (error) {
        console.error("Booking error:", error);
        toast({
            title: "Erro ao salvar",
            description: "Não foi possível salvar o agendamento. Tente novamente.",
            variant: "destructive"
        });
    }
  };

  const copyPixKey = () => {
    navigator.clipboard.writeText(PIX_KEY.replace(/[^0-9]/g, ''));
    toast({ title: "Copiado!", description: "Chave Pix copiada para a área de transferência." });
  };

  // Helper formatting to display selected date in header
  // Manual parsing ensures we just show DD/MM from the YYYY-MM-DD string without timezone interference
  const formatHeaderDate = (dateStr) => {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  };

  const getDayName = (d) => d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');

  return (
    <>
      <Helmet>
        <title>Agendamento - Rapha Ramos</title>
      </Helmet>
      
      {/* Full Screen Success Overlay */}
      <AnimatePresence>
        {showSuccessOverlay && (
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-stone-950/90 backdrop-blur-sm flex flex-col items-center justify-center p-4"
            >
                <motion.div 
                    initial={{ scale: 0.8, y: 50 }}
                    animate={{ scale: 1, y: 0 }}
                    className="bg-stone-900 border border-emerald-500/50 p-8 rounded-2xl shadow-2xl shadow-emerald-900/50 text-center max-w-sm w-full"
                >
                    <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/40">
                        <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Agendamento Concluído!</h2>
                    <p className="text-stone-400 mb-6">Seu horário foi reservado com sucesso.</p>
                    <div className="w-full h-1 bg-stone-800 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 3 }}
                            className="h-full bg-emerald-500"
                        />
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-stone-950 text-white flex flex-col items-center py-6 px-3 md:py-16 md:px-4">
        
        <div className="w-full max-w-5xl mb-6">
          <Button variant="ghost" onClick={() => navigate('/')} className="text-stone-400 hover:text-emerald-400 pl-0">
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar
          </Button>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold font-playfair text-emerald-400 mb-8 text-center">
            Agende seu Horário
        </h1>

        <div className="w-full max-w-5xl space-y-4">
            
            {/* 1. Suas Informações */}
            <div className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden">
                <button 
                    onClick={() => toggleSection('info')}
                    className="w-full flex items-center justify-between p-4 md:p-6 bg-stone-900 hover:bg-stone-800/50 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-900/30 rounded-full text-emerald-400">
                            <User className="h-5 w-5" />
                        </div>
                        <h2 className="text-lg md:text-xl font-semibold text-stone-100">1. Suas Informações</h2>
                    </div>
                    {expandedSections.info ? <ChevronUp className="text-stone-500" /> : <ChevronDown className="text-stone-500" />}
                </button>
                
                <AnimatePresence>
                    {expandedSections.info && (
                        <motion.div 
                            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="p-4 md:p-6 pt-0 grid gap-4 md:grid-cols-2">
                                <div>
                                    <Label className="text-stone-400">Nome Completo</Label>
                                    <Input 
                                        name="name" 
                                        value={personalInfo.name} 
                                        onChange={handleInfoChange} 
                                        placeholder="Digite seu nome"
                                        className="bg-stone-800 border-stone-700 text-white mt-1"
                                    />
                                </div>
                                <div>
                                    <Label className="text-stone-400">Telefone / WhatsApp</Label>
                                    <Input 
                                        name="phone" 
                                        value={personalInfo.phone} 
                                        onChange={handleInfoChange} 
                                        placeholder="(13) 99999-9999"
                                        className="bg-stone-800 border-stone-700 text-white mt-1"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* 2. Serviços */}
            <div className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden">
                <button 
                    onClick={() => toggleSection('services')}
                    className="w-full flex items-center justify-between p-4 md:p-6 bg-stone-900 hover:bg-stone-800/50 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-900/30 rounded-full text-emerald-400">
                            <ShoppingCart className="h-5 w-5" />
                        </div>
                        <h2 className="text-lg md:text-xl font-semibold text-stone-100">2. Serviços</h2>
                    </div>
                    {expandedSections.services ? <ChevronUp className="text-stone-500" /> : <ChevronDown className="text-stone-500" />}
                </button>

                <AnimatePresence>
                    {expandedSections.services && (
                        <motion.div 
                            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                            className="overflow-hidden bg-stone-950/30"
                        >
                            <div className="p-4 md:p-6 pt-2 space-y-6">
                                {categories.map(category => (
                                    <div key={category.name} className="border border-stone-800 rounded-lg overflow-hidden bg-stone-900">
                                        <div className="p-3 bg-stone-800 flex items-center justify-between">
                                            <div>
                                                <h3 className="font-bold text-emerald-100">{category.name}</h3>
                                                {category.duration && <span className="text-xs text-stone-500">Duração aprox: {category.duration}h</span>}
                                            </div>
                                            {bookingCategory === category.name && <CheckCircle className="h-4 w-4 text-emerald-500" />}
                                        </div>
                                        
                                        {category.specialType === 'whatsapp' ? (
                                            <div className="p-4 text-center">
                                                <Button asChild size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                                                    <a href={category.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle className="mr-2 h-4 w-4"/> Agendar via WhatsApp</a>
                                                </Button>
                                            </div>
                                        ) : (
                                            <div className="p-3 grid gap-2 md:grid-cols-2">
                                                {category.services.map(service => (
                                                    <div 
                                                        key={service.id}
                                                        onClick={() => handleServiceToggle(service, category.name)}
                                                        className={cn(
                                                            "flex items-center justify-between p-3 rounded border cursor-pointer transition-all",
                                                            selectedServices.find(s => s.id === service.id) 
                                                                ? "bg-emerald-900/20 border-emerald-500/50" 
                                                                : "bg-stone-950/50 border-stone-800 hover:border-stone-700"
                                                        )}
                                                    >
                                                        <span className="text-sm font-medium text-stone-200">{service.name}</span>
                                                        <div className="text-right">
                                                            {service.isStartingPrice && <span className="block text-[10px] text-stone-500">A partir de</span>}
                                                            <span className="text-sm font-bold text-emerald-400">R$ {service.price.toFixed(2)}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* 3. Detalhes do Agendamento */}
            <div className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden">
                <button 
                    onClick={() => toggleSection('details')}
                    className="w-full flex items-center justify-between p-4 md:p-6 bg-stone-900 hover:bg-stone-800/50 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-emerald-900/30 rounded-full text-emerald-400">
                            <CalendarDays className="h-5 w-5" />
                        </div>
                        <h2 className="text-lg md:text-xl font-semibold text-stone-100">3. Detalhes do Agendamento</h2>
                    </div>
                    {expandedSections.details ? <ChevronUp className="text-stone-500" /> : <ChevronDown className="text-stone-500" />}
                </button>

                <AnimatePresence>
                    {expandedSections.details && (
                        <motion.div 
                            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                            className="overflow-hidden border-t border-stone-800"
                        >
                            {!bookingCategory || selectedServices.length === 0 ? (
                                <div className="p-8 text-center text-stone-500">
                                    <Info className="h-10 w-10 mx-auto mb-2 opacity-50" />
                                    <p>Por favor, selecione um serviço acima para ver os horários disponíveis.</p>
                                </div>
                            ) : (
                                <div className="p-4 flex flex-col gap-6">
                                    {/* Horizontal Day Selector */}
                                    <div className="relative">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Selecione o Dia</span>
                                            <div className="flex-1 h-px bg-stone-800"></div>
                                        </div>
                                        
                                        <div className="flex items-center gap-2">
                                            <button 
                                                onClick={() => scrollCalendar('left')}
                                                className="p-2 bg-stone-800 rounded-full hover:bg-stone-700 text-emerald-400 disabled:opacity-30"
                                            >
                                                <ChevronLeft className="w-5 h-5" />
                                            </button>
                                            
                                            <div 
                                                ref={scrollRef}
                                                className="flex-1 overflow-x-auto flex gap-3 pb-2 scrollbar-hide snap-x snap-mandatory"
                                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                                            >
                                                {calendarDays.map(day => {
                                                    // FIX: Construct local date string manually to avoid timezone shift from .toISOString()
                                                    const year = day.getFullYear();
                                                    const month = String(day.getMonth() + 1).padStart(2, '0');
                                                    const dayNum = String(day.getDate()).padStart(2, '0');
                                                    const dateStr = `${year}-${month}-${dayNum}`;

                                                    const isSelected = appointmentDetails.date === dateStr;
                                                    return (
                                                        <button
                                                            key={dateStr}
                                                            onClick={() => handleDateSelect(dateStr)}
                                                            className={cn(
                                                                "flex-shrink-0 w-20 flex flex-col items-center justify-center p-3 rounded-xl border transition-all snap-center",
                                                                isSelected 
                                                                    ? "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-900/50 scale-105" 
                                                                    : "bg-stone-900 border-stone-800 text-stone-400 hover:border-emerald-500/50 hover:text-emerald-400"
                                                            )}
                                                        >
                                                            <span className="text-xs uppercase font-medium mb-1 opacity-80">{getDayName(day)}</span>
                                                            <span className="text-xl font-bold leading-none">{day.getDate()}</span>
                                                            <span className="text-[10px] opacity-60">{day.toLocaleString('pt-BR', { month: 'short' }).replace('.', '')}</span>
                                                        </button>
                                                    )
                                                })}
                                            </div>

                                            <button 
                                                onClick={() => scrollCalendar('right')}
                                                className="p-2 bg-stone-800 rounded-full hover:bg-stone-700 text-emerald-400"
                                            >
                                                <ChevronRight className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Hours Grid */}
                                    <div className="bg-stone-950/50 rounded-xl border border-stone-800 p-4 min-h-[200px]">
                                        {!appointmentDetails.date ? (
                                            <div className="h-full flex flex-col items-center justify-center text-stone-500 py-10">
                                                <CalendarDays className="h-10 w-10 mb-3 opacity-30" />
                                                <p>Selecione um dia acima para visualizar os horários</p>
                                            </div>
                                        ) : (
                                            <div>
                                                <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                                    <h3 className="text-emerald-400 font-bold flex items-center gap-2">
                                                        <Clock className="w-4 h-4" />
                                                        Horários: {formatHeaderDate(appointmentDetails.date)}
                                                    </h3>
                                                    <span className="text-xs text-stone-500 bg-stone-900 px-3 py-1 rounded-full border border-stone-800">
                                                        Categoria: {bookingCategory}
                                                    </span>
                                                </div>
                                                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                                                    {TIME_SLOTS.map(time => {
                                                        const blocked = isSlotBlocked(appointmentDetails.date, time);
                                                        const isSelected = appointmentDetails.time === time;
                                                        return (
                                                            <button
                                                                key={time}
                                                                disabled={blocked}
                                                                onClick={() => handleTimeSelect(time)}
                                                                className={cn(
                                                                    "py-3 rounded-lg border text-sm font-bold transition-all relative overflow-hidden",
                                                                    isSelected 
                                                                        ? "bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-500/20" 
                                                                        : blocked
                                                                            ? "bg-stone-900 border-stone-800 text-stone-700 cursor-not-allowed opacity-60"
                                                                            : "bg-stone-900 border-stone-800 text-stone-300 hover:border-emerald-500 hover:text-white hover:bg-stone-800"
                                                                )}
                                                            >
                                                                <span className={blocked ? "line-through decoration-stone-500" : ""}>{time}</span>
                                                            </button>
                                                        )
                                                    })}
                                                </div>
                                                <div className="mt-6 flex gap-4 text-xs text-stone-500 justify-center border-t border-stone-800 pt-4">
                                                    <div className="flex items-center gap-1">
                                                        <div className="w-3 h-3 rounded bg-stone-900 border border-stone-800"></div>
                                                        <span>Livre</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <div className="w-3 h-3 rounded bg-emerald-500"></div>
                                                        <span>Selecionado</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <div className="w-3 h-3 rounded bg-stone-900 border border-stone-800 opacity-60 relative overflow-hidden">
                                                            <div className="absolute inset-0 bg-stone-500/10"></div>
                                                        </div>
                                                        <span>Indisponível</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Total Footer */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-stone-950 border-t border-stone-800 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
                 <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                     <div className="text-center md:text-left flex items-center justify-between w-full md:w-auto md:block">
                         <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">Total Estimado</p>
                         <p className="text-2xl font-bold text-emerald-400">R$ {calculateTotal().toFixed(2)}</p>
                     </div>
                     <Button 
                        size="lg" 
                        onClick={handleInitiateBooking}
                        className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 shadow-lg shadow-emerald-900/50 h-14 md:h-12 text-lg"
                     >
                         <CheckCircle className="mr-2 h-5 w-5" /> Confirmar e Pagar Sinal
                     </Button>
                 </div>
            </div>
            
            {/* Spacer for fixed footer */}
            <div className="h-28 md:h-24"></div>

        </div>

        {/* Payment Dialog */}
        <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
            <DialogContent className="bg-stone-900 text-white border-stone-800 sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-emerald-400">
                        <DollarSign className="h-5 w-5" /> Pagamento do Sinal (40%)
                    </DialogTitle>
                    <DialogDescription className="text-stone-400">
                        Para confirmar seu agendamento, faça um PIX usando a chave abaixo.
                    </DialogDescription>
                </DialogHeader>
                
                <div className="py-4 space-y-6">
                    <div className="space-y-3 text-center">
                        <Label className="text-stone-300 text-xs uppercase font-bold tracking-wider">Chave Pix (Celular)</Label>
                        <div className="flex items-center justify-center gap-2 bg-stone-950/50 p-4 rounded-xl border border-emerald-900/30">
                            <span className="text-xl md:text-2xl font-mono font-bold text-emerald-400 tracking-wide">{PIX_KEY}</span>
                            <Button size="icon" variant="ghost" onClick={copyPixKey} className="h-8 w-8 hover:bg-emerald-900/20 text-emerald-500">
                                <Copy className="h-4 w-4" />
                            </Button>
                        </div>
                         <p className="text-[10px] text-stone-500 uppercase tracking-widest">
                            Raphaela Ramos
                        </p>
                    </div>

                    <div className="bg-stone-950/50 p-4 rounded-lg border border-stone-800">
                        <div className="flex justify-between items-center mb-2 pb-2 border-b border-stone-800">
                             <span className="text-stone-400 text-sm">Valor Total</span>
                             <span className="text-stone-300 font-medium">R$ {calculateTotal().toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center pt-1">
                             <span className="text-emerald-400 font-bold text-sm">Valor do Sinal (40%)</span>
                             <span className="text-emerald-400 font-bold text-xl">R$ {paymentAmount.toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <DialogFooter className="flex-col sm:flex-col gap-2">
                    <Button onClick={confirmBooking} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-12 shadow-lg shadow-emerald-900/20">
                        <CheckCircle className="mr-2 h-4 w-4" /> Já realizei o pagamento
                    </Button>
                    <Button variant="ghost" onClick={() => setShowPaymentDialog(false)} className="w-full text-stone-500 hover:text-stone-300 hover:bg-stone-800">
                        Cancelar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

      </div>
    </>
  );
}

export default Agendamento;
